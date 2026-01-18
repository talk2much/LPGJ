# 📄 2.3 上下文映射 (Context Map)

## 1. 概述

上下文映射描述了各限界上下文之间的集成关系和协作模式。本文档定义了旅拍平台五个核心上下文的交互方式、数据流向和集成策略。

---

## 2. 上下文映射全景图

```mermaid
graph TD
    subgraph "上游 Upstream"
        AM[Album Management<br/>相册管理]
    end

    subgraph "核心 Core"
        RP[Retouching Production<br/>修图生产]
        EW[Expert Workspace<br/>专家工作站]
    end

    subgraph "下游 Downstream"
        SC[Sales Commerce<br/>交易商务]
        CS[Customer Selection<br/>用户选片]
    end

    AM -->|Conformist<br/>PhotoReady| RP
    RP -->|Partnership<br/>TaskCreated| EW
    EW -->|Partnership<br/>RetouchCompleted| RP
    RP -->|Published Language<br/>AssetPublished| SC
    SC -->|Customer/Supplier<br/>ShelfUpdated| CS

    style RP fill:#e1f5fe
    style EW fill:#e1f5fe
```

---

## 3. 集成关系详解

### 3.1 Album Management → Retouching Production

| 属性 | 描述 |
|-----|------|
| **关系类型** | Conformist（跟随者） |
| **集成方式** | 领域事件 |
| **方向** | AM 发布事件，RP 订阅 |

**事件契约**：

```typescript
// Album Management 发布
interface PhotosReadyForProduction {
  eventId: string;
  albumId: string;
  merchantId: string;
  photoIds: string[];
  baseRetouchUrls: Map<string, string>;
  occurredAt: Date;
}
```

**说明**：Retouching Production 完全遵循 Album Management 提供的照片数据结构，不对其进行转换。

---

### 3.2 Retouching Production ↔ Expert Workspace

| 属性 | 描述 |
|-----|------|
| **关系类型** | Partnership（合作关系） |
| **集成方式** | 双向事件 + 共享 API |
| **方向** | 双向协作 |

**事件契约**：

```typescript
// RP → EW：任务创建
interface MasterTaskCreated {
  eventId: string;
  taskId: string;
  photoId: string;
  merchantRemark: string;
  baseRetouchUrl: string;
  priority: 'Normal' | 'Urgent';
  occurredAt: Date;
}

// EW → RP：任务完成
interface MasterRetouchFinalized {
  eventId: string;
  taskId: string;
  photoId: string;
  expertId: string;
  finalAssetUrl: string;
  commands: SemanticCommand[];
  occurredAt: Date;
}
```

**共享 API（实时预览）**：

```typescript
// Expert Workspace 调用 RP 的 AI 渲染服务
POST /api/production/preview
{
  photoId: string;
  commands: SemanticCommand[];
}

// 响应
{
  previewUrl: string;
  renderTime: number;
}
```

---

### 3.3 Retouching Production → Sales Commerce

| 属性 | 描述 |
|-----|------|
| **关系类型** | Published Language（公开语言） |
| **集成方式** | 领域事件 |
| **方向** | RP 发布，SC 订阅 |

**事件契约**：

```typescript
// 标准修图完成
interface StandardRetouchCompleted {
  eventId: string;
  albumId: string;
  photoId: string;
  assetUrl: string;
  thumbnailUrl: string;
  occurredAt: Date;
}

// 大师修图完成
interface MasterRetouchCompleted {
  eventId: string;
  albumId: string;
  photoId: string;
  assetUrl: string;
  thumbnailUrl: string;
  expertId: string;
  expertName: string;
  occurredAt: Date;
}
```

**Published Language**：定义了 `RetouchAsset` 的标准数据结构，所有下游系统必须遵循：

```typescript
interface RetouchAsset {
  photoId: string;
  type: 'Standard' | 'Master';
  assetUrl: string;        // 高清图 URL
  thumbnailUrl: string;    // 预览图 URL
  watermarkedUrl: string;  // 水印图 URL（用于未付款展示）
  metadata: {
    width: number;
    height: number;
    format: string;
    size: number;
  };
}
```

---

### 3.4 Sales Commerce → Customer Selection

| 属性 | 描述 |
|-----|------|
| **关系类型** | Customer/Supplier（客户/供应商） |
| **集成方式** | 只读视图 + 事件通知 |
| **方向** | SC 提供数据，CS 消费 |

**同步机制**：

```typescript
// Sales Commerce 维护的销售货架视图
// Customer Selection 可通过 API 查询
GET /api/commerce/albums/{albumId}/shelf

// 响应
{
  albumId: string;
  package: SalesPackage;
  standardPhotos: ShelfPhoto[];
  masterPhotos: ShelfPhoto[];
  validUntil: Date;
}
```

**事件通知**：

