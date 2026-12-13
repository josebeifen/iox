# 管理后台功能开发指南

## 项目结构

项目中有两个管理后台：

### 1. 简单管理后台
位置：`jugglechat-server-master/admins/admin-web/`
- 使用 Vue 3 + TypeScript
- 路由：`src/router/index.ts`
- 视图：`src/views/`
- API 服务：`src/services/`

### 2. CoreUI 管理后台（推荐）
位置：`jugglechat-server-master/admins/admin-web-coreui/`
- 使用 Vue 3 + TypeScript + CoreUI
- 路由：`src/router/index.ts`
- 视图：`src/views/admin/`
- 菜单配置：`src/_nav.ts`
- API 服务：`src/services/`

## 添加新功能的步骤

### 步骤 1：创建 Vue 页面组件

在 `admins/admin-web-coreui/src/views/admin/` 目录下创建新的 Vue 组件：

```vue
<!-- admins/admin-web-coreui/src/views/admin/yourfeature/YourFeatureList.vue -->
<template>
  <div>
    <CRow>
      <CCol xs="12">
        <CCard class="mb-4">
          <CCardHeader>
            <strong>你的功能标题</strong>
          </CCardHeader>
          <CCardBody>
            <!-- 你的页面内容 -->
            <CButton color="primary" @click="loadData">加载数据</CButton>
            <CTable>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>ID</CTableHeaderCell>
                  <CTableHeaderCell>名称</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                <CTableRow v-for="item in items" :key="item.id">
                  <CTableDataCell>{{ item.id }}</CTableDataCell>
                  <CTableDataCell>{{ item.name }}</CTableDataCell>
                </CTableRow>
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { yourFeatureService } from '@/services/yourFeatureService'

const items = ref([])

const loadData = async () => {
  try {
    items.value = await yourFeatureService.getList()
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

onMounted(() => {
  loadData()
})
</script>
```

### 步骤 2：创建 API 服务

在 `admins/admin-web-coreui/src/services/` 目录下创建服务文件：

```typescript
// admins/admin-web-coreui/src/services/yourFeatureService.ts
import { adminGet, adminPost } from './adminApi'

export interface YourFeatureItem {
  id: number
  name: string
  // 其他字段...
}

export const yourFeatureService = {
  // 获取列表
  async getList(params?: { page?: number; size?: number }): Promise<YourFeatureItem[]> {
    return adminGet('/apps/yourfeature/list', params)
  },

  // 创建
  async create(data: Partial<YourFeatureItem>): Promise<void> {
    return adminPost('/apps/yourfeature/create', data)
  },

  // 更新
  async update(id: number, data: Partial<YourFeatureItem>): Promise<void> {
    return adminPost('/apps/yourfeature/update', { id, ...data })
  },

  // 删除
  async delete(id: number): Promise<void> {
    return adminPost('/apps/yourfeature/delete', { id })
  }
}
```

### 步骤 3：添加路由

在 `admins/admin-web-coreui/src/router/index.ts` 中添加路由：

```typescript
// 在 /admin 路由的 children 中添加
{
  path: 'yourfeature',
  redirect: '/admin/yourfeature/list',
  meta: { requiresAuth: true },
  component: {
    render() {
      return h(resolveComponent('router-view'))
    },
  },
  children: [
    {
      path: 'list',
      name: 'YourFeatureList',
      meta: { requiresAuth: true },
      component: () => import('@/views/admin/yourfeature/YourFeatureList.vue'),
    },
    {
      path: 'create',
      name: 'YourFeatureCreate',
      meta: { requiresAuth: true },
      component: () => import('@/views/admin/yourfeature/YourFeatureCreate.vue'),
    },
  ],
},
```

### 步骤 4：添加菜单项

在 `admins/admin-web-coreui/src/_nav.ts` 中添加菜单：

```typescript
export function getNavItems(adminStore: { appKey: string | null }) {
  return [
    // ... 其他菜单项 ...
    {
      component: 'CNavGroup',
      name: '你的功能模块',
      to: '/admin/yourfeature/list',
      icon: 'cil-star',
      items: [
        {
          component: 'CNavItem',
          name: '功能列表',
          to: '/admin/yourfeature/list',
        },
        {
          component: 'CNavItem',
          name: '创建功能',
          to: '/admin/yourfeature/create',
        },
      ],
    },
  ]
}
```

### 步骤 5：添加后端 API（Go）

#### 5.1 创建 API 处理函数

在 `jugglechat-server-master/admins/apis/` 目录下创建或修改文件：

