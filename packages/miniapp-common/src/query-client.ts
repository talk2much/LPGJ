import Taro from '@tarojs/taro'
import { ApiFetcher } from '@ts-rest/core'

export const taroFetch: ApiFetcher = async (args) => {
  const response = await Taro.request({
    url: args.path,
    method: args.method as any,
    data: args.body,
    header: args.headers,
  })

  return {
    status: response.statusCode,
    body: response.data,
    headers: new Headers(response.header as Record<string, string>),
  }
}

const DEFAULT_LOGIN_PAGE_PATH = '/pages/auth/login/index'
const DEFAULT_FALLBACK_REDIRECT_PATH = '/pages/index/index'

const normalizeBody = (body: any) => {
  if (typeof body !== 'string') return body
  try {
    return JSON.parse(body)
  } catch {
    return body
  }
}

const isUnauthorizedResponse = (statusCode: number, body: any) => {
  if (Number(statusCode) === 401) return true
  if (!body || typeof body !== 'object') return false

  const normalizedStatusCode = Number(body.statusCode)
  const normalizedErrorCode = String(body.errorCode || body.code || '').toUpperCase()

  if (normalizedStatusCode === 401) return true
  if (normalizedErrorCode.includes('UNAUTHORIZED')) return true
  if (normalizedErrorCode.includes('TOKEN_EXPIRED')) return true
  return false
}

const getCurrentMiniappPath = (fallbackPath: string) => {
  try {
    const getCurrentPagesFn = (globalThis as any).getCurrentPages
    if (typeof getCurrentPagesFn !== 'function') return fallbackPath
    const pages = getCurrentPagesFn() || []
    const current = pages[pages.length - 1]
    const route = current?.route
    return route ? `/${route}` : fallbackPath
  } catch {
    return fallbackPath
  }
}

export const createTaroApiAdapter = () => ({
  baseHeaders: {},
  api: taroFetch,
})

interface AuthApiAdapterOptions {
  getAccessToken: () => string | null | undefined
  clearAuthSession: () => void
  loginPagePath?: string
  fallbackRedirectPath?: string
}

export const createMiniappAuthApiAdapter = (options: AuthApiAdapterOptions) => {
  const {
    getAccessToken,
    clearAuthSession,
    loginPagePath = DEFAULT_LOGIN_PAGE_PATH,
    fallbackRedirectPath = DEFAULT_FALLBACK_REDIRECT_PATH,
  } = options

  let isAuthRedirecting = false

  const handleUnauthorized = () => {
    if (isAuthRedirecting) return

    isAuthRedirecting = true
    clearAuthSession()

    const currentPath = getCurrentMiniappPath(fallbackRedirectPath)
    const redirectPath = currentPath === loginPagePath ? fallbackRedirectPath : currentPath

    try {
      const navResult = Taro.reLaunch({
        url: `${loginPagePath}?redirect=${encodeURIComponent(redirectPath)}`,
      })
      if (navResult && typeof navResult.finally === 'function') {
        navResult.finally(() => {
          setTimeout(() => {
            isAuthRedirecting = false
          }, 300)
        })
        return
      }
    } catch {
      // no-op
    }

    setTimeout(() => {
      isAuthRedirecting = false
    }, 300)
  }

  return {
    baseHeaders: {},
    api: async (args: Parameters<ApiFetcher>[0]): ReturnType<ApiFetcher> => {
      const accessToken = getAccessToken()
      const header = {
        ...(args.headers || {}),
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      }

      const response = await Taro.request({
        url: args.path,
        method: args.method as any,
        data: normalizeBody(args.body),
        header,
      })

      if (isUnauthorizedResponse(response.statusCode, response.data)) {
        handleUnauthorized()
      }

      return {
        status: response.statusCode,
        body: response.data,
        headers: new Headers(response.header as Record<string, string>),
      }
    },
  }
}
