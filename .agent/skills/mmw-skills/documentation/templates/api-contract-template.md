---
title: [功能名称] API 契约
version: 1.0.0
status: Draft
created: YYYY-MM-DD
updated: YYYY-MM-DD
tags: [api, contract]
---

# [功能名称] API 契约

## 📋 接口列表

### 创建资源

**端点**: `POST /api/v1/resources`

**描述**: [接口功能描述]

**请求头**:

```
Authorization: Bearer {token}
Content-Type: application/json
```

**请求参数**:
| 参数名 | 类型 | 位置 | 必填 | 说明 | 示例 |
|--------|------|------|------|------|------|
| `name` | string | body | 是 | 资源名称 | "示例资源" |
| `type` | enum | body | 是 | 资源类型 | "TYPE_A" |

**请求示例**:

```json
{
  "name": "示例资源",
  "type": "TYPE_A",
  "metadata": {
    "key": "value"
  }
}
```

**响应 (201 Created)**:

```json
{
  "id": "res_abc123",
  "name": "示例资源",
  "type": "TYPE_A",
  "status": "ACTIVE",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

**错误响应**:

| 状态码 | 说明     | 响应示例                                 |
| ------ | -------- | ---------------------------------------- |
| 400    | 参数错误 | `{"message": "Invalid name format"}`     |
| 401    | 未认证   | `{"message": "Unauthorized"}`            |
| 403    | 权限不足 | `{"message": "Forbidden"}`               |
| 409    | 资源冲突 | `{"message": "Resource already exists"}` |

**权限要求**: `resource:create`

---

### 获取资源详情

**端点**: `GET /api/v1/resources/:id`

**描述**: [接口功能描述]

**路径参数**:
| 参数名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| `id` | string | 资源ID | "res_abc123" |

**查询参数**:
| 参数名 | 类型 | 必填 | 说明 | 默认值 |
|--------|------|------|------|--------|
| `include` | string | 否 | 包含关联数据 | - |

**响应 (200 OK)**:

```json
{
  "id": "res_abc123",
  "name": "示例资源",
  "type": "TYPE_A",
  "status": "ACTIVE"
}
```

**错误响应**:
| 状态码 | 说明 |
|--------|------|
| 404 | 资源不存在 |

**权限要求**: `resource:read`

---

### 更新资源

**端点**: `PATCH /api/v1/resources/:id`

[按照上述格式继续]

---

### 删除资源

**端点**: `DELETE /api/v1/resources/:id`

[按照上述格式继续]

---

### 列表查询

**端点**: `GET /api/v1/resources`

**查询参数**:
| 参数名 | 类型 | 必填 | 说明 | 默认值 |
|--------|------|------|------|--------|
| `page` | number | 否 | 页码 | 1 |
| `pageSize` | number | 否 | 每页数量 | 20 |
| `status` | enum | 否 | 状态筛选 | - |

**响应 (200 OK)**:

```json
{
  "data": [
    {
      "id": "res_abc123",
      "name": "示例资源"
    }
  ],
  "meta": {
    "total": 100,
    "page": 1,
    "pageSize": 20,
    "totalPages": 5
  }
}
```

## 🔐 认证与授权

**认证方式**: JWT Bearer Token

**权限列表**:
| 权限代码 | 说明 |
|----------|------|
| `resource:create` | 创建资源 |
| `resource:read` | 读取资源 |
| `resource:update` | 更新资源 |
| `resource:delete` | 删除资源 |

## 📊 数据模型

### Resource Schema (Zod)

```typescript
const ResourceSchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  type: z.enum(['TYPE_A', 'TYPE_B']),
  status: z.enum(['ACTIVE', 'INACTIVE']),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})
```

## 🔗 相关文档

- [领域模型文档](./domain-model.md)
- [数据库设计文档](./database-schema.md)
