# JuggleIM 快速参考指南

## 关键文件位置

### 服务端 (im-server)

#### 入口文件
- **主入口**: `launcher/main.go`
- **配置文件**: `launcher/conf/config.yml`
- **数据库初始化**: `docs/jim.sql`

#### 核心服务
- **连接管理**: `services/connectmanager/`
  - 启动: `services/connectmanager/starter.go`
  - WebSocket 服务器: `services/connectmanager/server/`
  - 连接 Actor: `services/connectmanager/actors/connectactor.go`

- **消息服务**: `services/message/`
  - 启动: `services/message/starter.go`
  - 私聊消息: `services/message/actors/privmsgactor.go`
  - 消息分发: `services/message/actors/msgdispatchactor.go`
  - 消息存储: `services/message/storages/`

- **会话服务**: `services/conversation/`
  - 启动: `services/conversation/starter.go`
  - 会话管理: `services/conversation/services/`

- **历史消息**: `services/historymsg/`
  - 启动: `services/historymsg/starter.go`
  - 存储实现: `services/historymsg/storages/`

- **用户管理**: `services/usermanager/`
  - 启动: `services/usermanager/starter.go`

- **群组服务**: `services/group/`
  - 启动: `services/group/starter.go`

- **推送服务**: `services/pushmanager/`
  - 启动: `services/pushmanager/starter.go`
  - 推送实现: `services/pushmanager/services/`

- **API 网关**: `services/apigateway/`
  - 启动: `services/apigateway/starter.go`
  - 路由: `services/apigateway/routers/router.go`
  - API 接口: `services/apigateway/apis/`

- **管理后台**: `services/admingateway/`
  - 启动: `services/admingateway/starter.go`
  - 前端: `services/admingateway/admin/`

#### 公共模块
- **配置**: `commons/configures/`
- **数据库**: `commons/dbcommons/`
- **KV 数据库**: `commons/kvdbcommons/`
- **MongoDB**: `commons/mongocommons/`
- **日志**: `commons/logs/`
- **工具**: `commons/tools/`
- **基础类**: `commons/bases/`
- **微服务框架**: `commons/gmicro/`

#### 协议定义
- **Protobuf**: `commons/pbdefines/`

### Web SDK (imsdk-web)

#### 入口文件
- **主入口**: `src/index.js`
- **客户端**: `src/client/client.js`
- **Web 实现**: `src/client/web/`

#### 核心模块
- **连接管理**: `src/client/web/socket.js`
- **消息处理**: `src/client/web/message.js`
- **会话管理**: `src/client/web/conversation.js`
- **聊天室**: `src/client/web/chatroom.js`

#### 协议层
- **Protobuf**: `src/socket/proto.js`
- **编码器**: `src/socket/encoder/`
- **解码器**: `src/socket/decoder/`
- **同步器**: `src/socket/syncer/`

#### 工具模块
- **缓存**: `src/common/cache.js`
- **存储**: `src/common/storage.js`
- **上传**: `src/common/uploader.js`
- **网络**: `src/common/network.js`

#### 构建配置
- **package.json**: 依赖和脚本
- **构建脚本**: `scripts/rollup.config.js`

### Android SDK (imsdk-android)

#### 核心 SDK
- **入口**: `JuggleIM/src/main/java/com/juggle/im/JIM.java`
- **连接管理**: `JuggleIM/src/main/java/com/juggle/im/internal/connect/ConnectionManager.java`
- **消息管理**: `JuggleIM/src/main/java/com/juggle/im/internal/MessageManager.java`
- **会话管理**: `JuggleIM/src/main/java/com/juggle/im/internal/ConversationManager.java`
- **用户管理**: `JuggleIM/src/main/java/com/juggle/im/internal/UserInfoManager.java`

#### 核心实现
- **网络层**: `JuggleIM/src/main/java/com/juggle/im/internal/core/network/`
- **数据库**: `JuggleIM/src/main/java/com/juggle/im/internal/core/db/`
- **上传**: `JuggleIM/src/main/java/com/juggle/im/internal/uploader/`
- **下载**: `JuggleIM/src/main/java/com/juggle/im/internal/downloader/`

#### 数据模型
- **消息**: `JuggleIM/src/main/java/com/juggle/im/model/Message.java`
- **会话**: `JuggleIM/src/main/java/com/juggle/im/model/Conversation.java`
- **用户**: `JuggleIM/src/main/java/com/juggle/im/model/UserInfo.java`

#### UI 组件
- **JetIMKit**: `JetIMKit/src/main/java/` (Kotlin)

#### Demo
- **Demo 应用**: `demo/src/main/java/`

### iOS SDK (imsdk-ios)

#### 核心 SDK
- **入口**: `JuggleIM/JuggleIM/JIM.h`
- **实现**: `JuggleIM/JuggleIM/`

#### 音视频集成
- **Agora**: `JAgoraCall/`
- **Zego**: `JZegoCall/`
- **LiveKit**: `JLiveKitCall/`

#### Demo
- **QuickStart**: `QuickStart/`

### React Native SDK (imsdk-rn)

#### 核心模块
- **入口**: `im-rn-sdk/src/index.ts`
- **原生桥接**: `im-rn-sdk/android/`, `im-rn-sdk/ios/`

#### Demo
- **Demo 应用**: `app/`

### Flutter SDK (imsdk-flutter)

