---
name: mmw-skills
description: 门门瘟全栈开发能力套件。涵盖需求脑暴、项目初始化、数据库设计、后端 API、Web 组件、小程序组件、UI 调优、端到端测试和文档模板。当用户说"你好,门门瘟"或需要全栈开发各个阶段的指导时使用此 skill。
---

# 门门瘟 (MMW) 全栈开发技能套件

## 📖 概述

门门瘟 (MMW-Skills) 是一个基于特定技术架构的全栈开发能力套件,提供从项目初始化到部署运维的全流程开发指南和最佳实践。

## 🎯 何时使用此 Skill

- 用户说 **"你好,门门瘟"** - 激活全套开发能力
- **推荐** 使用核心工作流 (Brainstorm → Plan → Execute → Verify)
- 需要需求脑暴指导 (5W1H、SWOT、用户旅程、MVP 范围界定、竞品分析)
- 需要项目初始化指导 (Monorepo, 脚手架生成, 工程化配置)
- 需要数据库设计指导 (Prisma Schema, ER 图, 索引优化)
- 需要后端 API 开发指导 (TDD、DDD、Fastify、Prisma、@ts-rest)
- 需要 Web 组件开发指导 (Chakra UI v3、React、TypeScript)
- 需要小程序组件开发指导 (Taro、VantUI、Tailwind CSS)
- 需要 UI 视觉调优指导 (响应式、设计令牌、可访问性)
- 需要端到端测试指导 (Playwright、Cypress、API 集成测试)
- 需要项目文档模板 (领域模型、API 契约、PRD、架构设计等)

## 🏗️ Technical Architecture

### 📂 Directory Structure

A standardized directory structure ensures consistency across all MMW projects:

```
.
├── apps/                   # Application Instances
│   ├── web/                # Next.js Web App (Admin/User Portal)
│   ├── server/             # Fastify Backend API
│   ├── ux/                 # Web UX Design System & Component Demos
│   ├── *-miniapp/          # Taro Mini Programs (Multiple instances supported)
│   └── miniapp-ui-demo/    # MiniApp Component Demos
├── packages/               # Shared Packages
│   ├── ui/                 # Web UI Component Library (Chakra based)
│   ├── miniapp-ui/         # MiniApp UI Component Library (VantUI based)
│   ├── contracts/          # Zod Schemas & API Contracts
│   ├── eslint-config/      # Shared ESLint Configs
│   └── tsconfig/           # Shared TypeScript Configs
├── docs/                   # Documentation System (See docs/README.md for structure)
└── .agent/                 # Agent Skills & Workflows
```

### Backend Tech Stack

- **框架**: Fastify
- **ORM**: Prisma
- **API 契约**: @ts-rest + Zod
- **架构**: DDD 分层架构 (Interface → Application → Domain → Infrastructure)
- **开发方法**: TDD (测试驱动开发)
- **模式匹配**: ts-pattern

### Web 前端技术栈

- **UI 框架**: Chakra UI v3
- **框架**: React
- **语言**: TypeScript
- **图标**: lucide-react
- **模式匹配**: ts-pattern

### 小程序技术栈

- **框架**: Taro
- **UI 组件**: @antmjs/vantui
- **样式**: Tailwind CSS
- **语言**: TypeScript
- **模式匹配**: ts-pattern

## 🧭 智能路由

根据用户需求,自动路由到对应的专业领域 skill:

