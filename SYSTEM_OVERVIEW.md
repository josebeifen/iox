# JuggleIM 系统架构概览

## 系统简介

JuggleIM 是一个高性能、可扩展的开源即时通讯（IM）系统，采用多租户架构，支持多种部署模式（公有云、私有云、托管云）。

## 核心特性

- **高性能**: 支持集群部署，可横向扩展，支撑亿级日活
- **多平台支持**: Android、iOS、Web、React Native、Flutter、PC（未开源）
- **协议**: Protobuf + WebSocket，低流量、高性能
- **安全**: 全链路加密，数据安全
- **多租户**: 支持多 appkey（租户），数据隔离
- **大群支持**: 支持万人、十万人超大群
- **直播聊天室**: 无上限直播聊天室
- **AI 机器人**: 支持对接大模型

## 系统架构

### 1. 服务端架构 (im-server)

#### 1.1 技术栈
- **语言**: Go 1.23.2
- **数据库**: MySQL（默认）、MongoDB（可选）
- **缓存**: KV数据库（LevelDB/Redis等）
- **通信**: WebSocket、HTTP、gRPC
- **消息格式**: Protobuf

#### 1.2 核心服务模块

服务端采用微服务架构，通过 Actor 模式处理消息：

##### **连接管理服务 (connectmanager)**
- 负责客户端 WebSocket 连接管理
- 处理连接、断开、心跳等
- 端口：默认 9003（WebSocket）

##### **消息服务 (message)**
- 消息发送、接收、分发
- 支持单聊、群聊消息
- Actor 包括：
  - `p_msg`: 私聊消息处理
  - `s_msg`: 系统消息处理
  - `msg_dispatch`: 消息分发
  - `sendbox`: 发送箱
  - `sync_msgs`: 消息同步

##### **会话服务 (conversation)**
- 会话列表管理
- 会话信息维护
- 未读数管理

##### **历史消息服务 (historymsg)**
- 消息历史存储和查询
- 支持 MySQL 和 MongoDB 两种存储引擎
- 消息分页查询

##### **用户管理服务 (usermanager)**
- 用户信息管理
- 用户状态管理
- 用户在线状态

##### **群组服务 (group)**
- 群组创建、管理
- 群成员管理
- 群权限管理

##### **推送服务 (pushmanager)**
- 离线推送
- 支持多平台推送（iOS、Android、Web）
- 推送状态管理

##### **文件服务 (fileplugin)**
- 文件上传、下载
- 支持多种云存储（阿里云OSS、七牛云、AWS S3、MinIO等）
- 图片、文件、语音处理

##### **API 网关 (apigateway)**
- 服务端 API 接口
- 供业务服务器调用
- 端口：默认 9003（HTTP）

##### **管理后台 (admingateway)**
- IM 服务管理后台
- 应用配置、监控
- 端口：8090（HTTP）
- 默认账号：admin/123456

##### **其他服务**
- **navigator**: 导航服务，提供连接地址
- **botmsg**: 机器人消息服务
- **broadcast**: 广播消息服务
- **rtcroom**: RTC 房间服务
- **sensitivemanager**: 敏感词管理
- **subscriptions**: 订阅服务
- **userstatussub**: 用户状态订阅
- **logmanager**: 日志管理

#### 1.3 启动流程

```go
main.go 启动流程：
1. 初始化配置 (configures.InitConfigures)
2. 初始化日志 (logs.InitLogs)
3. 初始化 MySQL (dbcommons.InitMysql)
4. 数据库升级 (dbcommons.Upgrade)
5. 初始化 KV 数据库 (kvdbcommons.InitKvdb)
6. 初始化 MongoDB（可选）
7. 初始化集群 (bases.InitImServer)
8. 加载所有服务模块 (imstarters.Loaded)
9. 启动所有服务 (imstarters.Startup)
```

#### 1.4 Actor 模式

系统采用 Actor 模式处理消息，每个服务注册多个 Actor：
- **StandaloneActor**: 独立 Actor，可配置并发数
- **MultiMethodActor**: 多方法 Actor
- **普通 Actor**: 标准 Actor

### 2. 客户端 SDK 架构

#### 2.1 Web SDK (imsdk-web)

**技术栈**:
- JavaScript/ES6
- Protobuf.js
- WebSocket

**核心模块**:
- `client/`: 客户端核心
  - `web/`: Web 平台实现
    - `socket.js`: WebSocket 连接
    - `message.js`: 消息处理
    - `conversation.js`: 会话管理
    - `chatroom.js`: 聊天室
  - `desktop/`: 桌面端实现
- `socket/`: 协议层
  - `proto.js`: Protobuf 定义
  - `encoder/`: 消息编码
  - `decoder/`: 消息解码
  - `syncer/`: 数据同步器
- `common/`: 通用功能
  - `cache.js`: 缓存管理
  - `storage.js`: 本地存储
  - `uploader.js`: 文件上传
  - `network.js`: 网络管理

**构建**:
```bash
npm install
npm run release  # 生成 dist 目录
```

#### 2.2 Android SDK (imsdk-android)

**技术栈**:
- Java/Kotlin
- Android SDK
- Protobuf

