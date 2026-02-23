# 📄 2.2 限界上下文 (Bounded Contexts)

## 1. 概述

限界上下文是 DDD 中划分系统边界的核心概念。本文档定义了旅拍平台的五个核心上下文，每个上下文拥有独立的领域模型、业务规则和数据所有权。

> [!IMPORTANT]
> 跨上下文的数据交换必须通过领域事件或防腐层（ACL），禁止直接访问其他上下文的数据库表。

---

## 2. 上下文全景图

```mermaid
graph TB
    subgraph "核心域 (Core Domain)"
        RP[修图生产<br/>Retouching Production]
        EW[专家工作站<br/>Expert Workspace]
    end

    subgraph "支撑域 (Supporting Domain)"
        AM[相册管理<br/>Album Management]
        SC[交易商务<br/>Sales Commerce]
    end

    subgraph "通用域 (Generic Domain)"
        CS[用户选片<br/>Customer Selection]
        IAM[身份认证<br/>Identity & Access]
    end

    AM -->|PhotoReady| RP
    RP -->|TaskCreated| EW
    EW -->|RetouchCompleted| RP
    RP -->|AssetPublished| SC
    SC -->|ShelfUpdated| CS
```

---

## 3. 限界上下文详细定义

### 3.1 相册管理 (Album Management)

**职责边界**：管理从底片上传到初修完成的全生命周期。

| 属性 | 描述 |
|-----|------|
| **所有者** | 商家端团队 |
| **核心聚合** | `Album`（相册）, `RawPhoto`（底片） |
| **入口动作** | 创建相册、上传底片、触发初修 |
| **出口事件** | `AlbumCreated`, `PhotosUploaded`, `BaseRetouchCompleted` |

**领域模型**：

```typescript
// 聚合根
class Album {
  id: AlbumId;
  merchantId: MerchantId;
  title: string;
  status: AlbumStatus;
  photos: RawPhoto[];
  createdAt: Date;
  expiresAt: Date;

  uploadPhotos(files: File[]): void;
  startBaseRetouch(): void;
  markAsReady(): void;
}

// 实体
class RawPhoto {
  id: PhotoId;
  albumId: AlbumId;
  originalUrl: string;
  baseRetouchUrl?: string;
  status: PhotoStatus;
}

// 值对象
type AlbumStatus = 'Created' | 'Uploading' | 'Processing' | 'Ready' | 'Selling' | 'Expired';
```

---

### 3.2 修图生产 (Retouching Production)

**职责边界**：编排修图任务，调度 AI 管道，管理生产工单。

| 属性 | 描述 |
|-----|------|
| **所有者** | 平台核心团队 |
| **核心聚合** | `ProductionOrder`（生产工单）, `RetouchTask`（修图任务） |
| **入口动作** | 商家选片、创建生产工单、任务路由 |
| **出口事件** | `TaskDispatched`, `StandardRetouchCompleted`, `MasterRetouchCompleted` |

**领域模型**：

```typescript
// 聚合根
class ProductionOrder {
  id: OrderId;
  albumId: AlbumId;
  merchantId: MerchantId;
  standardItems: PhotoId[];  // X 路径
  masterItems: MasterItem[]; // Y 路径
  totalCost: Money;
  status: ProductionStatus;

  addStandardItem(photoId: PhotoId): void;
  addMasterItem(photoId: PhotoId, remark: string): void;
  confirmPayment(): void;
  dispatchTasks(): RetouchTask[];
}

// 实体
class RetouchTask {
  id: TaskId;
  orderId: OrderId;
  photoId: PhotoId;
  pipeline: 'Standard' | 'Master';
  merchantRemark?: string;
  assignedExpertId?: ExpertId;
  status: TaskStatus;
}

// 值对象
class MasterItem {
  photoId: PhotoId;
  merchantRemark: string;  // 商家的感性描述
}
```

**AI 管道调度规则**：

| 管道 | 触发条件 | 调用服务 |
|-----|---------|---------|
| Standard (X) | `standardItems` 不为空 | 美图云修 API |
| Master (Y) | `masterItems` 不为空 | 分发至专家大厅 |

---

### 3.3 专家工作站 (Expert Workspace)

**职责边界**：专家任务管理、语义指令解析、实时预览协同。

| 属性 | 描述 |
|-----|------|
| **所有者** | 专家端团队 |
| **核心聚合** | `ExpertTask`（专家任务）, `SemanticSession`（语义会话） |
| **入口动作** | 任务认领、指令输入、定稿确认 |
| **出口事件** | `TaskClaimed`, `CommandExecuted`, `TaskFinalized` |

**领域模型**：

```typescript
// 聚合根
class ExpertTask {
  id: TaskId;
  expertId: ExpertId;
  photoId: PhotoId;
  merchantRemark: string;
  commands: SemanticCommand[];
  previewVersions: PreviewVersion[];
  status: ExpertTaskStatus;

  claim(expertId: ExpertId): void;
  addCommand(command: SemanticCommand): PreviewVersion;
  finalize(): void;
  requestRevision(reason: string): void;
}

// 值对象
class SemanticCommand {
  type: CommandType;
  target: string;      // 操作目标（如 "skin", "background"）
  operation: string;   // 操作类型（如 "brighten", "smooth"）
  intensity: number;   // 强度 0-100
  naturalLanguage: string; // 原始自然语言描述
}

// 值对象
type CommandType = 
  | 'ColorAdjust'      // 色彩调整
  | 'SkinRetouch'      // 皮肤处理
  | 'BodyReshape'      // 形体优化
  | 'BackgroundEdit'   // 背景处理
  | 'StyleTransfer';   // 风格迁移
```

