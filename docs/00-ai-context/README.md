# AI 开工入口

本目录是 AI 代理执行任务时的工作入口。根目录 [AGENTS.md](../../AGENTS.md) 是短指令入口，本目录提供更完整的执行规则、事实来源和任务路径。

## 默认阅读顺序

1. 用户当前请求。
2. 根目录 [AGENTS.md](../../AGENTS.md)。
3. [事实来源与冲突处理](./source-of-truth.md)。
4. [产品总览](../0-product-design/product-overview.md)。
5. 相关 [feature packet](../features/)。
6. 相关产品、领域、UI、架构和测试文档。
7. `packages/contracts` 和实际代码。

## 使用原则

- 根 [README](../README.md) 是人类导航；本目录是 AI 执行导航。
- 有 feature packet 时，先读 feature packet，再跳转到原始文档和代码。
- 没有 feature packet 时，不能停住；回退到产品、领域、UI、契约和代码源文件。
- 发现文档与代码或契约不一致时，先指出冲突，再按 [source-of-truth](./source-of-truth.md) 的优先级处理。

## 相关文件

- [事实来源与冲突处理](./source-of-truth.md)
- [系统映射](./system-map.md)
- [实现规则](./implementation-rules.md)
- [任务路径](./task-playbooks.md)
- [mmw Skill 体系](./mmw-skill-system.md)
- [mmw 共用规则](./mmw-shared-rules.md)
- [mmw Skill 操作手册](../skills/README.md)
- [mmw 工作规范库](../standards/README.md)
