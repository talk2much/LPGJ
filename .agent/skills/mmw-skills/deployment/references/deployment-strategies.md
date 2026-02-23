# 部署策略

完整的部署策略指南，包括蓝绿部署、金丝雀发布、滚动更新和回滚方案。

## 部署策略对比

| 策略       | 停机时间 | 风险 | 回滚速度 | 资源消耗 | 适用场景   |
| ---------- | -------- | ---- | -------- | -------- | ---------- |
| 蓝绿部署   | 零停机   | 低   | 快       | 高 (2倍) | 关键业务   |
| 金丝雀发布 | 零停机   | 极低 | 中       | 中       | 渐进式验证 |
| 滚动更新   | 零停机   | 中   | 慢       | 低       | 常规更新   |
| 直接替换   | 有停机   | 高   | 慢       | 低       | 维护窗口   |

## 蓝绿部署

### 原理

维护两套完全相同的生产环境（蓝色和绿色），在绿色环境部署新版本，验证通过后切换流量。

```
部署前:
┌─────────┐
│ 负载均衡 │
└────┬────┘
     │
     ▼
┌─────────┐
│ 蓝色环境 │ ← 当前生产环境 (v1.0)
└─────────┘

┌─────────┐
│ 绿色环境 │ ← 空闲
└─────────┘

部署中:
┌─────────┐
│ 负载均衡 │
└────┬────┘
     │
     ▼
┌─────────┐
│ 蓝色环境 │ ← 当前生产环境 (v1.0)
└─────────┘

┌─────────┐
│ 绿色环境 │ ← 部署新版本 (v1.1)
└─────────┘

切换后:
┌─────────┐
│ 负载均衡 │
└────┬────┘
     │
     ▼
┌─────────┐
│ 绿色环境 │ ← 新生产环境 (v1.1)
└─────────┘

┌─────────┐
│ 蓝色环境 │ ← 保留用于回滚 (v1.0)
└─────────┘
```

### 实施步骤

**1. 准备绿色环境**:

```bash
# 部署新版本到绿色环境
ssh green-server
cd /var/www/app
git pull origin main
pnpm install
pnpm build
pnpm prisma migrate deploy
pm2 reload ecosystem.config.js
```

**2. 健康检查**:

```bash
# 验证绿色环境健康状态
curl http://green-server:3000/health

# 运行冒烟测试
pnpm test:smoke --env=green
```

**3. 切换流量**:

```bash
# 阿里云 SLB 切换
aliyun slb SetBackendServers \
  --LoadBalancerId lb-xxxxx \
  --BackendServers '[{"ServerId":"green-ecs","Weight":100}]'

# Nginx 切换
# 修改 upstream 配置
upstream api {
  server green-server:3000 weight=100;
  server blue-server:3000 weight=0;
}
nginx -s reload
```

**4. 监控验证**:

```bash
# 监控错误率和响应时间
watch -n 5 'curl -s http://api.example.com/metrics | grep error_rate'
```

**5. 保留蓝色环境**:

```bash
# 保留 24-48 小时用于快速回滚
# 确认无问题后关闭蓝色环境
```

### GitHub Actions 配置

```yaml
# .github/workflows/blue-green-deploy.yml
name: Blue-Green Deployment

on:
  workflow_dispatch:
    inputs:
      target_env:
        description: 'Target environment (blue/green)'
        required: true
        type: choice
        options:
          - blue
          - green

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Deploy to ${{ inputs.target_env }}
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets[format('{0}_SERVER_HOST', inputs.target_env)] }}
          username: ${{ secrets.SSH_USER }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /var/www/app
            git pull origin main
            pnpm install
            pnpm build
            pnpm prisma migrate deploy
            pm2 reload ecosystem.config.js

      - name: Health Check
        run: |
          sleep 10
          curl -f http://${{ secrets[format('{0}_SERVER_HOST', inputs.target_env)] }}:3000/health

      - name: Notify
        run: |
          echo "✅ Deployed to ${{ inputs.target_env }} environment"
          echo "🔄 Ready to switch traffic"

  switch:
    needs: deploy
    runs-on: ubuntu-latest
    environment: production
    steps:
      - name: Switch Traffic
        run: |
          # 切换负载均衡配置
          echo "Switching traffic to ${{ inputs.target_env }}"
```

