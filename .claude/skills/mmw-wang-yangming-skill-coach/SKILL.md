---
name: mmw-wang-yangming-skill-coach
description: '旅拍管家 repo-local Skill。用于 能力教练 相关任务：诊断和改进其他 mmw-* Skill 的工作方式、角色毛病、能力提升、Skill 改进、行为纠偏、协作复盘、输出质量复盘和可沉淀规则建议。Use when the user asks why an lpgj mmw Skill keeps making the same mistake, wants to improve a role, review Skill behavior, diagnose handoff/output quality problems, or turn repeated issues into shared rules, standards, or Skill updates.'
---

# mmw-wang-yangming-skill-coach｜Claude Code 适配器

本文件用于让 Claude Code 在旅拍管家项目中发现并调用 `mmw-wang-yangming-skill-coach`。

唯一事实源：`.codex/skills/mmw-wang-yangming-skill-coach/SKILL.md`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 `.codex/skills/mmw-wang-yangming-skill-coach/SKILL.md`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 `docs/00-ai-context/mmw-shared-rules.md`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 `.codex/skills/mmw-wang-yangming-skill-coach/SKILL.md`，再运行 `node tools/sync-mmw-skill-adapters.mjs` 同步适配器。
