# 快速启动指南

## 步骤 1：安装依赖

```bash
cd jugglechat-server-master/admins/admin-web-coreui
npm install
```

## 步骤 2：启动开发服务器

```bash
npm run dev
```

## 步骤 3：访问管理后台

打开浏览器访问：**http://localhost:5174**

会自动跳转到登录页面：**http://localhost:5174/#/pages/login**

## 步骤 4：登录

使用管理员账号密码登录（需要后端服务运行在 `http://localhost:8080`）

登录成功后会自动跳转到首页：**http://localhost:5174/#/dashboard**

## 注意事项

⚠️ **确保后端服务已启动**

管理后台需要连接到 Go 后端服务，请确保：
- Go 后端服务运行在 `http://localhost:8080`
- 后端服务已启动（运行 `go run main.go`）

## 常见问题

### 1. 端口被占用

如果 5174 端口被占用，Vite 会自动使用下一个可用端口（如 5175）

### 2. 无法连接到后端

检查：
- 后端服务是否运行：`curl http://localhost:8080/admingateway/login`
- 查看浏览器控制台的网络请求错误

### 3. 登录后页面空白

检查：
- 浏览器控制台是否有 JavaScript 错误
- 路由是否正确配置

## 下一步

- 查看 `README.md` 了解详细配置
- 查看 `src/router/index.ts` 了解路由配置
- 查看 `src/stores/adminStore.ts` 了解状态管理

