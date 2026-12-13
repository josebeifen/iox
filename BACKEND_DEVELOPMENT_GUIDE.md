# Go 后端开发指南

## 项目结构

```
jugglechat-server-master/
├── apis/              # API 接口层（处理 HTTP 请求）
│   ├── user.go        # 用户相关 API
│   ├── friend.go      # 好友相关 API
│   ├── group.go       # 群组相关 API
│   └── models/        # API 请求/响应模型
├── services/          # 业务逻辑层（核心业务处理）
│   ├── userservice.go
│   ├── friendservice.go
│   └── groupservice.go
├── storages/          # 数据访问层（数据库操作）
│   ├── dbs/          # 数据库 DAO
│   └── models/       # 数据模型
├── routers/          # 路由配置
│   └── router.go     # 注册所有路由
└── main.go           # 程序入口
```

## 添加新功能的步骤

### 1. 定义数据模型（如果需要新表）

在 `storages/models/` 目录下创建或修改模型文件：

```go
// storages/models/yourmodel.go
package models

type YourModel struct {
    ID        int64
    AppKey    string
    UserId    string
    // 其他字段...
    CreatedAt int64
}
```

### 2. 创建数据库访问层（DAO）

在 `storages/dbs/` 目录下创建 DAO 文件：

```go
// storages/dbs/yourmodeldao.go
package dbs

import (
    "github.com/juggleim/jugglechat-server/storages/models"
    "gorm.io/gorm"
)

type YourModelDao struct {
    ID        int64  `gorm:"primaryKey"`
    AppKey    string
    UserId    string
    CreatedAt int64
}

func (dao *YourModelDao) TableName() string {
    return "your_table_name"
}

// 实现接口方法
func (dao *YourModelDao) Create(item *models.YourModel) error {
    // 数据库操作
    return dbcommons.GetDb().Create(dao).Error
}

func (dao *YourModelDao) QueryByUserId(appkey, userId string) ([]*models.YourModel, error) {
    // 查询逻辑
    var items []*YourModelDao
    err := dbcommons.GetDb().Where("app_key=? AND user_id=?", appkey, userId).Find(&items).Error
    // 转换为 models.YourModel
    return convertToModels(items), err
}
```

### 3. 创建业务逻辑层（Service）

在 `services/` 目录下创建或修改服务文件：

```go
// services/yourservice.go
package services

import (
    "context"
    "github.com/juggleim/jugglechat-server/commons/ctxs"
    "github.com/juggleim/jugglechat-server/commons/errs"
    "github.com/juggleim/jugglechat-server/storages"
    "github.com/juggleim/jugglechat-server/storages/models"
)

func YourServiceFunction(ctx context.Context, param string) (errs.IMErrorCode, *models.YourModel) {
    appkey := ctxs.GetAppKey(ctx)
    userId := ctxs.GetRequesterId(ctx)
    
    // 1. 参数验证
    if param == "" {
        return errs.IMErrorCode_APP_REQ_BODY_ILLEGAL, nil
    }
    
    // 2. 业务逻辑处理
    storage := storages.NewYourModelStorage()
    result, err := storage.QueryByUserId(appkey, userId)
    if err != nil {
        return errs.IMErrorCode_DB_ERROR, nil
    }
    
    // 3. 返回结果
    return errs.IMErrorCode_SUCCESS, result
}
```

### 4. 创建 API 接口层

在 `apis/` 目录下创建或修改 API 文件：

```go
// apis/yourfeature.go
package apis

import (
    "github.com/juggleim/jugglechat-server/apis/models"
    "github.com/juggleim/jugglechat-server/commons/ctxs"
    "github.com/juggleim/jugglechat-server/commons/errs"
    "github.com/juggleim/jugglechat-server/commons/responses"
    "github.com/juggleim/jugglechat-server/services"
    "github.com/gin-gonic/gin"
)

// GET /jim/yourfeature/list
func GetYourFeatureList(ctx *gin.Context) {
    userId := ctx.Query("user_id")
    if userId == "" {
        responses.ErrorHttpResp(ctx, errs.IMErrorCode_APP_REQ_BODY_ILLEGAL)
        return
    }
    
    code, result := services.YourServiceFunction(ctxs.ToCtx(ctx), userId)
    if code != errs.IMErrorCode_SUCCESS {
        responses.ErrorHttpResp(ctx, code)
        return
    }
    
    responses.SuccessHttpResp(ctx, result)
}

// POST /jim/yourfeature/create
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

### 5. 定义请求/响应模型

在 `apis/models/` 目录下创建模型文件：

```go
// apis/models/yourfeature.go
package models

