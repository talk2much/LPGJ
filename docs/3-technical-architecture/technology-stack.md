# 4.2 技术栈 (Technology Stack)

详细的技术组件明细。

- **开发语言**: TypeScript (全栈应用)
- **前端架构**:
  - Admin/Expert: Next.js 14+ (App Router)
  - Miniapp: 原生微信小程序
  - UI Library: `@lpgj/lp-mobile-design` (Miniapp), `@lpgj/lp-design` (Web/Admin/Electron)
- **后端架构**:
  - NestJS (推荐) / Prisma (ORM)
- **基础设施**:
  - Database: PostgreSQL (Relational), Redis (Cache)
  - AI Pipeline: ComfyUI, RabbitMQ (Queue)

---

# 4.3 数据库设计 (Database Schema)

本章节记录 Prisma Schema 的核心设计思路。

## 核心实体设计

- **User/Profile**: 多角色认证模型。
- **Album**: 相册聚合根。
- **Photo**: 单体文件状态管理（原图 vs 精修）。
- **Order/OrderItem**: 交易模型，与支付状态挂钩。
- **StylePreset**: 专家定义的语义风格参数集。

> [!NOTE]
> 详细的 SQL/Prisma 代码请参考 `packages/database/prisma/schema.prisma`。