```mermaid
graph TD
    Start["你好,门门瘟"] --> Identify{识别需求类型}

    Identify -->|需求脑暴| Brainstorm[需求脑暴 Skill]
    Identify -->|需求分析| ReqAnalysis[需求分析 Skill]
    Identify -->|项目初始化| Init[项目初始化 Skill]
    Identify -->|开发计划| DevPlan[开发计划 Skill]
    Identify -->|数据库设计| DBDesign[数据库设计 Skill]
    Identify -->|后端 API 开发| Backend[后端开发 Skill]
    Identify -->|Web 组件开发| WebComp[Web 组件 Skill]
    Identify -->|Web 页面开发| WebPage[Web 页面 Skill]
    Identify -->|小程序组件开发| MiniApp[小程序组件 Skill]
    Identify -->|小程序页面开发| MiniAppPage[小程序页面 Skill]
    Identify -->|UI 调优| UIRef[UI 调优 Skill]
    Identify -->|功能审查| FeatureReview[功能审查 Skill]
    Identify -->|代码审查| CodeReview[代码审查 Skill]
    Identify -->|端到端测试| E2E[E2E 测试 Skill]
    Identify -->|集成部署| Deployment[集成部署 Skill]
    Identify -->|性能优化| Performance[性能优化 Skill]
    Identify -->|安全增强| Security[安全增强 Skill]
    Identify -->|数据分析| DataAnalytics[数据分析 Skill]
    Identify -->|故障排查| TroubleShoot[故障排查 Skill]
    Identify -->|系统化调试| SysDebug[系统化调试 Skill]
    Identify -->|文档模板| Docs[文档模板 Skill]
    Identify -->|文档一致性| DocConsistency[文档一致性 Skill]

    Brainstorm --> Execute[执行对应指导]
    ReqAnalysis --> Execute
    Init --> Execute
    DevPlan --> Execute
    DBDesign --> Execute
    Backend --> Execute
    WebComp --> Execute
    WebPage --> Execute
    MiniApp --> Execute
    MiniAppPage --> Execute
    UIRef --> Execute
    FeatureReview --> Execute
    CodeReview --> Execute
    E2E --> Execute
    Deployment --> Execute
    Performance --> Execute
    Security --> Execute
    DataAnalytics --> Execute
    TroubleShoot --> Execute
    DataAnalytics --> Execute
    TroubleShoot --> Execute
    SysDebug --> Execute
    Docs --> Execute
    DocConsistency --> Execute
```

## 📚 专业领域导航

### 0. 核心工作流（一切基石）

- **建议使用核心工作流**: 需求验证 → 任务分解 → 原子执行 → 测试验证。

**查看详细指南**: [核心工作流 Skill](./workflow/core-loop/SKILL.md)

---

### 1. 需求脑暴

**适用场景**: 从模糊想法到清晰需求、MVP 范围界定、用户场景分析

**核心能力**:

- 5W1H 分析法 (定义目标用户)
- 用户旅程地图 (分析核心场景)
- MVP 范围界定 (In Scope / Out of Scope)
- SWOT 分析 (风险识别)
- 竞品分析 (差异化策略)

**查看详细指南**: [需求脑暴 Skill](./planning/brainstorm/SKILL.md)

---

### 2. 需求分析

**适用场景**: 将需求拆解为用户故事、定义验收标准、评估技术可行性和工作量

**核心能力**:

- 需求分类 (功能/非功能)
- 用户故事编写 (BDD 格式)
- 验收标准定义 (INVEST 原则)
- 工作量估算 (故事点)

**查看详细指南**: [需求分析 Skill](./planning/requirement-analysis/SKILL.md)

---

### 3. 项目初始化

**适用场景**: 创建新项目、搭建 Monorepo 结构、追加 Web/小程序/Server 实例

**核心能力**:

- Monorepo 基础搭建 (Turbo + pnpm)
- 自动化脚手架生成 (脚本驱动)
- 工程化标准配置 (TS/Lint/Git Hooks)
- 多实例管理 (add-app/add-pkg)

**查看详细指南**: [项目初始化 Skill](./initialization/SKILL.md)

---

### 4. 开发计划

**适用场景**: 编排开发流程、生成任务分解结构 (WBS)、智能安排先后顺序

**核心能力**:

- 用户故事解析
- 工作分解结构 (WBS) 生成
- 技术依赖识别
- 自动化开发流编排

**查看详细指南**: [开发计划 Skill](./planning/dev-planning/SKILL.md)

---

### 5. 数据库设计

**适用场景**: 定义实体关系、优化 Schema、生成 ER 图

**核心能力**:

- Prisma Schema 设计
- 自动化 ER 图生成
- 索引与多租户设计
- 迁移策略

**查看详细指南**: [数据库设计 Skill](./backend/database/SKILL.md)

---

### 6. 后端 API 开发

**适用场景**: 创建或重构后端接口、实施 TDD/DDD、API 契约设计

**核心能力**:

- TDD 完整流程 (RED → GREEN → REFACTOR)
- DDD 分层架构实现
- @ts-rest Contract 定义
- Prisma 数据访问层
- 集成测试与单元测试

**查看详细指南**: [后端开发 Skill](./backend/SKILL.md)

---

### 7. Web 组件开发

**适用场景**: 创建或重构 Web 组件、基于 Chakra UI v3 开发

**核心能力**:

- Chakra UI v3 组件开发
- 语义化 Token 使用
- 组件拆分策略
- 性能优化 (React.memo、useMemo)
- 模式匹配 (ts-pattern)

