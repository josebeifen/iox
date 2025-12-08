package model

import (
	"github.com/jinzhu/gorm"
	"github.com/juggleim/jugglechat-server/commons/dbcommons"
)

// InitRedPacket 初始化红包表
func InitRedPacket(db *gorm.DB) error {
	if db == nil {
		db = dbcommons.GetDb()
	}
	if err := db.AutoMigrate(&RedPacket{}).Error; err != nil {
		return err
	}
	return db.AutoMigrate(&RedPacketReceive{}).Error
}

