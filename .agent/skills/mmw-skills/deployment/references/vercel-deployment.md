# Vercel 部署方案

完整的 Vercel 部署解决方案，适用于快速迭代和无需运维的项目。

## 目录

- [服务选型](#服务选型)
- [Next.js 部署](#nextjs-部署)
- [Serverless Functions](#serverless-functions)
- [Vercel Postgres](#vercel-postgres)
- [Vercel Blob](#vercel-blob)
- [Edge Functions](#edge-functions)
- [环境变量管理](#环境变量管理)
- [成本估算](#成本估算)

## 服务选型

### 架构概览

```
┌─────────────────────────────────────────────┐
│           Vercel Edge Network               │
│         (全球 CDN + Edge Runtime)            │
└──────────────┬──────────────────────────────┘
               │
       ┌───────┴────────┐
       │                │
┌──────▼──────┐  ┌──────▼──────────┐
│  Next.js    │  │   Serverless    │
│   (Web)     │  │   Functions     │
│             │  │   (API)         │
└─────────────┘  └──────┬──────────┘
                        │
                ┌───────┴────────┐
                │                │
         ┌──────▼──────┐  ┌──────▼──────┐
         │   Vercel    │  │   Vercel    │
         │  Postgres   │  │    Blob     │
         │  (数据库)    │  │  (文件存储)  │
         └─────────────┘  └─────────────┘
```

### 服务清单

| 服务                 | 用途              | 定价              |
| -------------------- | ----------------- | ----------------- |
| Vercel Hosting       | Next.js 托管      | 免费层 + 按需付费 |
| Serverless Functions | API 后端          | 免费 100GB-Hrs/月 |
| Edge Functions       | 边缘计算          | 免费 500k 请求/月 |
| Vercel Postgres      | PostgreSQL 数据库 | 免费层 256MB      |
| Vercel Blob          | 文件存储          | 免费层 1GB        |

## Next.js 部署

### 1. 项目配置

**安装 Vercel CLI**:

```bash
npm install -g vercel
```

**配置 `vercel.json`**:

```json
{
  "buildCommand": "pnpm build",
  "devCommand": "pnpm dev",
  "installCommand": "pnpm install",
  "framework": "nextjs",
  "regions": ["hkg1", "sin1"],
  "env": {
    "DATABASE_URL": "@database-url",
    "REDIS_URL": "@redis-url",
    "JWT_SECRET": "@jwt-secret"
  }
}
```

### 2. 部署流程

**首次部署**:

```bash
# 登录 Vercel
vercel login

# 部署到生产环境
vercel --prod
```

**自动部署 (GitHub 集成)**:

1. 在 Vercel 控制台连接 GitHub 仓库
2. 配置自动部署规则:
   - `main` 分支 → 生产环境
   - `staging` 分支 → 预览环境
   - Pull Request → 预览环境

### 3. Next.js 配置优化

**`next.config.js`**:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // 输出模式
  output: 'standalone',

  // 图片优化
  images: {
    domains: ['blob.vercel-storage.com'],
    formats: ['image/avif', 'image/webp'],
  },

  // 国际化
  i18n: {
    locales: ['zh-CN', 'en-US'],
    defaultLocale: 'zh-CN',
  },

  // 性能优化
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // 环境变量
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
}

module.exports = nextConfig
```

## Serverless Functions

### 1. API Routes

**基础 API Route** (`app/api/hello/route.ts`):

```typescript
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  return NextResponse.json({ message: 'Hello from Vercel!' })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  // 处理业务逻辑

  return NextResponse.json({ success: true, data: body })
}
```

### 2. 使用 Prisma

**配置 Prisma**:

```typescript
// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

**API Route 使用数据库**:

```typescript
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'

import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const users = await prisma.user.findMany({
    take: 10,
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({ users })
}
```

### 3. 性能优化

**冷启动优化**:

```typescript
// 使用连接池
// DATABASE_URL="postgresql://user:pass@host/db?connection_limit=1&pool_timeout=10"

// 延迟加载大型依赖
export async function POST(request: NextRequest) {
  const { processImage } = await import('@/lib/heavy-image-processor')
  // ...
}
```

**超时配置**:

```typescript
// app/api/long-task/route.ts
export const maxDuration = 60 // 最长 60 秒 (Pro 计划)

export async function POST(request: NextRequest) {
  // 长时间运行的任务
}
```

## Vercel Postgres

### 1. 创建数据库

**使用 Vercel CLI**:

```bash
# 创建 Postgres 数据库
vercel postgres create

# 连接到数据库
vercel postgres connect
```

**获取连接字符串**:

```bash
# 查看环境变量
vercel env pull .env.local
```

### 2. Prisma 集成

**配置 Prisma Schema**:

```prisma
// prisma/schema.prisma
datasource db {
  provider  = "postgresql"
  url       = env("POSTGRES_PRISMA_URL") // 使用连接池
  directUrl = env("POSTGRES_URL_NON_POOLING") // 用于迁移
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

**运行迁移**:

```bash
# 本地开发
pnpm prisma migrate dev

# 生产环境 (通过 Vercel)
vercel env pull .env.production
pnpm prisma migrate deploy
```

### 3. 数据库管理

**使用 Prisma Studio**:

```bash
# 本地查看数据
pnpm prisma studio
```

**备份和恢复**:

```bash
# 导出数据
pg_dump $POSTGRES_URL_NON_POOLING > backup.sql

# 恢复数据
psql $POSTGRES_URL_NON_POOLING < backup.sql
```

## Vercel Blob

### 1. 配置 Blob Storage

**安装 SDK**:

```bash
pnpm add @vercel/blob
```

**上传文件**:

```typescript
// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server'

import { put } from '@vercel/blob'

export async function POST(request: NextRequest) {
  const form = await request.formData()
  const file = form.get('file') as File

  if (!file) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 })
  }

  const blob = await put(file.name, file, {
    access: 'public',
    addRandomSuffix: true,
  })

  return NextResponse.json({ url: blob.url })
}
```

### 2. 文件管理

**列出文件**:

```typescript
import { list } from '@vercel/blob'

export async function GET() {
  const { blobs } = await list()
  return NextResponse.json({ files: blobs })
}
```

**删除文件**:

```typescript
import { del } from '@vercel/blob'

export async function DELETE(request: NextRequest) {
  const { url } = await request.json()
  await del(url)
  return NextResponse.json({ success: true })
}
```

### 3. 图片优化

**使用 Next.js Image**:

```tsx
import Image from 'next/image'

export default function Avatar({ url }: { url: string }) {
  return <Image src={url} alt="Avatar" width={200} height={200} quality={90} />
}
```

## Edge Functions

### 1. Edge Middleware

**全局中间件** (`middleware.ts`):

```typescript
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // 地理位置信息
  const country = request.geo?.country || 'US'
  const city = request.geo?.city || 'Unknown'

  // 添加自定义响应头
  const response = NextResponse.next()
  response.headers.set('x-user-location', `${city}, ${country}`)

  return response
}

export const config = {
  matcher: '/api/:path*',
}
```

### 2. 认证中间件

```typescript
import { NextRequest, NextResponse } from 'next/server'

import { verifyJWT } from '@/lib/jwt'

export async function middleware(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const payload = await verifyJWT(token)

    // 将用户信息传递给 API Route
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-user-id', payload.userId)

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }
}

export const config = {
  matcher: '/api/protected/:path*',
}
```

### 3. A/B 测试

```typescript
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // 随机分配用户到不同版本
  const bucket = Math.random() < 0.5 ? 'A' : 'B'

  const response = NextResponse.next()
  response.cookies.set('ab-test-bucket', bucket)

  return response
}
```

## 环境变量管理

### 1. 配置环境变量

**通过 CLI**:

```bash
# 添加生产环境变量
vercel env add DATABASE_URL production

