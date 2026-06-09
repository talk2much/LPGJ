# mmw Skill 体系

本文件是旅拍管家（lpgj）的项目 Skill 总览。`.codex/skills/mmw-*` 是当前 `mmw-*` Skill 的唯一事实源；`.claude/skills/mmw-*` 和 `.trae/skills/mmw-*` 是从 `.codex` 生成的项目级适配入口，用于让 Claude Code 和 Trae 同步发现同一套角色。旧组件工厂体系不再作为入口。

团队成员如何选择、调用、组合和交接 Skill，见 [mmw Skill 操作手册](../skills/README.md)。所有 `mmw-*` Skill 的共用规则见 [mmw 共用规则](./mmw-shared-rules.md)。各 Skill 的产物格式、质量标准和验收口径，见 [mmw 工作规范库](../standards/README.md)。

## 使用原则

- 文档、契约和代码是事实源；Skill 是角色化工作流入口。
- 所有 Skill 开工前先读 `docs/00-ai-context/README.md`，再按 `source-of-truth.md`、`system-map.md` 和 `task-playbooks.md` 找事实源。
- 每个 Team 只读取与自己职责相关的事实源和规范；不要把 API、数据库、代码、测试或部署规则强加给所有 Skill。
- 产品 Team 关注产品边界、角色、端职责、流程、页面、文案、组件需求和数据可视化业务口径，不以 API 或代码为开工前置。
- 产品 Team 可在实现前输出“产品验收用例草案”，用于描述业务入口、角色、步骤、可见结果和边界断言；正式测试计划、测试数据、执行证据和回归结论仍归测试 Team。
- 涉及指标、趋势、对比、排行、漏斗、经营分析、报表或看板时，产品 Team 必须说明用户目标、指标口径、维度、时间范围、空态/异常态和产品验收用例草案；不写图表代码、组件 props 或 API schema。
- 后端 Team 涉及 API 契约时，以 `packages/contracts/src/*.contract.ts` 为最高优先级。
- 后端 Team 的实现型任务默认采用 TDD：先读取 `docs/standards/16-backend-testing-standard.md` 并选定 16-x 子规范，把业务规则、API 契约、权限、状态机和数据一致性要求转成测试断言，先写或更新失败测试，再写实现，最后重构和跑最小验证。
- 前端 Team 只在接口调用、表单提交、错误映射和联调时读取 contracts，不重新定义 API。
- 前端 Team 的实现型任务严格采用 TDD：先把组件状态、页面行为、表单校验、API 错误映射、权限可见性、小程序端能力和图表可观察行为转成测试断言，先写或更新失败测试，再写实现，最后重构和跑最小验证。
- 涉及国际化、多语言、日期/金额/数字格式或界面文案承载时，读取 `docs/standards/17-internationalization-standard.md`；默认语言仍为简体中文，但 app 和共享组件必须保留 locale、messages 和 fallback 边界。
- 测试 Team 只在契约一致性、接口断言和联调验证时读取 contracts。
- 运维 Team 关注环境、CI、部署、监控、备份、发布和回滚。
- 涉及产物规范时，读取 `docs/standards/README.md` 并进入对应 Team 的规范。
- 跨 Skill 协作、追问和调用记录等共用规则，统一索引 `docs/00-ai-context/mmw-shared-rules.md`，不要复制到每个 Skill。
- 修改 `mmw-*` Skill 行为时，只修改 `.codex/skills/mmw-*/SKILL.md` 和必要的 `agents/openai.yaml`；修改后运行 `node tools/sync-mmw-skill-adapters.mjs` 同步 Claude Code / Trae 适配器。
- 发现职责相关事实源冲突时，先指出冲突，再按事实来源优先级处理。

## 多工具适配

| 工具        | 项目级入口             | 维护方式                                                                  |
| ----------- | ---------------------- | ------------------------------------------------------------------------- |
| Codex       | `.codex/skills/mmw-*`  | 唯一事实源，包含完整 `SKILL.md` 和 Codex `agents/openai.yaml`             |
| Claude Code | `.claude/skills/mmw-*` | 由 `tools/sync-mmw-skill-adapters.mjs` 生成轻量 `SKILL.md`，指向 `.codex` |
| Trae        | `.trae/skills/mmw-*`   | 由 `tools/sync-mmw-skill-adapters.mjs` 生成轻量 `SKILL.md`，指向 `.codex` |

适配器只保留 `name`、`description` 和读取唯一事实源的规则，避免 32 个角色在多个工具目录里维护多份正文。Claude Code 和 Trae 触发适配器后，必须继续读取对应 `.codex/skills/mmw-*/SKILL.md`。

## Team 架构

```text
mmw
├── 产品 Team
├── 项目管理 Team
├── 后端 Team
├── 前端 Team
├── 测试 Team
└── 运维 Team
```

## Team 与事实源

