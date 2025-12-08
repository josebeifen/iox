package model

import (
	"github.com/jinzhu/gorm"
	"github.com/juggleim/jugglechat-server/commons/dbcommons"
)

// InitTransfer 初始化转账表
func InitTransfer(db *gorm.DB) error {
	if db == nil {
		db = dbcommons.GetDb()
	}
	return db.AutoMigrate(&Transfer{}).Error
}

