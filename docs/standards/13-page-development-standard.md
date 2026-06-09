# 页面开发规范

主责 Skill：`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`

协作 Skill：`$mmw-lu-ban-frontend-lead`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`、`$mmw-li-qingzhao-copywriter`

## 先读什么

- 对应 feature packet。
- 对应 PRD、页面说明、UI spec 和设计交接。
- `packages/contracts/src/*.contract.ts` 中与页面数据相关的 contract。
- 目标 app 当前路由、页面、状态管理和样式代码。
- `docs/standards/03-component-development-standard.md` 和 `docs/standards/14-form-development-standard.md`。
- `docs/standards/15-frontend-testing-standard.md`。
- 页面行为测试读 `docs/standards/15-3-web-page-behavior-testing-standard.md`；关键业务旅程 E2E 读 `docs/standards/15-5-frontend-e2e-testing-standard.md`。

## 开发范式：严格 TDD

页面实现必须先写或更新页面测试，再写实现。

- Web/Admin/Electron 页面优先覆盖路由入口、首屏主任务、数据加载、Loading/Empty/Error/Success/Disabled、筛选分页、权限可见性和用户操作结果。
- 原生小程序页面优先覆盖 `app.json`/页面 JSON 配置、页面 data 初始态、生命周期加载、节点渲染、点击/提交事件、弱网错误和页面栈跳转。
- 页面测试应尽量从用户可观察行为出发，不测试内部实现细节。
- 无法自动化的页面行为必须先给出手动断言、截图断言或微信开发者工具验收步骤。
- 具体技术栈、文件组织和好用例标准先读 `docs/standards/15-frontend-testing-standard.md`，再进入页面行为测试或 E2E 子规范。

## 页面拆解

每个页面交付必须先明确：

1. 端归属：Web/Admin/Electron、用户小程序、商家小程序或员工小程序。
2. 路由入口、页面栈、返回路径和外部入口。
3. 首屏信息层级和主要操作。
4. 数据来源、请求时机、刷新策略和缓存边界。
5. Loading、Empty、Error、Success、Disabled、Readonly 状态。
6. 权限、角色、租户和业务状态的可见性。
7. 页面内局部组件、跨页面业务组件和 design 包组件边界。
8. 涉及数据可视化时的指标口径、维度、时间范围、图表交互和可访问性。
9. 最小验证方式。

## Web/Admin/Electron 页面

- 使用 `packages/lp-design` 的基础组件、业务组件和模板。
- SaaS 工作台页面优先信息密度、扫描效率和重复操作效率。
- 表格、列表、图库和时间线必须处理分页、筛选、排序、空态和错误态。
- 经营看板和图表必须处理指标口径说明、时间范围、图例、tooltip、空态、错误态和响应式退化。
- 页面级数据请求、权限判断和业务状态编排留在页面或页面 hook，不下沉到基础组件。
- Electron 页面要确认窗口尺寸、离线/弱网提示和桌面端操作习惯。

## 原生小程序页面

- 使用原生微信小程序页面结构：`app.json`、页面 `json/js/wxml/wxss` 和小程序 npm 组件。
- 不使用 Taro 作为构建、组件或运行时底座。
- 先确认页面栈、分享入口、授权、订阅消息、安全区和底部操作栏。
- 滚动容器、吸底按钮、触摸目标和键盘遮挡要按移动端处理。
- 网络失败、弱网、重复提交和后台切回必须有明确反馈。
- 小程序页面不直接照搬 Web 组件；只复用 `packages/lp-mobile-design` 的原生小程序组件。
- 小程序图表必须优先保证移动端可读性、触摸目标和降级展示，不照搬桌面端高密度图表。

## 验收清单

- 页面入口和返回路径明确。
- 首屏主任务明确。
- 全状态覆盖清楚。
- 数据来源和错误映射清楚。
- 数据可视化的指标口径、图表状态和响应式退化清楚。
- 组件归属和不上移原因清楚。
- 已先写或补齐页面测试断言。
- 已给出端对应的最小验证命令或微信开发者工具验收方式。