type YourFeatureReq struct {
    Field1 string `json:"field1"`
    Field2 int    `json:"field2"`
}

type YourFeatureResp struct {
    ID     int64  `json:"id"`
    Field1 string `json:"field1"`
    Field2 int    `json:"field2"`
}
```

### 6. 注册路由

在 `routers/router.go` 文件中添加路由：

```go
// routers/router.go
func Route(eng *gin.Engine, prefix string) *gin.RouterGroup {
    // ... 其他路由 ...
    
    // 你的新功能路由
    group.GET("/yourfeature/list", apis.GetYourFeatureList)
    group.POST("/yourfeature/create", apis.CreateYourFeature)
    group.POST("/yourfeature/update", apis.UpdateYourFeature)
    group.POST("/yourfeature/delete", apis.DeleteYourFeature)
    
    return group
}
```

### 7. 如果是移动端 API（使用 /apigateway 前缀）

在 `routers/router.go` 的 `RouteApiGateway` 函数中添加：

```go
func RouteApiGateway(eng *gin.Engine) *gin.RouterGroup {
    apig := eng.Group("/apigateway")
    apig.Use(apis.Validate)
    
    // 你的新功能路由
    apig.POST("/yourfeature/list", apis.GetYourFeatureList)
    apig.POST("/yourfeature/create", apis.CreateYourFeature)
    
    return apig
}
```

## 完整示例：添加"邀请关系"功能

### 1. 数据模型

```go
// storages/models/inviterel.go
package models

type InviteRel struct {
    ID         int64
    AppKey     string
    UserId     string
    InviterId  string  // 邀请人ID
    InviteCode string  // 邀请码
    Level      int     // 层级（1,2,3）
    CreatedAt  int64
}
```

### 2. DAO 层

```go
// storages/dbs/invitereldao.go
package dbs

import (
    "github.com/juggleim/jugglechat-server/commons/dbcommons"
    "github.com/juggleim/jugglechat-server/storages/models"
)

type InviteRelDao struct {
    ID         int64  `gorm:"primaryKey"`
    AppKey     string
    UserId     string
    InviterId  string
    InviteCode string
    Level      int
    CreatedAt  int64
}

func (dao *InviteRelDao) TableName() string {
    return "invite_relations"
}

func (dao *InviteRelDao) Create(item *models.InviteRel) error {
    dao.AppKey = item.AppKey
    dao.UserId = item.UserId
    dao.InviterId = item.InviterId
    dao.InviteCode = item.InviteCode
    dao.Level = item.Level
    dao.CreatedAt = item.CreatedAt
    return dbcommons.GetDb().Create(dao).Error
}

func (dao *InviteRelDao) QueryByLevel(appkey, userId string, level int) ([]*models.InviteRel, error) {
    var items []*InviteRelDao
    err := dbcommons.GetDb().
        Where("app_key=? AND inviter_id=? AND level=?", appkey, userId, level).
        Find(&items).Error
    if err != nil {
        return nil, err
    }
    
    result := make([]*models.InviteRel, len(items))
    for i, item := range items {
        result[i] = &models.InviteRel{
            ID:         item.ID,
            AppKey:     item.AppKey,
            UserId:     item.UserId,
            InviterId:  item.InviterId,
            InviteCode: item.InviteCode,
            Level:      item.Level,
            CreatedAt:  item.CreatedAt,
        }
    }
    return result, nil
}
```

### 3. Service 层

```go
// services/inviteservice.go
package services

import (
    "context"
    "time"
    "github.com/juggleim/jugglechat-server/commons/ctxs"
    "github.com/juggleim/jugglechat-server/commons/errs"
    "github.com/juggleim/jugglechat-server/storages"
    "github.com/juggleim/jugglechat-server/storages/models"
)