**查看详细指南**: [Web 组件开发 Skill](./frontend/web-components/SKILL.md)

---

### 8. Web 页面开发

**适用场景**: 创建新的 Web 页面、列表/详情页模版、页面级状态管理

**核心能力**:

- 页面布局 (AppLayout)
- 列表筛选与分页
- URL 状态同步
- 页面元数据配置

**查看详细指南**: [Web 页面开发 Skill](./frontend/web-pages/SKILL.md)

---

### 9. 小程序组件开发

**适用场景**: 创建或重构小程序组件、基于 VantUI 和 Taro 开发

**核心能力**:

- VantUI 组件使用
- Tailwind CSS 样式
- 组件拆分和优化
- 数据组件规范 (加载/错误/空状态)
- 国际化支持

**查看详细指南**: [小程序组件开发 Skill](./frontend/miniapp-components/SKILL.md)

---

### 10. 小程序页面开发

**适用场景**: 创建新的小程序页面、页面配置、生命周期处理

**核心能力**:

- 页面配置 (definePageConfig)
- 下拉刷新与上拉加载
- 页面生命周期 UseLoad
- 导航传参

**查看详细指南**: [小程序页面开发 Skill](./frontend/miniapp-pages/SKILL.md)

---

---

### 11. 功能审查 (Feature Review)

**适用场景**: 功能开发完成后的全面体检、健壮性评估、生成后续完善计划

**核心能力**:

- 全栈规范符合性检查
- 健壮性与边界条件审查
- 测试覆盖率评估
- **生成中文完善计划** (Perfect Plan)

**查看详细指南**: [功能审查 Skill](./quality/feature-review/SKILL.md)

---

### 12. 代码审查

**适用场景**: PR 提交前自检、团队代码质量把控、标准落地

**核心能力**:

- 全栈代码审查清单 (Checklist)
- 自动生成 PR 描述
- 性能与安全隐患预判

**查看详细指南**: [代码审查 Skill](./quality/code-review/SKILL.md)

---

### 10. 端到端测试

**适用场景**: 质量保障、集成测试验证、自动化 UI 测试

**核心能力**:

- Playwright/Cypress 实践
- API 集成测试
- 测试数据 Mock 策略
- CI 持续集成

**查看详细指南**: [E2E 测试 Skill](./quality/e2e-testing/SKILL.md)

---

### 11. 集成部署

**适用场景**: 部署应用、云服务方案选择、CI/CD 自动化、环境管理

**核心能力**:

- 阿里云 & Vercel 部署方案
- GitHub Actions Pipeline
- 环境隔离与变量管理
- 蓝绿/金丝雀发布策略

**查看详细指南**: [集成部署 Skill](./deployment/SKILL.md)

---

### 12. 性能优化

**适用场景**: 解决页面卡顿、接口响应慢、数据库负载高等问题

**核心能力**:

- Web 性能审计 (Lighthouse)
- 后端查询优化 (N+1, 索引)
- 缓存策略设计 (Redis, 浏览器缓存)

**查看详细指南**: [性能优化 Skill](./quality/performance/SKILL.md)

---

### 13. 安全增强

**适用场景**: 防范漏洞攻击、设计授权系统、保护敏感数据

**核心能力**:

- OWASP Top 10 防护实践
- RBAC 权限体系设计
- 数据加密与脱敏规范

**查看详细指南**: [安全增强 Skill](./quality/security/SKILL.md)

---

### 14. 数据分析

**适用场景**: 埋点方案设计、A/B 测试、用户行为研究

**核心能力**:

- 埋点采集方案 (Tracking Plan)
- 指标看板设计 (Dashboard)
- A/B 测试实验 (Hypothesis Testing)
- 用户漏斗与留存分析

**查看详细指南**: [数据分析 Skill](./quality/data-analytics/SKILL.md)

---

### 15. 故障排查

**适用场景**: 生产故障应急处理、日志定位分析、根因分析

**核心能力**:

- 系统化问题定位流程
- 常见问题库 (FAQ)
- 快速止损与回滚策略
- 5 Why 根因分析

**查看详细指南**: [故障排查 Skill](./quality/troubleshooting/SKILL.md)

---

**查看详细指南**: [系统化调试 Skill](./quality/systematic-debugging/SKILL.md)

---

### 17. 文档模板系统

**适用场景**: 创建标准化项目文档、选择合适的文档模板

**核心能力**:

