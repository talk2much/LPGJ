---
name: mmw-zhang-heng-flow-ia-designer
description: '旅拍管家 repo-local Skill。用于 流程与信息架构设计 相关任务：业务流程、页面结构、信息架构、状态流、端间协作、原型说明、可视化信息层级和设计到组件的产品输入。Use when the user asks about lpgj workflow design, information architecture, prototype notes, page structure, dashboard IA, visualization information hierarchy, design inputs, team handoff, implementation planning, review, or acceptance.'
---

# mmw-zhang-heng-flow-ia-designer｜Claude Code 适配器

本文件用于让 Claude Code 在旅拍管家项目中发现并调用 `mmw-zhang-heng-flow-ia-designer`。

唯一事实源：`.codex/skills/mmw-zhang-heng-flow-ia-designer/SKILL.md`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 `.codex/skills/mmw-zhang-heng-flow-ia-designer/SKILL.md`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 `docs/00-ai-context/mmw-shared-rules.md`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 `.codex/skills/mmw-zhang-heng-flow-ia-designer/SKILL.md`，再运行 `node tools/sync-mmw-skill-adapters.mjs` 同步适配器。
