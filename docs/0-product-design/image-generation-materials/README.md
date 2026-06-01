# UI 生图物料输出目录

本目录用于存放由本地 Skill 或 AI 代理根据 UI 事实源导出的“给生图 AI 使用的 UI 设计知识包”。

## 目录定位

- `ui-facts/`：视觉与交互事实源
- `prototype-adapters/`：原型工具适配层
- `prototype-materials/`：给原型工具的结构化输入包
- `image-generation-materials/`：给生图 AI 的 UI 设计知识包

## 目录结构

建议按“端 / 模型类型”组织：

```text
docs/0-product-design/image-generation-materials/
  merchant-portal/
    generic/
    gpt-image/
  expert-workstation/
    generic/
    gpt-image/
```

## 生成原则

- 本目录中的文件不是最终事实源。
- 如果生图结果不满意，优先回到 `ui-facts/` 修正事实。
- 只有在某类模型长期误解事实时，才调整生成 Skill 或模型适配逻辑。
- 不要直接把这里的文件当成新的设计规范长期维护。

## 当前约定

- `ui-image-expert` Skill 默认将材料输出到：
  - `docs/0-product-design/image-generation-materials/<surface>/`
