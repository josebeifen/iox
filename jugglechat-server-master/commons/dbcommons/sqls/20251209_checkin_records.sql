-- 签到记录表
CREATE TABLE IF NOT EXISTS `checkin_records` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(32) NOT NULL COMMENT '用户ID',
  `checkin_date` date NOT NULL COMMENT '签到日期（YYYY-MM-DD）',
  `bean_reward` decimal(18,2) DEFAULT '10.00' COMMENT '奖励金豆数量',
  `continuous_days` int DEFAULT '1' COMMENT '连续签到天数',
  `created_time` datetime(3) DEFAULT CURRENT_TIMESTAMP(3) COMMENT '创建时间',
  `app_key` varchar(20) DEFAULT NULL COMMENT '应用key',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_date` (`app_key`,`user_id`,`checkin_date`),
  KEY `idx_user_time` (`app_key`,`user_id`,`created_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='签到记录表';

