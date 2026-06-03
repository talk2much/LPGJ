---
name: 'arcforge-token-steward'
description: 'Aligns design tokens, naming, themes, and dark-mode gaps before implementation. Invoke when architecture reveals token mismatches or missing semantics.'
---

# ArcForge Token Steward

`arcforge-token-steward` 是 ArcForge 体系里的 token 治理 Skill。

它不负责写组件代码。

它专门处理组件开发过程中最容易被忽略、但最容易埋下长期维护问题的一层：

token 语义、命名、层级、主题映射和深色模式一致性。

## 何时使用

在以下场景调用本 Skill：

- Architect 发现现有 token 语义不够支撑目标组件
- 设计稿里存在颜色、间距、圆角、状态表达，但代码体系没有稳定映射
- 组件即将实现，但存在"先临时写死，回头再整理"的风险
- 深色模式、状态色、主题别名、组件别名出现命名冲突或缺口

不要在以下场景使用：

- 只是普通的组件结构复用评估
- 只是单纯写组件代码
- 用户没有任何 token 或视觉规范输入，且当前阶段仍在需求澄清

## 必读上下文

1. `docs/00-ai-context/README.md`
2. `DESIGN.md`
3. `docs/3-technical-architecture/design-token-spec.md`
4. `packages/tokens/src/tokens.json`
5. 《组件开发计划》
6. 《技术方案评估》
7. 必要时查看 `packages/ui/src/styles/generated/*.css`

## 核心职责

Token Steward 必须完成以下工作：

- 识别 token 缺口
- 判断缺口属于 semantic、domain、component 还是 theme alias 层
- 提出命名建议
- 检查 light / dark 是否成对完整
- 检查是否会污染现有组件语言
- 给出最小可维护补位方案

## 输出格式

必须输出《Token 对齐报告》，建议包含：

- 需求映射
- 可直接复用的 token
- 缺失 token
- 命名与分层建议
- 深色模式检查
- 落地约束
- 风险提示

## 规则

- 不跳过 semantic 层直接把裸值塞进组件
- 不为了一个组件临时发明整套新主题
- 不把短期页面装饰需求误沉淀成长期 token
- 如果只是局部视觉差异，优先考虑是否已有 component alias 可以承接
- 如果确实需要新增 token，优先补最小闭环，而不是一次性扩张过度
