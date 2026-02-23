---
name: web-page-development
description: 指导基于 Next.js App Router、Chakra UI v3 和 packages/ui 开发 Web 页面的专家工具。涵盖页面布局、数据获取、状态管理和元数据配置。
---

# Web 页面开发指南

## 何时使用此 skill

- 用户需要创建新的 Web 页面 (Page)
- 用户需要配置页面路由和布局
- 用户询问页面级数据获取和状态管理
- 用户需要实现列表页、详情页或表单页

## 技术栈

- **框架**: Next.js 14+ (App Router)
- **UI 库**: packages/ui (基于 Chakra UI v3，项目中通常别名为 @packages/ui 或 @/packages/ui)
- **数据获取**: @ts-rest/react-query
- **状态管理**: URL Search Params (nuqs) + React Query

## 页面开发原则

1.  **优先使用 `packages/ui`**: 页面级组件 (Layout, PageHeader, DataTable) 必须从 `packages/ui` 导出中导入。
2.  **参考 Demo**: 遇到组件使用问题或交互模式不确定时，请参考 `apps/ux` 项目中的组件示例和页面交互。
3.  **服务端组件优先**: 默认使用 Server Components，仅在交互部分使用 Client Components (`"use client"`)。
4.  **URL 驱动状态**: 列表筛选、分页、Tab 状态优先同步到 URL (`searchParams`)。
5.  **Colocation**: 页面独有的组件、工具函数放置在 `app/[locale]/.../components` 下。
6.  **国际化先行**: 不允许硬编码文案。所有文案必须在 `messages/*.json` 中定义。
7.  **ErrorCode 驱动**: 前端不显示原始 API 错误消息或状态码，应基于 API 返回的 `ErrorCode` 进行翻译显示。
8.  **模式匹配 (Pattern Matching)**: 使用 `ts-pattern` 处理复杂 UI 状态（如不同类型的 Badge、Tab 渲染或异步状态切换），消除面条代码。
9.  **测试友好 (Test-ID)**: 关键交互元素（按钮、输入框、弹窗确认键）必须包含 `data-testid` 属性，方便 E2E 测试定位。

## 表单开发规范 (Form Development)

推荐使用 `react-hook-form` + `zod` + `@hookform/resolvers/zod` 进行表单开发。

### 1. 定义 Schema

优先复用 `@packages/contracts` 或后端定义的 Zod Schema。

```tsx
import { z } from 'zod'

const CreateUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 chars'),
  email: z.string().email('Invalid email'),
  role: z.enum(['admin', 'user']),
})

type CreateUserForm = z.infer<typeof CreateUserSchema>
```

### 2. 表单组件实现

使用 `packages/ui` 的 `Field` 组件配合 RHF 的 `register`。

```tsx
import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Field, Input, Select } from '@packages/ui'

// 或者是具体的包名

export function CreateUserForm({ onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateUserForm>({
    resolver: zodResolver(CreateUserSchema),
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Field.Root invalid={!!errors.name}>
        <Field.Label>Name</Field.Label>
        <Input {...register('name')} />
        <Field.ErrorText>{errors.name?.message}</Field.ErrorText>
      </Field.Root>

      <Button type="submit" loading={isSubmitting}>
        Submit
      </Button>
    </form>
  )
}
```

## 页面模版

### 1. 列表页 (List Page)

列表页通常包含：PageHeader, 筛选区, DataTable, 分页。

```tsx
// app/[locale]/admin/users/page.tsx
'use client' // 列表页通常需要交互
import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { Box } from '@chakra-ui/react'
import { Button, DataTable, PageHeader } from '@packages/ui'

// 或者是具体的包名别名
import { tsr } from '@/lib/tsr'

export default function UserListPage() {
  const t = useTranslations('Admin')
  const [page, setPage] = useState(1)

  // 数据获取
  const { data, isPending } = tsr.users.list.useQuery({
    queryKey: ['users', page],
    queryData: { query: { page, pageSize: 10 } },
  })

  const columns = [
    { header: t('name'), accessorKey: 'name' },
    { header: t('email'), accessorKey: 'email' },
    // more columns
  ]

  return (
    <Box>
      <PageHeader
        title={t('userManagement')}
        description={t('userManagementDesc')}
        actions={<Button colorPalette="blue">{t('createUser')}</Button>}
      />

      <Box mt={6}>
        {/* 筛选区 (Filter) */}

        <DataTable
          data={data?.body.data || []}
          columns={columns}
          loading={isPending}
          pagination={{
            page,
            pageSize: 10,
            total: data?.body.total || 0,
            onPageChange: setPage,
          }}
        />
      </Box>
    </Box>
  )
}
```

### 2. 详情页 (Detail Page)

详情页包含：PageHeader (带返回), DetailInfoCard, 关联数据 Tabs。

```tsx
// app/[locale]/admin/users/[id]/page.tsx
'use client'

import { useParams, useRouter } from 'next/navigation'

import { DetailInfoCard, PageHeader, Skeleton } from '@packages/ui'

import { tsr } from '@/lib/tsr'

export default function UserDetailPage() {
  const { id } = useParams()
  const router = useRouter()

  const { data, isPending } = tsr.users.get.useQuery({
    queryKey: ['user', id],
    queryData: { params: { id: id as string } },
  })

  if (isPending) return <Skeleton />

  const user = data?.body

  return (
    <Box>
      <PageHeader
        title={user?.name}
        onBack={() => router.back()}
        actions={/* Edit/Delete Actions */}
      />

      <DetailInfoCard
        title="基础信息"
        items={[
          { label: 'ID', value: user?.id },
          { label: 'Email', value: user?.email },
        ]}
      />
    </Box>
  )
}
```

