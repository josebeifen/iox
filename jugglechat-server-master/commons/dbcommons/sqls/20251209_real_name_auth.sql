-- 实名认证表
CREATE TABLE IF NOT EXISTS `real_name_auth` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(32) NOT NULL COMMENT '用户ID',
  `real_name` varchar(50) NOT NULL COMMENT '真实姓名',
  `id_card` varchar(18) NOT NULL COMMENT '身份证号（加密存储）',
  `id_card_front` varchar(500) DEFAULT NULL COMMENT '身份证正面照片URL',
  `id_card_back` varchar(500) DEFAULT NULL COMMENT '身份证反面照片URL',
  `status` varchar(20) DEFAULT 'pending' COMMENT '状态: pending(待审核), approved(已通过), rejected(已拒绝)',
  `reject_reason` varchar(255) DEFAULT NULL COMMENT '拒绝原因',
  `reviewer_id` varchar(32) DEFAULT NULL COMMENT '审核人ID',
  `review_time` datetime(3) DEFAULT NULL COMMENT '审核时间',
  `created_time` datetime(3) DEFAULT CURRENT_TIMESTAMP(3) COMMENT '创建时间',
  `app_key` varchar(20) DEFAULT NULL COMMENT '应用key',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user` (`app_key`,`user_id`),
  KEY `idx_status` (`app_key`,`status`,`created_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='实名认证表';

