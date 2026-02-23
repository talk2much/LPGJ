# Document Architecture

项目采用基于 DDD 分层的 **11 层文档架构**，每一层都有明确的职责、受众和内容规范。

#### 完整目录树

```text
docs/
├── 0-product-design/            # 产品设计层
│   ├── capabilities/            # 能力模型 (SSOT 业务规则)
│   ├── flows/                   # 业务流程 (用户/系统交互流)
│   └── versions/                # 版本迭代设计
│       └── v1/                  # 具体迭代版本 (User Stories)
├── 1-strategic-design/          # 战略设计层
│   ├── vision/                  # 业务愿景
│   └── context-mapping/         # 上下文映射
├── 2-domain-model/              # 领域模型层
│   ├── user-access/             # 示例子域
│   └── order/                   # 示例子域
├── 3-technical-architecture/    # 技术架构层
│   ├── database/                # 数据库设计 (Module-Category-Table)
│   │   ├── 1-schema-design.md       # 数据库模型设计说明
│   │   ├── 2-naming-convention.md   # 数据库命名与设计规范
│   │   ├── 3-er-diagram.md          # 实体关系图 (Mermaid)
│   │   └── schema/                   # 分模块详细设计 (Module/Category/Table)
│   ├── adr/                     # 架构决策记录
│   └── snapshots/               # 架构快照 (Mermaid)
├── 4-api-contracts/             # API 契约层
├── 5-implementation/            # 实现层
│   ├── backend/                 # 后端实现细节
│   ├── web/                     # Web 实现细节
│   └── miniapp/                 # 小程序实现细节
├── 6-testing/                   # 测试层
│   ├── e2e/                     # 端到端测试
│   └── unit/                    # 单元测试规范
├── 7-deployment/                # 部署运维层
├── 8-operations/                # 运营支撑层
│   └── sop/                     # 标准操作流程
├── 9-appendix/                  # 附录
└── 10-project-management/       # 项目管理层
    ├── dev-plans/               # 开发计划 (WBS)
    ├── issues/                  # Bug 与客诉记录
    └── walkthrough/             # 研发过程记录
```

#### 职责矩阵

| 层级   | 目录名称                    | 职责描述                                       | 主要内容                                                            | 面向受众                |
| :----- | :-------------------------- | :--------------------------------------------- | :------------------------------------------------------------------ | :---------------------- |
| **0**  | `0-product-design/`         | **产品设计层**：定义系统"能做什么"和"怎么做"。 | Capabilities(能力)、Flows(流程)、迭代版本 PRD                       | 产品、设计、业务        |
| **1**  | `1-strategic-design/`       | **战略设计层**：解决高层级业务边界和愿景。     | 业务愿景、子域划分、上下文映射(Context Map)                         | 架构师、技术 Leader、PM |
| **2**  | `2-domain-model/`           | **领域模型层**：沉淀业务逻辑的核心模型。       | 聚合根、实体、值对象、领域语言清单                                  | 后端、架构师            |
| **3**  | `3-technical-architecture/` | **技术架构层**：系统结构设计与技术选型。       | 系统架构图、技术栈、架构决策(ADR)、Module-Category-Table 数据库设计 | 全栈、架构师、Tech Lead |
| **4**  | `4-api-contracts/`          | **API 契约层**：前后端及跨系统协作边界。       | @ts-rest 契约、错误码、事件规范、Mock 方案                          | 前端、后端、测试        |
| **5**  | `5-implementation/`         | **实现层**：引导开发者如何编写代码。           | Backend/Web/MiniApp 实现套路、目录结构说明                          | 全栈、新加入开发者      |
| **6**  | `6-testing/`                | **测试层**：质量保证方案与标准。               | 测试策略、E2E 测试用例、自动化测试报告                              | 测试、全栈              |
| **7**  | `7-deployment/`             | **部署运维层**：代码如何稳定地在生产运行。     | CI/CD 流程、环境地址、监控看板说明、扩缩容策略                      | DevOps、运维、Leader    |
| **8**  | `8-operations/`             | **运营支撑层**：系统上线后的非技术类指南。     | SOP(标准操作流程)、数据报表定义、通知模板                           | 运营、客服、后端        |
| **9**  | `9-appendix/`               | **附录**：共享知识库与辅助资料。               | 术语表(Glossary)、参考资料、常见问题(FAQ)                           | 所有人                  |
| **10** | `10-project-management/`    | **项目管理层**：研发过程管理与资产沉淀。       | 开发计划、Issues/Bug/客诉记录、Walkthrough                          | PM、Scrum Master、AI    |
