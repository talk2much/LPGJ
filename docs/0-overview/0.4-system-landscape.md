---
title: 系统全景图
version: v2.0
status: Review
author: Antigravity
last_updated: 2026-01-22
---

# 系统全景图 (System Landscape)

## 1. 概述 (Introduction)

本文件描述了旅拍平台的整体技术地形。系统通过 **Web(网页) 容器技术** 实现商户与专家的专业化操作，并采用 **混合 AI(人工智能) 调度架构**，集成行业领先的图像处理算法（SaaS + 原生模型），支撑从底片上传到大师级交付的全链路。

---

## 2. 逻辑架构视图 (Logical Architecture)

系统由三个核心层面组成：终端分发层、领域服务层、以及外部 AI 赋能层。

### 2.1 终端分发层 (Web-Based Terminals)

完全基于 Web 技术栈，无需安装客户端，通过浏览器提供专业级交互：

- **商家 Web 工作台 (Merchant Web Portal):**
  - *技术要点：* 采用 Web Workers 实现大文件分片并行上传，直接对接云存储 OSS(对象存储服务) 后端，规避浏览器内存限制。
  - *核心场景：* 相册管理、售卖策略配置、**自然语言备注输入**。
- **专家 Web 工作站 (Expert Web Station):**
  - *技术要点：* 低延迟渲染预览流，集成语义化控制台，支持指令与效果的实时反馈。
  - *核心场景：* 任务认领、**语义化指令下发**、大师片定稿。
- **平台 Web 工作台 (Platform Web Workbench):**
  - *技术要点：* 综合管理后台，可视化数据看板，全链路资源调度监控。
  - *核心场景：* 商家入驻审核、专家资质认证、纠纷仲裁、财务结算管理、AI 模型策略配置。
- **用户小程序 (Customer Mini-Program):**
  - *技术要点：* 微信小程序原生开发，支持高清图片流畅加载与沉浸式交互。
  - *核心场景：* 选片预览、加购支付、高清原图下载。
- **商家小程序 (Merchant Mini-Program):**
  - *技术要点：* 轻量级移动端管理入口，与 Web 工作台数据同步。
  - *核心场景：* 移动端订单管理、实时消息通知、财务概览、客户沟通。
- **平台运营小程序 (Platform Operator Mini-Program):**
  - *技术要点：* 运营后台的移动端延伸，支持实时监控与审批。
  - *核心场景：* 专家任务调度、服务质量监控、异常订单处理、结算审核。

### 2.2 领域服务层 (DDD Bounded Contexts)

- **Production Orchestrator (生产编排器):**
  - **普通精修 (Standard Retouching):** 自动化流水线。全量底片直接路由至 **基础 AI 管线 (Base AI Pipeline)**，执行标准化的美颜与调色。
  - **大师精修 (Master Retouching):**
    1. **任务分派 (Task Dispatch):** 将任务路由至专家大厅。
    2. **策略定义 (Strategy Definition):** 专家根据底片分析问题并制定优化方向（自然语言）。
    3. **图像理解 (Image Understanding):** 系统解析专家意图，结合图像内容生成结构化参数。
    4. **AI 执行 (AI Execution):** 驱动生成式模型完成针对性的高阶修图。
- **Commercial Context (交易上下文):** 处理套餐售卖、用户选片加购、以及涉及多方（平台/商家/专家）的资金结算。

### 2.3 AI 引擎层 (AI Engine Layer)

针对不同的修图级别，系统通过 API(应用程序接口) 集成不同的技术引擎：

1. **标准管道 (Standard Pipeline) - 效率优先:**
   - 集成 **美图云修 (Meitu Cloud)**：执行全量底片的 L1 自动化处理（皮肤美化、色彩校正、环境优化）。
2. **大师管道 (Master Pipeline) - 审美优先:**
   - 集成 **Google Nanobanana / 字节 SeeDream / 阿里 Qwen-VL** 等多模态与生成式模型。
   - 专家通过指令驱动这些模型进行局部重绘、艺术风格化及深度液化。

---

## 3. 技术拓扑与集成逻辑

```mermaid
graph TD
    subgraph "前端终端 (Web/Mobile)"
        M[商家 Web 工作台]
        E[专家 Web 工作站]
        PW[平台 Web 工作台]
        C[用户小程序]
        MM[商家小程序]
        OM[平台运营小程序]
    end

    subgraph "业务服务层 (SaaS Backend)"
        API[API Gateway]
        RC[修图编排中心]
        SC[语义/指令解析器]
        TC[交易与分账服务]
    end

    subgraph "外部 AI 生产线"
        Meitu[美图云修 API]
        AdvAI["高级 AI 模型库: SeeDream/Nanobanana/Qwen"]
    end

    M & E & PW & C --> API
    API --> RC
    RC -- 基础修片路径 --> Meitu
    RC -- 大师修片路径 --> SC
    SC -- 驱动 --> AdvAI
    TC -->|支付回调| RC
```

---

## 4. 关键技术解决方案 (Key Technical Solutions)

### 4.1 Web 端大文件处理方案

由于放弃了 PC(个人电脑) Native 应用，浏览器端的大文件上传成为关键：

- **解决方案：** 采用 **OSS 浏览器端直传 (Browser Direct Upload)**，利用 STS(临时安全令牌) 授权，通过分片上传 (Multipart Upload) 和断点续传技术，确保 N 张高清图的传输稳定性。

### 4.2 专家端的“实时性”保障

- **解决方案：** 专家工作站与 AI 推理引擎之间建立 **WebSocket 双向通讯**。当专家下达语义指令时，后台 GPU(图形处理器) 集群生成低分辨率预览图并实时回传给 Web 端，待定稿后再渲染高精成片。

### 4.3 混合 AI 管道管理

- **标准修图：** 同步调用美图云修 API，追求高并发与快速回执。
- **大师修片：** 异步任务流。将专家指令映射为模型 Prompt(提示词)。例如，将“肤色更有透明感”转译为 SeeDream 对应的控制参数或权重。

---

## 5. 核心基础设施清单

| 类别 | 推荐选型 | 说明 |
|:-----|:-----|:-----|
| **云存储** | Alibaba Cloud OSS | 纯云原生架构。开启 **Transfer Acceleration** 保证全球大文件上传体验，配合 **OSS-HDFS** 服务支持高吞吐 AI 训练/推理。 |
| **AI 计算** | **PAI-EAS (Elastic Algorithm Service)** | 2026 最佳实践。采用 **Serverless GPU** + **GPU Slicing (显存切片)** 技术。对于长耗时任务使用 **Asynchronous Inference Queue (异步推理队列)** 模式。 |
| **异步编排** | Alibaba Cloud RocketMQ 5.0 | Serverless 版。利用其 **定时/延时消息** 特性管理长耗时 AI 任务的状态轮询与超时重试。 |
| **实时分账** | 微信支付服务商模式 | 支撑佣金扣除与实时结算。 |

---

## 6. 系统设计原则 (Architectural Principles)

- **浏览器无关性 (Browser Agnostic):** 确保工作台在 Chrome/Edge 等主流浏览器下的性能一致性。
- **算法可插拔 (Algorithm Pluggability):** 均通过抽象接口集成，支持未来快速切换更好的 AI 供应商。
- **意图追溯 (Intent Traceability):** 商家备注、专家指令、AI 响应记录需全量存证，用于后续 AI 自动化训练。

---

## 变更记录

| 版本 | 日期 | 作者 | 变更说明 |
|:-----|:-----|:-----|:---------|
| v2.0 | 2026-01-22 | Antigravity | 初始重写版本，符合新文档规范 |
