# 数据可视化图表规范

主责 Skill：`$mmw-guo-shoujing-data-viz-engineer`

协作 Skill：`$mmw-wang-xizhi-ui-system-engineer`、`$mmw-cai-lun-miniapp-engineer`、`$mmw-zhang-zeduan-web-desktop-engineer`、`$mmw-bao-zheng-qa-lead`

## 定位

本规范定稿旅拍管家 Web/Admin/Electron 与微信小程序的图表技术选型、图表类型映射、组件边界、状态处理、可访问性、响应式和验证方式。

图表规范不定义业务指标口径、不定义 API schema、不计算数据。产品 Team 负责说明用户目标、指标口径、维度、时间范围和验收用例草案；前端 Team 负责把这些输入转成可实现、可测试的图表组件和页面行为。

## 事实依据

- Web/Admin/Electron 使用 React、Tailwind CSS v4 和 `packages/lp-design`。
- 微信小程序使用原生微信小程序工程和 `packages/lp-mobile-design`，不使用 Taro、React 或 VantUI 作为小程序组件底座。
- 现有 `packages/lp-design` 已有 `AnalyticsPageTemplate`、`MetricStrip`、`FunnelInsight`，但尚未引入正式图表库。
- 商家后台 `/analytics` 规划包含二销漏斗、ROI、趋势图、照片热力墙、相册排行和洞察建议。
- 商家小程序经营报表规划包含趋势图、柱状图、分布图和排行榜。

## 选型结论

图表体系定稿为 Apache ECharts，但双端分别封装，不共享运行时组件。

| 端                 | 主选方案                           | 封装位置                    | 默认 renderer | 说明                                        |
| ------------------ | ---------------------------------- | --------------------------- | ------------- | ------------------------------------------- |
| Web/Admin/Electron | `echarts` + `echarts/core`         | `packages/lp-design`        | SVG           | 按需注册图表、组件和 renderer，避免整包引入 |
| 微信小程序         | `echarts-for-weixin` / `ec-canvas` | `packages/lp-mobile-design` | Canvas        | 只开放项目批准的轻量图表集合                |

Web 默认使用 SVG renderer，便于可访问性、缩放和样式检查；以下场景可切 Canvas renderer：

- 照片热力墙、散点密集图或大数据量序列。
- 高频刷新或动画对性能更敏感。
- SVG 节点数量明显影响页面响应。

微信小程序只通过 `echarts-for-weixin` 的 `ec-canvas` 入口封装图表，不在业务页面散落初始化逻辑。小程序图表必须优先保证移动端可读性、触摸目标和降级展示，不照搬桌面端高密度分析页。

不把 Recharts、AntV、Chart.js 作为本项目主选。主要原因是双端运行时不统一，会让 Web 和小程序维护两套图表语言、主题映射和交互约定；如后续单点引入，必须先由 `$mmw-guo-shoujing-data-viz-engineer` 给出例外说明和验收口径。

## 图表类型映射

| 业务目标 | 主图表                   | Web 使用                             | 小程序使用                             |
| -------- | ------------------------ | ------------------------------------ | -------------------------------------- |
| 趋势变化 | 折线图、面积图           | 支持 tooltip、缩放、图例和明细联动   | 保留单指标或少量序列，点击节点展示摘要 |
| 分类对比 | 柱状图、条形图           | 可与表格或排行联动                   | 优先横向条形或列表化排行               |
| 构成占比 | 饼图、环图、条形构成     | 只用于少量分类；复杂构成优先条形图   | 少量分类可用环图；复杂构成降级为列表   |
| 转化路径 | 漏斗图                   | 用于二销漏斗、订单链路转化和流失原因 | 展示关键层级和转化率，避免多维交互     |
| 热点分布 | 热力图、热力墙           | 用于照片热力墙、访问/收藏/加购热度   | 默认降级为摘要指标或 Top 列表          |
| 排行分析 | 条形排行、列表排行       | 可支持排序、筛选和跳转明细           | 优先列表排行，保证触摸和阅读效率       |
| 异常监控 | 指标卡、阈值线、状态标记 | 支持阈值线、异常点和说明 tooltip     | 展示状态标签和可点击摘要，不做密集标注 |

