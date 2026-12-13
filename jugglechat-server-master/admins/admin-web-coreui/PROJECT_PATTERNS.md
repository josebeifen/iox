# 项目代码模式和约定

## 项目概述

这是一个基于 **Vue 3 + TypeScript** 的管理后台项目，使用 **CoreUI Pro** 作为 UI 组件库。

## 目录结构

```
src/
├── views/
│   ├── admin/              # 业务页面（主要开发区域）
│   │   ├── Dashboard.vue   # 仪表盘
│   │   ├── users/          # 用户管理相关页面
│   │   ├── applications/   # 应用管理相关页面
│   │   ├── groups/         # 群组管理相关页面
│   │   ├── statistics/     # 统计相关页面
│   │   ├── logs/           # 日志相关页面
│   │   └── tools/          # 工具相关页面
│   ├── dashboard/          # CoreUI 示例页面（可忽略）
│   ├── pages/              # 公共页面（登录、注册等）
│   └── ...
├── services/               # API 服务层（所有后端接口调用）
│   ├── userService.ts      # 用户相关接口
│   ├── applicationService.ts # 应用相关接口
│   ├── groupService.ts     # 群组相关接口
│   ├── conversationService.ts # 会话相关接口
│   └── authService.ts     # 认证相关接口
├── router/
│   └── index.ts            # 路由配置（集中管理）
├── _nav.ts                 # 菜单配置
├── stores/
│   └── adminStore.ts       # Pinia 状态管理（用户信息、应用选择等）
└── utils/
    └── axios.ts            # Axios 实例配置（统一处理 token 和错误）
```

## 核心约定

### 1. 页面组件位置
- **业务页面**：`src/views/admin/` 目录下
- **按功能模块组织**：每个功能模块创建独立文件夹
- **命名规范**：使用 PascalCase，如 `UsersList.vue`、`ApplicationDetail.vue`

### 2. Service 层模式

#### 文件位置
- 所有 API 调用放在 `src/services/` 目录
- 每个业务模块一个文件，如 `userService.ts`、`groupService.ts`

#### 代码模式
```typescript
import apiClient from '@/utils/axios'
import { useAdminStore } from '@/stores/adminStore'

// 1. 定义 TypeScript 接口
export interface User {
  user_id: string
  nickname: string
  user_portrait: string
  created_time?: number
}

export interface UsersResponse {
  items: User[]
  offset?: string
}

// 2. 导出异步函数，使用 TypeScript 类型
export async function getUsers(params?: {
  user_id?: string
  nickname?: string
  offset?: string
  count?: number
  app_key?: string
}): Promise<UsersResponse> {
  // 3. 从 store 获取 appKey（如果需要）
  const adminStore = useAdminStore()
  const appKey = params?.app_key || adminStore.appKey || ''
  
  // 4. 验证必需参数
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  
  // 5. 构建查询参数
  const queryParams: Record<string, string> = {
    app_key: appKey
  }
  
  if (params?.user_id) {
    queryParams.user_id = params.user_id
  }
  // ... 其他参数
  
  // 6. 调用 API（apiClient 已配置 baseURL 为 /admingateway）
  const response = await apiClient.get<UsersResponse>('/apps/users/list', { params: queryParams })
  
  // 7. 类型转换（因为 axios 拦截器返回的是 any）
  return response as unknown as UsersResponse
}
```

#### Service 函数命名规范
- **查询列表**：`getXxx`，如 `getUsers`、`getGroups`
- **创建**：`createXxx` 或 `addXxx`，如 `createApplication`、`addUser`
- **更新**：`updateXxx`，如 `updateUser`
- **删除**：`deleteXxx`，如 `deleteApplications`
- **其他操作**：使用动词，如 `banUsers`、`unbanUsers`、`dissolveGroups`

### 3. 页面组件模式

