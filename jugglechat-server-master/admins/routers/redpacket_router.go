package routers

import (
	"github.com/gin-gonic/gin"
	"github.com/juggleim/jugglechat-server/admins/apis"
)

// RouteRedPacket 注册红包相关路由
func RouteRedPacket(group *gin.RouterGroup) *gin.RouterGroup {
	redPacketGroup := group.Group("/apps/redpackets")
	{
		redPacketGroup.GET("/list", apis.ListRedPackets)
		redPacketGroup.GET("/detail", apis.GetRedPacketDetail)
		redPacketGroup.POST("/refund", apis.RefundRedPacket)
	}
	return group
}

