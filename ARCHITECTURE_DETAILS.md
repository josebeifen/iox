# JuggleIM 架构细节与代码模式

## 服务端架构详解

### 1. 服务启动模式

所有服务都实现统一的接口模式：

```go
type ServiceManager interface {
    RegisterActors(register gmicro.IActorRegister)
    Startup(args map[string]interface{})
    Shutdown(force bool)
}
```

**示例：ConnectManager**

```go
type ConnectManager struct {
    wsServer *server.ImWebsocketServer
}

func (ser *ConnectManager) RegisterActors(register gmicro.IActorRegister) {
    // 注册 Actor
    register.RegisterMultiMethodActor([]string{"connect", "msg", "ntf"}, 
        func() actorsystem.IUntypedActor {
            return &actors.ConnectActor{}
        })
}

func (ser *ConnectManager) Startup(args map[string]interface{}) {
    // 启动 WebSocket 服务器
    wsPort := configures.Config.ConnectManager.WsPort
    ser.wsServer = &server.ImWebsocketServer{
        MessageListener: &server.ImListenerImpl{},
    }
    ser.wsServer.AsyncStart(wsPort)
}
```

### 2. Actor 模式

#### Actor 类型

1. **StandaloneActor**: 独立 Actor，可配置并发数
```go
register.RegisterStandaloneActor("p_msg", 
    func() actorsystem.IUntypedActor {
        return bases.BaseProcessActor(&actors.PrivateMsgActor{}, serviceName)
    }, 3072) // 并发数
```

2. **MultiMethodActor**: 多方法 Actor，处理多种消息类型
```go
register.RegisterMultiMethodActor([]string{"connect", "msg", "ntf"}, 
    func() actorsystem.IUntypedActor {
        return &actors.ConnectActor{}
    })
```

3. **普通 Actor**: 标准 Actor
```go
register.RegisterActor("qry_online_status", 
    func() actorsystem.IUntypedActor {
        return bases.BaseProcessActor(&actors.UserOnlineStatusActor{}, serviceName)
    })
```

#### Actor 实现示例

```go
type PrivateMsgActor struct {
    bases.BaseActor
}

func (actor *PrivateMsgActor) Process(ctx context.Context, msg interface{}) error {
    // 处理私聊消息
    // 1. 解析消息
    // 2. 验证权限
    // 3. 存储消息
    // 4. 分发消息
    return nil
}
```

### 3. 消息处理流程

#### 消息发送流程

```
客户端 WebSocket
    ↓
ConnectManager (接收)
    ↓
路由到 MessageManager
    ↓
PrivateMsgActor (处理)
    ↓
消息存储 (MySQL/MongoDB)
    ↓
消息分发
    ├─→ 在线用户: ConnectManager 推送
    └─→ 离线用户: PushManager 推送
```

#### 关键代码位置

- **连接处理**: `services/connectmanager/server/`
- **消息处理**: `services/message/actors/`
- **消息存储**: `services/message/storages/`
- **消息分发**: `services/message/actors/msg_dispatch.go`

### 4. 数据存储层

#### MySQL 存储

```go
// 消息存储接口
type IMessageStorage interface {
    SaveMessage(msg *Message) error
    GetMessageList(conversation Conversation, options QueryOptions) ([]Message, error)
}

// MySQL 实现
type MysqlMessageStorage struct {
    db *gorm.DB
}
```

#### MongoDB 存储（可选）

```go
// MongoDB 实现
type MongoMessageStorage struct {
    collection *mongo.Collection
}
```

### 5. 服务间通信

#### RPC 调用

服务间通过 gRPC 或内部 RPC 通信：

```go
// 调用其他服务
result := gmicro.CallService("usermanager", "get_user_info", userId)
```

#### 事件订阅

```go
// 订阅事件
subscriptions.Subscribe("user_online", handler)
```

## 客户端 SDK 架构

### 1. Web SDK 架构

#### 连接管理

```javascript
// socket.js
class WebSocketManager {
    connect(url) {
        this.ws = new WebSocket(url);
        this.ws.onmessage = this.handleMessage.bind(this);
    }
    
    handleMessage(event) {
        // 解码 Protobuf 消息
        const msg = this.decoder.decode(event.data);
        // 分发消息
        this.emit('message', msg);
    }
}
```

#### 消息同步

```javascript
// syncer/message-syncer.js
class MessageSyncer {
    syncMessages(conversation, timestamp) {
        // 1. 从本地数据库获取消息
        // 2. 从服务器拉取新消息
        // 3. 合并消息
        // 4. 更新本地数据库
    }
}
```

#### 缓存管理

```javascript
// common/cache.js
class CacheManager {
    // 消息缓存
    messageCache = new Map();
    
    // 会话缓存
    conversationCache = new Map();
    
    // 用户信息缓存
    userCache = new Map();
}
```

### 2. Android SDK 架构

#### 核心接口

```java
// JIM.java - SDK 入口
public class JIM {
    public static IConnectionManager getConnectionManager();
    public static IMessageManager getMessageManager();
    public static IConversationManager getConversationManager();
    public static IUserInfoManager getUserInfoManager();
}
```

#### 连接管理

```java
// ConnectionManager.java
public class ConnectionManager implements IConnectionManager {
    private WebSocketClient wsClient;
    
    public void connect(String token) {
        // 1. 获取服务器地址（从 Navigator）
        // 2. 建立 WebSocket 连接
        // 3. 发送认证消息
        // 4. 启动心跳
    }
}
```

