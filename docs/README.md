# 旅拍管家（lpgj）项目文档

本文档体系同时服务人类协作与 AI 实现。人类阅读时可按 DDD 分层理解业务；AI 开工时应优先进入 [AI 开工入口](./00-ai-context/) 和 [功能包](./features/)。

---

## AI 实现入口

- [AI 开工入口](./00-ai-context/)：阅读顺序、事实来源、系统映射、实现规则和任务路径。
- [功能包](./features/)：按垂直业务功能聚合产品、领域、UI、契约、代码和测试入口。
- [商家后台照片与相册管理](./features/merchant-photo-management/)：第一个功能包试点，覆盖商家后台底片、相册与生产管理。

---

## 文档导航

### [产品设计层](./0-product-design/)

> **目标受众**: 产品经理、设计师、业务人员、AI 代理

- **[产品总览](./0-product-design/product-overview.md)**：产品定位、角色、业务闭环、产品形态和阅读路径。
- [产品设计索引](./0-product-design/index.md)
- [产品能力](./0-product-design/capabilities/)
- [用户旅程](./0-product-design/flows/)
- [UI 设计](./0-product-design/user-interfaces/)

### [战略设计层](./1-strategic-design/)

> **目标受众**: 架构师、技术 Leader、产品经理

- 产品愿景与使命
- 商业模式
- 利益相关者
- 上下文映射
- 竞品与成本分析

### [领域模型层](./2-domain-model/)

> **目标受众**: 后端工程师、架构师、AI 代理

- 通用语言
- 领域事件
- 相册管理
- 修图生产
- 用户选片
- 专家工作台
- 销售交易

### [技术架构层](./3-technical-architecture/)

> **目标受众**: 架构师、全栈工程师、Tech Lead

- **[技术栈总览](./3-technical-architecture/2-tech-stack.md)**
- 架构概览
- 持久化、消息、AI 集成
- 数据库设计
- 架构决策记录

### [API 契约层](./4-api-contracts/)

> **目标受众**: 前端工程师、后端工程师、测试工程师、AI 代理

此层与 `packages/contracts` 互补：

- 代码契约 = “是什么”：TypeScript 类型、Zod schemas、ts-rest contracts。
- 文档契约 = “为什么”和“怎么用”：业务场景、调用约定、示例。

涉及 API 时，以 `packages/contracts/src/*.contract.ts` 为最高优先级。

### [实现层](./5-implementation/)

> **目标受众**: 前端工程师、后端工程师

- [后端实现指南](./5-implementation/backend/)
- [Web 实现指南](./5-implementation/web/)
- [小程序实现指南](./5-implementation/miniapp/)
- [开发规范](./5-implementation/development-guidelines.md)

### [测试层](./6-testing/)

> **目标受众**: 测试工程师、全栈工程师、AI 代理

- [测试策略](./6-testing/1-testing-strategy.md)
- [单元测试规范](./6-testing/2-unit-testing.md)

### [部署运维层](./7-deployment/)

> **目标受众**: DevOps 工程师、运维人员、Tech Lead

- CI/CD 流程
- 监控与日志
- 灾备恢复
- 部署指南

### [运营支撑层](./8-operations/)

> **目标受众**: 运营人员、客服、后端工程师

- 审计日志
- 通知系统
- 标准操作流程
- 运营支撑能力

### [附录](./9-appendix/)

> **目标受众**: 所有人

- [指标定义](./9-appendix/metrics.md)
- 对外宣传资料
- 二销知识库

### [项目管理层](./10-project-management/)

> **目标受众**: 项目经理、产品经理、Scrum Master

- 产品路线图
- 阶段里程碑
- 开发计划

---

## 快速开始

### 人类理解路径

1. 阅读 [产品总览](./0-product-design/product-overview.md)。
2. 阅读 [产品愿景与使命](./1-strategic-design/vision/vision-and-mission.md)。
3. 阅读 [统一语言](./2-domain-model/ubiquitous-language.md)。
4. 阅读 [技术栈总览](./3-technical-architecture/2-tech-stack.md)。
5. 根据职责进入产品、领域、架构、实现或测试目录。

### AI 实现路径

1. 阅读根目录 [AGENTS.md](../AGENTS.md)。
2. 阅读 [AI 开工入口](./00-ai-context/)。
3. 阅读相关 [功能包](./features/)。
4. 检查 `packages/contracts` 与目标 `apps/`、`packages/` 代码。
5. 实现后运行最小必要验证，并说明验证结果。

---

## 文档撰写规范

- 文件名使用小写英文与连字符。
- 结构化文档优先使用表格、列表和 Mermaid。
- 涉及 API、领域对象、事件、状态时，应链接到权威 source 文档。
- 不复制长段业务正文到多个位置；功能包只做索引、边界和执行上下文。
- 修改文档入口时，同步检查旧路径和模板残留。

---

## 更新日志

| 日期       | 版本  | 说明                         |
| ---------- | ----- | ---------------------------- |
| 2026-05-30 | 1.1.0 | 增加 AI 执行入口与功能包导航 |
| 2026-02-23 | 1.0.0 | 初始化文档体系               |

---

**文档维护**: 技术委员会  
**最后更新**: 2026-05-30
