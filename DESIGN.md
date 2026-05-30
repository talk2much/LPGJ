# DESIGN.md

旅拍管家是面向旅拍商家的影像经营 SaaS。本文件定义产品 UI 的主设计语言、端变体、token 使用策略和可执行检查项，用于指导真实业务页面、设计稿、原型和 `apps/ui-guidelines` 展示台。

本文件不替代 PRD、领域模型、API 契约或 feature packet。涉及业务边界、字段、状态机和接口时，仍按 `docs/00-ai-context/source-of-truth.md` 的优先级处理。

## 1. 事实来源与落地边界

设计与实现按以下顺序取信：

1. 用户当前明确指令。
2. `AGENTS.md` 与 `docs/00-ai-context/`。
3. `docs/0-product-design/product-overview.md`。
4. `docs/features/<feature>/README.md`。
5. `docs/2-domain-model/` 与具体 UI spec。
6. `packages/contracts/src/*.contract.ts`。
7. `apps/` 与 `packages/` 当前代码。

当前 PC 端 token 的代码事实来源是 `packages/ui/src/styles.css`，Figma 变量映射参考 `docs/3-technical-architecture/pc-design-tokens.md`。新增页面优先复用 `@lpgj/ui`、Tailwind、Radix 和语义 token。

本轮设计升级先作为视觉策略与展示规范落地，不直接替换真实业务 app 的全局 token，不修改 `packages/contracts`，不新增后端 API。

## 2. 主设计语言：Studio Operating System

**Studio Operating System** 是旅拍管家的默认主设计语言。它不是普通后台，也不是摄影作品集，而是“照片资产经营系统”。

关键词：

- 影像工作室、资产台账、经营复盘、生产调度。
- 冷静、可信、有审美但不装饰化。
- 信息密度中高，状态和金额可扫描。
- 照片资产有足够视觉权重，业务工具不抢照片主体。

主色建议：

| Role            | Hex       | 用途                         |
| --------------- | --------- | ---------------------------- |
| Canvas          | `#F7F7F4` | 页面背景，轻微工作室纸感     |
| Surface         | `#FFFFFF` | 面板、表格、弹窗             |
| Ink             | `#18181B` | 主文本、主要动作             |
| Muted Ink       | `#71717A` | 辅助说明、元信息             |
| Line            | `#D8D6CF` | 结构线、分隔线               |
| Studio Gold     | `#A16207` | 大师精修、专家背书、权益价值 |
| Processing Blue | `#2563EB` | AI 处理中、可点击信息        |
| Success Green   | `#059669` | 已完成、已支付、已入库       |
| Warning Amber   | `#B45309` | 待处理、即将超时、预警       |
| Risk Red        | `#DC2626` | 失败、拒绝、逾期、冻结       |

字体建议：

- 中文 UI：系统无衬线优先，保证加载稳定。
- 英文和品牌展示：Satoshi、Geist、Plus Jakarta Sans 作为候选。
- 数据、金额、订单号、工单号：JetBrains Mono、Geist Mono 或系统等宽字体。
- 不使用衬线字体做后台正文；Editorial Growth 专题可局部使用高对比展示字体，但不能影响工作台效率。

## 3. 端变体

### 3.1 Merchant Operations

适用：商家后台、桌面经营工作台、相册与生产工单管理。

气质：Studio Operating System + 经营数据密度。

设计规则：

- 导航围绕经营任务组织：概览、订单、相册、生产、售卖、财务、设置。
- 首屏展示可行动指标，不做营销式 hero。
- 订单、相册、生产工单以表格、状态轨道、照片资产墙组合呈现。
- 底片、标准精修、大师精修必须在视觉上形成三层资产关系。
- 二销分析强调漏斗、ROI、照片热力和套餐表现，不用装饰性大图表。
- 卡片只用于摘要、对象组和照片资产；同层内容优先用分隔线、表格和属性面板。

推荐图表：

- 二销路径：funnel + 线性列表 fallback。
- 生产进度：timeline / status rail。
- KPI vs 目标：bullet chart。
- 转化趋势：line chart。

### 3.2 Gallery Commerce

适用：用户小程序、相册、选片、加购、支付、下载、返修入口。

气质：高端相册 + 交易决策，不做强促销。

设计规则：

