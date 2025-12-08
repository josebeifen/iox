# H5 IM 搭建检查清单

## 📋 需要的目录清单

### ✅ 必须的目录（2-3个）

| 目录 | 用途 | 是否必需 | 说明 |
|------|------|---------|------|
| `im-server-master` | IM 核心服务端 | ✅ **必须** | 消息收发、连接管理、消息队列（内置） |
| `imsdk-web-master` | H5 Web SDK | ✅ **必须** | 网页版 IM SDK |
| `jugglechat-server-master` | 业务服务器 | ⚠️ **可选** | 用户注册/登录，可自己实现 |

### ❌ 不需要的目录

- `imsdk-rn-main` - React Native（不需要）
- `imsdk-flutter-master` - Flutter（不需要）
- `jugglechat-ios-master` - iOS Demo（仅参考）

### 📱 打包 App 可选目录

如果要用原生 SDK 打包（不用纯 H5）：
- `imsdk-android-master` - Android 原生 SDK
- `imsdk-ios-master` - iOS 原生 SDK

## 🚀 快速搭建步骤

### 第一步：部署 IM 服务端

```bash
# 1. 进入目录
cd im-server-master/launcher

# 2. 配置数据库（编辑 conf/config.yml）
mysql:
  user: root
  password: your_password
  address: 127.0.0.1:3306
  name: im_db

# 3. 初始化数据库
mysql -u root -p im_db < ../docs/jim.sql

# 4. 启动服务
go run main.go
```

**验证**：访问 http://localhost:8090（管理后台）

### 第二步：创建应用（租户）

```bash
curl -X POST http://127.0.0.1:8090/admingateway/apps/create \
  -H "Content-Type: application/json" \
  -d '{
    "app_key": "myapp",
    "app_name": "我的应用"
  }'
```

**保存返回的 `app_secret`**，用于服务端 API 鉴权。

### 第三步：配置连接地址

```sql
-- 连接 MySQL
mysql -u root -p im_db

-- 插入连接地址配置
INSERT INTO globalconfs (conf_key, conf_value) 
VALUES ('connect_address', '{"default":["ws://your-server-ip:9003"]}');
```

**注意**：将 `your-server-ip` 替换为你的服务器 IP 或域名。

### 第四步：关闭推送功能（可选）

```sql
-- 方式1：在创建应用时，通过管理后台设置 IsOpenPush = false
-- 方式2：不配置推送证书，推送会自动跳过
-- 方式3：在应用配置表中更新
UPDATE apps SET is_open_push = 0 WHERE app_key = 'myapp';
```

### 第五步：构建 H5 SDK

```bash
cd imsdk-web-master
npm install
npm run release

# 构建后的文件在 dist/ 目录
```

### 第六步：开发 H5 应用

创建 `index.html`：

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>IM H5</title>
    <script src="./dist/juggleim-web-sdk.min.js"></script>
</head>
<body>
    <div id="app">
        <h1>IM 聊天</h1>
        <div id="messages"></div>
        <input type="text" id="input" placeholder="输入消息">
        <button onclick="sendMessage()">发送</button>
    </div>

    <script>
        const im = JuggleIM.default;
        
        // 初始化
        im.init({
            serverUrls: ['ws://your-server-ip:9003'],
            appKey: 'myapp'  // 你的 app_key
        });
        
        // 连接（需要先获取 token）
        im.connect('your_token').then(() => {
            console.log('连接成功');
        });
        
        // 监听消息
        im.addMessageListener('msg1', {
            onMessageReceive: (message) => {
                const div = document.createElement('div');
                div.textContent = message.content.content;
                document.getElementById('messages').appendChild(div);
            }
        });
        
        // 发送消息
        function sendMessage() {
            const text = document.getElementById('input').value;
            im.sendMessage({
                conversationType: 1,
                conversationId: 'target_user_id',
                content: {
                    contentType: 'text',
                    content: text
                }
            });
            document.getElementById('input').value = '';
        }
    </script>
</body>
</html>
```

### 第七步：打包成 App

#### 使用 Capacitor（推荐）

```bash
# 1. 安装
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android @capacitor/ios

# 2. 初始化
npx cap init "MyApp" "com.example.myapp"

# 3. 添加平台
npx cap add android
npx cap add ios

# 4. 构建并同步
npx cap sync

