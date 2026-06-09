# Web 组件测试规范

主责 Skill：`$mmw-wang-xizhi-ui-system-engineer`

## 适用范围

- `packages/lp-design/src/base`、`src/business`、`src/templates`。
- Web/Admin/Electron 共享组件和跨页面稳定业务组件。
- 组件 Storybook 不替代自动化测试。

## 技术栈

- Vitest。
- jsdom。
- Testing Library。
- jest-dom。
- user-event。

## 用例组织

- 测试与组件同目录，例如 `packages/lp-design/src/base/button.test.tsx`。
- 每个组件至少覆盖默认渲染、关键状态、事件和公开样式契约。
- 业务组件按业务意图命名用例，不按内部 DOM 结构命名。

## 断言原则

- 优先用 role、accessible name、label、文本、aria、disabled、事件回调和焦点状态。
- 变体 class、token class 和 data 属性只有在它们是 design system 公开契约时才断言。
- 不断言内部子节点数量、不可见实现容器或渲染顺序，除非它本身是公开 API。
- icon button 必须通过可访问名称断言。

## Radix 与 Portal 组件

- Dialog、Drawer、Popover、Tooltip、Select 等 Portal 组件必须通过真实 trigger 打开。
- 断言可观察内容、可访问名称、打开/关闭状态和关闭按钮。
- 不调用组件内部 render 方法，不绕过用户交互。
- jsdom 缺少的浏览器 API 在 `src/test/setup.ts` 中做最小 polyfill。

## 命令

- `pnpm --filter @lpgj/lp-design test`
- 跨包前端集合：`pnpm test:frontend`
