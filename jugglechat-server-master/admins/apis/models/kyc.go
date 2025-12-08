package models

// ApproveKycReq 审核通过请求
type ApproveKycReq struct {
	AppKey string `json:"app_key"`
	ID     string `json:"id"`
}

// RejectKycReq 审核拒绝请求
type RejectKycReq struct {
	AppKey       string `json:"app_key"`
	ID           string `json:"id"`
	RejectReason string `json:"reject_reason"`
}

