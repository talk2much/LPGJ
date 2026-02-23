---
name: ui-refinement
description: 指导前端和设计对组件进行视觉调优的专家工具。当用户提到组件的文字大小、布局错位、间距、对齐、颜色、阴影等视觉问题需要调整时使用此 skill。
---

# UI 调优专家

## 何时使用此 skill

- 组件视觉呈现与设计稿不符
- 文字大小、行高、字重等排版问题
- 元素布局错位、间距不当
- 响应式适配问题
- 颜色、阴影、圆角等视觉细节需要优化
- 需要进行组件视觉质量审查

## 调优检查清单

### 设计还原度检查

- [ ] 对比设计稿,检查组件尺寸是否准确
- [ ] 验证颜色值是否使用设计令牌(Design Tokens)
- [ ] 确认间距是否符合设计系统规范
- [ ] 检查字体、字号、字重、行高是否一致
- [ ] 验证圆角、阴影、边框是否匹配

### 视觉层次检查

- [ ] 标题层级是否清晰(h1-h6 或对应的文本样式)
- [ ] 主次信息的视觉权重是否合理
- [ ] 交互元素的视觉反馈是否明确
- [ ] 信息密度是否适中,避免拥挤或过于稀疏

### 响应式适配检查

- [ ] 移动端(375px, 414px)布局是否正常
- [ ] 平板端(768px, 1024px)布局是否正常
- [ ] 桌面端(1280px, 1920px)布局是否正常
- [ ] 极端尺寸下是否有布局崩溃
- [ ] 断点切换是否平滑

### 可访问性检查

- [ ] 文字对比度是否符合 WCAG AA 标准(至少 4.5:1)
- [ ] 触摸目标是否足够大(至少 44x44px)
- [ ] 焦点状态是否清晰可见
- [ ] 屏幕阅读器支持是否完善

## 调优工作流程

### 1. 问题诊断阶段

**收集信息:**

- 获取设计稿或视觉参考
- 了解出现问题的具体场景和设备
- 确认技术栈(Web/小程序,框架版本)
- 查看现有代码实现

**定位问题:**

- 使用浏览器开发者工具检查元素
- 对比设计稿与实际渲染差异
- 识别问题类型(排版/布局/颜色/间距/响应式)

### 2. 解决方案设计阶段

**制定调优策略:**

- 优先使用设计令牌和系统级变量
- 评估是否需要修改组件基础样式还是仅调整使用方式
- 确定最小影响范围,避免过度修改

**准备调优方案:**

- 列出需要修改的属性和具体数值
- 标注修改依据(设计稿/设计系统规范)
- 评估对其他使用场景的影响

### 3. 执行调优阶段

**应用修改:**

- 按照优先级逐项调整
- 每次修改后立即验证效果
- 记录修改内容和原因

**多场景验证:**

- 在不同屏幕尺寸下测试
- 检查不同状态下的表现(默认/悬停/激活/禁用)
- 验证数据动态变化时的表现

### 4. 质量验收阶段

**视觉验收:**

- 像素级对比设计稿
- 检查各种边界情况
- 确认动画过渡是否流畅

**代码质量:**

- 确保样式代码简洁清晰
- 移除无用代码和注释
- 验证是否符合项目代码规范

## 调优指令

### 排版调优

**文字大小问题:**

```css
/* ❌ 错误:硬编码数值 */
font-size: 16px;

/* ✅ 正确:使用设计令牌 */
font-size: var(--font-size-base);
/* 或项目中的对应写法 */
font-size: theme('fontSize.base');
```

**行高问题:**

```css
/* ❌ 错误:固定行高导致文字被截断 */
line-height: 20px;

/* ✅ 正确:使用相对行高 */
line-height: 1.5;
/* 或根据设计系统 */
line-height: var(--line-height-normal);
```

**字体层级:**

- 确保使用语义化的字体大小变量
- 标题应使用 `--font-size-xl` / `--font-size-2xl` 等
- 正文使用 `--font-size-base` / `--font-size-sm`
- 辅助文字使用 `--font-size-xs`

### 布局调优

**间距问题:**

```css
/* ❌ 错误:随意的间距数值 */
margin-bottom: 12px;
padding: 15px 18px;

/* ✅ 正确:使用间距系统 */
margin-bottom: var(--spacing-3); /* 或 theme('spacing.3') */
padding: var(--spacing-4) var(--spacing-5);
```

**对齐问题:**

```css
/* 常见对齐修复 */
display: flex;
align-items: center; /* 垂直居中 */
justify-content: space-between; /* 水平分布 */
gap: var(--spacing-2); /* 使用 gap 替代 margin */
```

**错位修复 checklist:**

- [ ] 检查父容器是否设置正确的 `display` 属性
- [ ] 验证 flex/grid 的主轴和交叉轴方向
- [ ] 确认是否有多余的绝对定位
- [ ] 检查是否有意外的负 margin
- [ ] 验证盒模型是否一致(`box-sizing: border-box`)

### 颜色调优

```css
/* ❌ 错误:硬编码颜色值 */
color: #333333;
background: rgba(0, 0, 0, 0.1);

/* ✅ 正确:使用语义化颜色令牌 */
color: var(--color-text-primary);
background: var(--color-bg-overlay);
```

**颜色使用原则:**

- 主色调:用于品牌识别和主要操作
- 语义色:成功/警告/错误/信息
- 中性色:文字、边框、背景层次
- 始终优先使用设计令牌,而非直接使用色值

### 阴影和边框调优

```css
/* ❌ 错误:自定义阴影值 */
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

/* ✅ 正确:使用设计系统阴影 */
box-shadow: var(--shadow-md);

/* 边框 */
border: 1px solid var(--color-border-default);
border-radius: var(--radius-md);
```

