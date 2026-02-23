---
name: deployment
description: 集成和部署指南，涵盖云服务选型（阿里云和 Vercel）、CI/CD Pipeline 配置、环境管理和部署策略。当需要部署应用、配置 CI/CD、选择云服务方案或设置生产环境时使用此 skill。
---

# Deployment - 集成和部署

提供完整的应用部署解决方案，包括云服务选型、CI/CD 配置和环境管理。

## 核心能力

- **云服务选型**: 阿里云和 Vercel 两套完整方案
- **CI/CD Pipeline**: GitHub Actions 自动化部署
- **环境管理**: 开发/测试/生产环境隔离
- **部署策略**: 蓝绿部署、金丝雀发布、回滚方案

## 快速开始

### 1. 选择云服务方案

根据项目需求选择合适的云服务方案：

**阿里云方案** - 适用于：

- 需要完全控制基础设施
- 对数据主权有要求
- 需要自定义网络配置
- 预算充足，团队有运维能力

**Vercel 方案** - 适用于：

- 快速部署和迭代
- 无需运维团队
- 全球 CDN 加速需求
- 中小型项目

详细对比和配置指南见：

- [阿里云部署方案](references/aliyun-deployment.md)
- [Vercel 部署方案](references/vercel-deployment.md)

### 2. 配置 CI/CD Pipeline

使用 GitHub Actions 实现自动化部署：

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main, staging]

jobs:
  deploy:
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
      - run: pnpm build

      # 根据分支部署到不同环境
      - name: Deploy to Production
        if: github.ref == 'refs/heads/main'
        run: pnpm deploy:prod

      - name: Deploy to Staging
        if: github.ref == 'refs/heads/staging'
        run: pnpm deploy:staging
```

完整 CI/CD 配置见 [examples/github-actions/](examples/github-actions/)

### 3. 环境管理

**环境隔离策略**:

```
development  → 本地开发环境
staging      → 测试环境（自动部署）
production   → 生产环境（手动触发或 main 分支自动部署）
```

**环境变量管理**:

```bash
# .env.development
DATABASE_URL="postgresql://localhost:5432/dev"
REDIS_URL="redis://localhost:6379"

# .env.staging
DATABASE_URL="postgresql://staging-db:5432/staging"
REDIS_URL="redis://staging-redis:6379"

# .env.production
DATABASE_URL="${PROD_DATABASE_URL}"  # 从 Secrets 注入
REDIS_URL="${PROD_REDIS_URL}"
```

环境配置最佳实践见 [references/environment-management.md](references/environment-management.md)

## 部署流程

### Monorepo 项目部署

对于包含后端、Web 和小程序的 Monorepo 项目：

1. **后端部署** (Fastify + Prisma)
   - 阿里云: ECS + RDS + Redis
   - Vercel: Serverless Functions + Vercel Postgres

2. **Web 部署** (Next.js)
   - 阿里云: OSS + CDN
   - Vercel: Edge Network

3. **小程序部署** (Taro)
   - 构建产物上传到微信开发者平台
   - 版本管理和灰度发布

详细流程见 [references/monorepo-deployment.md](references/monorepo-deployment.md)

### 部署验证与记录

> [!IMPORTANT]
> 部署完成后，必须进行验证并记录部署过程到 Walkthrough 文档。

**验证步骤**:

- [ ] 健康检查端点是否正常响应 (`/health`)
- [ ] 数据库迁移是否成功执行
- [ ] 关键业务流程是否正常工作（冒烟测试）
- [ ] 监控指标是否正常上报
- [ ] 日志是否正常输出

**记录部署过程**:

- 更新 Walkthrough 文档到 `docs/10-project-management/walkthrough/`
- 记录部署的版本号和时间
- 记录部署验证结果和截图（健康检查、监控截图）
- 记录遇到的问题和解决方案
- 记录回滚预案（如适用）
- 参考 [Documentation Skill](../documentation/SKILL.md) 中的 Walkthrough 模板

## 部署策略

### 蓝绿部署

适用于需要零停机时间的场景：

```yaml
# 部署新版本到绿色环境
deploy_green:
  - 部署新版本到绿色服务器
  - 运行健康检查
  - 切换负载均衡到绿色环境
  - 保留蓝色环境用于快速回滚
