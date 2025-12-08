# 功能自查清单

## 一、登录流程 ✅

### 检查点：
1. ✅ **访问 /login**
   - 路由已配置：`/login` → `Login.vue`
   - 自动重定向：已登录用户访问 `/login` 会自动跳转到 `/main/chat`（通过 `watch` 监听 `userStore.isLoggedIn`）

2. ✅ **登录 → userStore 是否有 userId/token（localStorage 有写）**
   - `Login.vue` 中调用 `userStore.setUser(mockUser)` 设置用户信息
   - `userStore.setUser()` 内部会调用 `saveUserToStorage()` 保存到 localStorage
   - localStorage 键名：`juggleim_user_id`, `juggleim_token`, `juggleim_nickname`

3. ✅ **登录后跳 /main/chat**
   - `Login.vue` 中登录成功后调用 `router.push('/main/chat')`

4. ✅ **手动刷新页面，看是否还能保持登录状态 + 自动连接 IM**
   - `userStore.ts` 在模块初始化时会调用 `loadUserFromStorage()` 从 localStorage 读取
   - `Conversations.vue` 在 `onMounted` 时调用 `ensureConnected()`，会自动连接 IM

### 测试步骤：
```
1. 访问 http://localhost:5173/login
2. 输入任意账号密码，点击登录
3. 打开浏览器 DevTools → Application → Local Storage
4. 检查是否有 juggleim_user_id, juggleim_token
5. 手动刷新页面，检查：
   - 是否还在 /main/chat 页面
   - 控制台是否有 "[useIM] 已连接" 或连接日志
```

---

## 二、IM 连接 ✅

### 检查点：
1. ✅ **首次进入是否只连一次（不会一进多页就多次 connect）**
   - `imService.connect()` 有防重复连接逻辑：检查 `isConnected && currentUserId === userId`
   - `useIM().ensureConnected()` 也有检查：如果 `isConnected.value` 为 true，直接返回
   - 多个页面同时调用 `ensureConnected()` 时，如果正在连接中会等待，不会重复连接

2. ✅ **网络 Panel 里 WebSocket 是否维持稳定**
   - 需要手动在浏览器 Network 面板检查 WebSocket 连接
   - 连接地址：`ws://127.0.0.1:9003`

### 测试步骤：
```
1. 打开浏览器 DevTools → Network → WS (WebSocket)
2. 登录并进入 /main/chat
3. 观察 WebSocket 连接：
   - 应该只有一条连接
   - 状态应该是 "101 Switching Protocols"
4. 切换到其他页面（/main/contacts, /main/profile），再切回来
5. 检查 WebSocket 连接是否仍然存在且稳定
```

### 潜在问题：
- ⚠️ **断线重连**：目前没有自动重连机制，需要手动处理

---

## 三、会话列表 ✅

### 检查点：
1. ✅ **向不同账号发几条消息，看 Conversations：是否会自动出现新会话**
   - `imService._updateConversationFromMessage()` 会创建新会话并触发 `conversationUpdated` 事件
   - `Conversations.vue` 监听 `onConversationUpdated`，收到新会话会插入到列表顶部

2. ✅ **收到消息后是否会话置顶**
   - `handleConversationUpdated()` 中，如果会话已存在会先移除再插入到顶部（`unshift`）

3. ✅ **unreadCount 是否变化**
   - `imService._updateConversationFromMessage()` 会更新 `unreadCount`（接收的消息未读数+1）
   - `Conversations.vue` 中的 `convertConversationToUI` 会保留 `unreadCount`
   - `unreadStore.syncFromConversations()` 会累加所有会话的未读数

### 测试步骤：
```
1. 在 /main/chat 页面，确保已连接 IM
2. 使用另一个账号向当前账号发送消息
3. 观察会话列表：
   - 是否自动出现新会话
   - 会话是否置顶
   - 未读数是否正确显示
4. 发送多条消息，检查未读数是否递增
```

---

## 四、聊天详情 ✅

### 检查点：
1. ✅ **在 /chat/:conversationId?type=PRIVATE 单聊：你发的消息 → 真能发出去**
   - `ChatDetail.vue` 中 `sendMessage()` 调用 `imService.sendMessage()`
   - 使用乐观更新：先显示在 UI，成功后再确认，失败则回滚

