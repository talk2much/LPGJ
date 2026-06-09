# 国际化实现规范

主责 Skill：`$mmw-lu-ban-frontend-lead`

协作 Skill：`$mmw-li-qingzhao-copywriter`、`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-guo-shoujing-data-viz-engineer`、`$mmw-bao-zheng-qa-lead`

## 定位

旅拍管家当前默认面向中国大陆用户，默认界面语言仍为简体中文。国际化规范的目标不是立即交付所有语言版本，而是要求系统从 app 到共享组件具备清晰的 locale、messages、fallback 和格式化边界，避免未来多语言支持时大面积重构。

## Team 职责

| Team / Skill                             | 职责                                                                                      | 不负责什么                                   |
| ---------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------- |
| `$mmw-guan-zhong-product-lead`           | 裁决是否支持多语言、支持哪些目标语言、哪些端进入本期范围                                  | 不写翻译 key，不设计前端运行时               |
| `$mmw-li-qingzhao-copywriter`            | 输出中文基准文案、术语表、状态文案和翻译语气要求                                          | 不直接改组件 API，不把英文临时文案当最终文案 |
| `$mmw-lu-ban-frontend-lead`              | 统筹 app 级 i18n 接入、locale 传递、验证命令和跨端一致性                                  | 不重新创造产品术语                           |
| `$mmw-wang-xizhi-ui-system-engineer`     | 维护 `packages/lp-design` / `packages/lp-mobile-design` 默认文案、fallback 和组件级格式化 | 不把业务页面文案固化进基础组件               |
| `$mmw-zhang-zeduan-web-desktop-engineer` | 在 Web/Admin/Electron 页面中使用 app messages 和 `I18nProvider`                           | 不在页面 JSX 中散落可翻译硬编码              |
| `$mmw-cai-lun-miniapp-engineer`          | 在原生小程序侧规划 locale 数据结构和组件默认文案                                          | 不照搬 React i18n API 到小程序               |
| `$mmw-guo-shoujing-data-viz-engineer`    | 规划图表标题、图例、tooltip、时间范围、数字/金额/百分比格式化的 locale 边界               | 不把指标口径或翻译资源写进图表组件           |
| `$mmw-bao-zheng-qa-lead`                 | 验收 locale、fallback、日期/金额格式、长文案布局和硬编码风险                              | 不替产品或前端补翻译                         |

## 实现原则

- 默认 locale 为 `zh-CN`。
- Web/Admin/Electron 共享能力由 `packages/lp-design` 暴露 `I18nProvider` 和 `useI18n`。
- 原生小程序共享能力由 `packages/lp-mobile-design/miniprogram/i18n` 暴露 `defaultMessages`、`t`、`resolveLocale` 等轻量工具；小程序组件通过 `locale`、`messages` 和 `textKey` / `*TextKey` 解析默认文案。
- App 层负责注入当前 locale 和本 app 的 messages。
- `lp-design` 只放基础组件和共享组件的通用 fallback 文案。
- `lp-mobile-design` 只放原生小程序共享组件的通用 fallback 文案。
- 业务页面标题、按钮、空态、错误态和通知文案进入目标 app 的 messages。
- 翻译 key 使用稳定命名，例如 `admin.api.refresh`、`merchant.card.title`。
- 缺失翻译时 fallback 顺序为：当前 locale app messages、当前 locale 默认 messages、`zh-CN` app messages、`zh-CN` 默认 messages、原 key。
- 日期、时间、金额、数字不得手写字符串拼接格式；应通过 locale-aware formatter。
- 图表标题、图例、tooltip、坐标轴、数据标签和时间范围文案不得手写固定语言或固定格式。
- 英文文案不得作为中文默认页面的替代品；中文基准文案仍由产品文案负责。

## 组件要求

- 带默认文案的基础组件必须通过 `useI18n()` 获取 fallback 文案。
- 只展示调用方传入 children 的基础组件不强制绑定翻译 key。
- 业务通用组件可以保留通用 fallback，但业务语境强的文案由页面传入。
- 组件 props 不应直接暴露内部翻译实现；需要覆盖文案时优先使用已有 label、title、description、placeholder 等语义 props。
- `I18nProvider` 不请求远程翻译资源，不读取业务权限，不绑定租户规则。
- 原生小程序组件不照搬 React Provider；不得在组件内调用远程翻译资源，不读取业务权限，不绑定租户规则。

## App 要求

- Web/Admin/Electron app 的根节点必须接入 `I18nProvider`。
- 每个 app 至少维护当前 app 的 messages 入口文件。
- 原生小程序 app 至少维护 `src/i18n.js`，并在 `App.globalData` 中暴露 `locale`、`messages` 和 `t`，供页面和组件桥接使用。
- 页面新增可见文案时，应先进入 messages，再在页面通过 `t(key)` 使用。
- App 可先只提供 `zh-CN`，但 key 结构必须为后续多语言保留。
- Demo app 只消费 messages 和 fixtures，不反向污染真实 app 的文案 key。

## QA 验收

QA Team 验收国际化相关变更时至少检查：

- 默认 `zh-CN` 页面可正常显示。
- 切换到已支持 locale 后，基础组件默认文案、日期格式和 app 壳层文案同步变化。
- 缺失 key 有可理解 fallback，不导致空白或崩溃。
- 长英文、长中文、金额和日期不挤压按钮或破坏布局。
- 新增页面没有把可翻译文案大量硬编码在 JSX 中。
- `lp-design` 组件测试覆盖 locale 默认值、fallback 和关键基础组件文案。
- `lp-mobile-design` 组件测试覆盖 locale 默认值、app messages 覆盖、中文 fallback、`textKey` / `*TextKey` 和关键状态文案。

## 最小验证命令

```bash
pnpm --filter @lpgj/lp-design test
pnpm --filter @lpgj/lp-design coverage
pnpm --filter @lpgj/lp-mobile-design test
pnpm --filter @lpgj/lp-mobile-design build
pnpm --filter user-miniapp build:weapp
pnpm --filter admin-web build
pnpm --filter merchant-desktop build
pnpm test:frontend
```

## 本期边界

- 本期先支持 Web/Admin/Electron 与 `lp-design` 的国际化基础能力。
- 本期同步支持 `lp-mobile-design` 原生小程序共享组件与 `user-miniapp` 壳层的国际化基础能力。
- `merchant-miniapp` 和 `staff-miniapp` 当前尚未脚手架源码，本期只保留依赖和规范约束，不强行创建业务页面。
- 不接远程翻译平台。
- 不要求一次性翻译所有历史业务文档。
- 不把 contracts、数据库字段或枚举值当作界面翻译文本。
