# DESIGN.md

旅拍管家是面向旅拍商家的影像经营 SaaS。本文件按“端”组织设计规范，优先帮助 AI 与设计实现快速定位到正确产品端，再查阅该端的页面气质、布局方式、组件偏好、颜色来源与落地边界。

本文件不替代 PRD、领域模型、API 契约或 feature packet。涉及业务边界、字段、状态机和接口时，仍按 `docs/00-ai-context/source-of-truth.md` 的优先级处理。

## 1. AI 查阅顺序

AI 处理设计任务时，优先按以下顺序查阅：

1. 先判断当前需求属于哪个端。
2. 进入本文件对应端章节，优先读取该端的“适用范围、气质、设计规则、颜色来源、实现入口”。
3. 如果该端引用共享 token、组件语言或交互规则，再回看本文件后半部分的共享章节。
4. 涉及颜色与 token 事实值时，只能回到 `packages/tokens/src/tokens.json`。
5. 涉及业务边界、字段、状态机和接口时，回到产品、feature packet、领域模型与 contracts。

端级索引：

- 商家后台：`## 2. Merchant`
- 用户小程序：`## 3. Customer Miniapp`
- 专家工作台：`## 4. Expert Workspace`
- 平台后台：`## 5. Platform Console`
- 增长专题：`## 6. Growth Editorial`
- 共享规范与 token 落地：`## 7-11`

## 2. Merchant

适用：商家后台、桌面经营工作台、相册与生产工单管理。

定位：

- 面向商家经营者与门店运营人员的主工作界面。
- 关注订单、相册、生产、售卖、财务、设置等持续性经营任务。
- 这是默认的 PC 端参考规范，其他桌面端会在此基础上做角色差异化。

气质：

- Studio Operating System + 经营数据密度。
- 冷静、可信、有审美但不装饰化。
- 信息密度中高，状态和金额可扫描。
- 照片资产有足够视觉权重，业务工具不抢照片主体。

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

颜色来源：

- 所有事实颜色从 `packages/tokens/src/tokens.json` 获取，不在 `DESIGN.md` 手写十六进制值。
- PC 共享基础颜色查看 `defaultModes.light / defaultModes.dark`。
- 商家后台覆盖查看 `themeModes.merchant.light / themeModes.merchant.dark`。
- 真实页面实现通过生成产物消费，不直接以文档描述为准。

字体建议：

- 中文 UI：系统无衬线优先，保证加载稳定。
- 英文和品牌展示：Satoshi、Geist、Plus Jakarta Sans 作为候选。
- 数据、金额、订单号、工单号：JetBrains Mono、Geist Mono 或系统等宽字体。
- 不使用衬线字体做后台正文。

### 2.1 Merchant 暗夜模式

适用：夜间值守、长时间经营复盘、弱光环境下的后台浏览与分析。

设计规则：

- 仍然是 Merchant，不把商家后台切成“专家工作台式纯暗房”。
- 用暖中性炭灰替代纯黑，避免信息区块消失和照片缩略图失真。
- 主操作保持克制，主按钮用暖白高亮，金色只用于焦点、价值和关键提醒。
- 深色层级至少区分页面底、内容面、浮层面和强调面 4 个层次。
- 图表与状态在暗底下仍需保留文字标签、数值和线型差异，不能只靠色块。

颜色来源：

- 商家后台暗夜模式颜色以 `packages/tokens/src/tokens.json` 中 `themeModes.merchant.dark` 为准。
- 需要具体 token 时，优先查看 `surface-*`、`text-*`、`border-*`、`brand-*`、`state-*`。

实现入口：

- `@lpgj/lp-design/styles/merchant.css`

## 3. Customer Miniapp

适用：用户小程序、相册、选片、加购、支付、下载、返修入口。

定位：

- 面向消费者的照片浏览与交易决策界面。
- 核心任务是看图、选片、理解权益、完成支付，而不是做后台管理。

气质：

- 高端相册 + 交易决策，不做强促销。
- 照片优先，UI 只做选择、权益和支付辅助。

设计规则：

