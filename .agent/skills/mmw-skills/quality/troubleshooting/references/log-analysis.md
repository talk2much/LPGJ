# 日志分析技巧 (Log Analysis Techniques)

日志是排查问题的第一线。高效的日志分析能让你在海量数据中快速找到真凶。

## 1. 日志级别 (Log Levels)

- **FATAL / EMERGENCY**: 系统崩溃, 无法运行。
- **ERROR**: 发生了特定的错误（如：数据库连接失败、API 返回 500）。需要立即调查。
- **WARN**: 异常情况但未中断流程（如：参数非法、自动重试）。
- **INFO**: 关键业务节点（如：订单已支付、用户已登录）。用于重建用户路径。
- **DEBUG**: 详细的过程信息。仅在本地或测试环境开启。

## 2. 搜索关键词建议

在 Kibana 或 Loki 中搜索时, 尝试以下组合:

- `level: ERROR`
- `*exception*`
- `timeout`
- `failed`
- `status: 500`
- `trace_id: "xxxxx"` (如果你有 Trace ID)

## 3. 时间线重建

1. 找到第一个报错点的 `timestamp`。
2. 往前推 5-10 分钟, 看看发生了什么预兆（如：延迟开始上升）。
3. 往后看相关服务的连锁反应。

## 4. 链路追踪 (Distributed Tracing)

在微服务架构中, 使用 `Trace ID` 串联起所有子服务的日志:

- 浏览器请求 -> 网关 -> 服务 A -> 服务 B -> 数据库。
- 只要持有这一个 ID, 你就能看清请求在哪个环节断掉的。

## 5. 常用的 Linux 命令 (针对文件日志)

- `tail -f app.log`: 实时查看最新日志。
- `grep -C 5 "ERROR" app.log`: 查看错误及其上下 5 行内容。
- `zgrep "Exception" app.log.2024-01-01.gz`: 直接搜索压缩的归档日志。
- `awk '{print $9}' access.log | sort | uniq -c | sort -rn | head`: 查看访问量最大的 URL。

## 6. 核心关注点

- **堆栈信息 (Stack Trace)**: 指向代码的具体行数。
- **输入参数**: 当时的 Payload 是什么?
- **外部调用响应**: 调用的第三方 API 返回了什么?
