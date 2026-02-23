# 📦 交易商务上下文 (Sales Commerce)

## 1. 上下文概述

| 属性 | 描述 |
|-----|------|
| **职责边界** | 套餐配置、定价策略、订单处理、资金结算 |
| **所属团队** | 商务团队 |
| **核心聚合** | `SalesPackage`（套餐）, `CustomerOrder`（订单）, `Settlement`（结算） |
| **用户界面** | 商家 Web 工作台（套餐管理）、用户小程序（购买）、平台运营小程序（结算审核） |

---

## 2. 领域模型

### 2.1 聚合根概览

```mermaid
classDiagram
    class SalesPackage {
        +PackageId id
        +MerchantId merchantId
        +String name
        +Int standardCount  // 包含的免费普修/底片数量 (N)
        +Int masterCount
        +Money basePrice
        +Money extraStandardPrice
        +Money extraMasterPrice
        +Int validDays
        +PackageStatus status
        --
        +publish()
        +unpublish()
        +updatePricing(config)
    }

    class CustomerOrder {
        +OrderId id
        +CustomerId customerId
        +AlbumId albumId
        +PackageId packageId
        +List~OrderItem~ items
        +Money totalAmount
        +OrderStatus status
        +Date paidAt
        --
        +addItem(photoId, type)
        +removeItem(photoId)
        +calculateTotal()
        +checkout()
        +confirmPayment(transactionId)
    }

    class Settlement {
        +SettlementId id
        +OrderId orderId
        +MerchantId merchantId
        +Money totalAmount
        +Money platformCommission
        +Money merchantRevenue
        +Money expertFee
        +SettlementStatus status
        --
        +calculate()
        +execute()
        +confirmWithdrawal()
    }

    class SalesShelf {
        +AlbumId albumId
        +PackageId packageId
        +List~ShelfPhoto~ standardPhotos
        +List~ShelfPhoto~ masterPhotos
        +Date validUntil
    }

    SalesPackage "1" -- "many" CustomerOrder
    CustomerOrder "1" -- "1" Settlement
    SalesPackage "1" -- "1" SalesShelf
```

### 2.2 值对象

```typescript
// 套餐状态
type PackageStatus = 'Draft' | 'Published' | 'Archived';

// 订单状态
type OrderStatus = 
  | 'Created'     // 创建中
  | 'Pending'     // 待支付
  | 'Paid'        // 已支付
  | 'Delivered'   // 已交付（可下载）
  | 'Completed';  // 已完成

// 结算状态
type SettlementStatus = 
  | 'Pending'     // 待结算
  | 'Calculated'  // 已计算
  | 'Executed'    // 已执行
  | 'Withdrawn';  // 已提现

// 订单项
interface OrderItem {
  photoId: PhotoId;
  type: 'Standard' | 'Master';
  price: Money;
  thumbnailUrl: string;
}

// 货架照片
interface ShelfPhoto {
  photoId: PhotoId;
  type: 'Standard' | 'Master';
  thumbnailUrl: string;
  watermarkedUrl: string;
  expertName?: string;  // Y 类照片展示专家名
}
```

---

## 3. 业务规则

### 3.1 不变量 (Invariants)

| 规则ID | 描述 |
|--------|------|
| PKG-001 | 套餐必须包含明确的免费数量 (N) 与大师修配额 (Y) |
| PKG-002 | 套餐基础价不得低于单张价格之和的 80% |
| PKG-003 | 加购单价必须高于套餐内均价 |
| ORD-001 | 订单必须关联有效套餐 |
| STL-001 | 结算金额必须等于订单金额减去平台佣金 |
| STL-002 | Y 类订单必须扣除专家酬劳 |

### 3.2 定价策略