func GetInviteRelations(ctx context.Context) (errs.IMErrorCode, *InviteRelationsResp) {
    appkey := ctxs.GetAppKey(ctx)
    userId := ctxs.GetRequesterId(ctx)
    
    storage := storages.NewInviteRelStorage()
    
    // 查询上级邀请人
    inviter, _ := storage.GetInviter(appkey, userId)
    
    // 查询各级下级
    level1, _ := storage.QueryByLevel(appkey, userId, 1)
    level2, _ := storage.QueryByLevel(appkey, userId, 2)
    level3, _ := storage.QueryByLevel(appkey, userId, 3)
    
    // 计算统计数据
    total := len(level1) + len(level2) + len(level3)
    todayRegCount := countTodayRegistrations(level1, level2, level3)
    
    resp := &InviteRelationsResp{
        Inviter: inviter,
        Level1: LevelData{
            Count: len(level1),
            Members: convertToMembers(level1),
        },
        Level2: LevelData{
            Count: len(level2),
            Members: convertToMembers(level2),
        },
        Level3: LevelData{
            Count: len(level3),
            Members: convertToMembers(level3),
        },
        Total: total,
        TodayRegCount: todayRegCount,
    }
    
    return errs.IMErrorCode_SUCCESS, resp
}

func countTodayRegistrations(level1, level2, level3 []*models.InviteRel) int {
    today := time.Now().Unix() / 86400
    count := 0
    for _, rel := range append(append(level1, level2...), level3...) {
        if rel.CreatedAt/86400 == today {
            count++
        }
    }
    return count
}
```

### 4. API 层

```go
// apis/invite.go
package apis

import (
    "github.com/juggleim/jugglechat-server/commons/ctxs"
    "github.com/juggleim/jugglechat-server/commons/errs"
    "github.com/juggleim/jugglechat-server/commons/responses"
    "github.com/juggleim/jugglechat-server/services"
    "github.com/gin-gonic/gin"
)

// GET /jim/invite/relations
func GetInviteRelations(ctx *gin.Context) {
    code, result := services.GetInviteRelations(ctxs.ToCtx(ctx))
    if code != errs.IMErrorCode_SUCCESS {
        responses.ErrorHttpResp(ctx, code)
        return
    }
    responses.SuccessHttpResp(ctx, result)
}
```

### 5. 注册路由

```go
// routers/router.go
func Route(eng *gin.Engine, prefix string) *gin.RouterGroup {
    // ... 其他路由 ...
    
    // 邀请关系
    group.GET("/invite/relations", apis.GetInviteRelations)
    
    return group
}
```

## 注意事项

1. **认证中间件**：所有路由都会经过 `apis.Validate` 中间件进行身份验证
2. **上下文获取**：使用 `ctxs.ToCtx(ctx)` 转换 Gin 上下文为标准 context
3. **错误处理**：使用 `responses.ErrorHttpResp` 返回错误，`responses.SuccessHttpResp` 返回成功
4. **数据库迁移**：如果创建了新表，需要在 `commons/dbcommons/dbmigration.go` 中添加迁移逻辑
5. **API 路径**：
   - Web 端使用 `/jim/` 前缀（在 `Route` 函数中）
   - 移动端使用 `/apigateway/` 前缀（在 `RouteApiGateway` 函数中）

## 测试新功能

1. 启动后端服务：
```bash
cd jugglechat-server-master
go run main.go
```

2. 使用 Postman 或 curl 测试 API：
```bash
curl -X GET "http://localhost:8080/jim/invite/relations" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

3. 在前端调用：
```javascript
// src/services/api.js
export async function getInviteRelations() {
  const token = localStorage.getItem('juggleim_token')
  const response = await fetch(`${API_BASE_URL}/invite/relations`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
  return await response.json()
}
```

## 常用错误码

在 `commons/errs/errorcode.go` 中定义：
- `IMErrorCode_SUCCESS` - 成功
- `IMErrorCode_APP_REQ_BODY_ILLEGAL` - 请求参数错误
- `IMErrorCode_DB_ERROR` - 数据库错误
- `IMErrorCode_USER_NOT_EXIST` - 用户不存在

## 参考文件

- 路由注册：`routers/router.go`
- API 示例：`apis/user.go`, `apis/friend.go`
- Service 示例：`services/userservice.go`, `services/friendservice.go`
- 数据模型：`storages/models/`
- DAO 示例：`storages/dbs/`

