# 项目文档

欢迎来到 {{PROJECT_NAME}} 项目文档！本文档采用基于 DDD (领域驱动设计) 的架构组织。

---

## 📚 文档导航

### 🎨 [产品设计层](./0-product-design/)

> **目标受众**: 产品经理、设计师、业务人员

- 产品需求文档 (PRD)
- 用户故事
- 线框图与原型
- UI 设计规范
- 用户研究

### 🎯 [战略设计层](./1-strategic-design/)

> **目标受众**: 架构师、技术 Leader、产品经理

- 产品愿景与目标
- 商业模式
- 领域分析
- 限界上下文
- 上下文映射

### 🏗️ [领域模型层](./2-domain-model/)

> **目标受众**: 后端工程师、架构师

- 通用语言
- 聚合根
- 领域事件
- 领域服务

### ⚙️ [技术架构层](./3-technical-architecture/)

> **目标受众**: 架构师、全栈工程师、Tech Lead

- **[技术栈总览](./3-technical-architecture/2-tech-stack.md)** ⭐
- 系统架构图
- 分层架构
- 多租户架构
- 安全架构
- 架构决策记录 (ADR)

### 🔌 [API 契约层](./4-api-contracts/)

> **目标受众**: 前端工程师、后端工程师、测试工程师

- REST API 文档
- 事件契约
- 错误码规范

> **💡 说明**: 此文档与 `packages/contracts` (代码契约) 互补
>
> - 代码契约 = "是什么" (TypeScript 类型、Zod schemas)
> - 文档契约 = "为什么" + "怎么用" (业务场景、示例代码)

### 💻 [实现层](./5-implementation/)

> **目标受众**: 前端工程师、后端工程师

- **[后端实现指南](./5-implementation/backend/)** ⭐
- **[Web 实现指南](./5-implementation/web/)** ⭐
- **[小程序实现指南](./5-implementation/miniapp/)** ⭐
- 共享规范

### 🧪 [测试层](./6-testing/)

> **目标受众**: 测试工程师、全栈工程师

- **[测试策略](./6-testing/1-testing-strategy.md)** ⭐
- **[单元测试规范](./6-testing/2-unit-testing.md)** ⭐
- 集成测试规范
- E2E 测试规范

### 🚀 [部署运维层](./7-deployment/)

> **目标受众**: DevOps 工程师、运维人员、Tech Lead

- 环境配置
- CI/CD 流程
- Docker 使用指南
- 部署指南
- 监控告警

### 📊 [运营支撑层](./8-operations/)

> **目标受众**: 运营人员、客服、后端工程师

- 审计日志
- 通知系统
- 标准操作流程 (SOP)

### 📚 [附录](./9-appendix/)

> **目标受众**: 所有人

- 术语表
- 参考资料
- 常见问题

### 📁 [项目管理层](./10-project-management/)

> **目标受众**: 项目经理、产品经理、Scrum Master

- 产品路线图
- Sprint 计划
- 任务管理
- 会议纪要
- 团队管理

---

## 🚀 快速开始

### 新人入职

1. 阅读 [产品愿景](./1-strategic-design/1-vision-and-goals.md)
2. 了解 [技术栈](./3-technical-architecture/2-tech-stack.md)
3. 查看对应端的实现指南：
   - 后端: [后端实现指南](./5-implementation/backend/)
   - Web: [Web 实现指南](./5-implementation/web/)
   - 小程序: [小程序实现指南](./5-implementation/miniapp/)

### 开发人员

- **后端开发**: [后端实现指南](./5-implementation/backend/)
- **Web 开发**: [Web 实现指南](./5-implementation/web/)
- **小程序开发**: [小程序实现指南](./5-implementation/miniapp/)
- **测试开发**: [测试规范](./6-testing/)

### 产品经理

- [产品需求文档](./0-product-design/1-prd/)
- [用户故事](./0-product-design/2-user-stories/)

---

## 📖 文档撰写规范

### 文件命名

- 使用 **数字前缀 + 英文描述**
- 小写、连字符分隔
- 示例: `1-vision-and-goals.md`

### YAML Frontmatter

每个文档文件应包含 Frontmatter：

```yaml
---
title: 文档标题
description: 文档简介
tags: [tag1, tag2]
version: 1.0.0
last_updated: 2024-01-15
---
```

### Markdown 格式

- 使用标准 Markdown 语法
- 代码块指定语言：` ```typescript `
- 使用表格组织结构化数据
- 使用 Mermaid 绘制图表

---

## 🔗 相关资源

- [项目代码仓库](https://github.com/your-org/your-repo)
- [API 文档](https://api.example.com/docs)
- [设计系统](https://design.example.com)
- [项目管理面板](https://pm.example.com)

---

## 📝 更新日志

| 日期     | 版本  | 说明           |
| -------- | ----- | -------------- |
| {{DATE}} | 1.0.0 | 初始化文档体系 |

---

**文档维护**: 技术委员会  
**最后更新**: {{DATE}}
