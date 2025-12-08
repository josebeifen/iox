package apis

import (
	"github.com/gin-gonic/gin"
	"github.com/juggleim/jugglechat-server/commons/errs"
	"github.com/juggleim/jugglechat-server/commons/responses"
)

func ListRedPackets(ctx *gin.Context) {
	responses.AdminErrorHttpResp(ctx, errs.AdminErrorCode_Default)
}

func GetRedPacketDetail(ctx *gin.Context) {
	responses.AdminErrorHttpResp(ctx, errs.AdminErrorCode_Default)
}

func RefundRedPacket(ctx *gin.Context) {
	responses.AdminErrorHttpResp(ctx, errs.AdminErrorCode_Default)
}