- 照片永远是主角，UI 只做选择、权益和支付辅助。
- 相册列表使用大封面、状态、套餐和进度，不堆运营入口。
- 选片页底部栏展示已选数量、套餐权益、超额金额和下一步动作。
- 大图预览使用深色背景、清晰操作栏、胶卷条和长按对比。
- 大师精修用专家署名、before/after、修图思路和保障承诺建立价值感。
- 二销提示嵌入选片流，避免强制弹窗打断看片。

颜色来源：

- 小程序与用户侧颜色不在本文件手写，后续统一以对应 token 源或 theme alias 为准。
- 在 token 未正式沉淀前，AI 只能参考 `ui-guidelines` 当前方案说明，不得把这里当作事实值来源。

实现状态：

- 当前以 `ui-guidelines` 方案说明为主，尚未沉淀为独立 theme token。

## 4. Expert Workspace

适用：专家工作台、返修任务、AI 协作修图、版本追溯。

定位：

- 面向修图专家、返修处理者与 AI 协作场景的专业桌面工作区。
- 任务中心是画布判断、版本对比、反馈落实和交付追溯。

气质：

- 专业修图软件 + 人机协作控制台。
- 画布优先、信息克制、暗色常驻。

设计规则：

- 中央画布最大，左侧版本/反馈，右侧 AI 协作和参数控制。
- 深色工作区用于降低照片判断干扰，但普通后台不得复用这种暗色风格。
- 返修任务置顶展示用户反馈、历史拒绝版本和批注。
- 语义指令区是控制面板，不是聊天机器人页面。
- 每次指令生成结果必须进入版本历史，支持对比和回退。
- 对比模式明确标注原片、标准精修、大师精修和上次交付版本。

颜色来源：

- 专家工作台颜色以 `packages/tokens/src/tokens.json` 中 `themeModes.expert` 为准。
- 需要语义时，优先使用 `surface-*`、`text-*`、`brand-*`、`photo-*`、`state-*`。

实现入口：

- `@lpgj/lp-design/styles/expert.css`

## 5. Platform Console

适用：平台管理后台、审核、财务、风控、调度、质检。

定位：

- 面向平台运营、审核、财务与风控角色的管理控制台。
- 强调高密度、可追责、批量处理与风险可见。

气质：

- 运营指挥台，高密度、准确、可追责。

设计规则：

- 表格、筛选、批量操作、右侧详情抽屉是主形态。
- 审核、冻结、下线、拒绝、强制完成等动作必须二次确认。
- 财务页面明确资金方向、冻结原因、待结算、已提现和打款状态。
- 风险和客诉按严重程度、责任方、处理时限和负责人排序。
- 告警高权重展示，但不能覆盖正常工作流。
- 图表必须有文字摘要和数据表 fallback。

颜色来源：

- 平台后台颜色以 `packages/tokens/src/tokens.json` 中 `themeModes.platform` 为准。
- 风险、审核、处理状态统一从 `state-*` 与 `brand-*` 语义 token 获取，不在文档中手写颜色值。

实现入口：

- `@lpgj/lp-design/styles/platform.css`

## 6. Growth Editorial

适用：增长分析专题、二销复盘、品牌展示页、商家汇报页。

定位：

- 面向专题表达、经营复盘、价值讲述与结果汇报的叙事型页面。
- 不是高频业务操作界面，不替代后台主界面。

气质：

- 影像编辑感 + 数据故事。

设计规则：

- 使用更强的照片比例、非对称排版和数据叙事。
- 适合展示“大师精修价值”“二销 ROI”“照片热力墙”“套餐策略复盘”。
- 不用于审核、财务、批量操作或高频生产页面。
- 动效可更有存在感，但必须尊重 reduced motion。

颜色来源：

- 增长专题当前仍以 `ui-guidelines` 方案说明为视觉参考。
- 正式进入实现前，需要先沉淀到 token 源，再由 `DESIGN.md` 只做引用，不直接承载颜色事实值。

实现状态：

- 当前以 `ui-guidelines` 方案说明为主，尚未沉淀为独立 theme token。

## 7. 事实来源与落地边界

设计与实现按以下顺序取信：

1. 用户当前明确指令。
2. `AGENTS.md` 与 `docs/00-ai-context/`。
3. `docs/0-product-design/product-overview.md`。
4. `docs/features/<feature>/README.md`。
5. `docs/2-domain-model/` 与具体 UI spec。
6. `packages/contracts/src/*.contract.ts`。
7. `apps/` 与 `packages/` 当前代码。

