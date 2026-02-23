# 阿里云部署方案

完整的阿里云部署解决方案，适用于需要完全控制基础设施的项目。

## 目录

- [服务选型](#服务选型)
- [后端部署 (ECS + RDS)](#后端部署-ecs--rds)
- [Web 部署 (OSS + CDN)](#web-部署-oss--cdn)
- [数据库配置 (RDS)](#数据库配置-rds)
- [缓存配置 (Redis)](#缓存配置-redis)
- [负载均衡 (SLB)](#负载均衡-slb)
- [容器化部署 (ACK)](#容器化部署-ack)
- [成本估算](#成本估算)

## 服务选型

### 基础架构

```
┌─────────────────────────────────────────────┐
│              阿里云 CDN                      │
│         (全球内容分发加速)                    │
└──────────────┬──────────────────────────────┘
               │
┌──────────────▼──────────────────────────────┐
│              OSS 对象存储                    │
│         (静态资源托管)                        │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│         SLB 负载均衡器                       │
│      (流量分发 + 健康检查)                    │
└──────────────┬──────────────────────────────┘
               │
       ┌───────┴────────┐
       │                │
┌──────▼──────┐  ┌──────▼──────┐
│   ECS 1     │  │   ECS 2     │
│  (后端应用)  │  │  (后端应用)  │
└──────┬──────┘  └──────┬──────┘
       │                │
       └───────┬────────┘
               │
    ┌──────────┴───────────┐
    │                      │
┌───▼────┐          ┌──────▼──────┐
│  RDS   │          │    Redis    │
│(数据库) │          │   (缓存)     │
└────────┘          └─────────────┘
```

### 服务清单

| 服务  | 用途               | 规格建议                    |
| ----- | ------------------ | --------------------------- |
| ECS   | 后端应用服务器     | 2核4G (起步) → 4核8G (生产) |
| RDS   | PostgreSQL 数据库  | 2核4G (起步) → 4核8G (生产) |
| Redis | 缓存和会话存储     | 1G (起步) → 4G (生产)       |
| OSS   | 静态资源和文件存储 | 按需付费                    |
| CDN   | 内容分发加速       | 按流量付费                  |
| SLB   | 负载均衡           | 按规格付费                  |

## 后端部署 (ECS + RDS)

### 1. ECS 实例配置

**创建 ECS 实例**:

```bash
# 连接到 ECS
ssh root@your-ecs-ip

# 安装 Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# 安装 pnpm
npm install -g pnpm

# 安装 PM2 (进程管理)
npm install -g pm2
```

**部署应用**:

```bash
# 克隆代码
git clone https://github.com/your-org/your-repo.git
cd your-repo

# 安装依赖
pnpm install

# 构建应用
pnpm build

# 配置环境变量
cp .env.production.example .env.production
vim .env.production

# 运行数据库迁移
pnpm prisma migrate deploy

# 启动应用 (使用 PM2)
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup
```

**PM2 配置** (`ecosystem.config.js`):

```javascript
module.exports = {
  apps: [
    {
      name: 'api',
      script: './apps/api/dist/index.js',
      instances: 'max',
      exec_mode: 'cluster',
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: './logs/err.log',
      out_file: './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      max_memory_restart: '1G',
    },
  ],
}
```

### 2. 自动化部署脚本

**部署脚本** (`scripts/deploy-aliyun.sh`):

```bash
#!/bin/bash
set -e

echo "🚀 开始部署到阿里云..."

# 拉取最新代码
git pull origin main

# 安装依赖
pnpm install --frozen-lockfile

# 构建应用
pnpm build

# 运行数据库迁移
pnpm prisma migrate deploy

# 重启应用
pm2 reload ecosystem.config.js --env production

echo "✅ 部署完成！"
```

**GitHub Actions 配置**:

```yaml
name: Deploy to Aliyun

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to ECS
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.ALIYUN_ECS_HOST }}
          username: ${{ secrets.ALIYUN_ECS_USER }}
          key: ${{ secrets.ALIYUN_ECS_SSH_KEY }}
          script: |
            cd /var/www/your-app
            bash scripts/deploy-aliyun.sh
```

## Web 部署 (OSS + CDN)

### 1. OSS 配置

**创建 OSS Bucket**:

```bash
# 使用阿里云 CLI
aliyun oss mb oss://your-app-web --region cn-hangzhou

# 配置静态网站托管
aliyun oss website --bucket your-app-web \
  --index-document index.html \
  --error-document 404.html
```

**部署 Next.js 静态导出**:

```bash
# 构建静态站点
pnpm build
pnpm export

# 上传到 OSS
aliyun oss cp -r out/ oss://your-app-web/ --recursive
```

### 2. CDN 配置

**创建 CDN 加速域名**:

1. 在阿里云控制台添加 CDN 域名
2. 源站类型选择 "OSS 域名"
3. 配置 HTTPS 证书
4. 配置缓存规则

**缓存规则建议**:

```
静态资源 (/_next/static/*):  缓存 1 年
HTML 文件 (*.html):          缓存 5 分钟
API 请求 (/api/*):           不缓存
```

## 数据库配置 (RDS)

### 1. 创建 RDS 实例

**规格选择**:

- 数据库类型: PostgreSQL 14+
- 存储类型: SSD 云盘
- 备份策略: 每天自动备份，保留 7 天

**安全配置**:

```sql
-- 创建应用数据库
CREATE DATABASE your_app_db;

-- 创建应用用户
CREATE USER app_user WITH PASSWORD 'strong_password';

-- 授权
GRANT ALL PRIVILEGES ON DATABASE your_app_db TO app_user;
```

### 2. 连接配置

**环境变量**:

```bash
DATABASE_URL="postgresql://app_user:strong_password@rm-xxxxx.mysql.rds.aliyuncs.com:5432/your_app_db?schema=public"
```

**连接池配置** (Prisma):

```javascript
// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider        = "prisma-client-js"
  previewFeatures = ["fullTextSearch"]
}
```

### 3. 性能优化

**索引优化**:

```sql
-- 为常用查询添加索引
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_order_tenant ON orders(tenant_id);
CREATE INDEX idx_order_created ON orders(created_at DESC);
```

**连接池配置**:

```typescript
// apps/api/src/lib/db.ts
import { PrismaClient } from '@prisma/client'

export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
  log: ['error', 'warn'],
})

// 连接池配置
// DATABASE_URL="postgresql://user:pass@host:5432/db?connection_limit=20&pool_timeout=10"
```

## 缓存配置 (Redis)

### 1. 创建 Redis 实例

**规格选择**:

- 版本: Redis 6.0+
- 架构: 标准版 (起步) → 集群版 (生产)
- 内存: 1GB (起步) → 4GB+ (生产)

### 2. 连接配置

**环境变量**:

```bash
REDIS_URL="redis://:password@r-xxxxx.redis.rds.aliyuncs.com:6379"
```

**Redis 客户端配置**:

```typescript
// apps/api/src/lib/redis.ts
import { Redis } from 'ioredis'

export const redis = new Redis(process.env.REDIS_URL!, {
  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
  lazyConnect: true,
})

redis.on('error', (err) => {
  console.error('Redis connection error:', err)
})
```

### 3. 缓存策略

**会话存储**:

```typescript
// 用户会话缓存 (30 分钟)
await redis.setex(`session:${userId}`, 1800, JSON.stringify(session))
```

**数据缓存**:

```typescript
// 热点数据缓存 (5 分钟)
const cacheKey = `tenant:${tenantId}`
const cached = await redis.get(cacheKey)

if (cached) {
  return JSON.parse(cached)
}

const data = await prisma.tenant.findUnique({ where: { id: tenantId } })
await redis.setex(cacheKey, 300, JSON.stringify(data))
return data
```

## 负载均衡 (SLB)

### 1. 创建 SLB 实例

**配置监听器**:

```
协议: HTTPS
端口: 443
证书: 上传 SSL 证书
后端服务器: ECS 实例组
健康检查: /health
```

### 2. 健康检查配置

**健康检查端点**:

```typescript
// apps/api/src/routes/health.ts
export const healthRoutes = async (app: FastifyInstance) => {
  app.get('/health', async () => {
    // 检查数据库连接
    const dbHealth = await prisma.$queryRaw`SELECT 1`

    // 检查 Redis 连接
    const redisHealth = await redis.ping()

    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        database: dbHealth ? 'ok' : 'error',
        redis: redisHealth === 'PONG' ? 'ok' : 'error',
      },
    }
  })
}
```

## 容器化部署 (ACK)

### 1. Dockerfile

```dockerfile
# apps/api/Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# 安装 pnpm
RUN npm install -g pnpm

# 复制依赖文件
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json ./apps/api/

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY . .

# 构建应用
RUN pnpm build

# 生产镜像
FROM node:20-alpine

WORKDIR /app

RUN npm install -g pnpm

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/package.json ./

EXPOSE 3000

CMD ["node", "dist/index.js"]
```

### 2. Kubernetes 配置

**Deployment**:

```yaml
# k8s/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: registry.cn-hangzhou.aliyuncs.com/your-org/api:latest
          ports:
            - containerPort: 3000
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: app-secrets
                  key: database-url
            - name: REDIS_URL
              valueFrom:
                secretKeyRef:
                  name: app-secrets
                  key: redis-url
          resources:
            requests:
              memory: '256Mi'
              cpu: '250m'
            limits:
              memory: '512Mi'
              cpu: '500m'
          livenessProbe:
            httpGet:
              path: /health
              port: 3000
            initialDelaySeconds: 30
            periodSeconds: 10
          readinessProbe:
            httpGet:
              path: /health
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 5
```

**Service**:

```yaml
# k8s/service.yaml
apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  selector:
    app: api
  ports:
    - protocol: TCP
      port: 80
      targetPort: 3000
  type: LoadBalancer
```

## 成本估算

### 小型项目 (月访问量 < 10万)

| 服务     | 规格       | 月费用 (CNY) |
| -------- | ---------- | ------------ |
| ECS      | 2核4G      | ¥200         |
| RDS      | 2核4G      | ¥300         |
| Redis    | 1GB        | ¥100         |
| OSS      | 50GB       | ¥10          |
| CDN      | 100GB 流量 | ¥20          |
| SLB      | 基础版     | ¥50          |
| **总计** |            | **¥680/月**  |

### 中型项目 (月访问量 10-100万)

| 服务     | 规格       | 月费用 (CNY)  |
| -------- | ---------- | ------------- |
| ECS      | 4核8G × 2  | ¥800          |
| RDS      | 4核8G      | ¥600          |
| Redis    | 4GB        | ¥300          |
| OSS      | 200GB      | ¥40           |
| CDN      | 500GB 流量 | ¥100          |
| SLB      | 标准版     | ¥100          |
| **总计** |            | **¥1,940/月** |

### 成本优化建议

1. **使用预留实例**: ECS 和 RDS 购买包年可节省 30-40%
2. **OSS 生命周期**: 配置冷数据自动归档到低频存储
3. **CDN 优化**: 合理设置缓存策略减少回源流量
4. **按需扩容**: 使用弹性伸缩在低峰期自动缩容

## 监控和告警

### CloudMonitor 配置

**关键指标监控**:

- ECS: CPU 使用率、内存使用率、磁盘 IO
- RDS: 连接数、慢查询、磁盘使用率
- Redis: 内存使用率、命中率、连接数
- SLB: QPS、响应时间、错误率

**告警规则**:

```yaml
# CPU 使用率超过 80%
- metric: cpu_usage
  threshold: 80
  duration: 5m
  action: send_sms

# 数据库连接数超过 80%
- metric: rds_connections
  threshold: 80%
  duration: 3m
  action: send_email

# 磁盘使用率超过 85%
- metric: disk_usage
  threshold: 85
  duration: 10m
  action: send_sms
```

## 安全加固

### 网络安全

```bash
# 配置安全组规则
# 仅允许 SLB 访问 ECS
aliyun ecs AuthorizeSecurityGroup \
  --SecurityGroupId sg-xxxxx \
  --IpProtocol tcp \
  --PortRange 3000/3000 \
  --SourceGroupId sg-slb-xxxxx

# 仅允许 ECS 访问 RDS
aliyun rds ModifySecurityIps \
  --DBInstanceId rm-xxxxx \
  --SecurityIps "172.16.0.0/16"
```

### 访问控制

- 启用 RAM 用户管理，避免使用主账号
- 为不同服务配置最小权限策略
- 启用 MFA 多因素认证
- 定期轮换访问密钥

### 数据安全

- RDS 启用 SSL 加密连接
- OSS 启用服务端加密
- 定期备份数据库和重要文件
- 配置跨地域灾备