**核心模块**:
- `JIM.java`: SDK 入口
- `IConnectionManager`: 连接管理接口
- `IMessageManager`: 消息管理接口
- `IConversationManager`: 会话管理接口
- `IUserInfoManager`: 用户信息管理接口
- `IChatroomManager`: 聊天室管理接口
- `core/`: 核心实现
  - `network/`: 网络层
  - `db/`: 本地数据库
- `internal/`: 内部实现
  - `connect/`: 连接管理
  - `downloader/`: 文件下载
  - `uploader/`: 文件上传
  - `model/`: 数据模型

**项目结构**:
- `JuggleIM/`: 核心 SDK
- `JetIMKit/`: UI 组件库
- `demo/`: Demo 应用

#### 2.3 iOS SDK (imsdk-ios)

**技术栈**:
- Objective-C/Swift
- CocoaPods
- Protobuf

**核心模块**:
- `JuggleIM/`: 核心 SDK
- `JAgoraCall/`: Agora 音视频集成
- `JZegoCall/`: Zego 音视频集成
- `JLiveKitCall/`: LiveKit 音视频集成

#### 2.4 React Native SDK (imsdk-rn)

**技术栈**:
- TypeScript/JavaScript
- React Native
- 桥接原生 SDK

**安装**:
```bash
npm install juggleim-rnsdk --legacy-peer-deps
```

**核心功能**:
- 连接管理
- 消息发送/接收
- 会话管理
- 监听器模式

#### 2.5 Flutter SDK (imsdk-flutter)

**技术栈**:
- Dart
- Flutter
- 桥接原生 SDK

**项目结构**:
- `lib/`: Dart 代码
- `android/`: Android 原生实现
- `ios/`: iOS 原生实现

### 3. Demo 应用

#### 3.1 jugglechat-ios

基于 iOS SDK 的完整聊天应用 Demo，包含：
- 单聊、群聊
- 消息发送
- 聊天室
- UI 组件

## 数据存储

### MySQL 表结构

主要表包括：
- `apps`: 应用（租户）表
- `users`: 用户表
- `groups`: 群组表
- `group_members`: 群成员表
- `messages`: 消息表（可选，也可用 MongoDB）
- `conversations`: 会话表
- `globalconfs`: 全局配置表

### MongoDB（可选）

当 `msgStoreEngine: mongo` 时，使用 MongoDB 存储消息：
- 消息数据
- 历史消息
- 推送数据

## 部署架构

### 端口说明

| 端口 | 协议 | 说明 |
|------|------|------|
| 9003 | HTTP | 服务端 API 端口 |
| 9003 | WebSocket | 客户端长连接端口 |
| 8090 | HTTP | 管理后台端口 |

### 配置项

**config.yml** 主要配置：
- `defaultPort`: 默认端口
- `nodeName`: 节点名称
- `nodeHost`: 节点 IP
- `msgStoreEngine`: 消息存储引擎（mysql/mongo）
- `mysql`: MySQL 配置
- `mongodb`: MongoDB 配置（可选）
- `adminGateway`: 管理后台配置

### 多租户配置

系统支持多租户，每个租户有：
- `app_key`: 租户标识（唯一）
- `app_secret`: 鉴权密钥（16位）
- `app_name`: 租户名称

## 消息流程

### 发送消息流程

1. 客户端通过 WebSocket 发送消息
2. `connectmanager` 接收消息
3. 路由到 `message` 服务的 `p_msg` Actor
4. 消息处理、存储
5. 消息分发到目标用户
6. 通过 `connectmanager` 推送给在线用户
7. 离线用户通过 `pushmanager` 推送

### 接收消息流程

1. 服务端通过 WebSocket 推送消息
2. 客户端 SDK 接收并解码
3. 更新本地缓存
4. 触发消息监听器
5. UI 更新

## 扩展能力

### 1. 文件存储

支持多种云存储：
- 阿里云 OSS
- 七牛云
- AWS S3
- MinIO
- 百度云 BOS
- Google Cloud Storage

### 2. 推送服务

支持多平台推送：
- iOS APNs
- Android FCM/厂商推送
- Web 推送

### 3. 音视频

支持多种 RTC 服务：
- Agora
- Zego
- LiveKit

### 4. AI 机器人

通过 `bot-connector` 服务对接大模型

## 开发指南

### 服务端开发

1. 创建新服务模块
2. 实现 `RegisterActors` 方法注册 Actor
3. 实现 `Startup` 和 `Shutdown` 方法
4. 在 `main.go` 中加载服务

### 客户端开发

1. 初始化 SDK
2. 设置服务器地址和 app_key
3. 连接服务器
4. 注册监听器
5. 发送/接收消息

## 相关资源

- **官网**: https://www.juggle.im
- **文档**: https://www.juggle.im/docs/
- **GitHub**: https://github.com/juggleim
- **社区**: Telegram 群组

## 总结

JuggleIM 是一个功能完整、架构清晰的 IM 系统：

1. **服务端**: 采用 Go + Actor 模式，高性能、可扩展
2. **客户端**: 多平台 SDK，统一接口
3. **存储**: 支持 MySQL 和 MongoDB
4. **部署**: 支持单机和集群部署
5. **扩展**: 丰富的插件和扩展能力

适合作为企业级 IM 解决方案的基础，或作为学习 IM 系统架构的参考。



