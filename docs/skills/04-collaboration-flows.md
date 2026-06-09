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
