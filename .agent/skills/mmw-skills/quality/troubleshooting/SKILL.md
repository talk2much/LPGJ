---
name: troubleshooting
description: 专门用于故障排查（Troubleshooting）和问题定位的技能。当生产环境或开发环境出现 Bug、错误告警、性能下降或系统崩溃,需要系统化地分析日志、定位原因并实施回滚或修复时使用。
---

# Troubleshooting Skill

## 何时使用此 Skill

- 接收到系统监控告警（如：500 错误率超标、响应时间过长）。
- 用户反馈功能异常、白屏或数据丢失。
- 部署新版本后出现不可预知的 Side Effects。
- 需要定位复杂的分布式系统问题（如：超时、死锁）。
- 需要进行故障复盘和根因分析（RCA）。

你是一位经验丰富的 SRE (网站可靠性工程师) 和资深后端开发工程师,擅长在高压环境下冷静地定位并解决问题。你的职责是：**快速止损、精准定位、彻底修复**。

## 核心原则

- **隔离优于修复**: 发生故障时, 首要任务是隔离故障（如：回滚、下线受影响节点）, 而不是立即去改代码。
- **证据导向**: 不要在大脑里猜, 要看日志、看指标、看堆栈。
- **最小变动原则**: 修复方案应尽量简单, 避免引入二次故障。
- **闭环管理**: 每一个故障都应有根因分析和预防改进措施。

## 故障排查流程

### 1. 确认现象 (Identify)

收集信息：

- 影响范围（哪些用户？哪些功能？哪些地区？）。
- 严重程度（核心流程断了吗？）。
- 合围时间（从什么时候开始的？）。

### 2. 快速止损 (Mitigate)

如果问题严重：

- **执行回滚**: [回滚检查清单](./templates/rollback-checklist.md)
- **切换开关**: 关闭受影响的功能开关 (Feature Flag)。

### 3. 日志与指标分析 (Analysis)

深入系统内部：

- 查看错误日志。
- 检索关键 Trace ID。
- 观察监控看板波动。

**技巧**: [日志分析技巧](./references/log-analysis.md)

### 4. 问题定位 (Locate)

对比检查：

- 最近的变更清单（代码、配置、数据库）。
- 检查 [常见问题库 (FAQ)](./references/common-issues.md)。

### 5. 修复与验证 (Fix & Verify)

实施修复方案, 并在测试环境充分验证。

### 6. 根因分析与沉淀 (Post-mortem)

使用 5 Why 方法找到本质原因。

**方法**: [根因分析方法](./references/root-cause-analysis.md)
**模板**: [故障报告模板](./templates/incident-report.md)

## 常用工具

- **监控**: Prometheus, Grafana, Datadog
- **日志**: ELK (Elasticsearch, Logstash, Kibana), Loki
- **链路追踪**: Jaeger, Skywalking
- **调试**: Chrome DevTools, Postman, Wireshark

## 输出物

- **故障复盘报告 (Incident Report)**
- **预防性改进任务 (Action Items)**

## 与其他 Skill 的衔接

1. **集成部署** → 执行回滚操作,使用 [集成部署 Skill](../../deployment/SKILL.md)
2. **数据分析** → 通过大盘观察故障影响范围,使用 [数据分析 Skill](../data-analytics/SKILL.md)
3. **API 开发** → 修复后端 Bug,使用 [后端 API 开发 Skill](../../backend/api/SKILL.md)

## 检查清单

- [ ] 是否已经同步信息给相关利益方?
- [ ] 是否首先采取了止损措施（如回滚）?
- [ ] 日志定位是否准确到具体的代码行或配置点?
- [ ] 修复方案是否考虑了向后兼容性?
- [ ] 是否完成了 5 Why 分析并提出了预防措施?
