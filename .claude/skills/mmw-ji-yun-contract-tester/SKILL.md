---
name: mmw-ji-yun-contract-tester
description: '旅拍管家 repo-local Skill。用于 契约一致性测试 相关任务：API contract、类型定义、文档事实源和实现一致性验证。Use when the user asks about lpgj 契约一致性测试, API contract、类型定义、文档事实源和实现一致性验证, team handoff, implementation planning, review, or acceptance.'
---

# mmw-ji-yun-contract-tester｜Claude Code 适配器

本文件用于让 Claude Code 在旅拍管家项目中发现并调用 `mmw-ji-yun-contract-tester`。

唯一事实源：`.codex/skills/mmw-ji-yun-contract-tester/SKILL.md`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 `.codex/skills/mmw-ji-yun-contract-tester/SKILL.md`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 `docs/00-ai-context/mmw-shared-rules.md`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 `.codex/skills/mmw-ji-yun-contract-tester/SKILL.md`，再运行 `node tools/sync-mmw-skill-adapters.mjs` 同步适配器。
