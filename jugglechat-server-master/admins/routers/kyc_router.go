package routers

import (
	"github.com/gin-gonic/gin"
	"github.com/juggleim/jugglechat-server/admins/apis"
)

// RouteKyc 注册KYC相关路由
func RouteKyc(group *gin.RouterGroup) *gin.RouterGroup {
	kycGroup := group.Group("/apps/kyc")
	{
		kycGroup.GET("/applications", apis.ListKycApplications)
		kycGroup.GET("/application/detail", apis.GetKycApplicationDetail)
		kycGroup.POST("/approve", apis.ApproveKycApplication)
		kycGroup.POST("/reject", apis.RejectKycApplication)
	}
	return group
}

