# 第一个消息发送指南

## 目标
让 H5 页面可以成功发送和接收消息

## 前置要求
- Go 1.20+ 已安装
- MySQL 已安装并运行
- Node.js 16+ 已安装

## 步骤 1: 部署 IM 服务端

### 1.1 初始化数据库

```bash
# 创建数据库
mysql -u root -p
CREATE DATABASE im_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit;

# 导入表结构
cd im-server-master
mysql -u root -p im_db < docs/jim.sql
```

### 1.2 配置服务端

编辑 `im-server-master/launcher/conf/config.yml`:

```yaml
defaultPort: 9003
nodeName: testNode
nodeHost: 127.0.0.1
msgStoreEngine: mysql

log:
  logPath: ./logs
  logName: jim-info

mysql:
  user: root
  password: 你的MySQL密码
  address: 127.0.0.1:3306
  name: im_db

adminGateway:
  httpPort: 8090
```

### 1.3 启动服务端

```bash
cd im-server-master/launcher
go run main.go
```

看到类似输出表示启动成功：
```
Start connectmanager with port: 9003
Start apigateway with port: 9003
Start admingateway with port: 8090
```

## 步骤 2: 创建应用（租户）

### 2.1 通过 API 创建应用

```bash
curl -X POST http://127.0.0.1:8090/admingateway/apps/create \
  -H "Content-Type: application/json" \
  -d '{
    "app_key": "testapp",
    "app_name": "测试应用"
  }'
```

**保存返回的响应**，例如：
```json
{
  "code": 0,
  "msg": "success",
  "data": {
    "app_name": "测试应用",
    "app_key": "testapp",
    "app_secret": "hciKcc6sXRDjYUQp"  // 保存这个！
  }
}
```

### 2.2 配置连接地址

```bash
mysql -u root -p im_db
```

执行 SQL：
```sql
INSERT INTO globalconfs (conf_key, conf_value) 
VALUES ('connect_address', '{"default":["ws://127.0.0.1:9003"]}');
```

如果已存在，更新：
```sql
UPDATE globalconfs 
SET conf_value = '{"default":["ws://127.0.0.1:9003"]}' 
WHERE conf_key = 'connect_address';
```

## 步骤 3: 注册测试用户并获取 Token

### 3.1 生成签名（API 需要签名验证）

im-server 的 API 需要签名验证。创建一个简单的签名生成脚本 `sign.js`:

```javascript
const crypto = require('crypto');

function generateSignature(appSecret, nonce, timestamp) {
    const str = appSecret + nonce + timestamp;
    return crypto.createHash('sha1').update(str).digest('hex');
}

// 使用示例
const appSecret = 'hciKcc6sXRDjYUQp'; // 你的 app_secret
const nonce = Math.random().toString(36).substring(7);
const timestamp = Date.now().toString();
const signature = generateSignature(appSecret, nonce, timestamp);

console.log('nonce:', nonce);
console.log('timestamp:', timestamp);
console.log('signature:', signature);
```

或者使用在线工具或 Postman 来生成签名。

### 3.2 注册用户（会返回 Token）

```bash
# 生成签名参数
NONCE=$(openssl rand -hex 8)
TIMESTAMP=$(date +%s%3N)
APP_SECRET="hciKcc6sXRDjYUQp"  # 替换为你的 app_secret
SIGNATURE=$(echo -n "${APP_SECRET}${NONCE}${TIMESTAMP}" | shasum -a 1 | awk '{print $1}')

# 注册用户1
curl -X POST http://127.0.0.1:9003/apigateway/users/register \
  -H "Content-Type: application/json" \
  -H "appkey: testapp" \
  -H "nonce: ${NONCE}" \
  -H "timestamp: ${TIMESTAMP}" \
  -H "signature: ${SIGNATURE}" \
  -d '{
    "user_id": "user001",
    "nickname": "用户1"
  }'
```

**响应示例**：
```json
{
  "code": 0,
  "msg": "success",
  "data": {
    "user_id": "user001",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."  // 保存这个 token！
  }
}
```

**保存返回的 token**，用于后续连接。

