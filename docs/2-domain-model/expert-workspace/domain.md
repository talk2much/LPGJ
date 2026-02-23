# 📦 专家工作站上下文 (Expert Workspace)

## 1. 上下文概述

| 属性 | 描述 |
|-----|------|
| **职责边界** | 专家任务管理、语义指令解析、实时预览协同 |
| **所属团队** | 专家端团队 |
| **核心聚合** | `ExpertTask`（专家任务）, `SemanticSession`（语义会话） |
| **用户界面** | 专家 Web 工作站 |

> [!IMPORTANT]
> 这是平台的**核心域**，承载"审美价值"输出能力，是 Y 管道的关键环节。

---

## 2. 领域模型

### 2.1 聚合根：ExpertTask（专家任务）

```mermaid
classDiagram
    class ExpertTask {
        +TaskId id
        +ExpertId expertId
        +PhotoId photoId
        +String inputUrl
        +String merchantRemark
        +String revisionOpinion
        +TaskSource source
        +TaskStatus status
        +Priority priority
        +Date deadline
        +Date claimedAt
        +Date finalizedAt
        --
        +claim(expertId)
        +addCommand(command)
        +undo()
        +redo()
        +saveCheckpoint()
        +finalize()
        +requestRevision(reason)
    }

    class SemanticSession {
        +SessionId id
        +TaskId taskId
        +List~SemanticCommand~ commands
        +List~PreviewVersion~ previews
        +Int currentVersion
        --
        +executeCommand(command)
        +rollback(version)
        +getLatestPreview()
    }

    class SemanticCommand {
        +CommandId id
        +CommandType type
        +String target
        +String operation
        +Int intensity
        +String naturalLanguage
        +Date executedAt
    }

    class PreviewVersion {
        +Int version
        +String previewUrl
        +CommandId triggeredBy
        +Int renderTime
        +Date createdAt
    }

    ExpertTask "1" -- "1" SemanticSession
    SemanticSession "1" *-- "many" SemanticCommand
    SemanticSession "1" *-- "many" PreviewVersion
```

### 2.2 值对象

```typescript
// 任务状态
type TaskStatus = 
  | 'Available'   // 待认领
  | 'Claimed'     // 已认领
  | 'InProgress'  // 进行中（专家正在操作）
  | 'Reviewing'   // 待商家确认
  | 'Completed'   // 已完成
  | 'Rejected';   // 被退回

// 优先级
type Priority = 'Normal' | 'High' | 'Urgent';

// 指令类型
type CommandType = 
  | 'ColorAdjust'      // 色彩调整
  | 'SkinRetouch'      // 皮肤处理
  | 'BodyReshape'      // 形体优化
  | 'BackgroundEdit'   // 背景处理
  | 'StyleTransfer'    // 风格迁移
  | 'LightingAdjust'   // 光影调整
  | 'DetailEnhance';   // 细节增强

// 语义指令
interface SemanticCommand {
  id: CommandId;
  type: CommandType;
  target: string;        // 操作目标（如 "face", "background", "全局"）
  operation: string;     // 操作类型（如 "brighten", "smooth", "cinematic"）
  intensity: number;     // 强度 0-100
  naturalLanguage: string;  // 原始自然语言描述
  parameters?: Record<string, any>;  // 扩展参数
}
```

---

## 3. 业务规则

### 3.1 不变量 (Invariants)

| 规则ID | 描述 |
|--------|------|
| EXP-001 | 专家必须通过认证才能认领任务 |
| EXP-002 | 一个任务同时只能被一位专家认领 |
| EXP-003 | 专家同时进行的任务数不超过 10 个 |
| EXP-004 | 任务必须有至少一条语义指令才能定稿 |
| EXP-005 | 定稿后的任务不可再修改 |
| CMD-001 | 指令强度范围为 0-100 |
| CMD-002 | 撤销操作最多保留 50 步历史 |

### 3.2 专家能力模型

```typescript
// 专家等级
type ExpertLevel = 'Junior' | 'Senior' | 'Master';

// 专家画像
interface ExpertProfile {
  expertId: ExpertId;
  name: string;
  level: ExpertLevel;
  specialties: CommandType[];  // 擅长领域
  avgTaskTime: number;         // 平均任务耗时（分钟）
  completedTasks: number;      // 完成任务数
  rating: number;              // 评分 1-5
  maxConcurrentTasks: number;  // 并发任务上限
}

// 任务匹配策略
class TaskMatchingPolicy {
  static match(task: ExpertTask, experts: ExpertProfile[]): ExpertProfile[] {
    return experts
      .filter(e => e.completedTasks >= this.getMinTasksForLevel(task.priority))
      .sort((a, b) => b.rating - a.rating);
  }
  
  static getMinTasksForLevel(priority: Priority): number {
    switch (priority) {
      case 'Urgent': return 50;
      case 'High': return 20;
      default: return 0;
    }
  }
}
```

---

## 4. 语义指令系统

### 4.1 指令分类

