import { useCallback, useEffect, useReducer, useState } from 'react'

import { cloneInitialState, demoReducer } from './demo-runtime/store'
import { ProductDemoRoutes } from './routes'

function getInitialPath() {
  return window.location.pathname === '/' ? '/' : window.location.pathname
}

function App() {
  const [state, dispatch] = useReducer(demoReducer, undefined, cloneInitialState)
  const [path, setPath] = useState(getInitialPath)

  useEffect(() => {
    const handlePopState = () => setPath(getInitialPath())

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath)
    }
    setPath(nextPath)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <ProductDemoRoutes dispatch={dispatch} navigate={navigate} path={path} state={state} />
    </main>
  )
}

export default App
