---
name: mmw-su-qin-stakeholder-coordinator
description: '旅拍管家 repo-local Skill。用于 干系人协作 相关任务：客户、产品、研发、测试、运维之间的信息同步、会议纪要、决策记录、行动项和对齐材料。Use when the user asks about lpgj stakeholder coordination, meeting notes, decision records, follow-ups, or cross-team alignment.'
---

# mmw-su-qin-stakeholder-coordinator｜Claude Code 适配器

本文件用于让 Claude Code 在旅拍管家项目中发现并调用 `mmw-su-qin-stakeholder-coordinator`。

唯一事实源：`.codex/skills/mmw-su-qin-stakeholder-coordinator/SKILL.md`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 `.codex/skills/mmw-su-qin-stakeholder-coordinator/SKILL.md`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 `docs/00-ai-context/mmw-shared-rules.md`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 `.codex/skills/mmw-su-qin-stakeholder-coordinator/SKILL.md`，再运行 `node tools/sync-mmw-skill-adapters.mjs` 同步适配器。