- 照片永远是主角，UI 只做选择、权益和支付辅助。
- 相册列表使用大封面、状态、套餐和进度，不堆运营入口。
- 选片页底部栏展示已选数量、套餐权益、超额金额和下一步动作。
- 大图预览使用深色背景、清晰操作栏、胶卷条和长按对比。
- 大师精修用专家署名、before/after、修图思路和保障承诺建立价值感。
- 二销提示嵌入选片流，避免强制弹窗打断看片。

色彩：

- 亮背景使用 `#FAFAF9`，深色预览使用 `#0C0A09`。
- 价格和大师权益使用 `#A16207`。
- 已购、下载、返修状态必须有文字标签，不只靠颜色。

### 3.3 Retouch Pro Console

适用：专家工作台、返修任务、AI 协作修图、版本追溯。

气质：专业修图软件 + 人机协作控制台。

设计规则：

- 中央画布最大，左侧版本/反馈，右侧 AI 协作和参数控制。
- 深色工作区用于降低照片判断干扰，但普通后台不得复用这种暗色风格。
- 返修任务置顶展示用户反馈、历史拒绝版本和批注。
- 语义指令区是控制面板，不是聊天机器人页面。
- 每次指令生成结果必须进入版本历史，支持对比和回退。
- 对比模式明确标注原片、标准精修、大师精修和上次交付版本。

色彩：

- Console Background `#111113`
- Canvas Surface `#18181B`
- Panel `#202024`
- Text `#F4F4F5`
- Muted `#A1A1AA`
- Feedback Amber `#B45309`

### 3.4 Operations Command

适用：平台管理后台、审核、财务、风控、调度、质检。

气质：运营指挥台，高密度、准确、可追责。

设计规则：

- 表格、筛选、批量操作、右侧详情抽屉是主形态。
- 审核、冻结、下线、拒绝、强制完成等动作必须二次确认。
- 财务页面明确资金方向、冻结原因、待结算、已提现和打款状态。
- 风险和客诉按严重程度、责任方、处理时限和负责人排序。
- 告警高权重展示，但不能覆盖正常工作流。
- 图表必须有文字摘要和数据表 fallback。

色彩：

- 背景 `#F8FAFC`
- 主文本 `#0F172A`
- 面板 `#FFFFFF`
- 边框 `#DDE3EA`
- 指挥蓝 `#1E3A8A`
- 风险色严格语义化，不做装饰。

### 3.5 Editorial Growth

适用：增长分析专题、二销复盘、品牌展示页、商家汇报页。

气质：影像编辑感 + 数据故事，不替代后台主界面。

设计规则：

- 使用更强的照片比例、非对称排版和数据叙事。
- 适合展示“大师精修价值”“二销 ROI”“照片热力墙”“套餐策略复盘”。
- 不用于审核、财务、批量操作或高频生产页面。
- 动效可更有存在感，但必须尊重 reduced motion。

色彩：

- 背景 `#F4F1EA`
- 文本 `#171412`
- 面板 `#FFFDF8`
- 重点 `#7A4E1D`
- 数据状态仍沿用语义色。

## 4. Style 入口与 Token 策略

PC 端样式采用“共享基础样式 + 端级入口”的结构。`packages/ui/src/styles/base.css` 是共享基线，端级文件只覆盖端变体 token 和对应 app 的 Tailwind 扫描范围。

当前入口：

| 入口                                | 使用方         | 职责                                          |
| ----------------------------------- | -------------- | --------------------------------------------- |
| `@lpgj/ui/styles.css`               | 兼容旧入口     | 只导入 `base.css`，不作为新 app 首选          |
| `@lpgj/ui/styles/merchant.css`      | 商家后台       | Studio Operating System / Merchant Operations |
| `@lpgj/ui/styles/platform.css`      | 平台后台       | Operations Command                            |
| `@lpgj/ui/styles/ui-guidelines.css` | UI 规范展示台  | 展示 5 套方案和 showcase 局部 utility         |
| `@lpgj/ui/styles/expert.css`        | 专家工作台预留 | Retouch Pro Console                           |

新增 PC 端时必须新增对应 style 入口，并在入口中声明自己的 Tailwind `@source`。不要把所有 app 的扫描范围重新堆回 `base.css`。

设计方案色板先作为视觉策略和 `apps/ui-guidelines` 展示，不直接替换全局 token。

