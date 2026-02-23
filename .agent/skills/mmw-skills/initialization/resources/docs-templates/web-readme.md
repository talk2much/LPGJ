---
title: Web 前端实现指南
description: 基于 React + Vite + Chakra UI 的 Web 前端开发规范
tags: [web, react, vite, chakra-ui, implementation]
version: 1.0.0
last_updated: { { DATE } }
---

# Web 前端实现指南

本文档描述基于 **React + Vite + Chakra UI** 的 Web 前端实现规范。

---

## 项目结构

```
apps/web/
├── public/                   # 静态资源
│   ├── favicon.ico
│   └── images/
├── src/
│   ├── features/             # 功能模块 (Feature-Sliced Design)
│   │   ├── auth/             # 认证模块
│   │   │   ├── components/   # 模块组件
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   └── RegisterForm.tsx
│   │   │   ├── hooks/        # 模块 Hooks
│   │   │   │   └── useAuth.ts
│   │   │   ├── api/          # 模块 API
│   │   │   │   └── auth.api.ts
│   │   │   └── types.ts      # 模块类型
│   │   ├── tenant/           # 租户模块
│   │   ├── order/            # 订单模块
│   │   └── ...
│   ├── components/           # 通用组件
│   │   ├── ui/               # UI 组件
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── ...
│   │   └── layout/           # 布局组件
│   │       ├── AppLayout.tsx
│   │       ├── Sidebar.tsx
│   │       └── Header.tsx
│   ├── hooks/                # 全局 Hooks
│   │   ├── useApi.ts
│   │   └── useAuth.ts
│   ├── lib/                  # 工具库
│   │   ├── api-client.ts     # API 客户端
│   │   ├── query-client.ts   # React Query 配置
│   │   └── utils.ts          # 工具函数
│   ├── routes/               # 路由定义
│   │   ├── index.tsx         # 路由配置
│   │   └── ProtectedRoute.tsx
│   ├── stores/               # 全局状态 (如需要)
│   │   └── auth.store.ts
│   ├── styles/               # 全局样式
│   │   ├── theme.ts          # Chakra UI 主题
│   │   └── global.css        # 全局 CSS
│   ├── types/                # 全局类型
│   │   └── index.ts
│   ├── App.tsx               # 根组件
│   ├── main.tsx              # 入口文件
│   └── vite-env.d.ts         # Vite 类型声明
├── tests/
│   ├── unit/                 # 单元测试
│   └── e2e/                  # E2E 测试
├── .env.example              # 环境变量模板
├── index.html                # HTML 模板
├── package.json
├── tsconfig.json
├── vite.config.ts            # Vite 配置
└── playwright.config.ts      # Playwright 配置
```

---

## 架构模式

### Feature-Sliced Design

采用 **Feature-Sliced Design** 组织代码，按功能模块划分：

```
features/
├── auth/                     # 认证功能
├── tenant/                   # 租户管理
├── order/                    # 订单管理
└── caretaker/                # 护理员管理
```

每个功能模块包含：

- `components/`: 模块专用组件
- `hooks/`: 模块专用 Hooks
- `api/`: API 调用
- `types.ts`: 类型定义

---

## Vite 配置

### 基础配置

```typescript
// vite.config.ts
import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@features': path.resolve(__dirname, './src/features'),
      '@components': path.resolve(__dirname, './src/components'),
      '@lib': path.resolve(__dirname, './src/lib'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
```

---

## Chakra UI 配置

### 主题定制

```typescript
// styles/theme.ts
import { type ThemeConfig, extendTheme } from '@chakra-ui/react'

const config: ThemeConfig = {
  initialColorMode: 'light',
  useSystemColorMode: false,
}

const colors = {
  brand: {
    50: '#e3f2fd',
    100: '#bbdefb',
    500: '#2196f3',
    600: '#1e88e5',
    700: '#1976d2',
  },
}

const theme = extendTheme({
  config,
  colors,
  fonts: {
    heading: 'Inter, sans-serif',
    body: 'Inter, sans-serif',
  },
  components: {
    Button: {
      defaultProps: {
        colorScheme: 'brand',
      },
    },
  },
})

export default theme
```

### 使用主题

```typescript
// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import App from './App';
import theme from './styles/theme';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </React.StrictMode>
);
```

---

## 状态管理

### 1. 服务端状态 (TanStack Query)

```typescript
// lib/query-client.ts
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 分钟
    },
  },
})
```

**使用示例**：

```typescript
// features/tenant/hooks/useTenants.ts
import { useQuery } from '@tanstack/react-query';
import { getTenants } from '../api/tenant.api';

export function useTenants() {
  return useQuery({
    queryKey: ['tenants'],
    queryFn: getTenants,
  });
}

// features/tenant/components/TenantList.tsx
export function TenantList() {
  const { data: tenants, isLoading, error } = useTenants();

  if (isLoading) return <Spinner />;
  if (error) return <Alert status="error">{error.message}</Alert>;

  return (
    <VStack spacing={4}>
      {tenants?.map((tenant) => (
        <Card key={tenant.id}>{tenant.name}</Card>
      ))}
    </VStack>
  );
}
```

