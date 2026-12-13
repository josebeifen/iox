-- 1. 确保 15999812030 用户存在，如果不存在则创建
INSERT INTO users (user_id, nickname, phone, login_pass, app_key, user_portrait, created_time, updated_time)
SELECT '15999812030', '用户15999812030', '15999812030', SHA1('123456'), 'default', '/nv-0.png', NOW(), NOW()
WHERE NOT EXISTS (
    SELECT 1 FROM users WHERE user_id = '15999812030' AND app_key = 'default'
);

-- 2. 确保 15999812037 的上级推荐人是 15999812030
INSERT INTO invite_relations (user_id, inviter_id, invite_code, level, app_key, created_time)
VALUES ('15999812037', '15999812030', '812030', 1, 'default', NOW())
ON DUPLICATE KEY UPDATE inviter_id = '15999812030', invite_code = '812030', level = 1;

-- 3. 更新所有用户的默认头像为 /nv-0.png（如果当前为NULL）
UPDATE users 
SET user_portrait = '/nv-0.png', updated_time = NOW()
WHERE (user_portrait IS NULL OR user_portrait = '') AND app_key = 'default';

-- 4. 给数据库中的用户随机分配3个中文名字
-- 准备中文名字列表
SET @name1 = '张伟';
SET @name2 = '李娜';
SET @name3 = '王芳';

-- 更新用户昵称，随机分配3个名字
UPDATE users 
SET nickname = CASE 
    WHEN MOD(CAST(SUBSTRING(user_id, -2) AS UNSIGNED), 3) = 0 THEN @name1
    WHEN MOD(CAST(SUBSTRING(user_id, -2) AS UNSIGNED), 3) = 1 THEN @name2
    ELSE @name3
END,
updated_time = NOW()
WHERE app_key = 'default' AND nickname LIKE '用户%';

-- 显示更新结果
SELECT user_id, nickname, user_portrait FROM users WHERE user_id IN ('15999812030', '15999812037') LIMIT 10;
SELECT COUNT(*) as total_updated FROM users WHERE user_portrait = '/nv-0.png' AND app_key = 'default';

