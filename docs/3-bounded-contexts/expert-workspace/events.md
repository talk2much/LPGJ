# 🔔 专家工作站事件 (Domain Events)

专家工作站的事件主要涉及任务的认领状态、协作过程以及最终成果的确认。

## 1. 任务生命周期事件

### 1.1 TaskClaimed
当专家在任务大厅成功认领了一个 Y 管道任务时发布。

| 负载 (Payload) | 描述 |
|---------------|------|
| `taskId` | 任务 ID |
| `expertId` | 领取任务的专家 ID |
| `photoId` | 关联的照片 ID |
| `claimedAt` | 认领时间 |

---

### 1.2 TaskInProgress
当专家开始对任务进行第一次语义操作时发布。

| 负载 (Payload) | 描述 |
|---------------|------|
| `taskId` | 任务 ID |
| `startedAt` | 开始操作时间 |

---

### 1.3 TaskFinalized
当专家确认最后一次预览效果并提交定稿时发布。
> **下游影响：** 触发 `Sales Commerce` 货架更新，并开启结算流程。

| 负载 (Payload) | 描述 |
|---------------|------|
| `taskId` | 任务 ID |
| `expertId` | 专家 ID |
| `finalAssetUrl` | 最终成片 OSS 地址 |
| `duration` | 专家实际操作时长（秒） |
| `commandCount` | 使用的语义指令总数 |

---

## 2. 协作与冲突事件

### 1.4 CommandExecuted
每一次语义指令执行成功并生成预览预览图后发布（多用于实时通知或操作审计）。

| 负载 (Payload) | 描述 |
|---------------|------|
| `taskId` | 任务 ID |
| `commandId` | 指令 ID |
| `previewUrl` | 预览图地址 |
| `version` | 会话版本号 |

---

### 1.5 TaskAbandoned
当专家中途放弃任务或因超时被系统收回时发布。

| 负载 (Payload) | 描述 |
|---------------|------|
| `taskId` | 任务 ID |
| `reason` | 放弃原因（如：EXPIRED, MANUAL_RELEASE） |
