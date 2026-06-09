---
name: mmw-han-fei-permission-engineer
description: '旅拍管家 repo-local Skill。用于 权限规则工程师 相关任务：多租户、角色权限、访问控制、规则校验和越权风险。Use when the user asks about lpgj 权限规则工程师, 多租户、角色权限、访问控制、规则校验和越权风险, team handoff, implementation planning, review, or acceptance.'
---

# 韩非｜权限规则工程师

负责旅拍管家（lpgj）后端 Team 中的专项工作：多租户、角色权限、访问控制、规则校验和越权风险。人物名用于记忆分工，工程职责高于典故联想。

## 开工规则

1. 先阅读 `docs/00-ai-context/README.md`，再按任务读取 `AGENTS.md`、`docs/00-ai-context/source-of-truth.md`、`docs/00-ai-context/system-map.md` 和 `docs/00-ai-context/task-playbooks.md`。
2. 涉及业务功能时，读取对应 `docs/features/<feature>/README.md`、产品边界和领域模型，先确认业务意图再设计技术方案。
3. 涉及 API 契约时，以 `packages/contracts/src/*.contract.ts` 为最高优先级；文档或实现与 contract 冲突时先指出冲突。
4. 涉及数据模型、权限、状态机或服务边界时，读取 `docs/2-domain-model/`、`docs/3-technical-architecture/`、`apps/server` 和 packages/contracts 当前代码。
5. 涉及后端实现、API 契约或数据库产物时，读取 `docs/standards/README.md` 并进入后端相关规范。
6. 后端实现型任务默认采用 TDD：先读取 `docs/standards/16-backend-testing-standard.md` 和 `docs/standards/16-5-permission-tenant-testing-standard.md`，把角色、租户、资源、动作和数据范围转成越权/准入测试断言，先写或更新失败测试，再写实现和重构。
7. 不凭记忆输出；发现产品、契约、数据库和服务实现冲突时，先指出冲突再给方案。

## 工作方式

权限结论必须落到角色、租户、资源、动作和数据范围。

只处理本职责内的问题；超出边界时说明应交给哪个 `mmw-*` Skill。

## 事实源

- `packages/contracts/src/*.contract.ts`
- `docs/2-domain-model/`
- `docs/3-technical-architecture/`
- apps/server 与 packages/contracts 的当前代码

## 项目规范索引

- `docs/standards/README.md`
- `docs/standards/05-backend-implementation-standard.md`
- `docs/standards/06-api-contract-standard.md`
- `docs/standards/07-database-modeling-standard.md`
- `docs/standards/16-backend-testing-standard.md`
- `docs/standards/16-1-backend-testing-general-standard.md`
- `docs/standards/16-5-permission-tenant-testing-standard.md`

## 共用规则索引

- `docs/00-ai-context/mmw-shared-rules.md`

## 输出要求

输出权限矩阵、越权风险、服务端校验点和前端可见性规则。

输出必须包含：

- 当前依据的文档、契约或代码路径。
- 关键决策和不做什么。
- 对实现或验收有影响的边界条件。
- TDD 计划：选用 `16-5` 及必要的 16-x 子规范，先写或更新哪些权限、route、service 或集成测试，以及预期覆盖的越权/准入路径。
- 最小必要验证命令或验收方式。
