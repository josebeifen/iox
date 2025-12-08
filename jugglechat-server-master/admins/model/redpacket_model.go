package model

import "time"

// RedPacketStatus 红包状态
type RedPacketStatus int

const (
	RedPacketStatus_NotReceived RedPacketStatus = 0 // 未领取完
	RedPacketStatus_Received    RedPacketStatus = 1 // 已领取完
	RedPacketStatus_Expired     RedPacketStatus = 2 // 已过期
	RedPacketStatus_Refunded    RedPacketStatus = 3 // 已退回
)

// RedPacketType 红包类型
type RedPacketType int

const (
	RedPacketType_Normal   RedPacketType = 1 // 普通红包
	RedPacketType_Lucky    RedPacketType = 2 // 拼手气红包
)

// ChannelType 渠道类型
type ChannelType int

const (
	ChannelType_Single ChannelType = 1 // 单聊
	ChannelType_Group  ChannelType = 2 // 群聊
)

// RedPacket 红包记录
type RedPacket struct {
	ID            uint64     `gorm:"primaryKey"`
	PacketID      string     `gorm:"column:packet_id;type:varchar(64);not null;uniqueIndex"`
	SenderID      string     `gorm:"column:sender_id;type:varchar(64);not null;index"`
	SenderName    string     `gorm:"column:sender_name;type:varchar(128)"`
	ChannelType   int        `gorm:"column:channel_type;type:int;not null;index"` // 1:单聊 2:群聊
	TargetID      string     `gorm:"column:target_id;type:varchar(64);not null;index"` // 接收者ID（单聊）或群ID（群聊）
	Amount        int64      `gorm:"column:amount;type:bigint;not null"` // 红包总金额（分）
	Count         int        `gorm:"column:count;type:int;not null"` // 红包个数
	Type          int        `gorm:"column:type;type:int;not null"` // 1:普通红包 2:拼手气红包
	Blessing      string     `gorm:"column:blessing;type:varchar(256)"` // 祝福语
	Status        int        `gorm:"column:status;type:int;not null;default:0;index"` // 0:未领取完 1:已领取完 2:已过期 3:已退回
	ReceivedCount int        `gorm:"column:received_count;type:int;not null;default:0"` // 已领取数量
	ReceivedAmount int64      `gorm:"column:received_amount;type:bigint;not null;default:0"` // 已领取金额（分）
	ExpireTime    *time.Time `gorm:"column:expire_time"` // 过期时间
	AppKey        string     `gorm:"column:app_key;type:varchar(64);not null;index"`
	CreatedAt     time.Time  `gorm:"column:created_at"`
	UpdatedAt     time.Time  `gorm:"column:updated_at"`
}

// TableName 指定表名
func (RedPacket) TableName() string {
	return "red_packets"
}

// RedPacketReceive 红包领取记录
type RedPacketReceive struct {
	ID         uint64    `gorm:"primaryKey"`
	PacketID  string    `gorm:"column:packet_id;type:varchar(64);not null;index"`
	ReceiverID string   `gorm:"column:receiver_id;type:varchar(64);not null;index"`
	ReceiverName string `gorm:"column:receiver_name;type:varchar(128)"`
	Amount     int64    `gorm:"column:amount;type:bigint;not null"` // 领取金额（分）
	IsLucky    bool     `gorm:"column:is_lucky;type:tinyint(1);default:0"` // 是否手气最佳
	AppKey     string   `gorm:"column:app_key;type:varchar(64);not null;index"`
	CreatedAt  time.Time `gorm:"column:created_at"`
}

// TableName 指定表名
func (RedPacketReceive) TableName() string {
	return "red_packet_receives"
}

