# 设计交接规范

主责 Skill：`$mmw-zhang-heng-flow-ia-designer`

协作 Skill：`$mmw-liu-xiang-prd-writer`、`$mmw-li-qingzhao-copywriter`、`$mmw-lu-ban-frontend-lead`、`$mmw-wang-xizhi-ui-system-engineer`

## 先读什么

- `docs/0-product-design/product-overview.md`
- `docs/0-product-design/user-interfaces/`
- `docs/0-product-design/ui-facts/`
- `docs/3-technical-architecture/design-token-spec.md`
- 对应 feature packet 和 PRD

## 交接产物结构

1. 目标用户和任务。
2. 页面清单和信息架构。
3. 页面流转和返回路径。
4. 每个页面的主区域、操作区、反馈区。
5. 状态说明：Loading、Empty、Error、Disabled、Success。
6. 响应式或端适配要求。
7. 组件需求：通用组件、业务组件、表单组件。
8. 文案清单。
9. 前端验收清单。

## 设计原则

- SaaS、CRM、运营后台应高密度、克制、可扫描，不做营销式堆卡片。
- 小程序优先触摸体验、安全区、页面栈和微信环境限制。
- 组件要服务真实任务，不为视觉效果单独造组件。
- 可访问性至少对齐 WCAG 2.2 的可键盘访问、可感知、可理解和可操作原则。

## 组件交接

交给 `$mmw-wang-xizhi-ui-system-engineer` 时，必须提供：

- 组件业务目标。
- 使用场景和复用范围。
- 内容结构。
- 状态清单。
- 交互行为。
- 文案。
- 视觉规则或 token。
- 不应内置的业务规则。

## 禁止项

- 不把原型图当作完整需求。
- 不只给“高级感”“简洁”等抽象形容词。
- 不忽略空态、错误态和禁用态。
- 不把 Web 组件直接照搬到小程序。

## 可借鉴来源

- `frontend-design`：设计 token、可访问性审查、设计系统生成思路。
- `ui-doctor`：可访问性、可用性、认知负荷审查方法。
- W3C WCAG 2.2：可访问性基准。
