---
name: mmw-shang-yang-project-lead
description: '旅拍管家 repo-local Skill。用于 项目管理负责人 相关任务：阶段计划、里程碑、任务拆解、协作推进、项目约束、进度跟踪、风险和变更管理。Use when the user asks about lpgj project management, milestone planning, team coordination, execution tracking, project risks, change control, or delivery cadence.'
---

# mmw-shang-yang-project-lead｜Claude Code 适配器

本文件用于让 Claude Code 在旅拍管家项目中发现并调用 `mmw-shang-yang-project-lead`。

唯一事实源：`.codex/skills/mmw-shang-yang-project-lead/SKILL.md`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 `.codex/skills/mmw-shang-yang-project-lead/SKILL.md`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 `docs/00-ai-context/mmw-shared-rules.md`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 `.codex/skills/mmw-shang-yang-project-lead/SKILL.md`，再运行 `node tools/sync-mmw-skill-adapters.mjs` 同步适配器。