### 响应式调优

**断点使用:**

```css
/* 移动端优先策略 */
.component {
  /* 基础样式(移动端) */
  font-size: var(--font-size-sm);
  padding: var(--spacing-3);
}

@media (min-width: 768px) {
  .component {
    /* 平板端调整 */
    font-size: var(--font-size-base);
    padding: var(--spacing-4);
  }
}

@media (min-width: 1280px) {
  .component {
    /* 桌面端调整 */
    font-size: var(--font-size-lg);
    padding: var(--spacing-6);
  }
}
```

**常见响应式问题修复:**

- 固定宽度改为相对单位或 flex
- 超长文本添加 `overflow` 处理
- 使用 `clamp()` 实现流式排版
- 图片添加 `max-width: 100%` 防止溢出

### 动画和过渡

```css
/* 平滑过渡 */
transition: all 0.2s ease-in-out;
/* 或更精确的属性控制 */
transition:
  color 0.2s ease,
  background-color 0.2s ease,
  transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* 使用设计令牌 */
transition-duration: var(--duration-normal);
transition-timing-function: var(--easing-standard);
```

## 技术栈适配

### Web (Chakra UI v3 + React)

**获取当前组件样式:**

```tsx
// 检查 Chakra 组件的渲染属性
<Box fontSize="lg" p={4} bg="gray.100">
  {/* 调优时应使用语义化 token */}
</Box>

// ✅ 优化后
<Box fontSize="body.lg" p="4" bg="bg.muted">
  {/* 使用 Chakra v3 的语义化 token */}
</Box>
```

**自定义样式:**

```tsx
// 使用 styled system props
<Box
  sx={{
    fontSize: 'md',
    lineHeight: 'normal',
    color: 'fg.default',
    _hover: {
      color: 'fg.emphasized',
    },
  }}
/>
```

### 小程序 (Taro + Vantui + Tailwind)

**Tailwind 调优:**

```tsx
// ❌ 硬编码数值
<View className="text-[14px] mt-[12px]">

// ✅ 使用 Tailwind 预设
<View className="text-base mt-3">

// ✅ 使用项目自定义 token
<View className="text-body-base spacing-stack-3">
```

**Vantui 组件调优:**

```tsx
// 通过 style props 调整
<Button
  size="large"
  customStyle={{
    fontSize: '16px', // 必要时覆盖
    padding: '12px 24px',
  }}
/>
```

## 调优审查规则

### 必须遵守的规则

1. **设计令牌优先:** 始终优先使用设计系统的 token,避免硬编码
2. **语义化命名:** 使用 `primary`、`emphasis`、`muted` 而非 `blue-500`、`gray-300`
3. **系统化间距:** 使用 4px/8px 基础网格系统
4. **一致性:** 同类元素保持相同的视觉样式
5. **可维护性:** 修改应该是声明式的,而非针对特定场景的 hack

### 需要避免的反模式

- ❌ 使用 `!important` 强制覆盖样式
- ❌ 添加大量魔法数字(如 `margin-top: 13.5px`)
- ❌ 通过绝对定位修复对齐问题
- ❌ 针对单个实例写过于具体的样式选择器
- ❌ 混合使用不同的单位系统(px/rem/em)

### 调优验收标准

**视觉完成定义 (Definition of Done):**

- ✅ 与设计稿的视觉差异在 2px 以内
- ✅ 所有断点下布局正常无错位
- ✅ 动态内容(长文本、多项列表)表现正常
- ✅ 交互状态(hover/focus/active/disabled)符合预期
- ✅ 可访问性对比度和触摸目标达标
- ✅ 代码使用设计令牌,无硬编码
- ✅ 无控制台警告或错误

## 工具和资源

### 推荐浏览器工具

- **Chrome DevTools:**
  - Elements → Computed: 查看最终计算样式
  - Elements → Layout: 调试 Flexbox/Grid
  - Lighthouse: 可访问性审计
- **浏览器插件:**
  - VisBug: 可视化调整元素
  - Pixel Perfect: 设计稿像素对比
  - WCAG Color Contrast Checker: 对比度检测

## 调优沟通模板

### 向用户反馈调优结果

```markdown
## 调优总结

### 修复的问题

1. **文字大小不一致**: 统一使用 `--font-size-base` (16px)
2. **按钮错位**: 修改为 flex 布局,添加 `align-items: center`
3. **间距不规范**: 调整为 `--spacing-4` (16px) 保持系统一致性

### 修改的文件

- `components/button.tsx`
- `pages/dashboard.tsx`

### 验证情况

- ✅ 移动端 (375px) 显示正常
- ✅ 桌面端 (1920px) 显示正常
- ✅ 与设计稿对比无误差
- ✅ 所有交互状态表现正常

### 建议

为避免类似问题,建议在组件开发阶段就严格使用设计令牌。
```

### 询问用户以获取更多信息

当问题描述不清晰时,询问:

1. **视觉参考**: "能否提供设计稿或截图作为参考?"
2. **问题场景**: "这个问题出现在哪个页面/组件?哪个设备或屏幕尺寸?"
3. **期望结果**: "您期望的正确表现是怎样的?"
4. **影响范围**: "这个问题是否在多个地方出现?"

---

## 快速调优命令

当接到调优任务时,按以下步骤执行:

1. **查看问题组件** → 使用 `view_file` 查看相关文件
2. **对比设计系统** → 检查是否使用设计令牌
3. **识别问题类型** → 排版/布局/颜色/响应式
4. **应用修复** → 使用 `replace_file_content` 应用修改
5. **验证结果** → 启动本地服务器验证视觉效果
6. **反馈用户** → 提供调优总结和建议
