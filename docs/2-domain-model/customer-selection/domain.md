# 📦 用户选片上下文 (Customer Selection)

## 1. 上下文概述

| 属性 | 描述 |
|-----|------|
| **职责边界** | 用户端的浏览、选片、购物车与购买体验 |
| **所属团队** | C端团队 |
| **核心聚合** | `SelectionSession`（选片会话）, `Cart`（购物车） |
| **用户界面** | 用户小程序 |

---

## 2. 领域模型

### 2.1 聚合根概览

```mermaid
classDiagram
    class SelectionSession {
        +SessionId id
        +CustomerId customerId
        +AlbumId albumId
        +SalesShelf shelf
        +List~PhotoId~ viewedPhotos
        +List~PhotoId~ comparedPhotos
        +SessionStatus status
        +Date startedAt
        +Date expiresAt
        --
        +viewPhoto(photoId)
        +comparePhotos(photoIds)
        +addToFavorites(photoId)
        +removeFromFavorites(photoId)
    }

    class Cart {
        +CartId id
        +SessionId sessionId
        +CustomerId customerId
        +List~CartItem~ items
        +Date updatedAt
        --
        +addItem(photoId, type)
        +removeItem(photoId)
        +clear()
        +calculateTotal(package)
        +toOrder()
    }

    class CartItem {
        +PhotoId photoId
        +PhotoType type
        +String thumbnailUrl
        +Money price
        +Date addedAt
    }

    class Favorites {
        +CustomerId customerId
        +AlbumId albumId
        +List~PhotoId~ photoIds
    }

    SelectionSession "1" -- "1" Cart
    SelectionSession "1" -- "1" Favorites
    Cart "1" *-- "many" CartItem
```

### 2.2 值对象

```typescript
// 会话状态
type SessionStatus = 
  | 'Active'      // 活跃中
  | 'Idle'        // 空闲（超过5分钟无操作）
  | 'Expired'     // 已过期
  | 'Completed';  // 已完成购买

// 照片类型
type PhotoType = 'Raw' | 'Refined' | 'Master';

// 购物车项
interface CartItem {
  photoId: PhotoId;
  type: PhotoType;
  thumbnailUrl: string;
  watermarkedUrl: string;
  price: Money;
  addedAt: Date;
}

// 照片详情（展示用）
  photoId: PhotoId;
  type: PhotoType;
  thumbnailUrl: string;
  watermarkedUrl: string;  // 水印预览
  expertName?: string;     // 大师级别专家名
  dimensions: { width: number; height: number };
}

// 对比视图
interface ComparisonView {
  photos: PhotoDetail[];
  maxCompareCount: number;
}
```

---

## 3. 业务规则

### 3.1 不变量 (Invariants)

| 规则ID | 描述 |
|--------|------|
| SEL-001 | 会话必须关联有效的相册 |
| SEL-002 | 会话有效期为 24 小时 |
| SEL-003 | 同时对比照片不超过 4 张 |
| SEL-004 | 收藏照片不超过 50 张 |
| CRT-001 | 购物车商品不超过 100 张 |
| CRT-002 | 购物车 30 分钟无操作自动清空 |
| CRT-003 | 同一照片不可重复加入购物车 |

### 3.2 选片体验策略

```typescript
// 选片会话策略
class SelectionSessionPolicy {
  static readonly SESSION_DURATION_HOURS = 24;
  static readonly IDLE_TIMEOUT_MINUTES = 5;
  static readonly MAX_COMPARE_COUNT = 4;
  static readonly MAX_FAVORITES_COUNT = 50;
  
  static isSessionValid(session: SelectionSession): boolean {
    if (session.status === 'Expired' || session.status === 'Completed') {
      return false;
    }
    return new Date() < session.expiresAt;
  }
  
  static canCompare(count: number): boolean {
    return count <= this.MAX_COMPARE_COUNT;
  }
}

// 购物车策略
class CartPolicy {
  static readonly MAX_ITEMS = 100;
  static readonly IDLE_TIMEOUT_MINUTES = 30;
  
  static canAddItem(cart: Cart): boolean {
    return cart.items.length < this.MAX_ITEMS;
  }
  
  static isDuplicate(cart: Cart, photoId: PhotoId): boolean {
    return cart.items.some(item => item.photoId === photoId);
  }
}
```

---

## 4. 选片交互设计

### 4.1 照片浏览模式

