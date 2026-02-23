---
name: miniapp-page-development
description: 指导基于 Taro、React 和 VantUI 开发小程序页面的专家工具。涵盖页面配置、生命周期、导航和下拉刷新。
---

# 小程序页面开发指南

## 何时使用此 skill

- 用户需要创建新的小程序页面
- 用户需要配置页面 `definePageConfig`
- 用户询问小程序生命周期 (`useLoad`, `useDidShow`)
- 用户需要实现下拉刷新或上拉加载

## 技术栈

- **框架**: Taro + React
- **UI 库**: @antmjs/vantui + Tailwind CSS
- **路由**: Taro Routing
- **样式**: Tailwind Utility Classes

## 页面开发原则

1.  **配置文件**: 每个页面必须包含 `*.config.ts` 使用 `definePageConfig`。
2.  **Hooks 优先**: 使用 Taro Hooks (`useLoad`, `useRouter`, `usePullDownRefresh`)。
3.  **Tailwind 布局**: 页面容器和布局优先使用 Tailwind 类。
4.  **组件复用**: 优先使用 `packages/miniapp-ui` 导出的组件。
5.  **国际化优先（必须）**:
    - 禁止在页面组件中硬编码用户可见文案（标题、按钮、Toast、空态、错误文案）。
    - 使用 `react-i18next` 的 `useTranslation()` 和 `t('...')` 渲染文案。
    - 小程序启动时根据 `Taro.getSystemInfoSync().language` + 本地语言设置选择语言，并 `fallback` 到 `zh-CN`。
    - 页面内业务文案写入各端 `src/i18n/locales/*`，通用组件文案复用 `@hualutong/miniapp-ui` 的 i18n 资源。
6.  **参考 Demo**:
    - 组件用法参考: `apps/miniapp-ui-demo`
    - 页面交互参考: `apps/miniapp-ux` (如有)

## 页面模版

### 1. 基础页面结构

```tsx
// src/pages/user/index.tsx
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@packages/miniapp-ui'
import { View } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'

export default function UserPage() {
  const { t } = useTranslation()
  const [loaded, setLoaded] = useState(false)

  useLoad(() => {
    console.log('Page loaded.')
    setLoaded(true)
  })

  return (
    <View className="min-h-screen bg-gray-50 p-4">
      <View className="bg-white rounded-lg p-4 shadow-sm">
        <View className="text-lg font-bold mb-2">{t('app.user.center.title')}</View>
        <Button type="primary" block>
          {t('app.user.center.editProfile')}
        </Button>
      </View>
    </View>
  )
}
```

### 2. 页面配置

```ts
// src/pages/user/index.config.ts
export default definePageConfig({
  navigationBarTitleText: '用户中心',
  enablePullDownRefresh: true,
  backgroundColor: '#f9f9f9',
})
```

## 常用模式

### 下拉刷新与无限滚动

```tsx
import { stopPullDownRefresh, usePullDownRefresh, useReachBottom } from '@tarojs/taro'

export default function ListPage() {
  const [list, setList] = useState([])

  // 下拉刷新
  usePullDownRefresh(async () => {
    await refetchData()
    stopPullDownRefresh()
  })

  // 上拉加载
  useReachBottom(() => {
    loadMore()
  })

  // ...
}
```

### 导航传参

```tsx
import Taro, { useRouter } from '@tarojs/taro'

// 跳转
Taro.navigateTo({
  url: '/pages/detail/index?id=123',
})

// 接收
const router = useRouter()
const { id } = router.params
```

## 检查清单

- [ ] 是否创建了对应的 `.config.ts` 文件？
- [ ] 页面最外层是否设置了合适的背景色和 min-height？
- [ ] 是否正确处理了 `Taro.navigateTo` 的路径 (以 `/` 开头)？
- [ ] 是否处理了 Loading 状态？
- [ ] 复杂页面是否拆分了 Components？
- [ ] 是否消除了硬编码文案并接入 `t('...')` 国际化？
