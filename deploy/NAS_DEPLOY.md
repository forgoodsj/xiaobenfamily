# 小笨家族 NAS 部署说明

## 1. 上传项目

在绿联 NAS 上创建目录：

```bash
/docker/xiaoben-family
```

把整个项目上传到这个目录，确保目录里能看到：

```text
Dockerfile.server
Dockerfile.web
docker-compose.yml
deploy/nginx.conf
web/
server/
```

## 2. 启动 Docker 服务

如果 NAS 支持 Compose 项目，在 Docker / 容器应用里导入 `docker-compose.yml`。

如果你使用 SSH：

```bash
cd /docker/xiaoben-family
docker compose up -d --build
```

## 3. 内网访问测试

浏览器打开：

```text
http://NAS内网IP:8088
```

API 会通过同一个站点的 `/api` 自动转发到后端。

## 4. 外网访问

有公网 IP 时：

1. 域名添加 A 记录到公网 IP。
2. 路由器转发 `80` 和 `443` 到 NAS。
3. 在 NAS 上用 Nginx Proxy Manager 或绿联系统反向代理：
   - 域名：你的域名
   - 转发地址：`http://NAS内网IP:8088`
   - 开启 HTTPS / Let's Encrypt

没有公网 IP 时：

建议使用 Cloudflare Tunnel、Tailscale Funnel 或 frp，把外网域名转发到：

```text
http://NAS内网IP:8088
```

## 5. 数据备份

训练动作和记录保存在：

```text
server/data/db.json
```

上传视频或图片保存在：

```text
server/uploads/
```

建议定期备份这两个目录。

## 6. 更新代码

上传新代码后重新构建：

```bash
docker compose up -d --build
```