```typescript
// 浏览模式
type ViewMode = 
  | 'Grid'      // 网格视图（快速浏览）
  | 'Swipe'     // 滑动视图（详细查看）
  | 'Compare';  // 对比视图

// 照片排序
type SortOrder = 
  | 'Default'   // 默认顺序
  | 'TypeFirst' // Y 类优先
  | 'Random';   // 随机排序

// 筛选条件
interface FilterCriteria {
  type?: PhotoType;
  inFavorites?: boolean;
  inCart?: boolean;
}
```

### 4.2 沉浸式选片体验

```typescript
// 选片会话服务
class SelectionService {
  // 开始选片会话
  async startSession(customerId: CustomerId, albumId: AlbumId): Promise<SelectionSession> {
    // 1. 验证相册有效性
    const shelf = await this.shelfService.getShelf(albumId);
    if (!shelf || shelf.validUntil < new Date()) {
      throw new AlbumExpiredException(albumId);
    }
    
    // 2. 创建会话
    const session = SelectionSession.create({
      customerId,
      albumId,
      shelf,
      expiresAt: addHours(new Date(), 24)
    });
    
    // 3. 发布事件
    await this.eventPublisher.publish(new SelectionSessionStarted({
      sessionId: session.id,
      customerId,
      albumId
    }));
    
    return session;
  }
  
  // 查看照片详情
  async viewPhoto(sessionId: SessionId, photoId: PhotoId): Promise<PhotoDetail> {
    const session = await this.sessionRepository.findById(sessionId);
    
    // 记录浏览行为
    session.viewPhoto(photoId);
    await this.sessionRepository.save(session);
    
    // 发布事件（用于分析）
    await this.eventPublisher.publish(new PhotoViewed({
      sessionId,
      photoId,
      viewedAt: new Date()
    }));
    
    return this.buildPhotoDetail(session.shelf, photoId);
  }
  
  // 对比照片
  async comparePhotos(sessionId: SessionId, photoIds: PhotoId[]): Promise<ComparisonView> {
    if (photoIds.length > SelectionSessionPolicy.MAX_COMPARE_COUNT) {
      throw new TooManyPhotosToCompareException();
    }
    
    const session = await this.sessionRepository.findById(sessionId);
    session.comparePhotos(photoIds);
    
    return {
      photos: photoIds.map(id => this.buildPhotoDetail(session.shelf, id)),
      maxCompareCount: SelectionSessionPolicy.MAX_COMPARE_COUNT
    };
  }
}
```

---

## 5. 购物车与结算

### 5.1 购物车逻辑

```typescript
class CartService {
  // 加入购物车
  async addToCart(cartId: CartId, photoId: PhotoId): Promise<Cart> {
    const cart = await this.cartRepository.findById(cartId);
    const session = await this.sessionRepository.findById(cart.sessionId);
    
    // 验证规则
    if (!CartPolicy.canAddItem(cart)) {
      throw new CartFullException();
    }
    if (CartPolicy.isDuplicate(cart, photoId)) {
      throw new DuplicateCartItemException(photoId);
    }
    
    // 获取照片信息
    const photo = session.shelf.findPhoto(photoId);
    
    // 添加到购物车
    cart.addItem({
      photoId,
      type: photo.type,
      thumbnailUrl: photo.thumbnailUrl,
      watermarkedUrl: photo.watermarkedUrl,
      price: this.calculateItemPrice(photo, session.shelf.package),
      addedAt: new Date()
    });
    
    await this.cartRepository.save(cart);
    
    // 发布事件
    await this.eventPublisher.publish(new ItemAddedToCart({
      cartId,
      photoId,
      photoType: photo.type
    }));
    
    return cart;
  }
  
  // 计算总价
  calculateTotal(cart: Cart, pkg: SalesPackage): CartSummary {
    const standardItems = cart.items.filter(i => i.type === 'Standard');
    const masterItems = cart.items.filter(i => i.type === 'Master');
    
    // 套餐内数量
    const includedRefined = Math.min(refinedItems.length, pkg.refinedCount);
    // 大师精修作为权益，通常全部包含或根据套餐配置
    const includedMaster = masterItems.length; 
    
    // 加购数量
    const extraRefined = Math.max(0, refinedItems.length - pkg.refinedCount);
    const extraMaster = Math.max(0, masterItems.length - pkg.masterCount);
    
    // 计算费用
    const basePrice = pkg.basePrice;
    const extraStandardFee = pkg.extraStandardPrice.multiply(extraStandard);
    const extraMasterFee = pkg.extraMasterPrice.multiply(extraMaster);
    const totalAmount = basePrice.add(extraStandardFee).add(extraMasterFee);
    
    return {
      items: cart.items,
      packageInfo: {
        name: pkg.name,
        includedRefined,
        includedMaster,
        extraRefined,
        extraMaster
      },
      breakdown: {
        basePrice,
        extraRefinedFee: pkg.extraRefinedPrice.multiply(extraRefined),
        extraMasterFee: pkg.extraMasterPrice.multiply(extraMaster),
        totalAmount: basePrice.add(pkg.extraRefinedPrice.multiply(extraRefined)).add(pkg.extraMasterPrice.multiply(extraMaster))
      }
    };
  }
  
  // 提交结算
  async checkout(cartId: CartId): Promise<CheckoutResult> {
    const cart = await this.cartRepository.findById(cartId);
    const session = await this.sessionRepository.findById(cart.sessionId);
    
    // 创建订单（调用 Sales Commerce）
    const order = await this.orderService.createOrder({
      customerId: session.customerId,
      albumId: session.albumId,
      packageId: session.shelf.package.id,
      items: cart.items.map(item => ({
        photoId: item.photoId,
        type: item.type
      }))
    });
    
    // 发布事件
    await this.eventPublisher.publish(new CheckoutCompleted({
      cartId,
      orderId: order.id,
      customerId: session.customerId
    }));
    
    return {
      orderId: order.id,
      paymentParams: order.paymentParams
    };
  }
}
```

