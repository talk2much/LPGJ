# 📄 2.1 统一语言 (Ubiquitous Language)

## 1. 概述

统一语言是领域驱动设计的核心基石。本文档定义了旅拍平台所有利益相关者（产品、开发、运营、商家）必须共同遵守的业务术语，确保从需求沟通到代码实现的一致性。

> [!IMPORTANT]
> 所有代码中的类名、变量名、API 命名必须严格遵循本文档定义的英文术语。

---

## 2. 核心业务实体 (Core Entities)

### 2.1 资产类 (Assets)

| 中文术语 | 英文术语 | 定义 | 示例 |
|---------|---------|------|------|
| 底片 | `RawPhoto` | 商家上传的原始未修图片（JPG 格式），是所有后续加工的源头 | 一次拍摄的 500 张 JPG 文件 |
| 初修片 | `BaseRetouch` | 经过 L1 自动化处理的底片，具备基础观赏性 | AI 自动美肤、色彩校正后的图 |
| 标准精修款 | `StandardRetouch` / `X` | 从初修片中选出，经 AI 确认的可售卖资产 | 商家选定的 50 张进入货架的精修图 |
| 大师定制款 | `MasterRetouch` / `Y` | 由专家 + AI 深度加工的高溢价艺术资产 | 经专家语义指令打磨的 10 张封面级作品 |
| 销售货架 | `SalesShelf` | 用户可见的、已完成生产的可购买照片集合 | 小程序中展示的全部 X + Y 照片 |

### 2.2 角色类 (Actors)

| 中文术语 | 英文术语 | 定义 |
|---------|---------|------|
| 商家 | `Merchant` | 平台付费客户，拍摄服务的提供者，经营决策主体 |
| 修图专家 | `RetouchExpert` / `Expert` | 大师修片的审美服务提供者，语义指令的发出者 |
| 终端用户 | `Customer` / `EndUser` | 拍摄服务的消费者，照片的最终购买者 |
| 平台运营方 | `Platform` / `Operator` | 生态维护者，负责算力调度与资金结算 |

### 2.3 订单与交易类 (Commerce)

| 中文术语 | 英文术语 | 定义 |
|---------|---------|------|
| 相册 | `Album` | 一次拍摄订单对应的底片集合，是商家管理的基本单位 |
| 售卖套餐 | `SalesPackage` | 商家配置的产品组合，定义 X/Y 数量与价格 |
| 商家下单码 | `MerchantOrderCode` | 商家入驻后生成的唯一标识（QR码/链接），用于引导用户进入商城 |
| 生产工单 | `ProductionOrder` | 商家提交的修图任务请求，触发生产流程 |
| 返修申请 | `RevisionRequest` | 用户针对已购照片提出的修改需求，包含具体的修改意见 |
| 用户订单 | `CustomerOrder` | 用户在小程序中的购买记录 |
| 分账记录 | `Settlement` | 一笔交易的资金分配明细（平台佣金 + 商家收入） |

---

## 3. 核心业务动作 (Actions & Commands)

### 3.1 生产阶段

| 中文术语 | 英文术语 | 定义 |
|---------|---------|------|
| 底片上传 | `UploadRawPhotos` | 商家将拍摄的原始照片批量传入平台 |
| 初修处理 | `ApplyBaseRetouch` | 系统对全量底片执行 L1 自动化美化 |
| X 选片 | `SelectForStandard` | 商家从初修片中挑选进入 X（标准精修）管道 |
| Y 选片 | `SelectForMaster` | 商家从底片中挑选进入 Y（大师定制）管道 |
| 前置付费 | `PrepayProduction` | 商家为 Y 任务预付生产费用 |
| 任务分发 | `DispatchTask` | 平台将 Y 任务分配给专家池 |

### 3.2 专家协作阶段

| 中文术语 | 英文术语 | 定义 |
|---------|---------|------|
| 任务认领 | `ClaimTask` | 专家从任务大厅领取待处理的 Y 任务 |
| 商家备注 | `MerchantRemark` | 商家对 Y 片的感性描述（如"希望有电影感"） |
| 语义指令 | `SemanticCommand` | 专家下达的理性语义操作（如"降低高光 +20%"） |
| 实时预览 | `LivePreview` | AI 根据指令生成的低分辨率即时效果 |
| 定稿确认 | `Finalize` | 专家确认修图完成，触发高清渲染 |

