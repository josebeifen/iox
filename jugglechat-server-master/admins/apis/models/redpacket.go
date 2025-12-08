package models

// RefundRedPacketReq 退回红包请求
type RefundRedPacketReq struct {
	AppKey   string `json:"app_key"`
	PacketID string `json:"packet_id"`
	Reason   string `json:"reason"`
}

