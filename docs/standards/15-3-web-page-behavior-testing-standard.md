# Web 页面行为测试规范

主责 Skill：`$mmw-zhang-zeduan-web-desktop-engineer`

协作 Skill：`$mmw-bi-sheng-routing-form-engineer`

## 适用范围

- `apps/admin-web`。
- `apps/merchant-desktop`。
- `apps/ui-guidelines`。
- Web/Admin/Electron 页面、页面 hook、feature 行为和表单流程。

## 测试重点

- 路由入口、返回路径和页面栈预期。
- 首屏主任务、标题、关键操作和权限可见性。
- Loading、Empty、Error、Success、Disabled、Readonly、Submitting。
- 数据加载、刷新、筛选、分页、排序和局部更新。
- 表单默认值、校验、提交中、重复提交防护、成功结果和 API 错误映射。

## 写法要求

- 优先用 Vitest + jsdom + Testing Library 覆盖页面行为。
- 页面测试从用户入口进入：路由、点击、输入、提交和可见结果。
- API 使用 contract 对齐的 fixture 或 mock，不在测试里重新定义接口形状。
- 权限可见性必须同时覆盖可见和不可见路径。
- 无法在 jsdom 中稳定覆盖的浏览器行为，升级到 Playwright E2E。

## 文件组织

- 页面测试靠近页面或 feature 代码，例如 `src/**/*.test.tsx` 或 `src/**/__tests__/*.test.tsx`。
- 跨页面 helper 放在 app 内测试工具目录，只封装路由、mock server、fixture 和等待逻辑。
- 表单用例按字段校验、提交态、错误映射和成功结果拆开。

## 验证

- 优先运行目标 app/package 的最小测试命令。
- 涉及跨端共享组件或 design 包时，同时运行 `pnpm test:frontend`。
- 页面关键旅程需要补 E2E 时，按 `15-5-frontend-e2e-testing-standard.md` 执行。
