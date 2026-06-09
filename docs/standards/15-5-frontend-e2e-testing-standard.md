# 前端 E2E 测试规范

主责 Skill：`$mmw-bao-zheng-qa-lead`

协作 Skill：`$mmw-lu-ban-frontend-lead`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`

## Web E2E

- 使用 Playwright。
- 用例放在根目录 `e2e/*.spec.ts`。
- 用例按业务旅程命名，不按端目录或截图目录命名。
- 优先覆盖登录后关键路径、页面跳转、主要操作、错误恢复和跨页面结果。
- 使用 locator、role、label、文本和 URL 断言；不依赖固定等待。

## 小程序 E2E

- 使用 Jest + miniprogram-automator。
- 用例放在 `apps/user-miniapp/e2e/jest/**/*.test.cjs`。
- 通过微信开发者工具 CLI 启动真实小程序工程。
- 测试 helper 负责等待页面路径、节点和文本；业务断言留在用例中。
- 后端或 mock 服务必须先就绪；未就绪时错误信息要能定位到接口或页面状态。

## 业务旅程组织

- E2E 只覆盖跨组件、跨页面或真实平台能力的关键路径。
- 单组件和单页面行为优先用低层级测试覆盖。
- 每条 E2E 应有清晰前置数据、起点、操作、期望结果和失败归因。
- 涉及截图证据时，按业务 flow 组织，不按端或截图目录堆叠。

## 禁止事项

- 禁止固定 sleep 作为主要等待方式。
- 禁止只断言页面打开成功。
- 禁止依赖测试间执行顺序。
- 禁止把真实不可控第三方服务作为常规 CI 前置。

## 命令

- Web E2E：`pnpm e2e`
- 用户小程序 E2E：`pnpm --filter user-miniapp e2e:jest`