```

### 金丝雀发布

适用于需要渐进式验证的场景：

```yaml
# 逐步增加新版本流量
canary_release:
  - 部署新版本到 10% 服务器
  - 监控错误率和性能指标
  - 逐步增加到 25% → 50% → 100%
  - 发现问题立即回滚
```

### 回滚方案

快速回滚到上一个稳定版本：

```bash
# GitHub Actions 手动触发回滚
gh workflow run rollback.yml -f version=v1.2.3
```

部署策略详细说明见 [references/deployment-strategies.md](references/deployment-strategies.md)

## 数据库迁移

### Prisma 迁移自动化

```yaml
# CI/CD 中的迁移步骤
- name: Run Database Migrations
  run: |
    pnpm prisma migrate deploy
    pnpm prisma generate
  env:
    DATABASE_URL: ${{ secrets.DATABASE_URL }}
```

### 迁移最佳实践

- ✅ 在部署前运行迁移
- ✅ 使用事务保证原子性
- ✅ 保留迁移历史记录
- ✅ 测试环境先验证迁移
- ❌ 避免破坏性迁移（删除列/表）

## 健康检查和监控

### 健康检查端点

```typescript
// apps/api/src/routes/health.ts
export const healthRoutes = async (app: FastifyInstance) => {
  app.get('/health', async () => {
    const dbHealth = await checkDatabase()
    const redisHealth = await checkRedis()

    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        database: dbHealth,
        redis: redisHealth,
      },
    }
  })
}
```

### 监控指标

- **应用指标**: 响应时间、错误率、吞吐量
- **基础设施**: CPU、内存、磁盘、网络
- **业务指标**: 用户活跃度、订单量、支付成功率

监控配置见 [references/monitoring.md](references/monitoring.md)

## 安全配置

### Secrets 管理

```yaml
# GitHub Secrets 配置
DATABASE_URL: ${{ secrets.DATABASE_URL }}
REDIS_URL: ${{ secrets.REDIS_URL }}
JWT_SECRET: ${{ secrets.JWT_SECRET }}
ALIYUN_ACCESS_KEY: ${{ secrets.ALIYUN_ACCESS_KEY }}
```

### 安全检查清单

- [ ] 所有敏感信息使用 Secrets 管理
- [ ] 启用 HTTPS/TLS
- [ ] 配置 CORS 白名单
- [ ] 启用 Rate Limiting
- [ ] 定期更新依赖（Dependabot）
- [ ] 配置防火墙规则
- [ ] 启用访问日志

## 成本优化

### 阿里云成本优化

- 使用预留实例降低 ECS 成本
- 配置 OSS 生命周期策略
- 使用 CDN 减少带宽费用
- 合理设置 RDS 规格

### Vercel 成本优化

- 优化 Serverless Function 执行时间
- 使用 Edge Middleware 减少 Function 调用
- 合理配置缓存策略
- 监控带宽使用

## 参考文档

- [阿里云部署方案](references/aliyun-deployment.md) - ECS、RDS、OSS、SLB、ACK 配置
- [Vercel 部署方案](references/vercel-deployment.md) - Serverless、Postgres、Blob、Edge Functions
- [环境管理](references/environment-management.md) - 环境隔离、变量注入、配置管理
- [Monorepo 部署](references/monorepo-deployment.md) - 多应用协同部署
- [部署策略](references/deployment-strategies.md) - 蓝绿部署、金丝雀发布、回滚
- [监控配置](references/monitoring.md) - 健康检查、日志、告警

## 示例配置

- [GitHub Actions 工作流](examples/github-actions/) - 完整 CI/CD 配置
- [Docker 配置](examples/docker/) - Dockerfile 和 docker-compose
- [Nginx 配置](examples/nginx/) - 反向代理和负载均衡