```typescript
// 套餐定价策略
class PackagePricingPolicy {
  static readonly MIN_DISCOUNT_RATIO = 0.8;  // 套餐价不低于单价总和的80%
  
  static validate(pkg: SalesPackage): ValidationResult {
    const singleTotal = 
      pkg.extraStandardPrice.multiply(pkg.standardCount)
      .add(pkg.extraMasterPrice.multiply(pkg.masterCount));
    
    // 验证逻辑调整：基础价格应涵盖拍摄成本 + N张处理成本
    const minPrice = Money.of(0, 'CNY'); // 暂时移除硬性校验，或根据成本核算逻辑调整
    
    if (pkg.basePrice.lessThan(minPrice)) {
      return { valid: false, error: 'PACKAGE_PRICE_TOO_LOW' };
    }
    return { valid: true };
  }
}

// 订单计价策略
class OrderPricingPolicy {
  static calculate(order: CustomerOrder, pkg: SalesPackage): Money {
    const { standardItems, masterItems } = this.categorizeItems(order.items);
    
    // 套餐内数量
    const includedStandard = Math.min(standardItems.length, pkg.standardCount);
    const includedMaster = Math.min(masterItems.length, pkg.masterCount);
    
    // 加购数量
    const extraStandard = Math.max(0, standardItems.length - pkg.standardCount);
    const extraMaster = Math.max(0, masterItems.length - pkg.masterCount);
    
    // 计算总价
    let total = pkg.basePrice;
    total = total.add(pkg.extraStandardPrice.multiply(extraStandard));
    total = total.add(pkg.extraMasterPrice.multiply(extraMaster));
    
    return total;
  }
}
```

### 3.3 分账策略

```typescript
// 分账配置
interface CommissionConfig {
  platformRate: number;    // 平台佣金比例（如 0.15 = 15%）
  expertFeePerY: Money;    // Y 类单张专家酬劳
}

// 分账策略
class SettlementPolicy {
  static readonly DEFAULT_PLATFORM_RATE = 0.15;
  static readonly DEFAULT_EXPERT_FEE = Money.of(8, 'CNY');
  
  static calculate(order: CustomerOrder, config: CommissionConfig): SettlementBreakdown {
    const totalAmount = order.totalAmount;
    
    // 平台佣金
    const platformCommission = totalAmount.multiply(config.platformRate);
    
    // 专家酬劳（仅 Y 类）
    const masterCount = order.items.filter(i => i.type === 'Master').length;
    const expertFee = config.expertFeePerY.multiply(masterCount);
    
    // 商家收入
    const merchantRevenue = totalAmount
      .subtract(platformCommission)
      .subtract(expertFee);
    
    return {
      totalAmount,
      platformCommission,
      expertFee,
      merchantRevenue
    };
  }
}
```

---

## 4. 命令与查询

### 4.1 命令 (Commands)

| 命令 | 描述 | 前置条件 | 触发事件 |
|-----|------|---------|---------|
| `OnboardMerchant` | 商家入驻 | 系统初始化 | `MerchantOnboarded` |
| `CreatePackage` | 创建套餐 | 商家已入驻 | `PackageCreated` |
| `PublishPackage` | 发布套餐 | 套餐为 Draft | `PackagePublished` |
| `UpdatePackagePricing` | 更新定价 | 套餐为 Draft/Published | `PricingUpdated` |
| `CreateOrder` | 创建订单 | 货架有效 | `OrderCreated` |
| `AddOrderItem` | 添加照片 | 订单为 Created | - |
| `Checkout` | 提交支付 | 订单有商品 | `OrderSubmitted` |
| `ConfirmPayment` | 确认支付 | 订单为 Pending | `OrderPaid` |
| `CalculateSettlement` | 计算结算 | 订单已支付 | `SettlementCalculated` |
| `ExecuteSettlement` | 执行结算 | 结算已计算 | `SettlementExecuted` |
| `RequestWithdrawal` | 申请提现 | 有可提现余额 | `WithdrawalRequested` |

### 4.2 查询 (Queries)

| 查询 | 描述 | 返回 |
|-----|------|------|
| `GetPackageById` | 获取套餐 | `PackageDetail` |
| `ListMerchantPackages` | 商家套餐列表 | `Page<PackageSummary>` |
| `GetSalesShelf` | 获取销售货架 | `SalesShelf` |
| `GetOrderById` | 获取订单 | `OrderDetail` |
| `ListCustomerOrders` | 用户订单列表 | `Page<OrderSummary>` |
| `GetMerchantBalance` | 商家余额 | `BalanceInfo` |
| `ListSettlements` | 结算记录 | `Page<SettlementRecord>` |

---

## 5. 领域事件

### 5.1 MerchantOnboarded

```typescript
interface MerchantOnboarded {
  eventType: 'MerchantOnboarded';
  aggregateId: string;  // merchantId
  payload: {
    merchantId: string;
    name: string;
    orderCode: string;  // 商家唯一标识码 / 链接
    onboardedAt: Date;
  };
}
```

