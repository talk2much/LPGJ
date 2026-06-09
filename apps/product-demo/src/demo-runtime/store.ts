import { initialDemoState } from '../fixtures/platform-prototypes'
import type { DemoAction, DemoState } from './types'

const cloneInitialState = (): DemoState => structuredClone(initialDemoState)

function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'approve-withdrawal':
      return {
        ...state,
        platform: {
          ...state.platform,
          selectedWithdrawalId: undefined,
          withdrawalDecision: '',
          withdrawalReason: '',
          withdrawals: state.platform.withdrawals.map((withdrawal) =>
            withdrawal.id === action.withdrawalId
              ? { ...withdrawal, reason: '平台财务审核通过', status: '已通过' }
              : withdrawal,
          ),
        },
      }

    case 'force-complete-task':
      return {
        ...state,
        platform: {
          ...state.platform,
          scheduleNotice: '任务已强制完成，系统已记录人工确认',
        },
      }

    case 'launch-production':
      return {
        ...state,
        merchant: {
          ...state.merchant,
          phase: 'production',
          photos: state.merchant.photos.map((photo) => ({
            ...photo,
            statusLabel: '处理中',
          })),
        },
      }

    case 'mark-merchant-settings-dirty':
      return {
        ...state,
        merchant: {
          ...state.merchant,
          settingsDirty: true,
        },
      }

    case 'mark-platform-config-dirty':
      return {
        ...state,
        platform: {
          ...state.platform,
          configDirty: true,
        },
      }

    case 'mark-sales-dirty':
      return {
        ...state,
        merchant: {
          ...state.merchant,
          salesDirty: true,
        },
      }

    case 'reject-withdrawal':
      return {
        ...state,
        platform: {
          ...state.platform,
          selectedWithdrawalId: undefined,
          withdrawalDecision: '',
          withdrawalReason: '',
          withdrawals: state.platform.withdrawals.map((withdrawal) =>
            withdrawal.id === action.withdrawalId
              ? { ...withdrawal, reason: action.reason, status: '已拒绝' }
              : withdrawal,
          ),
        },
      }

    case 'reset-demo':
      return cloneInitialState()

    case 'reschedule-task':
      return {
        ...state,
        platform: {
          ...state.platform,
          scheduleNotice: '已重新调度到明日 10:00，商家和专家已收到通知',
        },
      }

    case 'retry-upload':
      return {
        ...state,
        merchant: {
          ...state.merchant,
          uploads: state.merchant.uploads.map((item) =>
            item.id === action.uploadId
              ? { ...item, error: undefined, progress: 100, status: 'uploaded' }
              : item,
          ),
        },
      }

    case 'save-merchant-settings':
      return {
        ...state,
        merchant: {
          ...state.merchant,
          settingsDirty: false,
        },
      }

    case 'save-platform-config':
      return {
        ...state,
        platform: {
          ...state.platform,
          configDirty: false,
        },
      }

    case 'save-sales-strategy':
      return {
        ...state,
        merchant: {
          ...state.merchant,
          salesDirty: false,
        },
      }

    case 'select-withdrawal':
      return {
        ...state,
        platform: {
          ...state.platform,
          selectedWithdrawalId: action.withdrawalId,
          withdrawalDecision: '',
          withdrawalReason: '',
        },
      }

    case 'set-withdrawal-decision':
      return {
        ...state,
        platform: {
          ...state.platform,
          withdrawalDecision: action.decision,
        },
      }

    case 'set-withdrawal-reason':
      return {
        ...state,
        platform: {
          ...state.platform,
          withdrawalReason: action.reason,
        },
      }

    case 'swap-task-expert':
      return {
        ...state,
        platform: {
          ...state.platform,
          activeTaskExpert: action.expertName,
          scheduleNotice: `已更换专家为 ${action.expertName}`,
        },
      }

    case 'toggle-candidate': {
      const selected = state.merchant.selectedCandidateIds
      const nextSelected = selected.includes(action.photoId)
        ? selected.filter((photoId) => photoId !== action.photoId)
        : [...selected, action.photoId]

      return {
        ...state,
        merchant: {
          ...state.merchant,
          selectedCandidateIds: nextSelected,
        },
      }
    }

    case 'toggle-risk-drawer':
      return {
        ...state,
        platform: {
          ...state.platform,
          riskDrawerOpen: action.open,
        },
      }
  }
}

export { cloneInitialState, demoReducer }
