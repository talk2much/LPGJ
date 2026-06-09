# 常见场景 Cookbook

本文件提供可直接照做的 Skill 使用配方。

## 写一个新功能需求

适用场景：用户提出新功能，还没有清晰 PRD。

- 该用哪个 Skill：先 `$mmw-guan-zhong-product-lead`，再 `$mmw-zhang-heng-flow-ia-designer` 和 `$mmw-liu-xiang-prd-writer`。
- 输入什么：用户诉求、目标角色、涉及端、相关 feature packet。
- 输出什么：产品边界、流程、页面结构、PRD、验收口径。
- 下一步交给谁：后端 Lead、前端 Lead、QA Lead。
- 如何判断合格：能回答做什么、不做什么、为什么、放在哪端、怎么验收。

示例提问：

```text
请使用 $mmw-guan-zhong-product-lead 判断这个需求是否进入当前版本：
目标：……
涉及角色：……
涉及端：……
已知约束：……
期望输出：产品边界、优先级、后续应调用的 Skill。
```

## 拆一个前端页面

适用场景：PRD 已有，需要进入页面实现。

- 该用哪个 Skill：`$mmw-lu-ban-frontend-lead`。
- 输入什么：PRD、UI spec、API 契约、页面状态。
- 输出什么：目标端、路由、组件拆分、数据状态、验证命令。
- 下一步交给谁：公共组件交给 `$mmw-wang-xizhi-ui-system-engineer`，页面交给端工程师。
- 如何判断合格：页面的 loading、empty、error、disabled、submit 状态都有归属。

## 设计一个 API

适用场景：前后端需要新增或修改接口。

- 该用哪个 Skill：先 `$mmw-zhuge-liang-backend-lead`，再 `$mmw-shen-kuo-api-engineer`。
- 输入什么：PRD、领域对象、前端调用场景、权限要求。
- 输出什么：请求响应 schema、错误码、权限校验、联调口径。
- 下一步交给谁：前端 Lead、契约测试。
- 如何判断合格：以 `packages/contracts/src/*.contract.ts` 为准，前端和测试都能使用。

## 做验收计划

适用场景：功能即将实现或已经实现，需要定义验收。

- 该用哪个 Skill：`$mmw-bao-zheng-qa-lead`。
- 输入什么：PRD、接口契约、页面路径、实现范围、已知风险。
- 输出什么：测试计划、验收场景、风险分级、证据要求。
- 下一步交给谁：`$mmw-di-renjie-acceptance-planner` 或 `$mmw-ji-yun-contract-tester`。
- 如何判断合格：从真实业务入口开始，不只测单个按钮或接口。

## 定位 Bug

适用场景：已有问题现象，但根因不明确。

- 该用哪个 Skill：`$mmw-bian-que-regression-diagnostician`。
- 输入什么：复现步骤、截图、日志、环境、最近变更。
- 输出什么：复现结论、根因推断、影响范围、回归建议。
- 下一步交给谁：对应开发 Team，修复后交给 QA。
- 如何判断合格：先证据后推断，不能只给猜测。

## 准备发布

适用场景：功能准备交付，需要发布门禁和回滚准备。

- 该用哪个 Skill：`$mmw-yu-the-great-ops-lead`。
- 输入什么：发布内容、验证命令、环境差异、风险清单。
- 输出什么：发布检查表、配置清单、监控点、回滚方案。
- 下一步交给谁：CI、监控、发布档案相关 Skill。
- 如何判断合格：上线前能验证，上线后能观察，失败时能回滚。
