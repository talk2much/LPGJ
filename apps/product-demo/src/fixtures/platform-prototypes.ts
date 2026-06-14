import expertWorkbenchBackground from '../assets/overview-card-backgrounds/expert-workbench.png'
import merchantMiniappBackground from '../assets/overview-card-backgrounds/merchant-miniapp.png'
import merchantBackground from '../assets/overview-card-backgrounds/merchant.png'
import platformBackground from '../assets/overview-card-backgrounds/platform.png'
import userMiniappBackground from '../assets/overview-card-backgrounds/user-miniapp.png'
import type { DemoState, ExpertProfile, ExpertTask, PlatformCard, SuggestionItem } from '../demo-runtime/types'

const platformCards: PlatformCard[] = [
  {
    backgroundSrc: merchantBackground,
    description: '商家日常经营、订单生产、二销、财务和设置的一体化后台。',
    id: 'merchant',
    route: '/merchant/overview',
    status: '可进入',
    subtitle: 'merchant-desktop / Web 原型',
    title: '商家工作台',
    visualLabel: '门店经营中枢',
  },
  {
    backgroundSrc: platformBackground,
    description: '平台运营、商户 / 专家治理、销售、财务审核和风控的管理后台。',
    id: 'platform',
    route: '/platform/operations',
    status: '可进入',
    subtitle: 'admin-web',
    title: '平台 Web 管理',
    visualLabel: '平台运营驾驶舱',
  },
  {
    backgroundSrc: userMiniappBackground,
    description: '面向旅拍用户的下单、选片、加购、交付和售后入口。',
    id: 'user-miniapp',
    status: '规划中',
    subtitle: 'user-miniapp',
    title: '用户小程序',
    visualLabel: '客户旅程端',
  },
  {
    backgroundSrc: merchantMiniappBackground,
    description: '商家移动端轻量处理订单、上传素材和查看通知。',
    id: 'merchant-miniapp',
    status: '规划中',
    subtitle: 'merchant-miniapp',
    title: '商家小程序',
    visualLabel: '移动协作端',
  },
  {
    backgroundSrc: expertWorkbenchBackground,
    description: '专家接单、修图、质检反馈和交付协同的工作入口。',
    id: 'expert-workbench',
    route: '/expert/tasks',
    status: '可进入',
    subtitle: 'expert-workbench',
    title: '专家工作台',
    visualLabel: '专家生产端',
  },
]

