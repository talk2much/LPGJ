# Monorepo 部署

Monorepo 项目的完整部署方案，涵盖后端、Web 和小程序的协同部署。

## Monorepo 结构

```
your-monorepo/
├── apps/
│   ├── api/          # Fastify 后端
│   ├── web/          # Next.js Web 应用
│   └── miniapp/      # Taro 小程序
├── packages/
│   ├── shared/       # 共享代码
│   ├── ui/           # UI 组件库
│   └── config/       # 共享配置
├── prisma/           # 数据库 Schema
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## 构建策略

### Turborepo 配置

```json
// turbo.json
{
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**", "build/**"]
    },
    "test": {
      "dependsOn": ["build"],
      "outputs": []
    },
    "lint": {
      "outputs": []
    },
    "deploy": {
      "dependsOn": ["build", "test"],
      "cache": false
    }
  }
}
```

### 构建命令

```json
// package.json
{
  "scripts": {
    "build": "turbo run build",
    "build:api": "turbo run build --filter=api",
    "build:web": "turbo run build --filter=web",
    "build:miniapp": "turbo run build --filter=miniapp",

    "deploy": "turbo run deploy",
    "deploy:api": "turbo run deploy --filter=api",
    "deploy:web": "turbo run deploy --filter=web",
    "deploy:miniapp": "turbo run deploy --filter=miniapp"
  }
}
```

## 后端部署 (API)

### 1. 阿里云 ECS 部署

**部署脚本** (`apps/api/scripts/deploy-aliyun.sh`):

```bash
#!/bin/bash
set -e

echo "🚀 Deploying API to Aliyun ECS..."

# 构建
pnpm build --filter=api

# 运行数据库迁移
pnpm prisma migrate deploy

# 上传到 ECS
rsync -avz --delete \
  --exclude node_modules \
  --exclude .git \
  . $ALIYUN_ECS_USER@$ALIYUN_ECS_HOST:/var/www/app

# 在 ECS 上安装依赖和重启
ssh $ALIYUN_ECS_USER@$ALIYUN_ECS_HOST << 'EOF'
  cd /var/www/app
  pnpm install --prod --frozen-lockfile
  pm2 reload ecosystem.config.js --env production
EOF

echo "✅ API deployed successfully"
```

### 2. Vercel Serverless Functions

**配置** (`apps/api/vercel.json`):

```json
{
  "buildCommand": "pnpm build --filter=api",
  "outputDirectory": "apps/api/dist",
  "functions": {
    "api/**/*.ts": {
      "memory": 1024,
      "maxDuration": 10
    }
  },
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "/api/:path*"
    }
  ]
}
```

### 3. Docker 部署

**Dockerfile** (`apps/api/Dockerfile`):

```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

# 安装 pnpm
RUN npm install -g pnpm

# 复制 workspace 配置
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY turbo.json ./

# 复制所有 package.json
COPY apps/api/package.json ./apps/api/
COPY packages/*/package.json ./packages/

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY . .

# 生成 Prisma Client
RUN pnpm prisma generate

# 构建 API
RUN pnpm build --filter=api

# 生产镜像
FROM node:20-alpine

WORKDIR /app

RUN npm install -g pnpm

# 复制构建产物
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/package.json ./
COPY --from=builder /app/prisma ./prisma

EXPOSE 3000

CMD ["node", "dist/index.js"]
```

## Web 部署

### 1. Vercel 部署

**配置** (`apps/web/vercel.json`):

```json
{
  "buildCommand": "pnpm build --filter=web",
  "outputDirectory": "apps/web/.next",
  "framework": "nextjs",
  "regions": ["hkg1", "sin1"],
  "env": {
    "NEXT_PUBLIC_API_URL": "@api-url",
    "DATABASE_URL": "@database-url"
  }
}
```

**部署脚本**:

```bash
# apps/web/scripts/deploy-vercel.sh
#!/bin/bash
set -e

echo "🚀 Deploying Web to Vercel..."

# 构建
pnpm build --filter=web

# 部署到 Vercel
cd apps/web
vercel --prod

echo "✅ Web deployed successfully"
```

### 2. 阿里云 OSS + CDN

**部署脚本** (`apps/web/scripts/deploy-aliyun.sh`):

```bash
#!/bin/bash
set -e

echo "🚀 Deploying Web to Aliyun OSS..."

# 构建静态站点
pnpm build --filter=web
cd apps/web
pnpm export

# 上传到 OSS
aliyun oss cp -r out/ oss://your-bucket/ --recursive

# 刷新 CDN 缓存
aliyun cdn RefreshObjectCaches \
  --ObjectPath https://your-domain.com \
  --ObjectType Directory

echo "✅ Web deployed successfully"
```

### 3. Docker + Nginx

**Dockerfile** (`apps/web/Dockerfile`):

```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

RUN npm install -g pnpm

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY turbo.json ./
COPY apps/web/package.json ./apps/web/
COPY packages/*/package.json ./packages/

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm build --filter=web

