# 📦 修图生产上下文 (Retouching Production)

## 1. 上下文概述

| 属性 | 描述 |
|-----|------|
| **职责边界** | 编排修图任务，调度 AI 管道，管理生产工单 |
| **所属团队** | 平台核心团队 |
| **核心聚合** | `ProductionOrder`（生产工单）, `RetouchTask`（修图任务） |
| **用户界面** | 商家 Web 工作台（选片付费）、平台运营小程序（任务监控） |

> [!IMPORTANT]
> 这是平台的**核心域**，承载核心竞争力：AI 管道调度与任务编排。

---

## 2. 领域模型

### 2.1 聚合根：ProductionOrder（生产工单）

```mermaid
classDiagram
    class ProductionOrder {
        +OrderId id
        +AlbumId albumId
        +MerchantId merchantId
        +List~StandardItem~ standardItems
        +List~MasterItem~ masterItems
        +Money totalCost
        +OrderStatus status
        +Date createdAt
        +Date paidAt
        --
        +addPhotos(photoIds) -- 上传 N 张
        +setMasterPipeline(photoIds, remark) -- 选定 Y 张进大师
        +startStandardPipeline() -- 剩余 (N-Y) 张进普修
        +markAsRecommended(photoIds) -- 从 N-Y 中选 X 张
        +calculateCost()
    }

    class StandardItem {
        +PhotoId photoId
        +String baseRetouchUrl
        +ItemStatus status
    }

    class MasterItem {
        +PhotoId photoId
        +String rawPhotoUrl
        +String merchantRemark
        +ItemStatus status
    }

    class RetouchTask {
        +TaskId id
        +OrderId orderId
        +PhotoId photoId
        +Pipeline pipeline
        +String inputUrl
        +String outputUrl
        +TaskStatus status
        +ExpertId assignedExpertId
        +Date createdAt
        +Date completedAt
    }

    ProductionOrder "1" *-- "many" StandardItem
    ProductionOrder "1" *-- "many" MasterItem
    ProductionOrder "1" -- "many" RetouchTask
```

### 2.2 值对象

```typescript
// 工单状态
type OrderStatus = 
  | 'Draft'       // 草稿（选片中）
  | 'PendingPay'  // 待支付
  | 'Paid'        // 已支付
  | 'Processing'  // 生产中
  | 'Completed'   // 已完成
  | 'Cancelled';  // 已取消

// 任务状态
type TaskStatus = 
  | 'Pending'     // 待处理
  | 'Dispatched'  // 已分发（Y管道：待专家认领）
  | 'Claimed'     // 已认领（Y管道）
  | 'Processing'  // 处理中
  | 'Completed'   // 已完成
  | 'Failed';     // 失败

// 管道类型
type Pipeline = 'Standard' | 'Master';

// 条目状态
type ItemStatus = 'Selected' | 'Processing' | 'Completed';

// 定价配置
interface PricingConfig {
  baseServiceFee: Money; // 基础服务费（涵盖 N 张普修）
  masterPrice: Money;    // Y 单价
}
```

---

## 3. 业务规则

### 3.1 不变量 (Invariants)

| 规则ID | 描述 |
|--------|------|
| PRO-001 | 工单创建后必须上传 N 张底片 |
| PRO-002 | 商家选定 Y 张大师精修后，剩余 (N-Y) 张自动进入 Standard 管道 |
| PRO-003 | 推荐组 (X) 必须从 Completed 状态的 Standard 项目中选择 |
| PRO-004 | Y 条目必须包含商家备注 |
| PRO-005 | 工单支付后不可修改条目 |
| PRO-006 | 只有 `Processing` 状态的工单可以触发任务分发 |
| TSK-001 | Y 任务必须分配给认证专家 |
| TSK-002 | 任务完成后必须生成有效的输出资产 |

### 3.2 定价策略

```typescript
// 生产定价策略
class ProductionPricingPolicy {
  static readonly BASE_STANDARD_PRICE = Money.of(2, 'CNY');   // X 基础价 2元/张
  static readonly BASE_MASTER_PRICE = Money.of(15, 'CNY');    // Y 基础价 15元/张
  
  static calculateOrderCost(order: ProductionOrder, config: PricingConfig): Money {
    // 基础服务费包含在套餐中，此处仅计算增值部分（如大师修）
    // 或者如果是商家付费模式，计算 N * unit + Y * unit
    // 假设 N 张普修包含在基础服务费中
    const standardCost = config.baseServiceFee; 
    const masterCost = config.masterPrice.multiply(order.masterItems.length);
    return standardCost.add(masterCost);
  }
}

// X/Y 选片来源规则
class SelectionSourcePolicy {
  // X 只能从初修片选择
  static canSelectForStandard(photo: RawPhoto): boolean {
    return photo.status === 'BaseRetouched';
  }
  
  // Y 可以从底片或初修片选择
  static canSelectForMaster(photo: RawPhoto): boolean {
    return photo.status === 'Uploaded' || photo.status === 'BaseRetouched';
  }
}
```