## 金丝雀发布

### 原理

逐步将流量从旧版本迁移到新版本，每个阶段监控指标，发现问题立即回滚。

```
阶段 1: 10% 流量
┌─────────┐
│ 负载均衡 │
└─┬───┬───┘
  │   │
  │   └─────────┐
  │             │
  ▼             ▼
v1.0 (90%)   v1.1 (10%)

阶段 2: 50% 流量
┌─────────┐
│ 负载均衡 │
└─┬───┬───┘
  │   │
  ▼   ▼
v1.0  v1.1
(50%) (50%)

阶段 3: 100% 流量
┌─────────┐
│ 负载均衡 │
└────┬────┘
     │
     ▼
   v1.1
  (100%)
```

### 实施步骤

**1. 部署金丝雀实例**:

```bash
# 部署新版本到部分服务器
ssh canary-server
cd /var/www/app
git pull origin main
pnpm install
pnpm build
pm2 reload ecosystem.config.js
```

**2. 配置流量分配**:

**Nginx 配置**:

```nginx
# /etc/nginx/conf.d/api.conf
upstream api {
  # 旧版本 (90%)
  server old-server-1:3000 weight=45;
  server old-server-2:3000 weight=45;

  # 新版本 (10%)
  server canary-server:3000 weight=10;
}

server {
  listen 80;
  server_name api.example.com;

  location / {
    proxy_pass http://api;
  }
}
```

**阿里云 SLB 配置**:

```bash
# 设置后端服务器权重
aliyun slb SetBackendServers \
  --LoadBalancerId lb-xxxxx \
  --BackendServers '[
    {"ServerId":"old-ecs-1","Weight":45},
    {"ServerId":"old-ecs-2","Weight":45},
    {"ServerId":"canary-ecs","Weight":10}
  ]'
```

**3. 监控关键指标**:

```typescript
// monitoring/canary-metrics.ts
interface CanaryMetrics {
  errorRate: number
  responseTime: number
  requestCount: number
}

async function monitorCanary(): Promise<boolean> {
  const oldMetrics = await getMetrics('old-version')
  const canaryMetrics = await getMetrics('canary-version')

  // 错误率阈值
  if (canaryMetrics.errorRate > oldMetrics.errorRate * 1.5) {
    console.error('❌ Canary error rate too high')
    return false
  }

  // 响应时间阈值
  if (canaryMetrics.responseTime > oldMetrics.responseTime * 1.2) {
    console.error('❌ Canary response time too slow')
    return false
  }

  console.log('✅ Canary metrics healthy')
  return true
}
```

**4. 逐步增加流量**:

```bash
# 阶段 1: 10% (观察 30 分钟)
# 阶段 2: 25% (观察 30 分钟)
# 阶段 3: 50% (观察 1 小时)
# 阶段 4: 100% (全量发布)

# 每个阶段更新权重
aliyun slb SetBackendServers \
  --LoadBalancerId lb-xxxxx \
  --BackendServers '[
    {"ServerId":"old-ecs","Weight":50},
    {"ServerId":"canary-ecs","Weight":50}
  ]'
```

### 自动化金丝雀发布

**GitHub Actions 配置**:

```yaml
# .github/workflows/canary-release.yml
name: Canary Release

on:
  workflow_dispatch:

jobs:
  deploy-canary:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Canary
        run: |
          # 部署到金丝雀服务器

      - name: Set Traffic 10%
        run: |
          # 设置 10% 流量

      - name: Monitor (30 min)
        run: |
          sleep 1800
          # 检查指标

  increase-traffic:
    needs: deploy-canary
    runs-on: ubuntu-latest
    strategy:
      matrix:
        stage: [25, 50, 100]
    steps:
      - name: Set Traffic ${{ matrix.stage }}%
        run: |
          # 更新流量权重

      - name: Monitor
        run: |
          # 监控指标
          # 发现问题立即回滚
```

## 滚动更新

### 原理

逐个更新服务器实例，确保始终有实例在线提供服务。

```
初始状态:
Server 1: v1.0 ✅
Server 2: v1.0 ✅
Server 3: v1.0 ✅

步骤 1:
Server 1: v1.1 🔄 (更新中)
Server 2: v1.0 ✅
Server 3: v1.0 ✅

步骤 2:
Server 1: v1.1 ✅
Server 2: v1.1 🔄 (更新中)
Server 3: v1.0 ✅

步骤 3:
Server 1: v1.1 ✅
Server 2: v1.1 ✅
Server 3: v1.1 🔄 (更新中)

完成:
Server 1: v1.1 ✅
Server 2: v1.1 ✅
Server 3: v1.1 ✅
```

### 实施步骤

**部署脚本**:

```bash
#!/bin/bash
# scripts/rolling-update.sh

SERVERS=("server1" "server2" "server3")

for server in "${SERVERS[@]}"; do
  echo "🔄 Updating $server..."

  # 从负载均衡移除
  remove_from_lb "$server"

  # 等待现有连接完成
  sleep 30

  # 部署新版本
  ssh "$server" << 'EOF'
    cd /var/www/app
    git pull origin main
    pnpm install
    pnpm build
    pm2 reload ecosystem.config.js
EOF

  # 健康检查
  if ! health_check "$server"; then
    echo "❌ Health check failed for $server"
    rollback "$server"
    exit 1
  fi

  # 加回负载均衡
  add_to_lb "$server"

  echo "✅ $server updated successfully"

  # 等待一段时间再更新下一个
  sleep 60
done

echo "🎉 Rolling update completed"
```

### Kubernetes 滚动更新

**Deployment 配置**:

```yaml
# k8s/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1 # 最多额外创建 1 个 Pod
      maxUnavailable: 1 # 最多 1 个 Pod 不可用
  template:
    metadata:
      labels:
        app: api
        version: v1.1
    spec:
      containers:
        - name: api
          image: your-registry/api:v1.1
          readinessProbe:
            httpGet:
              path: /health
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 5
```

**执行更新**:

```bash
# 更新镜像
kubectl set image deployment/api api=your-registry/api:v1.1

# 查看更新状态
kubectl rollout status deployment/api

# 暂停更新
kubectl rollout pause deployment/api

# 恢复更新
kubectl rollout resume deployment/api
```

## 回滚方案

### 快速回滚

**1. 蓝绿部署回滚**:

```bash
# 切换回蓝色环境
aliyun slb SetBackendServers \
  --LoadBalancerId lb-xxxxx \
  --BackendServers '[{"ServerId":"blue-ecs","Weight":100}]'

# 或使用 Nginx
upstream api {
  server blue-server:3000 weight=100;
  server green-server:3000 weight=0;
}
nginx -s reload
```

**2. Git 回滚**:

```bash
# 回滚到上一个版本
git revert HEAD
git push origin main

# 或回滚到特定版本
git reset --hard v1.0.0
git push origin main --force
```

**3. Docker 回滚**:

```bash
# 回滚到上一个镜像
docker pull your-registry/api:v1.0.0
docker stop api
docker run -d --name api your-registry/api:v1.0.0
```

**4. Kubernetes 回滚**:

```bash
# 回滚到上一个版本
kubectl rollout undo deployment/api

# 回滚到特定版本
kubectl rollout undo deployment/api --to-revision=2

# 查看回滚历史
kubectl rollout history deployment/api
```

