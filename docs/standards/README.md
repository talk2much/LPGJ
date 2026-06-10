# mmw 工作规范库

本目录沉淀 `mmw-*` Skill 的工作规范。`docs/skills/` 说明人如何调度 Skill；本目录说明 Skill 产物怎样写才算合格。

## 使用方式

- 每个 Skill 仍先按 `docs/00-ai-context/README.md` 找事实源。
- 涉及具体产物时，再读取本目录对应规范。
- 本目录不替代产品、领域、契约或代码；它只规定产物结构、质量标准和验收方式。

## 规范索引

| 规范                                                                 | 主责 Skill                                                                | 协作 Skill                                                                                                                                                                                                              | 适用产物                                       |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| [PRD 与需求文档规范](./01-product-prd-standard.md)                   | `$mmw-liu-xiang-prd-writer`                                               | `$mmw-guan-zhong-product-lead`、`$mmw-zhang-heng-flow-ia-designer`、`$mmw-guo-shoujing-data-viz-engineer`                                                                                                               | PRD、页面说明、字段说明、组件需求、图表需求    |
| [设计交接规范](./02-design-handoff-standard.md)                      | `$mmw-zhang-heng-flow-ia-designer`                                        | `$mmw-lu-ban-frontend-lead`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-guo-shoujing-data-viz-engineer`                                                                                                                | 页面结构、原型说明、设计到前端交接             |
| [组件开发规范](./03-component-development-standard.md)               | `$mmw-wang-xizhi-ui-system-engineer`                                      | `$mmw-lu-ban-frontend-lead`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`                                                                                                               | 公共组件、组件 API、设计 token                 |
| [React 组件实施规范](./03-1-react-component-development-standard.md) | `$mmw-wang-xizhi-ui-system-engineer`                                      | `$mmw-lu-ban-frontend-lead`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`                                                                     | React 共享组件、组件 API、状态和可访问性       |
| [前端实现总则](./04-frontend-implementation-standard.md)             | `$mmw-lu-ban-frontend-lead`                                               | `$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`                                                                 | 前端任务分流、端边界、通用质量底线             |
| [后端实现规范](./05-backend-implementation-standard.md)              | `$mmw-zhuge-liang-backend-lead`                                           | `$mmw-han-fei-permission-engineer`、`$mmw-li-bing-domain-state-engineer`                                                                                                                                                | 服务分层、业务逻辑、错误处理                   |
| [API 契约规范](./06-api-contract-standard.md)                        | `$mmw-shen-kuo-api-engineer`                                              | `$mmw-ji-yun-contract-tester`、`$mmw-zhuge-liang-backend-lead`                                                                                                                                                          | ts-rest contract、Zod schema、联调口径         |
| [数据库建模规范](./07-database-modeling-standard.md)                 | `$mmw-liu-hui-database-architect`                                         | `$mmw-li-bing-domain-state-engineer`、`$mmw-han-fei-permission-engineer`                                                                                                                                                | Prisma/schema、迁移、索引、数据一致性          |
| [QA 验收规范](./08-qa-acceptance-standard.md)                        | `$mmw-bao-zheng-qa-lead`                                                  | `$mmw-di-renjie-acceptance-planner`、`$mmw-bian-que-regression-diagnostician`、`$mmw-sima-qian-evidence-archivist`                                                                                                      | 测试计划、验收用例、回归、证据                 |
| [发布运维规范](./09-release-ops-standard.md)                         | `$mmw-yu-the-great-ops-lead`                                              | `$mmw-li-shizhen-env-config`、`$mmw-cai-xiang-ci-engineer`、`$mmw-xu-guangqi-observability`、`$mmw-yan-zhenqing-release-archivist`                                                                                      | CI、发布门禁、环境、监控、回滚                 |
| [项目管理规范](./10-project-management-standard.md)                  | `$mmw-shang-yang-project-lead`                                            | `$mmw-fan-li-roadmap-planner`、`$mmw-zhang-yi-change-manager`、`$mmw-su-qin-stakeholder-coordinator`、`$mmw-wei-zheng-risk-auditor`、`$mmw-wang-yangming-skill-coach`                                                   | 计划、里程碑、变更、风险、复盘、Skill 能力改进 |
| [产品文案规范](./11-copywriting-standard.md)                         | `$mmw-li-qingzhao-copywriter`                                             | `$mmw-liu-xiang-prd-writer`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-cai-lun-miniapp-engineer`                                                                                                                      | 页面文案、状态提示、错误提示、通知             |
| [竞品分析文档规范](./12-competitive-analysis-standard.md)            | `$mmw-xu-xiake-business-researcher`                                       | `$mmw-guan-zhong-product-lead`、`$mmw-fan-li-roadmap-planner`                                                                                                                                                           | 竞品分析、行业调研、竞品启发                   |
| [页面开发规范](./13-page-development-standard.md)                    | `$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer` | `$mmw-lu-ban-frontend-lead`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`                                                                         | Web、Electron、原生小程序页面实现              |
| [表单开发规范](./14-form-development-standard.md)                    | `$mmw-bi-sheng-routing-form-engineer`                                     | `$mmw-lu-ban-frontend-lead`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-shen-kuo-api-engineer`                                                                                                                         | 表单 schema、校验、提交态、错误映射            |
| [前端测试规范入口](./15-frontend-testing-standard.md)                | `$mmw-lu-ban-frontend-lead`                                               | `$mmw-wang-xizhi-ui-system-engineer`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`、`$mmw-bao-zheng-qa-lead` | 前端测试入口、分层子规范、TDD 和验证命令       |
| [后端测试规范入口](./16-backend-testing-standard.md)                 | `$mmw-zhuge-liang-backend-lead`                                           | `$mmw-shen-kuo-api-engineer`、`$mmw-liu-hui-database-architect`、`$mmw-han-fei-permission-engineer`、`$mmw-li-bing-domain-state-engineer`、`$mmw-ji-yun-contract-tester`                                                | 后端测试入口、分层子规范、TDD 和验证命令       |
| [国际化实现规范](./17-internationalization-standard.md)              | `$mmw-lu-ban-frontend-lead`                                               | `$mmw-li-qingzhao-copywriter`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-guo-shoujing-data-viz-engineer`、`$mmw-bao-zheng-qa-lead`         | locale、messages、fallback、格式化和验收       |
| [数据可视化图表规范](./18-data-visualization-chart-standard.md)      | `$mmw-guo-shoujing-data-viz-engineer`                                     | `$mmw-wang-xizhi-ui-system-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-bao-zheng-qa-lead`                                                                               | 图表选型、图表组件、双端边界和验证             |

## 外部最佳实践来源

本目录优先采用官方文档和高质量社区 Skill 的原则，而不是重复造轮子：

- React 官方文档：https://react.dev/
- 微信小程序官方文档：https://developers.weixin.qq.com/miniprogram/dev/framework/
- WCAG 2.2：https://www.w3.org/TR/WCAG22/
- ts-rest contract 文档：https://ts-rest.com/contract/overview
- Zod 文档：https://zod.dev/
- Prisma 文档：https://www.prisma.io/docs/
- Playwright 最佳实践：https://playwright.dev/docs/best-practices
- 社区 Skill 可借鉴：`react-best-practices`、`frontend-react-best-practices`、`frontend-accessibility-best-practices`、`frontend-testing-best-practices`、`ui-doctor`、`frontend-design`、`playwright`

## 质量底线

- 没有事实源的产物不合格。
- 没有交接对象的产物不合格。
- 没有验收口径的产物不合格。
- 只写建议、不写可执行结构的产物不合格。
- 与 `packages/contracts/src/*.contract.ts` 冲突的 API 产物不合格。