# 添加预览环境变量
vercel env add DATABASE_URL preview

# 添加开发环境变量
vercel env add DATABASE_URL development
```

**通过控制台**:

1. 进入项目设置 → Environment Variables
2. 添加变量名和值
3. 选择环境 (Production / Preview / Development)

### 2. 使用环境变量

**服务端**:

```typescript
// 可以访问所有环境变量
const dbUrl = process.env.DATABASE_URL
```

**客户端**:

```typescript
// 只能访问 NEXT_PUBLIC_ 前缀的变量
const apiUrl = process.env.NEXT_PUBLIC_API_URL
```

### 3. 本地开发

**拉取环境变量**:

```bash
# 拉取生产环境变量
vercel env pull .env.production.local

# 拉取开发环境变量
vercel env pull .env.local
```

## 部署策略

### 1. 预览部署

每个 Pull Request 自动创建预览部署：

```bash
# 查看预览部署
vercel ls

# 访问预览 URL
https://your-app-git-feature-branch-your-team.vercel.app
```

### 2. 生产部署

**自动部署**:

- 推送到 `main` 分支自动部署到生产环境

**手动部署**:

```bash
# 部署到生产环境
vercel --prod

# 指定分支部署
vercel --prod --branch staging
```

### 3. 回滚

**通过控制台**:

1. 进入 Deployments 页面
2. 找到之前的稳定版本
3. 点击 "Promote to Production"

**通过 CLI**:

```bash
# 查看部署历史
vercel ls

