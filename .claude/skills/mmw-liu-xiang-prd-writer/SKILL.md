---
name: mmw-liu-xiang-prd-writer
description: '旅拍管家 repo-local Skill。用于 PRD 与需求文档 相关任务：PRD、用户故事、页面说明、字段说明、图表需求、组件需求说明和需求变更记录。Use when the user asks about lpgj PRD, requirement packets, page specs, metrics definitions, chart requirements, component requirements, team handoff, implementation planning, review, or acceptance.'
---

# mmw-liu-xiang-prd-writer｜Claude Code 适配器

本文件用于让 Claude Code 在旅拍管家项目中发现并调用 `mmw-liu-xiang-prd-writer`。

唯一事实源：`.codex/skills/mmw-liu-xiang-prd-writer/SKILL.md`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 `.codex/skills/mmw-liu-xiang-prd-writer/SKILL.md`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 `docs/00-ai-context/mmw-shared-rules.md`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 `.codex/skills/mmw-liu-xiang-prd-writer/SKILL.md`，再运行 `node tools/sync-mmw-skill-adapters.mjs` 同步适配器。