#### 核心模块
- **Dart 代码**: `juggle_im/lib/`
- **Android 实现**: `juggle_im/android/`
- **iOS 实现**: `juggle_im/ios/`

#### Demo
- **示例**: `juggle_im/example/`

## 关键配置

### 服务端配置 (config.yml)

```yaml
defaultPort: 9003          # 默认端口
nodeName: testNode         # 节点名称
nodeHost: 127.0.0.1        # 节点 IP
msgStoreEngine: mysql      # 存储引擎

mysql:
  user: root
  password: 123456
  address: 127.0.0.1:3306
  name: im_db

adminGateway:
  httpPort: 8090           # 管理后台端口
```

### 客户端配置

#### Web SDK
```javascript
import JuggleIM from 'juggleim-web-sdk';

JuggleIM.init({
    serverUrls: ['ws://127.0.0.1:9003'],
    appKey: 'your_app_key'
});

JuggleIM.connect('your_token');
```

#### Android SDK
```java
// BaseApplication.kt
server.add("wss://your-server.com");
val appKey = "your_app_key";
```

#### iOS SDK
```objective-c
[JIM initWithAppKey:@"your_app_key" serverUrls:@[@"wss://your-server.com"]];
```

## API 端点

### 服务端 API (端口 9003)

#### 用户相关
- `POST /api/user/register` - 注册用户
- `POST /api/user/update` - 更新用户信息
- `GET /api/user/info` - 获取用户信息

#### 群组相关
- `POST /api/group/create` - 创建群组
- `POST /api/group/update` - 更新群组
- `POST /api/group/member/add` - 添加成员
- `POST /api/group/member/remove` - 移除成员

#### 消息相关
- `POST /api/message/send` - 发送消息
- `GET /api/message/history` - 获取历史消息

### 管理 API (端口 8090)

#### 应用管理
- `POST /admingateway/apps/create` - 创建应用
- `GET /admingateway/apps/list` - 应用列表

#### 统计
- `GET /admingateway/statistic` - 统计数据

## 数据库表

### 核心表

- `apps` - 应用（租户）表
- `users` - 用户表
- `groups` - 群组表
- `group_members` - 群成员表
- `conversations` - 会话表
- `messages` - 消息表（MySQL 模式）
- `globalconfs` - 全局配置表

### 初始化

```bash
mysql -u root -p im_db < im-server/docs/jim.sql
```

## 启动命令

### 服务端

```bash
cd im-server/launcher
go run main.go
```

### Web SDK 构建

```bash
cd imsdk-web
npm install
npm run release
```

### Android SDK

```bash
cd imsdk-android
./gradlew build
```

### iOS SDK

```bash
cd imsdk-ios
pod install
```

## 调试技巧

### 服务端调试

1. **查看日志**: `launcher/logs/`
2. **性能分析**: `http://localhost:6060/debug/pprof/`
3. **管理后台**: `http://localhost:8090`

### 客户端调试

#### Web SDK
- 打开浏览器控制台
- 查看 WebSocket 消息
- 检查本地存储

#### Android SDK
- 使用 Logcat 查看日志
- 检查本地数据库
- 网络抓包

#### iOS SDK
- 使用 Xcode 控制台
- 检查本地数据库
- 网络抓包

## 常见操作

### 创建应用（租户）

```bash
curl -X POST http://127.0.0.1:8090/admingateway/apps/create \
  -H "Content-Type: application/json" \
  -d '{
    "app_key": "myapp",
    "app_name": "My App"
  }'
```

### 配置连接地址

```sql
INSERT INTO globalconfs (conf_key, conf_value) 
VALUES ('connect_address', '{"default":["127.0.0.1:9003"]}');
```

### 注册用户

```bash
curl -X POST http://127.0.0.1:9003/api/user/register \
  -H "Content-Type: application/json" \
  -H "X-App-Key: your_app_key" \
  -H "X-App-Secret: your_app_secret" \
  -d '{
    "user_id": "user123",
    "nickname": "Test User"
  }'
```

## 开发工作流

### 1. 本地开发环境

1. 启动 MySQL
2. 初始化数据库
3. 配置 `config.yml`
4. 启动 im-server
5. 创建应用
6. 配置连接地址

### 2. 客户端集成

1. 安装 SDK
2. 配置服务器地址和 app_key
3. 初始化 SDK
4. 连接服务器
5. 实现消息收发

### 3. 测试

1. 使用 Demo 应用测试
2. 检查消息收发
3. 验证多端同步
4. 测试离线推送

## 故障排查

### 连接失败

1. 检查服务器地址配置
2. 检查防火墙设置
3. 查看服务器日志
4. 验证 app_key 和 token

### 消息发送失败

1. 检查网络连接
2. 查看服务器日志
3. 验证用户权限
4. 检查消息格式

### 性能问题

1. 检查数据库性能
2. 查看 Actor 并发数
3. 优化查询语句
4. 使用缓存

## 学习路径

### 初学者

1. 阅读 `SYSTEM_OVERVIEW.md`
2. 部署本地环境
3. 运行 Demo 应用
4. 查看代码结构

### 进阶

1. 阅读 `ARCHITECTURE_DETAILS.md`
2. 理解 Actor 模式
3. 研究消息流程
4. 自定义开发

### 高级

1. 集群部署
2. 性能优化
3. 扩展开发
4. 贡献代码