落地规则：

- 真实业务页面优先使用 `background`、`foreground`、`card`、`muted`、`primary`、`accent`、`destructive`、`border`、`ring` 等语义 token。
- 端级 token 只能在端级入口中覆盖；共享组件不要直接依赖某个端的裸色值。
- 如果某个端变体需要稳定沉淀，应先新增语义 token，而不是在业务组件中散落裸色值。
- 状态色必须语义化，例如 `success`、`warning`、`info`、`processing`、`risk`，不得用 `green`、`orange` 作为业务名称。
- 方案预览可使用局部 CSS 变量或 inline preview style，但不得污染 `@lpgj/ui` 导出接口。

## 5. 核心组件语言

### 5.1 按钮

- 一个区域只有一个主按钮。
- 主按钮用于保存、确认、支付、启动生产、通过审核等关键动作。
- 危险动作必须视觉隔离，并配二次确认。
- 禁用按钮必须说明原因。
- 图标按钮必须有可访问标签或 tooltip。

### 5.2 状态徽标

状态徽标必须包含文字，不能只靠颜色。

推荐状态族：

- `draft`：草稿、未提交。
- `pending`：待处理、待审核、待上传。
- `processing`：AI 处理中、修图中、调度中、打款中。
- `success`：已完成、已支付、已入库、已结算。
- `warning`：即将超时、待补充、部分失败。
- `risk`：失败、拒绝、逾期、冻结、风险。
- `neutral`：已取消、已关闭、只读归档。

### 5.3 照片资产

- 照片缩略图必须有稳定尺寸，避免加载后跳动。
- 每张照片至少展示资产层级：底片、初修、标准精修、大师精修。
- 多选状态不能只靠边框，必须有勾选、计数或明确文字。
- 大图预览不得遮挡照片主体；操作层出现和消失要可控。
- before/after 必须标明两侧版本。

### 5.4 数据与图表

- 图表必须服务决策，不做装饰。
- 漏斗、趋势、目标达成、时间线优先；少用饼图。
- 图表必须显示单位、时间范围和口径说明。
- 颜色不能成为唯一信息载体，关键数值必须可见。
- 数据异常要能跳转到对象列表或详情。

## 6. 交互与动效

- 微交互时长 150ms 到 300ms。
- 页面复杂过渡不超过 400ms。
- 动画只使用 `transform` 和 `opacity`，避免 layout shift。
- 上传、AI 处理、支付、导出等长任务使用进度、状态和任务记录。
- 用户小程序可使用 hero transition、底部 sheet、长按对比。
- PC 后台避免持续循环动画和大面积动效。
- 必须支持 `prefers-reduced-motion`。

## 7. 可访问性与响应式

- 正文文本对比度不低于 4.5:1。
- 触控目标不小于 44px。
- 表单必须有 label，错误在字段附近展示。
- 键盘焦点顺序与视觉顺序一致。
- 所有 icon-only 控件必须有 aria-label 或 tooltip。
- 移动端不得出现横向滚动。
- 固定底栏必须避开 safe area。
- 专家工作台最低按 1280px 设计，不做移动端完整功能降级。

## 8. 明确舍弃的方向

以下方向不作为旅拍管家的默认风格：

- AI 紫粉、霓虹渐变和大面积发光。
- 默认感过强的通用后台皮肤。
- 把产品首页做成营销 landing。
- 过度 glassmorphism、粒子背景、发光数字。
- 聊天机器人式专家工作台。
- 卡片套卡片。
- 用纯黑作为普通后台背景。
- 用颜色替代文字状态。
- 使用历史 UI 库名称作为实现方向。

## 9. 实现检查清单

新增或改造 UI 前检查：

- 是否读过对应 feature packet 或回退源文档。
- 页面是否属于正确产品端。
- 业务状态是否与领域模型和契约一致。
- 是否复用 `@lpgj/ui` 和语义 token。
- 是否选择了正确端变体。
- 是否有 loading、empty、error、partial failure 状态。
- 主操作、次操作和危险操作是否清楚。
- 禁用状态是否解释原因。
- 照片、表格、表单、上传区是否有稳定布局。
- 小程序是否遵守 safe area 和触控目标。
- PC 后台是否支持键盘焦点和可访问标签。
- 是否避免本文件禁止的通用和低质视觉套路。
