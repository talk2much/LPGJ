# 原型物料输出目录

本目录用于存放由本地 Skill 或 AI 代理根据 UI 事实源导出的原型工具输入物料。

## 目录定位

- `ui-facts/` 是事实源
- `prototype-adapters/` 是工具适配说明
- `prototype-materials/` 是导出结果

## 目录结构

建议按“端 / 工具”组织：

```text
docs/0-product-design/prototype-materials/
  merchant-portal/
    stitch/
  expert-workstation/
    stitch/
  customer-miniapp/
    stitch/
```

## 生成原则

- 本目录中的文件不是最终事实源。
- 结果不满意时，优先回到 `ui-facts/` 修事实，再重新导出。
- 只有当某个工具长期误解事实时，才调整 `prototype-adapters/`。
- 不要直接把这里的文件当成新的设计规范长期维护。

## 当前约定

- `stitch-expert` Skill 默认把 Google Stitch 所需材料输出到：
  - `docs/0-product-design/prototype-materials/<surface>/stitch/`
