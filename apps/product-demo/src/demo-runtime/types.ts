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

type ExpertProfile = {
  id: string
  name: string
  specialty: string
  description: string
}

type SuggestionItem = {
  id: string
  name: string
  description: string
  reason: string
  expertId: string
  type: '修复' | '风格' | '光影' | '细节'
}

type TaskPhase = 'analyzing' | 'scene-expert-selection' | 'suggestion-generation' | 'result-viewing'

type Stroke = {
  brushSize: number
  points: Array<{ x: number; y: number }>
}

type MaskData = {
  width: number
  height: number
  strokes: Stroke[]
  previewUrl?: string
}

type VersionNode = {
  label: string
  version: number
  customInstruction?: string
  selectedExpertIds?: string[]
  selectedSuggestionIds?: string[]
  maskData?: MaskData | null
  maskInstruction?: string
}

type ExpertTask = {
  albumName: string
  customerName: string
  deadline: string
  id: string
  instruction: string
  merchantName: string
  merchantNotes: string
  photoCount: number
  photos: { id: string; name: string; thumbnailSrc: string }[]
  status: '待认领' | '处理中' | '已完成'
  // master-retouching fields
  currentVersion: number
  recognizedScene: string
  selectedExpertIds: string[]
  selectedSuggestionIds: string[]
  taskPhase: TaskPhase
  versionHistory: VersionNode[]
  viewMode: 'original' | 'retouched' | 'compare'
}

type ExpertWorkspaceState = {
  activeTaskId?: string
  tasks: ExpertTask[]
}

type DemoState = {
  expert: ExpertWorkspaceState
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
  | { type: 'back-to-expert-hall' }
  | { type: 'claim-expert-task'; taskId: string }
  | { type: 'expert-deliver'; taskId: string }
  | { type: 'expert-full-reset'; taskId: string }
  | { type: 'expert-redo'; taskId: string }
  | { type: 'expert-retouch-again'; taskId: string }
  | { type: 'expert-start-processing'; taskId: string }
  | { type: 'expert-start-retouch'; taskId: string }
  | { type: 'expert-toggle-suggestion'; suggestionId: string; taskId: string }
  | { type: 'expert-undo'; taskId: string }
  | { type: 'select-expert-task'; taskId: string }
  | { type: 'submit-expert-task'; taskId: string }
  | { type: 'toggle-candidate'; photoId: string }
  | { type: 'toggle-expert-selection'; expertId: string; taskId: string }
  | { type: 'toggle-risk-drawer'; open: boolean }
  | { type: 'launch-production' }
  | { type: 'reset-demo' }
  | { type: 'set-expert-view-mode'; taskId: string; viewMode: 'original' | 'retouched' | 'compare' }
  | { type: 'update-expert-instruction'; instruction: string; taskId: string }

export type {
  DemoAction,
  DemoState,
  ExpertProfile,
  ExpertTask,
  ExpertWorkspaceState,
  MaskData,
  MerchantOrder,
  MerchantWorkspaceState,
  PhotoAsset,
  PlatformCard,
  PlatformKey,
  PlatformManagementState,
  Stroke,
  SuggestionItem,
  TaskPhase,
  UploadQueueItem,
  VersionNode,
  WithdrawalAudit,
}
