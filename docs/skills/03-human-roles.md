# 按人的角色使用 Skill

本文件从人的视角说明：不同团队成员在工作中应该怎样调度 Skill。

## 管理者 / 项目负责人

适用场景：排期、里程碑、变更、风险、复盘、Skill 能力改进。

- 先叫：`$mmw-shang-yang-project-lead`
- 常用协作：`$mmw-fan-li-roadmap-planner`、`$mmw-zhang-yi-change-manager`、`$mmw-wei-zheng-risk-auditor`、`$mmw-wang-yangming-skill-coach`
- 输入：阶段目标、当前进展、阻塞、团队容量、用户要求。
- 输出：任务拆解、优先级、风险清单、行动项、Skill 能力改进建议。
- 下一步：把具体任务交给产品、工程、测试或运维 Team Lead。
- 合格标准：每个任务都有负责人 Skill、输入、输出和验收口径。

## 产品经理

适用场景：需求判断、端边界、流程、PRD、文案、数据可视化业务口径。

- 先叫：`$mmw-guan-zhong-product-lead`
- 常用协作：`$mmw-zhang-heng-flow-ia-designer`、`$mmw-liu-xiang-prd-writer`、`$mmw-li-qingzhao-copywriter`；涉及指标、趋势、报表或经营看板时交给 `$mmw-guo-shoujing-data-viz-engineer`
- 输入：用户诉求、业务背景、产品总览、feature packet。
- 输出：产品结论、页面结构、PRD、文案、指标口径和验收口径。
- 下一步：交给后端、前端、测试 Lead。
- 合格标准：能回答做什么、给谁用、放哪端、为什么。

## 设计师

适用场景：页面结构、原型说明、组件需求、状态文案、可视化信息层级。

- 先叫：`$mmw-zhang-heng-flow-ia-designer`
- 常用协作：`$mmw-liu-xiang-prd-writer`、`$mmw-li-qingzhao-copywriter`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-guo-shoujing-data-viz-engineer`
- 输入：用户路径、页面目标、状态、已有 UI spec。
- 输出：页面结构、交互状态、组件需求、图表信息层级、文案。
- 下一步：交给前端 Lead 或组件 Skill。
- 合格标准：前端能据此拆页面和组件，测试能据此写验收。

## 架构师 / Tech Lead

适用场景：模型、接口、权限、状态机、技术风险。

- 先叫：`$mmw-zhuge-liang-backend-lead`
- 常用协作：`$mmw-liu-hui-database-architect`、`$mmw-shen-kuo-api-engineer`、`$mmw-han-fei-permission-engineer`、`$mmw-li-bing-domain-state-engineer`
- 输入：PRD、业务规则、领域文档、契约现状。
- 输出：后端方案、影响面、接口/模型/权限/状态设计。
- 下一步：交给前端和测试。
- 合格标准：契约、状态和权限可被实现和验收。

## 前端工程师

适用场景：页面、组件、表单、路由、小程序、数据可视化。

- 先叫：`$mmw-lu-ban-frontend-lead`
- 常用协作：`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-bi-sheng-routing-form-engineer`、`$mmw-guo-shoujing-data-viz-engineer`
- 输入：PRD、UI spec、API 契约、页面状态。
- 输出：组件拆分、页面方案、状态管理、表单机制、图表交互和验证命令。
- 下一步：交给测试或后端联调。
- 合格标准：端边界清楚，状态、空态、错误态完整。

## 后端工程师

适用场景：接口、数据、权限、状态流。

- 先叫：`$mmw-zhuge-liang-backend-lead`
- 常用协作：后端四个专业 Skill。
- 输入：PRD、领域规则、前端交互、现有契约。
- 输出：契约、服务边界、校验规则、实现风险。
- 下一步：交给前端联调和测试验收。
- 合格标准：接口和规则可被前端调用，可被测试验证。

## 测试工程师

适用场景：验收计划、缺陷、回归、证据。

- 先叫：`$mmw-bao-zheng-qa-lead`
- 常用协作：`$mmw-di-renjie-acceptance-planner`、`$mmw-ji-yun-contract-tester`、`$mmw-bian-que-regression-diagnostician`、`$mmw-sima-qian-evidence-archivist`
- 输入：PRD、实现范围、接口契约、页面路径、风险点。
- 输出：测试计划、验收用例、Bug 复现、证据报告。
- 下一步：交给开发修复或交给用户复审。
- 合格标准：测试从真实业务入口开始，证据可复审。

## 运维 / 发布负责人

适用场景：环境、构建、发布、监控、回滚。

- 先叫：`$mmw-yu-the-great-ops-lead`
- 常用协作：`$mmw-li-shizhen-env-config`、`$mmw-cai-xiang-ci-engineer`、`$mmw-xu-guangqi-observability`、`$mmw-yan-zhenqing-release-archivist`
- 输入：发布内容、验证命令、环境差异、风险。
- 输出：配置清单、发布门禁、监控方案、发布档案。
- 下一步：交给项目管理做上线复盘。
- 合格标准：能上线，也能回滚和追踪问题。
