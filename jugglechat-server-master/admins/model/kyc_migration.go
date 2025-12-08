package model

import (
	"github.com/jinzhu/gorm"
	"github.com/juggleim/jugglechat-server/commons/dbcommons"
)

// InitKycRecord 初始化KYC表
func InitKycRecord(db *gorm.DB) error {
	if db == nil {
		db = dbcommons.GetDb()
	}
	return db.AutoMigrate(&KycRecord{}).Error
}