当前 token 的唯一事实来源是 `packages/tokens/src/tokens.json`。Figma 变量映射参考 `docs/3-technical-architecture/pc-design-tokens.md`，token 结构与生成链路参考 `docs/3-technical-architecture/design-token-spec.md`。新增页面优先复用 `@lpgj/lp-design`、Tailwind、Radix 和语义 token。

本轮设计升级先作为视觉策略与展示规范落地，不直接替换真实业务 app 的全局 token，不修改 `packages/contracts`，不新增后端 API。

## 8. Style 入口与 Token 策略

PC 端样式采用“唯一 token 源 + 生成样式入口”的结构。`packages/tokens/src/tokens.json` 是唯一事实源，`packages/lp-design/src/styles/base.css` 与端级入口只消费生成出来的 CSS variables，不再手写 token 值。

当前入口：

| 入口                                       | 使用方         | 职责                                          |
| ------------------------------------------ | -------------- | --------------------------------------------- |
| `@lpgj/lp-design/styles/merchant.css`      | 商家后台       | Studio Operating System / Merchant Operations |
| `@lpgj/lp-design/styles/platform.css`      | 平台后台       | Operations Command                            |
| `@lpgj/lp-design/styles/ui-guidelines.css` | UI 规范展示台  | 展示 5 套方案和 showcase 局部 utility         |
| `@lpgj/lp-design/styles/expert.css`        | 专家工作台预留 | Retouch Pro Console                           |

新增 PC 端时必须新增对应 style 入口，并在入口中声明自己的 Tailwind `@source`。不要把所有 app 的扫描范围重新堆回 `base.css`。

设计方案说明只作为视觉策略和 `apps/ui-guidelines` 展示。颜色事实值必须回到 token 源，不在 `DESIGN.md` 手写或长期维护。

Token 文档分工：

- `DESIGN.md`：按端定义设计规范、token 使用边界和 AI 查阅路径。
- `docs/3-technical-architecture/design-token-spec.md`：定义 token 分层、命名、light/dark 双模式结构与生成链路，不手写事实值。
- `docs/3-technical-architecture/pc-design-tokens.md`：记录当前 PC 端已有 Figma variable 与 CSS variable 对照关系。

唯一源与产物：

- 唯一源：`packages/tokens/src/tokens.json`
- TS 产物：`packages/tokens/src/generated/index.ts`
- CSS 产物：`packages/lp-design/src/styles/generated/*.css`
- `apps/ui-guidelines` 与 `@lpgj/lp-design` 都只消费产物，不再维护第二份 token 值

落地规则：

- 真实业务页面优先使用 `background`、`foreground`、`card`、`muted`、`primary`、`accent`、`destructive`、`border`、`ring` 等语义 token。
- 端级 token 只能在端级入口中覆盖；共享组件不要直接依赖某个端的裸色值。
- 如果某个端变体需要稳定沉淀，应先新增语义 token，而不是在业务组件中散落裸色值。
- 状态色必须语义化，例如 `success`、`warning`、`info`、`processing`、`risk`，不得用 `green`、`orange` 作为业务名称。
- 方案预览可使用局部 CSS 变量或 inline preview style，但不得污染 `@lpgj/lp-design` 导出接口。
- token 值只能修改 `packages/tokens/src/tokens.json`，不得直接改生成物。
- AI 与实现默认遵守 `design-token-spec.md` 中的分层与命名，不允许跳过 `semantic` 直接把 `foundation` 裸色写入业务页面。

## 9. 核心组件语言

核心组件先统一基础控件，再沉淀组合组件，最后收敛业务组件。Web 基础控件默认采用共享控制基线：紧凑、稳定、可批量操作，不走大卡片营销化方向。

### 9.1 Button

定位：

- 按钮用于承载明确动作，不承担信息展示职责。
- 一个操作区只允许一个主按钮，避免主次动作竞争。

默认规格：

