type PlatformKey =
  | 'merchant'
  | 'platform'
  | 'user-miniapp'
  | 'merchant-miniapp'
  | 'expert-workbench'

type PlatformCard = {
  backgroundSrc: string
  id: PlatformKey
  title: string
  subtitle: string
  description: string
  status: '可进入' | '规划中'
  route?: string
  visualLabel: string
}

type UploadQueueItem = {
  error?: string
  id: string
  name: string
  progress: number
  status: 'uploaded' | 'failed'
}

type PhotoAsset = {
  assetTypeLabel: string
  heat: number
  id: string
  name: string
  statusLabel: string
  thumbnailSrc: string
}

type MerchantOrder = {
  albumName: string
  customerName: string
  id: string
  plannedRawCount: number
  requiredMasterCandidates: number
  status: string
  title: string
}

type MerchantWorkspaceState = {
  analytics: {
    addOnRevenue: number
    availableAssets: number
    roi: number
  }
  order: MerchantOrder
  phase: 'upload' | 'production' | 'ready'
  photos: PhotoAsset[]
  selectedCandidateIds: string[]
  settingsDirty: boolean
  salesDirty: boolean
  uploads: UploadQueueItem[]
}

type WithdrawalAudit = {
  amount: string
  applicant: string
  id: string
  reason?: string
  status: '待审核' | '已通过' | '已拒绝'
}

type PlatformManagementState = {
  activeTaskExpert: string
  configDirty: boolean
  riskDrawerOpen: boolean
  scheduleNotice?: string
  selectedWithdrawalId?: string
  withdrawalDecision: 'approve' | 'reject' | ''
  withdrawalReason: string
  withdrawals: WithdrawalAudit[]
}

type DemoState = {
  merchant: MerchantWorkspaceState
  platform: PlatformManagementState
}

type DemoAction =
  | { type: 'approve-withdrawal'; withdrawalId: string }
  | { type: 'force-complete-task' }
  | { type: 'mark-merchant-settings-dirty' }
  | { type: 'mark-platform-config-dirty' }
  | { type: 'mark-sales-dirty' }
  | { type: 'reject-withdrawal'; reason: string; withdrawalId: string }
  | { type: 'reschedule-task' }
  | { type: 'retry-upload'; uploadId: string }
  | { type: 'save-merchant-settings' }
  | { type: 'save-platform-config' }
  | { type: 'save-sales-strategy' }
  | { type: 'select-withdrawal'; withdrawalId?: string }
  | { type: 'set-withdrawal-decision'; decision: 'approve' | 'reject' | '' }
  | { type: 'set-withdrawal-reason'; reason: string }
  | { type: 'swap-task-expert'; expertName: string }
  | { type: 'toggle-candidate'; photoId: string }
  | { type: 'toggle-risk-drawer'; open: boolean }
  | { type: 'launch-production' }
  | { type: 'reset-demo' }

export type {
  DemoAction,
  DemoState,
  MerchantOrder,
  MerchantWorkspaceState,
  PhotoAsset,
  PlatformCard,
  PlatformKey,
  PlatformManagementState,
  UploadQueueItem,
  WithdrawalAudit,
}