# 回滚到指定部署
vercel rollback <deployment-url>
```

## 性能优化

### 1. 缓存策略

**静态资源缓存**:

```typescript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}
```

### 2. 增量静态再生成 (ISR)

```typescript
// app/blog/[slug]/page.tsx
export const revalidate = 60 // 每 60 秒重新生成

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  return <article>{post.content}</article>
}
```

### 3. 按需重新验证

```typescript
// app/api/revalidate/route.ts
import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const { path } = await request.json()

  revalidatePath(path)

  return NextResponse.json({ revalidated: true })
}
```

## 监控和分析

### 1. Vercel Analytics

**启用 Analytics**:

```bash
pnpm add @vercel/analytics
```

```tsx
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### 2. Speed Insights

```bash
pnpm add @vercel/speed-insights
```

```tsx
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### 3. 日志查看

```bash
# 查看实时日志
vercel logs

# 查看特定部署的日志
vercel logs <deployment-url>
```

## 成本估算

### Hobby 计划 (免费)

| 资源                         | 限制            |
| ---------------------------- | --------------- |
| 带宽                         | 100 GB/月       |
| Serverless Function 执行时间 | 100 GB-Hrs/月   |
| Edge Function 请求           | 500k/月         |
| 构建时间                     | 6000 分钟/月    |
| Vercel Postgres              | 256 MB (免费层) |
| Vercel Blob                  | 1 GB (免费层)   |

**适用场景**: 个人项目、原型验证

### Pro 计划 ($20/月)

| 资源                         | 限制           |
| ---------------------------- | -------------- |
| 带宽                         | 1 TB/月        |
| Serverless Function 执行时间 | 1000 GB-Hrs/月 |
| Edge Function 请求           | 10M/月         |
| 构建时间                     | 24000 分钟/月  |
| Vercel Postgres              | 按需付费       |
| Vercel Blob                  | 按需付费       |

**适用场景**: 中小型商业项目

### Enterprise 计划 (定制)

- 无限带宽
- 专属支持
- SLA 保证
- 高级安全功能

**适用场景**: 大型企业项目

### 成本优化建议

1. **优化图片**: 使用 Next.js Image 自动优化
2. **启用缓存**: 减少 Serverless Function 调用
3. **使用 Edge Functions**: 比 Serverless Functions 更便宜
4. **监控使用量**: 定期检查 Analytics 避免超额

## 安全最佳实践

### 1. 环境变量安全

- ✅ 使用 Vercel Secrets 存储敏感信息
- ✅ 不要在客户端代码中暴露 API 密钥
- ✅ 定期轮换密钥

### 2. CORS 配置

```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  response.headers.set('Access-Control-Allow-Origin', 'https://your-domain.com')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  return response
}
```

### 3. Rate Limiting

```typescript
// app/api/protected/route.ts
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s'),
})

export async function POST(request: NextRequest) {
  const ip = request.ip ?? '127.0.0.1'
  const { success } = await ratelimit.limit(ip)

  if (!success) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  // 处理请求
}
```

## 故障排查

### 常见问题

**1. 构建失败**:

```bash
# 查看构建日志
vercel logs --build

# 本地复现构建
vercel build
```

**2. 数据库连接超时**:

```typescript
// 增加连接超时时间
// DATABASE_URL="postgresql://...?connect_timeout=30"
```

**3. Serverless Function 超时**:

```typescript
// 增加超时时间 (Pro 计划)
export const maxDuration = 60
```

### 调试技巧

**本地调试**:

```bash
# 使用 Vercel CLI 本地运行
vercel dev
```

**远程调试**:

```bash
# 查看实时日志
vercel logs --follow
```
