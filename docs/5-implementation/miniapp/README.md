---
title: 小程序实现指南
description: 原生微信小程序开发规范
tags: [miniapp, wechat, native-miniapp, implementation]
version: 1.0.0
last_updated: { { DATE } }
---

# 小程序实现指南

本文档描述旅拍管家原生微信小程序的开发规范。项目不使用 Taro 作为构建、组件或运行时底座。

## 项目结构

```text
apps/user-miniapp/
├── project.config.json
├── scripts/
│   └── verify-native-miniapp.mjs
├── src/
│   ├── app.js
│   ├── app.json
│   ├── app.wxss
│   ├── sitemap.json
│   └── pages/
│       └── index/
│           ├── index.js
│           ├── index.json
│           ├── index.wxml
│           └── index.wxss
└── package.json
```

商家小程序和员工小程序也按同样结构落地。小程序公共能力放在 `packages/miniapp-common`，原生小程序组件放在 `packages/lp-mobile-design/miniprogram`。

## 应用配置

```json
{
  "pages": ["pages/index/index"],
  "window": {
    "navigationBarTitleText": "旅拍管家",
    "navigationBarBackgroundColor": "#ffffff",
    "navigationBarTextStyle": "black"
  },
  "sitemapLocation": "sitemap.json"
}
```

页面配置放在页面同目录 `index.json`：

```json
{
  "navigationBarTitleText": "首页",
  "usingComponents": {
    "lp-button": "@lpgj/lp-mobile-design/base/button/index"
  }
}
```

## 页面开发

```js
Page({
  data: {
    loading: true,
    errorText: '',
    list: [],
  },

  onLoad() {
    this.loadData()
  },

  async loadData() {
    this.setData({ loading: true, errorText: '' })
    try {
      const list = await fetchPageData()
      this.setData({ list })
    } catch (error) {
      this.setData({ errorText: '加载失败，请稍后重试' })
    } finally {
      this.setData({ loading: false })
    }
  },
})
```

页面必须覆盖 Loading、Empty、Error、Success、Disabled 和 Submitting 状态。页面栈、分享入口、授权、订阅消息、安全区和底部操作栏需要在页面设计阶段确认。

## 组件开发

公共组件进入 `packages/lp-mobile-design/miniprogram`：

```text
packages/lp-mobile-design/miniprogram/
├── base/
│   └── button/
├── business/
│   └── status-tag/
└── templates/
    └── page-shell/
```

小程序组件使用原生 `Component`、WXML、WXSS 和组件 JSON，不直接照搬 Web 组件 API，不引入 VantUI 作为核心设计系统依赖。复杂第三方组件只能在具体业务 app 局部评估和使用。

## API 调用

跨端契约以 `packages/contracts/src/*.contract.ts` 为准。原生小程序请求适配放在 `packages/miniapp-common`，底层使用 `wx.request`：

```ts
import { createNativeMiniappApiAdapter } from '@lpgj/miniapp-common'

const adapter = createNativeMiniappApiAdapter()
```

授权态、401 重定向、token 清理和错误映射应在公共请求适配或页面 hook 中统一处理，不写进展示组件。

## 表单

小程序表单遵循 `docs/standards/14-form-development-standard.md`：

- 使用原生输入、选择器、事件和校验封装。
- 必填、单位、范围、格式和禁用原因必须可见。
- 提交按钮必须处理 submitting/disabled，避免重复提交。
- 接口错误必须映射到字段级或表单级提示。

## 验证

- `pnpm --filter user-miniapp build:weapp`：校验原生小程序结构。
- 微信开发者工具：打开对应 `project.config.json` 进行页面预览、真机预览和上传前检查。
- E2E 验收需要使用 `miniprogram-automator` 连接微信开发者工具。

## 参考资料

- 微信小程序官方文档：https://developers.weixin.qq.com/miniprogram/dev/framework/
- 小程序 npm 文档：https://developers.weixin.qq.com/miniprogram/dev/devtools/npm.html
