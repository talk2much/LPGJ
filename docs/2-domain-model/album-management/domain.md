# 📦 相册管理上下文 (Album Management)

## 1. 上下文概述

| 属性 | 描述 |
|-----|------|
| **职责边界** | 管理从底片上传到初修完成的全生命周期 |
| **所属团队** | 商家端团队 |
| **核心聚合** | `Album`（相册）, `RawPhoto`（底片） |
| **用户界面** | 商家 Web 工作台、商家小程序 |

---

## 2. 领域模型

### 2.1 聚合根：Album（相册）

```mermaid
classDiagram
    class Album {
        +AlbumId id
        +MerchantId merchantId
        +String title
        +AlbumStatus status
        +List~RawPhoto~ photos
        +Date createdAt
        +Date expiresAt
        +Int validDays
        --
        +uploadPhotos(files)
        +startBaseRetouch()
        +markAsReady()
        +extend(days)
        +archive()
    }

    class RawPhoto {
        +PhotoId id
        +AlbumId albumId
        +String originalUrl
        +String baseRetouchUrl
        +String thumbnailUrl
        +PhotoStatus status
        +PhotoMetadata metadata
    }

    class PhotoMetadata {
        +Int width
        +Int height
        +Int fileSize
        +String format
        +Date capturedAt
    }

    Album "1" *-- "many" RawPhoto
    RawPhoto *-- PhotoMetadata
```

### 2.2 值对象

```typescript
// 相册状态
type AlbumStatus = 
  | 'Created'     // 已创建，等待上传
  | 'Uploading'   // 上传中
  | 'Processing'  // L1初修处理中
  | 'Ready'       // 待售卖（初修完成）
  | 'Selling'     // 售卖中
  | 'Expired'     // 已过期
  | 'Archived';   // 已归档

// 照片状态
type PhotoStatus = 
  | 'Uploaded'        // 已上传
  | 'BaseRetouching'  // 初修中
  | 'BaseRetouched'   // 初修完成
  | 'SelectedForX'    // 已选入X管道
  | 'SelectedForY';   // 已选入Y管道

// 照片元数据
interface PhotoMetadata {
  width: number;
  height: number;
  fileSize: number;      // bytes
  format: 'jpg' | 'jpeg';
  capturedAt?: Date;     // EXIF 拍摄时间
  cameraModel?: string;  // EXIF 相机型号
}
```

---

## 3. 业务规则

### 3.1 不变量 (Invariants)

| 规则ID | 描述 |
|--------|------|
| ALB-001 | 相册必须属于一个有效商家 |
| ALB-002 | 相册标题长度不超过 100 字符 |
| ALB-003 | 单个相册照片数量上限为 2000 张 |
| ALB-004 | 只有 `Ready` 状态的相册可以进入 `Selling` 状态 |
| ALB-005 | `Expired` 状态的相册不可恢复 |
| PHO-001 | 照片格式必须为 JPG/JPEG |
| PHO-002 | 单张照片大小不超过 50MB |
| PHO-003 | 只有 `BaseRetouched` 状态的照片可选入 X 管道 |
| PHO-004 | 只有 `Uploaded` 或 `BaseRetouched` 状态的照片可选入 Y 管道 |

### 3.2 业务策略

```typescript
// 相册有效期策略
class AlbumExpirationPolicy {
  static readonly DEFAULT_VALID_DAYS = 30;
  static readonly MAX_EXTENSION_DAYS = 90;
  
  static calculateExpiresAt(createdAt: Date, validDays: number): Date {
    return addDays(createdAt, validDays);
  }
  
  static canExtend(album: Album): boolean {
    return album.status !== 'Expired' && album.status !== 'Archived';
  }
}

// 照片上传策略
class PhotoUploadPolicy {
  static readonly ALLOWED_FORMATS = ['jpg', 'jpeg'];
  static readonly MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
  static readonly MAX_PHOTOS_PER_ALBUM = 2000;
  
  static validate(file: File, album: Album): ValidationResult {
    if (!this.ALLOWED_FORMATS.includes(file.type)) {
      return { valid: false, error: 'FORMAT_NOT_SUPPORTED' };
    }
    if (file.size > this.MAX_FILE_SIZE) {
      return { valid: false, error: 'FILE_TOO_LARGE' };
    }
    if (album.photos.length >= this.MAX_PHOTOS_PER_ALBUM) {
      return { valid: false, error: 'ALBUM_FULL' };
    }
    return { valid: true };
  }
}
```

---

## 4. 命令与查询

### 4.1 命令 (Commands)

