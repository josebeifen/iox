# JuggleIM 管理后台

基于 CoreUI Pro Vue Admin Template 的管理后台系统。

## 功能特性

- ✅ 默认跳转到登录页面
- ✅ 路由守卫，未登录自动跳转登录页
- ✅ 登录状态管理（Pinia）
- ✅ 后端 API 代理配置

## 快速开始

### 1. 安装依赖

```bash
cd jugglechat-server-master/admins/admin-web-coreui
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问地址：http://localhost:5174

### 3. 登录

默认会跳转到登录页面 `/pages/login`

登录接口：`POST /admingateway/login`

请求体：
```json
{
  "account": "管理员账号",
  "password": "密码"
}
```

## 项目结构

```
src/
├── components/          # CoreUI 组件
├── layouts/            # 布局组件
│   └── DefaultLayout.vue  # 主布局（需要登录）
├── router/             # 路由配置
│   └── index.ts        # 路由配置（已配置路由守卫）
├── stores/             # Pinia 状态管理
│   └── adminStore.ts  # 管理员登录状态
├── views/              # 页面组件
│   ├── pages/
│   │   └── Login.vue   # 登录页面（默认页面）
│   └── dashboard/
│       └── Dashboard.vue  # 首页（需要登录）
└── main.ts            # 入口文件
```

## 路由配置

### 默认路由

- `/` → 自动跳转到 `/pages/login`（未登录）或 `/dashboard`（已登录）

### 登录页面

- `/pages/login` - 登录页面（无需登录）

### 需要登录的页面

所有在 `DefaultLayout` 下的路由都需要登录，包括：
- `/dashboard` - 首页
- `/theme/*` - 主题相关
- `/base/*` - 基础组件
- 等等...

## 路由守卫

路由守卫会自动检查：
1. 如果访问登录页且已登录 → 跳转到 `/dashboard`
2. 如果访问需要认证的页面但未登录 → 跳转到 `/pages/login`（并保存目标路径）
3. 登录成功后 → 跳转到之前保存的目标路径或 `/dashboard`

## 状态管理

使用 Pinia 管理登录状态：

```typescript
import { useAdminStore } from '@/stores/adminStore'

const adminStore = useAdminStore()

// 检查是否已登录
if (adminStore.isLoggedIn) {
  // 已登录
}

// 登录信息
adminStore.account        // 账号
adminStore.authorization  // 授权 token
adminStore.roleType       // 角色类型
adminStore.appKey         // 应用 Key

// 退出登录
adminStore.logout()
```

## 后端 API 配置

后端 API 代理配置在 `vite.config.mts` 中：

```typescript
proxy: {
  '/admingateway': {
    target: 'http://localhost:8080',
    changeOrigin: true,
  },
}
```

所有 `/admingateway/*` 的请求会被代理到 `http://localhost:8080/admingateway/*`

## 开发命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview

# 类型检查
npm run type-check

# 代码检查
npm run lint
```

## 添加新功能

### 1. 添加新页面

在 `src/views/` 下创建新的 Vue 组件

### 2. 添加路由

在 `src/router/index.ts` 中添加路由：

```typescript
{
  path: '/your-page',
  name: 'YourPage',
  meta: { requiresAuth: true }, // 需要登录
  component: () => import('@/views/YourPage.vue'),
}
```

### 3. 添加菜单项

在 `src/_nav.ts` 中添加菜单项

## 注意事项

1. **确保后端服务运行**：管理后台需要连接到 Go 后端服务（默认端口 8080）
2. **登录状态持久化**：登录信息保存在 localStorage 中
3. **路由守卫**：所有需要认证的页面都会自动检查登录状态

## 故障排查

### 无法连接到后端

检查：
1. Go 后端服务是否运行在 `http://localhost:8080`
2. `vite.config.mts` 中的代理配置是否正确

### 登录后无法跳转

检查：
1. 登录接口返回的数据格式是否正确
2. `adminStore.setLoginInfo()` 是否被正确调用

## 许可证

SEE LICENSE IN LICENSE
