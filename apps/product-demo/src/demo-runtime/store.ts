import { initialDemoState } from '../fixtures/platform-prototypes'
import type { DemoAction, DemoState } from './types'

const cloneInitialState = (): DemoState => structuredClone(initialDemoState)

function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'back-to-expert-hall':
      return {
        ...state,
        expert: {
          ...state.expert,
          activeTaskId: undefined,
        },
      }

    case 'claim-expert-task':
      return {
        ...state,
        expert: {
          ...state.expert,
          activeTaskId: action.taskId,
          tasks: state.expert.tasks.map((task) =>
            task.id === action.taskId ? { ...task, status: '处理中' as const } : task,
          ),
        },
      }

    case 'select-expert-task':
      return {
        ...state,
        expert: {
          ...state.expert,
          activeTaskId: action.taskId,
        },
      }

    case 'submit-expert-task':
      return {
        ...state,
        expert: {
          activeTaskId: undefined,
          tasks: state.expert.tasks.map((task) =>
            task.id === action.taskId ? { ...task, status: '已完成' as const } : task,
          ),
        },
      }

    case 'update-expert-instruction':
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) =>
            task.id === action.taskId ? { ...task, instruction: action.instruction } : task,
          ),
        },
      }

    case 'toggle-expert-selection':
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) => {
            if (task.id !== action.taskId) return task
            const selected = task.selectedExpertIds.includes(action.expertId)
              ? task.selectedExpertIds.filter((id) => id !== action.expertId)
              : task.selectedExpertIds.length < 3
                ? [...task.selectedExpertIds, action.expertId]
                : task.selectedExpertIds
            return { ...task, selectedExpertIds: selected }
          }),
        },
      }

    case 'expert-start-processing':
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) =>
            task.id === action.taskId ? { ...task, taskPhase: 'suggestion-generation' as const } : task,
          ),
        },
      }

    case 'expert-toggle-suggestion':
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) => {
            if (task.id !== action.taskId) return task
            const selected = task.selectedSuggestionIds.includes(action.suggestionId)
              ? task.selectedSuggestionIds.filter((id) => id !== action.suggestionId)
              : [...task.selectedSuggestionIds, action.suggestionId]
            return { ...task, selectedSuggestionIds: selected }
          }),
        },
      }

    case 'expert-start-retouch': {
      const newVersion = (task: typeof state.expert.tasks[number]) => {
        // Truncate redo tail if user had undone before starting new round
        const truncated = task.versionHistory.slice(0, task.currentVersion + 1)
        const next = truncated.length
        return {
          ...task,
          currentVersion: next,
          taskPhase: 'result-viewing' as const,
          viewMode: 'retouched' as const,
          versionHistory: [
            ...truncated,
            {
              label: `第${next}轮精修`,
              version: next,
              customInstruction: task.instruction || undefined,
              selectedExpertIds: task.selectedExpertIds.length > 0 ? [...task.selectedExpertIds] : undefined,
              selectedSuggestionIds: task.selectedSuggestionIds.length > 0 ? [...task.selectedSuggestionIds] : undefined,
            },
          ],
        }
      }
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) =>
            task.id === action.taskId ? newVersion(task) : task,
          ),
        },
      }
    }

    case 'expert-deliver':
      return {
        ...state,
        expert: {
          activeTaskId: undefined,
          tasks: state.expert.tasks.map((task) =>
            task.id === action.taskId
              ? {
                  ...task,
                  status: '已完成' as const,
                  taskPhase: 'result-viewing' as const,
                  versionHistory: task.versionHistory.map((v, i) =>
                    i === task.versionHistory.length - 1
                      ? { ...v, label: `${v.label}（定稿）` }
                      : v,
                  ),
                }
              : task,
          ),
        },
      }

    case 'expert-full-reset':
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) => {
            if (task.id !== action.taskId) return task
            return {
              ...task,
              currentVersion: 0,
              selectedExpertIds: [],
              selectedSuggestionIds: [],
              taskPhase: 'scene-expert-selection' as const,
              versionHistory: [{ label: '原始图', version: 0 }],
              viewMode: 'original' as const,
            }
          }),
        },
      }

    case 'expert-retouch-again':
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) => {
            if (task.id !== action.taskId) return task
            return {
              ...task,
              selectedExpertIds: [],
              selectedSuggestionIds: [],
              taskPhase: 'scene-expert-selection' as const,
            }
          }),
        },
      }

    case 'expert-undo':
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) => {
            if (task.id !== action.taskId) return task
            const prev = Math.max(0, task.currentVersion - 1)
            return { ...task, currentVersion: prev }
          }),
        },
      }

    case 'expert-redo':
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) => {
            if (task.id !== action.taskId) return task
            const next = Math.min(task.versionHistory.length - 1, task.currentVersion + 1)
            return { ...task, currentVersion: next }
          }),
        },
      }

    case 'set-expert-view-mode':
      return {
        ...state,
        expert: {
          ...state.expert,
          tasks: state.expert.tasks.map((task) =>
            task.id === action.taskId ? { ...task, viewMode: action.viewMode } : task,
          ),
        },
      }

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
