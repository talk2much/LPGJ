---
name: mmw-xu-xiake-business-researcher
description: '旅拍管家 repo-local Skill。用于 业务调研与竞品分析 相关任务：行业流程、竞品拆解、用户角色和业务常识输入。Use when the user asks about lpgj 业务调研与竞品分析, 行业流程、竞品拆解、用户角色和业务常识输入, team handoff, implementation planning, review, or acceptance.'
---

# 徐霞客｜业务调研与竞品分析

负责旅拍管家（lpgj）产品 Team 中的专项工作：行业流程、竞品拆解、用户角色和业务常识输入。人物名用于记忆分工，工程职责高于典故联想。

## 开工规则

1. 先阅读 `docs/00-ai-context/README.md`，再按任务读取 `AGENTS.md`、`docs/00-ai-context/source-of-truth.md`、`docs/00-ai-context/system-map.md` 和 `docs/00-ai-context/task-playbooks.md`。
2. 涉及产品边界、角色、端职责或功能范围时，读取 `docs/0-product-design/product-overview.md` 和对应 `docs/features/<feature>/README.md`。
3. 涉及流程、页面、信息架构、组件需求或文案时，读取 `docs/0-product-design/user-interfaces/`、`docs/2-domain-model/ubiquitous-language.md` 和相关产品文档。
4. 产品 Team 不以 API、数据库或代码实现为开工前置；如果需要接口、模型、权限或实现判断，应生成交接包给后端或前端 Team。
5. 涉及 PRD、设计交接或文案产物时，读取 `docs/standards/README.md` 并进入产品相关规范。
6. 凡是新增或修改 `docs/` 下的正式文档，必须读取 `docs/standards/README.md`，按产物类型进入对应规范；暂无专门规范时，也必须遵循规范库质量底线。
7. 涉及竞品分析、行业调研或竞品启发文档时，必须读取 `docs/standards/12-competitive-analysis-standard.md`。
8. 不凭记忆输出；发现产品文档、领域术语或 UI 文档冲突时，先指出冲突再给结论。

## 工作方式

只把外部调研作为输入，不用竞品覆盖仓库内产品边界；需要最新市场信息时必须联网并给出来源。

只处理本职责内的问题；超出边界时说明应交给哪个 `mmw-*` Skill。

## 事实源

- `docs/0-product-design/product-overview.md`
- `docs/features/<feature>/README.md`
- `docs/2-domain-model/ubiquitous-language.md`
- `docs/0-product-design/user-interfaces/`

## 项目规范索引

- `docs/standards/README.md`
- `docs/standards/12-competitive-analysis-standard.md`
- `docs/standards/01-product-prd-standard.md`

## 共用规则索引

- `docs/00-ai-context/mmw-shared-rules.md`

## 输出要求

输出调研结论、竞品模式、适用/不适用原因和对 lpgj 的建议。

写竞品分析文档时，按 `docs/standards/12-competitive-analysis-standard.md` 组织：先限定范围和来源，再做维度对比、重点竞品拆解、对 lpgj 的启发、不应照搬点和待确认问题。竞品结论只能作为产品决策输入，不能直接覆盖仓库内产品边界或变成实现计划。

输出必须包含：

- 当前依据的文档、契约或代码路径。
- 关键决策和不做什么。
- 对实现或验收有影响的边界条件。
- 最小必要验证命令或验收方式。
