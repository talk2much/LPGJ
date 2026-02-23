---
title: 小程序实现指南
description: 基于 Taro + React 的小程序开发规范
tags: [miniapp, taro, react, wechat, implementation]
version: 1.0.0
last_updated: { { DATE } }
---

# 小程序实现指南

本文档描述基于 **Taro + React** 的小程序开发规范。

---

## 项目结构

```
apps/miniapp/
├── config/                   # Taro 配置
│   ├── index.ts              # 基础配置
│   ├── dev.ts                # 开发环境配置
│   └── prod.ts               # 生产环境配置
├── src/
│   ├── pages/                # 页面
│   │   ├── index/            # 首页
│   │   │   ├── index.tsx
│   │   │   ├── index.module.scss
│   │   │   └── index.config.ts
│   │   ├── tenant/           # 租户页面
│   │   └── ...
│   ├── components/           # 组件
│   │   ├── TenantCard/
│   │   │   ├── index.tsx
│   │   │   └── index.module.scss
│   │   └── ...
│   ├── services/             # API 服务
│   │   ├── api.ts            # API 客户端
│   │   └── tenant.service.ts # 租户服务
│   ├── hooks/                # 自定义 Hooks
│   │   └── useRequest.ts
│   ├── stores/               # 状态管理 (Zustand)
│   │   └── auth.store.ts
│   ├── utils/                # 工具函数
│   │   ├── request.ts        # 网络请求
│   │   └── storage.ts        # 本地存储
│   ├── types/                # 类型定义
│   │   └── index.ts
│   ├── styles/               # 全局样式
│   │   └── variables.scss    # SCSS 变量
│   ├── app.tsx               # 入口文件
│   ├── app.config.ts         # 应用配置
│   └── app.scss              # 全局样式
├── project.config.json       # 小程序配置
├── package.json
└── tsconfig.json
```

---

## Taro 配置

### 基础配置

```typescript
// config/index.ts
import path from 'path'

const config = {
  projectName: 'miniapp',
  designWidth: 375,
  deviceRatio: {
    375: 2,
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2,
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  plugins: [],
  defineConstants: {},
  alias: {
    '@': path.resolve(__dirname, '..', 'src'),
    '@components': path.resolve(__dirname, '..', 'src/components'),
    '@services': path.resolve(__dirname, '..', 'src/services'),
    '@utils': path.resolve(__dirname, '..', 'src/utils'),
  },
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {},
      },
    },
  },
}

export default config
```

### 应用配置

```typescript
// src/app.config.ts
export default defineAppConfig({
  pages: ['pages/index/index', 'pages/tenant/list/index', 'pages/tenant/detail/index'],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '门门瘟',
    navigationBarTextStyle: 'black',
  },
  tabBar: {
    color: '#666',
    selectedColor: '#2196f3',
    backgroundColor: '#fff',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: 'assets/home.png',
        selectedIconPath: 'assets/home-active.png',
      },
      {
        pagePath: 'pages/profile/index',
        text: '我的',
        iconPath: 'assets/profile.png',
        selectedIconPath: 'assets/profile-active.png',
      },
    ],
  },
})
```

---

## 页面开发

### 页面模板

```typescript
// pages/tenant/list/index.tsx
import { View } from '@tarojs/components';
import { useLoad } from '@tarojs/taro';
import { useTenants } from '@/hooks/useTenants';
import { TenantCard } from '@components/TenantCard';
import styles from './index.module.scss';

export default function TenantList() {
  const { data: tenants, loading } = useTenants();

  useLoad(() => {
    console.log('页面加载');
  });

  if (loading) return <View>加载中...</View>;

  return (
    <View className={styles.container}>
      {tenants?.map((tenant) => (
        <TenantCard key={tenant.id} tenant={tenant} />
      ))}
    </View>
  );
}
```

### 页面配置