再注册第二个用户：
```bash
# 重新生成签名参数
NONCE=$(openssl rand -hex 8)
TIMESTAMP=$(date +%s%3N)
SIGNATURE=$(echo -n "${APP_SECRET}${NONCE}${TIMESTAMP}" | shasum -a 1 | awk '{print $1}')

curl -X POST http://127.0.0.1:9003/apigateway/users/register \
  -H "Content-Type: application/json" \
  -H "appkey: testapp" \
  -H "nonce: ${NONCE}" \
  -H "timestamp: ${TIMESTAMP}" \
  -H "signature: ${SIGNATURE}" \
  -d '{
    "user_id": "user002",
    "nickname": "用户2"
  }'
```

**注意**：每次请求都需要重新生成 nonce、timestamp 和 signature。

## 步骤 4: 构建 H5 SDK

```bash
cd imsdk-web-master
npm install
npm run release
```

构建完成后，SDK 文件在 `dist/` 目录。

## 步骤 5: 创建测试 H5 页面

创建 `test.html`:

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>IM 测试 - 第一个消息</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }
        #messages {
            border: 1px solid #ddd;
            height: 400px;
            overflow-y: auto;
            padding: 10px;
            margin-bottom: 10px;
            background: #f9f9f9;
        }
        .message {
            margin: 10px 0;
            padding: 8px;
            background: white;
            border-radius: 4px;
        }
        .message.sent {
            background: #e3f2fd;
            text-align: right;
        }
        .message.received {
            background: #f1f8e9;
        }
        #input-area {
            display: flex;
            gap: 10px;
        }
        #messageInput {
            flex: 1;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
        }
        button {
            padding: 10px 20px;
            background: #2196F3;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        button:hover {
            background: #1976D2;
        }
        button:disabled {
            background: #ccc;
            cursor: not-allowed;
        }
        .status {
            padding: 10px;
            margin-bottom: 10px;
            border-radius: 4px;
        }
        .status.connected {
            background: #4caf50;
            color: white;
        }
        .status.disconnected {
            background: #f44336;
            color: white;
        }
        .status.connecting {
            background: #ff9800;
            color: white;
        }
    </style>
