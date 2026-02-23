# Web 性能优化指南 (Web Performance Optimization)

提升 Web 项目和 Taro 小程序加载速度与交互流畅度的实战手册。

## 1. 核心指标 (Vitals)

- **LCP (Largest Contentful Paint)**: 最大内容绘制时间。目标: < 2.5s。
- **FID (First Input Delay)**: 首次输入延迟。目标: < 100ms。
- **CLS (Cumulative Layout Shift)**: 累计布局偏移。目标: < 0.1。

## 2. 资源加载优化

- **Gzip/Brotli 压缩**: 确保 Nginx 开启了静态资源压缩。
- **图片优化**:
  - 使用 WebP 格式。
  - 实施 `Lazy Load` (对非首屏图片)。
  - 使用响应式图片 (`srcset`) 适配不同屏寬。
- **CDN**: 将主 JS/CSS 和媒体文件分发到 CDN 节点。

## 3. 代码与执行优化

- **Code Splitting**: 使用 React 的 `lazy` 和 `Suspense` 按需加载路由。
- **Tree Shaking**: 确保依赖库支持 Tree Shaking, 减少打包体积。
- **依赖优化**: 检查 `package.json`, 移除过大或不必要的库（使用 Webpack Bundle Analyzer 分析）。
- **减少阻塞**: 尽量不要在 `<head>` 放置非必要的同步脚本。

## 4. 渲染性能

- **避免重排 (Reflow)**: 修改 `transform` 和 `opacity` 而非 `top` 或 `left`。
- **React 优化**:
  - 合理使用 `useMemo` 和 `useCallback` 防止子组件无效重渲染。
  - 使用虚拟列表 (`react-window` 或 `react-virtualized`) 处理海量列表展示。
- **小程序特定 (Taro)**:
  - 减少 `setData` 的频率和数据量。
  - 避免在滚动事件中进行高复杂度运算。

## 5. 缓存策略

- **HTTP 缓存**: 正确配置 `Cache-Control` (强缓存与协商缓存)。
- **Service Worker**: 使用 Workbox 进行离线缓存和预加载。
- **API 缓存**: 对于变动不频繁的数据, 在前端内存中进行简易缓存。