# 5. 打开 IDE 打包
npx cap open android  # Android Studio
npx cap open ios      # Xcode
```

## 🎤 语音视频集成

### H5 端（WebRTC）

```javascript
// 使用原生 WebRTC
const pc = new RTCPeerConnection({
    iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
});

// 获取媒体流
navigator.mediaDevices.getUserMedia({ audio: true, video: true })
    .then(stream => {
        stream.getTracks().forEach(track => {
            pc.addTrack(track, stream);
        });
    });
```

### 或使用 Agora Web SDK

```bash
npm install agora-rtc-sdk-ng
```

```javascript
import AgoraRTC from 'agora-rtc-sdk-ng';

const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });
await client.join(appId, channel, token, uid);
```

## 📝 功能检查清单

### ✅ 已支持的功能

- [x] 单聊
- [x] 群聊
- [x] 消息收发
- [x] 历史消息
- [x] 会话管理
- [x] 文件上传/下载
- [x] 图片消息
- [x] 语音消息
- [x] 视频消息

### ⚠️ 需要自己实现的功能

- [ ] 语音通话（需要集成 WebRTC 或第三方 RTC）
- [ ] 视频通话（需要集成 WebRTC 或第三方 RTC）
- [ ] 用户注册/登录（可用 jugglechat-server 或自己实现）
- [ ] Token 生成（可用 jugglechat-server 或自己实现）

### ❌ 不需要的功能

- [x] 推送功能（已关闭或未配置）

## 🔧 配置说明

### im-server 配置（config.yml）

```yaml
defaultPort: 9003
nodeName: testNode
nodeHost: 127.0.0.1
msgStoreEngine: mysql  # 或 mongo

mysql:
  user: root
  password: your_password
  address: 127.0.0.1:3306
  name: im_db

adminGateway:
  httpPort: 8090
```

### 端口说明

| 端口 | 协议 | 用途 |
|------|------|------|
| 9003 | WebSocket | 客户端连接 |
| 9003 | HTTP | 服务端 API |
| 8090 | HTTP | 管理后台 |

## 🐛 常见问题

### Q1: 消息队列需要单独部署吗？
**A**: 不需要。im-server 内部使用 Actor 模式处理消息，相当于内置消息队列。

### Q2: 推送功能如何完全关闭？
**A**: 三种方式：
1. 创建应用时设置 `is_open_push: false`
2. 不配置推送证书
3. 在数据库中更新：`UPDATE apps SET is_open_push = 0 WHERE app_key = 'myapp'`

### Q3: H5 如何实现语音视频？
**A**: 
- 使用原生 WebRTC API
- 或集成第三方 RTC SDK（Agora Web SDK、Zego Web SDK 等）

### Q4: 必须用 jugglechat-server 吗？
**A**: 不是必须的。可以自己实现：
- 用户注册/登录
- Token 生成（参考 jugglechat-server 代码）

### Q5: 如何生成 Token？
**A**: 参考 `jugglechat-server/services/tokens/token.go` 的实现，或使用 im-server 的 API。

### Q6: 可以完全自主部署吗？
**A**: 可以。所有代码都在本地，不依赖任何外部服务（除了数据库）。

## 📦 最终目录结构

```
你的项目/
├── im-server-master/          # ✅ IM 核心服务
│   └── launcher/
│       ├── main.go
│       └── conf/config.yml
│
├── imsdk-web-master/           # ✅ H5 SDK
│   └── dist/                   # 构建后的 SDK
│
├── h5-app/                     # 你的 H5 应用
│   ├── index.html
│   ├── js/
│   └── css/
│
└── mobile-app/                 # 打包后的 App
    ├── android/
    └── ios/
```

## ✅ 完成检查

- [ ] IM 服务端已部署并运行
- [ ] 已创建应用（app_key 和 app_secret）
- [ ] 已配置连接地址
- [ ] 已关闭推送功能（如不需要）
- [ ] H5 SDK 已构建
- [ ] H5 应用已开发
- [ ] 已集成语音视频（如需要）
- [ ] 已打包成 App（如需要）

## 🎯 总结

**最小化方案**（纯 H5）：
- ✅ `im-server-master` - 服务端
- ✅ `imsdk-web-master` - H5 SDK
- ⚠️ `jugglechat-server-master` - 业务服务器（可选）

**消息队列**：已内置，无需单独部署

**推送功能**：可以完全关闭

**语音视频**：需要自己集成 WebRTC 或第三方 RTC SDK



