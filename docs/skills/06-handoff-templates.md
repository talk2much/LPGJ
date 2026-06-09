# 自主交接协议

本文件不再要求用户复制粘贴模板给下一个 Skill。自主交接的权威规则见 [mmw 共用规则](../00-ai-context/mmw-shared-rules.md)。

本文件只保留常见场景和示例，作为 Skill 生成交接包时的参考，也作为人审查交接质量的口径。

## 基本原则

- 用户不需要手动搬运上下文。
- Skill 不能要求用户复制本文件里的示例才能继续。
- 具体交接包字段、状态和调用记录格式，以 [mmw 共用规则](../00-ai-context/mmw-shared-rules.md) 为准。

## 自主交接流程

1. 判断当前任务主责。
2. 读取项目事实源和对应规范。
3. 识别下一步需要哪个 Team 或专业 Skill。
4. 生成交接包。
5. 标注已确认事实、关键假设、待确认项和最小验收口径。
6. 如果用户要求继续推进，直接进入下一个 Skill 的工作方式，不要求用户复制模板。

## 常见自主交接

| 用户意图           | 当前 Skill 应该怎么做                                                                              | 常见下游                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| “帮我做一个组件”   | 先判断是公共组件、页面组件、小程序组件还是表单机制；读取组件规范、前端规范、设计交接规范和现有代码 | `$mmw-lu-ban-frontend-lead`、`$mmw-wang-xizhi-ui-system-engineer`、端工程师                       |
| “帮我设计一个功能” | 先判断产品边界和端归属，再拆流程、PRD、文案、后端、前端和验收                                      | `$mmw-guan-zhong-product-lead`、`$mmw-zhang-heng-flow-ia-designer`、`$mmw-liu-xiang-prd-writer`   |
| “帮我修一个 Bug”   | 先复现和归因，再判断交给后端、前端、运维还是数据修复，最后定义回归                                 | `$mmw-bao-zheng-qa-lead`、`$mmw-bian-que-regression-diagnostician`、对应开发 Lead                 |
| “帮我发版”         | 先读取发布规范、CI、环境和变更范围，再分流到 CI、配置、监控和发布档案                              | `$mmw-yu-the-great-ops-lead`、`$mmw-cai-xiang-ci-engineer`、`$mmw-yan-zhenqing-release-archivist` |
| “不知道该找谁”     | Team Lead 先反问必要信息，再输出主责 Team、下游 Skill 和交接包                                     | 对应 Team Lead                                                                                    |

## 组件场景示例

用户可以只说：

```text
请帮我做商家后台照片状态组件。
```

Skill 不应该要求用户复制组件交接模板，而应该自主执行：

1. 判断任务主责：先由 `$mmw-lu-ban-frontend-lead` 判断组件类型。
2. 读取事实源：feature packet、UI spec、`packages/contracts/src/*.contract.ts`、`packages/lp-design` 或目标 app 代码。
3. 读取规范：`docs/standards/03-component-development-standard.md`、`docs/standards/04-frontend-implementation-standard.md`、必要时读取 `docs/standards/11-copywriting-standard.md`。
4. 发现缺口时追问：比如状态枚举是否已有、是否跨页面复用、是否小程序也需要。
5. 生成交接包：如果是公共组件，交给 `$mmw-wang-xizhi-ui-system-engineer`；如果是单页业务组件，交给对应端工程师；如果是表单机制，交给 `$mmw-bi-sheng-routing-form-engineer`。

合格交接包示例结构：

```text
责任 Skill：
- $mmw-wang-xizhi-ui-system-engineer

目标：
- 设计商家后台照片状态组件，用于展示底片、选片、精修和交付相关状态。

事实源：
- docs/features/<feature>/README.md
- docs/0-product-design/user-interfaces/
- packages/contracts/src/*.contract.ts
- packages/lp-design 或目标 app 当前组件代码

已确认结论：
- 这是跨页面复用的展示组件，不承载订单状态机判断。
- 状态文案需由 $mmw-li-qingzhao-copywriter 校验。

待确认项：
- 是否需要同时支持小程序端。
- 状态枚举是否已在 contract 中存在。

期望产物：
- 组件职责、props/API、状态清单、文案、复用边界和验收样例。

验收口径：
- 页面工程师能直接使用；测试能覆盖 Default、Loading、Empty、Error、Disabled 状态。
```

## 人什么时候需要介入

自主交接不等于 Skill 可以替人做所有裁决。以下情况要升级给人确认：

- 产品边界、合同范围、商业承诺或阶段目标变化。
- 需要删减范围、延期或改变优先级。
- 文档、契约和代码冲突，且无法按事实源优先级裁决。
- 涉及真实密钥、生产环境、支付、资金或隐私。
- 测试发现高风险问题。