## 模式匹配最佳实践 (ts-pattern)

> [!TIP]
> 在 React 组件中处理多状态渲染（如不同的业务状态标签）或复杂的逻辑分支时，使用 `ts-pattern` 可以让 JSX 更加声明式且类型安全。

### 1. 根据状态渲染不同的 UI 组件 (Badge/Tag)

```tsx
import { Badge } from '@packages/ui'
import { P, match } from 'ts-pattern'

export function StatusBadge({ status }: { status: string }) {
  return match(status)
    .with('ACTIVE', () => <Badge colorPalette="green">激活</Badge>)
    .with('INACTIVE', () => <Badge colorPalette="gray">禁用</Badge>)
    .with('PENDING', () => <Badge colorPalette="orange">待审核</Badge>)
    .otherwise(() => <Badge colorPalette="red">未知状态</Badge>)
}
```

### 2. 处理复杂的异步状态或联合类型

```tsx
type AsyncData<T> =
  | { type: 'loading' }
  | { type: 'success'; data: T }
  | { type: 'error'; message: string }

function DataView({ state }: { state: AsyncData<User> }) {
  return (
    <Box>
      {match(state)
        .with({ type: 'loading' }, () => <Skeleton />)
        .with({ type: 'error' }, ({ message }) => <Alert status="error">{message}</Alert>)
        .with({ type: 'success', data: { role: 'admin' } }, ({ data }) => (
          <AdminDashboard user={data} />
        ))
        .with({ type: 'success' }, ({ data }) => <UserDashboard user={data} />)
        .exhaustive()}
    </Box>
  )
}
```

## 测试友好性规范 (Testability)

为确保 E2E 测试（Playwright）的稳定性，必须为关键元素提供稳定的选择器。

### 1. 命名规范

使用 `data-testid` 属性，格式推荐为 `模块-组件-动作`。

- `user-add-button`
- `login-submit-btn`
- `search-input`
- `confirm-dialog-ok`

### 2. 覆盖范围

- **表单输入**: `Input`, `Select`, `Checkbox` 的 Root 或 Input 元素。
- **提交/触发按钮**: 特别是弹窗中的确认、取消按钮。
- **导航链接**: 侧边栏菜单项、面包屑。
- **空状态/加载中**: 方便测试脚本等待特定状态消失/出现。

```tsx
<Button data-testid="user-create-submit" type="submit">
  Submit
</Button>
```

## 使用 `packages/ui`

请检查 `packages/ui/src/index.ts` 确认最新导出的组件。常用组件：

### 参考资源

- **组件 Demo**: `apps/ux` 项目包含了所有 UI 组件的 Storybook 或展示页面，请在开发前查阅。
- **布局**: `AppLayout`, `Sidebar`
- **反馈**: `Toaster`, `Dialog`, `Alert`
- **数据展示**: `DataTable`, `StatCard`, `DetailInfoCard`
- **表单**: `Field`, `InputGroup` (基础 Input 可能需直接用 Chakra)

```tsx
// ✅ 正确导入
import { Button, PageHeader } from '@packages/ui'

// ❌ 避免直接从 Chakra 导入已封装的组件 (除非 UI 库未提供)
// import { Button } from '@chakra-ui/react'
```

## 数据获取规范

1.  **使用 `@ts-rest`**: 所有 API 调用必须通过 `tsr` 客户端。
2.  **Query Key 管理**: 列表页 Query Key 必须包含筛选条件 `['resource', page, filter]`。
3.  **Invalidation**: Mutation 成功后必须 `queryClient.invalidateQueries`。

## 路由与导航

- 使用 Next.js `useRouter` 和 `Link`。
- 路由参数使用 `useParams`。
- 查询参数推荐使用 `nuqs` (Next.js URL Query Strings) 库进行管理 (如果项目已安装)。

## 所有页面文本必须使用 `next-intl`。

```tsx
const t = useTranslations('PageNamespace')
// t('title')
```

### 1. 错误处理国际化

使用 `@/lib/error-utils` 中的 `useErrorTranslator` 钩子处理 API 错误。

```tsx
import { useErrorTranslator } from '@/lib/error-utils'

const { translateError } = useErrorTranslator()

// 在 mutation 或 query 的 onError 中使用
onError: (err) => {
  setErrorMsg(translateError(err))
}
```

### 2. 多语言内容

确保 `messages/zh.json` 和 `messages/en.json` 的 Key 保持同步。复杂文案应支持变量插值。

## 检查清单

- [ ] 页面是否使用了 `packages/ui` 的 `PageHeader`？
- [ ] 列表页是否处理了 Loading 和 Empty 状态？
- [ ] 路由跳转是否使用了 Next.js 的 Link 或 router？
- [ ] 是否所有文本都已国际化？
- [ ] 页面元数据 (Metadata) 是否已配置 (Server Component)？
- [ ] **是否为关键元素添加了 `data-testid`？**
