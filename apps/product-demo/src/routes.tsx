import type { DemoAction, DemoState } from './demo-runtime/types'
import { ExpertWorkspacePrototype } from './surfaces/expert-workbench/ExpertWorkspacePrototype'
import { MerchantWorkspacePrototype } from './surfaces/merchant-desktop/MerchantWorkspacePrototype'
import { DemoOverview } from './surfaces/overview/DemoOverview'
import { PlatformAdminPrototype } from './surfaces/platform-admin/PlatformAdminPrototype'

type ProductDemoRoutesProps = {
  dispatch: React.Dispatch<DemoAction>
  navigate: (path: string) => void
  path: string
  state: DemoState
}

function ProductDemoRoutes({ dispatch, navigate, path, state }: ProductDemoRoutesProps) {
  if (path.startsWith('/expert')) {
    return (
      <ExpertWorkspacePrototype
        dispatch={dispatch}
        navigate={navigate}
        path={path}
        state={state.expert}
      />
    )
  }

  if (path.startsWith('/merchant')) {
    return (
      <MerchantWorkspacePrototype
        dispatch={dispatch}
        navigate={navigate}
        path={path}
        state={state.merchant}
      />
    )
  }

  if (path.startsWith('/platform')) {
    return (
      <PlatformAdminPrototype
        dispatch={dispatch}
        navigate={navigate}
        path={path}
        state={state.platform}
      />
    )
  }

  return <DemoOverview navigate={navigate} />
}

export { ProductDemoRoutes }