---

## 4. AI 管道设计

### 4.1 管道架构

```mermaid
graph TD
    subgraph "Standard Pipeline (X)"
        X1[接收任务] --> X2[调用美图云修API]
        X2 --> X3[质量检测]
        X3 --> X4{通过?}
        X4 -->|是| X5[上传资产]
        X4 -->|否| X6[重试/人工介入]
        X5 --> X7[发布完成事件]
    end

    subgraph "Master Pipeline (Y)"
        Y1[接收任务] --> Y2[分发至专家大厅]
        Y2 --> Y3[专家认领]
        Y3 --> Y4[语义指令协作]
        Y4 --> Y5[AI 渲染]
        Y5 --> Y6[专家定稿]
        Y6 --> Y7[上传资产]
        Y7 --> Y8[发布完成事件]
    end
```

### 4.2 管道调度器

```typescript
interface PipelineDispatcher {
  dispatch(task: RetouchTask): Promise<void>;
}

class StandardPipelineDispatcher implements PipelineDispatcher {
  constructor(
    private meituClient: MeituCloudClient,
    private ossClient: OSSClient,
    private eventPublisher: EventPublisher
  ) {}

  async dispatch(task: RetouchTask): Promise<void> {
    // 1. 调用美图云修 API
    const result = await this.meituClient.beautify({
      imageUrl: task.inputUrl,
      options: this.getDefaultOptions()
    });
    
    // 2. 质量检测
    if (!await this.qualityCheck(result.imageUrl)) {
      throw new QualityCheckFailedException(task.id);
    }
    
    // 3. 上传至 OSS
    const assetUrl = await this.ossClient.upload(result.imageUrl);
    
    // 4. 更新任务状态
    task.complete(assetUrl);
    
    // 5. 发布事件
    await this.eventPublisher.publish(new StandardRetouchCompleted({
      taskId: task.id,
      photoId: task.photoId,
      assetUrl: assetUrl
    }));
  }
}

class MasterPipelineDispatcher implements PipelineDispatcher {
  constructor(
    private taskHall: ExpertTaskHall,
    private eventPublisher: EventPublisher
  ) {}

  async dispatch(task: RetouchTask): Promise<void> {
    // 1. 创建专家任务
    const expertTask = ExpertTask.create({
      taskId: task.id,
      photoId: task.photoId,
      merchantRemark: task.merchantRemark,
      inputUrl: task.inputUrl
    });
    
    // 2. 分发至专家大厅
    await this.taskHall.publish(expertTask);
    
    // 3. 发布分发事件
    await this.eventPublisher.publish(new MasterTaskDispatched({
      taskId: task.id,
      photoId: task.photoId
    }));
  }
}
```

---

## 5. 命令与查询

### 5.1 命令 (Commands)

| 命令 | 描述 | 前置条件 | 触发事件 |
|-----|------|---------|---------|
| `CreateProductionOrder` | 创建生产工单 | 相册已完成初修 | `ProductionOrderCreated` |
| `AddPhotos` | 上传/添加底片 | 工单为 Created | `PhotosAdded` |
| `SetMaster` | 选定 Y 张大师修 | 上传后 | `MasterPhotosSelected` |
| `DispatchStandard` | 剩余自动普修 | 选定 Y 后 | `StandardTasksDispatched` |
| `MarkRecommended` | 标记推荐 (X) | 普修任务完成 | `PhotosRecommended` |
| `DispatchMaster` | 触发大师修 | 支付或审核后 | `MasterTasksDispatched` |
| `CompleteTask` | 完成任务 | 任务为 Processing | `StandardRetouchCompleted` / `MasterRetouchCompleted` |

### 5.2 查询 (Queries)

| 查询 | 描述 | 返回 |
|-----|------|------|
| `GetOrderById` | 获取工单详情 | `ProductionOrderDetail` |
| `ListMerchantOrders` | 商家工单列表 | `Page<OrderSummary>` |
| `GetTaskStatus` | 获取任务状态 | `TaskStatusDetail` |
| `GetPipelineStats` | 管道统计 | `PipelineStats` |

---

## 6. 领域事件

### 6.1 ProductionOrderPaid

```typescript
interface ProductionOrderPaid {
  eventType: 'ProductionOrderPaid';
  aggregateId: string;  // orderId
  payload: {
    orderId: string;
    albumId: string;
    merchantId: string;
    standardItemCount: number;
    masterItemCount: number;
    totalCost: { amount: number; currency: string };
    transactionId: string;
    paidAt: Date;
  };
}

// 消费者：Task Dispatcher（触发任务分发）
```

### 6.2 StandardRetouchCompleted

```typescript
interface StandardRetouchCompleted {
  eventType: 'StandardRetouchCompleted';
  aggregateId: string;  // taskId
  payload: {
    taskId: string;
    orderId: string;
    albumId: string;
    photoId: string;
    asset: {
      assetUrl: string;
      thumbnailUrl: string;
      watermarkedUrl: string;
      metadata: { width: number; height: number; size: number };
    };
    processingDuration: number;
  };
}

// 消费者：Sales Commerce（更新销售货架）
```