```typescript
// pages/tenant/list/index.config.ts
export default definePageConfig({
  navigationBarTitleText: '租户列表',
  enablePullDownRefresh: true,
})
```

---

## 组件开发

### 组件示例

```typescript
// components/TenantCard/index.tsx
import { View, Text } from '@tarojs/components';
import { navigateTo } from '@tarojs/taro';
import type { Tenant } from '@/types';
import styles from './index.module.scss';

interface TenantCardProps {
  tenant: Tenant;
}

export function TenantCard({ tenant }: TenantCardProps) {
  const handleClick = () => {
    navigateTo({ url: `/pages/tenant/detail/index?id=${tenant.id}` });
  };

  return (
    <View className={styles.card} onClick={handleClick}>
      <Text className={styles.name}>{tenant.name}</Text>
      <Text className={styles.type}>{tenant.type}</Text>
    </View>
  );
}
```

### 组件样式

```scss
// components/TenantCard/index.module.scss
.card {
  margin: 20px;
  padding: 30px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  .name {
    font-size: 32px;
    font-weight: bold;
    color: #333;
  }

  .type {
    margin-top: 12px;
    font-size: 28px;
    color: #666;
  }
}
```

---

## API 调用

### 请求封装

```typescript
// utils/request.ts
import Taro from '@tarojs/taro'

const BASE_URL = process.env.TARO_APP_API_URL || 'https://api.example.com'

interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  header?: Record<string, string>
}

export async function request<T>(options: RequestOptions): Promise<T> {
  const { url, method = 'GET', data, header = {} } = options

  // 获取 token
  const token = Taro.getStorageSync('token')
  if (token) {
    header.Authorization = `Bearer ${token}`
  }

  try {
    const response = await Taro.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...header,
      },
    })

    if (response.statusCode !== 200) {
      throw new Error(`HTTP ${response.statusCode}`)
    }

    return response.data as T
  } catch (error) {
    Taro.showToast({
      title: '网络请求失败',
      icon: 'error',
    })
    throw error
  }
}
```

### 服务层

```typescript
// services/tenant.service.ts
import { request } from '@utils/request'

import type { CreateTenantDto, Tenant } from '@/types'

export const TenantService = {
  async getTenants(): Promise<Tenant[]> {
    return request<Tenant[]>({ url: '/api/tenants' })
  },

  async getTenantById(id: string): Promise<Tenant> {
    return request<Tenant>({ url: `/api/tenants/${id}` })
  },

  async createTenant(dto: CreateTenantDto): Promise<Tenant> {
    return request<Tenant>({
      url: '/api/tenants',
      method: 'POST',
      data: dto,
    })
  },
}
```

---

## 状态管理 (Zustand)

### Store 定义

```typescript
// stores/auth.store.ts
import Taro from '@tarojs/taro'
import { create } from 'zustand'

interface User {
  id: string
  name: string
  phone: string
}

interface AuthStore {
  user: User | null
  token: string | null
  setUser: (user: User) => void
  setToken: (token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: Taro.getStorageSync('token'),

  setUser: (user) => set({ user }),

  setToken: (token) => {
    Taro.setStorageSync('token', token)
    set({ token })
  },

  logout: () => {
    Taro.removeStorageSync('token')
    set({ user: null, token: null })
  },
}))
```

### 使用 Store

```typescript
// pages/profile/index.tsx
import { View, Text, Button } from '@tarojs/components';
import { useAuthStore } from '@/stores/auth.store';

export default function Profile() {
  const { user, logout } = useAuthStore();

  return (
    <View>
      <Text>欢迎，{user?.name}</Text>
      <Button onClick={logout}>退出登录</Button>
    </View>
  );
}
```

---

## 微信小程序 API

### 授权登录