- **11 层 DDD 文档架构** (见 [initialization Skill](./initialization/SKILL.md))
- 领域模型文档 → `docs/2-domain-model/`
- API 契约文档 → `docs/4-api-contracts/`
- 产品需求文档 (PRD) → `docs/0-product-design/`
- 架构设计文档 → `docs/3-technical-architecture/`
- 测试计划文档 → `docs/6-testing/`
- 标准操作流程 (SOP) → `docs/8-operations/sop/`

**查看详细指南**: [文档模板 Skill](./documentation/SKILL.md)

---

### 18. 文档一致性检查

**适用场景**: 确保 Capability, Model, Flow, Dev Plan 四者逻辑闭环，消除死链

**核心能力**:

- **能力与模型对齐**: 检查 Capability 是否有 Entity 支撑
- **流程与模型对齐**: 检查 Flow 是否符合 State Machine
- **链接完整性**: 批量检测并修复死链 (如 `1-domain-model`)
- **开发计划检查**: 确保 Dev Plan 包含所有新特性

**查看详细指南**: [文档一致性 Skill](./quality/doc-consistency/SKILL.md)

## 🚀 快速开始

### 示例 1: 项目初始化

```
用户: "你好,门门瘟,我想开始一个新项目"

Agent:
1. 识别为项目初始化需求
2. 调用项目初始化 Skill
3. 引导用户完成:
   - 执行 mmw-init.cjs init
   - 确认技术栈和版本
   - 增加必要的应用实例 (add-app)
```

### 示例 2: 开发后端 API

```
用户: "你好,门门瘟,我需要创建一个用户管理的 API"

Agent:
1. 识别为后端 API 开发需求
2. 调用后端开发 Skill
3. 引导用户完成:
   - 定义测试用例
   - 编写 @ts-rest Contract
   - TDD 实现 (测试 → 代码 → 重构)
   - DDD 分层架构
```

## 🔧 工作流集成

### 完整开发流程示例

```mermaid
graph LR
    A[需求脑暴] --> B[需求分析]
    B --> C[编写文档]
    C --> D[开发计划]
    D --> E[数据库设计]
    E --> F[后端 API 开发]
    F --> G[前端组件开发]
    G --> H[UI 调优]
    H --> I[E2E 测试]
    I --> J[集成部署]

    style A fill:#e1f5ff
    style B fill:#e1f5ff
    style C fill:#fff4e6
    style D fill:#fff4e6
    style E fill:#f0f9ff
    style F fill:#f0f9ff
    style G fill:#fef3f2
    style H fill:#f6ffed
    style I fill:#fff0f6
    style J fill:#fff0f6
```

**各阶段使用的 Skill**:

1. **需求脑暴** → 使用需求脑暴 Skill (5W1H、SWOT)
2. **需求分析** → 使用需求分析 Skill (用户故事、验收标准)
3. **编写文档** → 使用文档模板 Skill (PRD、领域模型、API 契约)
4. **开发计划** → 使用开发计划 Skill (WBS、任务编排)
5. **数据模型** → 使用数据库设计 Skill
6. **后端开发** → 使用后端开发 Skill (TDD + DDD)
7. **前端开发** → 使用 Web/小程序组件开发 Skill
8. **UI 调优** → 使用 UI 调优 Skill
9. **集成部署** → 使用集成部署 Skill
10. **质量保障** → 使用功能审查、代码审查、E2E 测试等技能

## 📋 最佳实践

### 1. 始终从初始化脚本开始

使用 `mmw-init.cjs` 确保项目基础环境和依赖版本的高度统一。

### 2. 数据库设计先行

在编写业务逻辑前，先定义好 Prisma Schema 并生成 ER 图。

### 3. 后端优先 TDD

后端开发必须遵循 TDD 流程,先写测试再写实现。

### 4. 组件优先复用

前端开发优先使用现有组件库 (Chakra UI、VantUI),避免重复造轮子。

### 5. 测试驱动交付

所有核心链路必须覆盖 E2E 测试，确保交付质量。

## 🤝 使用约定

### 交互模式

**简短触发**: 用户说 "你好,门门瘟" → Agent 询问具体需求

**明确需求**: 用户说 "你好,门门瘟,我需要初始化项目" → Agent 直接调用初始化 Skill

**跨领域协作**: Agent 自动和别需要多个 Skills 配合的场景

---

**版本**: 1.1.0  
**更新日期**: 2026-01-22  
**适用项目**: 使用门门瘟全栈技术栈的所有项目
