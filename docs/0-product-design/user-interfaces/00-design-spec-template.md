# [App/Module Name] Design Spec

> [!NOTE]
> **平台类型**: Web 端应用 / 微信小程序 (请保留其一)
> **文档简述**: 一句话描述该应用/模块的核心定位与设计目标。
> **适用角色**: 产品经理、UI/UX 设计师、前端工程师。

## 1. 设计原则 (Design Principles)
*   **关键词**: 列出 3-5 个核心设计关键词（如：沉浸、高效、智能）。
*   **设计理念**: 简要阐述该端的设计哲学（例如：“Expert Workstation 强调以 AI 为副驾驶的协作感”）。

## 2. 信息架构与导航 (Information Architecture)

### 2.1 全局导航 (Global Navigation)
*   **Web 端**: 说明侧边栏 (Sidebar)、顶栏 (Navbar) 及面包屑 (Breadcrumb) 的层级关系。
*   **小程序端**: 说明底部 TabBar 配置、自定义顶部导航栏 (Custom Navbar) 及页面栈深度的限制。

### 2.2 布局框架 (Layout System)
*   **适配策略**:
    *   *Web*: 响应式断点定义 (Desktop/Tablet)，主体内容区的最大的宽限制。
    *   *MiniApp*: 针对不同屏幕长宽比 (全面屏/非全面屏) 的安全区适配 (Safe Area)。

## 3. 核心交互范式 (Core Interaction Patterns)
根据平台特性描述通用的交互模式：

### 如果是 Web 端:
*   **鼠标交互**: Hover 态、右键菜单、拖拽上传。
*   **键盘快捷键**: 高频操作的快捷键定义 (如 `CMD+S` 保存)。
*   **多任务**: 是否支持多 Tab 标签页或分屏操作。

### 如果是小程序端:
*   **手势驱动**: 下拉刷新、左滑删除、侧滑返回。
*   **触感反馈**: 关键操作的震动反馈 (Taptic Engine)。
*   **原生能力**: 调用摄像头、微信订阅消息、一键手机号登录等。

## 4. 关键页面与流程 (Key Screens & Flows)
按业务优先级列出核心页面及其设计要点。

### 4.1 [页面名称 A] (Page Name A)
*   **页面定位**: 该页面的用户目标。
*   **页面流转 (Page Flow)**:
    *   **上游 (In)**: 从哪里进入 (e.g. 订单列表页 -> 点击卡片)。
    *   **下游 (Out)**: 去向哪里 (e.g. 点击提交 -> 返回上一页)。
*   **UI 构成**:
    *   **Header**: 标题、操作区。
    *   **Body**: 核心内容展示形式（列表、卡片、瀑布流）。
    *   **Footer/Action**: 悬浮按钮、底部操作栏。
*   **交互详项 (Interaction Details)**:
    *   **[控件名称]**: [交互动作] -> [交互结果/反馈]。
    *   *(示例: **提交按钮**: 点击 -> 校验数据，成功 toast 提示并跳转; 失败红框报错。)*
*   **状态视图**:
    *   *Loading*: 加载占位（Skeleton）。
    *   *Empty*: 空状态引导。
    *   *Error*: 异常处理。

## 5. 视觉风格特征 (Visual Style)
*不是通用的 Design System，而是该应用特有的视觉特征。*
*   **色彩倾向**: 该应用的主色调情感（如：B端冷静蓝、C端活力橙）。
*   **平台规范**:
    *   *Web*: Chakra UI V3 + Lucide Icons。字号级差、圆角规则。
    *   *MiniApp*: AntmJS / vantui。遵循微信 Design 组件库的基础规范或自定义程度。
