# 跨 Skill 协作链路

本文件说明常见任务如何跨 Skill 串联。每条链路都要求前一个 Skill 自主生成交接包，作为后一个 Skill 的输入；用户不需要复制粘贴模板来搬运上下文。

## 新需求到 PRD

适用场景：用户提出一个新能力，但边界还不清楚。

1. `$mmw-guan-zhong-product-lead` 判断是否应该做、给谁用、放在哪端。
2. `$mmw-xu-xiake-business-researcher` 在需要时补充行业或竞品输入。
3. `$mmw-zhang-heng-flow-ia-designer` 拆业务流程、页面结构和状态。
4. `$mmw-liu-xiang-prd-writer` 写 PRD、页面说明和字段说明。
5. `$mmw-li-qingzhao-copywriter` 补页面、按钮和状态文案。

合格输出：PRD 能交给后端、前端和测试，不需要再猜产品意图。

## 设计到组件

适用场景：已有页面结构或原型，需要落成组件。

1. `$mmw-zhang-heng-flow-ia-designer` 明确页面结构、交互状态和信息层级。
2. `$mmw-liu-xiang-prd-writer` 输出组件需求说明。
3. `$mmw-li-qingzhao-copywriter` 补齐组件文案。
4. `$mmw-lu-ban-frontend-lead` 判断归属：公共组件、页面组件、小程序组件或表单机制。
5. `$mmw-wang-xizhi-ui-system-engineer` 处理公共组件和设计系统。
6. 对应端工程师实现页面或端组件。

合格输出：组件职责、props/API、状态、文案、复用边界和验收样例清楚。

## 数据可视化需求到实现

适用场景：需要设计经营看板、统计报表、指标卡、趋势/分布/对比图、排行或漏斗。

1. `$mmw-guan-zhong-product-lead` 判断业务价值、目标角色、端归属和阶段范围。
2. `$mmw-zhang-heng-flow-ia-designer` 拆页面位置、信息层级、筛选入口、空态/异常态和上下游路径。
3. `$mmw-liu-xiang-prd-writer` 写清用户目标、指标口径、维度、时间范围和产品验收用例草案。
4. `$mmw-lu-ban-frontend-lead` 判断目标端、数据来源、测试层级和前端实现顺序。
5. `$mmw-guo-shoujing-data-viz-engineer` 输出图表类型建议、组件边界、数据状态、图表交互、可访问性和可视化测试断言。
6. 需要沉淀通用图表容器、图例、tooltip 或 token 时，交给 `$mmw-wang-xizhi-ui-system-engineer`；页面编排交给对应端工程师。

合格输出：指标口径可追溯，图表表达服务用户任务，Loading/Empty/Error/权限/响应式状态和测试入口清楚。

## 国际化接入

适用场景：需要支持多语言、locale-aware 格式化或治理页面文案硬编码。

1. `$mmw-guan-zhong-product-lead` 裁决支持语言、端范围和阶段边界。
2. `$mmw-li-qingzhao-copywriter` 输出中文基准文案、术语表和翻译语气。
3. `$mmw-lu-ban-frontend-lead` 设计 app 级 locale、messages、fallback 和验证命令。
4. `$mmw-wang-xizhi-ui-system-engineer` 处理共享组件默认文案和组件级格式化。
5. 对应端工程师接入 app messages，不把可翻译文案散落在 JSX。
6. `$mmw-bao-zheng-qa-lead` 验收 locale 切换、fallback、日期/金额/数字格式和长文案布局。

合格输出：默认简体中文不受影响，目标 locale 可切换，缺失 key 有 fallback，新增文案有明确归属和测试入口。

## API 到前端联调

适用场景：一个功能需要接口和前端页面协作。

1. `$mmw-zhuge-liang-backend-lead` 统筹后端影响面。
2. `$mmw-shen-kuo-api-engineer` 设计或核对 API 契约。
3. `$mmw-han-fei-permission-engineer` 明确权限和可见性。
4. `$mmw-lu-ban-frontend-lead` 拆前端页面、状态和调用方式。
5. `$mmw-ji-yun-contract-tester` 做契约一致性验证。

合格输出：前端知道如何调用，后端知道如何校验，测试知道如何断言。

## 缺陷到回归

适用场景：发现 Bug，需要复现、归因、修复后验收。

1. `$mmw-bian-que-regression-diagnostician` 复现问题并推断根因。
2. 根据根因交给后端、前端或运维 Lead。
3. 修复完成后，`$mmw-di-renjie-acceptance-planner` 定义回归场景。
4. `$mmw-sima-qian-evidence-archivist` 整理截图、日志和报告。
5. `$mmw-bao-zheng-qa-lead` 给质量结论。

合格输出：有复现步骤、修复验证、回归范围和残余风险。

## 发布到复盘

适用场景：准备发布或发布后复盘。

1. `$mmw-yu-the-great-ops-lead` 统筹发布门禁和回滚方案。
2. `$mmw-cai-xiang-ci-engineer` 定义构建、检查和失败诊断。
3. `$mmw-xu-guangqi-observability` 定义日志、指标和告警。
4. `$mmw-yan-zhenqing-release-archivist` 记录发布档案。
5. `$mmw-wei-zheng-risk-auditor` 做复盘和风险审计。

合格输出：发布前有门禁，发布后有证据，失败时有回滚路径。

## Skill 输出到能力改进

适用场景：某个 `mmw-*` Skill 反复凭记忆、不会追问、职责越界、交接不可执行、验证缺失或输出格式不合格。

1. `$mmw-wang-yangming-skill-coach` 读取被评估 Skill、本次对话、产物证据和质量规则。
2. 按事实源不足、追问不足、职责越界、交接不可执行、验证缺失、输出格式不合格或规则漂移归因。
3. 如果只是本次输出问题，给立即纠偏建议。
4. 如果是 Skill 文案问题，建议更新对应 `SKILL.md` 或 `agents/openai.yaml`。
5. 如果是共用交互规则问题，建议更新 `docs/00-ai-context/mmw-shared-rules.md`。
6. 如果已经影响交付、上线或客户承诺，交给 `$mmw-wei-zheng-risk-auditor` 做风险审计。

合格输出：问题有证据，改进有落点，不替目标 Skill 做专业结论。
