# 🧠 语义指令系统 (Semantic Commands)

专家工作站的核心能力在于将专家的审美意图通过自然语言（语义指令）转化为 AI 可执行的参数。本文档详细定义了这些指令的结构与逻辑。

## 1. 指令基本结构

每一条语义指令在系统中表示为一个 `SemanticCommand` 对象：

| 字段 | 类型 | 描述 |
|-----|------|------|
| `id` | UUID | 指令唯一标识 |
| `type` | CommandType | 指令分类（如：色彩、皮肤、形体） |
| `target` | String | 操作目标（如："全局"、"面部"、"背景"） |
| `operation` | String | 具体操作（如："提亮"、"磨皮"、"电影感"） |
| `intensity` | Integer | 强度 (0-100) |
| `prompt` | String | 提交给渲染引擎的最终提示词片段 |

---

## 2. 指令核心分类

### 2.1 基础修图 (Basic Retouch)
- **SkinRetouch**: 针对人物皮肤的处理。
    - `smooth`: 磨皮强度。
    - `whiten`: 美白程度。
    - `remove_blemish`: 去瑕疵。
- **BodyReshape**: 形体液化处理。
    - `slim_face`: 瘦脸。
    - `enlarge_eyes`: 大眼。
    - `long_legs`: 拉长腿部。

### 2.2 艺术调色 (Color & Style)
- **ColorAdjust**: 基础影调处理。
    - `exposure`: 曝光。
    - `contrast`: 对比度。
    - `saturation`: 饱和度。
- **StyleTransfer**: 风格迁移。
    - `cinematic`: 电影感风格。
    - `japanese`: 日系清新风格。
    - `vintage`: 胶片复古风格。

---

## 3. 指令执行逻辑

### 3.1 意图解析 (Parsing)
系统使用 NLP 引擎识别专家的输入：
- 输入："把皮肤修得通透一点，对比度稍微拉高"
- 解析：
    1. `SkinRetouch(target='face', operation='transparent', intensity=60)`
    2. `ColorAdjust(target='global', operation='contrast', intensity=20)`

### 3.2 增量叠加 (Stacking)
指令是按顺序叠加的。每一条新指令都会在之前的预览基础上生成一个新的 `PreviewVersion`。

### 3.3 状态撤销 (Undo/Redo)
- 指令历史栈：存储在一个 `SemanticSession` 中。
- 撤销操作：回滚到前一个 `PreviewVersion` 并从历史中移除当前指令。

---

## 4. 指令集示例

| 场景 | 专家指令 (NL) | 解析后的结构 (JSON) |
|-----|--------------|-------------------|
| 环境优化 | "天色调蓝一点" | `{"type": "ColorAdjust", "target": "sky", "operation": "blue_tint", "intensity": 40}` |
| 精致人像 | "去痘印，脸型微调" | `{"type": "SkinRetouch", "operation": "remove_acne"}, {"type": "BodyReshape", "operation": "minor_slim"}` |
| 氛围渲染 | "加一点丁达尔光效" | `{"type": "LightingAdjust", "operation": "tyndall_effect", "intensity": 50}` |
