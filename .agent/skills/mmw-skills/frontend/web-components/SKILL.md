---
name: web-component-development
description: 指导基于 Chakra UI v3、React 和 TypeScript 开发 Web 组件的专家工具。当用户需要创建或重构 Web 组件、需要组件开发最佳实践指导时使用此 skill。
---

# Web 组件开发指南

## 何时使用此 skill

- 用户需要创建新的 Web 组件
- 用户需要重构现有 Web 组件以符合规范
- 用户询问 Web 组件的最佳实践
- 用户需要基于 Chakra UI v3 进行组件开发
- 用户提到组件封装、组件拆分、样式规范等话题

## 技术栈

> 详细技术选型请参阅: [MMW Tech Stack Knowledge](../../tech-stack-knowledge/SKILL.md)

**核心摘要:** Chakra UI v3 + React + TypeScript + lucide-react (Icons)

## 开发核心原则

遵循以下优先级顺序进行组件开发:

1. **优先使用 Chakra UI** - 使用官方组件及 CLI Snippets
2. **样式优先用 Props** - 布局和基础样式优先使用 Chakra Props (如 `p={4}`, `bg="bg.panel"`)
3. **组合而非重写** - 基于现有组件组合和扩展
4. **语义化子组件** - 避免单一组件膨胀(超过 200 行需拆分)
5. **模式匹配优先** - 使用 `ts-pattern` 替代 if-else

## 组件开发检查清单

### 设计阶段

- [ ] 确认是否可以直接使用 Chakra UI 现有组件
- [ ] 查阅 `docs/0-product-design/4-ui-design/` 确认设计规范
- [ ] 查阅 `docs/5-implementation/web/README.md` 了解组件开发规范
- [ ] 确认组件拆分策略(单一组件 vs 多个子组件)
- [ ] 规划 Props 接口和类型定义
- [ ] 确定是否需要状态管理和副作用

### 实现阶段

- [ ] 使用 TypeScript interface + JSDoc 定义 Props
- [ ] 优先使用 Chakra Style Props 而非自定义样式
- [ ] 使用 Semantic Tokens(`bg.panel`, `fg.muted` 等)
- [ ] 使用 `lucide-react` 或 `react-icons` 处理图标
- [ ] 对于复杂条件逻辑,使用 `ts-pattern` 进行模式匹配
- [ ] 纯展示组件使用 `React.memo` 优化性能
- [ ] 使用 `useMemo` 和 `useCallback` 缓存计算和回调

### 验证与记录

- [ ] 组件功能是否按预期工作（手动测试或单元测试）
- [ ] 是否在不同浏览器和屏幕尺寸下验证显示效果
- [ ] **记录验证结果到 Walkthrough 文档** (`docs/10-project-management/walkthrough/`)
  - 记录实现的组件功能和特性
  - 记录测试验证结果和截图
  - 记录遇到的问题和解决方案
  - 参考 [Documentation Skill](../../documentation/SKILL.md) 中的 Walkthrough 模板

### 数据组件特殊要求

- [ ] 组件不超过 200 行(超过则拆分)
- [ ] 避免使用 `any` 类型
- [ ] 事件处理函数命名遵循 `handle + 动词 + 名词` 格式
- [ ] 布尔值命名使用 `is/has/should/can` 前缀
- [ ] 添加必要的 JSDoc 注释

### 数据组件特殊要求

- [ ] 实现加载状态(Skeleton / Spinner / Button loading)
- [ ] 实现错误状态(显示错误信息 + 重试按钮)
- [ ] 实现空状态(Empty State UI)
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
export const Avatar = React.memo<AvatarProps>(({ url }) => <Image src={url} />)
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
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden">
      <ProductCardHeader title={product.name} />
      <ProductCardContent product={product} />
      <ProductCardActions product={product} />
    </Box>
  )
}

// ✅ 子组件独立封装
export const ProductCardHeader = ({ title }: HeaderProps) => {
  return <HStack>...</HStack>
}
```

### 推荐目录结构

```
product-card/
├── index.tsx           # 主组件(组合子组件)
├── types.ts            # 类型定义
└── components/         # 子组件
    ├── product-card-header.tsx
    ├── product-card-content.tsx
    └── product-card-actions.tsx
