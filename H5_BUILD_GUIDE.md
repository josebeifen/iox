# H5 IM 构建指南

## 你的需求分析

✅ **需要功能**：
- H5 网页版 IM
- iOS/Android 打包成 App
- 聊天、群聊
- 语音通话、视频通话
- 完全自主部署（不经过开发者中心）

❌ **不需要**：
- 推送功能（或可对接第三方）

## 需要的代码目录

### 🎯 核心必需目录（3个）

#### 1. **im-server-master** ⭐⭐⭐
**用途**：IM 核心服务端
- 消息收发、存储
- WebSocket 连接管理
- 群组管理
- 会话管理
- **消息队列**：内部已实现（Actor 模式），无需单独部署

**位置**：`im-server-master/`

#### 2. **imsdk-web-master** ⭐⭐⭐
**用途**：H5 网页版 SDK
- WebSocket 连接
- 消息收发
- 会话管理
- 可直接在浏览器使用

**位置**：`imsdk-web-master/`

#### 3. **jugglechat-server-master** ⭐⭐
**用途**：业务服务器（用户注册、登录、Token 生成）
- 用户注册/登录
- 生成 IM Token
- 业务逻辑处理
- **可选**：如果自己实现用户系统，可以不用

**位置**：`jugglechat-server-master/`

### 📱 打包 App 方案选择

#### 方案 A：纯 H5 + WebView 打包（推荐，最简单）

**优点**：
- 只需维护一套 H5 代码
- 开发速度快
- 跨平台统一

**需要的目录**：
- ✅ `imsdk-web-master` - H5 SDK
- ✅ `im-server-master` - 服务端
- ✅ `jugglechat-server-master` - 业务服务器（可选）

**打包工具**：
- **Android**: Cordova / Capacitor / 原生 WebView
- **iOS**: Cordova / Capacitor / WKWebView

#### 方案 B：H5 + 原生 SDK（性能更好）

**优点**：
- 性能更好
- 可以调用原生功能（相机、麦克风等）

**需要的目录**：
- ✅ `imsdk-web-master` - H5 网页版
- ✅ `imsdk-android-master` - Android 原生 SDK（可选）
- ✅ `imsdk-ios-master` - iOS 原生 SDK（可选）
- ✅ `im-server-master` - 服务端
- ✅ `jugglechat-server-master` - 业务服务器（可选）

### 🎤 语音/视频通话

**重要**：JuggleIM 的语音视频需要对接第三方 RTC 服务：

#### 支持的 RTC 服务：
1. **Agora** - 声网
2. **Zego** - 即构
3. **LiveKit** - 开源 RTC

#### 需要的目录：
- `imsdk-android-master/JAgoraCall/` - Agora Android
- `imsdk-android-master/JZegoCall/` - Zego Android
- `imsdk-ios-master/JAgoraCall/` - Agora iOS
- `imsdk-ios-master/JZegoCall/` - Zego iOS

#### H5 语音视频：
- **Web SDK** 本身不包含音视频功能
- 需要自己集成 WebRTC 或第三方 RTC SDK（如 Agora Web SDK）

### 📦 不需要的目录

以下目录可以忽略：
- ❌ `imsdk-rn-main` - React Native（你不需要）
- ❌ `imsdk-flutter-master` - Flutter（你不需要）
- ❌ `jugglechat-ios-master` - iOS Demo（参考用，非必需）

## 部署架构

```
┌─────────────────────────────────────────┐
│           客户端层                        │
├─────────────────────────────────────────┤
│  H5 网页 (imsdk-web)                     │
│    ↓                                     │
│  WebView 打包                            │
│    ├─ Android App                        │
│    └─ iOS App                            │
└─────────────────────────────────────────┘
              ↓ WebSocket
┌─────────────────────────────────────────┐
│           服务端层                        │
├─────────────────────────────────────────┤
│  IM 核心服务 (im-server)                  │
│  - WebSocket 连接 (端口 9003)             │
│  - HTTP API (端口 9003)                  │
│  - 消息队列（内部 Actor 模式）            │
│  - 管理后台 (端口 8090)                   │
└─────────────────────────────────────────┘
              ↓ HTTP API
┌─────────────────────────────────────────┐
│        业务服务器（可选）                  │
├─────────────────────────────────────────┤
│  jugglechat-server                      │
│  - 用户注册/登录                         │
│  - Token 生成                           │
│  - 业务逻辑                             │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│           数据存储                        │
├─────────────────────────────────────────┤
│  MySQL - 用户、群组、消息（可选）          │
│  MongoDB - 消息存储（可选）               │
│  KV 数据库 - 缓存                        │
└─────────────────────────────────────────┘
```

## 快速开始

### 第一步：部署 IM 服务端

```bash
# 1. 进入服务端目录
cd im-server-master/launcher

# 2. 配置数据库
# 编辑 conf/config.yml
# 设置 MySQL 连接信息

# 3. 初始化数据库
mysql -u root -p im_db < ../docs/jim.sql

# 4. 启动服务
go run main.go
```

### 第二步：创建应用（租户）

```bash
# 通过管理 API 创建应用
curl -X POST http://127.0.0.1:8090/admingateway/apps/create \
  -H "Content-Type: application/json" \
  -d '{
    "app_key": "myapp",
    "app_name": "My App"
  }'

# 返回的 app_secret 要保存好，用于服务端 API 鉴权
```

### 第三步：配置连接地址

```sql
-- 在数据库中配置客户端连接地址
INSERT INTO globalconfs (conf_key, conf_value) 
VALUES ('connect_address', '{"default":["ws://your-server.com:9003"]}');
```

