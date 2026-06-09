# 数据库建模规范

主责 Skill：`$mmw-liu-hui-database-architect`

协作 Skill：`$mmw-li-bing-domain-state-engineer`、`$mmw-shen-kuo-api-engineer`、`$mmw-han-fei-permission-engineer`

## 先读什么

- `docs/2-domain-model/`
- `docs/3-technical-architecture/database/1-schema-design.md`
- `docs/3-technical-architecture/6.1-persistence.md`
- 当前数据库 schema 或持久化代码。

## 模型设计规则

- 先定义领域对象，再定义表和字段。
- 表关系必须能解释业务生命周期。
- 状态字段必须对应领域状态机。
- 多租户数据必须明确租户边界。
- 重要业务操作需要审计字段或事件记录。
- 软删、归档、恢复策略要在模型设计时说明。

## 字段规则

- ID、外键、状态、金额、时间、排序、版本字段要明确类型和约束。
- 枚举值必须有业务含义，不用前端展示文案当枚举名。
- 金额、比例、数量要明确单位和精度。
- 时间字段要明确时区和业务语义。

## 索引和查询

- 按真实查询路径设计索引。
- 列表页筛选、排序、分页字段需要索引评估。
- 唯一约束必须解释业务含义。
- 大对象和频繁变更字段避免随意放入核心热表。

## 迁移规则

- 迁移影响必须说明：新增、删除、重命名、默认值、回填、兼容期。
- 生产数据迁移要有回滚或补救策略。
- 不静默删除字段。
- 破坏性迁移必须升级给人确认。

## 验收清单

- 模型能支撑 PRD 和状态机。
- 查询路径可执行。
- 租户和权限边界清楚。
- 迁移影响清楚。
- contract 和前端字段能映射。

## 可借鉴来源

- Prisma schema 与迁移文档：https://www.prisma.io/docs/
- Prisma indexes 文档：https://www.prisma.io/docs/orm/prisma-schema/data-model/indexes
