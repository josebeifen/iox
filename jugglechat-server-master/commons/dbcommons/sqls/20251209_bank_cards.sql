-- 银行卡表
CREATE TABLE IF NOT EXISTS `bank_cards` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(32) NOT NULL COMMENT '用户ID',
  `bank_name` varchar(50) NOT NULL COMMENT '银行名称',
  `card_number` varchar(20) NOT NULL COMMENT '卡号（加密存储）',
  `card_tail` varchar(4) NOT NULL COMMENT '卡号后4位（用于显示）',
  `card_type` varchar(20) DEFAULT 'savings' COMMENT '卡类型: savings(储蓄卡), credit(信用卡)',
  `account_name` varchar(50) DEFAULT NULL COMMENT '持卡人姓名',
  `is_default` tinyint(1) DEFAULT '0' COMMENT '是否默认卡',
  `single_limit` decimal(18,2) DEFAULT '50000.00' COMMENT '单笔限额',
  `daily_limit` decimal(18,2) DEFAULT '200000.00' COMMENT '每日限额',
  `created_time` datetime(3) DEFAULT CURRENT_TIMESTAMP(3) COMMENT '创建时间',
  `app_key` varchar(20) DEFAULT NULL COMMENT '应用key',
  PRIMARY KEY (`id`),
  KEY `idx_user` (`app_key`,`user_id`),
  KEY `idx_default` (`app_key`,`user_id`,`is_default`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='银行卡表';

