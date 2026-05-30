# Google Stitch 原型说明

本目录存放面向 Google Stitch 的多文件原型输入。Stitch 文件按产品端组织，不按业务 feature 组织；feature packet 是输入来源，Stitch 目录负责把业务上下文转成可上传的原型说明。

## 上传规则

每次生成端级原型时，建议上传：

1. `DESIGN.md`
2. 目标端目录下的 `00-context.md`
3. 目标端目录下的 `01-information-architecture.md`
4. 目标端目录下的 `02-screens.md`
5. 目标端目录下的 `03-flows.md`
6. 目标端目录下的 `04-data-and-states.md`
7. 目标端目录下的 `05-interaction-rules.md`
8. 目标端目录下的 `06-copywriting.md`
9. 目标端目录下的 `prompt.md`

如果上传数量受限，优先保留 `DESIGN.md`、`00-context.md`、`01-information-architecture.md`、`02-screens.md`、`04-data-and-states.md` 和 `prompt.md`。

## 文件职责

- `DESIGN.md`：全局视觉系统，所有端共用。
- `<端>/00-context.md`：端级背景、目标用户、产品边界和 source docs。
- `<端>/01-information-architecture.md`：导航结构和页面分组。
- `<端>/02-screens.md`：页面清单、页面目标和主要区域。
- `<端>/03-flows.md`：核心任务流。
- `<端>/04-data-and-states.md`：指标、字段、状态、空态、加载态、错误态。
- `<端>/05-interaction-rules.md`：筛选、批量操作、抽屉、弹窗、预览等交互规则。
- `<端>/06-copywriting.md`：按钮、状态、空态、错误提示和禁用文案。
- `<端>/prompt.md`：最终给 Stitch 的生成指令。

## 当前端

- [商家工作台](./merchant-portal/)
