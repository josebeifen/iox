-- 提现记录表
CREATE TABLE IF NOT EXISTS `withdraw_records` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(32) NOT NULL COMMENT '用户ID',
  `wallet_type` varchar(20) NOT NULL COMMENT '钱包类型: subsidy(补贴钱包), salary(薪资钱包)',
  `amount` decimal(18,2) NOT NULL COMMENT '提现金额',
  `fee` decimal(18,2) DEFAULT '0' COMMENT '手续费',
  `real_amount` decimal(18,2) NOT NULL COMMENT '实际到账金额',
  `bank_card_id` int DEFAULT NULL COMMENT '银行卡ID',
  `bank_name` varchar(50) DEFAULT NULL COMMENT '银行名称',
  `card_tail` varchar(4) DEFAULT NULL COMMENT '卡号后4位',
  `order_no` varchar(32) NOT NULL COMMENT '订单号',
  `status` varchar(20) DEFAULT 'pending' COMMENT '状态: pending(审核中), processing(银行处理中), success(提现成功), failed(提现失败)',
  `fail_reason` varchar(255) DEFAULT NULL COMMENT '失败原因',
  `balance_before` decimal(18,2) DEFAULT '0' COMMENT '提现前余额',
  `balance_after` decimal(18,2) DEFAULT '0' COMMENT '提现后余额',
  `created_time` datetime(3) DEFAULT CURRENT_TIMESTAMP(3) COMMENT '创建时间',
  `processed_time` datetime(3) DEFAULT NULL COMMENT '处理时间',
  `app_key` varchar(20) DEFAULT NULL COMMENT '应用key',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_order_no` (`app_key`,`order_no`),
  KEY `idx_user_time` (`app_key`,`user_id`,`created_time`),
  KEY `idx_status` (`app_key`,`status`,`created_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='提现记录表';

