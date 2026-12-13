# JuggleChat 管理后台

Vue 3 + TypeScript + Tailwind CSS 构建的管理后台系统。

## 功能特性

- ✅ 用户登录/登出
- ✅ JWT Token 认证
- ✅ 路由守卫
- ✅ 响应式设计
- ✅ 现代化 UI 界面

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - 类型安全的 JavaScript
- **Vue Router 4** - 官方路由管理器
- **Tailwind CSS** - 实用优先的 CSS 框架
- **Vite** - 下一代前端构建工具

## 快速开始

### 安装依赖

```bash
cd jugglechat-server-master/admins/admin-web
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5174

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 默认账号

- **账号**: admin
- **密码**: 123456

## 项目结构

```
admin-web/
├── src/
│   ├── views/          # 页面组件
│   │   ├── Login.vue   # 登录页面
│   │   └── Dashboard.vue # 首页
│   ├── services/       # API 服务
│   │   ├── adminApi.ts # API 基础封装
│   │   └── authService.ts # 认证服务
│   ├── stores/         # 状态管理
│   │   └── adminStore.ts # 管理员状态
│   ├── router/         # 路由配置
│   │   └── index.ts
│   ├── App.vue         # 根组件
│   └── main.ts         # 入口文件
├── index.html          # HTML 模板
├── vite.config.ts      # Vite 配置
├── tsconfig.json       # TypeScript 配置
└── package.json        # 项目配置
```

## API 配置

默认 API 地址：`http://localhost:8080/admin`

可在 `vite.config.ts` 中配置代理，或在 `.env` 文件中设置：

```env
VITE_ADMIN_API_BASE_URL=/admin
```

## 开发说明

### 添加新页面

1. 在 `src/views/` 创建 Vue 组件
2. 在 `src/router/index.ts` 添加路由配置
3. 如需权限控制，设置 `meta: { requiresAuth: true }`

### API 调用

使用 `adminGet` 或 `adminPost` 方法：

```typescript
import { adminGet, adminPost } from '@/services/adminApi'

// GET 请求
const data = await adminGet('/accounts/list', { page: 1 })

// POST 请求
const result = await adminPost('/accounts/add', { account: 'test' })
```

## License

MIT

