# 监控配置

完整的监控和日志配置方案，包括健康检查、性能监控、错误追踪和告警。

## 健康检查

### 基础健康检查

```typescript
// apps/api/src/routes/health.ts
import { FastifyInstance } from 'fastify'

import { prisma } from '@/lib/prisma'
import { redis } from '@/lib/redis'

export const healthRoutes = async (app: FastifyInstance) => {
  // 简单健康检查
  app.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() }
  })

  // 详细健康检查
  app.get('/health/detailed', async () => {
    const checks = await Promise.allSettled([
      checkDatabase(),
      checkRedis(),
      checkStorage(),
      checkExternalServices(),
    ])

    const results = {
      database: checks[0],
      redis: checks[1],
      storage: checks[2],
      external: checks[3],
    }

    const allHealthy = checks.every((c) => c.status === 'fulfilled')

    return {
      status: allHealthy ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      checks: results,
      version: process.env.APP_VERSION,
      environment: process.env.NODE_ENV,
    }
  })
}

async function checkDatabase() {
  try {
    await prisma.$queryRaw`SELECT 1`
    return { status: 'ok', latency: 0 }
  } catch (error) {
    return { status: 'error', message: error.message }
  }
}

async function checkRedis() {
  try {
    const start = Date.now()
    await redis.ping()
    const latency = Date.now() - start
    return { status: 'ok', latency }
  } catch (error) {
    return { status: 'error', message: error.message }
  }
}

async function checkStorage() {
  try {
    // 检查文件存储服务
    return { status: 'ok' }
  } catch (error) {
    return { status: 'error', message: error.message }
  }
}

async function checkExternalServices() {
  try {
    // 检查第三方服务（微信、支付等）
    return { status: 'ok' }
  } catch (error) {
    return { status: 'error', message: error.message }
  }
}
```

### 负载均衡健康检查

**阿里云 SLB 配置**:

```bash
# 配置健康检查
aliyun slb SetHealthCheckConfig \
  --LoadBalancerId lb-xxxxx \
  --HealthCheckURI /health \
  --HealthCheckConnectPort 3000 \
  --HealthyThreshold 3 \
  --UnhealthyThreshold 3 \
  --HealthCheckTimeout 5 \
  --HealthCheckInterval 2
```

**Nginx 健康检查**:

```nginx
upstream api {
  server api-1:3000 max_fails=3 fail_timeout=30s;
  server api-2:3000 max_fails=3 fail_timeout=30s;

  check interval=3000 rise=2 fall=3 timeout=1000 type=http;
  check_http_send "GET /health HTTP/1.0\r\n\r\n";
  check_http_expect_alive http_2xx http_3xx;
}
```

## 性能监控

### 应用性能监控 (APM)

**集成 Sentry**:

```typescript
// apps/api/src/lib/sentry.ts
import * as Sentry from '@sentry/node'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,

  // 性能监控
  integrations: [
    new Sentry.Integrations.Http({ tracing: true }),
    new Sentry.Integrations.Prisma({ client: prisma }),
  ],
})

// Fastify 集成
app.addHook('onRequest', (request, reply, done) => {
  Sentry.setContext('request', {
    method: request.method,
    url: request.url,
    headers: request.headers,
  })
  done()
})

app.setErrorHandler((error, request, reply) => {
  Sentry.captureException(error)
  reply.status(500).send({ error: 'Internal Server Error' })
})
```

### 自定义性能指标

```typescript
// lib/metrics.ts
import { Counter, Histogram, Registry } from 'prom-client'

const registry = new Registry()

// 请求计数器
export const requestCounter = new Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status'],
  registers: [registry],
})

// 响应时间直方图
export const responseTimeHistogram = new Histogram({
  name: 'http_response_time_seconds',
  help: 'HTTP response time in seconds',
  labelNames: ['method', 'route'],
  buckets: [0.1, 0.5, 1, 2, 5],
  registers: [registry],
})

// 数据库查询时间
export const dbQueryHistogram = new Histogram({
  name: 'db_query_duration_seconds',
  help: 'Database query duration in seconds',
  labelNames: ['operation', 'model'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1],
  registers: [registry],
})

// Metrics 端点
app.get('/metrics', async () => {
  return registry.metrics()
})
```

**使用 Metrics**:

```typescript
// middleware/metrics.ts
export const metricsMiddleware = async (request: FastifyRequest, reply: FastifyReply) => {
  const start = Date.now()

  reply.addHook('onSend', async () => {
    const duration = (Date.now() - start) / 1000

    requestCounter.inc({
      method: request.method,
      route: request.routerPath,
      status: reply.statusCode,
    })

    responseTimeHistogram.observe({ method: request.method, route: request.routerPath }, duration)
  })
}
```

## 日志管理

### 结构化日志

