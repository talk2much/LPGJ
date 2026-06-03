import { type EndpointVariant, endpointLabels } from './design-schemes'

export type SharedSpec = {
  id: string
  title: string
  summary: string
  bullets: string[]
}

export type EndpointSpec = {
  id: EndpointVariant
  title: string
  theme: string
  summary: string
  relatedApps: string[]
  sharedSpecIds: string[]
  rules: string[]
}

export type EndpointFamily = {
  id: string
  title: string
  summary: string
  endpoints: EndpointVariant[]
}

export type StatusTone = 'processing' | 'success' | 'warning' | 'risk' | 'neutral'

export const endpointFamilies: EndpointFamily[] = [
  {
    id: 'production',
    title: '生产与经营工作台',
    summary: '围绕订单、资产、修图和经营协同的高频工作端，强调流程追踪与操作密度。',
    endpoints: ['merchant', 'expert'],
  },
  {
    id: 'transaction',
    title: '交易与服务触点',
    summary: '直接服务用户选片、付费和交付体验，优先保证照片展示、价格透明和操作连续性。',
    endpoints: ['customer'],
  },
  {
    id: 'governance',
    title: '平台治理与增长表达',
    summary: '面向审核、风控、财务及低频品牌专题，强调可追责结构与结论表达。',
    endpoints: ['platform', 'growth'],
  },
]

export const sharedSpecs: Record<string, SharedSpec> = {
  'shared-density': {
    id: 'shared-density',
    title: '信息密度与结构层级',
    summary: '旅拍管家的界面优先帮助角色做判断与推进，而不是堆积装饰性模块。',
    bullets: [
      '高频后台优先使用列表、表格、结构线和状态栏，不默认切成三等分营销卡片。',
      '同一屏优先呈现“当前状态、核心对象、下一步动作”，减少来回跳页确认。',
      '移动端把最关键的照片、价格和确认动作压进首屏，次级说明放入可折叠区域。',
      '专题表达允许更强叙事感，但不能牺牲信息来源、指标口径和结论可验证性。',
    ],
  },
  'shared-state': {
    id: 'shared-state',
    title: '状态反馈与禁用文案',
    summary: '所有关键状态都要让用户知道“发生了什么、为什么、下一步是什么”。',
    bullets: [
      '状态不能只靠颜色区分，必须同时提供可读的中文文案。',
      '按钮禁用时尽量给出明确原因，例如还缺照片、还缺审核人或还未满足套餐条件。',
      '高风险操作使用显式警示色和二次确认，成功状态使用稳定、克制的正向反馈。',
      '处理中的异步动作优先短反馈和就地更新，避免全屏遮挡式 loading。',
    ],
  },
  'shared-photo-assets': {
    id: 'shared-photo-assets',
    title: '照片资产层级',
    summary: '原片、精修、大师精修是业务中的核心资产语义，需要在多个端保持一致。',
    bullets: [
      '原片、标准精修、大师精修必须能被一眼区分，并支持在任务流里追踪流转状态。',
      '涉及价值提升时优先使用照片对比、权益说明和数量关系，而不是泛化营销话术。',
      '照片预览场景避免被浮层和操作按钮遮挡主体，必要动作使用边缘吸附布局。',
      '导出、下载、返修和版本切换都要保留当前资产层级信息，避免误操作。',
    ],
  },
  'shared-value': {
    id: 'shared-value',
    title: '价值表达与商业信息',
    summary: '价格、权益与转化信息需要真实、克制、可核对，不做情绪化促销包装。',
    bullets: [
      '套餐内数量、超额数量、单价和待支付金额要同屏可见，避免隐藏计算逻辑。',
      '大师精修等高价值服务要结合 before/after、专家说明和收益结果展示价值。',
      '后台经营视图更关注收入、ROI、待结算和可提现等经营指标，不做大促样式。',
      '专题或复盘页必须标注指标口径与时间范围，避免只报喜不报因。',
    ],
  },
}

