---
name: miniapp-component-development
description: 指导基于 @antmjs/vantui、Tailwind CSS、Taro 和 TypeScript 开发小程序组件的专家工具。当用户需要创建或重构小程序组件、需要小程序组件开发最佳实践指导时使用此 skill。
---

# 小程序组件开发指南

## 何时使用此 skill

- 用户需要创建新的小程序组件
- 用户需要重构现有小程序组件以符合规范
- 用户询问小程序组件的最佳实践
- 用户需要基于 VantUI 和 Taro 进行组件开发
- 用户提到小程序、Taro、VantUI、组件封装等话题

## 技术栈

> 详细技术选型请参阅: [MMW Tech Stack Knowledge](../../tech-stack-knowledge/SKILL.md)

**核心摘要:** @antmjs/vantui + Tailwind CSS + Taro + React + TypeScript

## 开发核心原则

遵循以下优先级顺序进行组件开发:

1. **优先使用 VantUI** - 检查是否有现成组件(包括 Layout、Grid 等布局组件)
2. **样式用 Tailwind** - 布局和基础样式优先用 Tailwind 类
3. **组合而非重写** - 基于现有组件组合和扩展
4. **语义化子组件** - 避免单一组件膨胀(超过 200 行需拆分)
5. **模式匹配优先** - 使用 `ts-pattern` 替代 if-else

## 组件开发检查清单

### 设计阶段

- [ ] 确认是否可以直接使用 VantUI 现有组件
- [ ] 确认组件拆分策略(单一组件 vs 多个子组件)
- [ ] 规划 Props 接口和类型定义
- [ ] 确定是否需要状态管理和副作用
- [ ] 确认国际化文本处理方案

### 实现阶段

- [ ] 使用 TypeScript interface + JSDoc 定义 Props
- [ ] 优先使用 Tailwind 类处理布局和样式
- [ ] 使用 VantUI 组件处理基础交互和反馈
- [ ] 对于复杂条件逻辑,使用 `ts-pattern` 进行模式匹配
- [ ] 纯展示组件使用 `React.memo` 优化性能
- [ ] 使用 `useMemo` 和 `useCallback` 缓存计算和回调
- [ ] 所有文本使用 `useTranslation` 进行国际化

### 验证与记录

- [ ] 组件功能是否按预期工作（真机测试或模拟器验证）
- [ ] 是否在不同机型和微信版本下验证显示效果
- [ ] **记录验证结果到 Walkthrough 文档** (`docs/10-project-management/walkthrough/`)
  - 记录实现的组件功能和特性
  - 记录测试验证结果和截图（真机测试截图）
  - 记录遇到的兼容性问题和解决方案
  - 参考 [Documentation Skill](../../documentation/SKILL.md) 中的 Walkthrough 模板

### 代码质量

- [ ] 组件不超过 200 行(超过则拆分)
- [ ] 避免使用 `any` 类型
- [ ] 事件处理函数命名遵循 `handle + 动词 + 名词` 格式
- [ ] 布尔值命名使用 `is/has/should/can` 前缀
- [ ] 添加必要的 JSDoc 注释

### 数据组件特殊要求

- [ ] 实现加载状态(Skeleton / Loading)
- [ ] 实现错误状态(显示错误信息 + 重试按钮)
- [ ] 实现空状态(Empty 组件)
- [ ] 确保各状态间过渡流畅,无布局抖动

## TypeScript 规范

### Props 定义

```typescript
// ✅ 使用 interface + JSDoc
export interface UserCardProps {
  /** 用户 ID */
  userId: string
  userName: string
  /** 点击回调 */
  onClick?: (userId: string) => void
}

// ✅ 状态显式类型
const [user, setUser] = useState<User | null>(null)

// ❌ 避免 any
const data: any = {} // 不推荐
```

### 性能优化模式

```typescript
// 缓存计算值
const computedValue = useMemo(() => compute(a, b), [a, b])

// 缓存事件处理函数
const handleClick = useCallback(() => {}, [deps])

// 纯展示组件优化
export const Avatar = React.memo<AvatarProps>(({ url }) => <img src={url} />)
```

## 组件拆分策略

### 何时拆分

- 组件超过 **200 行**
- UI 模式在 **2 处以上**复用
- 包含多个语义独立的 UI 块

### 拆分方式

