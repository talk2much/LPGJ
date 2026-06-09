import { ApiFetcher } from '@ts-rest/core'

type WxRequestHeader = Record<string, string>
type WxRequestMethod = 'OPTIONS' | 'GET' | 'HEAD' | 'POST' | 'PUT' | 'DELETE' | 'TRACE' | 'CONNECT'

declare const wx: {
  request: (options: {
    url: string
    method: WxRequestMethod
    data?: unknown
    header?: WxRequestHeader
    success: (response: { statusCode: number; data: unknown; header?: WxRequestHeader }) => void
    fail: (error: unknown) => void
  }) => void
  reLaunch: (options: { url: string }) => void
}

export const wxFetch: ApiFetcher = async (args) => {
  const response = await new Promise<{
    statusCode: number
    data: unknown
    header?: WxRequestHeader
  }>((resolve, reject) => {
    wx.request({
      url: args.path,
      method: normalizeRequestMethod(args.method),
      data: args.body,
      header: normalizeHeaders(args.headers),
      success: resolve,
      fail: reject,
    })
  })

  return {
    status: response.statusCode,
    body: response.data,
    headers: new Headers(response.header || {}),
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

const normalizeHeaders = (headers: HeadersInit | undefined): WxRequestHeader => {
  if (!headers) return {}

  if (headers instanceof Headers) {
    const normalizedHeaders: WxRequestHeader = {}
    headers.forEach((value, key) => {
      normalizedHeaders[key] = value
    })
    return normalizedHeaders
  }

  if (Array.isArray(headers)) {
    return headers.reduce<WxRequestHeader>((normalizedHeaders, [key, value]) => {
      normalizedHeaders[key] = value
      return normalizedHeaders
    }, {})
  }

  return headers as WxRequestHeader
}

const normalizeRequestMethod = (method: string): WxRequestMethod => {
  const normalizedMethod = method.toUpperCase()
  if (
    normalizedMethod === 'OPTIONS' ||
    normalizedMethod === 'GET' ||
    normalizedMethod === 'HEAD' ||
    normalizedMethod === 'POST' ||
    normalizedMethod === 'PUT' ||
    normalizedMethod === 'DELETE' ||
    normalizedMethod === 'TRACE' ||
    normalizedMethod === 'CONNECT'
  ) {
    return normalizedMethod
  }

  return 'GET'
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

export const createNativeMiniappApiAdapter = () => ({
  baseHeaders: {},
  api: wxFetch,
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
      wx.reLaunch({
        url: `${loginPagePath}?redirect=${encodeURIComponent(redirectPath)}`,
      })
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
        ...normalizeHeaders(args.headers),
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      }

      const response = await new Promise<{
        statusCode: number
        data: unknown
        header?: WxRequestHeader
      }>((resolve, reject) => {
        wx.request({
          url: args.path,
          method: normalizeRequestMethod(args.method),
          data: normalizeBody(args.body),
          header,
          success: resolve,
          fail: reject,
        })
      })

      if (isUnauthorizedResponse(response.statusCode, response.data)) {
        handleUnauthorized()
      }

      return {
        status: response.statusCode,
        body: response.data,
        headers: new Headers(response.header || {}),
      }
    },
  }
}
