# 前端实现总则

主责 Skill：`$mmw-lu-ban-frontend-lead`

协作 Skill：`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`

## 先读什么

- 对应 feature packet。
- 对应 UI spec。
- API contract。
- `docs/5-implementation/development-guidelines.md`
- `docs/5-implementation/web/README.md`
- `docs/5-implementation/miniapp/README.md`
- `docs/standards/15-frontend-testing-standard.md`
- 当前目标 app 的代码。

## 开发范式：严格 TDD

前端 Team 的实现型任务必须采用 TDD。无论是 Web/Admin/Electron 页面、原生小程序页面、公共组件、表单机制、状态管理还是数据可视化，都先把用户可观察行为转成测试断言，再写实现。

1. Red：先写或更新会失败的测试，覆盖组件状态、页面加载、空态/错误态、表单校验、提交中、API 错误映射、权限可见性、路由跳转和小程序端能力。
2. Green：只写让测试通过的最小实现，不顺手扩展未被断言覆盖的行为。
3. Refactor：在测试保持通过的前提下整理组件边界、复用层级、样式和状态管理。
4. Verify：按 `docs/standards/15-frontend-testing-standard.md` 选择测试层级和 15-x 子规范，运行最小必要验证命令，并在输出中说明测试文件、断言范围和验证结果。

无法先写自动化测试时，必须先给出可复核的手动断言、截图断言、DOM/小程序节点断言或契约校验，并说明后续补齐自动化测试的入口。不能因为测试工具不完善就直接跳过 Red 阶段。

## 分流入口

每个前端任务先按产物进入独立规范：

| 产物                         | 必读规范                                              | 主责 Skill                                                                |
| ---------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------- |
| 公共组件、组件 API、设计系统 | `docs/standards/03-component-development-standard.md` | `$mmw-wang-xizhi-ui-system-engineer`                                      |
| 页面结构、页面状态、端适配   | `docs/standards/13-page-development-standard.md`      | `$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer` |
| 表单 schema、校验、提交反馈  | `docs/standards/14-form-development-standard.md`      | `$mmw-bi-sheng-routing-form-engineer`                                     |
| 经营看板、统计图表、可视化   | `docs/standards/13-page-development-standard.md`      | `$mmw-guo-shoujing-data-viz-engineer`                                     |
| 国际化、messages、格式化     | `docs/standards/17-internationalization-standard.md`  | `$mmw-lu-ban-frontend-lead`、对应端工程师、组件 Skill                     |

实现型任务还必须先按 `docs/standards/15-frontend-testing-standard.md` 选定测试层级：Web 组件、Web 页面行为、小程序组件实例行为或 E2E。

## 通用拆解

每个前端任务先拆成：

1. 产品端：用户小程序、商家小程序、商家后台、平台 Admin、Electron。
2. 路由和页面。
3. 数据来源和 API。
4. 组件拆分。
5. 状态处理。
6. 表单和校验。
7. 权限和可见性。
8. 国际化：locale、messages、fallback、日期/金额/数字格式化。
9. 数据可视化：指标口径、维度、时间范围、图表状态、图例、tooltip、响应式和可访问性。
10. 验证命令。

## 端技术边界

- Web/Admin/Electron 使用 React、Tailwind CSS v4、`packages/lp-design` 和当前 app 路由体系。
- 用户小程序、商家小程序、员工小程序使用原生微信小程序工程；不使用 Taro 作为构建或运行底座。
- `packages/lp-mobile-design` 是原生微信小程序 npm 组件包，组件以 `miniprogram/base`、`miniprogram/business`、`miniprogram/templates` 分层。
- `packages/tokens` 是唯一 token 源；Web 和小程序 design 包只消费 token，不各自维护第二套 token。

## 质量底线

- 不把后端权限校验替换成前端隐藏按钮。
- 不在公共展示组件内请求业务 API。
- 不把页面局部组件提前放进 design 包；只有跨页面复用稳定后才上移。
- 错误态、空态、加载态、禁用态和提交态必须有明确处理。
- 图表和经营看板必须处理 Loading、Empty、Error、权限不可见、数据不足、时间范围和响应式退化。
- Web/Admin/Electron 页面新增可见文案时，必须进入 app messages 或组件语义 props，不在 JSX 中散落可翻译硬编码。
- 接口字段、表单提交和错误映射必须对齐 `packages/contracts/src/*.contract.ts`。
- 实现代码必须有先于实现或同步补齐的测试断言；无测试时必须记录原因和补测入口。

## 验收清单

- 已按组件、页面、表单进入对应独立规范。
- 已给出 TDD 计划，并说明 Red/Green/Refactor/Verify 的测试和命令。
- 端归属、组件归属和数据来源清楚。
- API 调用、权限可见性和错误映射清楚。
- Web 与原生小程序边界清楚。
- 已给出最小验证命令。

## 可借鉴来源

- React 官方文档：https://react.dev/
- 微信小程序官方文档：https://developers.weixin.qq.com/miniprogram/dev/framework/
- `frontend-react-best-practices`
- `frontend-accessibility-best-practices`
