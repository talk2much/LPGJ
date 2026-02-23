# 🔔 相册管理事件 (Domain Events)

本文档定义了相册管理上下文中发布的领域事件，这些事件驱动了与其他上下文的交互。

## 1. 核心流程事件

### 1.1 AlbumCreated
当成功创建了一个新相册位时发布。

| 负载 (Payload) | 描述 |
|---------------|------|
| `albumId` | 相册 ID |
| `merchantId` | 商家 ID |
| `title` | 相册标题 |
| `expiresAt` | 初始过期时间 |

---

### 1.2 PhotosUploaded
当一批底片上传成功并完成元数据解析后发布。

| 负载 (Payload) | 描述 |
|---------------|------|
| `albumId` | 相册 ID |
| `batchId` | 上传批次 ID |
| `count` | 上传成功的照片数量 |
| `photos` | 包含 `photoId` 和 `originalUrl` 的简要列表 |

---

### 1.3 BaseRetouchStarted
当 L1 初修管道开始处理一个相册的照片时发布。

| 负载 (Payload) | 描述 |
|---------------|------|
| `albumId` | 相册 ID |
| `startTime` | 开始处理时间 |

---

### 1.4 BaseRetouchCompleted
当相册内所有照片完成 L1 初修后发布。
> **下游影响：** 触发 `Retouching Production` 上下文生成生产工单。

| 负载 (Payload) | 描述 |
|---------------|------|
| `albumId` | 相册 ID |
| `photoCount` | 处理总数 |
| `results` | 包含 `photoId` 和 `baseRetouchUrl` 的列表 |

---

## 2. 后期与归档事件

### 1.5 AlbumExtended
当相册有效期被延长时发布。

| 负载 (Payload) | 描述 |
|---------------|------|
| `albumId` | 相册 ID |
| `newExpiresAt` | 更新后的过期时间 |

---

### 1.6 AlbumArchived
当相册被归档或删除时发布，通常用于触发清理相关缓存或低频存储。

| 负载 (Payload) | 描述 |
|---------------|------|
| `albumId` | 相册 ID |
| `archivedAt` | 归档时间 |
