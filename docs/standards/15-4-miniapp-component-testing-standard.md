# 小程序组件测试规范

主责 Skill：`$mmw-cai-lun-miniapp-engineer`

协作 Skill：`$mmw-wang-xizhi-ui-system-engineer`

## 适用范围

- `packages/lp-mobile-design/miniprogram/base`。
- `packages/lp-mobile-design/miniprogram/business`。
- `packages/lp-mobile-design/miniprogram/templates`。

## 技术栈

- Vitest。
- jsdom。
- miniprogram-simulate。

## 测试主路径

- 小程序组件测试必须渲染组件实例，覆盖 properties、data、事件、slot 和状态切换后的可观察结果。
- 不把读取 `index.js`、`index.json`、`index.wxml`、`index.wxss` 当作组件测试主路径。
- 包完整性校验可以放在 build 脚本中，但不能替代组件实例行为测试。

## 用例组织

- 组件包测试放在 `packages/lp-mobile-design/miniprogram/**/*.test.ts`。
- 基础组件覆盖默认属性、禁用/加载/只读、事件触发和阻断。
- 业务组件覆盖业务语义属性、状态 tone、文案和对外事件。
- 模板组件覆盖 loading、error、empty、body、header、footer 等状态切换。

## 断言原则

- 优先断言组件实例 data、对外事件 detail、渲染树中的可见文本和公开 class。
- 事件测试通过实例行为触发用户动作，不直接调用业务 app 页面逻辑。
- 使用 `simulate.sleep(0)` 等待组件异步事件派发。
- 如果官方编译器在单测环境中产生全局污染，组件单测固定使用 miniprogram-simulate 的 JS 模拟编译器。

## 命令

- `pnpm --filter @lpgj/lp-mobile-design test`
- 跨前端集合：`pnpm test:frontend`