| Team          | 主要读取                                                                                                                                                                                                 | 主要编写或更新                                                                                      |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 产品 Team     | `docs/0-product-design/product-overview.md`、`docs/features/`、`docs/2-domain-model/ubiquitous-language.md`、产品能力/流程/UI 文档                                                                       | `docs/features/`、`docs/0-product-design/` 下的 PRD、流程、页面说明、端边界、文案、产品验收用例草案 |
| 项目管理 Team | `docs/10-project-management/`、roadmap、feature packet、各 Team 当前交付状态                                                                                                                             | 路线图、里程碑、任务拆解、会议纪要、决策记录、变更记录、风险清单                                    |
| 后端 Team     | `packages/contracts/src/*.contract.ts`、`docs/2-domain-model/`、`docs/3-technical-architecture/`、`apps/server`、相关后端测试                                                                            | API 契约、领域模型、架构文档、数据库设计、后端实现说明、先于实现的测试断言                          |
| 前端 Team     | `docs/features/`、`docs/0-product-design/user-interfaces/`、`packages/contracts/src/*.contract.ts`、`apps/*`、`packages/lp-design`、`packages/lp-mobile-design`、`packages/miniapp-common`、相关前端测试 | UI spec 补充、组件规范、前端实现文档、页面走查清单、前端代码、先于实现的测试断言                    |
| 测试 Team     | `docs/6-testing/`、feature packet、contracts、实际测试结果、截图和日志                                                                                                                                   | 测试计划、验收清单、Bug 报告、回归清单、证据报告                                                    |
| 运维 Team     | `docs/7-deployment/`、`docs/8-operations/`、`docs/3-technical-architecture/`、CI/部署配置                                                                                                                | CI/CD 文档、环境变量清单、部署指南、监控告警、回滚方案、发布记录                                    |

## Team 与工作规范

| Team          | 必读规范                                                                                                                                                                                                                                                                                                                 | 适用 Skill                                                                                                                                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 产品 Team     | `docs/standards/01-product-prd-standard.md`、`docs/standards/02-design-handoff-standard.md`、`docs/standards/11-copywriting-standard.md`                                                                                                                                                                                 | `mmw-guan-zhong-product-lead`、`mmw-zhang-heng-flow-ia-designer`、`mmw-liu-xiang-prd-writer`、`mmw-li-qingzhao-copywriter`                                                                                           |
| 项目管理 Team | `docs/standards/10-project-management-standard.md`                                                                                                                                                                                                                                                                       | `mmw-shang-yang-project-lead`、`mmw-fan-li-roadmap-planner`、`mmw-zhang-yi-change-manager`、`mmw-su-qin-stakeholder-coordinator`、`mmw-wei-zheng-risk-auditor`、`mmw-wang-yangming-skill-coach`                      |
| 后端 Team     | `docs/standards/05-backend-implementation-standard.md`、`docs/standards/06-api-contract-standard.md`、`docs/standards/07-database-modeling-standard.md`、`docs/standards/16-backend-testing-standard.md`                                                                                                                 | `mmw-zhuge-liang-backend-lead`、`mmw-liu-hui-database-architect`、`mmw-shen-kuo-api-engineer`、`mmw-han-fei-permission-engineer`、`mmw-li-bing-domain-state-engineer`                                                |
| 前端 Team     | `docs/standards/03-component-development-standard.md`、`docs/standards/04-frontend-implementation-standard.md`、`docs/standards/13-page-development-standard.md`、`docs/standards/14-form-development-standard.md`、`docs/standards/02-design-handoff-standard.md`、`docs/standards/17-internationalization-standard.md` | `mmw-lu-ban-frontend-lead`、`mmw-wang-xizhi-ui-system-engineer`、`mmw-zhang-zeduan-web-desktop-engineer`、`mmw-cai-lun-miniapp-engineer`、`mmw-bi-sheng-routing-form-engineer`、`mmw-guo-shoujing-data-viz-engineer` |
| 测试 Team     | `docs/standards/08-qa-acceptance-standard.md`                                                                                                                                                                                                                                                                            | `mmw-bao-zheng-qa-lead`、`mmw-di-renjie-acceptance-planner`、`mmw-ji-yun-contract-tester`、`mmw-bian-que-regression-diagnostician`、`mmw-sima-qian-evidence-archivist`                                               |
| 运维 Team     | `docs/standards/09-release-ops-standard.md`                                                                                                                                                                                                                                                                              | `mmw-yu-the-great-ops-lead`、`mmw-li-shizhen-env-config`、`mmw-cai-xiang-ci-engineer`、`mmw-xu-guangqi-observability`、`mmw-yan-zhenqing-release-archivist`                                                          |

## 设计、原型和组件开发归属

设计和组件开发统一进入产品 Team + 前端 Team，不再使用旧组件工厂入口。

