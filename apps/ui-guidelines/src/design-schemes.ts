export type EndpointVariant = 'merchant' | 'customer' | 'expert' | 'platform' | 'growth'

export type SchemeColor = {
  role: string
  hex: string
  usage: string
}

export type SurfacePreview = {
  label: string
  value: string
  note: string
}

export type DesignScheme = {
  id: string
  name: string
  variant: EndpointVariant
  tagline: string
  summary: string
  bestFor: string[]
  colors: SchemeColor[]
  typography: {
    heading: string
    body: string
    mono: string
  }
  surfaces: SurfacePreview[]
  layout: string[]
  motion: string
  avoid: string[]
}

export const endpointLabels: Record<EndpointVariant, string> = {
  merchant: '商家后台',
  customer: '用户小程序',
  expert: '专家工作台',
  platform: '平台后台',
  growth: '增长专题',
}

export const designSchemes: DesignScheme[] = [
  {
    id: 'studio-os',
    name: 'Studio Operating System',
    variant: 'merchant',
    tagline: '影像工作室的经营操作系统',
    summary:
      '默认主设计语言。它把照片资产、生产状态、销售数据和资金结果放在同一张经营桌面上，避免普通后台模板感。',
    bestFor: ['商家后台', '相册管理', '生产工单', '二销分析', 'UI 规范基线'],
    colors: [
      { role: 'Canvas', hex: '#F7F7F4', usage: '页面背景，轻微工作室纸感' },
      { role: 'Surface', hex: '#FFFFFF', usage: '面板、表格、弹窗' },
      { role: 'Ink', hex: '#18181B', usage: '主文本、主要动作' },
      { role: 'Muted Ink', hex: '#71717A', usage: '辅助说明、元信息' },
      { role: 'Line', hex: '#D8D6CF', usage: '结构线、资产分隔' },
      { role: 'Studio Gold', hex: '#A16207', usage: '大师精修、专家背书、权益价值' },
    ],
    typography: {
      heading: 'Satoshi / Geist / Plus Jakarta Sans',
      body: '系统中文无衬线',
      mono: 'JetBrains Mono / Geist Mono',
    },
    surfaces: [
      { label: '资产墙', value: 'Raw → Standard → Master', note: '照片层级比普通卡片更重要' },
      { label: '状态轨道', value: '4 条并行管线', note: '生产进度必须可追踪' },
      { label: '经营表格', value: '44-52px 行高', note: '保持密度，不做营销卡片' },
    ],
    layout: [
      '左侧任务导航',
      '中区数据与资产墙',
      '右侧状态/下一步动作',
      '表格和分隔线优先于卡片堆叠',
    ],
    motion: '150-240ms 的轻量状态反馈；不使用循环装饰动画。',
    avoid: ['默认后台皮肤', '三等分大卡片', '大面积渐变', '把照片缩成附件'],
  },
  {
    id: 'gallery-commerce',
    name: 'Gallery Commerce',
    variant: 'customer',
    tagline: '高端相册里的无感交易',
    summary: '用户小程序方向。照片是主角，价格、套餐权益、已购状态和加购动作都服务于连续选片体验。',
    bestFor: ['用户小程序', '相册详情', '大图预览', '选片支付', '大师精修引导'],
    colors: [
      { role: 'Gallery Canvas', hex: '#FAFAF9', usage: '相册浅背景' },
      { role: 'Preview Black', hex: '#0C0A09', usage: '沉浸大图预览' },
      { role: 'Paper Surface', hex: '#FFFFFF', usage: '权益、结算、底部 sheet' },
      { role: 'Gallery Ink', hex: '#1C1917', usage: '标题和正文' },
      { role: 'Value Gold', hex: '#A16207', usage: '价格阶梯、大师权益' },
      { role: 'Purchased Green', hex: '#047857', usage: '已购、可下载' },
    ],
    typography: {
      heading: 'Plus Jakarta Sans / 系统中文标题',
      body: '系统中文无衬线',
      mono: '系统等宽数字',
    },
    surfaces: [
      { label: '照片网格', value: '2 列 / 瀑布流', note: '首屏不能被运营内容挤占' },
      { label: '底部结算栏', value: '已选 18/15', note: '数量、权益、价格同屏' },
      { label: '大师对比', value: 'Before / After', note: '付费价值必须可见' },
    ],
    layout: [
      '手机优先',
      '照片占据主要面积',
      '底部操作栏固定但避开 safe area',
      '交易提示嵌入选片流',
    ],
    motion: 'hero transition、长按对比和底部 sheet 允许使用；必须可中断、可退出。',
    avoid: ['强促销弹窗', '大红价格条', '只靠金色堆奢华', '遮挡照片主体的按钮'],
  },
  {
    id: 'retouch-console',
    name: 'Retouch Pro Console',
    variant: 'expert',
    tagline: '专业修图软件式人机协作',
    summary:
      '专家端方向。暗色画布、版本追溯、用户反馈和语义控制构成核心，不把专家工作台做成聊天机器人。',
    bestFor: ['专家工作台', '返修任务', '语义指令', '版本对比', 'AI 协作修图'],
    colors: [
      { role: 'Console Background', hex: '#111113', usage: '专家工作区背景' },
      { role: 'Canvas Surface', hex: '#18181B', usage: '中央画布' },
      { role: 'Control Panel', hex: '#202024', usage: '左右面板' },
      { role: 'Console Text', hex: '#F4F4F5', usage: '主文本' },
      { role: 'Console Muted', hex: '#A1A1AA', usage: '辅助文本' },
      { role: 'Feedback Amber', hex: '#B45309', usage: '返修反馈和警示' },
    ],
    typography: {
      heading: 'Geist / Fira Sans',
      body: '系统中文无衬线',
      mono: 'JetBrains Mono / Fira Code',
    },
    surfaces: [
      { label: '中央画布', value: '4:3 / 3:2', note: '照片判断优先于控件展示' },
      { label: '版本历史', value: 'Snapshot rail', note: '每次语义指令都可追溯' },
      { label: '语义控制', value: 'Command panel', note: '是控制台，不是聊天窗口' },
    ],
    layout: ['左侧反馈和版本', '中央画布', '右侧 AI 协作', '底部或局部对比工具'],
    motion: '画布和版本切换使用低干扰 crossfade；不使用发光扫描线和装饰粒子。',
    avoid: ['聊天式主界面', '纯黑无层次', '霓虹绿色控制台', '抢画布空间的大 AI 面板'],
  },
  {
    id: 'operations-command',
    name: 'Operations Command',
    variant: 'platform',
    tagline: '平台运营、审核、财务、风控指挥台',
    summary:
      '平台后台方向。它强调高密度、准确性、可追责，适合审核队列、资金分账、风险告警和任务调度。',
    bestFor: ['平台后台', '审核队列', '财务审核', '风控中心', '任务调度'],
    colors: [
      { role: 'Command Canvas', hex: '#F8FAFC', usage: '后台背景' },
      { role: 'Command Surface', hex: '#FFFFFF', usage: '表格、筛选、详情抽屉' },
      { role: 'Command Ink', hex: '#0F172A', usage: '主文本' },
      { role: 'Command Blue', hex: '#1E3A8A', usage: '主动作、当前定位' },
      { role: 'Command Line', hex: '#DDE3EA', usage: '表格和结构线' },
      { role: 'Risk Red', hex: '#DC2626', usage: '高风险、拒绝、冻结' },
    ],
    typography: {
      heading: 'Plus Jakarta Sans / Geist',
      body: '系统中文无衬线',
      mono: 'JetBrains Mono / 系统等宽',
    },
    surfaces: [
      { label: '审核队列', value: 'Dense table', note: '责任方和时限同屏' },
      { label: '风险分级', value: 'P0 / P1 / P2', note: '颜色必须配文字' },
      { label: '财务状态', value: '资金方向', note: '金额、冻结、打款明确' },
    ],
    layout: ['筛选区置顶', '主表格高密度', '右侧详情抽屉', '批量操作固定可见'],
    motion: '以状态刷新和行高亮为主；告警可轻微 pulse，但必须可关闭。',
    avoid: ['装饰仪表盘', '无法追责的告警卡', '颜色无文字', '大面积空白'],
  },
  {
    id: 'editorial-growth',
    name: 'Editorial Growth',
    variant: 'growth',
    tagline: '影像编辑感的数据故事',
    summary:
      '增长和品牌专题方向。它用照片、数据故事和非对称版式讲清二销 ROI、大师精修价值和策略复盘。',
    bestFor: ['增长分析专题', '商家复盘页', '大师精修价值展示', '品牌介绍', '策略汇报'],
    colors: [
      { role: 'Editorial Canvas', hex: '#F4F1EA', usage: '专题背景' },
      { role: 'Editorial Surface', hex: '#FFFDF8', usage: '故事面板' },
      { role: 'Editorial Ink', hex: '#171412', usage: '主文本' },
      { role: 'Sepia Accent', hex: '#7A4E1D', usage: '重点数据和章节标记' },
      { role: 'Soft Line', hex: '#D8CBBB', usage: '版式分隔' },
      { role: 'Deep Photo', hex: '#241C18', usage: '照片叠层和封面文字' },
    ],
    typography: {
      heading: 'Satoshi / Editorial display fallback',
      body: '系统中文无衬线',
      mono: 'JetBrains Mono / 系统等宽',
    },
    surfaces: [
      { label: '数据故事', value: 'ROI + Photo', note: '照片和指标一起讲结论' },
      { label: '热力墙', value: '停留 / 收藏', note: '展示审美偏好' },
      { label: '专题章节', value: 'Asymmetric', note: '只用于低频专题' },
    ],
    layout: ['非对称网格', '大照片和数据并置', '章节化叙事', '不承载高频审核或批量操作'],
    motion: '允许 240-360ms 的章节进入和照片轻微位移；必须尊重 reduced motion。',
    avoid: ['把专题风格扩散到后台', '过度杂志化导致不可操作', '无数据来源的夸张结论'],
  },
]

export const defaultScheme = designSchemes[0]
