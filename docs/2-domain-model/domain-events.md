# 📄 2.4 领域事件目录 (Domain Events Catalog)

## 1. 概述

领域事件是 DDD 中实现上下文解耦和业务追溯的核心机制。本文档定义了旅拍平台所有领域事件的命名规范、数据结构和触发时机。

> [!IMPORTANT]
> 所有事件名称使用**过去时态**，表示"已发生的业务事实"。事件一旦发布，数据不可变更。

---

## 2. 事件命名规范

### 2.1 命名格式

```
{AggregateRoot}{Action}
```

| 要素 | 说明 | 示例 |
|-----|------|------|
| AggregateRoot | 聚合根名称 | `Album`, `Order`, `Task` |
| Action | 过去时动词 | `Created`, `Completed`, `Paid` |

### 2.2 事件基础结构

```typescript
interface DomainEvent {
  // 元数据
  eventId: string;          // 事件唯一标识（UUID）
  eventType: string;        // 事件类型名称
  eventVersion: number;     // 事件版本号
  occurredAt: Date;         // 事件发生时间
  
  // 追溯信息
  aggregateId: string;      // 聚合根 ID
  aggregateType: string;    // 聚合根类型
  correlationId?: string;   // 关联 ID（用于追踪业务流程）
  causationId?: string;     // 因果 ID（触发此事件的事件 ID）
  
  // 业务数据
  payload: Record<string, unknown>;
}
```

---

## 3. 领域事件清单

### 3.1 相册管理 (Album Management)

| 事件名称 | 触发时机 | 消费者 |
|---------|---------|--------|
| `AlbumCreated` | 商家创建新相册 | Notification |
| `PhotosUploaded` | 底片上传完成 | Retouching Production |
| `BaseRetouchStarted` | L1 初修开始 | Notification |
| `BaseRetouchCompleted` | L1 初修完成 | Retouching Production |
| `AlbumExpired` | 相册超过有效期 | Sales Commerce, Notification |

#### AlbumCreated

```typescript
interface AlbumCreated {
  eventType: 'AlbumCreated';
  aggregateType: 'Album';
  payload: {
    albumId: string;
    merchantId: string;
    title: string;
    expectedPhotoCount: number;
    validDays: number;
  };
}
```

#### PhotosUploaded

```typescript
interface PhotosUploaded {
  eventType: 'PhotosUploaded';
  aggregateType: 'Album';
  payload: {
    albumId: string;
    photos: Array<{
      photoId: string;
      originalUrl: string;
      fileSize: number;
      dimensions: { width: number; height: number };
    }>;
    totalCount: number;
  };
}
```

#### BaseRetouchCompleted

```typescript
interface BaseRetouchCompleted {
  eventType: 'BaseRetouchCompleted';
  aggregateType: 'Album';
  payload: {
    albumId: string;
    photos: Array<{
      photoId: string;
      baseRetouchUrl: string;
      thumbnailUrl: string;
    }>;
    processingTime: number; // 毫秒
  };
}
```

---

### 3.2 修图生产 (Retouching Production)

| 事件名称 | 触发时机 | 消费者 |
|---------|---------|--------|
| `ProductionOrderCreated` | 商家提交生产工单 | Payment |
| `ProductionOrderPaid` | 生产费用支付成功 | Task Dispatcher |
| `StandardRetouchStarted` | X 管道开始处理 | Notification |
| `StandardRetouchCompleted` | X 管道处理完成 | Sales Commerce |
| `MasterTaskDispatched` | Y 任务分发至专家池 | Expert Workspace |
| `MasterRetouchCompleted` | Y 任务完成定稿 | Sales Commerce |

#### ProductionOrderCreated

```typescript
interface ProductionOrderCreated {
  eventType: 'ProductionOrderCreated';
  aggregateType: 'ProductionOrder';
  payload: {
    orderId: string;
    albumId: string;
    merchantId: string;
    standardItems: string[];    // PhotoId[]
    masterItems: Array<{
      photoId: string;
      merchantRemark: string;
    }>;
    totalCost: {
      amount: number;
      currency: string;
    };
  };
}
```

#### StandardRetouchCompleted

```typescript
interface StandardRetouchCompleted {
  eventType: 'StandardRetouchCompleted';
  aggregateType: 'ProductionOrder';
  payload: {
    orderId: string;
    albumId: string;
    photoId: string;
    asset: {
      assetUrl: string;
      thumbnailUrl: string;
      watermarkedUrl: string;
      metadata: {
        width: number;
        height: number;
        format: string;
        size: number;
      };
    };
    processingTime: number;
  };
}
```

#### MasterTaskDispatched

```typescript
interface MasterTaskDispatched {
  eventType: 'MasterTaskDispatched';
  aggregateType: 'RetouchTask';
  payload: {
    taskId: string;
    orderId: string;
    photoId: string;
    merchantRemark: string;
    baseRetouchUrl: string;
    priority: 'Normal' | 'Urgent';
    deadline?: Date;
  };
}
```