export const endpointSpecs: Record<EndpointVariant, EndpointSpec> = {
  merchant: {
    id: 'merchant',
    title: endpointLabels.merchant,
    theme: 'Studio Operating System',
    summary:
      '商家后台是旅拍业务的日常操作中枢，要同时承载订单推进、照片资产流转、二销判断和财务视角。',
    relatedApps: ['apps/admin-web', '商家经营工作台', '照片资产与工单流'],
    sharedSpecIds: ['shared-density', 'shared-state', 'shared-photo-assets', 'shared-value'],
    rules: [
      '表格、队列和状态轨道优先于大卡片运营版式。',
      '经营指标必须和任务状态、资产数量形成可联动判断。',
      '大师精修价值使用金色强调，但主操作仍保持克制、稳定。',
      '右侧详情或下一步动作区应帮助商家快速推进任务。',
    ],
  },
  customer: {
    id: 'customer',
    title: endpointLabels.customer,
    theme: 'Gallery Commerce',
    summary: '用户小程序围绕看图、选片、支付和交付，界面需要把照片价值与交易确定性压缩到最短路径。',
    relatedApps: ['apps/user-miniapp', '相册详情', '选片支付流程'],
    sharedSpecIds: ['shared-state', 'shared-photo-assets', 'shared-value'],
    rules: [
      '照片必须占主视区，交互层避免遮挡主体构图。',
      '价格、权益和超额数量要在确认前充分透明。',
      '关键动作集中在底部确认区，保证单手可达。',
      '沉浸式预览可以更强氛围，但始终保留退出路径。',
    ],
  },
  expert: {
    id: 'expert',
    title: endpointLabels.expert,
    theme: 'Retouch Pro Console',
    summary:
      '专家工作台服务于修图判断、返修沟通和版本追溯，核心目标是让画布和语义指令协作得更顺畅。',
    relatedApps: ['apps/merchant-desktop', '专家修图控制台', '版本与返修流'],
    sharedSpecIds: ['shared-density', 'shared-state', 'shared-photo-assets'],
    rules: [
      '画布优先级高于聊天感和装饰感，AI 入口不能抢占主工作区。',
      '版本历史、用户反馈和当前指令要能并列查看。',
      '深色界面需要层次，不使用纯黑吞没信息。',
      '返修、拒绝和风险信息使用明确但不过载的提示方式。',
    ],
  },
  platform: {
    id: 'platform',
    title: endpointLabels.platform,
    theme: 'Operations Command',
    summary: '平台后台承担审核、风控、财务与任务调度，需要强化责任归属、时限和处理后审计能力。',
    relatedApps: ['apps/admin-web', '平台审核台', '风控与财务视图'],
    sharedSpecIds: ['shared-density', 'shared-state', 'shared-value'],
    rules: [
      '队列密度优先，筛选、责任方和处理时限应同屏出现。',
      '高风险动作必须有文字、颜色和确认流程的三重表达。',
      '金额和资金方向要完整展示，避免只有结果没有上下文。',
      '告警不应遮挡工作流，处理记录需要可追溯。',
    ],
  },
  growth: {
    id: 'growth',
    title: endpointLabels.growth,
    theme: 'Editorial Growth',
    summary: '增长专题用于讲清旅拍业务价值、策略成果和照片审美偏好，适合低频但高表达力的内容容器。',
    relatedApps: ['apps/ui-guidelines', '增长复盘专题', '品牌与策略展示'],
    sharedSpecIds: ['shared-photo-assets', 'shared-value'],
    rules: [
      '先给结论，再用照片、数据和案例支撑结论。',
      '允许更强版式与章节感，但不借用后台的高频操作模式。',
      '每个亮点都应有指标来源、时间范围或样本背景。',
      '专题风格不能反向污染后台或移动端常规界面。',
    ],
  },
}

export const endpointDescriptions: Record<EndpointVariant, string> = {
  merchant: '展示商家经营工作台的高密度规范，强调订单、照片资产和经营动作同屏联动。',
  customer: '展示用户选片与支付触点的规范，强调照片优先、价格透明和移动端连续操作。',
  expert: '展示专家修图控制台的规范，强调画布优先、版本追溯和语义协作。',
  platform: '展示平台审核与风控指挥台的规范，强调责任归属、时限和处理闭环。',
  growth: '展示增长专题与复盘页的规范，强调故事结构、照片证据和经营结论表达。',
}

export const photoSeeds = [
  'lpgj-dali-lake',
  'lpgj-sunset-dress',
  'lpgj-ancient-town',
  'lpgj-seaside-vow',
  'lpgj-window-light',
  'lpgj-mountain-wind',
]

export const statusSamples: Array<[StatusTone, string]> = [
  ['processing', '待上传'],
  ['processing', '修图中'],
  ['warning', '待确认 18/15'],
  ['success', '已完成'],
  ['success', '已同步'],
  ['warning', '待审核'],
  ['risk', '高风险'],
  ['risk', '返修 x1'],
]