### 3.3 交易阶段

| 中文术语 | 英文术语 | 定义 |
|---------|---------|------|
| 扫码选片 | `StartSelection` | 用户扫码进入相册，开始浏览销售货架 |
| 加购 | `AddToCart` | 用户将心仪照片加入购物车 |
| 支付下单 | `PlaceOrder` | 用户完成支付，触发分账流程 |
| 提出返修 | `RequestRevision` | 支付完成后，用户对不满意的照片输入建议并申请返修 |
| 解锁下载 | `UnlockDownload` | 支付完成后，用户获得高清原图下载权 |
| 提现结算 | `WithdrawSettlement` | 商家将已结算资金提现至银行账户 |

---

## 4. 核心业务状态 (States)

### 4.1 相册状态

```
Created → Uploading → Processing → Ready → Selling → Expired/Archived
```

| 状态 | 英文 | 说明 |
|-----|------|------|
| 已创建 | `Created` | 相册初始化，等待上传 |
| 上传中 | `Uploading` | 底片正在上传 |
| 处理中 | `Processing` | 正在执行 L1 初修 |
| 待售卖 | `Ready` | 初修完成，等待商家选片 |
| 售卖中 | `Selling` | 货架已上架，用户可选片 |
| 已过期 | `Expired` | 超过有效期，用户无法访问 |

### 4.2 修图任务状态

```
Pending → Claimed → InProgress → Reviewing → Completed/Rejected
```

| 状态 | 英文 | 说明 |
|-----|------|------|
| 待认领 | `Pending` | 任务在专家大厅等待领取 |
| 已认领 | `Claimed` | 专家已领取，可开始工作 |
| 进行中 | `InProgress` | 专家正在下达指令 |
| 待审核 | `Reviewing` | 专家已定稿，等待商家确认 |
| 已完成 | `Completed` | 任务结束，资产进入货架 |

### 4.3 订单状态

```
Pending → Paid → Settled → Withdrawn
```

---

## 5. 核心业务度量 (Metrics)

| 中文术语 | 英文术语 | 定义 |
|---------|---------|------|
| 选片率 | `SelectionRate` | 用户浏览后加入购物车的比例 |
| 转化率 | `ConversionRate` | 加购后实际付款的比例 |
| 客单价 | `AverageOrderValue` | 单个用户的平均消费金额 |
| 修图投入比 | `ProductionROI` | 商家生产费用与销售收入的比值 |
| 单时产出 | `HourlyOutput` | 专家每小时完成的 Y 任务数量 |

---

## 6. 命名规范 (Naming Conventions)

### 6.1 代码命名

- **类名**：使用 PascalCase，如 `MasterRetouch`, `SalesPackage`
- **变量名**：使用 camelCase，如 `rawPhoto`, `productionOrder`
- **API 路径**：使用 kebab-case，如 `/api/merchant/sales-packages`
- **事件名**：使用 PastTense，如 `PhotoUploaded`, `OrderPlaced`

### 6.2 禁止使用的模糊词汇

| ❌ 禁止 | ✅ 替代 | 原因 |
|--------|--------|------|
| 图片/照片 | RawPhoto / StandardRetouch / MasterRetouch | 需明确资产类型 |
| 精修 | StandardRetouch (X) 或 MasterRetouch (Y) | 需区分等级 |
| 用户 | Merchant / Expert / Customer | 需明确角色 |
| 订单 | ProductionOrder / CustomerOrder | 需区分订单类型 |

---

## 7. 术语关系图

```mermaid
graph TD
    subgraph "资产生命周期"
        RP[RawPhoto 底片] --> BR[BaseRetouch 初修片]
        BR --> SR[StandardRetouch X]
        BR --> MR[MasterRetouch Y]
        SR --> SS[SalesShelf 销售货架]
        MR --> SS
    end

    subgraph "角色交互"
        M[Merchant 商家] -->|上传| RP
        M -->|选片付费| PO[ProductionOrder]
        E[Expert 专家] -->|语义指令| MR
        C[Customer 用户] -->|购买| CO[CustomerOrder]
    end
```

---

> [!TIP]
> 新加入团队的成员应首先阅读本文档，并在 PR 评审中严格检查术语使用的一致性。
