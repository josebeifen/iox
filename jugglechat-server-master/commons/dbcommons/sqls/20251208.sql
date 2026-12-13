-- 为所有用户初始化钱包余额（使用 userexts 表存储）
-- 如果用户已有钱包数据，则跳过；否则插入默认值 0

-- 补贴钱包 (subsidy_wallet)
INSERT INTO userexts (app_key, user_id, item_key, item_value, item_type)
SELECT 'testapp', user_id, 'subsidy_wallet', '0', 0
FROM users
WHERE app_key = 'testapp'
  AND NOT EXISTS (
    SELECT 1 FROM userexts 
    WHERE app_key = 'testapp' 
      AND userexts.user_id = users.user_id 
      AND item_key = 'subsidy_wallet'
  );

-- 金豆钱包 (bean_wallet)
INSERT INTO userexts (app_key, user_id, item_key, item_value, item_type)
SELECT 'testapp', user_id, 'bean_wallet', '0', 0
FROM users
WHERE app_key = 'testapp'
  AND NOT EXISTS (
    SELECT 1 FROM userexts 
    WHERE app_key = 'testapp' 
      AND userexts.user_id = users.user_id 
      AND item_key = 'bean_wallet'
  );

-- 薪资钱包 (salary_wallet)
INSERT INTO userexts (app_key, user_id, item_key, item_value, item_type)
SELECT 'testapp', user_id, 'salary_wallet', '0', 0
FROM users
WHERE app_key = 'testapp'
  AND NOT EXISTS (
    SELECT 1 FROM userexts 
    WHERE app_key = 'testapp' 
      AND userexts.user_id = users.user_id 
      AND item_key = 'salary_wallet'
  );