```go
// admins/apis/yourfeature.go
package apis

import (
    "github.com/juggleim/jugglechat-server/admins/apis/models"
    "github.com/juggleim/jugglechat-server/admins/services"
    "github.com/juggleim/jugglechat-server/commons/ctxs"
    "github.com/juggleim/jugglechat-server/commons/errs"
    "github.com/juggleim/jugglechat-server/commons/responses"
    "github.com/gin-gonic/gin"
)

// GET /admingateway/apps/yourfeature/list
func GetYourFeatureList(ctx *gin.Context) {
    appkey := ctxs.GetAppKey(ctx)
    page := ctx.DefaultQuery("page", "1")
    size := ctx.DefaultQuery("size", "20")
    
    code, result := services.GetYourFeatureList(ctxs.ToCtx(ctx), appkey, page, size)
    if code != errs.IMErrorCode_SUCCESS {
        responses.ErrorHttpResp(ctx, code)
        return
    }
    responses.SuccessHttpResp(ctx, result)
}

// POST /admingateway/apps/yourfeature/create
func CreateYourFeature(ctx *gin.Context) {
    req := &models.YourFeatureReq{}
    if err := ctx.BindJSON(req); err != nil {
        responses.ErrorHttpResp(ctx, errs.IMErrorCode_APP_REQ_BODY_ILLEGAL)
        return
    }
    
    code := services.CreateYourFeature(ctxs.ToCtx(ctx), req)
    if code != errs.IMErrorCode_SUCCESS {
        responses.ErrorHttpResp(ctx, code)
        return
    }
    responses.SuccessHttpResp(ctx, nil)
}
```

#### 5.2 创建请求模型

在 `admins/apis/models/` 目录下创建模型文件：

```go
// admins/apis/models/yourfeature.go
package models

type YourFeatureReq struct {
    Name string `json:"name"`
    // 其他字段...
}

type YourFeatureResp struct {
    ID   int64  `json:"id"`
    Name string `json:"name"`
    // 其他字段...
}
```

#### 5.3 创建业务逻辑服务

在 `admins/services/` 目录下创建服务文件：

```go
// admins/services/yourfeatureservice.go
package services

import (
    "context"
    "strconv"
    "github.com/juggleim/jugglechat-server/admins/apis/models"
    "github.com/juggleim/jugglechat-server/commons/ctxs"
    "github.com/juggleim/jugglechat-server/commons/errs"
    "github.com/juggleim/jugglechat-server/storages"
)

func GetYourFeatureList(ctx context.Context, appkey, pageStr, sizeStr string) (errs.IMErrorCode, []*models.YourFeatureResp) {
    page, _ := strconv.Atoi(pageStr)
    size, _ := strconv.Atoi(sizeStr)
    if page < 1 {
        page = 1
    }
    if size < 1 {
        size = 20
    }
    
    // 调用数据访问层
    storage := storages.NewYourFeatureStorage()
    items, err := storage.QueryList(appkey, int64(page), int64(size))
    if err != nil {
        return errs.IMErrorCode_DB_ERROR, nil
    }
    
    // 转换为响应模型
    result := make([]*models.YourFeatureResp, len(items))
    for i, item := range items {
        result[i] = &models.YourFeatureResp{
            ID:   item.ID,
            Name: item.Name,
        }
    }
    
    return errs.IMErrorCode_SUCCESS, result
}

func CreateYourFeature(ctx context.Context, req *models.YourFeatureReq) errs.IMErrorCode {
    appkey := ctxs.GetAppKey(ctx)
    
    // 参数验证
    if req.Name == "" {
        return errs.IMErrorCode_APP_REQ_BODY_ILLEGAL
    }
    
    // 创建数据
    storage := storages.NewYourFeatureStorage()
    err := storage.Create(appkey, req.Name)
    if err != nil {
        return errs.IMErrorCode_DB_ERROR
    }
    
    return errs.IMErrorCode_SUCCESS
}
```

#### 5.4 注册路由

在 `admins/routers/router.go` 的 `Route` 函数中添加：

```go
func Route(group *gin.RouterGroup) *gin.RouterGroup {
    // ... 其他路由 ...
    
    // 你的功能路由
    group.GET("/apps/yourfeature/list", apis.GetYourFeatureList)
    group.POST("/apps/yourfeature/create", apis.CreateYourFeature)
    group.POST("/apps/yourfeature/update", apis.UpdateYourFeature)
    group.POST("/apps/yourfeature/delete", apis.DeleteYourFeature)
    
    return group
}
```

## 完整示例：添加"团队管理"功能

### 1. 前端页面组件