2. ✅ **对方回的消息 → 能显示 + 自动滚动**
   - `setupMessageListeners()` 中注册 `imService.onMessage()` 监听
   - 收到消息后调用 `addMessageToList()`，内部会调用 `scrollToBottom()`

3. ✅ **在群聊 type=GROUP 同样测一遍**
   - `ChatDetail.vue` 根据 `conversationType` 判断，群聊使用 `imService.sendGroupMessage()` 和 `onGroupMessage()`

4. ✅ **进入会话时清除未读**
   - 已在 `ChatDetail.vue` 的 `onMounted` 中添加 `imService.clearConversationUnread()`

### 测试步骤：
```
1. 进入单聊页面：/chat/user001?type=PRIVATE
2. 发送一条消息，观察：
   - 消息是否立即显示（乐观更新）
   - 控制台是否有发送成功的日志
3. 使用另一个账号回复，观察：
   - 是否收到消息
   - 是否自动滚动到底部
4. 进入群聊页面：/chat/group001?type=GROUP，重复上述测试
```

---

## 五、未读红点 ✅

### 检查点：
1. ✅ **在别处页面时收到新消息，看 BottomNav 的红点/数字是否变化**
   - `Conversations.vue` 中收到消息会触发 `handleConversationUpdated()`
   - 会调用 `unreadStore.syncFromConversations(conversations.value)`
   - `MainLayout.vue` 通过 `computed(() => unreadStore.totalUnread.value)` 获取
   - `BottomNav.vue` 接收 `totalUnread` prop 并显示

2. ✅ **点进会话后，看 unread 是否归零**
   - 已在 `ChatDetail.vue` 的 `onMounted` 中添加清除未读逻辑
   - `imService.clearConversationUnread()` 会触发 `conversationUpdated` 事件
   - `Conversations.vue` 会更新会话列表并重新同步未读数

### 测试步骤：
```
1. 在 /main/chat 页面，确保底部导航显示未读红点/数字
2. 切换到 /main/contacts 页面
3. 使用另一个账号向当前账号发送消息
4. 观察底部导航的"对话"tab：
   - 未读数是否增加
   - 红点/数字是否正确显示
5. 点击"对话"tab，进入会话列表
6. 点击一个未读会话，进入聊天详情
7. 观察：
   - 会话列表中的未读数是否归零
   - 底部导航的未读数是否减少
```

---

## 六、断线情况 ⚠️

### 检查点：
1. ⚠️ **手动断网再恢复，看 useIM().isConnected / isConnecting 的变化**
   - `useIM` 监听了 `onDisconnected` 事件，会更新 `isConnected.value = false`
   - 但目前没有自动重连机制

2. ⚠️ **看 imService 里的 reconnect 策略是否正常（如果没做，这是下一步）**
   - **目前没有自动重连机制**，需要手动处理
   - SDK 层面可能有重连，但前端需要监听并更新状态

### 测试步骤：
```
1. 在浏览器 DevTools → Network → 选择 "Offline"
2. 观察控制台：
   - 是否触发 "连接断开" 日志
   - `useIM().isConnected` 是否变为 false
3. 恢复网络
4. 观察：
   - 是否自动重连（目前不会）
   - 如果需要手动重连，需要刷新页面或重新调用 ensureConnected()
```

### 需要添加的功能：
- ❌ **自动重连机制**：需要在 `imService` 或 `useIM` 中添加断线重连逻辑

---

## 总结

### ✅ 已实现的功能：
1. 登录流程完整（localStorage 持久化 + 自动重定向）
2. IM 连接防重复（单例模式）
3. 会话列表自动更新（新会话 + 置顶 + 未读数）
4. 聊天详情消息收发（单聊 + 群聊）
5. 未读红点实时更新（BottomNav 显示）
6. 进入会话清除未读

### ⚠️ 需要完善的功能：
1. **断线自动重连**（目前缺失）
2. **路由守卫**（已登录用户访问 `/login` 会重定向，但未登录用户访问 `/main/*` 需要守卫）

### 🔍 需要手动测试验证的点：
1. WebSocket 连接稳定性
2. 多页面同时打开时的连接共享
3. 网络中断恢复后的行为


