package routers

import (
	"github.com/gin-gonic/gin"
	"github.com/juggleim/jugglechat-server/admins/apis"
)

// RouteTransfer 注册转账相关路由
func RouteTransfer(group *gin.RouterGroup) *gin.RouterGroup {
	transferGroup := group.Group("/apps/transfers")
	{
		transferGroup.GET("/list", apis.ListTransfers)
		transferGroup.GET("/detail", apis.GetTransferDetail)
	}
	return group
}