### 6.3 MasterRetouchCompleted

```typescript
interface MasterRetouchCompleted {
  eventType: 'MasterRetouchCompleted';
  aggregateId: string;  // taskId
  payload: {
    taskId: string;
    orderId: string;
    albumId: string;
    photoId: string;
    expertId: string;
    asset: {
      assetUrl: string;
      thumbnailUrl: string;
      watermarkedUrl: string;
    };
    commands: SemanticCommand[];
    workDuration: number;
  };
}

// 消费者：
// - Sales Commerce（更新销售货架）
// - Expert Workspace（结算专家酬劳）
```

---

## 7. 外部依赖

### 7.1 AI 服务集成（防腐层）

```typescript
// 统一 AI 服务接口
interface AIRetouchService {
  beautify(request: BeautifyRequest): Promise<BeautifyResult>;
  generatePreview(request: PreviewRequest): Promise<PreviewResult>;
}

// 美图云修适配器
class MeituAdapter implements AIRetouchService {
  async beautify(request: BeautifyRequest): Promise<BeautifyResult> {
    const meituRequest = this.translateRequest(request);
    const meituResponse = await this.client.call(meituRequest);
    return this.translateResponse(meituResponse);
  }
}

// SeeDream 适配器（用于 Y 管道高级效果）
class SeeDreamAdapter implements AIRetouchService {
  async beautify(request: BeautifyRequest): Promise<BeautifyResult> {
    // 转换为 SeeDream 格式
  }
}
```

### 7.2 上下文依赖

| 依赖上下文 | 交互方式 | 说明 |
|-----------|---------|------|
| Album Management | 订阅事件 | 接收 `BaseRetouchCompleted` |
| Expert Workspace | 发布事件 | 发布 `MasterTaskDispatched` |
| Sales Commerce | 发布事件 | 发布资产完成事件 |
| Payment | API 调用 | 创建支付订单 |

---

## 8. 数据模型

```sql
-- 生产工单表
CREATE TABLE production_orders (
    id UUID PRIMARY KEY,
    album_id UUID NOT NULL,
    merchant_id UUID NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Draft',
    standard_cost DECIMAL(10,2),
    master_cost DECIMAL(10,2),
    total_cost DECIMAL(10,2),
    transaction_id VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    paid_at TIMESTAMP,
    completed_at TIMESTAMP,
    
    INDEX idx_album_id (album_id),
    INDEX idx_merchant_id (merchant_id),
    INDEX idx_status (status)
);

-- 工单条目表
CREATE TABLE production_items (
    id UUID PRIMARY KEY,
    order_id UUID NOT NULL REFERENCES production_orders(id),
    photo_id UUID NOT NULL,
    pipeline VARCHAR(10) NOT NULL,  -- 'Standard' | 'Master'
    input_url TEXT NOT NULL,
    merchant_remark TEXT,           -- Y 管道专用
    status VARCHAR(20) NOT NULL DEFAULT 'Selected',
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_order_id (order_id)
);

-- 修图任务表
CREATE TABLE retouch_tasks (
    id UUID PRIMARY KEY,
    order_id UUID NOT NULL REFERENCES production_orders(id),
    item_id UUID NOT NULL REFERENCES production_items(id),
    photo_id UUID NOT NULL,
    pipeline VARCHAR(10) NOT NULL,
    input_url TEXT NOT NULL,
    output_url TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'Pending',
    assigned_expert_id UUID,
    processing_started_at TIMESTAMP,
    completed_at TIMESTAMP,
    error_message TEXT,
    
    INDEX idx_order_id (order_id),
    INDEX idx_status (status),
    INDEX idx_pipeline (pipeline)
);
```

---

## 9. 接口定义

```yaml
# 创建生产工单
POST /api/v1/production-orders
Request:
  albumId: string
Response:
  orderId: string
  status: 'Draft'

# 添加 X 条目
POST /api/v1/production-orders/{orderId}/standard-items
Request:
  photoIds: string[]
Response:
  addedCount: number
  totalStandardItems: number

# 添加 Y 条目
POST /api/v1/production-orders/{orderId}/master-items
Request:
  items: Array<{
    photoId: string
    merchantRemark: string
  }>
Response:
  addedCount: number
  totalMasterItems: number

# 计算费用
GET /api/v1/production-orders/{orderId}/calculate-cost
Response:
  standardCost: { amount: number, currency: string }
  masterCost: { amount: number, currency: string }
  totalCost: { amount: number, currency: string }

# 提交支付
POST /api/v1/production-orders/{orderId}/submit-payment
Response:
  paymentUrl: string  # 支付链接
  paymentParams: object  # 小程序支付参数

# 查询任务进度
GET /api/v1/production-orders/{orderId}/tasks
Response:
  tasks: Array<{
    taskId: string
    photoId: string
    pipeline: string
    status: string
    progress?: number
  }>
```
