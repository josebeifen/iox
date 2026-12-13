-- 兑换记录表
CREATE TABLE IF NOT EXISTS `exchange_records` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(32) NOT NULL COMMENT '用户ID',
  `exchange_type` varchar(20) NOT NULL COMMENT '兑换类型: bean_to_rmb(金豆转余额) 或 rmb_to_bean(余额转金豆)',
  `exchange_amount` decimal(18,2) NOT NULL COMMENT '兑换数量',
  `result_amount` decimal(18,2) NOT NULL COMMENT '获得数量',
  `bean_wallet_before` decimal(18,2) DEFAULT '0' COMMENT '兑换前金豆余额',
  `bean_wallet_after` decimal(18,2) DEFAULT '0' COMMENT '兑换后金豆余额',
  `subsidy_wallet_before` decimal(18,2) DEFAULT '0' COMMENT '兑换前补贴钱包余额',
  `subsidy_wallet_after` decimal(18,2) DEFAULT '0' COMMENT '兑换后补贴钱包余额',
  `order_no` varchar(32) NOT NULL COMMENT '交易单号',
  `created_time` datetime(3) DEFAULT CURRENT_TIMESTAMP(3) COMMENT '创建时间',
  `app_key` varchar(20) DEFAULT NULL COMMENT '应用key',
  PRIMARY KEY (`id`),
  KEY `idx_user_time` (`app_key`,`user_id`,`created_time`),
  KEY `idx_order_no` (`app_key`,`order_no`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='兑换记录表';