---

## 6. 命令与查询

### 6.1 命令 (Commands)

| 命令 | 描述 | 前置条件 | 触发事件 |
|-----|------|---------|---------|
| `StartSession` | 开始选片 | 相册有效 | `SessionStarted` |
| `ViewPhoto` | 查看照片 | 会话有效 | `PhotoViewed` |
| `ComparePhotos` | 对比照片 | 数量不超过4张 | `PhotosCompared` |
| `AddToFavorites` | 收藏照片 | 收藏数未满 | `PhotoFavorited` |
| `AddToCart` | 加购 | 购物车未满 | `ItemAddedToCart` |
| `RemoveFromCart` | 移除购物车 | 商品存在 | `ItemRemovedFromCart` |
| `RequestRevision` | 申请返修 | 订单已支付 | `RevisionRequested` |
| `Checkout` | 结算 | 购物车不为空 | `CheckoutCompleted` |

### 6.2 查询 (Queries)

| 查询 | 描述 | 返回 |
|-----|------|------|
| `GetSession` | 获取会话 | `SessionDetail` |
| `GetShelfPhotos` | 货架照片列表 | `Page<PhotoThumbnail>` |
| `GetPhotoDetail` | 照片详情 | `PhotoDetail` |
| `GetFavorites` | 收藏列表 | `List<PhotoThumbnail>` |
| `GetCart` | 购物车 | `CartDetail` |
| `GetCartSummary` | 结算预览 | `CartSummary` |

---

## 7. 领域事件

### 7.1 SelectionSessionStarted

```typescript
interface SelectionSessionStarted {
  eventType: 'SelectionSessionStarted';
  aggregateId: string;  // sessionId
  payload: {
    sessionId: string;
    customerId: string;
    albumId: string;
    entryMethod: 'QRCode' | 'Link' | 'MiniProgram';
    deviceInfo: {
      platform: string;
      model?: string;
    };
    startedAt: Date;
  };
}

// 消费者：Analytics（用户行为分析）
```

### 7.2 PhotoViewed

```typescript
interface PhotoViewed {
  eventType: 'PhotoViewed';
  aggregateId: string;  // sessionId
  payload: {
    sessionId: string;
    customerId: string;
    photoId: string;
    photoType: 'Standard' | 'Master';
    viewDuration?: number;  // 毫秒
    viewedAt: Date;
  };
}

// 消费者：Analytics（照片热度分析）
```

### 7.3 ItemAddedToCart

```typescript
interface ItemAddedToCart {
  eventType: 'ItemAddedToCart';
  aggregateId: string;  // cartId
  payload: {
    cartId: string;
    sessionId: string;
    customerId: string;
    photoId: string;
    photoType: 'Standard' | 'Master';
    cartTotalItems: number;
    addedAt: Date;
  };
}

// 消费者：Analytics（转化率分析）
```

