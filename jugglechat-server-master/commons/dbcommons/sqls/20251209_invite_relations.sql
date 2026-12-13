-- 邀请关系表
CREATE TABLE IF NOT EXISTS `invite_relations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(32) NOT NULL COMMENT '被邀请用户ID',
  `inviter_id` varchar(32) NOT NULL COMMENT '邀请人ID',
  `invite_code` varchar(20) DEFAULT NULL COMMENT '邀请码',
  `level` int NOT NULL DEFAULT '1' COMMENT '层级: 1(一级), 2(二级), 3(三级)',
  `created_time` datetime(3) DEFAULT CURRENT_TIMESTAMP(3) COMMENT '创建时间',
  `app_key` varchar(20) DEFAULT NULL COMMENT '应用key',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user` (`app_key`,`user_id`),
  KEY `idx_inviter` (`app_key`,`inviter_id`,`level`),
  KEY `idx_invite_code` (`app_key`,`invite_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='邀请关系表';