| 类型 | 描述 | 示例指令 |
|-----|------|---------|
| **ColorAdjust** | 色彩调整 | 提高饱和度、降低色温、增强对比度 |
| **SkinRetouch** | 皮肤处理 | 磨皮、美白、去痘印、透明感 |
| **BodyReshape** | 形体优化 | 瘦脸、长腿、收腰 |
| **BackgroundEdit** | 背景处理 | 虚化、换天空、去杂物 |
| **StyleTransfer** | 风格迁移 | 电影感、日系、胶片风 |
| **LightingAdjust** | 光影调整 | 补光、阴影、高光控制 |
| **DetailEnhance** | 细节增强 | 锐化、纹理、眼神光 |

### 4.2 指令解析器

```typescript
// 自然语言到结构化指令的转换
class SemanticParser {
  constructor(private nlpService: NLPService) {}

  async parse(naturalLanguage: string): Promise<SemanticCommand> {
    // 1. NLP 意图识别
    const intent = await this.nlpService.extractIntent(naturalLanguage);
    
    // 2. 映射到指令类型
    const commandType = this.mapToCommandType(intent.category);
    
    // 3. 提取参数
    return {
      type: commandType,
      target: intent.target || '全局',
      operation: intent.operation,
      intensity: intent.intensity || 50,
      naturalLanguage: naturalLanguage,
      parameters: intent.parameters
    };
  }
  
  // 常见映射规则
  private mapToCommandType(category: string): CommandType {
    const mapping: Record<string, CommandType> = {
      '色彩': 'ColorAdjust',
      '皮肤': 'SkinRetouch',
      '形体': 'BodyReshape',
      '背景': 'BackgroundEdit',
      '风格': 'StyleTransfer',
      '光影': 'LightingAdjust',
      '细节': 'DetailEnhance'
    };
    return mapping[category] || 'ColorAdjust';
  }
}
```

### 4.3 商家备注转译

```typescript
// 将商家感性描述转译为专家背景参考
class RemarkTranslator {
  translate(merchantRemark: string): ExpertGuidance {
    // 示例转译规则
    const guidance: ExpertGuidance = {
      styleHints: [],
      focusAreas: [],
      avoidItems: []
    };
    
    if (merchantRemark.includes('电影感')) {
      guidance.styleHints.push('推荐使用 StyleTransfer: cinematic');
      guidance.focusAreas.push('色调、对比度、暗角');
    }
    
    if (merchantRemark.includes('自然')) {
      guidance.avoidItems.push('过度磨皮', '夸张液化');
    }
    
    return guidance;
  }
}
```

---

## 5. 实时预览系统

### 5.1 预览流水线

```mermaid
sequenceDiagram
    participant E as 专家工作站
    participant WS as WebSocket Server
    participant AI as AI 渲染引擎
    participant Cache as 预览缓存

    E->>WS: 发送语义指令
    WS->>AI: 提交渲染任务
    AI->>AI: 生成低分辨率预览 (512px)
    AI->>Cache: 缓存预览图
    AI->>WS: 返回预览 URL
    WS->>E: 推送预览结果 (< 3s)
    
    Note over E: 专家确认定稿
    E->>WS: 请求高清渲染
    WS->>AI: 提交高清任务
    AI->>AI: 生成高分辨率成片
    AI->>WS: 返回资产 URL
    WS->>E: 推送完成通知
```

### 5.2 WebSocket 协议

```typescript
// 客户端 → 服务端
interface ClientMessage {
  type: 'EXECUTE_COMMAND' | 'UNDO' | 'REDO' | 'FINALIZE';
  taskId: string;
  payload?: SemanticCommand | { version: number };
}

// 服务端 → 客户端
interface ServerMessage {
  type: 'PREVIEW_READY' | 'RENDER_PROGRESS' | 'TASK_COMPLETED' | 'ERROR';
  taskId: string;
  payload: PreviewResult | ProgressInfo | ErrorInfo;
}

interface PreviewResult {
  version: number;
  previewUrl: string;
  renderTime: number;  // 毫秒
}

interface ProgressInfo {
  stage: 'QUEUED' | 'RENDERING' | 'UPLOADING';
  progress: number;  // 0-100
}
```

---

## 6. 命令与查询

### 6.1 命令 (Commands)

| 命令 | 描述 | 前置条件 | 触发事件 |
|-----|------|---------|---------|
| `ClaimTask` | 认领任务 | 专家已认证，任务为 Available | `TaskClaimed` |
| `ExecuteCommand` | 执行语义指令 | 任务为 Claimed/InProgress | `CommandExecuted` |
| `UndoCommand` | 撤销上一步 | 有可撤销的历史 | - |
| `RedoCommand` | 重做 | 有可重做的历史 | - |
| `SaveCheckpoint` | 保存检查点 | 任务进行中 | `CheckpointSaved` |
| `FinalizeTask` | 定稿确认 | 有至少一条指令 | `TaskFinalized` |
| `AcceptRevision` | 接受返修 | 任务来源为 Revision | - |
| `AbandonTask` | 放弃任务 | 任务为 Claimed/InProgress | `TaskAbandoned` |

### 6.2 查询 (Queries)

