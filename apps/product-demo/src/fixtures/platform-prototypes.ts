import expertWorkbenchBackground from '../assets/overview-card-backgrounds/expert-workbench.png'
import merchantMiniappBackground from '../assets/overview-card-backgrounds/merchant-miniapp.png'
import merchantBackground from '../assets/overview-card-backgrounds/merchant.png'
import platformBackground from '../assets/overview-card-backgrounds/platform.png'
import userMiniappBackground from '../assets/overview-card-backgrounds/user-miniapp.png'
import type { DemoState, PlatformCard } from '../demo-runtime/types'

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
    status: '规划中',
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

const initialDemoState: DemoState = {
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