# 生产镜像
FROM node:20-alpine

WORKDIR /app

RUN npm install -g pnpm

COPY --from=builder /app/apps/web/.next ./apps/web/.next
COPY --from=builder /app/apps/web/public ./apps/web/public
COPY --from=builder /app/apps/web/package.json ./apps/web/
COPY --from=builder /app/node_modules ./node_modules

WORKDIR /app/apps/web

EXPOSE 3000

CMD ["pnpm", "start"]
```

## 小程序部署

### 1. 构建配置

**Taro 配置** (`apps/miniapp/config/index.js`):

```javascript
const config = {
  projectName: 'your-miniapp',
  date: '2024-1-22',

  // 不同环境的配置
  env: {
    development: {
      API_URL: 'http://localhost:3000',
    },
    staging: {
      API_URL: 'https://staging-api.example.com',
    },
    production: {
      API_URL: 'https://api.example.com',
    },
  },

  // 构建配置
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {},
      },
    },
  },
}

module.exports = function (merge) {
  const env = process.env.NODE_ENV || 'development'
  return merge({}, config, {
    env: config.env[env],
  })
}
```

### 2. 构建脚本

```bash
# apps/miniapp/scripts/build.sh
#!/bin/bash
set -e

ENV=${1:-production}

echo "🚀 Building miniapp for $ENV..."

# 设置环境变量
export NODE_ENV=$ENV

# 构建小程序
pnpm build --filter=miniapp

echo "✅ Miniapp built successfully"
echo "📦 Output: apps/miniapp/dist"
```

### 3. 上传到微信开发者平台

**使用 miniprogram-ci**:

```typescript
// apps/miniapp/scripts/upload.ts
import ci from 'miniprogram-ci'

const project = new ci.Project({
  appid: process.env.WECHAT_APP_ID!,
  type: 'miniProgram',
  projectPath: './dist',
  privateKeyPath: './private.key',
  ignores: ['node_modules/**/*'],
})

async function upload() {
  const uploadResult = await ci.upload({
    project,
    version: process.env.VERSION!,
    desc: process.env.DESC || 'Auto upload',
    setting: {
      es6: true,
      es7: true,
      minify: true,
      codeProtect: true,
      minifyJS: true,
      minifyWXML: true,
      minifyWXSS: true,
    },
    onProgressUpdate: console.log,
  })

  console.log('✅ Upload successful:', uploadResult)
}

upload().catch(console.error)
```

**部署脚本**:

```bash
# apps/miniapp/scripts/deploy.sh
#!/bin/bash
set -e

VERSION=$1
DESC=$2

if [ -z "$VERSION" ]; then
  echo "❌ Version is required"
  exit 1
fi

echo "🚀 Deploying miniapp v$VERSION..."

# 构建
bash scripts/build.sh production

# 上传
VERSION=$VERSION DESC="$DESC" pnpm tsx scripts/upload.ts