### 第四步：集成 H5 SDK

```bash
# 1. 进入 Web SDK 目录
cd imsdk-web-master

# 2. 安装依赖
npm install

# 3. 构建 SDK
npm run release

# 4. 在 dist 目录找到构建好的 SDK 文件
```

### 第五步：在 H5 中使用

```html
<!DOCTYPE html>
<html>
<head>
    <title>IM H5</title>
    <script src="./dist/juggleim-web-sdk.min.js"></script>
</head>
<body>
    <script>
        // 初始化 SDK
        const im = JuggleIM.default;
        
        im.init({
            serverUrls: ['ws://your-server.com:9003'],
            appKey: 'myapp'
        });
        
        // 连接服务器
        im.connect('your_token').then(() => {
            console.log('连接成功');
        });
        
        // 监听消息
        im.addMessageListener('listener1', {
            onMessageReceive: (message) => {
                console.log('收到消息:', message);
            }
        });
        
        // 发送消息
        im.sendMessage({
            conversationType: 1, // 1-单聊, 2-群聊
            conversationId: 'user123',
            content: {
                contentType: 'text',
                content: 'Hello!'
            }
        });
    </script>
</body>
</html>
```

### 第六步：打包成 App

#### 使用 Capacitor（推荐）

```bash
# 1. 安装 Capacitor
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android @capacitor/ios

# 2. 初始化
npx cap init

# 3. 添加平台
npx cap add android
npx cap add ios

# 4. 构建并同步
npm run build
npx cap sync

# 5. 打开 IDE
npx cap open android  # Android Studio
npx cap open ios      # Xcode
```

#### 使用 Cordova

```bash
# 1. 安装 Cordova
npm install -g cordova

# 2. 创建项目
cordova create myapp com.example.myapp MyApp

# 3. 添加平台
cd myapp
cordova platform add android
cordova platform add ios

# 4. 复制 H5 文件到 www 目录
cp -r your-h5-files/* www/

# 5. 构建
cordova build android
cordova build ios
```

## 关于推送功能

### 当前情况

- ✅ **im-server 已包含推送服务**（`services/pushmanager/`）
- ✅ **可以关闭推送**：在应用配置中设置 `IsOpenPush: false`
- ✅ **消息队列已内置**：使用 Actor 模式，无需单独部署

### 如果不需要推送

**方法 1：关闭推送服务（推荐）**

在创建应用后，通过管理后台或 API 设置：
```json
{
  "is_open_push": false
}
```

**方法 2：不配置推送证书**

不配置 iOS/Android 推送证书，推送服务会自动跳过。

### 如果需要第三方推送

可以对接：
- 极光推送
- 个推
- 友盟推送
- Firebase Cloud Messaging

在业务服务器中实现推送逻辑。

## 语音视频集成

### H5 端集成 WebRTC

```javascript
// 使用原生 WebRTC
const pc = new RTCPeerConnection();

// 或者使用 Agora Web SDK
import AgoraRTC from 'agora-rtc-sdk-js';

const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });
```

### 原生 App 集成

如果使用原生 SDK 打包：

**Android**:
```java
// 使用 JAgoraCall
import com.juggle.im.call.ICallManager;
ICallManager callManager = JIM.getCallManager();
```

**iOS**:
```swift
// 使用 JAgoraCall
import JAgoraCall
let callManager = JIM.callManager()
```

## 完整目录结构建议

```
你的项目/
├── im-server/              # IM 核心服务
│   └── launcher/
│       └── conf/config.yml
├── business-server/        # 业务服务器（可选）
│   └── conf/config.yml
├── h5-app/                 # H5 应用
│   ├── index.html
│   ├── js/
│   │   └── juggleim-web-sdk.min.js
│   └── css/
└── mobile-app/             # 打包后的 App
    ├── android/
    └── ios/
```

## 总结

### 最小化方案（纯 H5）

**需要的目录**：
1. ✅ `im-server-master` - IM 服务端
2. ✅ `imsdk-web-master` - H5 SDK
3. ⚠️ `jugglechat-server-master` - 业务服务器（可选，可自己实现）

**不需要的目录**：
- ❌ 其他所有目录

### 完整方案（H5 + 原生）

**需要的目录**：
1. ✅ `im-server-master` - IM 服务端
2. ✅ `imsdk-web-master` - H5 SDK
3. ✅ `imsdk-android-master` - Android SDK（可选）
4. ✅ `imsdk-ios-master` - iOS SDK（可选）
5. ⚠️ `jugglechat-server-master` - 业务服务器（可选）

## 下一步

1. ✅ 部署 `im-server`
2. ✅ 集成 `imsdk-web`
3. ✅ 开发 H5 界面
4. ✅ 集成语音视频（WebRTC 或第三方）
5. ✅ 打包成 App（Capacitor/Cordova）
6. ✅ 测试和发布

## 常见问题

**Q: 消息队列需要单独部署吗？**
A: 不需要，im-server 内部使用 Actor 模式处理消息，相当于内置消息队列。

**Q: 推送功能可以完全关闭吗？**
A: 可以，设置 `IsOpenPush: false` 即可。

**Q: H5 可以语音视频吗？**
A: 可以，使用 WebRTC 或集成第三方 RTC SDK（如 Agora Web SDK）。

**Q: 必须用 jugglechat-server 吗？**
A: 不是必须的，可以自己实现用户注册、登录、Token 生成。

**Q: 如何生成 Token？**
A: 参考 `jugglechat-server` 的实现，或使用 im-server 的 API。



