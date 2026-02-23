# Nginx 配置示例

包含反向代理、负载均衡、SSL 和缓存的完整 Nginx 配置。

## 基础反向代理

```nginx
# nginx/nginx.conf
user nginx;
worker_processes auto;
error_log /var/log/nginx/error.log warn;
pid /var/run/nginx.pid;

events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';

    access_log /var/log/nginx/access.log main;

    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    types_hash_max_size 2048;

    # Gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml text/javascript
               application/json application/javascript application/xml+rss;

    # 上游服务器配置
    upstream api {
        least_conn;
        server api-1:3000 max_fails=3 fail_timeout=30s;
        server api-2:3000 max_fails=3 fail_timeout=30s;
        keepalive 32;
    }

    # HTTP 服务器
    server {
        listen 80;
        server_name api.example.com;

        # 重定向到 HTTPS
        return 301 https://$server_name$request_uri;
    }

    # HTTPS 服务器
    server {
        listen 443 ssl http2;
        server_name api.example.com;

        # SSL 证书
        ssl_certificate /etc/nginx/ssl/cert.pem;
        ssl_certificate_key /etc/nginx/ssl/key.pem;

        # SSL 配置
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers HIGH:!aNULL:!MD5;
        ssl_prefer_server_ciphers on;
        ssl_session_cache shared:SSL:10m;
        ssl_session_timeout 10m;

        # 安全头
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;

        # API 代理
        location /api {
            proxy_pass http://api;
            proxy_http_version 1.1;

            # 代理头
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_set_header Connection "";

            # 超时配置
            proxy_connect_timeout 60s;
            proxy_send_timeout 60s;
            proxy_read_timeout 60s;

            # 缓冲配置
            proxy_buffering on;
            proxy_buffer_size 4k;
            proxy_buffers 8 4k;
            proxy_busy_buffers_size 8k;
        }

        # 健康检查
        location /health {
            access_log off;
            proxy_pass http://api/health;
        }

        # 静态文件
        location /static {
            alias /var/www/static;
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

## 负载均衡配置

```nginx
# nginx/conf.d/load-balancing.conf
upstream api {
    # 负载均衡算法
    # least_conn;        # 最少连接
    # ip_hash;           # IP 哈希
    # hash $request_uri; # URL 哈希

    # 服务器列表
    server api-1:3000 weight=3 max_fails=3 fail_timeout=30s;
    server api-2:3000 weight=2 max_fails=3 fail_timeout=30s;
    server api-3:3000 weight=1 max_fails=3 fail_timeout=30s backup;

    # 连接池
    keepalive 32;
    keepalive_requests 100;
    keepalive_timeout 60s;
}

server {
    listen 443 ssl http2;
    server_name api.example.com;

    location / {
        proxy_pass http://api;

        # 负载均衡相关头
        proxy_set_header X-Backend-Server $upstream_addr;
        proxy_set_header X-Response-Time $upstream_response_time;
    }
}
```

## 缓存配置

```nginx
# nginx/conf.d/caching.conf
# 缓存路径配置
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=api_cache:10m
                 max_size=1g inactive=60m use_temp_path=off;

server {
    listen 443 ssl http2;
    server_name api.example.com;

    # API 缓存
    location /api/public {
        proxy_pass http://api;

        # 缓存配置
        proxy_cache api_cache;
        proxy_cache_key "$scheme$request_method$host$request_uri";
        proxy_cache_valid 200 5m;
        proxy_cache_valid 404 1m;
        proxy_cache_use_stale error timeout updating http_500 http_502 http_503 http_504;
        proxy_cache_background_update on;
        proxy_cache_lock on;

        # 缓存头
        add_header X-Cache-Status $upstream_cache_status;

        # 忽略某些头
        proxy_ignore_headers Cache-Control Expires;
    }

    # 不缓存的 API
    location /api/private {
        proxy_pass http://api;
        proxy_no_cache 1;
        proxy_cache_bypass 1;
    }

    # 清除缓存
    location /api/cache/purge {
        allow 127.0.0.1;
        deny all;
        proxy_cache_purge api_cache "$scheme$request_method$host$request_uri";
    }
}
```

## Rate Limiting

```nginx
# nginx/conf.d/rate-limiting.conf
# 限流区域定义
limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;
limit_req_zone $binary_remote_addr zone=login_limit:10m rate=5r/m;
limit_conn_zone $binary_remote_addr zone=conn_limit:10m;

server {
    listen 443 ssl http2;
    server_name api.example.com;

    # 全局 API 限流
    location /api {
        limit_req zone=api_limit burst=20 nodelay;
        limit_conn conn_limit 10;

        proxy_pass http://api;
    }

    # 登录接口限流
    location /api/auth/login {
        limit_req zone=login_limit burst=3 nodelay;

        proxy_pass http://api;
    }

    # 限流错误页面
    error_page 429 /429.html;
    location = /429.html {
        internal;
        default_type application/json;
        return 429 '{"error":"Too many requests"}';
    }
}
```

## WebSocket 支持

```nginx
# nginx/conf.d/websocket.conf
upstream websocket {
    server ws-1:3001;
    server ws-2:3001;
}

server {
    listen 443 ssl http2;
    server_name ws.example.com;

    location /ws {
        proxy_pass http://websocket;

        # WebSocket 头
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;

        # 超时配置
        proxy_read_timeout 3600s;
        proxy_send_timeout 3600s;
    }
}
```

## 使用说明

### 测试配置

```bash
# 测试配置文件语法
nginx -t

# 重新加载配置
nginx -s reload

# 停止 Nginx
nginx -s stop

# 优雅停止
nginx -s quit
```

### 查看日志

```bash
# 访问日志
tail -f /var/log/nginx/access.log

# 错误日志
tail -f /var/log/nginx/error.log

# 实时监控
tail -f /var/log/nginx/access.log | grep "POST"
```

### 性能优化

```nginx
# nginx/conf.d/performance.conf
# Worker 进程配置
worker_processes auto;
worker_rlimit_nofile 65535;

events {
    worker_connections 4096;
    use epoll;
    multi_accept on;
}

http {
    # 文件缓存
    open_file_cache max=10000 inactive=20s;
    open_file_cache_valid 30s;
    open_file_cache_min_uses 2;
    open_file_cache_errors on;

    # 客户端配置
    client_max_body_size 10M;
    client_body_buffer_size 128k;
    client_header_buffer_size 1k;
    large_client_header_buffers 4 4k;

    # 超时配置
    client_body_timeout 12;
    client_header_timeout 12;
    send_timeout 10;

    # 其他优化
    reset_timedout_connection on;
    server_tokens off;
}
```
