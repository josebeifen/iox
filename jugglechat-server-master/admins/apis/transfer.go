package apis

import (
	"github.com/gin-gonic/gin"
	"github.com/juggleim/jugglechat-server/commons/errs"
	"github.com/juggleim/jugglechat-server/commons/responses"
)

func ListTransfers(ctx *gin.Context) {
	responses.AdminErrorHttpResp(ctx, errs.AdminErrorCode_Default)
}

func GetTransferDetail(ctx *gin.Context) {
	responses.AdminErrorHttpResp(ctx, errs.AdminErrorCode_Default)
}