图表必须服务明确业务判断，不为装饰单独增加可视化。能用指标卡、表格或列表更清晰表达时，不强制上图表。

## 双端边界

Web/Admin/Electron 可承载：

- 高密度筛选、时间范围对比、多序列图例、tooltip、图表与明细表联动。
- 经营分析、平台运营大盘、风控分析、财务大盘等分析型页面。
- 图表导出、缩放、局部高亮和跨组件联动，但必须能通过键盘或等价控件完成关键任务。

微信小程序只承载：

- 轻量看板、关键趋势、少量分类对比和排行摘要。
- 点击节点或条目查看摘要，不做复杂框选、拖拽缩放和高密度多图联动。
- 网络弱、屏幕小或数据不足时，优先降级为指标卡、列表排行或空态说明。

商家小程序和员工小程序当前源码未完整 scaffold 时，本规范先作为未来页面和 `lp-mobile-design` 组件的约束，不强行创建业务页面。

## 组件契约

通用图表能力先沉淀到设计包，再由页面注入数据、事件和业务语义。

### `ChartFrame`

归属：`packages/lp-design` 或 `packages/lp-mobile-design` 的通用图表容器。

职责：

- 承载标题、指标口径说明、时间范围、图例区、操作区和状态区。
- 统一 Loading、Empty、Error、权限不可见、数据不足和降级提示。
- 提供可访问名称、说明文本和图表与明细的关系说明。

不负责：

- 请求 API、计算指标、判断权限、拼接业务文案。
- 内置特定页面的筛选逻辑或跳转规则。

### `EChartsChart`

归属：`packages/lp-design` 的 Web 图表封装。

建议 API：

- `option`：由页面或图表 adapter 生成的 ECharts option。
- `renderer`：`svg | canvas`，默认 `svg`。
- `height`：稳定高度，避免加载后布局跳动。
- `label` / `description`：图表可访问名称和说明。
- `loading`、`empty`、`error`、`readonly`：图表状态。
- `onChartReady`、`onPointClick`、`onLegendChange`：公开交互事件。

实现要求：

- 使用 `echarts/core` 按需注册图表类型、组件和 renderer。
- 生命周期内正确初始化、resize、更新 option 和 dispose。
- 不在组件内部读取业务接口或权限。
- tooltip、legend、axis label、data label 和时间范围文案必须从页面 messages 或组件语义 props 进入，不手写固定语言格式。

### `MiniChart`

归属：`packages/lp-mobile-design` 的原生小程序图表封装。

建议 properties：

- `canvasId`：小程序 canvas 标识。
- `option`：项目批准的轻量 ECharts option。
- `height`：稳定高度。
- `title`、`description`：图表标题和辅助说明。
- `loadingText`、`emptyText`、`errorText` 以及对应 `*TextKey`。
- `locale`、`messages`：对齐 `lp-mobile-design` 小程序 i18n 约定。

实现要求：

- 通过 `ec-canvas` 初始化，不在业务页面复制初始化逻辑。
- 支持加载、空态、错误态和无图表降级内容。
- 触摸事件只暴露业务可理解的 detail，例如 series、dataIndex、name、value。
- 小程序复杂图表默认提供摘要列表或指标卡降级。

## 状态与可访问性

每个图表必须明确以下状态：

- Loading：展示骨架或加载说明，不显示旧数据冒充新数据。
- Empty：说明当前时间范围或筛选条件下无数据。
- Error：说明失败对象、原因和重试路径。
- Permission hidden：权限不可见时不暴露敏感指标。
- Insufficient data：数据不足以形成趋势或对比时，给出可理解说明。
- Degraded：小屏、弱网或性能限制下的摘要展示。