#### 基本结构
```vue
<template>
  <div>
    <!-- 1. 页面标题和操作栏 -->
    <div class="mb-4">
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <h4 class="mb-1 fw-bold">页面标题</h4>
          <p class="text-muted mb-0">页面描述</p>
        </div>
        <CButton color="primary" @click="handleAdd">
          <CIcon icon="cil-plus" class="me-2" />
          添加
        </CButton>
      </div>
    </div>

    <!-- 2. 搜索栏（可选） -->
    <CCard class="mb-4">
      <CCardBody>
        <CRow class="g-3">
          <CCol :md="4">
            <CFormLabel>搜索字段</CFormLabel>
            <CFormInput
              v-model="searchKeyword"
              placeholder="请输入..."
              @keyup.enter="handleSearch"
            />
          </CCol>
          <CCol :md="4" class="d-flex align-items-end">
            <CButton color="primary" @click="handleSearch">
              <CIcon icon="cil-magnifying-glass" class="me-2" />
              查询
            </CButton>
            <CButton color="secondary" variant="outline" class="ms-2" @click="handleReset">
              重置
            </CButton>
          </CCol>
        </CRow>
      </CCardBody>
    </CCard>

    <!-- 3. 数据表格 -->
    <CCard>
      <CCardBody>
        <CTable hover responsive>
          <thead>
            <tr>
              <th>列1</th>
              <th>列2</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <!-- 加载状态 -->
            <tr v-if="isLoading">
              <td :colspan="3" class="text-center py-5">
                <CSpinner />
                <p class="text-muted mt-2 mb-0">加载中...</p>
              </td>
            </tr>
            <!-- 空状态 -->
            <tr v-else-if="items.length === 0">
              <td :colspan="3" class="text-center py-5">
                <CIcon icon="cil-inbox" size="3xl" class="text-muted mb-3" />
                <p class="text-muted mb-0">暂无数据</p>
              </td>
            </tr>
            <!-- 数据行 -->
            <tr v-else v-for="item in items" :key="item.id">
              <td>{{ item.field1 }}</td>
              <td>{{ item.field2 }}</td>
              <td>
                <CButton color="primary" size="sm" variant="outline" @click="handleEdit(item)">
                  编辑
                </CButton>
              </td>
            </tr>
          </tbody>
        </CTable>

        <!-- 4. 分页（可选） -->
        <div v-if="!isLoading && items.length > 0" class="d-flex justify-content-between align-items-center mt-3">
          <div class="text-muted small">
            共 {{ totalCount }} 条记录
          </div>
          <CPagination v-model="currentPage" :pages="totalPages" @update:model-value="handlePageChange" />
        </div>
      </CCardBody>
    </CCard>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import {
  CCard,
  CCardBody,
  CButton,
  CTable,
  CFormLabel,
  CFormInput,
  CRow,
  CCol,
  CSpinner,
  CPagination,
} from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { useAdminStore } from '@/stores/adminStore'
import { getXxx, type Xxx } from '@/services/xxxService'

const adminStore = useAdminStore()

// 1. 响应式数据
const items = ref<Xxx[]>([])
const isLoading = ref(false)
const searchKeyword = ref('')
const currentPage = ref(1)
const totalCount = ref(0)
const totalPages = computed(() => Math.ceil(totalCount.value / 20))

// 2. 加载数据
const loadData = async () => {
  isLoading.value = true
  try {
    const response = await getXxx({
      keywords: searchKeyword.value,
      offset: currentPage.value > 1 ? String((currentPage.value - 1) * 20) : undefined,
      count: 20
    })
    items.value = response.items || []
    totalCount.value = items.value.length // 根据实际 API 返回调整
  } catch (error: any) {
    console.error('加载数据失败:', error)
    alert(error.message || '加载数据失败')
  } finally {
    isLoading.value = false
  }
}

// 3. 搜索
const handleSearch = () => {
  currentPage.value = 1
  loadData()
}

// 4. 重置
const handleReset = () => {
  searchKeyword.value = ''
  currentPage.value = 1
  loadData()
}

// 5. 分页
const handlePageChange = (page: number) => {
  currentPage.value = page
  loadData()
}

// 6. 监听 appKey 变化
watch(() => adminStore.appKey, () => {
  loadData()
})

// 7. 初始化
onMounted(() => {
  loadData()
})
</script>
```

### 4. 路由配置模式

#### 路由位置
- 所有路由在 `src/router/index.ts` 中配置
- 业务路由放在 `/main` 路由的 `children` 中

#### 路由结构
```typescript
{
  path: '/main',
  name: () => i18next.t('home'),
  component: DefaultLayout,
  meta: { requiresAuth: true },
  redirect: '/dashboard',
  children: [
    {
      path: '/admin/xxx',  // 业务路由以 /admin/ 开头
      name: 'XxxPage',
      meta: { requiresAuth: true },
      component: () => import('@/views/admin/xxx/XxxPage.vue'),
    },
  ]
}
```

### 5. 菜单配置模式

#### 菜单位置
- 菜单配置在 `src/_nav.ts` 中

