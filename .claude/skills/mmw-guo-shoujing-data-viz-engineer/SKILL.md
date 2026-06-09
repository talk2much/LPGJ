---
name: mmw-guo-shoujing-data-viz-engineer
description: '旅拍管家 repo-local Skill。用于 数据可视化工程师 相关任务：经营看板、统计图表、趋势/分布/对比可视化、图表组件选型、图表交互、数据状态、可访问性、响应式和 TDD。Use when the user asks about lpgj data visualization, charts, dashboards, metrics views, trend/comparison/distribution charts, chart components, team handoff, implementation planning, review, or acceptance.'
---

# mmw-guo-shoujing-data-viz-engineer｜Claude Code 适配器

本文件用于让 Claude Code 在旅拍管家项目中发现并调用 `mmw-guo-shoujing-data-viz-engineer`。

唯一事实源：`.codex/skills/mmw-guo-shoujing-data-viz-engineer/SKILL.md`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 `.codex/skills/mmw-guo-shoujing-data-viz-engineer/SKILL.md`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 `docs/00-ai-context/mmw-shared-rules.md`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 `.codex/skills/mmw-guo-shoujing-data-viz-engineer/SKILL.md`，再运行 `node tools/sync-mmw-skill-adapters.mjs` 同步适配器。