```tsx
// ✅ 主组件负责组合
export function ProductCard({ product }: ProductCardProps) {
  return (
    <View>
      <ProductCardHeader name={product.name} />
      <ProductCardContent product={product} />
      <ProductCardActions product={product} />
    </View>
  )
}

// ✅ 子组件用 React.memo
export const ProductCardHeader = React.memo<HeaderProps>(({ name }) => {
  return <View>...</View>
})
```

### 推荐目录结构

```
product-card/
├── index.tsx           # 主组件(组合子组件)
├── types.ts            # 类型定义
└── components/         # 子组件
    ├── ProductCardHeader.tsx
    ├── ProductCardContent.tsx
    └── ProductCardActions.tsx
```

## VantUI + Tailwind 使用规范

### 组件选择优先级

1. **🥇 VantUI 组件**(包括 Layout、Grid 等布局组件)
2. **🥈 VantUI + Tailwind 组合**
3. **🥉 扩展 VantUI**
4. **🏅 自定义组件**

### 样式选择优先级

1. **🥇 Tailwind 类**(布局、间距、颜色)
2. **🥈 VantUI props**(组件特定配置)
3. **🥉 内联 style**(动态计算样式)

### VantUI 常用组件

```typescript
import { Button, Field, Icon, Tag } from '@antmjs/vantui/es'
import { Dialog, Empty, Loading, Toast } from '@antmjs/vantui/es'
```

**使用场景:**

- ✅ 基础交互(按钮、输入、选择器)
- ✅ 反馈组件(加载、空状态、弹窗)
- ❌ 业务特定 UI(产品卡片等)

### Tailwind 常用类

```typescript
'flex flex-col gap-4' // 垂直布局
'flex items-center justify-between' // 水平对齐
'text-base font-bold text-gray-900' // 文本
'bg-white rounded-2xl p-4 shadow-sm' // 卡片
```

### 扩展 VantUI 示例

```tsx
import { Tag } from '@antmjs/vantui/es'

export interface StatusTagProps extends Omit<TagProps, 'color'> {
  status: 'pending' | 'active' | 'completed'
}

const CONFIG = {
  pending: { color: '#FFF7E6', textColor: '#FA8C16' },
  active: { color: '#F6FFED', textColor: '#52C41A' },
} as const

export function StatusTag({ status, ...props }: StatusTagProps) {
  const config = CONFIG[status]
  return <Tag color={config.color} textColor={config.textColor} {...props} />
}
```

## 模式匹配(ts-pattern)

### 何时使用

| 场景               | 推荐方式                  |
| ------------------ | ------------------------- |
| 2 个分支           | 三元运算符                |
| 3-5 个分支         | `switch` 或 `match`       |
| 5+ 个分支/多维条件 | `match` + 子组件          |
| 需要类型守卫       | `match` + `.exhaustive()` |

### 基本用法

```tsx
import { P, match } from 'ts-pattern'

// ✅ 模式匹配
return match({ variant, data })
  .with({ variant: 'featured', data: P.not(P.nullish) }, () => <FeaturedWithData />)
  .with({ variant: 'featured' }, () => <FeaturedSimple />)
  .otherwise(() => <Standard />)
```

### 实战模式

```tsx
// 组件变体渲染
export const ProductCard = (props) => {
  return match(props)
    .with({ compact: true }, () => <CompactCard {...props} />)
    .with({ variant: 'featured' }, () => <FeaturedCard {...props} />)
    .otherwise(() => <StandardCard {...props} />)
}

// 状态驱动按钮
const getActions = (item) =>
  match(item.status)
    .with('pending-payment', () => [
      { label: '立即支付', action: 'pay' },
      { label: '取消', action: 'cancel' },
    ])
    .with('active', () => [{ label: '查看详情', action: 'view' }])
    .otherwise(() => [])
```

## 国际化(i18n)

### 基本使用

```tsx
import { useTranslation } from 'react-i18next'

export function UserProfile() {
  const { t } = useTranslation()
  return (
    <View>
      <Text>{t('user.profile.title')}</Text>
      <Button>{t('common.button.submit')}</Button>
    </View>
  )
}
```

### 规范

- ✅ 使用命名空间: `t('common.button.confirm')`
- ❌ 避免硬编码: `<Tag>进行中</Tag>` → `<Tag>{t('status.active')}</Tag>`

