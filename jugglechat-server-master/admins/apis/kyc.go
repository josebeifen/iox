package apis

import (
	"github.com/gin-gonic/gin"
	"github.com/juggleim/jugglechat-server/commons/errs"
	"github.com/juggleim/jugglechat-server/commons/responses"
)

func ListKycApplications(ctx *gin.Context) {
	responses.AdminErrorHttpResp(ctx, errs.AdminErrorCode_Default)
}

func GetKycApplicationDetail(ctx *gin.Context) {
	responses.AdminErrorHttpResp(ctx, errs.AdminErrorCode_Default)
}

func ApproveKycApplication(ctx *gin.Context) {
	responses.AdminErrorHttpResp(ctx, errs.AdminErrorCode_Default)
}

func RejectKycApplication(ctx *gin.Context) {
	responses.AdminErrorHttpResp(ctx, errs.AdminErrorCode_Default)
}

