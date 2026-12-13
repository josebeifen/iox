-- 交易密码字段说明
-- 交易密码存储在 userexts 表中，item_key = 'trade_password'
-- 密码应该加密存储（使用 SHA256 或其他加密算法）
-- 此文件仅作为说明，实际密码存储由后端 API 处理

-- 注意：交易密码不应该明文存储，应该在应用层进行加密处理
-- 示例：如果需要在数据库中存储加密后的密码，可以使用以下结构
-- INSERT INTO userexts (app_key, user_id, item_key, item_value, item_type)
-- VALUES ('testapp', 'user_id', 'trade_password', 'encrypted_password_hash', 0);

-- 实际实现应该在后端 API 中：
-- 1. 接收前端传来的6位数字密码
-- 2. 使用 SHA256 或其他加密算法加密
-- 3. 存储加密后的密码到 userexts 表
-- 4. 验证时同样加密输入的密码，然后与存储的哈希值比较

