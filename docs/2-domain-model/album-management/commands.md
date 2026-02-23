# ⌨️ 相册管理命令 (Commands)

本文档详细定义了相册管理上下文中的所有命令（写操作）。

## 1. 相册生命周期命令

### 1.1 CreateAlbum
创建一个新的相册位，准备接收上传的底片。

| 字段 | 类型 | 描述 |
|-----|------|------|
| `albumId` | UUID | 相册唯一标识 |
| `merchantId` | UUID | 所属商家 ID |
| `title` | String | 相册名称（如：丽江古城旅拍 20240101） |
| `validDays` | Integer | 有效天数（默认 30） |

**前置条件：**
- 商家处于激活状态。
- 相册标题合法。

---

### 1.2 UploadPhotos
批量上传底片资产。

| 字段 | 类型 | 描述 |
|-----|------|------|
| `albumId` | UUID | 相册 ID |
| `photos` | List | 照片列表，包含 `photoId`, `originalUrl`, `metadata` |
| `batchId` | UUID | 上传批次 ID |

**前置条件：**
- 相册状态为 `Created` 或 `Uploading`。
- 照片格式必须为 JPG。

---

### 1.3 StartBaseRetouch
触发 AI 自动化初修管道（L1 层级处理）。

| 字段 | 类型 | 描述 |
|-----|------|------|
| `albumId` | UUID | 相册 ID |
| `presetId` | String | 预设修图风格（可选） |

**前置条件：**
- 相册内至少有一张照片。
- 相册状态为 `Uploading`。

---

### 1.4 CompleteBaseRetouch
当 AI 管道处理完成后，系统触发此命令以同步状态。

| 字段 | 类型 | 描述 |
|-----|------|------|
| `albumId` | UUID | 相册 ID |
| `results` | List | 初修结果图列表，包含 `photoId`, `baseRetouchUrl` |

---

## 2. 相册维护命令

### 1.5 ExtendAlbum
延长相册的有效期。

| 字段 | 类型 | 描述 |
|-----|------|------|
| `albumId` | UUID | 相册 ID |
| `days` | Integer | 延长时间（天） |

---

### 1.6 ArchiveAlbum
主动归档相册，使其不可再被用户访问或购买。

| 字段 | 类型 | 描述 |
|-----|------|------|
| `albumId` | UUID | 相册 ID |
| `reason` | String | 归档原因 |