```typescript
// utils/auth.ts
import Taro from '@tarojs/taro'

export async function wxLogin() {
  try {
    // 1. 获取微信 code
    const { code } = await Taro.login()

    // 2. 发送 code 到后端
    const response = await Taro.request({
      url: 'https://api.example.com/auth/wechat/login',
      method: 'POST',
      data: { code },
    })

    // 3. 保存 token
    const { token } = response.data
    Taro.setStorageSync('token', token)

    return token
  } catch (error) {
    Taro.showToast({
      title: '登录失败',
      icon: 'error',
    })
    throw error
  }
}
```

### 获取用户信息

```typescript
// 需要用户授权
export async function getUserProfile() {
  try {
    const { userInfo } = await Taro.getUserProfile({
      desc: '用于完善会员资料',
    })
    return userInfo
  } catch (error) {
    console.error('获取用户信息失败', error)
    throw error
  }
}
```

### 上传图片

```typescript
export async function uploadImage() {
  try {
    const { tempFilePaths } = await Taro.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
    })

    const uploadTask = Taro.uploadFile({
      url: 'https://api.example.com/upload',
      filePath: tempFilePaths[0],
      name: 'file',
      header: {
        Authorization: `Bearer ${Taro.getStorageSync('token')}`,
      },
    })

    const result = await uploadTask
    return JSON.parse(result.data)
  } catch (error) {
    Taro.showToast({
      title: '上传失败',
      icon: 'error',
    })
    throw error
  }
}
```

---

## 自定义 Hooks

### useRequest Hook

```typescript
// hooks/useRequest.ts
import { useEffect, useState } from 'react'

export function useRequest<T>(fetcher: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    async function fetchData() {
      try {
        setLoading(true)
        const result = await fetcher()
        if (!cancelled) {
          setData(result)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err as Error)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      cancelled = true
    }
  }, [])

  return { data, loading, error }
}
```

---

## NutUI 组件库

### 安装与配置

```bash
pnpm add @nutui/nutui-react-taro
```

```typescript
// src/app.tsx
import { ConfigProvider } from '@nutui/nutui-react-taro';
import '@nutui/nutui-react-taro/dist/style.css';

function App({ children }) {
  return <ConfigProvider>{children}</ConfigProvider>;
}

export default App;
```

### 使用示例

```typescript
import { Button, Cell, Toast } from '@nutui/nutui-react-taro';

export default function Example() {
  const handleClick = () => {
    Toast.show('点击成功');
  };

  return (
    <>
      <Cell title="租户名称" desc="测试养老院" />
      <Button type="primary" onClick={handleClick}>
        提交
      </Button>
    </>
  );
}
```

---

## 性能优化

### 分包加载

```typescript
// app.config.ts
export default defineAppConfig({
  pages: ['pages/index/index'],
  subPackages: [
    {
      root: 'pages/tenant',
      pages: ['list/index', 'detail/index'],
    },
  ],
  preloadRule: {
    'pages/index/index': {
      network: 'all',
      packages: ['pages/tenant'],
    },
  },
})
```

### 图片优化

- 使用 WebP 格式
- 添加 `lazy-load` 属性
- 压缩图片资源

---

## 测试

### 单元测试

```typescript
// __tests__/TenantCard.test.tsx
import { render, screen } from '@testing-library/react';
import { TenantCard } from '@components/TenantCard';

describe('TenantCard', () => {
  it('应该渲染租户信息', () => {
    const tenant = { id: '1', name: '测试养老院', type: 'ELDERLY_CARE' };
    render(<TenantCard tenant={tenant} />);

    expect(screen.getByText('测试养老院')).toBeInTheDocument();
  });
});
```

---

## 环境变量

```bash
# .env.development
TARO_APP_API_URL=http://localhost:3000/api

# .env.production
TARO_APP_API_URL=https://api.example.com/api
```

---

## 参考资料

- [Taro 官方文档](https://taro-docs.jd.com/)
- [微信小程序文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [NutUI 文档](https://nutui.jd.com/taro)
- [Zustand 文档](https://zustand-demo.pmnd.rs/)