可访问性要求：

- 图表区域必须有可理解的 `label` 或标题。
- 关键数值、趋势和异常不能只靠颜色表达。
- tooltip 信息必须能通过明细表、摘要列表或等价文本获得。
- 交互图表需要说明点击后影响的明细、筛选或跳转对象。
- Web 图表启用 ECharts ARIA 能力时，ARIA 文案仍需符合项目文案和 i18n 规范。

## 响应式与性能

- 图表容器必须有稳定高度或 `aspect-ratio`，避免数据加载后撑开布局。
- Web 分析页可使用两栏或多区布局，小屏下按指标、筛选、主图、明细、洞察顺序堆叠。
- 小程序图表高度和触摸区域必须适配常见手机宽度，避免横向溢出。
- 多图同屏时，优先懒加载非首屏图表。
- 高频刷新图表必须节流更新，并保留最后更新时间或刷新状态。
- 大数据量图表需要先确认聚合、分页、采样或服务端预计算策略，不在前端图表组件内硬算。

## 国际化与格式化

- 图表标题、图例、tooltip、坐标轴、数据标签、时间范围和状态文案不得手写固定语言或固定格式。
- 日期、金额、数字和百分比必须按 `docs/standards/17-internationalization-standard.md` 进入 locale-aware formatter。
- 默认 `zh-CN` 文案由页面 messages 或共享组件 fallback 提供；业务语境强的文案由页面传入。

## TDD 与验证

图表实现型任务必须采用 TDD，并按 `docs/standards/15-frontend-testing-standard.md` 选择测试层级：

| 场景                   | 子规范          | 测试重点                                                 | 命令                                                |
| ---------------------- | --------------- | -------------------------------------------------------- | --------------------------------------------------- |
| Web 图表容器和封装组件 | `15-1` + `15-2` | 状态、可访问名称、renderer 参数、事件、dispose、降级内容 | `pnpm --filter @lpgj/lp-design test`                |
| Web 图表页面行为       | `15-1` + `15-3` | 数据加载、筛选联动、图例/tooltip 等价信息、明细联动      | 目标 app 测试命令或 `pnpm test:frontend`            |
| 小程序图表组件         | `15-1` + `15-4` | properties、data、状态文案、tap 事件 detail、降级内容    | `pnpm --filter @lpgj/lp-mobile-design test`         |
| 关键经营分析旅程       | `15-5`          | 经营分析首屏、筛选、跳转、异常和移动端可读性             | `pnpm e2e` 或 `pnpm --filter user-miniapp e2e:jest` |

数据可视化测试必须把指标口径、Loading、Empty、Error、权限不可见、tooltip/图例、筛选联动、响应式退化和可访问名称转成用户可观察断言。无法自动化的视觉细节必须先写清截图断言、微信开发者工具验收步骤或补测入口。

## 实施顺序

1. `$mmw-guo-shoujing-data-viz-engineer` 先确认图表目标、指标口径依赖、图表类型、状态和测试断言。
2. `$mmw-wang-xizhi-ui-system-engineer` 再设计 `ChartFrame`、`EChartsChart` 或相关共享组件 API。
3. `$mmw-cai-lun-miniapp-engineer` 负责小程序 `MiniChart`、`ec-canvas` 接入边界、移动端降级和 15-4 / 15-5 验证。
4. 页面工程师在目标 app 注入数据、筛选、权限和跳转，不把业务规则下沉进设计包。
5. QA Team 按业务验收用例和前端测试结果验收图表状态、口径、响应式和可访问性。

## 外部依据

- Apache ECharts：https://echarts.apache.org/
- ECharts SVG / Canvas renderer：https://echarts.apache.org/handbook/en/best-practices/canvas-vs-svg/
- echarts-for-weixin：https://github.com/ecomfe/echarts-for-weixin
- ECharts ARIA：https://echarts.apache.org/handbook/en/best-practices/aria/
