-- 账单记录表（统一记录所有财务变动）
CREATE TABLE IF NOT EXISTS `bill_records` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(32) NOT NULL COMMENT '用户ID',
  `bill_type` varchar(20) NOT NULL COMMENT '账单类型: checkin(签到), exchange(兑换), transfer(转账), withdraw(提现), reward(奖励), etc.',
  `wallet_type` varchar(20) NOT NULL COMMENT '钱包类型: subsidy(补贴钱包), bean(金豆), salary(薪资钱包)',
  `amount` decimal(18,2) NOT NULL COMMENT '变动金额（正数为收入，负数为支出）',
  `balance_before` decimal(18,2) DEFAULT '0' COMMENT '变动前余额',
  `balance_after` decimal(18,2) DEFAULT '0' COMMENT '变动后余额',
  `title` varchar(100) DEFAULT NULL COMMENT '账单标题',
  `description` varchar(255) DEFAULT NULL COMMENT '账单描述',
  `order_no` varchar(32) DEFAULT NULL COMMENT '关联订单号',
  `related_id` int DEFAULT NULL COMMENT '关联记录ID（如兑换记录ID、签到记录ID等）',
  `created_time` datetime(3) DEFAULT CURRENT_TIMESTAMP(3) COMMENT '创建时间',
  `app_key` varchar(20) DEFAULT NULL COMMENT '应用key',
  PRIMARY KEY (`id`),
  KEY `idx_user_time` (`app_key`,`user_id`,`created_time`),
  KEY `idx_user_wallet` (`app_key`,`user_id`,`wallet_type`,`created_time`),
  KEY `idx_order_no` (`app_key`,`order_no`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='账单记录表';