function makePhotoThumbnail(id: string, label: string, accent: string) {
  const encoded = encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="112" viewBox="0 0 160 112">
      <defs>
        <linearGradient id="g-${id}" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#f7f2e8" offset="0" />
          <stop stop-color="${accent}" offset="1" />
        </linearGradient>
      </defs>
      <rect width="160" height="112" rx="8" fill="url(#g-${id})" />
      <circle cx="128" cy="28" r="14" fill="rgba(255,255,255,.7)" />
      <path d="M0 90 L34 54 L58 74 L87 40 L160 92 L160 112 L0 112Z" fill="rgba(25,35,55,.42)" />
      <text x="14" y="24" font-size="13" font-family="Arial" fill="#1f2937">${label}</text>
    </svg>
  `)

  return `data:image/svg+xml,${encoded}`
}

const mockExperts: ExpertProfile[] = [
  { id: 'exp-1', name: '人像精修专家', specialty: '人像', description: '擅长肤色处理、面部光影优化与五官细节增强' },
  { id: 'exp-2', name: '风光调色专家', specialty: '风光', description: '擅长自然风光色彩还原、天空增强与季节感塑造' },
  { id: 'exp-3', name: '通用美学专家', specialty: '通用', description: '擅长整体氛围营造、构图优化与风格化处理' },
]

const mockSuggestions: SuggestionItem[] = [
  { id: 'sug-1', name: '提亮面部', description: '提升面部亮度并柔化高光过渡', reason: '人物面部曝光不足，暗部细节丢失', expertId: 'exp-1', type: '光影' },
  { id: 'sug-2', name: '肤色均匀', description: '统一面部肤色并去除局部偏色', reason: '额头与脸颊色温不一致', expertId: 'exp-1', type: '修复' },
  { id: 'sug-3', name: '眼神光增强', description: '增加瞳孔高光点使眼睛更有神', reason: '原始眼神光较弱，人物不够生动', expertId: 'exp-1', type: '细节' },
  { id: 'sug-4', name: '雪山对比度', description: '增强雪山山脊明暗对比', reason: '远山层次感不足，缺乏立体感', expertId: 'exp-2', type: '风格' },
  { id: 'sug-5', name: '天空去灰', description: '降低天空灰度，增加通透感', reason: '高海拔拍摄天空偏灰，蓝调不足', expertId: 'exp-2', type: '光影' },
  { id: 'sug-6', name: '整体暖调', description: '将全局色调向暖色系偏移 10%', reason: '雪山冷色调过重，需要平衡画面温度', expertId: 'exp-3', type: '风格' },
  { id: 'sug-7', name: '构图微调', description: '轻微旋转矫正水平线并优化裁剪', reason: '画面存在约 1.5° 倾斜，水平线不够平直', expertId: 'exp-3', type: '细节' },
]

const expertTasks: ExpertTask[] = [
  {
    albumName: '丽江雪山旅拍精选',
    customerName: '陈小姐',
    deadline: '2026-06-12 18:00',
    id: 'expert-task-001',
    instruction: '',
    recognizedScene: '人像 · 风光',
    merchantName: '丽江云上旅拍',
    merchantNotes: '新娘喜欢暖色调，背景雪山要突出，人物肤色保持自然，不需要过度磨皮。',
    photoCount: 12,
    photos: [
      { id: 'ep-001', name: 'DSC_0103', thumbnailSrc: makePhotoThumbnail('ep1', 'DSC_0103', '#d4a574') },
      { id: 'ep-002', name: 'DSC_0118', thumbnailSrc: makePhotoThumbnail('ep2', 'DSC_0118', '#c4b5a5') },
      { id: 'ep-003', name: 'DSC_0124', thumbnailSrc: makePhotoThumbnail('ep3', 'DSC_0124', '#b8c9d4') },
      { id: 'ep-004', name: 'DSC_0140', thumbnailSrc: makePhotoThumbnail('ep4', 'DSC_0140', '#a4b8c4') },
    ],
    status: '待认领',
    currentVersion: 0,
    selectedExpertIds: [],
    selectedSuggestionIds: [],
    taskPhase: 'scene-expert-selection',
    versionHistory: [{ label: '原始图', version: 0 }],
    viewMode: 'original',
  },
  {
    albumName: '大理洱海婚纱旅拍',
    customerName: '王先生',
    deadline: '2026-06-11 12:00',
    id: 'expert-task-002',
    instruction: '天空加一点粉色晚霞氛围',
    recognizedScene: '人像 · 风光',
    merchantName: '大理海岸影像',
    merchantNotes: '拍摄当天天气偏阴，需要后期增强光线感。客人偏好梦幻风格，天空和水面做柔化处理。',
    photoCount: 8,
    photos: [
      { id: 'ep-005', name: 'DSC_0201', thumbnailSrc: makePhotoThumbnail('ep5', 'DSC_0201', '#8db4c8') },
      { id: 'ep-006', name: 'DSC_0215', thumbnailSrc: makePhotoThumbnail('ep6', 'DSC_0215', '#c8b896') },
      { id: 'ep-007', name: 'DSC_0220', thumbnailSrc: makePhotoThumbnail('ep7', 'DSC_0220', '#a4b8b4') },
    ],
    status: '处理中',
    currentVersion: 1,
    selectedExpertIds: ['exp-1', 'exp-2'],
    selectedSuggestionIds: ['sug-4', 'sug-5'],
    taskPhase: 'result-viewing',
    versionHistory: [
      { label: '原始图', version: 0 },
      { label: '第1轮精修', version: 1, selectedExpertIds: ['exp-1', 'exp-2'], selectedSuggestionIds: ['sug-4', 'sug-5'], customInstruction: '天空加一点粉色晚霞氛围' },
    ],
    viewMode: 'retouched',
  },
  {
    albumName: '香格里拉藏式旅拍',
    customerName: '李女士',
    deadline: '2026-06-10 20:00',
    id: 'expert-task-003',
    instruction: '已完成全部精修，色调统一为藏式暖色系，人物与背景层次分明',
    recognizedScene: '人像 · 风光',
    merchantName: '香格里拉映像工坊',
    merchantNotes: '藏式服饰色彩浓郁，需要保留传统纹样细节。背景经幡和寺庙不可过度虚化。',
    photoCount: 15,
    photos: [
      { id: 'ep-008', name: 'DSC_0305', thumbnailSrc: makePhotoThumbnail('ep8', 'DSC_0305', '#b4846c') },
      { id: 'ep-009', name: 'DSC_0312', thumbnailSrc: makePhotoThumbnail('ep9', 'DSC_0312', '#c49a7c') },
      { id: 'ep-010', name: 'DSC_0330', thumbnailSrc: makePhotoThumbnail('ep10', 'DSC_0330', '#a4886c') },
    ],
    status: '已完成',
    currentVersion: 2,
    selectedExpertIds: ['exp-1', 'exp-2', 'exp-3'],
    selectedSuggestionIds: ['sug-1', 'sug-2', 'sug-3', 'sug-4', 'sug-5', 'sug-6'],
    taskPhase: 'result-viewing',
    versionHistory: [
      { label: '原始图', version: 0 },
      { label: '第1轮精修', version: 1, selectedExpertIds: ['exp-1', 'exp-2'], selectedSuggestionIds: ['sug-1', 'sug-2', 'sug-5'], customInstruction: '先做基础修复和光影调整' },
      { label: '第2轮精修（定稿）', version: 2, selectedExpertIds: ['exp-1', 'exp-2', 'exp-3'], selectedSuggestionIds: ['sug-1', 'sug-2', 'sug-3', 'sug-4', 'sug-5', 'sug-6'], customInstruction: '色调统一为藏式暖色系，人物与背景层次分明' },
    ],
    viewMode: 'compare',
  },
]

export { mockExperts, mockSuggestions }

const initialDemoState: DemoState = {
  expert: {
    activeTaskId: undefined,
    tasks: expertTasks,
  },
  merchant: {
    analytics: {
      addOnRevenue: 8640,
      availableAssets: 8,
      roi: 2.8,
    },
    order: {
      albumName: '雪山旅拍精选相册',
      customerName: '陈小姐',
      id: 'order-lijiang-001',
      plannedRawCount: 12,
      requiredMasterCandidates: 2,
      status: '待生产',
      title: '丽江雪山旅拍',
    },
    phase: 'upload',
    photos: [
      {
        assetTypeLabel: '候选',
        heat: 96,
        id: 'photo-001',
        name: 'DSC_0001',
        statusLabel: '待选候选',
        thumbnailSrc: makePhotoThumbnail('p1', 'DSC_0001', '#9dc7b8'),
      },
      {
        assetTypeLabel: '候选',
        heat: 88,
        id: 'photo-002',
        name: 'DSC_0002',
        statusLabel: '待选候选',
        thumbnailSrc: makePhotoThumbnail('p2', 'DSC_0002', '#d8b56d'),
      },
      {
        assetTypeLabel: '标准精修',
        heat: 73,
        id: 'photo-003',
        name: 'DSC_0003',
        statusLabel: '可分流',
        thumbnailSrc: makePhotoThumbnail('p3', 'DSC_0003', '#b9a7d8'),
      },
      {
        assetTypeLabel: '标准精修',
        heat: 66,
        id: 'photo-004',
        name: 'DSC_0004',
        statusLabel: '可分流',
        thumbnailSrc: makePhotoThumbnail('p4', 'DSC_0004', '#86a6c8'),
      },
    ],
    salesDirty: false,
    selectedCandidateIds: [],
    settingsDirty: false,
    uploads: [
      {
        id: 'upload-001',
        name: 'DSC_0001.RAW',
        progress: 100,
        status: 'uploaded',
      },
      {
        id: 'upload-006',
        name: 'DSC_0006.RAW',
        error: '网络中断，等待重试',
        progress: 42,
        status: 'failed',
      },
      {
        id: 'upload-012',
        name: 'DSC_0012.RAW',
        progress: 100,
        status: 'uploaded',
      },
    ],
  },
  platform: {
    activeTaskExpert: '王工',
    configDirty: false,
    riskDrawerOpen: false,
    scheduleNotice: undefined,
    selectedWithdrawalId: undefined,
    withdrawalDecision: '',
    withdrawalReason: '',
    withdrawals: [
      {
        amount: '¥18,240',
        applicant: '丽江云上旅拍',
        id: 'WD-20260609-01',
        status: '待审核',
      },
      {
        amount: '¥9,680',
        applicant: '大理海岸影像',
        id: 'WD-20260609-02',
        status: '待审核',
      },
    ],
  },
}

export { initialDemoState, platformCards }