#### MasterRetouchCompleted

```typescript
interface MasterRetouchCompleted {
  eventType: 'MasterRetouchCompleted';
  aggregateType: 'RetouchTask';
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
    commands: Array<{
      type: string;
      target: string;
      operation: string;
      intensity: number;
    }>;
    workDuration: number; // 专家实际工作时长（秒）
  };
}
```

---

### 3.3 专家工作站 (Expert Workspace)

| 事件名称 | 触发时机 | 消费者 |
|---------|---------|--------|
| `TaskClaimed` | 专家认领任务 | Retouching Production |
| `CommandExecuted` | 专家下达语义指令 | AI Renderer |
| `PreviewGenerated` | AI 生成预览图 | Expert UI |
| `TaskFinalized` | 专家确认定稿 | Retouching Production |
| `RevisionRequested` | 商家要求返修 | Expert Workspace |

#### TaskClaimed

```typescript
interface TaskClaimed {
  eventType: 'TaskClaimed';
  aggregateType: 'ExpertTask';
  payload: {
    taskId: string;
    expertId: string;
    expertName: string;
    claimedAt: Date;
  };
}
```

#### CommandExecuted

```typescript
interface CommandExecuted {
  eventType: 'CommandExecuted';
  aggregateType: 'ExpertTask';
  payload: {
    taskId: string;
    commandId: string;
    command: {
      type: 'ColorAdjust' | 'SkinRetouch' | 'BodyReshape' | 'BackgroundEdit' | 'StyleTransfer';
      target: string;
      operation: string;
      intensity: number;
      naturalLanguage: string;
    };
    sequenceNumber: number;
  };
}
```

#### TaskFinalized

```typescript
interface TaskFinalized {
  eventType: 'TaskFinalized';
  aggregateType: 'ExpertTask';
  payload: {
    taskId: string;
    expertId: string;
    finalAssetUrl: string;
    totalCommands: number;
    workDuration: number;
    expertNote?: string;
  };
}
```

---

### 3.4 交易商务 (Sales Commerce)

| 事件名称 | 触发时机 | 消费者 |
|---------|---------|--------|
| `MerchantOnboarded` | 商家成功入驻平台 | Sales Commerce |
| `SalesPackagePublished` | 商家发布售卖套餐 | Customer Selection |
| `SalesShelfUpdated` | 货架照片变更 | Customer Selection |
| `CustomerOrderCreated` | 用户创建订单 | Payment |
| `CustomerOrderPaid` | 用户支付成功 | Settlement, Notification |
| `SettlementExecuted` | 分账完成 | Merchant Dashboard |
| `WithdrawalRequested` | 商家申请提现 | Finance |
| `WithdrawalCompleted` | 提现到账 | Notification |
| `RevisionRequested` | 用户提交返修申请 | Expert Workspace |

#### SalesPackagePublished

```typescript
interface SalesPackagePublished {
  eventType: 'SalesPackagePublished';
  aggregateType: 'SalesPackage';
  payload: {
    packageId: string;
    merchantId: string;
    name: string;
    standardCount: number;
    masterCount: number;
    pricing: {
      basePrice: number;
      extraStandardPrice: number;
      extraMasterPrice: number;
      currency: string;
    };
    validDays: number;
  };
}
```

#### CustomerOrderPaid

```typescript
interface CustomerOrderPaid {
  eventType: 'CustomerOrderPaid';
  aggregateType: 'CustomerOrder';
  payload: {
    orderId: string;
    customerId: string;
    albumId: string;
    items: Array<{
      photoId: string;
      type: 'Standard' | 'Master';
      price: number;
    }>;
    totalAmount: number;
    paymentMethod: string;
    transactionId: string;
    paidAt: Date;
  };
}
```

#### SettlementExecuted

```typescript
interface SettlementExecuted {
  eventType: 'SettlementExecuted';
  aggregateType: 'Settlement';
  payload: {
    settlementId: string;
    orderId: string;
    merchantId: string;
    breakdown: {
      totalAmount: number;
      platformCommission: number;
      platformCommissionRate: number;
      merchantRevenue: number;
      expertFee?: number;
      expertId?: string;
    };
    executedAt: Date;
  };
}
```

---

### 3.5 用户选片与售后 (Customer Selection & After-sales)

| 事件名称 | 触发时机 | 消费者 |
|---------|---------|--------|
| `SelectionSessionStarted` | 用户扫码进入相册 | Analytics |
| `PhotoViewed` | 用户查看照片详情 | Analytics |
| `PhotoCompared` | 用户对比多张照片 | Analytics |
| `ItemAddedToCart` | 用户加购照片 | Analytics |
| `CheckoutCompleted` | 用户完成结算 | Sales Commerce |
| `RevisionRequested` | 用户对已购照片申请返修 | Expert Workspace |