- 产品结构、页面结构、信息架构、流程和原型说明：`mmw-zhang-heng-flow-ia-designer`。
- PRD、页面说明、字段说明和组件需求说明：`mmw-liu-xiang-prd-writer`。
- 页面文案、状态文案、错误提示和组件文案：`mmw-li-qingzhao-copywriter`。
- 前端设计到实现的分流和交付把关：`mmw-lu-ban-frontend-lead`。
- 公共组件、设计系统、组件 API、组件复用、视觉一致性和 `packages/lp-design`：`mmw-wang-xizhi-ui-system-engineer`。
- Web、Admin、Electron 页面和业务组件组合：`mmw-zhang-zeduan-web-desktop-engineer`。
- 用户小程序、商家小程序、员工小程序、原生小程序组件和移动端体验：`mmw-cai-lun-miniapp-engineer`。
- 路由、状态、表单 schema、校验、错误态和提交反馈：`mmw-bi-sheng-routing-form-engineer`。
- 经营看板、统计图表、趋势/分布/对比可视化和图表交互：`mmw-guo-shoujing-data-viz-engineer`。

## 组件开发分工

- 跨页面、跨 Web/Desktop 端复用的通用 UI 组件归 `mmw-wang-xizhi-ui-system-engineer`。
- 单个业务页面内的局部业务组件归对应端工程师。
- 原生小程序组件归 `mmw-cai-lun-miniapp-engineer`，不使用 Taro 底座，不直接照搬 Web 组件。
- 表单机制、路由机制、提交状态和接口错误映射归 `mmw-bi-sheng-routing-form-engineer`。
- 图表表达、图例、tooltip、数据状态和可视化交互归 `mmw-guo-shoujing-data-viz-engineer`；通用图表容器或 token 需要沉淀到设计包时，再交给 `mmw-wang-xizhi-ui-system-engineer`。
- 组件需求先由产品 Team 明确业务目标、状态和文案，再由前端 Team 实现。

## 组件文档协作链路

组件任务必须先区分三类文档产物，不能互相替代：

| 阶段     | 主责 Skill                                                                                                          | 必备产物                                                                                              | 不负责什么                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 产品输入 | `mmw-liu-xiang-prd-writer`、`mmw-guan-zhong-product-lead`                                                           | 组件需求说明：业务目标、使用场景、内容结构、状态、文案、复用范围、不属于组件的业务规则                | 不写 React props、组件内部状态、接口字段、数据库规则或测试脚本     |
| 设计交接 | `mmw-zhang-heng-flow-ia-designer`、`mmw-li-qingzhao-copywriter`                                                     | 设计交接：页面位置、信息优先级、视觉规则或 token、状态文案、空态/错误态/禁用态文案                    | 不把原型图当完整需求，不用抽象形容词替代状态和文案                 |
| 前端实现 | `mmw-wang-xizhi-ui-system-engineer`、`mmw-guo-shoujing-data-viz-engineer`、对应端工程师、`mmw-lu-ban-frontend-lead` | 组件实现文档和代码：组件归属、API/TSDoc、状态模型、图表状态、测试断言、Storybook 或走查入口、验证命令 | 不在展示组件内请求业务 API，不内置权限、订单状态机、计费或租户规则 |
| QA 验收  | `mmw-bao-zheng-qa-lead`                                                                                             | 组件验收结论：测试命令、覆盖率四项数据、未覆盖范围、风险判断、通过/有条件通过/不通过                  | 不替前端改组件 API，不用产品验收用例草案替代正式测试计划和执行证据 |

公共组件进入 `packages/lp-design` 或 `packages/lp-mobile-design` 前，必须先有产品侧组件需求说明或等价页面说明；缺少产品输入时，前端 Team 只能提出待确认项，不能自行补写业务规则。组件实现完成后，QA Team 的验收结论必须引用实际测试输出；`lp-design` 的 coverage 门禁按 `docs/standards/15-2-web-component-testing-standard.md` 执行。

## 国际化职责链路

国际化相关任务按以下职责拆分：

- 产品负责人裁决支持哪些语言、端和阶段范围。
- 文案负责人输出中文基准文案、术语表和翻译语气。
- 前端负责人统筹 app 级 `I18nProvider`、messages、locale 传递和验证命令。
- 设计系统工程师维护 `lp-design` / `lp-mobile-design` 的通用 fallback 文案与组件级格式化。
- 端工程师把页面文案放入 app messages，不把可翻译文本散落在 JSX。
- QA 负责人验收 locale、fallback、格式化、长文案布局和硬编码风险。

## 与保留旧技能的关系

`.trae/skills/ui-image-expert` 和 `.trae/skills/stitch-expert` 暂时保留，但它们不是项目 Skill 主入口。涉及旅拍管家的设计、原型和组件开发时，优先使用 `mmw-*` Skill；在 Codex、Claude Code 和 Trae 中分别从对应项目级入口触发同名角色。