- PC 后台主按钮默认圆角为 `10px`。
- PC 后台 `default` 按钮默认高度为 `32px`。
- PC 后台 `default` 按钮默认字号为 `14px`，不使用更小正文替代按钮文字。
- 默认按钮采用中等字重，文案以 2 到 6 个汉字为常见范围。
- 图标与文字之间保持稳定间距，不依赖字符长度补齐视觉平衡。
- 按钮圆角需要与尺寸联动；小尺寸不应沿用过大的圆角，避免控件显得过圆。

推荐尺寸：

- `default`：`32px` 高度，用于表单提交、确认、筛选提交、进入下一步。
- `sm`：`28px` 高度，用于表格行内、紧凑工具栏、辅助操作。
- `lg`：`36px` 高度，用于关键确认区，但不作为后台默认尺寸。
- `icon`：与 `default` 同层级时优先使用 `32px * 32px`，不额外放大。
- 对应圆角建议与尺寸成对定义，例如 `sm / default / lg` 可采用 `8px / 10px / 10px`，避免小尺寸按钮显得过圆，同时不强求大尺寸继续放大圆角。

使用规则：

- 主按钮用于保存、确认、支付、启动生产、通过审核等关键动作。
- 次按钮用于补充操作，如取消、返回、查看规则、打开筛选。
- 危险动作必须视觉隔离，并配二次确认。
- 禁用按钮必须说明原因，不能只给灰态不给解释。
- 图标按钮必须有可访问标签或 tooltip。
- loading 态必须保留原按钮宽度，避免操作区跳动。

状态要求：

- 至少定义 `default`、`hover`、`active`、`disabled`、`loading`。
- `disabled` 不只降透明度，还要确保文字和边框可识别。
- `active` 优先通过明度、阴影或边框变化反馈，不用大幅位移动效。

Token 落地：

- 按钮颜色优先走 `component.button.*` 或语义 token，不在业务层直接写裸色。
- 按钮高度、圆角、默认字号优先复用 shared web baseline；如 `32px / 10px / 14px`。
- 按钮私有规格如 `gap`、`padding`、`icon size`、`loading spinner size` 允许在 `component.button.*` 中建立 alias 或独立 token。
- 按钮尺寸、圆角、字号不应长期只靠组件内硬编码维持。

### 9.2 Input

定位：

- 输入框用于承载结构化录入，不把复杂说明、状态解释和校验提示挤进 placeholder。

默认规格：

- Web 单行输入框默认与按钮对齐，优先复用 shared web baseline 的 `32px` 高度、`10px` 圆角、`14px` 字号。
- 输入框内容区默认单行垂直居中，避免文字偏上导致控件显得松散。
- 多行输入框不继承单行固定高度，但应沿用同一字号和圆角体系。

结构要求：

- 表单项默认由 `label`、输入控件、帮助说明、错误信息四部分组成。
- placeholder 只用于举例，不用于替代字段含义。
- 金额、比例、订单号、任务号等字段，按场景决定是否使用等宽数字。

状态要求：

- 至少定义 `default`、`hover`、`focus`、`error`、`disabled`、`read-only`。
- `focus` 优先通过边框和 `ring` 呈现，不用高饱和发光。
- `error` 在字段附近给出原因与修复路径，不只变红边框。
- `disabled` 与 `read-only` 必须视觉区分，避免用户误判为系统故障。

使用规则：

- 搜索框是输入框的场景化变体，不单独发明一套尺寸体系。
- 筛选栏内的输入框可以压缩横向宽度，但不建议低于默认高度。
- 长表单优先使用明确分组和帮助文案，不靠超长 placeholder 填补说明。

### 9.3 Tabs

定位：

- Tabs 用于同层级内容视图切换，例如“规范 / 范例”“概览 / 明细”“全部 / 待处理 / 已完成”。
- Tabs 不替代主导航；当入口承载页面级信息架构时，应升级为页面导航或侧栏导航。

默认规格：

- Web Tabs trigger 默认与基础控件共用 shared web baseline 的 `32px` 高度和 `14px` 字号。
- Tabs trigger 圆角默认与按钮保持同一体系，不再单独造一套圆角语言。
- 文案尽量控制在 2 到 6 个汉字，避免触发器宽度严重失衡。

使用规则：

- 同一组 Tabs 最好不超过 5 个；超过 5 个时优先考虑二级导航、筛选条或分段结构。
- Tabs 只切同层级内容，不切业务对象层级。
- 当前项必须有明确选中态，不能只靠极轻的底色变化。
- 切换后要保持用户的阅读上下文，不要无意义重置同页其他状态。

