# 4.4 开发规约 (Development Guidelines)

确保团队协作代码一致性与质量。

## 1. 代码风格
- **Language**: 始终使用 TypeScript 强类型。
- **Linter**: 使用 ESLint 配合 Prettier 自动格式化。
- **Naming**: 
  - 文件名: kebab-case (如 `user-profile.service.ts`)。
  - 类名: PascalCase (如 `UserProfileService`)。
  - 函数/变量: camelCase (如 `getUserById`)。

## 2. 提交规范 (Git Hooks)
采用 Conventional Commits 规范：
- `feat`: 新功能
- `fix`: 修补 bug
- `docs`: 文档变更
- `style`: 不影响代码含义的变更
- `refactor`: 代码重构
- `test`: 测试用例

## 3. 分支模型
- `main`: 生产环境分支。
- `develop`: 集成测试分支。
- `feature/*`: 需求开发分支。
- `hotfix/*`: 生产紧急修复。
