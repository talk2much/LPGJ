# OWASP 常见风险防护指南 (OWASP Top 10 Mitigation)

针对 MMW 技术栈中常见网络攻击的实战防御手册。

## 1. 注入攻击 (Injection)

- **SQL 注入**:
  - ✅ **MMW 实践**: 始终使用 Prisma 进行查询。不要手动拼接 SQL 字符串。
- **Command 注入**: 避免将用户输入直接传递给 `child_process.exec()`。

## 2. 身份验证失效 (Broken Authentication)

- **JWT 安全**:
  - 使用强密钥并妥善保管。
  - 设置合理的过期时间。
  - 核心操作建议进行二次验证。
- **密码存储**: 使用 `argon2` 或 `bcrypt` 进行加盐 Hash 存储。

## 3. 敏感数据泄露 (Sensitive Data Exposure)

- **传输层**: 强制开启 HTTPS, 配置 HSTS。
- **存储层**: 手机号、身份证号等信息应加密存储并脱敏展示。
- **日志**: 严禁在日志中记录明文密码或 Token。

## 4. XML 外部实体 (XXE) [较少见]

- 尽量使用 JSON 而不是 XML。如果必须使用 XML, 禁用外部实体解析。

## 5. 失效的访问控制 (Broken Access Control)

- **RBAC**: 使用统一的中间件验证用户的 Role。
- **纵向越权**: 检查普通用户是否可以访问管理员 API。
- **横向越权**: 检查 A 用户是否可以通过修改 ID 访问 B 用户的数据（每一处查询都要带上 `userId` 过滤）。

## 6. 不安全的反序列化

- 避免直接将用户输入用于 `JSON.parse()` 后的对象属性动态赋值。

## 7. XSS (跨站脚本攻击)

- **前端防护**: React 默认对插值进行转义。避免使用 `dangerouslySetInnerHTML`。
- **Header 防护**: 设置 `Content-Security-Policy` (CSP)。

## 8. CSRF (跨站请求伪造)

- **双重 Cookie**: 在非 API 场景下使用 CSRF Token。
- **SameSite**: 关键 Cookie 属性设置为 `SameSite=Lax` 或 `Strict`。