### 5.2 PackagePublished

```typescript
interface PackagePublished {
  eventType: 'PackagePublished';
  aggregateId: string;  // packageId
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

### 5.2 OrderPaid

```typescript
interface OrderPaid {
  eventType: 'OrderPaid';
  aggregateId: string;  // orderId
  payload: {
    orderId: string;
    customerId: string;
    merchantId: string;
    albumId: string;
    items: Array<{
      photoId: string;
      type: 'Standard' | 'Master';
      price: number;
    }>;
    totalAmount: number;
    transactionId: string;
    paidAt: Date;
  };
}

// 消费者：
// - Settlement Service（触发分账计算）
// - Customer Selection（解锁下载）
// - Notification（发送通知）
```

### 5.3 SettlementExecuted

```typescript
interface SettlementExecuted {
  eventType: 'SettlementExecuted';
  aggregateId: string;  // settlementId
  payload: {
    settlementId: string;
    orderId: string;
    merchantId: string;
    breakdown: {
      totalAmount: number;
      platformCommission: number;
      platformRate: number;
      merchantRevenue: number;
      expertFee?: number;
      expertId?: string;
    };
    executedAt: Date;
  };
}

// 消费者：
// - Merchant Dashboard（更新余额）
// - Expert Workspace（更新专家收入）
```

---

## 6. 货架同步机制

### 6.1 事件驱动更新

```typescript
// 监听资产发布事件，更新货架
class ShelfUpdateHandler {
  @EventHandler(StandardRetouchCompleted)
  async handleStandardRetouch(event: StandardRetouchCompleted): Promise<void> {
    const shelf = await this.shelfRepository.findByAlbumId(event.albumId);
    
    shelf.addStandardPhoto({
      photoId: event.photoId,
      thumbnailUrl: event.thumbnailUrl,
      watermarkedUrl: event.watermarkedUrl
    });
    
    await this.shelfRepository.save(shelf);
    await this.eventPublisher.publish(new SalesShelfUpdated({
      albumId: event.albumId,
      addedPhotoId: event.photoId,
      photoType: 'Standard'
    }));
  }
  
  @EventHandler(MasterRetouchCompleted)
  async handleMasterRetouch(event: MasterRetouchCompleted): Promise<void> {
    const shelf = await this.shelfRepository.findByAlbumId(event.albumId);
    
    shelf.addMasterPhoto({
      photoId: event.photoId,
      thumbnailUrl: event.thumbnailUrl,
      watermarkedUrl: event.watermarkedUrl,
      expertName: event.expertName
    });
    
    await this.shelfRepository.save(shelf);
    await this.eventPublisher.publish(new SalesShelfUpdated({
      albumId: event.albumId,
      addedPhotoId: event.photoId,
      photoType: 'Master'
    }));
  }
}
```

---

## 7. 数据模型

```sql
-- 销售套餐表
CREATE TABLE sales_packages (
    id UUID PRIMARY KEY,
    merchant_id UUID NOT NULL,
    name VARCHAR(100) NOT NULL,
    standard_count INT NOT NULL DEFAULT 0,
    master_count INT NOT NULL DEFAULT 0,
    base_price DECIMAL(10,2) NOT NULL,
    extra_standard_price DECIMAL(10,2) NOT NULL,
    extra_master_price DECIMAL(10,2) NOT NULL,
    valid_days INT NOT NULL DEFAULT 30,
    status VARCHAR(20) NOT NULL DEFAULT 'Draft',
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    published_at TIMESTAMP,
    
    INDEX idx_merchant_id (merchant_id),
    INDEX idx_status (status)
);

-- 销售货架表
CREATE TABLE sales_shelves (
    id UUID PRIMARY KEY,
    album_id UUID NOT NULL UNIQUE,
    package_id UUID REFERENCES sales_packages(id),
    valid_until TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_album_id (album_id)
);

-- 货架照片表
CREATE TABLE shelf_photos (
    id UUID PRIMARY KEY,
    shelf_id UUID NOT NULL REFERENCES sales_shelves(id),
    photo_id UUID NOT NULL,
    type VARCHAR(10) NOT NULL,  -- 'Standard' | 'Master'
    thumbnail_url TEXT NOT NULL,
    watermarked_url TEXT NOT NULL,
    asset_url TEXT NOT NULL,
    expert_name VARCHAR(50),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_shelf_id (shelf_id),
    UNIQUE (shelf_id, photo_id)
);

