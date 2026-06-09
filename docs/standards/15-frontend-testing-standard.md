# 前端测试规范入口

主责 Skill：`$mmw-lu-ban-frontend-lead`

协作 Skill：`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`、`$mmw-bao-zheng-qa-lead`

## 先读什么

- 对应 feature packet、PRD、UI spec 和设计交接。
- `docs/standards/04-frontend-implementation-standard.md`。
- `docs/standards/03-component-development-standard.md`、`13-page-development-standard.md`、`14-form-development-standard.md`。
- 目标 app 或 package 的现有测试、脚本和运行方式。
- 本入口下对应的 15-x 子规范。

## 按任务选择子规范

| 任务                        | 必读子规范                                   | 适用范围                                                                            |
| --------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| 所有前端实现型任务          | `15-1-frontend-testing-general-standard.md`  | TDD、断言质量、mock/helper 原则、禁用旧测试方式                                     |
| Web/Admin/Electron 组件     | `15-2-web-component-testing-standard.md`     | `packages/lp-design`、Web 共享组件、Radix Portal 组件                               |
| Web/Admin/Electron 页面行为 | `15-3-web-page-behavior-testing-standard.md` | `apps/admin-web`、`apps/merchant-desktop`、`apps/ui-guidelines` 页面和 feature 行为 |
| 经营看板和图表行为          | `15-2` / `15-3` / `15-4` / `15-5`            | 图表组件、看板页面、小程序图表和关键经营分析旅程                                    |
| 原生小程序组件              | `15-4-miniapp-component-testing-standard.md` | `packages/lp-mobile-design` 组件实例行为                                            |
| 前端端到端                  | `15-5-frontend-e2e-testing-standard.md`      | Playwright Web E2E、小程序 Jest + miniprogram-automator E2E                         |

## 测试层级矩阵

| 场景               | 技术栈                                                          | 入口                                         |
| ------------------ | --------------------------------------------------------------- | -------------------------------------------- |
| Web/React 组件     | Vitest、jsdom、Testing Library、jest-dom、user-event            | `15-2-web-component-testing-standard.md`     |
| Web 页面行为       | Vitest、jsdom、Testing Library、user-event；必要时补 Playwright | `15-3-web-page-behavior-testing-standard.md` |
| 原生小程序组件行为 | Vitest、jsdom、miniprogram-simulate                             | `15-4-miniapp-component-testing-standard.md` |
| Web 端到端         | Playwright                                                      | `15-5-frontend-e2e-testing-standard.md`      |
| 原生小程序端到端   | Jest、miniprogram-automator                                     | `15-5-frontend-e2e-testing-standard.md`      |

## 命令矩阵

| 范围                                | 命令                                        |
| ----------------------------------- | ------------------------------------------- |
| `lp-design` 组件测试                | `pnpm --filter @lpgj/lp-design test`        |
| `lp-mobile-design` 组件实例行为测试 | `pnpm --filter @lpgj/lp-mobile-design test` |
| 用户小程序 E2E                      | `pnpm --filter user-miniapp e2e:jest`       |
| 前端测试集合                        | `pnpm test:frontend`                        |
| Web E2E                             | `pnpm e2e`                                  |

## 使用规则

- TDD 计划必须写明选用哪个 15-x 子规范、测试层级、测试文件位置、失败/成功路径和验证命令。
- 数据可视化任务必须把指标口径、Loading、Empty、Error、权限不可见、tooltip/图例、筛选联动、响应式退化和可访问名称转成可观察断言。
- 子规范优先于本入口中的概览描述；本入口只负责分流，不替代具体测试写法。
- 同一任务跨组件、页面和 E2E 时，先用低层级测试锁定组件或页面行为，再用 E2E 覆盖关键业务旅程。