## 数据组件规范

### 加载状态

```tsx
// 整个页面/大区块 - 使用 Skeleton
if (loading && !data) {
  return (
    <View className="p-4 bg-white rounded-lg">
      <Skeleton title row={3} />
    </View>
  )
}

// 按钮加载
;<Button loading={isSubmitting} loadingText="保存中..." type="primary">
  保存
</Button>
```

### 异常状态

```tsx
// 错误状态 + 重试
if (error) {
  return (
    <Empty image="network" description="加载失败,请检查网络">
      <Button round type="primary" size="small" onClick={refetch}>
        刷新重试
      </Button>
    </Empty>
  )
}

// 空状态
if (list.length === 0) {
  return <Empty description="暂无数据" />
}
```

## 代码组织顺序

```typescript
export function Component({ prop }: Props) {
  // 1. Hooks
  const { t } = useTranslation()

  // 2. 状态
  const [data, setData] = useState(null)

  // 3. 副作用
  useEffect(() => {}, [])

  // 4. 事件处理
  const handleClick = useCallback(() => {}, [])

  // 5. 计算值
  const computed = useMemo(() => {}, [])

  // 6. 条件渲染
  if (loading) return <Loading />

  // 7. 主渲染
  return <View>...</View>
}
```

## 命名规范

```typescript
// ✅ 组件: PascalCase 名词
UserCard.tsx

// ✅ 变量: camelCase 语义化
const isItemCompleted = item.status === 'COMPLETED'

// ✅ 事件: handle + 动词 + 名词
const handleSubmitForm = () => {}

// ✅ 布尔值: is/has/should/can 前缀
const isLoading = true
const canEdit = user.role === 'admin'

// ✅ Test ID: 遵循 Testing Standards
// 详见: ../../shared/testing-standards.md
// btn-[action]-[context], input-[field]-[context]
// <Button data-testid="btn-submit-login" />
```

## 综合示例

```tsx
import { useTranslation } from 'react-i18next'

import { Button, Tag } from '@antmjs/vantui/es'
import { Text, View } from '@tarojs/components'

export function ProductCard({ product }: Props) {
  const { t } = useTranslation()

  return (
    <View className="bg-white rounded-2xl p-4 shadow-sm">
      <View className="flex items-center gap-3 mb-3">
        <View
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: product.iconBg }}
        >
          <Text>{product.icon}</Text>
        </View>

        <View className="flex-1">
          <Text className="text-base font-bold">{product.title}</Text>
          <Text className="text-sm text-gray-500">{product.desc}</Text>
        </View>

        {product.isHot && (
          <Tag color="#FEE" textColor="#FF4D4F">
            {t('common.hot')}
          </Tag>
        )}
      </View>

      <View className="flex gap-2">
        <Button type="primary" size="small" round className="flex-1">
          {t('product.buy_now')}
        </Button>
        <Button type="default" size="small" round>
          {t('product.view_detail')}
        </Button>
      </View>
    </View>
  )
}
```

## 常见错误与解决方案

### 错误 1: 忘记国际化

```tsx
// ❌ 错误
<Tag>进行中</Tag>

// ✅ 正确
const { t } = useTranslation()
<Tag>{t('status.active')}</Tag>
```

### 错误 2: 不使用 VantUI 布局组件

```tsx
// ❌ 错误(自己写 flex)
<View style={{ display: 'flex', flexDirection: 'column' }}>

// ✅ 正确(使用 Tailwind 或 VantUI Grid)
<View className="flex flex-col">
```

### 错误 3: 组件过度膨胀

```tsx
// ❌ 一个 300 行的组件
export function MassiveCard() {
  /* 300 lines */
}

// ✅ 拆分为多个子组件
export function ProductCard() {
  return (
    <View>
      <ProductCardHeader />
      <ProductCardContent />
      <ProductCardActions />
    </View>
  )
}
```

## 参考资源

- [VantUI 官方文档](https://antmjs.github.io/vantui/)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [Taro 官方文档](https://taro-docs.jd.com/)
- [ts-pattern 文档](https://github.com/gvergnaud/ts-pattern)

---

**遵循本规范确保:**
✅ 类型安全 | ✅ 代码质量 | ✅ 国际化支持 | ✅ 可维护性 | ✅ 预览一致性
