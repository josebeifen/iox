-- 设置 15999812037 用户的实名认证名字为"李明阳"

-- 插入或更新 15999812037 的实名认证信息
INSERT INTO real_name_auth (
  user_id, 
  real_name, 
  id_card, 
  status, 
  reviewer_id,
  review_time, 
  created_time,
  app_key
) VALUES (
  '15999812037',
  '李明阳',
  '110101199001011234',  -- 示例身份证号
  'approved',
  'admin',
  NOW(),
  NOW(),
  'default'
)
ON DUPLICATE KEY UPDATE
  real_name = '李明阳',
  status = 'approved',
  review_time = NOW();

-- 显示更新结果
SELECT user_id, real_name, status, review_time FROM real_name_auth WHERE user_id = '15999812037';
