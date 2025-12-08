# 🚀 快速开始 - 让第一个消息跑起来

## 目标
让 H5 页面可以成功发送和接收消息

## 前置要求
- ✅ Go 1.20+ 已安装
- ✅ MySQL 已安装并运行
- ✅ Node.js 16+ 已安装

## 快速开始（5步）

### 第1步：初始化数据库

```bash
# 创建数据库
mysql -u root -p
CREATE DATABASE im_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit;

# 导入表结构
cd im-server-master
mysql -u root -p im_db < docs/jim.sql
```

### 第2步：配置并启动服务端

```bash
# 编辑配置文件
cd im-server-master/launcher
# 编辑 conf/config.yml，设置 MySQL 密码

# 启动服务
go run main.go
```

看到以下输出表示启动成功：
```
Start connectmanager with port: 9003
Start apigateway with port: 9003
Start admingateway with port: 8090
```

### 第3步：创建应用并注册用户

**方式A：使用快速脚本（推荐）**

```bash
cd /Users/aiax/Downloads/JuggleIM
./quick-start.sh
```

脚本会自动：
- 创建应用
- 注册两个测试用户
- 获取 Token

**方式B：手动操作**

```bash
# 1. 创建应用
curl -X POST http://127.0.0.1:8090/admingateway/apps/create \
  -H "Content-Type: application/json" \
  -d '{"app_key":"testapp","app_name":"测试应用"}'

# 保存返回的 app_secret

# 2. 生成签名（使用 sign.js）
node sign.js <你的app_secret>

# 3. 使用生成的签名注册用户
curl -X POST http://127.0.0.1:9003/apigateway/users/register \
  -H "Content-Type: application/json" \
  -H "appkey: testapp" \
  -H "nonce: <生成的nonce>" \
  -H "timestamp: <生成的timestamp>" \
  -H "signature: <生成的signature>" \
  -d '{"user_id":"user001","nickname":"用户1"}'

# 保存返回的 token
```

### 第4步：配置连接地址

```bash
mysql -u root -p im_db

# 执行 SQL
INSERT INTO globalconfs (conf_key, conf_value) 
VALUES ('connect_address', '{"default":["ws://127.0.0.1:9003"]}')
ON DUPLICATE KEY UPDATE conf_value = '{"default":["ws://127.0.0.1:9003"]}';
```

### 第5步：构建 H5 SDK 并测试

```bash
# 构建 SDK
cd imsdk-web-master
npm install
npm run release

# 打开测试页面
# 在浏览器中打开 test.html
# 或使用本地服务器：
python3 -m http.server 8000
# 然后访问 http://localhost:8000/test.html
```

## 测试步骤

1. **打开两个浏览器窗口**（或两个标签页）

2. **窗口1配置**：
   - 用户ID: `user001`
   - Token: `<从注册API获取的token>`
   - 点击"连接"

3. **窗口2配置**：
   - 用户ID: `user002`
   - Token: `<从注册API获取的token>`
   - 点击"连接"

4. **发送消息**：
   - 在窗口1，目标用户ID设为 `user002`
   - 输入消息，点击发送
   - 窗口2应该能收到消息

## 文件说明

- `FIRST_MESSAGE_GUIDE.md` - 详细步骤指南
- `test.html` - 测试页面
- `sign.js` - 签名生成工具
- `quick-start.sh` - 快速启动脚本

## 常见问题

### Q: 连接失败
- 检查服务端是否启动（访问 http://127.0.0.1:8090）
- 检查 WebSocket 地址是否正确
- 检查浏览器控制台错误

### Q: Token 错误
- 确保 Token 是从注册 API 获取的
- Token 不能为空
- 检查用户是否已注册

### Q: SDK 未加载
- 确认已执行 `npm run release`
- 检查 `dist/` 目录是否有文件
- 检查 HTML 中的 SDK 路径

### Q: 消息发送失败
- 检查目标用户是否已注册
- 检查是否已连接
- 查看浏览器控制台和服务端日志

## 下一步

✅ 消息可以发送和接收后，可以：
1. 完善 UI 界面
2. 添加群聊功能
3. 添加文件、图片消息
4. 集成语音视频

## 需要帮助？

查看详细文档：
- `FIRST_MESSAGE_GUIDE.md` - 完整指南
- `H5_BUILD_GUIDE.md` - H5 构建指南
- `SYSTEM_OVERVIEW.md` - 系统架构概览



