# 健身房训练计划小程序

这是一个“动作库 -> 推荐一个动作 -> 完成记录”的微信小程序原型，包含：

- `server/`：零依赖 Node.js 服务端，使用本地 JSON 文件保存动作和训练记录。
- `miniprogram/`：微信小程序前端，包含动作维护、动作推荐、记录填写、历史查看、图片/视频上传。

## 启动服务端

```powershell
cd server
node src/server.js
```

服务默认运行在 `http://127.0.0.1:3000`。

上传的图片和视频会保存在：

```text
server/uploads/
```

当前版本适合本地开发和原型验证。正式发布时，不建议继续使用本地 JSON 和本地文件目录，需要换成云数据库/对象存储，或部署到自己的 HTTPS 后端。

## 微信开发者工具

1. 用微信开发者工具导入当前目录。
2. AppID 可先选择测试号。
3. 本地调试时勾选“不校验合法域名、web-view、TLS 版本以及 HTTPS 证书”。
4. 如果服务端地址变化，修改 `miniprogram/config.js` 中的 `apiBaseUrl`。

## 常见问题

### 添加动作时显示 request failed

通常是小程序没有连上本地服务端，请按顺序检查：

1. 服务端是否正在运行：

   ```powershell
   cd "C:\Users\thinkpad\Documents\New project\server"
   node src/server.js
   ```

   看到 `Gym training planner server is running at http://127.0.0.1:3000` 后不要关闭这个窗口。

2. PowerShell 是否能访问接口：

   ```powershell
   Invoke-RestMethod -Uri http://127.0.0.1:3000/api/health
   ```

3. 微信开发者工具里是否勾选了“不校验合法域名、web-view、TLS 版本以及 HTTPS 证书”。
4. `miniprogram/config.js` 中的地址是否仍是 `http://127.0.0.1:3000`。

## 接口

- `GET /api/exercises`：获取训练动作列表
- `POST /api/exercises`：新增训练动作
- `PUT /api/exercises/:id`：更新训练动作
- `DELETE /api/exercises/:id`：删除训练动作
- `GET /api/recommendation`：获取一个推荐动作
- `GET /api/workout-records`：获取训练记录
- `POST /api/workout-records`：新增训练记录
- `POST /api/uploads/image`：上传动作图片
- `POST /api/uploads/video`：上传动作视频

## 发布前需要做什么

小程序正式发布时，推荐按这个顺序处理：

1. 注册并认证小程序账号，拿到真实 AppID。
2. 选择后端方案：
   - 轻量路线：微信云开发，数据库和文件存储都放在云开发里。
   - 自建路线：部署 Node 服务到云服务器，并配置 HTTPS 域名。
3. 把 `miniprogram/config.js` 里的 `apiBaseUrl` 从 `http://127.0.0.1:3000` 改成正式 HTTPS 地址。
4. 在微信公众平台配置服务器域名，至少需要配置 request 合法域名；如果继续用 `wx.uploadFile`，还需要配置 uploadFile 合法域名。
5. 在微信开发者工具里使用真实 AppID，上传代码。
6. 到微信公众平台提交审核。
7. 审核通过后发布。

微信官方文档入口：

- [小程序网络请求说明](https://developers.weixin.qq.com/miniprogram/dev/framework/ability/network.html)
- [wx.uploadFile](https://developers.weixin.qq.com/miniprogram/dev/api/network/upload/wx.uploadFile.html)
- [小程序开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools.html)