#### SelectionSessionStarted

```typescript
interface SelectionSessionStarted {
  eventType: 'SelectionSessionStarted';
  aggregateType: 'SelectionSession';
  payload: {
    sessionId: string;
    customerId: string;
    albumId: string;
    entryMethod: 'QRCode' | 'Link' | 'MiniProgram';
    deviceInfo: {
      platform: string;
      browser?: string;
    };
  };
}
```

#### ItemAddedToCart

```typescript
interface ItemAddedToCart {
  eventType: 'ItemAddedToCart';
  aggregateType: 'Cart';
  payload: {
    cartId: string;
    sessionId: string;
    photoId: string;
    photoType: 'Standard' | 'Master';
    price: number;
    cartTotalItems: number;
    cartTotalAmount: number;
  };
}
```

---

#### RevisionRequested

```typescript
interface RevisionRequested {
  eventType: 'RevisionRequested';
  aggregateType: 'RevisionRequest';
  payload: {
    requestId: string;
    orderId: string;
    photoId: string;
    customerId: string;
    merchantId: string;
    opinion: string;       // 返修建议
    requestedAt: Date;
  };
}
```

---

## 4. 事件流转示意

### 4.1 完整业务流程

```mermaid
sequenceDiagram
    participant AM as Album Management
    participant RP as Retouching Production
    participant EW as Expert Workspace
    participant SC as Sales Commerce
    participant CS as Customer Selection

    Note over AM: 商家上传底片
    AM->>AM: AlbumCreated
    AM->>AM: PhotosUploaded
    AM->>AM: BaseRetouchCompleted
    AM->>RP: [Event] BaseRetouchCompleted

    Note over RP: 商家选片付费
    RP->>RP: ProductionOrderCreated
    RP->>RP: ProductionOrderPaid
    
    par X 管道
        RP->>RP: StandardRetouchCompleted
        RP->>SC: [Event] StandardRetouchCompleted
    and Y 管道
        RP->>EW: MasterTaskDispatched
        EW->>EW: TaskClaimed
        EW->>EW: CommandExecuted (N次)
        EW->>EW: TaskFinalized
        EW->>RP: [Event] TaskFinalized
        RP->>RP: MasterRetouchCompleted
        RP->>SC: [Event] MasterRetouchCompleted
    end

    Note over SC: 货架更新
    SC->>SC: SalesShelfUpdated
    SC->>CS: [Event] SalesShelfUpdated

    Note over CS: 用户购买
    CS->>CS: SelectionSessionStarted
    CS->>CS: ItemAddedToCart
    CS->>SC: CheckoutCompleted
    SC->>SC: CustomerOrderPaid
    SC->>SC: SettlementExecuted
```

---

## 5. 事件存储与投递

### 5.1 存储策略

| 事件类型 | 存储方式 | 保留期限 |
|---------|---------|---------|
| 核心业务事件 | Event Store (PostgreSQL) | 永久 |
| 分析类事件 | ClickHouse | 2 年 |
| 临时事件 | Redis Streams | 7 天 |

### 5.2 投递保证

```typescript
// 使用 Outbox Pattern 确保事件可靠投递
interface OutboxEntry {
  id: string;
  eventType: string;
  payload: string;        // JSON 序列化
  createdAt: Date;
  publishedAt?: Date;
  retryCount: number;
}
```

### 5.3 消费者幂等性

```typescript
// 消费者必须实现幂等处理
class EventHandler {
  async handle(event: DomainEvent): Promise<void> {
    // 1. 检查是否已处理
    if (await this.isProcessed(event.eventId)) {
      return;
    }
    
    // 2. 处理业务逻辑
    await this.process(event);
    
    // 3. 标记为已处理
    await this.markAsProcessed(event.eventId);
  }
}
```

---

## 6. 版本演进策略

> [!WARNING]
> 事件结构变更需遵循以下规则，避免破坏下游消费者。

### 6.1 兼容性变更（无需版本升级）

- 新增可选字段
- 新增事件类型

### 6.2 破坏性变更（需版本升级）

- 删除字段
- 修改字段类型
- 修改字段语义

```typescript
// 版本化事件示例
interface CustomerOrderPaidV1 {
  eventVersion: 1;
  payload: {
    orderId: string;
    amount: number;  // 单位：分
  };
}

interface CustomerOrderPaidV2 {
  eventVersion: 2;
  payload: {
    orderId: string;
    totalAmount: {   // 结构变更
      value: number;
      currency: string;
    };
  };
}
```

---

## 7. 监控与告警

| 指标 | 阈值 | 告警级别 |
|-----|------|---------|
| 事件投递延迟 | > 5s | Warning |
| 事件投递延迟 | > 30s | Critical |
| 事件处理失败率 | > 1% | Warning |
| 事件处理失败率 | > 5% | Critical |
| 死信队列堆积 | > 100 | Warning |