状态要求：

- 至少定义 `default`、`hover`、`active/current`、`focus`、`disabled`。
- `active/current` 推荐同时使用背景、文字或边框变化，确保低亮度屏幕也能识别。

### 9.4 StatusBadge

定位：

- 状态徽标用于压缩表达对象当前状态，必须服务流程判断、优先级判断和下一步动作判断。

结构要求：

- 状态徽标必须包含文字，不能只靠颜色。
- 状态文案优先短词表达，如“待审核”“处理中”“已完成”“高风险”。
- 同一页面内的状态命名应稳定，不为同义状态发明多套叫法。

推荐状态族：

- `draft`：草稿、未提交。
- `pending`：待处理、待审核、待上传。
- `processing`：AI 处理中、修图中、调度中、打款中。
- `success`：已完成、已支付、已入库、已结算。
- `warning`：即将超时、待补充、部分失败。
- `risk`：失败、拒绝、逾期、冻结、风险。
- `neutral`：已取消、已关闭、只读归档。

使用规则：

- 状态徽标不承载按钮职责；可点击状态需要额外配合菜单、筛选或详情入口。
- 列表场景优先使用紧凑状态徽标，避免把整列做成大色块。
- 同一对象如果同时存在“流程状态”和“风险状态”，要区分主状态与辅助状态，不要把两者揉进一个徽标里。

### 9.5 照片资产

- 照片缩略图必须有稳定尺寸，避免加载后跳动。
- 每张照片至少展示资产层级：底片、初修、标准精修、大师精修。
- 多选状态不能只靠边框，必须有勾选、计数或明确文字。
- 大图预览不得遮挡照片主体；操作层出现和消失要可控。
- before/after 必须标明两侧版本。

### 9.6 数据与图表

- 图表必须服务决策，不做装饰。
- 漏斗、趋势、目标达成、时间线优先；少用饼图。
- 图表必须显示单位、时间范围和口径说明。
- 颜色不能成为唯一信息载体，关键数值必须可见。
- 数据异常要能跳转到对象列表或详情。

### 9.7 下一批优先补齐组件

以下组件建议按顺序继续沉淀，并沿用 Button / Input / Tabs / StatusBadge 已经定下来的尺寸语言：

1. `Table`
2. `Drawer`
3. `Filter Bar`
4. `Empty State`
5. `Pagination`
6. `Upload`
7. `Photo Card`
8. `Form Field`

## 10. 交互与动效

- 微交互时长 150ms 到 300ms。
- 页面复杂过渡不超过 400ms。
- 动画只使用 `transform` 和 `opacity`，避免 layout shift。
- 上传、AI 处理、支付、导出等长任务使用进度、状态和任务记录。
- 用户小程序可使用 hero transition、底部 sheet、长按对比。
- PC 后台避免持续循环动画和大面积动效。
- 必须支持 `prefers-reduced-motion`。

## 11. 可访问性与响应式

- 正文文本对比度不低于 4.5:1。
- 触控目标不小于 44px。
- 表单必须有 label，错误在字段附近展示。
- 键盘焦点顺序与视觉顺序一致。
- 所有 icon-only 控件必须有 aria-label 或 tooltip。
- 移动端不得出现横向滚动。
- 固定底栏必须避开 safe area。
- 专家工作台最低按 1280px 设计，不做移动端完整功能降级。

## 12. 明确舍弃的方向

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

## 13. 实现检查清单

新增或改造 UI 前检查：

- 是否读过对应 feature packet 或回退源文档。
- 页面是否属于正确产品端。
- 业务状态是否与领域模型和契约一致。
- 是否复用 `@lpgj/lp-design` 和语义 token。
- 是否选择了正确端变体。
- 是否有 loading、empty、error、partial failure 状态。
- 主操作、次操作和危险操作是否清楚。
- 禁用状态是否解释原因。
- 照片、表格、表单、上传区是否有稳定布局。
- 小程序是否遵守 safe area 和触控目标。
- PC 后台是否支持键盘焦点和可访问标签。
- 是否避免本文件禁止的通用和低质视觉套路。