### 2. URL 状态 (React Router)

```typescript
// routes/index.tsx
import { createBrowserRouter } from 'react-router';
import { ProtectedRoute } from './ProtectedRoute';
import { TenantList } from '@features/tenant/components/TenantList';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        path: 'tenants',
        element: <ProtectedRoute><TenantList /></ProtectedRoute>,
      },
      {
        path: 'tenants/:id',
        element: <ProtectedRoute><TenantDetail /></ProtectedRoute>,
      },
    ],
  },
]);
```

### 3. 表单状态 (React Hook Form)

```typescript
// features/tenant/components/TenantForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const tenantSchema = z.object({
  name: z.string().min(2, '名称至少2个字符'),
  type: z.enum(['ELDERLY_CARE', 'HOSPITAL', 'NURSING_HOME']),
  contactPhone: z.string().regex(/^1[3-9]\d{9}$/, '手机号格式错误'),
});

type TenantFormData = z.infer<typeof tenantSchema>;

export function TenantForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<TenantFormData>({
    resolver: zodResolver(tenantSchema),
  });

  const onSubmit = (data: TenantFormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormControl isInvalid={!!errors.name}>
        <FormLabel>租户名称</FormLabel>
        <Input {...register('name')} />
        <FormErrorMessage>{errors.name?.message}</FormErrorMessage>
      </FormControl>
      <Button type="submit">提交</Button>
    </form>
  );
}
```

---

## API 调用

### API 客户端

```typescript
// lib/api-client.ts
import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // 跳转到登录页
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)
```

### API 层

```typescript
// features/tenant/api/tenant.api.ts
import { apiClient } from '@lib/api-client'

import type { CreateTenantDto, Tenant } from '../types'

export async function getTenants(): Promise<Tenant[]> {
  const { data } = await apiClient.get<Tenant[]>('/tenants')
  return data
}

export async function getTenantById(id: string): Promise<Tenant> {
  const { data } = await apiClient.get<Tenant>(`/tenants/${id}`)
  return data
}

export async function createTenant(dto: CreateTenantDto): Promise<Tenant> {
  const { data } = await apiClient.post<Tenant>('/tenants', dto)
  return data
}
```

---

## 组件开发规范

### 组件模板

```typescript
// components/ui/Card.tsx
import { Box, BoxProps } from '@chakra-ui/react';

export interface CardProps extends BoxProps {
  variant?: 'outline' | 'filled';
}

export function Card({ variant = 'outline', children, ...props }: CardProps) {
  return (
    <Box
      borderWidth={variant === 'outline' ? '1px' : '0'}
      borderRadius="lg"
      p={6}
      bg={variant === 'filled' ? 'gray.50' : 'white'}
      {...props}
    >
      {children}
    </Box>
  );
}
```

### 命名规范

- **组件文件**：PascalCase `TenantList.tsx`
- **Hook 文件**：camelCase `useTenants.ts`
- **工具文件**：camelCase `api-client.ts`
- **常量文件**：UPPER_CASE `CONSTANTS.ts`

---

## 路由与认证

### 受保护路由

```typescript
// routes/ProtectedRoute.tsx
import { Navigate } from 'react-router';
import { useAuth } from '@hooks/useAuth';
import { Spinner } from '@chakra-ui/react';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <Spinner />;
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}
```

---

## 测试规范

### 组件测试

```typescript
// tests/unit/TenantList.test.tsx
import { render, screen } from '@testing-library/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@lib/query-client';
import { TenantList } from '@features/tenant/components/TenantList';

describe('TenantList', () => {
  it('应该渲染租户列表', async () => {
    render(
      <QueryClientProvider client={queryClient}>
        <TenantList />
      </QueryClientProvider>
    );

    expect(await screen.findByText('测试租户')).toBeInTheDocument();
  });
});
```

### E2E 测试

```typescript
// tests/e2e/tenant.spec.ts
import { expect, test } from '@playwright/test'

test('创建租户流程', async ({ page }) => {
  await page.goto('/tenants')
  await page.click('text=新建租户')
  await page.fill('input[name="name"]', '测试养老院')
  await page.selectOption('select[name="type"]', 'ELDERLY_CARE')
  await page.click('button[type="submit"]')

  await expect(page.locator('text=创建成功')).toBeVisible()
})
```

---

## 性能优化

### 代码分割

```typescript
// App.tsx
import { lazy, Suspense } from 'react';
import { Spinner } from '@chakra-ui/react';

const TenantList = lazy(() => import('@features/tenant/components/TenantList'));

export function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <TenantList />
    </Suspense>
  );
}
```

### 图片优化

- 使用 WebP 格式
- 添加 `loading="lazy"`
- 使用 CDN

---

## 环境变量

```bash
# .env.example
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=门门瘟管理系统
```

---

## 参考资料

- [React 官方文档](https://react.dev/)
- [Vite 官方文档](https://vitejs.dev/)
- [Chakra UI 文档](https://chakra-ui.com/)
- [TanStack Query 文档](https://tanstack.com/query/latest)
- [React Router 文档](https://reactrouter.com/)
