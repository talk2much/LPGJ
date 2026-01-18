# 🔍 相册管理查询 (Queries)

本文档定义了相册管理上下文中的查询操作（读操作）。

## 1. 商家端查询

### 1.1 ListMerchantAlbums
获取商家的相册列表，支持按状态和时间排序。

| 参数 | 类型 | 描述 |
|-----|------|------|
| `merchantId` | UUID | 商家唯一标识 |
| `status` | AlbumStatus | 按状态过滤（可选） |
| `keyword` | String | 按标题模糊搜索 |
| `page` | Integer | 页码 |

**返回：** `Page<AlbumSummary>`

---

### 1.2 GetAlbumDetail
获取相册的完整信息，包括照片统计。

| 参数 | 类型 | 描述 |
|-----|------|------|
| `albumId` | UUID | 相册 ID |

**返回：** `AlbumDetail` 对象

---

### 1.3 GetAlbumPhotos
分页获取相册内的照片。

| 参数 | 类型 | 描述 |
|-----|------|------|
| `albumId` | UUID | 相册 ID |
| `status` | PhotoStatus | 按照片状态过滤 |
| `page` | Integer | 页码 |

**返回：** `Page<PhotoItem>`

---

## 2. 统计与分析查询

### 1.4 GetAlbumStats
获取相册的运营指标。

| 目标 | 指标 |
|-----|------|
| **上传总数** | 相册内原始底片总数 |
| **初修进度** | L1 管道完成百分比 |
| **空间占用** | 相册总文件大小 (GB) |
| **剩余有效期** | 距离过期的小数天数 |

---

### 1.5 BatchCheckPhotosStatus
批量检查一组照片的当前状态，常用于前端轮询初修进度。

| 参数 | 类型 | 描述 |
|-----|------|------|
| `photoIds` | List<UUID> | 照片 ID 列表 |

**返回：** `Map<UUID, PhotoStatus>`