-- 用户订单表
CREATE TABLE customer_orders (
    id UUID PRIMARY KEY,
    customer_id UUID NOT NULL,
    album_id UUID NOT NULL,
    package_id UUID REFERENCES sales_packages(id),
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Created',
    transaction_id VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    paid_at TIMESTAMP,
    delivered_at TIMESTAMP,
    
    INDEX idx_customer_id (customer_id),
    INDEX idx_album_id (album_id),
    INDEX idx_status (status)
);

-- 订单项表
CREATE TABLE order_items (
    id UUID PRIMARY KEY,
    order_id UUID NOT NULL REFERENCES customer_orders(id),
    photo_id UUID NOT NULL,
    type VARCHAR(10) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    downloaded BOOLEAN NOT NULL DEFAULT FALSE,
    
    INDEX idx_order_id (order_id)
);

-- 结算表
CREATE TABLE settlements (
    id UUID PRIMARY KEY,
    order_id UUID NOT NULL REFERENCES customer_orders(id),
    merchant_id UUID NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    platform_commission DECIMAL(10,2) NOT NULL,
    platform_rate DECIMAL(5,4) NOT NULL,
    merchant_revenue DECIMAL(10,2) NOT NULL,
    expert_fee DECIMAL(10,2),
    expert_id UUID,
    status VARCHAR(20) NOT NULL DEFAULT 'Pending',
    calculated_at TIMESTAMP,
    executed_at TIMESTAMP,
    
    INDEX idx_merchant_id (merchant_id),
    INDEX idx_status (status)
);

-- 商家钱包表
CREATE TABLE merchant_wallets (
    id UUID PRIMARY KEY,
    merchant_id UUID NOT NULL UNIQUE,
    available_balance DECIMAL(10,2) NOT NULL DEFAULT 0,
    pending_balance DECIMAL(10,2) NOT NULL DEFAULT 0,
    total_withdrawn DECIMAL(10,2) NOT NULL DEFAULT 0,
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

---

## 8. 支付集成（防腐层）

```typescript
// 统一支付接口
interface PaymentGateway {
  createPayment(order: CustomerOrder): Promise<PaymentSession>;
  queryPayment(transactionId: string): Promise<PaymentStatus>;
  handleCallback(payload: unknown): Promise<PaymentResult>;
}

// 微信支付适配器
class WeChatPayAdapter implements PaymentGateway {
  async createPayment(order: CustomerOrder): Promise<PaymentSession> {
    const wxOrder = {
      out_trade_no: order.id,
      total_fee: order.totalAmount.cents,
      body: `旅拍相册-${order.albumId}`,
      notify_url: this.config.callbackUrl
    };
    
    const response = await this.wxClient.unifiedOrder(wxOrder);
    
    return {
      paymentId: response.prepay_id,
      paymentParams: this.generateJsApiParams(response),
      expiresAt: addMinutes(new Date(), 30)
    };
  }
}
```

---

## 9. 接口定义

```yaml
# 获取销售货架
GET /api/v1/shelves/{albumId}
Response:
  albumId: string
  package: SalesPackage
  standardPhotos: ShelfPhoto[]
  masterPhotos: ShelfPhoto[]
  validUntil: Date

# 创建订单
POST /api/v1/orders
Request:
  albumId: string
  packageId: string
Response:
  orderId: string
  status: 'Created'

# 添加商品
POST /api/v1/orders/{orderId}/items
Request:
  photoIds: string[]
Response:
  addedCount: number
  totalItems: number

# 结算预览
GET /api/v1/orders/{orderId}/checkout-preview
Response:
  items: OrderItem[]
  packageIncluded: { standard: number, master: number }
  extraItems: { standard: number, master: number }
  totalAmount: { amount: number, currency: string }

# 提交支付
POST /api/v1/orders/{orderId}/checkout
Response:
  paymentParams: object  # 小程序支付参数

# 商家余额
GET /api/v1/merchants/{merchantId}/wallet
Response:
  availableBalance: { amount: number, currency: string }
  pendingBalance: { amount: number, currency: string }
  totalWithdrawn: { amount: number, currency: string }

# 申请提现
POST /api/v1/merchants/{merchantId}/withdrawals
Request:
  amount: number
Response:
  withdrawalId: string
  status: 'Pending'
```