echo "✅ Miniapp deployed successfully"
echo "🔗 Please submit for review in WeChat DevTools"
```

## 协同部署流程

### 完整部署流程

```bash
# scripts/deploy-all.sh
#!/bin/bash
set -e

echo "🚀 Starting full deployment..."

# 1. 运行测试
echo "📝 Running tests..."
pnpm test

# 2. 构建所有应用
echo "🔨 Building all apps..."
pnpm build

# 3. 部署数据库迁移
echo "🗄️  Running database migrations..."
pnpm prisma migrate deploy

# 4. 部署后端
echo "🔧 Deploying API..."
pnpm deploy:api

# 5. 等待后端健康检查
echo "⏳ Waiting for API health check..."
sleep 10
curl -f https://api.example.com/health || exit 1

# 6. 部署 Web
echo "🌐 Deploying Web..."
pnpm deploy:web

# 7. 部署小程序
echo "📱 Deploying Miniapp..."
pnpm deploy:miniapp

echo "✅ Full deployment completed!"
```

### GitHub Actions 配置

```yaml
# .github/workflows/deploy-monorepo.yml
name: Deploy Monorepo

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'

      - run: pnpm install
      - run: pnpm test

  deploy-api:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'

      - run: pnpm install
      - run: pnpm build --filter=api

      - name: Deploy to ECS
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.ALIYUN_ECS_HOST }}
          username: ${{ secrets.ALIYUN_ECS_USER }}
          key: ${{ secrets.ALIYUN_ECS_SSH_KEY }}
          script: |
            cd /var/www/app
            bash scripts/deploy-api.sh

  deploy-web:
    needs: deploy-api
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'

      - run: pnpm install
      - run: pnpm build --filter=web

      - name: Deploy to Vercel
        run: |
          cd apps/web
          npx vercel --prod --token=${{ secrets.VERCEL_TOKEN }}

  deploy-miniapp:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'

      - run: pnpm install
      - run: pnpm build --filter=miniapp

      - name: Upload to WeChat
        env:
          WECHAT_APP_ID: ${{ secrets.WECHAT_APP_ID }}
          VERSION: ${{ github.sha }}
        run: |
          cd apps/miniapp
          pnpm tsx scripts/upload.ts
```

## 环境隔离

### 多环境配置

```yaml
# .github/workflows/deploy-staging.yml
name: Deploy to Staging

on:
  push:
    branches: [staging]

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - uses: actions/checkout@v4

      - name: Deploy API
        env:
          DATABASE_URL: ${{ secrets.STAGING_DATABASE_URL }}
          REDIS_URL: ${{ secrets.STAGING_REDIS_URL }}
        run: |
          pnpm deploy:api --env=staging

      - name: Deploy Web
        env:
          NEXT_PUBLIC_API_URL: https://staging-api.example.com
        run: |
          pnpm deploy:web --env=staging
```

## 依赖管理

### 共享依赖

```json
// packages/shared/package.json
{
  "name": "@your-org/shared",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsup src/index.ts --format cjs,esm --dts"
  }
}
```

**在应用中使用**:

```json
// apps/api/package.json
{
  "dependencies": {
    "@your-org/shared": "workspace:*"
  }
}
```

### 版本管理

**使用 Changesets**:

```bash
# 安装
pnpm add -Dw @changesets/cli
pnpm changeset init

# 创建 changeset
pnpm changeset

# 发布版本
pnpm changeset version
pnpm changeset publish
```

## 部署检查清单

### 部署前

- [ ] 所有测试通过
- [ ] 代码已合并到主分支
- [ ] 数据库迁移已测试
- [ ] 环境变量已配置
- [ ] 依赖版本已锁定

### 部署中

- [ ] 数据库迁移成功
- [ ] 后端健康检查通过
- [ ] Web 构建成功
- [ ] 小程序上传成功

### 部署后

- [ ] 所有服务健康检查通过
- [ ] 关键功能验证
- [ ] 监控指标正常
- [ ] 错误日志检查
- [ ] 用户反馈收集