```vue
<!-- admins/admin-web-coreui/src/views/admin/team/TeamList.vue -->
<template>
  <div>
    <CRow>
      <CCol xs="12">
        <CCard class="mb-4">
          <CCardHeader>
            <strong>团队管理</strong>
          </CCardHeader>
          <CCardBody>
            <CButton color="primary" @click="loadTeamData">刷新</CButton>
            <CTable class="mt-3">
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>用户ID</CTableHeaderCell>
                  <CTableHeaderCell>团队人数</CTableHeaderCell>
                  <CTableHeaderCell>一级人数</CTableHeaderCell>
                  <CTableHeaderCell>操作</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                <CTableRow v-for="item in teamList" :key="item.userId">
                  <CTableDataCell>{{ item.userId }}</CTableDataCell>
                  <CTableDataCell>{{ item.totalCount }}</CTableDataCell>
                  <CTableDataCell>{{ item.level1Count }}</CTableDataCell>
                  <CTableDataCell>
                    <CButton color="info" size="sm" @click="viewDetail(item.userId)">
                      查看详情
                    </CButton>
                  </CTableDataCell>
                </CTableRow>
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { teamService } from '@/services/teamService'

const router = useRouter()
const teamList = ref([])

const loadTeamData = async () => {
  try {
    teamList.value = await teamService.getTeamList()
  } catch (error) {
    console.error('加载团队数据失败:', error)
  }
}

const viewDetail = (userId: string) => {
  router.push(`/admin/team/detail/${userId}`)
}

onMounted(() => {
  loadTeamData()
})
</script>
```

### 2. API 服务

```typescript
// admins/admin-web-coreui/src/services/teamService.ts
import { adminGet, adminPost } from './adminApi'

export interface TeamInfo {
  userId: string
  totalCount: number
  level1Count: number
  level2Count: number
  level3Count: number
}

export const teamService = {
  async getTeamList(): Promise<TeamInfo[]> {
    return adminGet('/apps/team/list')
  },

  async getTeamDetail(userId: string): Promise<TeamInfo> {
    return adminGet('/apps/team/detail', { userId })
  }
}
```

### 3. 路由配置

```typescript
// admins/admin-web-coreui/src/router/index.ts
{
  path: 'team',
  redirect: '/admin/team/list',
  meta: { requiresAuth: true },
  component: {
    render() {
      return h(resolveComponent('router-view'))
    },
  },
  children: [
    {
      path: 'list',
      name: 'TeamList',
      meta: { requiresAuth: true },
      component: () => import('@/views/admin/team/TeamList.vue'),
    },
    {
      path: 'detail/:userId',
      name: 'TeamDetail',
      meta: { requiresAuth: true },
      component: () => import('@/views/admin/team/TeamDetail.vue'),
    },
  ],
},
```

### 4. 菜单配置

```typescript
// admins/admin-web-coreui/src/_nav.ts
{
  component: 'CNavGroup',
  name: '团队管理',
  to: '/admin/team/list',
  icon: 'cil-people',
  items: [
    {
      component: 'CNavItem',
      name: '团队列表',
      to: '/admin/team/list',
    },
  ],
},
```

### 5. 后端 API

```go
// admins/apis/team.go
package apis

import (
    "github.com/juggleim/jugglechat-server/admins/services"
    "github.com/juggleim/jugglechat-server/commons/ctxs"
    "github.com/juggleim/jugglechat-server/commons/errs"
    "github.com/juggleim/jugglechat-server/commons/responses"
    "github.com/gin-gonic/gin"
)

func GetTeamList(ctx *gin.Context) {
    appkey := ctxs.GetAppKey(ctx)
    code, result := services.GetTeamList(ctxs.ToCtx(ctx), appkey)
    if code != errs.IMErrorCode_SUCCESS {
        responses.ErrorHttpResp(ctx, code)
        return
    }
    responses.SuccessHttpResp(ctx, result)
}
```

```go
// admins/services/teamservice.go
package services

import (
    "context"
    "github.com/juggleim/jugglechat-server/commons/ctxs"
    "github.com/juggleim/jugglechat-server/commons/errs"
    "github.com/juggleim/jugglechat-server/storages"
)

func GetTeamList(ctx context.Context, appkey string) (errs.IMErrorCode, interface{}) {
    // 实现业务逻辑
    storage := storages.NewInviteRelStorage()
    // ... 查询团队数据 ...
    return errs.IMErrorCode_SUCCESS, result
}
```

## 注意事项

1. **认证中间件**：所有管理后台路由都会经过 `apis.Validate` 中间件
2. **AppKey 获取**：使用 `ctxs.GetAppKey(ctx)` 获取当前应用标识
3. **错误处理**：使用 `responses.ErrorHttpResp` 返回错误
4. **API 路径**：管理后台 API 使用 `/admingateway/` 前缀
5. **菜单显示**：菜单项会根据是否选择应用（appKey）动态显示

## 开发流程

1. **前端开发**：
   ```bash
   cd jugglechat-server-master/admins/admin-web-coreui
   npm install
   npm run dev
   ```

2. **后端开发**：
   ```bash
   cd jugglechat-server-master
   go run main.go
   ```

3. **访问地址**：
   - 管理后台：`http://localhost:5173`（前端开发服务器）
   - 后端 API：`http://localhost:8080/admingateway`

## 参考文件

- 路由配置：`admins/admin-web-coreui/src/router/index.ts`
- 菜单配置：`admins/admin-web-coreui/src/_nav.ts`
- API 服务：`admins/admin-web-coreui/src/services/`
- 后端路由：`admins/routers/router.go`
- 后端 API：`admins/apis/`
- 后端服务：`admins/services/`