| 命令 | 描述 | 前置条件 | 触发事件 |
|-----|------|---------|---------|
| `CreateAlbum` | 创建新相册 | 商家已通过认证 | `AlbumCreated` |
| `UploadPhotos` | 批量上传底片 | 相册状态为 Created/Uploading | `PhotosUploaded` |
| `StartBaseRetouch` | 触发L1初修 | 相册状态为 Uploading | `BaseRetouchStarted` |
| `CompleteBaseRetouch` | 标记初修完成 | 所有照片已完成初修 | `BaseRetouchCompleted` |
| `SelectPhotosForX` | 选择照片进入X管道 | 照片状态为 BaseRetouched | `PhotosSelectedForX` |
| `SelectPhotosForY` | 选择照片进入Y管道 | 照片状态为 Uploaded/BaseRetouched | `PhotosSelectedForY` |
| `ExtendAlbum` | 延长相册有效期 | 相册未过期 | `AlbumExtended` |
| `ArchiveAlbum` | 归档相册 | 相册已过期或主动归档 | `AlbumArchived` |

### 4.2 查询 (Queries)

| 查询 | 描述 | 返回 |
|-----|------|------|
| `GetAlbumById` | 获取相册详情 | `AlbumDetail` |
| `ListMerchantAlbums` | 商家相册列表（分页） | `Page<AlbumSummary>` |
| `GetAlbumPhotos` | 获取相册照片（分页） | `Page<PhotoThumbnail>` |
| `GetPhotoDetail` | 获取照片详情 | `PhotoDetail` |
| `GetAlbumStats` | 相册统计信息 | `AlbumStats` |

---

## 5. 领域事件

### 5.1 AlbumCreated

```typescript
interface AlbumCreated {
  eventType: 'AlbumCreated';
  aggregateId: string;  // albumId
  payload: {
    albumId: string;
    merchantId: string;
    title: string;
    validDays: number;
    expiresAt: Date;
  };
}
```

### 5.2 PhotosUploaded

```typescript
interface PhotosUploaded {
  eventType: 'PhotosUploaded';
  aggregateId: string;  // albumId
  payload: {
    albumId: string;
    photos: Array<{
      photoId: string;
      originalUrl: string;
      thumbnailUrl: string;
      metadata: PhotoMetadata;
    }>;
    batchId: string;  // 上传批次ID
    totalCount: number;
  };
}
```

### 5.3 BaseRetouchCompleted

```typescript
interface BaseRetouchCompleted {
  eventType: 'BaseRetouchCompleted';
  aggregateId: string;  // albumId
  payload: {
    albumId: string;
    photos: Array<{
      photoId: string;
      baseRetouchUrl: string;
      thumbnailUrl: string;
    }>;
    processingDuration: number;  // 毫秒
  };
}

// 消费者：Retouching Production（等待商家选片）
```

---

## 6. 外部依赖

### 6.1 基础设施依赖

| 依赖 | 用途 |
|-----|------|
| OSS (阿里云/AWS S3) | 存储原始底片与初修图 |
| 美图云修 API | L1 自动化初修处理 |
| 消息队列 (RabbitMQ) | 异步任务分发 |

### 6.2 上下文依赖

| 依赖上下文 | 交互方式 | 说明 |
|-----------|---------|------|
| Identity & Access | API 调用 | 验证商家身份 |
| Retouching Production | 发布事件 | 通知初修完成 |

---

## 7. 数据模型

### 7.1 数据表结构

```sql
-- 相册表
CREATE TABLE albums (
    id UUID PRIMARY KEY,
    merchant_id UUID NOT NULL REFERENCES merchants(id),
    title VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Created',
    photo_count INT NOT NULL DEFAULT 0,
    valid_days INT NOT NULL DEFAULT 30,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMP NOT NULL,
    archived_at TIMESTAMP,
    
    INDEX idx_merchant_id (merchant_id),
    INDEX idx_status (status),
    INDEX idx_expires_at (expires_at)
);

-- 底片表
CREATE TABLE raw_photos (
    id UUID PRIMARY KEY,
    album_id UUID NOT NULL REFERENCES albums(id),
    original_url TEXT NOT NULL,
    base_retouch_url TEXT,
    thumbnail_url TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'Uploaded',
    metadata JSONB,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_album_id (album_id),
    INDEX idx_status (status)
);
```

---

## 8. 接口定义

### 8.1 REST API

```yaml
# 创建相册
POST /api/v1/albums
Request:
  merchantId: string
  title: string
  validDays?: number (default: 30)
Response:
  albumId: string
  status: 'Created'

# 获取上传凭证
POST /api/v1/albums/{albumId}/upload-tokens
Request:
  fileCount: number
  files: Array<{ filename: string, size: number }>
Response:
  tokens: Array<{
    photoId: string
    uploadUrl: string  # OSS 直传 URL
    headers: object
  }>

# 确认上传完成
POST /api/v1/albums/{albumId}/upload-complete
Request:
  photoIds: string[]
Response:
  uploadedCount: number

# 触发初修
POST /api/v1/albums/{albumId}/start-base-retouch
Response:
  taskId: string
  estimatedDuration: number  # 秒

# 选片（X管道）
POST /api/v1/albums/{albumId}/select-for-standard
Request:
  photoIds: string[]
Response:
  selectedCount: number

# 选片（Y管道）
POST /api/v1/albums/{albumId}/select-for-master
Request:
  items: Array<{
    photoId: string
    merchantRemark: string
  }>
Response:
  selectedCount: number
```
