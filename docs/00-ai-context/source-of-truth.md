# 事实来源与冲突处理

## 优先级

1. 用户当前明确指令。
2. 根目录 [AGENTS.md](../../AGENTS.md) 与 `docs/00-ai-context/` 中的 AI 工作规则。
3. 产品全局入口：[产品总览](../0-product-design/product-overview.md)。
4. 业务术语：[统一语言](../2-domain-model/ubiquitous-language.md)。
5. API 契约：`packages/contracts/src/*.contract.ts`。
6. 当前代码行为：`apps/` 与 `packages/` 中的实际实现。
7. 其他产品、领域、架构、实现、测试和运维文档。

## 冲突处理规则

- 文档之间冲突时，先指出冲突，再选择更高优先级来源。
- 契约与 API 文档冲突时，以 `packages/contracts/src/*.contract.ts` 为准，并建议修正文档。
- feature packet 与原始文档冲突时，以原始 source 文档为准，并修正 feature packet。
- 文档与代码冲突时，实现前说明差异，不静默猜测。
- 用户明确更新了产品边界时，以用户当前指令为准，并同步更新对应文档入口。

## 文档状态

- `Draft`：草案，只能作为参考。
- `Review`：评审中，可用于实现，但遇到代码或契约冲突时需要说明。
- `Accepted`：已确认，除非用户另有指令，应作为稳定依据。
- `Deprecated`：废弃，不应作为实现依据。
