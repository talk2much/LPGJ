# 产品设计层

> **目标受众**: 产品经理、设计师、业务人员、AI 代理

本目录包含旅拍管家的产品设计文档。新成员建议先阅读 [产品总览](./product-overview.md)，再进入具体能力、用户旅程和 UI 设计。

## 核心入口

- [产品总览](./product-overview.md)：产品定位、用户角色、业务闭环、能力地图和推荐阅读路径。
- [产品设计索引](./index.md)：产品设计层目录总览。
- [功能模块](./capabilities/functional-modules/)：长期业务规则与能力模型。
- [信息架构](./capabilities/information-architecture/)：核心数据实体与结构。
- [用户旅程](./flows/user-journeys/)：商家、用户、专家、平台的核心流程。
- [UI 设计](./user-interfaces/)：页面设计规范、阶段设计稿与补充说明。

## AI 使用规则

- 涉及产品边界时，先读取 [产品总览](./product-overview.md)。
- 涉及具体功能实现时，优先查 [功能包](../features/)。
- `capabilities/`、`flows/`、`user-interfaces/` 是 source docs；AI 不应直接在这些目录之间横跳开工，应由 feature packet 组织上下文。
- 如果没有对应 feature packet，再回退到本目录的 capabilities、flows 和 user-interfaces。
- 不要把旧索引中的历史路径当作真实路径；以当前文件链接为准。