```typescript
// lib/logger.ts
import pino from 'pino'

export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',

  // 生产环境使用 JSON 格式
  ...(process.env.NODE_ENV === 'production'
    ? {}
    : {
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:standard',
            ignore: 'pid,hostname',
          },
        },
      }),

  // 添加上下文信息
  base: {
    env: process.env.NODE_ENV,
    version: process.env.APP_VERSION,
  },
})

// 使用示例
logger.info({ userId: '123', action: 'login' }, 'User logged in')
logger.error({ err: error, userId: '123' }, 'Login failed')
```

### 日志级别

```typescript
// 不同级别的日志
logger.debug('Detailed debug information')
logger.info('General information')
logger.warn('Warning message')
logger.error('Error occurred')
logger.fatal('Fatal error, application will exit')
```

### 日志聚合

**阿里云 SLS (日志服务)**:

```typescript
// lib/sls-logger.ts
import { Client } from '@alicloud/sls'

const client = new Client({
  accessKeyId: process.env.ALIYUN_ACCESS_KEY_ID!,
  accessKeySecret: process.env.ALIYUN_ACCESS_KEY_SECRET!,
  endpoint: process.env.SLS_ENDPOINT!,
})

export async function sendToSLS(log: any) {
  await client.putLogs({
    projectName: 'your-project',
    logStoreName: 'your-logstore',
    logGroup: {
      logs: [
        {
          time: Math.floor(Date.now() / 1000),
          contents: Object.entries(log).map(([key, value]) => ({
            key,
            value: String(value),
          })),
        },
      ],
    },
  })
}
```

**Vercel 日志**:

```bash
# 查看实时日志
vercel logs --follow

# 查看特定部署的日志
vercel logs <deployment-url>

# 过滤日志
vercel logs --filter "error"
```

## 错误追踪

### Sentry 错误追踪

```typescript
// 捕获异常
try {
  await riskyOperation()
} catch (error) {
  Sentry.captureException(error, {
    tags: {
      feature: 'payment',
      userId: user.id,
    },
    extra: {
      orderId: order.id,
      amount: order.amount,
    },
  })
  throw error
}

// 捕获消息
Sentry.captureMessage('Something went wrong', {
  level: 'warning',
  tags: { feature: 'notification' },
})
```

### 错误分类

```typescript
// lib/errors.ts
export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500,
    public isOperational: boolean = true,
  ) {
    super(message)
    this.name = this.constructor.name
    Error.captureStackTrace(this, this.constructor)
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 'VALIDATION_ERROR', 400)
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super(message, 'AUTHENTICATION_ERROR', 401)
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`, 'NOT_FOUND', 404)
  }
}
```

## 告警配置

### 告警规则

```yaml
# monitoring/alerts.yml
alerts:
  # 高错误率告警
  - name: HighErrorRate
    condition: error_rate > 0.05
    duration: 5m
    severity: critical
    channels: [slack, email, sms]
    message: 'Error rate is {{ $value }}%, exceeding threshold of 5%'

  # 慢响应告警
  - name: SlowResponse
    condition: response_time_p95 > 1000
    duration: 10m
    severity: warning
    channels: [slack]
    message: 'P95 response time is {{ $value }}ms'

  # 数据库连接数告警
  - name: HighDatabaseConnections
    condition: db_connections > 80
    duration: 5m
    severity: warning
    channels: [slack, email]
    message: 'Database connections: {{ $value }}/100'

  # 磁盘空间告警
  - name: LowDiskSpace
    condition: disk_usage > 85
    duration: 15m
    severity: critical
    channels: [slack, email, sms]
    message: 'Disk usage is {{ $value }}%'
```

### 告警通知

**Slack 通知**:

```typescript
// lib/notify-slack.ts
export async function notifySlack(alert: Alert) {
  await fetch(process.env.SLACK_WEBHOOK_URL!, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      blocks: [
        {
          type: 'header',
          text: {
            type: 'plain_text',
            text: `🚨 ${alert.name}`,
          },
        },
        {
          type: 'section',
          fields: [
            { type: 'mrkdwn', text: `*Severity:*\n${alert.severity}` },
            { type: 'mrkdwn', text: `*Environment:*\n${process.env.NODE_ENV}` },
          ],
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: alert.message,
          },
        },
      ],
    }),
  })
}
```

**邮件通知**:

```typescript
// lib/notify-email.ts
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT!),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

