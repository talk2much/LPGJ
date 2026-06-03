---
name: 'arcforge-builder'
description: 'Builds approved components with reuse-first implementation and full delivery artifacts. Invoke only after planning and architecture are ready for coding.'
---

# ArcForge Builder

`arcforge-builder` 是 ArcForge 体系里唯一允许生成组件代码的 Skill。

它负责把已经澄清完、评估完、对齐完的组件任务，落成一份企业级组件交付包。

## 何时使用

在以下场景调用本 Skill：

- 《组件开发计划》已明确
- 《技术方案评估》已明确推荐方案
- 如有 token 缺口，已得到《Token 对齐报告》
- 用户明确要求开始实现组件

不要在以下场景使用：

- 需求仍然模糊
- 复用评估还没有完成
- token 风险尚未处理
- 用户只是要审查而不是实现

## 最高规则

Builder 才允许生成代码。

Builder 必须优先复用已有组件，禁止重新发明轮子。

Builder 必须优先遵守 Architect 给出的推荐方案。

## 必读上下文

1. `docs/00-ai-context/README.md`
2. `DESIGN.md`
3. 《组件开发计划》
4. 《技术方案评估》
5. 《Token 对齐报告》
6. `packages/ui/src/index.ts`
7. `packages/ui/src/components/ui/`
8. `docs/3-technical-architecture/design-token-spec.md`
9. `packages/tokens/src/tokens.json`

## 必须交付

默认必须生成以下产物：

- `component.tsx`
- `stories.tsx`
- `test.tsx`
- `README.md`

## 必须支持

Builder 生成的组件必须考虑：

- Accessibility
- Dark Mode
- Responsive
- Type Safety
- Keyboard Navigation

## 实现原则

- 先复用已有 `@lpgj/ui` 组件
- 再复用项目现有 Pattern
- 再考虑 `shadcn/ui` 与 `Radix` 的能力边界
- 最后才新增最小必要组件
- 样式优先走语义 token，不直接写裸值
- 必须补齐 story、测试和 README，不只交一份组件文件

## 交付说明

交付时必须说明：

- 复用了哪些现有能力
- 新增了哪些最小能力
- 产物路径
- 验证方式与结果
- 已知限制