#### 消息处理

```java
// MessageManager.java
public class MessageManager implements IMessageManager {
    public void sendMessage(Message message, MessageOptions options) {
        // 1. 生成客户端消息 ID
        // 2. 保存到本地数据库（发送中状态）
        // 3. 通过 WebSocket 发送
        // 4. 等待 ACK，更新状态
    }
}
```

#### 本地数据库

使用 SQLite 存储：
- 消息表
- 会话表
- 用户信息表
- 群组信息表

### 3. iOS SDK 架构

#### 核心类

```objective-c
// JIM.h
@interface JIM : NSObject
+ (id<JIMConnectionManager>)connectionManager;
+ (id<JIMMessageManager>)messageManager;
+ (id<JIMConversationManager>)conversationManager;
@end
```

#### 连接管理

```objective-c
// ConnectionManager.m
@implementation ConnectionManager
- (void)connectWithToken:(NSString *)token {
    // 1. 获取服务器地址
    // 2. 建立 WebSocket 连接
    // 3. 认证
}
@end
```

## 数据模型

### 1. 消息模型

```go
// 消息结构
type Message struct {
    MessageId      string
    ClientMsgNo   int64
    SenderId      string
    Conversation  Conversation
    Content       MessageContent
    Timestamp     int64
    Direction     int // 0-接收, 1-发送
    MessageState  int // 0-发送中, 1-已发送, 2-已送达, 3-已读
}
```

### 2. 会话模型

```go
type Conversation struct {
    ConversationType int // 1-单聊, 2-群聊, 3-聊天室
    ConversationId   string
}

type ConversationInfo struct {
    Conversation
    LastMessage     *Message
    UnreadCount     int
    LastReadTime    int64
    IsTop           bool
    IsMute          bool
}
```

### 3. 用户模型

```go
type UserInfo struct {
    UserId   string
    Nickname string
    Avatar   string
    // 其他扩展字段
}
```

## 协议设计

### 1. WebSocket 消息格式

使用 Protobuf 编码：

```protobuf
// connect.proto
message ConnectRequest {
    string token = 1;
    string app_key = 2;
}

message Message {
    string message_id = 1;
    int64 client_msg_no = 2;
    string sender_id = 3;
    Conversation conversation = 4;
    MessageContent content = 5;
    int64 timestamp = 6;
}
```

### 2. HTTP API

#### 服务端 API（供业务服务器调用）

```
POST /api/user/register
POST /api/group/create
POST /api/message/send
GET  /api/message/history
```

#### 管理 API

```
POST /admingateway/apps/create
GET  /admingateway/statistic
```

## 性能优化

### 1. 服务端优化

- **Actor 并发**: 使用 StandaloneActor 提高并发处理能力
- **消息批量处理**: 批量存储和分发消息
- **缓存策略**: 使用 KV 数据库缓存热点数据
- **连接池**: 数据库连接池优化

### 2. 客户端优化

- **本地缓存**: 消息、会话、用户信息本地缓存
- **增量同步**: 只同步增量消息
- **消息分页**: 分页加载历史消息
- **图片压缩**: 上传前压缩图片

## 扩展开发

### 1. 添加新消息类型

**服务端**:
```go
// 1. 定义消息内容类型
type CustomMessageContent struct {
    ContentType string
    CustomData  string
}

// 2. 在消息处理 Actor 中处理
func (actor *MessageActor) ProcessCustomMessage(msg *Message) {
    // 处理逻辑
}
```

**客户端**:
```javascript
// Web SDK
class CustomMessage extends Message {
    constructor(content) {
        super();
        this.contentType = 'custom';
        this.content = content;
    }
}
```

### 2. 添加新服务

```go
// 1. 创建服务目录
services/newservice/
    ├── actors/
    ├── services/
    ├── starter.go

// 2. 实现服务接口
type NewService struct{}

func (s *NewService) RegisterActors(register gmicro.IActorRegister) {
    // 注册 Actor
}

func (s *NewService) Startup(args map[string]interface{}) {
    // 启动逻辑
}

// 3. 在 main.go 中加载
imstarters.Loaded(&newservice.NewService{})
```

## 调试与监控

### 1. 日志系统

```go
// 使用 logrus
logs.Info("Message sent", "messageId", msgId)
logs.Error("Failed to send", err)
```

### 2. 性能监控

- pprof 端口: 6060
- 访问: http://localhost:6060/debug/pprof/

### 3. 管理后台

- 地址: http://localhost:8090
- 功能: 配置管理、统计监控、日志查询

## 常见问题

### 1. 消息丢失

- 检查消息 ACK 机制
- 确认消息存储成功
- 检查网络连接状态

### 2. 连接断开

- 检查心跳机制
- 确认服务器地址配置
- 检查防火墙设置

### 3. 性能问题

- 检查 Actor 并发数配置
- 优化数据库查询
- 使用缓存减少数据库访问

## 最佳实践

1. **消息去重**: 使用 client_msg_no 防止重复消息
2. **幂等性**: 所有操作保证幂等
3. **错误处理**: 完善的错误处理和重试机制
4. **监控告警**: 关键指标监控和告警
5. **日志记录**: 关键操作记录日志