**语义指令示例**：

| 商家备注 | 专家指令 | AI 参数 |
|---------|---------|--------|
| "希望有电影感" | `StyleTransfer: cinematic, intensity: 70` | SeeDream preset: film_look |
| "皮肤更通透" | `SkinRetouch: transparency, intensity: 50` | 美图 skin_glow: 0.5 |

---

### 3.4 交易商务 (Sales Commerce)

**职责边界**：套餐配置、定价策略、订单处理、资金结算。

| 属性 | 描述 |
|-----|------|
| **所有者** | 商务团队 |
| **核心聚合** | `SalesPackage`（套餐）, `CustomerOrder`（订单）, `Settlement`（结算） |
| **入口动作** | 配置套餐、用户下单、触发分账 |
| **出口事件** | `PackagePublished`, `OrderPaid`, `SettlementCompleted` |

**领域模型**：

```typescript
// 聚合根
class SalesPackage {
  id: PackageId;
  merchantId: MerchantId;
  name: string;
  standardCount: number;   // 包含 X 数量
  masterCount: number;     // 包含 Y 数量
  basePrice: Money;        // 套餐价
  extraStandardPrice: Money; // X 加购单价
  extraMasterPrice: Money;   // Y 加购单价
  validDays: number;

  publish(): void;
  updatePricing(pricing: PricingConfig): void;
}

// 聚合根
class CustomerOrder {
  id: OrderId;
  customerId: CustomerId;
  albumId: AlbumId;
  items: OrderItem[];
  totalAmount: Money;
  paidAt?: Date;
  status: OrderStatus;

  addItem(photoId: PhotoId, type: 'Standard' | 'Master'): void;
  checkout(): void;
  confirmPayment(transactionId: string): void;
}

// 聚合根
class Settlement {
  id: SettlementId;
  orderId: OrderId;
  totalAmount: Money;
  platformCommission: Money;
  merchantRevenue: Money;
  expertFee?: Money;
  status: SettlementStatus;

  calculate(): void;
  execute(): void;
}
```

**分账规则**：

```
用户支付 = 平台佣金 + 商家收入
Y 类订单商家收入 = 商家收入 - 专家酬劳
```

---

### 3.5 用户选片 (Customer Selection)

**职责边界**：用户端的浏览、选片、购物车与支付体验。

| 属性 | 描述 |
|-----|------|
| **所有者** | C 端团队 |
| **核心聚合** | `SelectionSession`（选片会话）, `Cart`（购物车） |
| **入口动作** | 扫码进入、浏览货架、加购、支付 |
| **出口事件** | `SessionStarted`, `ItemAddedToCart`, `CheckoutCompleted` |

**领域模型**：

```typescript
// 聚合根
class SelectionSession {
  id: SessionId;
  customerId: CustomerId;
  albumId: AlbumId;
  shelf: SalesShelf;
  viewedPhotos: PhotoId[];
  startedAt: Date;
  expiresAt: Date;

  viewPhoto(photoId: PhotoId): PhotoDetail;
  comparePhotos(photoIds: PhotoId[]): ComparisonView;
}

// 聚合根
class Cart {
  id: CartId;
  sessionId: SessionId;
  items: CartItem[];
  
  addItem(photoId: PhotoId): void;
  removeItem(photoId: PhotoId): void;
  calculateTotal(package: SalesPackage): Money;
  checkout(): CustomerOrder;
}

// 只读模型（从 Sales Commerce 同步）
class SalesShelf {
  albumId: AlbumId;
  standardPhotos: ShelfPhoto[];
  masterPhotos: ShelfPhoto[];
  package: SalesPackage;
}
```

---

## 4. 上下文边界规则

### 4.1 数据所有权

| 上下文 | 拥有的数据表 |
|-------|-------------|
| Album Management | `albums`, `raw_photos`, `base_retouches` |
| Retouching Production | `production_orders`, `retouch_tasks` |
| Expert Workspace | `expert_tasks`, `semantic_commands`, `preview_versions` |
| Sales Commerce | `sales_packages`, `customer_orders`, `settlements` |
| Customer Selection | `selection_sessions`, `carts` (可为 Redis) |

### 4.2 共享内核 (Shared Kernel)

以下概念在多个上下文中共享定义：

- `PhotoId` - 照片唯一标识
- `MerchantId` - 商家唯一标识
- `Money` - 金额值对象
- `AlbumStatus` - 相册状态枚举

---

## 5. 团队边界与康威定律

```mermaid
graph LR
    subgraph "商家端团队"
        AM[Album Management]
    end

    subgraph "平台核心团队"
        RP[Retouching Production]
    end

    subgraph "专家端团队"
        EW[Expert Workspace]
    end

    subgraph "商务团队"
        SC[Sales Commerce]
    end

    subgraph "C端团队"
        CS[Customer Selection]
    end
```

> [!TIP]
> 每个限界上下文应由独立的小团队负责，团队拥有上下文内代码和数据的完全所有权。
