# 🎉 第一个消息测试 - 快速开始

## ✅ 当前状态

所有服务已就绪！

- ✅ IM 服务端运行中
- ✅ 数据库已初始化
- ✅ H5 SDK 已构建
- ✅ 测试用户已注册

## 🚀 立即测试

### 1. 打开测试页面

访问：**http://localhost:8000/test.html**

或者直接打开文件：`/Users/aiax/Downloads/JuggleIM/test.html`

### 2. 打开两个浏览器窗口

建议使用：
- Chrome/Edge 的隐私模式窗口
- 或者两个不同的浏览器

### 3. 窗口1配置（user001）

```
服务器地址: ws://127.0.0.1:9003
App Key: testapp
用户ID: user001
Token: Cgd0ZXN0YXBwGiD370ENKIo7r0-lO6E64sOQ7z80qaLHzUuM2pECmH36Jg==
```

点击"连接" → 等待显示"✅ 已连接"

### 4. 窗口2配置（user002）

```
服务器地址: ws://127.0.0.1:9003
App Key: testapp
用户ID: user002
Token: Cgd0ZXN0YXBwGiD5OxueNEdDTLUDjYoOZCjyBauTFppBcXDBb3pt8jYoOw==
```

点击"连接" → 等待显示"✅ 已连接"

### 5. 发送第一条消息！

在窗口1中：
- 目标用户ID: `user002`
- 输入消息: "Hello, 这是第一条消息！"
- 点击"发送"

**窗口2应该立即收到消息！** 🎉

## 📋 快速命令

### 检查服务状态
```bash
# 检查 IM 服务端
ps aux | grep "go run main.go" | grep -v grep

# 检查端口
lsof -i :9003 -i :9001 -i :8090

# 检查本地服务器
curl http://127.0.0.1:8000/test.html
```

### 重新注册用户（获取新 Token）
```bash
cd /Users/aiax/Downloads/JuggleIM
./quick-start.sh
```

### 查看服务日志
```bash
tail -f /tmp/im-server-final.log
```

## 🔧 配置信息

| 服务 | 地址 | 说明 |
|------|------|------|
| WebSocket | ws://127.0.0.1:9003 | 客户端连接 |
| API Gateway | http://127.0.0.1:9001 | 服务端 API |
| 管理后台 | http://127.0.0.1:8090 | 管理界面 |
| 测试页面 | http://localhost:8000/test.html | H5 测试页 |

## ❓ 常见问题

**Q: 连接失败？**
- 检查服务端是否运行
- 确认 WebSocket 地址正确
- 检查 Token 是否正确

**Q: 收不到消息？**
- 确认两个窗口都已连接
- 检查目标用户ID是否正确
- 打开浏览器控制台查看错误

**Q: 如何重新获取 Token？**
```bash
./quick-start.sh
```

## 📚 更多文档

- `测试指南.md` - 详细测试步骤
- `FIRST_MESSAGE_GUIDE.md` - 完整指南
- `H5_BUILD_GUIDE.md` - H5 构建指南

---

**准备好了吗？打开 http://localhost:8000/test.html 开始测试吧！** 🚀


