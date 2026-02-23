---
name: initializing-projects
description: 用于初始化全栈或单端项目。当用户提到项目初始化、创建新项目、Monorepo 搭建或工程配置时使用。
---

# Project Init Skill

## 何时使用此 skill

- 开始一个新的 fullstack (后端 + Web + 小程序) 项目。
- 初始化一个独立的后端、Web 或小程序项目。
- 为现有项目配置 Monorepo (pnpm workspaces + Turbo)。
- 配置 TypeScript、Linting (ESLint/Prettier) 和 Git Hooks。

## 工作流程

### 1. 核心结构初始化 (脚本驱动)

- [ ] 运行 `mmw-init.cjs` 脚本创建 Monorepo 基础结构。
- [ ] 验证 `package.json` 中的核心依赖版本是否符合预期。
- [ ] 执行 `pnpm install` 安装依赖。

### 2. 子项目扩展

- [ ] 后端初始化: 在 `apps/` 目录下创建 Fastify 项目。
- [ ] Web 前端初始化: 使用 Vite 创建 React + Chakra UI 项目。
- [ ] 小程序初始化: 使用 Taro 创建项目。

### 3. 工程化配置

- [ ] 配置统一的 ESLint 和 Prettier 规则。
- [ ] 设置 Husky 和 lint-staged 以确保代码提交质量。

## 指令

### 1. 初始化 Monorepo 项目

```bash
# 创建基础结构
node .agent/skills/mmw-skills/initialization/scripts/mmw-init.cjs init [project-name]
```

### 2. 追加应用 (Apps)

```bash
# 进入项目根目录后执行
node .agent/skills/mmw-skills/initialization/scripts/mmw-init.cjs add web [app-name]
node .agent/skills/mmw-skills/initialization/scripts/mmw-init.cjs add miniapp [app-name]
node .agent/skills/mmw-skills/initialization/scripts/mmw-init.cjs add server [server-name]
```

### 3. 追加共享包 (Packages)

```bash
node .agent/skills/mmw-skills/initialization/scripts/mmw-init.cjs add ui [pkg-name]
node .agent/skills/mmw-skills/initialization/scripts/mmw-init.cjs add utils [pkg-name]
```

### 关键配置项

- **命名规范**: 建议项目名为小区、连字符（如 `my-fullstack-app`）。
- **版本管理**: 模板已固定核心框架版本，确保全团队环境一致。

## 文档体系初始化

### 自动初始化

在执行 `init` 命令时，会自动创建基于 DDD 的文档架构：

```bash
node .agent/skills/mmw-skills/initialization/scripts/mmw-init.cjs init my-project
```

**包含内容**：

- **11 个一级目录**: 从产品设计 (0) 到项目管理 (10)
- **7 个预填充文档**:
  - 技术栈总览
  - 后端实现指南
  - Web 实现指南
  - 小程序实现指南
  - 测试策略
  - 单元测试规范
  - 文档首页导航
- **11 个目录索引**: 每个一级目录的 README.md

### 独立初始化文档

为现有项目补充文档体系：

```bash
node .agent/skills/mmw-skills/initialization/scripts/mmw-init.cjs init-docs [project-name]
```

**注意事项**：

- 如果 `docs/` 目录已存在，将跳过初始化
- 项目名称可选，默认使用当前目录名
- 占位符 `{{PROJECT_NAME}}` 和 `{{DATE}}` 会自动替换

### 文档架构

基于 DDD 分层的 **11 层文档架构**：

```
> [!NOTE]
> 完整的目录树结构和每一层的详细职责定义，已被统一维护在 **[Documentation Structure](../shared/documentation-structure.md)** 中。

## 资源

- [脚本源码](scripts/mmw-init.cjs)
- [查看技术栈知识](../tech-stack-knowledge/SKILL.md)
- [查看后端开发指南](../backend/api/SKILL.md)
- [查看 Web 开发指南](../../frontend/web-components/SKILL.md)
- [查看小程序开发指南](../../frontend/miniapp-components/SKILL.md)
```
