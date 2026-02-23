# 🔔 修图生产事件 (Domain Events)

修图生产过程中的关键节点产生的事件，用于通知销售货架更新及状态同步。

## 1. 任务调度事件

### 1.1 TasksDispatched
当一个生产工单支付完成后，系统将其拆解为多个子任务并完成分发。

| 负载 (Payload) | 描述 |
|---------------|------|
| `orderId` | 工单 ID |
| `standardTaskIds` | X 管道任务 ID 列表 |
| `masterTaskIds` | Y 管道任务 ID 列表 |

---

## 2. 成果交付事件

### 1.2 StandardRetouchCompleted (X 管道)
单张标准修图完成。

| 负载 (Payload) | 描述 |
|---------------|------|
| `taskId` | 任务 ID |
| `photoId` | 照片 ID |
| `assetUrl` | 成片 OSS 地址 |
| `thumbnailUrl` | 缩略图地址 |

---

### 1.3 MasterRetouchCompleted (Y 管道)
单张专家精修完成。

| 负载 (Payload) | 描述 |
|---------------|------|
| `taskId` | 任务 ID |
| `expertId` | 专家 ID |
| `assetUrl` | 高清成片地址 |
| `commands` | 最终采用的语义指令集（摘要） |

---

## 3. 质量与运维事件

### 1.4 ProductionFailed
当某个修图环节无法继续（如 AI 服务挂掉、底片损坏）时发布。

| 负载 (Payload) | 描述 |
|---------------|------|
| `taskId` | 任务 ID |
| `errorType` | 错误分类 (API_FAIL, QUALITY_LOW) |
| `message` | 错误详细描述 |

---

### 1.5 QualityCheckPassed/Failed
当 X 管道完成 AI 质量检测时发布。
