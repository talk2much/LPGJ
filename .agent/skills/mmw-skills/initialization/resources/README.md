# project-init 资源说明

该目录用于存放项目初始化所需的各种配置文件模板。

## 核心模板清单

- `pnpm-workspace.yaml`: Monorepo 根目录配置。
- `turbo.json`: Turborepo 任务编排配置。
- `.eslintrc.js`: 统一的 Lint 配置。
- `tsconfig.base.json`: 共享的 TS 配置。

## 如何使用模板

在执行 `project-init` 流程时，agent 将根据您的项目选择，从该资源目录拷贝并调整相关的模板内容。