#### 菜单结构
```typescript
{
  component: 'CNavGroup',  // 分组菜单
  name: '业务管理',        // 菜单名称（硬编码中文，后续可改为 i18n）
  to: '/admin',
  icon: 'cil-apps',
  items: [
    {
      component: 'CNavItem',
      name: '用户管理',
      to: '/admin/users',
      icon: 'cil-user',
    },
    {
      component: 'CNavItem',
      name: '群组管理',
      to: '/admin/groups',
      icon: 'cil-group',
    },
  ]
}
```

### 6. Store 使用模式

#### Store 位置
- Pinia store 在 `src/stores/adminStore.ts`

#### 常用数据
```typescript
const adminStore = useAdminStore()

// 获取当前应用 Key
const appKey = adminStore.appKey

// 检查是否已登录
const isLoggedIn = adminStore.isLoggedIn

// 检查是否是管理员
const isAdmin = computed(() => adminStore.roleType === 1)

// 检查是否是商业版
const isCommercial = computed(() => adminStore.isCommercial)

// 设置应用 Key
adminStore.setAppKey('xxx')
```

### 7. API 调用模式

#### Base URL
- 所有 API 请求以 `/admingateway` 开头
- 已在 `src/utils/axios.ts` 中配置 `baseURL: '/admingateway'`

#### 请求拦截器
- 自动从 `localStorage` 获取 `admin_authorization` 并添加到请求头
- 请求头格式：`Authorization: <token>`

#### 响应拦截器
- 自动处理业务错误码（`code !== 0` 时抛出错误）
- 自动提取 `data` 字段（如果存在）
- 统一处理网络错误和 HTTP 错误

#### API 路径规范
- 应用相关：`/apps/xxx`
- 用户相关：`/apps/users/xxx`
- 群组相关：`/apps/groups/xxx`
- 会话相关：`/apps/conversations/xxx`

### 8. TypeScript 类型规范

#### 禁止使用 `any`
- 所有函数参数和返回值必须有明确的类型
- 使用接口（interface）定义数据结构
- 使用类型断言（`as unknown as Type`）处理 axios 返回类型

#### 类型定义位置
- Service 文件顶部定义接口
- 导出接口供组件使用

### 9. CoreUI Pro 组件使用

#### 常用组件
- **布局**：`CCard`、`CCardBody`、`CRow`、`CCol`
- **表单**：`CFormInput`、`CFormLabel`、`CFormSelect`
- **按钮**：`CButton`
- **表格**：`CTable`
- **分页**：`CPagination`
- **加载**：`CSpinner`
- **徽章**：`CBadge`
- **图标**：`CIcon`（从 `@coreui/icons-vue` 导入）

#### 图标使用
- 使用 CoreUI Icons，如 `cil-user`、`cil-plus`、`cil-magnifying-glass`
- 图标库：https://coreui.io/icons/

### 10. 错误处理模式

#### Service 层错误
- 抛出 `Error` 对象，包含错误消息
- 组件层通过 `try-catch` 捕获并显示

#### 组件层错误处理
```typescript
try {
  await someApiCall()
} catch (error: any) {
  console.error('操作失败:', error)
  alert(error.message || '操作失败')
}
```

## 开发流程

### 添加新功能的标准流程

1. **创建 Service 方法**
   - 在 `src/services/` 中创建或修改对应的 service 文件
   - 定义 TypeScript 接口
   - 实现 API 调用函数

2. **创建页面组件**
   - 在 `src/views/admin/` 中创建页面组件
   - 使用 CoreUI Pro 组件
   - 调用 service 方法获取数据

3. **配置路由**
   - 在 `src/router/index.ts` 中添加路由
   - 设置 `meta: { requiresAuth: true }` 如果需要认证

4. **配置菜单**
   - 在 `src/_nav.ts` 中添加菜单项
   - 设置图标和路径

5. **测试**
   - 确保功能正常工作
   - 检查 TypeScript 类型错误
   - 验证错误处理

## 注意事项

1. **不要破坏已有功能**
   - 修改代码前先理解现有逻辑
   - 使用版本控制（git）管理代码

2. **保持代码风格一致**
   - 遵循现有的代码格式
   - 使用相同的命名规范

3. **避免重复代码**
   - 提取公共逻辑到 service 或工具函数
   - 复用现有组件

4. **类型安全**
   - 不使用 `any` 类型
   - 为所有数据定义接口

5. **错误处理**
   - 所有 API 调用都要有错误处理
   - 给用户友好的错误提示