```

## 样式规范

### 优先级

1. **🥇 Chakra Style Props** - `p={4}`, `color="fg.muted"`
2. **🥈 Semantic Tokens** - `bg="bg.panel"`, `borderColor="border.muted"`
3. **🥉 CSS Variables** - `css={{ "--custom-height": "100px" }}`

### Semantic Tokens(语义化 Token)

Chakra v3 提供自动适配亮/暗色模式的语义 Token:

- 背景: `bg.panel`, `bg.subtle`, `bg.muted`
- 前景: `fg`, `fg.muted`, `fg.subtle`
- 边框: `border`, `border.muted`

```tsx
// ✅ 使用语义 Token(自动适配 Light/Dark)
<Box bg="bg.panel" color="fg" borderColor="border.muted" borderWidth="1px" />

// ❌ 避免硬编码颜色
<Box bg="white" color="black" />
```

### Color Palette

v3 中使用 `colorPalette` 替代 `colorScheme`:

```tsx
<Button colorPalette="blue" variant="solid">保存</Button>
<Badge colorPalette="green">已完成</Badge>
```

## 图标使用

Chakra v3 移除了 `@chakra-ui/icons`,改用 `lucide-react` 或 `react-icons`:

```tsx
import { LuSearch } from 'react-icons/lu'

import { IconButton } from '@chakra-ui/react'

;<IconButton aria-label="Search">
  <LuSearch />
</IconButton>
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
return match({ variant, status }))
  .with({ variant: 'featured', status: P.not(P.nullish) }, () => <FeaturedActive />)
  .with({ variant: 'featured' }, () => <FeaturedSimple />)
  .otherwise(() => <Standard />)

// ❌ 嵌套 if-else
if (variant === 'featured') {
  if (status) return <FeaturedActive />
  return <FeaturedSimple />
} else {
  return <Standard />
}
```

## 数据组件规范

### 加载状态

```tsx
// 整个页面/大区块 - 使用 Skeleton
if (loading && !data) {
  return (
    <Stack gap={4} p={4} borderWidth="1px" rounded="lg">
      <Skeleton height="20px" width="40%" />
      <Skeleton height="20px" />
      <Skeleton height="20px" width="80%" />
    </Stack>
  )
}

// 按钮加载
;<Button loading={isSubmitting} loadingText="Saving..." colorPalette="blue">
  Save
</Button>
```

### 异常状态

```tsx
// 错误状态 + 重试
if (error) {
  return (
    <VStack p={8} borderWidth="1px" rounded="lg" align="center" gap={4}>
      <Text color="fg.error">无法加载数据</Text>
      <Button variant="outline" onClick={refetch} size="sm">
        刷新重试
      </Button>
    </VStack>
  )
}

// 空状态
if (list.length === 0) {
  return (
    <VStack p={12} color="fg.muted" gap={2}>
      <LuInbox />
      <Text>暂无数据</Text>
    </VStack>
  )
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

  // 6. 渲染
  return <Box>...</Box>
}
```

## 命名规范

```typescript
// ✅ 文件名: kebab-case
user - card.tsx
product - list.tsx

// ✅ 组件名: PascalCase
export function UserCard() {}

// ✅ 变量: camelCase
const isVisible = true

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
import { LuShoppingCart } from 'react-icons/lu'

import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react'

export interface ProductCardProps {
  product: {
    id: string
    name: string
    price: number
    image: string
  }
  onAddToCart: (productId: string) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { t } = useTranslation()

  const handleAddToCart = useCallback(() => {
    onAddToCart(product.id)
  }, [product.id, onAddToCart])

  return (
    <Box bg="bg.panel" borderWidth="1px" borderColor="border" rounded="lg" p={4}>
      <VStack align="start" gap={3}>
        <Box w="full" h="200px" bgImage={product.image} bgSize="cover" rounded="md" />

        <VStack align="start" gap={1} flex={1}>
          <Text fontSize="lg" fontWeight="bold" color="fg">
            {product.name}
          </Text>
          <Text fontSize="2xl" color="colorPalette.600">
            ${product.price}
          </Text>
        </VStack>

        <Button
          w="full"
          colorPalette="blue"
          onClick={handleAddToCart}
          leftIcon={<LuShoppingCart />}
        >
          {t('product.addToCart')}
        </Button>
      </VStack>
    </Box>
  )
}
```

## 参考资源

- [Chakra UI v3 Documentation](https://www.chakra-ui.com/)
- [Lucide React Icons](https://lucide.dev/guide/packages/lucide-react)
- [ts-pattern Documentation](https://github.com/gvergnaud/ts-pattern)

---

**遵循本规范确保:**
✅ 类型安全 | ✅ 设计一致性 | ✅ 国际化支持 | ✅ 易维护 | ✅ 预览一致性