export async function notifyEmail(alert: Alert) {
  await transporter.sendMail({
    from: 'alerts@example.com',
    to: 'team@example.com',
    subject: `[${alert.severity.toUpperCase()}] ${alert.name}`,
    html: `
      <h2>${alert.name}</h2>
      <p><strong>Severity:</strong> ${alert.severity}</p>
      <p><strong>Environment:</strong> ${process.env.NODE_ENV}</p>
      <p>${alert.message}</p>
    `,
  })
}
```

## 监控仪表板

### Grafana 配置

**Prometheus 数据源**:

```yaml
# grafana/datasources.yml
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
```

**仪表板配置**:

```json
{
  "dashboard": {
    "title": "API Monitoring",
    "panels": [
      {
        "title": "Request Rate",
        "targets": [
          {
            "expr": "rate(http_requests_total[5m])"
          }
        ]
      },
      {
        "title": "Error Rate",
        "targets": [
          {
            "expr": "rate(http_requests_total{status=~\"5..\"}[5m]) / rate(http_requests_total[5m])"
          }
        ]
      },
      {
        "title": "Response Time (P95)",
        "targets": [
          {
            "expr": "histogram_quantile(0.95, http_response_time_seconds_bucket)"
          }
        ]
      }
    ]
  }
}
```

### 阿里云 CloudMonitor

**自定义监控指标**:

```typescript
// lib/cloudmonitor.ts
import { Client } from '@alicloud/cms20190101'

const client = new Client({
  accessKeyId: process.env.ALIYUN_ACCESS_KEY_ID!,
  accessKeySecret: process.env.ALIYUN_ACCESS_KEY_SECRET!,
  endpoint: 'https://metrics.aliyuncs.com',
})

export async function reportMetric(metric: {
  name: string
  value: number
  dimensions?: Record<string, string>
}) {
  await client.putCustomMetric({
    metricList: [
      {
        groupId: 'your-group-id',
        metricName: metric.name,
        dimensions: JSON.stringify(metric.dimensions || {}),
        time: new Date().toISOString(),
        type: 0,
        values: { value: metric.value },
      },
    ],
  })
}

// 使用示例
await reportMetric({
  name: 'OrderCreated',
  value: 1,
  dimensions: { tenantId: '123' },
})
```

## 性能分析

### 慢查询监控

```typescript
// middleware/query-logger.ts
import { Prisma } from '@prisma/client'

export const prismaWithLogging = new PrismaClient({
  log: [
    {
      emit: 'event',
      level: 'query',
    },
  ],
})

prismaWithLogging.$on('query', (e: Prisma.QueryEvent) => {
  if (e.duration > 1000) {
    logger.warn(
      {
        query: e.query,
        duration: e.duration,
        params: e.params,
      },
      'Slow query detected',
    )

    // 发送到 Sentry
    Sentry.captureMessage('Slow query', {
      level: 'warning',
      extra: {
        query: e.query,
        duration: e.duration,
      },
    })
  }
})
```

### 内存泄漏检测

```typescript
// monitoring/memory.ts
setInterval(() => {
  const usage = process.memoryUsage()

  logger.info(
    {
      heapUsed: Math.round(usage.heapUsed / 1024 / 1024),
      heapTotal: Math.round(usage.heapTotal / 1024 / 1024),
      rss: Math.round(usage.rss / 1024 / 1024),
    },
    'Memory usage',
  )

  // 内存使用超过阈值告警
  if (usage.heapUsed > 500 * 1024 * 1024) {
    logger.warn('High memory usage detected')
  }
}, 60000) // 每分钟检查一次
```

## 用户行为分析

### 事件追踪

```typescript
// lib/analytics.ts
export async function trackEvent(event: {
  name: string
  userId?: string
  properties?: Record<string, any>
}) {
  // 发送到分析平台
  await fetch('https://analytics.example.com/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event: event.name,
      userId: event.userId,
      properties: event.properties,
      timestamp: new Date().toISOString(),
    }),
  })
}

// 使用示例
await trackEvent({
  name: 'order_created',
  userId: user.id,
  properties: {
    orderId: order.id,
    amount: order.amount,
    tenantId: order.tenantId,
  },
})
```

## 监控最佳实践

### 1. 监控金字塔

```
用户体验监控 (最重要)
    ↓
业务指标监控
    ↓
应用性能监控
    ↓
基础设施监控
```

### 2. 关键指标 (Golden Signals)

- **延迟 (Latency)**: 请求响应时间
- **流量 (Traffic)**: 请求量 (QPS)
- **错误 (Errors)**: 错误率
- **饱和度 (Saturation)**: 资源使用率

### 3. SLI/SLO/SLA

**SLI (Service Level Indicator)** - 服务水平指标:

```typescript
const sli = {
  availability: 99.9, // 可用性
  latency: 200, // P95 延迟 (ms)
  errorRate: 0.1, // 错误率 (%)
}
```

**SLO (Service Level Objective)** - 服务水平目标:

```yaml
slo:
  availability: 99.9% # 月度可用性目标
  latency_p95: 200ms # P95 延迟目标
  error_rate: < 0.1% # 错误率目标
```

**SLA (Service Level Agreement)** - 服务水平协议:

```
如果月度可用性 < 99.9%，赔偿 10% 月费
如果月度可用性 < 99.0%，赔偿 25% 月费
```

### 4. 告警疲劳预防

- ✅ 设置合理的告警阈值
- ✅ 使用告警聚合和去重
- ✅ 区分告警严重级别
- ✅ 定期审查和优化告警规则
- ❌ 避免过多的低优先级告警