### 7.4 CheckoutCompleted

```typescript
interface CheckoutCompleted {
  eventType: 'CheckoutCompleted';
  aggregateId: string;  // cartId
  payload: {
    cartId: string;
    sessionId: string;
    customerId: string;
    orderId: string;
    itemCount: number;
    totalAmount: number;
    completedAt: Date;
  };
}

// 消费者：Sales Commerce（订单创建）
```

### 7.5 RevisionRequested

```typescript
interface RevisionRequested {
  eventType: 'RevisionRequested';
  aggregateType: 'RevisionRequest';
  payload: {
    requestId: string;
    orderId: string;
    photoId: string;
    opinion: string;
    requestedAt: Date;
  };
}
```

---

## 8. 数据模型

```sql
-- 选片会话表（可使用 Redis 存储）
CREATE TABLE selection_sessions (
    id UUID PRIMARY KEY,
    customer_id UUID NOT NULL,
    album_id UUID NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Active',
    started_at TIMESTAMP NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMP NOT NULL,
    last_active_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_customer_id (customer_id),
    INDEX idx_album_id (album_id),
    INDEX idx_expires_at (expires_at)
);

-- 浏览记录表
CREATE TABLE view_records (
    id UUID PRIMARY KEY,
    session_id UUID NOT NULL,
    photo_id UUID NOT NULL,
    view_count INT NOT NULL DEFAULT 1,
    total_duration INT NOT NULL DEFAULT 0,  -- 毫秒
    first_viewed_at TIMESTAMP NOT NULL DEFAULT NOW(),
    last_viewed_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_session_id (session_id),
    UNIQUE (session_id, photo_id)
);

-- 收藏表
CREATE TABLE favorites (
    id UUID PRIMARY KEY,
    customer_id UUID NOT NULL,
    album_id UUID NOT NULL,
    photo_id UUID NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_customer_album (customer_id, album_id),
    UNIQUE (customer_id, album_id, photo_id)
);

-- 购物车表（可使用 Redis 存储）
CREATE TABLE carts (
    id UUID PRIMARY KEY,
    session_id UUID NOT NULL,
    customer_id UUID NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_session_id (session_id)
);

-- 购物车商品表
CREATE TABLE cart_items (
    id UUID PRIMARY KEY,
    cart_id UUID NOT NULL REFERENCES carts(id),
    photo_id UUID NOT NULL,
    type VARCHAR(10) NOT NULL,
    thumbnail_url TEXT NOT NULL,
    added_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_cart_id (cart_id),
    UNIQUE (cart_id, photo_id)
);
```

---

## 9. 接口定义

```yaml
# 开始选片会话
POST /api/v1/selection/sessions
Request:
  albumId: string
  entryMethod: 'QRCode' | 'Link' | 'MiniProgram'
Response:
  sessionId: string
  shelf: SalesShelf
  expiresAt: Date

# 获取货架照片
GET /api/v1/selection/sessions/{sessionId}/photos
Query:
  type?: 'Standard' | 'Master'
  page?: number
  pageSize?: number
  sortBy?: 'Default' | 'TypeFirst' | 'Random'
Response:
  photos: PhotoThumbnail[]
  total: number
  hasMore: boolean

# 查看照片详情
GET /api/v1/selection/sessions/{sessionId}/photos/{photoId}
Response:
  photoId: string
  type: string
  watermarkedUrl: string
  thumbnailUrl: string
  expertName?: string
  dimensions: { width: number, height: number }

# 对比照片
POST /api/v1/selection/sessions/{sessionId}/compare
Request:
  photoIds: string[]  # 最多4张
Response:
  photos: PhotoDetail[]

# 收藏照片
POST /api/v1/selection/sessions/{sessionId}/favorites
Request:
  photoId: string
Response:
  favoriteCount: number

# 获取购物车
GET /api/v1/selection/carts/{cartId}
Response:
  items: CartItem[]
  summary: CartSummary

# 加入购物车
POST /api/v1/selection/carts/{cartId}/items
Request:
  photoId: string
Response:
  item: CartItem
  cartTotalItems: number

# 结算预览
GET /api/v1/selection/carts/{cartId}/checkout-preview
Response:
  items: CartItem[]
  packageInfo: { ... }
  breakdown: { ... }
  totalAmount: { amount: number, currency: string }

# 提交结算
POST /api/v1/selection/carts/{cartId}/checkout
Response:
  orderId: string
  paymentParams: object
```
