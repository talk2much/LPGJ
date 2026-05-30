# 功能包索引

Feature packet 是面向 AI 实现的垂直功能上下文。它不复制完整 PRD，而是把一个功能需要阅读的产品、领域、UI、契约、代码和测试入口收拢到同一个位置。

现有 `docs/0-product-design/capabilities/`、`flows/`、`user-interfaces/` 是 source docs；AI 开工时优先读本目录的 feature packet，再跳转到 source docs。

## 使用方式

1. 先确认任务属于哪个功能包。
2. 阅读对应 `README.md` 的功能边界和排除范围。
3. 按链接跳转到原始 source 文档和代码。
4. 如果 feature packet 与原始文档冲突，以原始文档为准，并同步修正 feature packet。

## 标准结构

每个 feature packet 应包含：

- 功能边界
- 不包含什么
- 所属产品端
- 关联 capabilities
- 关联 flows
- 关联 UI spec
- 关联 domain
- 关联 contracts/code
- 最小验收口径

## 当前功能包

- [商家后台照片、相册与经营工作台](./merchant-photo-management/)：商家后台照片、相册、生产与经营分析工作台。
- [用户选片与交易](./customer-selection-commerce/)：用户小程序选片、加购、支付、下载和返修入口。
- [修图生产](./retouching-production/)：AI 初修、大师精修、专家工作台和生产流水线。
- [商家小程序移动经营助手](./merchant-growth-analytics/)：商家小程序移动经营摘要、进度查看、提醒和状态确认。
- [平台运营](./platform-operations/)：商家/专家审核、质检、分账、提现、通知和运营配置。
