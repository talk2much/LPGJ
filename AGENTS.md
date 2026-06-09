# AGENTS.md

## 对话语言

使用中文和用户沟通。

## 项目定位

本仓库是旅拍管家（lpgj），一个面向旅拍商家的“生产-销售-管理”一体化 SaaS。

## AI 开工规则

1. 开始实现前，先阅读 `docs/00-ai-context/README.md`。
2. 涉及产品边界时，以 `docs/0-product-design/product-overview.md` 为入口。
3. 涉及具体功能时，优先查 `docs/features/<feature>/README.md`；如果对应 feature packet 尚不存在，回退查产品、领域、UI、契约和代码源文件。
4. 涉及 API 时，以 `packages/contracts/src/*.contract.ts` 为最高优先级。
5. 不要凭记忆实现；先查现有代码、契约和文档。
6. 不要覆盖用户已有改动。
7. 完成改动后运行最小必要验证，并在回复中说明验证结果。
8. 涉及或调用 `mmw-*` Skill 时，必须遵循 `docs/00-ai-context/mmw-shared-rules.md`；最终回复末尾必须输出“本次 mmw Skill 工作记录”，说明哪些 Skill 做了什么、产物 / 结论和状态。