| 查询 | 描述 | 返回 |
|-----|------|------|
| `ListAvailableTasks` | 可认领任务列表 | `Page<TaskSummary>` |
| `ListMyTasks` | 我的任务列表 | `Page<MyTaskSummary>` |
| `GetTaskDetail` | 任务详情 | `TaskDetail` |
| `GetSessionHistory` | 操作历史 | `List<CommandRecord>` |
| `GetExpertStats` | 专家统计 | `ExpertStats` |

---

## 7. 领域事件

### 7.1 TaskClaimed

```typescript
interface TaskClaimed {
  eventType: 'TaskClaimed';
  aggregateId: string;  // taskId
  payload: {
    taskId: string;
    expertId: string;
    expertName: string;
    photoId: string;
    claimedAt: Date;
  };
}

// 消费者：Retouching Production（更新任务状态）
```

### 7.2 RevisionReceived

```typescript
@EventHandler(RevisionRequested)
async handleRevision(event: RevisionRequested): Promise<void> {
  // 创建新的返修任务进入专家大厅
  const task = await this.taskFactory.createFromRevision(event);
  await this.taskRepository.save(task);
}
```

### 7.3 CommandExecuted

```typescript
interface CommandExecuted {
  eventType: 'CommandExecuted';
  aggregateId: string;  // taskId
  payload: {
    taskId: string;
    commandId: string;
    command: SemanticCommand;
    previewVersion: number;
    previewUrl: string;
    executedAt: Date;
  };
}

// 消费者：Analytics（指令使用统计）
```

### 7.3 TaskFinalized

```typescript
interface TaskFinalized {
  eventType: 'TaskFinalized';
  aggregateId: string;  // taskId
  payload: {
    taskId: string;
    expertId: string;
    photoId: string;
    finalAssetUrl: string;
    thumbnailUrl: string;
    totalCommands: number;
    commandsSummary: Array<{ type: CommandType; count: number }>;
    workDuration: number;  // 秒
    finalizedAt: Date;
  };
}

// 消费者：
// - Retouching Production（标记任务完成）
// - Sales Commerce（发布资产）
// - Settlement（计算专家酬劳）
```

---

## 8. 数据模型

```sql
-- 专家任务表
CREATE TABLE expert_tasks (
    id UUID PRIMARY KEY,
    production_task_id UUID NOT NULL,  -- 关联生产任务
    photo_id UUID NOT NULL,
    input_url TEXT NOT NULL,
    merchant_remark TEXT,
    expert_id UUID,
    status VARCHAR(20) NOT NULL DEFAULT 'Available',
    priority VARCHAR(10) NOT NULL DEFAULT 'Normal',
    deadline TIMESTAMP,
    claimed_at TIMESTAMP,
    finalized_at TIMESTAMP,
    final_asset_url TEXT,
    work_duration INT,  -- 秒
    
    INDEX idx_status (status),
    INDEX idx_expert_id (expert_id),
    INDEX idx_priority (priority)
);

-- 语义会话表
CREATE TABLE semantic_sessions (
    id UUID PRIMARY KEY,
    task_id UUID NOT NULL REFERENCES expert_tasks(id),
    current_version INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 语义指令表
CREATE TABLE semantic_commands (
    id UUID PRIMARY KEY,
    session_id UUID NOT NULL REFERENCES semantic_sessions(id),
    version INT NOT NULL,
    type VARCHAR(30) NOT NULL,
    target VARCHAR(50),
    operation VARCHAR(50),
    intensity INT,
    natural_language TEXT,
    parameters JSONB,
    executed_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_session_id (session_id)
);

-- 预览版本表
CREATE TABLE preview_versions (
    id UUID PRIMARY KEY,
    session_id UUID NOT NULL REFERENCES semantic_sessions(id),
    version INT NOT NULL,
    preview_url TEXT NOT NULL,
    triggered_by UUID REFERENCES semantic_commands(id),
    render_time INT,  -- 毫秒
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    INDEX idx_session_id (session_id)
);
```

---

## 9. 接口定义

```yaml
# 获取可认领任务
GET /api/v1/expert/available-tasks
Query:
  priority?: string
  page?: number
  pageSize?: number
Response:
  tasks: Array<{
    taskId: string
    photoId: string
    thumbnailUrl: string
    merchantRemark: string
    priority: string
    deadline?: Date
  }>
  total: number

# 认领任务
POST /api/v1/expert/tasks/{taskId}/claim
Response:
  taskId: string
  status: 'Claimed'
  inputUrl: string
  merchantRemark: string

# WebSocket 连接（实时协作）
WS /api/v1/expert/tasks/{taskId}/session
# 见 5.2 WebSocket 协议

# 定稿
POST /api/v1/expert/tasks/{taskId}/finalize
Response:
  taskId: string
  status: 'Completed'
  finalAssetUrl: string
  workDuration: number

# 专家统计
GET /api/v1/expert/stats
Response:
  completedTasks: number
  totalWorkTime: number  # 秒
  avgTaskTime: number
  pendingSettlement: { amount: number, currency: string }
  weeklyStats: Array<{ date: string, tasks: number }>
```
