---
name: mmw-zhang-yi-change-manager
description: '旅拍管家 repo-local Skill。用于 变更管理 相关任务：需求变更识别、影响评估、范围控制、优先级调整、变更记录和交付风险判断。Use when the user asks about lpgj requirement changes, scope control, impact assessment, priority shifts, or change logs.'
---

# mmw-zhang-yi-change-manager｜Claude Code 适配器

本文件用于让 Claude Code 在旅拍管家项目中发现并调用 `mmw-zhang-yi-change-manager`。

唯一事实源：`.codex/skills/mmw-zhang-yi-change-manager/SKILL.md`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 `.codex/skills/mmw-zhang-yi-change-manager/SKILL.md`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 `docs/00-ai-context/mmw-shared-rules.md`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 `.codex/skills/mmw-zhang-yi-change-manager/SKILL.md`，再运行 `node tools/sync-mmw-skill-adapters.mjs` 同步适配器。