</head>
<body>
    <h1>IM 测试 - 第一个消息</h1>
    
    <div id="status" class="status disconnected">未连接</div>
    
    <div>
        <label>当前用户ID: </label>
        <input type="text" id="userId" value="user001" placeholder="输入用户ID">
        <button onclick="connect()">连接</button>
        <button onclick="disconnect()">断开</button>
    </div>
    
    <div>
        <label>目标用户ID: </label>
        <input type="text" id="targetUserId" value="user002" placeholder="输入目标用户ID">
    </div>
    
    <div id="messages"></div>
    
    <div id="input-area">
        <input type="text" id="messageInput" placeholder="输入消息..." onkeypress="handleKeyPress(event)">
        <button onclick="sendMessage()" id="sendBtn" disabled>发送</button>
    </div>

    <!-- 引入 SDK -->
    <script src="./imsdk-web-master/dist/juggleim-web-sdk.min.js"></script>
    
    <script>
        let im = null;
        let currentUserId = 'user001';
        let targetUserId = 'user002';
        let isConnected = false;
        
        // 初始化 SDK
        function initSDK() {
            if (typeof JuggleIM === 'undefined') {
                alert('SDK 未加载，请检查路径');
                return;
            }
            
            im = JuggleIM.default;
            
            // 初始化配置
            im.init({
                serverUrls: ['ws://127.0.0.1:9003'],
                appKey: 'testapp'
            });
            
            // 监听连接状态
            im.addConnectionStatusListener('status1', (status, code, extra) => {
                console.log('连接状态:', status, code);
                updateStatus(status);
                
                if (status === 'connected') {
                    isConnected = true;
                    document.getElementById('sendBtn').disabled = false;
                } else {
                    isConnected = false;
                    document.getElementById('sendBtn').disabled = true;
                }
            });
            
            // 监听消息
            im.addMessageListener('msg1', {
                onMessageReceive: (message) => {
                    console.log('收到消息:', message);
                    addMessage(message, 'received');
                }
            });
        }
        
        // 连接服务器
        function connect() {
            currentUserId = document.getElementById('userId').value;
            if (!currentUserId) {
                alert('请输入用户ID');
                return;
            }
            
            if (!im) {
                initSDK();
            }
            
            // 注意：这里需要真实的 token
            // 临时方案：如果服务端允许，可以直接用 user_id
            // 生产环境需要从业务服务器获取 token
            const token = currentUserId; // 临时方案，实际应该从服务器获取
            
            im.connect(token).then(() => {
                console.log('连接成功');
            }).catch((error) => {
                console.error('连接失败:', error);
                alert('连接失败: ' + error.message);
            });
        }
        
        // 断开连接
        function disconnect() {
            if (im) {
                im.disconnect();
                isConnected = false;
                document.getElementById('sendBtn').disabled = true;
            }
        }
        
        // 发送消息
        function sendMessage() {
            if (!isConnected) {
                alert('请先连接服务器');
                return;
            }
            
            targetUserId = document.getElementById('targetUserId').value;
            if (!targetUserId) {
                alert('请输入目标用户ID');
                return;
            }
            
            const input = document.getElementById('messageInput');
            const text = input.value.trim();
            
            if (!text) {
                return;
            }
            
            // 发送消息
            im.sendMessage({
                conversationType: 1, // 1-单聊
                conversationId: targetUserId,
                content: {
                    contentType: 'text',
                    content: text
                }
            }).then((message) => {
                console.log('消息发送成功:', message);
                addMessage(message, 'sent');
                input.value = '';
            }).catch((error) => {
                console.error('发送失败:', error);
                alert('发送失败: ' + error.message);
            });
        }
        
        // 添加消息到界面
        function addMessage(message, type) {
            const messagesDiv = document.getElementById('messages');
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message ' + type;
            
            const time = new Date(message.timestamp).toLocaleTimeString();
            messageDiv.innerHTML = `
                <div><strong>${message.senderUserId}</strong> <small>${time}</small></div>
                <div>${message.content.content}</div>
            `;
            
            messagesDiv.appendChild(messageDiv);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }
        
        // 更新连接状态
        function updateStatus(status) {
            const statusDiv = document.getElementById('status');
            statusDiv.className = 'status ' + status;
            
            const statusText = {
                'connected': '已连接',
                'connecting': '连接中...',
                'disconnected': '未连接',
                'failure': '连接失败'
            };
            
            statusDiv.textContent = statusText[status] || status;
        }
        
        // 回车发送
        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        }
        
        // 页面加载时初始化
        window.onload = function() {
            initSDK();
        };
    </script>
</body>
</html>
```

## 步骤 6: 测试

### 6.1 打开两个浏览器窗口

1. 窗口1：`http://localhost/test.html`，用户ID设为 `user001`
2. 窗口2：`http://localhost/test.html`，用户ID设为 `user002`

### 6.2 连接测试

1. 在两个窗口都点击"连接"按钮
2. 看到状态变为"已连接"

### 6.3 发送消息测试

1. 在窗口1输入目标用户ID：`user002`，输入消息，点击发送
2. 窗口2应该能收到消息

## 常见问题

### Q1: 连接失败
- 检查服务端是否启动
- 检查 WebSocket 地址是否正确
- 检查浏览器控制台错误信息

### Q2: Token 问题
- 需要实现 Token 生成服务
- 或使用 jugglechat-server 生成 Token
- 临时方案：如果服务端配置允许，可以直接用 user_id

### Q3: 消息发送失败
- 检查目标用户是否已注册
- 检查是否已连接
- 查看浏览器控制台和服务端日志

### Q4: SDK 未加载
- 检查 SDK 路径是否正确
- 确认已执行 `npm run release`
- 检查浏览器控制台是否有错误

## 下一步

1. ✅ 消息可以发送和接收
2. 实现 Token 生成服务
3. 完善 UI 界面
4. 添加群聊功能
5. 添加文件、图片消息

