package model

import "time"

// TransferStatus 转账状态
type TransferStatus int

const (
	TransferStatus_Processing TransferStatus = 0 // 处理中
	TransferStatus_Success    TransferStatus = 1 // 成功
	TransferStatus_Failed     TransferStatus = 2 // 失败
	TransferStatus_Refunded   TransferStatus = 3 // 已退回
)

// AssetType 资产类型
type AssetType int

const (
	AssetType_Bean   AssetType = 1 // 金豆
	AssetType_Balance AssetType = 2 // 余额
)

// Transfer 转账记录
type Transfer struct {
	ID            uint64     `gorm:"primaryKey"`
	TransferID    string     `gorm:"column:transfer_id;type:varchar(64);not null;uniqueIndex"`
	SenderID      string     `gorm:"column:sender_id;type:varchar(64);not null;index"`
	SenderName    string     `gorm:"column:sender_name;type:varchar(128)"`
	ReceiverID    string     `gorm:"column:receiver_id;type:varchar(64);not null;index"`
	ReceiverName  string     `gorm:"column:receiver_name;type:varchar(128)"`
	AssetType     int        `gorm:"column:asset_type;type:int;not null;index"` // 1:金豆 2:余额
	Amount        int64      `gorm:"column:amount;type:bigint;not null"` // 转账金额（分）
	Status        int        `gorm:"column:status;type:int;not null;default:0;index"` // 0:处理中 1:成功 2:失败 3:已退回
	Remark        string     `gorm:"column:remark;type:varchar(512)"` // 备注
	CompletedTime *time.Time `gorm:"column:completed_time"` // 完成时间
	FailReason    string     `gorm:"column:fail_reason;type:varchar(512)"` // 失败原因
	AppKey        string     `gorm:"column:app_key;type:varchar(64);not null;index"`
	CreatedAt     time.Time  `gorm:"column:created_at"`
	UpdatedAt     time.Time  `gorm:"column:updated_at"`
}

// TableName 指定表名
func (Transfer) TableName() string {
	return "transfers"
}

