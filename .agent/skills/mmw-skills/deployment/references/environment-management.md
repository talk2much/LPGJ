# 环境管理

完整的环境管理策略，包括环境隔离、变量注入和配置管理。

## 环境分类

### 三环境模型

```
development  → 本地开发环境
staging      → 测试/预发布环境
production   → 生产环境
```

**环境特点**:

| 环境        | 用途         | 数据库  | 部署方式 | 访问控制   |
| ----------- | ------------ | ------- | -------- | ---------- |
| Development | 本地开发调试 | 本地 DB | 手动启动 | 开发者本地 |
| Staging     | 测试验证     | 测试 DB | 自动部署 | 团队内部   |
| Production  | 生产服务     | 生产 DB | 手动触发 | 公开访问   |

## 环境变量管理

### 1. 环境变量文件

**目录结构**:

```
.env.example          # 环境变量模板（提交到 Git）
.env.local            # 本地开发环境（不提交）
.env.development      # 开发环境配置（不提交）
.env.staging          # 测试环境配置（不提交）
.env.production       # 生产环境配置（不提交）
```

**`.env.example` 模板**:

```bash
# Database
DATABASE_URL="postgresql://user:password@host:5432/dbname"

# Redis
REDIS_URL="redis://host:6379"

# JWT
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"

# 文件存储
STORAGE_TYPE="local" # local | oss | blob
OSS_ACCESS_KEY=""
OSS_SECRET_KEY=""
OSS_BUCKET=""
OSS_REGION=""

# 微信小程序
WECHAT_APP_ID=""
WECHAT_APP_SECRET=""

# 邮件服务
SMTP_HOST=""
SMTP_PORT="587"
SMTP_USER=""
SMTP_PASSWORD=""

# 监控和日志
SENTRY_DSN=""
LOG_LEVEL="info" # debug | info | warn | error
```

### 2. 环境变量加载

**Next.js 配置**:

```javascript
// next.config.js
module.exports = {
  env: {
    // 客户端可访问的环境变量（NEXT_PUBLIC_ 前缀）
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_APP_ENV: process.env.NODE_ENV,
  },

  // 服务端环境变量验证
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.API_URL}/api/:path*`,
      },
    ]
  },
}
```

**Fastify 后端配置**:

```typescript
// apps/api/src/config/env.ts
import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production']),
  PORT: z.string().default('3000'),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default('7d'),
})

export const env = envSchema.parse(process.env)

// 类型安全的环境变量
export type Env = z.infer<typeof envSchema>
```

### 3. 环境变量注入

**GitHub Actions**:

```yaml
# .github/workflows/deploy.yml
env:
  DATABASE_URL: ${{ secrets.DATABASE_URL }}
  REDIS_URL: ${{ secrets.REDIS_URL }}
  JWT_SECRET: ${{ secrets.JWT_SECRET }}
```

**Docker Compose**:

```yaml
# docker-compose.yml
services:
  api:
    image: your-api:latest
    env_file:
      - .env.production
    environment:
      - NODE_ENV=production
      - PORT=3000
```

**Vercel**:

```bash
# 添加环境变量
vercel env add DATABASE_URL production
vercel env add REDIS_URL production
vercel env add JWT_SECRET production
```

## 数据库环境隔离

### 1. 多数据库配置

**Prisma 配置**:

```prisma
// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

**环境变量**:

```bash
# .env.development
DATABASE_URL="postgresql://localhost:5432/dev_db"

# .env.staging
DATABASE_URL="postgresql://staging-host:5432/staging_db"

# .env.production
DATABASE_URL="postgresql://prod-host:5432/prod_db"
```

### 2. 数据库迁移策略

**开发环境**:

```bash
# 创建迁移
pnpm prisma migrate dev --name add_user_table

# 重置数据库（开发环境专用）
pnpm prisma migrate reset
```

**测试环境**:

```bash
# 应用迁移
pnpm prisma migrate deploy

# 生成 Prisma Client
pnpm prisma generate
```

**生产环境**:

```bash
# 在部署前运行迁移
pnpm prisma migrate deploy

# 验证迁移状态
pnpm prisma migrate status
```

### 3. 数据隔离

**多租户数据隔离**:

```typescript
// 使用 Row Level Security (RLS)
await prisma.$executeRaw`
  CREATE POLICY tenant_isolation ON orders
  USING (tenant_id = current_setting('app.current_tenant_id')::uuid)
`

// 在查询中设置租户上下文
await prisma.$executeRaw`SET app.current_tenant_id = ${tenantId}`
```

## 配置管理

### 1. 分层配置

**配置文件结构**:

```
config/
├── default.ts        # 默认配置
├── development.ts    # 开发环境配置
├── staging.ts        # 测试环境配置
└── production.ts     # 生产环境配置
```

**配置加载**:

```typescript
// config/index.ts
import defaultConfig from './default'
import developmentConfig from './development'
import productionConfig from './production'
import stagingConfig from './staging'

const env = process.env.NODE_ENV || 'development'

const configs = {
  development: developmentConfig,
  staging: stagingConfig,
  production: productionConfig,
}

export const config = {
  ...defaultConfig,
  ...configs[env as keyof typeof configs],
}
```

### 2. 功能开关

**使用环境变量控制功能**:

```typescript
// lib/features.ts
export const features = {
  enableNewUI: process.env.ENABLE_NEW_UI === 'true',
  enablePayment: process.env.ENABLE_PAYMENT === 'true',
  maxUploadSize: parseInt(process.env.MAX_UPLOAD_SIZE || '10485760'), // 10MB
}

// 在代码中使用
if (features.enableNewUI) {
  return <NewUI />
}
```

### 3. 第三方服务配置

**微信小程序配置**:

```typescript
// config/wechat.ts
export const wechatConfig = {
  appId: process.env.WECHAT_APP_ID!,
  appSecret: process.env.WECHAT_APP_SECRET!,

  // 不同环境使用不同的回调地址
  callbackUrl: {
    development: 'http://localhost:3000/api/wechat/callback',
    staging: 'https://staging.example.com/api/wechat/callback',
    production: 'https://example.com/api/wechat/callback',
  }[process.env.NODE_ENV || 'development'],
}
```

## 环境切换

### 1. 本地开发切换

**使用 dotenv-cli**:

```bash
# 安装
pnpm add -D dotenv-cli

# package.json
{
  "scripts": {
    "dev": "dotenv -e .env.development next dev",
    "dev:staging": "dotenv -e .env.staging next dev",
    "build": "dotenv -e .env.production next build"
  }
}
```

### 2. Docker 环境切换

**docker-compose 多环境**:

```yaml
# docker-compose.dev.yml
services:
  api:
    env_file:
      - .env.development

# docker-compose.staging.yml
services:
  api:
    env_file:
      - .env.staging

# docker-compose.prod.yml
services:
  api:
    env_file:
      - .env.production
```

**运行命令**:

```bash
# 开发环境
docker-compose -f docker-compose.dev.yml up

# 测试环境
docker-compose -f docker-compose.staging.yml up

# 生产环境
docker-compose -f docker-compose.prod.yml up
```

## 环境验证

### 1. 启动检查

**环境变量验证**:

```typescript
// apps/api/src/index.ts
import { env } from './config/env'

async function bootstrap() {
  // 验证必需的环境变量
  console.log('✅ Environment variables validated')
  console.log(`📦 Environment: ${env.NODE_ENV}`)
  console.log(`🚀 Port: ${env.PORT}`)

  // 验证数据库连接
  await prisma.$connect()
  console.log('✅ Database connected')

  // 验证 Redis 连接
  await redis.ping()
  console.log('✅ Redis connected')

  // 启动服务器
  await app.listen({ port: parseInt(env.PORT), host: '0.0.0.0' })
  console.log(`🚀 Server running on http://localhost:${env.PORT}`)
}

bootstrap().catch((err) => {
  console.error('❌ Bootstrap failed:', err)
  process.exit(1)
})
```

### 2. 健康检查

**健康检查端点**:

```typescript
// apps/api/src/routes/health.ts
export const healthRoutes = async (app: FastifyInstance) => {
  app.get('/health', async () => {
    const checks = {
      database: await checkDatabase(),
      redis: await checkRedis(),
      storage: await checkStorage(),
    }

    const allHealthy = Object.values(checks).every((c) => c.status === 'ok')

    return {
      status: allHealthy ? 'ok' : 'degraded',
      environment: process.env.NODE_ENV,
      timestamp: new Date().toISOString(),
      checks,
    }
  })
}

async function checkDatabase() {
  try {
    await prisma.$queryRaw`SELECT 1`
    return { status: 'ok' }
  } catch (error) {
    return { status: 'error', message: error.message }
  }
}

async function checkRedis() {
  try {
    const pong = await redis.ping()
    return { status: pong === 'PONG' ? 'ok' : 'error' }
  } catch (error) {
    return { status: 'error', message: error.message }
  }
}
```

## 安全最佳实践

### 1. 敏感信息保护

**不要提交敏感信息到 Git**:

```bash
# .gitignore
.env
.env.local
.env.development
.env.staging
.env.production
.env.*.local
```

**使用 Secrets 管理**:

- GitHub Secrets (GitHub Actions)
- Vercel Environment Variables
- 阿里云 KMS (密钥管理服务)

### 2. 环境变量加密

**使用 dotenv-vault**:

```bash
# 安装
pnpm add dotenv-vault

# 加密环境变量
npx dotenv-vault encrypt

# 解密并加载
npx dotenv-vault decrypt
```

### 3. 访问控制

**限制环境访问**:

```typescript
// middleware/environment-guard.ts
export function environmentGuard(allowedEnvs: string[]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const currentEnv = process.env.NODE_ENV

    if (!allowedEnvs.includes(currentEnv)) {
      return reply.status(403).send({
        error: 'This endpoint is not available in the current environment',
      })
    }
  }
}

// 使用
app.get(
  '/debug',
  {
    preHandler: environmentGuard(['development', 'staging']),
  },
  async () => {
    return { debug: 'info' }
  },
)
```

## 故障排查

### 常见问题

**1. 环境变量未加载**:

```bash
# 检查环境变量是否存在
echo $DATABASE_URL

# 检查 .env 文件是否正确加载
node -e "require('dotenv').config(); console.log(process.env.DATABASE_URL)"
```

**2. 数据库连接失败**:

```bash
# 测试数据库连接
psql $DATABASE_URL

# 检查 Prisma 连接
pnpm prisma db pull
```

**3. 环境混淆**:

```typescript
// 添加环境标识
console.log('Current environment:', process.env.NODE_ENV)
console.log('Database:', process.env.DATABASE_URL?.split('@')[1]?.split('/')[0])
```

## 环境管理清单

### 部署前检查

- [ ] 所有必需的环境变量已配置
- [ ] 数据库迁移已在目标环境测试
- [ ] 第三方服务凭证已更新
- [ ] 功能开关已正确配置
- [ ] 健康检查端点正常工作
- [ ] 日志级别已设置为合适的值
- [ ] 敏感信息未硬编码在代码中

### 环境切换检查

- [ ] 环境变量文件已切换
- [ ] 数据库连接已验证
- [ ] 缓存已清理
- [ ] 构建产物已重新生成
- [ ] 服务依赖已确认可用