```typescript
// 货架更新通知
interface SalesShelfUpdated {
  eventId: string;
  albumId: string;
  addedPhotos: string[];
  removedPhotos: string[];
  occurredAt: Date;
}
```

---

## 4. 防腐层设计 (Anti-Corruption Layer)

### 4.1 外部 AI 服务集成

Retouching Production 与外部 AI 服务（美图云修、SeeDream）之间需要防腐层：

```mermaid
graph LR
    RP[Retouching Production] --> ACL[Anti-Corruption Layer]
    ACL --> Meitu[美图云修 API]
    ACL --> SeeDream[SeeDream API]
    ACL --> Qwen[Qwen-VL API]
```

**防腐层职责**：

```typescript
// 统一的 AI 服务接口
interface AIRetouchService {
  applyStandardRetouch(photo: RawPhoto): Promise<RetouchResult>;
  applySemanticRetouch(photo: RawPhoto, commands: SemanticCommand[]): Promise<RetouchResult>;
  generatePreview(photo: RawPhoto, commands: SemanticCommand[]): Promise<PreviewResult>;
}

// 美图云修适配器
class MeituAdapter implements AIRetouchService {
  async applyStandardRetouch(photo: RawPhoto): Promise<RetouchResult> {
    // 将内部模型转换为美图 API 格式
    const meituRequest = this.translateToMeituFormat(photo);
    const meituResponse = await this.meituClient.beautify(meituRequest);
    // 将美图响应转换回内部模型
    return this.translateFromMeituFormat(meituResponse);
  }
}
```

### 4.2 支付服务集成

Sales Commerce 与微信支付之间的防腐层：

```typescript
// 统一支付接口
interface PaymentGateway {
  createOrder(order: CustomerOrder): Promise<PaymentSession>;
  handleCallback(payload: unknown): Promise<PaymentResult>;
  initiateSettlement(settlement: Settlement): Promise<SettlementResult>;
}

// 微信支付适配器
class WeChatPayAdapter implements PaymentGateway {
  async createOrder(order: CustomerOrder): Promise<PaymentSession> {
    // 转换为微信支付格式
    const wxOrder = this.translateToWxFormat(order);
    const wxResponse = await this.wxClient.unifiedOrder(wxOrder);
    return this.translateFromWxFormat(wxResponse);
  }
}
```

---

## 5. 数据一致性策略

### 5.1 最终一致性场景

| 场景 | 生产者 | 消费者 | 一致性要求 |
|-----|--------|--------|-----------|
| 照片进入货架 | Retouching Production | Sales Commerce | 最终一致（秒级） |
| 订单支付成功 | Sales Commerce | Customer Selection | 最终一致（秒级） |
| 结算完成 | Sales Commerce | Merchant Dashboard | 最终一致（分钟级） |

### 5.2 强一致性场景

| 场景 | 说明 | 实现方式 |
|-----|------|---------|
| 生产工单支付 | 商家付款与任务创建必须原子 | 事务 + 本地事件表 |
| 用户订单支付 | 支付与订单状态更新必须原子 | 事务 + 本地事件表 |

### 5.3 Saga 编排示例

**大师修片全流程 Saga**：

```mermaid
sequenceDiagram
    participant M as Merchant
    participant RP as Retouching Production
    participant Pay as Payment
    participant EW as Expert Workspace
    participant SC as Sales Commerce

    M->>RP: 提交大师修片请求
    RP->>Pay: 创建支付订单
    M->>Pay: 完成支付
    Pay->>RP: 支付成功回调
    RP->>EW: 创建专家任务
    EW->>EW: 专家完成修图
    EW->>RP: 任务完成通知
    RP->>SC: 发布资产上架事件
    SC->>SC: 更新销售货架
```

---

## 6. 集成模式总结

| 上游 | 下游 | 关系类型 | 集成方式 | 关键事件 |
|-----|------|---------|---------|---------|
| Album Management | Retouching Production | Conformist | Event | `PhotosReadyForProduction` |
| Retouching Production | Expert Workspace | Partnership | Event + API | `MasterTaskCreated` |
| Expert Workspace | Retouching Production | Partnership | Event | `MasterRetouchFinalized` |
| Retouching Production | Sales Commerce | Published Language | Event | `RetouchCompleted` |
| Sales Commerce | Customer Selection | Customer/Supplier | API + Event | `SalesShelfUpdated` |

---

## 7. 演进策略

> [!TIP]
> 随着业务发展，上下文边界可能需要调整。以下是常见的演进路径：

1. **拆分**：当 Sales Commerce 变得复杂时，可拆分为 `Pricing`（定价）和 `Settlement`（结算）两个上下文
2. **合并**：如果 Customer Selection 与 Sales Commerce 团队合并，可考虑将两个上下文合并
3. **新增**：引入 `Analytics`（数据分析）上下文，订阅所有业务事件进行数据加工