### 数据库回滚

**Prisma 迁移回滚**:

```bash
# 查看迁移历史
pnpm prisma migrate status

# 回滚最后一个迁移（需要手动处理）
# 1. 删除迁移文件
rm prisma/migrations/20240122_add_column

# 2. 手动回滚数据库更改
psql $DATABASE_URL << EOF
ALTER TABLE users DROP COLUMN new_column;
EOF

# 3. 重置迁移状态
pnpm prisma migrate resolve --rolled-back 20240122_add_column
```

### 回滚检查清单

- [ ] 确认回滚目标版本
- [ ] 备份当前数据库
- [ ] 通知团队成员
- [ ] 执行回滚操作
- [ ] 验证服务健康状态
- [ ] 检查关键功能
- [ ] 监控错误日志
- [ ] 记录回滚原因

## 部署最佳实践

### 1. 部署前检查

```bash
#!/bin/bash
# scripts/pre-deploy-check.sh

echo "🔍 Pre-deployment checks..."

# 检查测试通过
if ! pnpm test; then
  echo "❌ Tests failed"
  exit 1
fi

# 检查代码质量
if ! pnpm lint; then
  echo "❌ Linting failed"
  exit 1
fi

# 检查构建成功
if ! pnpm build; then
  echo "❌ Build failed"
  exit 1
fi

# 检查数据库迁移
if ! pnpm prisma migrate status; then
  echo "⚠️  Database migrations pending"
fi

echo "✅ All checks passed"
```

### 2. 部署通知

```typescript
// lib/notify-deployment.ts
async function notifyDeployment(status: 'started' | 'success' | 'failed') {
  const message = {
    started: '🚀 Deployment started',
    success: '✅ Deployment successful',
    failed: '❌ Deployment failed',
  }[status]

  // 发送到 Slack
  await fetch(process.env.SLACK_WEBHOOK_URL!, {
    method: 'POST',
    body: JSON.stringify({
      text: message,
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `*${message}*\nEnvironment: ${process.env.NODE_ENV}\nVersion: ${process.env.APP_VERSION}`,
          },
        },
      ],
    }),
  })
}
```

### 3. 部署窗口

**选择合适的部署时间**:

- ✅ 低峰期（凌晨 2-6 点）
- ✅ 工作日（避免周五和节假日）
- ✅ 有技术支持在线
- ❌ 业务高峰期
- ❌ 重要活动期间

### 4. 灰度发布

**基于用户特征的灰度**:

```typescript
// middleware/feature-flag.ts
export function featureFlag(feature: string) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const userId = request.user?.id

    // 内部用户优先体验新功能
    if (isInternalUser(userId)) {
      return
    }

    // 10% 用户灰度
    const bucket = hashUserId(userId) % 100
    if (bucket < 10) {
      return
    }

    // 其他用户使用旧版本
    return reply.status(404).send({ error: 'Feature not available' })
  }
}
```

## 监控和告警

### 部署监控

```typescript
// monitoring/deployment-metrics.ts
export async function trackDeployment() {
  const metrics = {
    deploymentId: process.env.DEPLOYMENT_ID,
    version: process.env.APP_VERSION,
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),

    // 性能指标
    responseTime: await measureResponseTime(),
    errorRate: await measureErrorRate(),
    throughput: await measureThroughput(),
  }

  // 发送到监控系统
  await sendToDatadog(metrics)
  await sendToSentry(metrics)
}
```

### 告警规则

```yaml
# 部署后错误率告警
- alert: HighErrorRateAfterDeployment
  expr: error_rate > 0.05
  for: 5m
  labels:
    severity: critical
  annotations:
    summary: 'Error rate increased after deployment'

# 部署后响应时间告警
- alert: SlowResponseAfterDeployment
  expr: response_time_p95 > 1000
  for: 10m
  labels:
    severity: warning
  annotations:
    summary: 'Response time degraded after deployment'
```
