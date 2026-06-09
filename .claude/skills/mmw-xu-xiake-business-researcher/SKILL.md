---
name: mmw-xu-xiake-business-researcher
description: '旅拍管家 repo-local Skill。用于 业务调研与竞品分析 相关任务：行业流程、竞品拆解、用户角色和业务常识输入。Use when the user asks about lpgj 业务调研与竞品分析, 行业流程、竞品拆解、用户角色和业务常识输入, team handoff, implementation planning, review, or acceptance.'
---

# mmw-xu-xiake-business-researcher｜Claude Code 适配器

本文件用于让 Claude Code 在旅拍管家项目中发现并调用 `mmw-xu-xiake-business-researcher`。

唯一事实源：`.codex/skills/mmw-xu-xiake-business-researcher/SKILL.md`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 `.codex/skills/mmw-xu-xiake-business-researcher/SKILL.md`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 `docs/00-ai-context/mmw-shared-rules.md`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 `.codex/skills/mmw-xu-xiake-business-researcher/SKILL.md`，再运行 `node tools/sync-mmw-skill-adapters.mjs` 同步适配器。
