# 发布运维规范

主责 Skill：`$mmw-yu-the-great-ops-lead`

协作 Skill：`$mmw-li-shizhen-env-config`、`$mmw-cai-xiang-ci-engineer`、`$mmw-xu-guangqi-observability`、`$mmw-yan-zhenqing-release-archivist`

## 先读什么

- `docs/7-deployment/`
- `docs/8-operations/`
- `docs/3-technical-architecture/`
- `package.json`
- 当前 CI、部署和环境配置。

## 发布检查结构

1. 发布范围。
2. 变更摘要。
3. 依赖服务。
4. 环境变量和密钥变化。
5. 构建与测试门禁。
6. 数据库迁移。
7. 监控和告警。
8. 回滚方式。
9. 发布后验证。
10. 发布记录。

## CI 门禁

至少说明：

- 安装依赖。
- 类型检查。
- lint。
- build。
- 最小测试。
- 失败时如何定位。

不同端可以有不同门禁，但必须能被重复执行。

## 环境变量

- 只记录名称、用途、是否必填、来源和环境差异。
- 不记录真实密钥。
- 新增配置必须说明默认值和缺失时行为。
- 删除配置必须说明影响范围。

## 监控和回滚

- 发布前定义关键日志、指标和告警。
- 发布后说明观察窗口。
- 回滚要说明触发条件、操作路径和风险。
- 失败后必须形成发布档案。

## 验收清单

- 发布范围清楚。
- 门禁可执行。
- 配置变化可追踪。
- 监控能覆盖关键路径。
- 回滚方案存在。
- 发布记录可复盘。
