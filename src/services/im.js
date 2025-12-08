/**
 * JuggleIM SDK 封装服务
 * 
 * 提供统一的 IM 接口，封装底层 SDK 调用
 */

// 简单的事件发射器实现
class EventEmitter {
  constructor() {
    this.events = {}
  }

  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = []
    }
    this.events[event].push(callback)
    // 返回取消监听的函数
    return () => {
      this.off(event, callback)
    }
  }

  off(event, callback) {
    if (!this.events[event]) return
    this.events[event] = this.events[event].filter(cb => cb !== callback)
  }

  emit(event, ...args) {
    if (!this.events[event]) return
    this.events[event].forEach(callback => {
      callback(...args)
    })
  }

  removeAllListeners(event) {
    if (event) {
      delete this.events[event]
    } else {
      this.events = {}
    }
  }
}

class IMService {
  constructor() {
    this.im = null
    this.isConnected = false
    this.currentUserId = null
    this.eventEmitter = new EventEmitter()
    
    // SDK 配置（需要在使用前配置）
    this.config = {
      appKey: 'testapp',
      serverUrl: 'ws://127.0.0.1:9003',
      sdkPath: '/imsdk-web-master/dist/juggleim-min-1.9.5.js'
    }

    // ========== 【会话列表】内存缓存（用于模拟或补充 SDK 数据） ==========
    // 内存中的会话列表，格式：Map<conversationId, Conversation>
    this._conversationCache = new Map()
    
    // ========== 【消息缓存】内存缓存消息历史 ==========
    // 格式：Map<conversationId, Array<Message>>
    // 用于在 SDK getHistoryMessages 不可用时提供消息历史
    this._messageCache = new Map()
  }

  /**
   * 配置 SDK
   * @param {Object} config - 配置对象
   * @param {string} config.appKey - 应用 Key
   * @param {string} config.serverUrl - 服务器地址
   * @param {string} config.sdkPath - SDK 文件路径（可选）
   */
  setConfig(config) {
    this.config = { ...this.config, ...config }
  }

  /**
   * 初始化 SDK
   * 需要确保 SDK 文件已加载
   */
  _initSDK() {
    // 检查 SDK 是否已加载
    if (typeof JuggleIM === 'undefined') {
      throw new Error('JuggleIM SDK 未加载，请确保已引入 SDK 文件')
    }

    // 尝试初始化 SDK
    if (JuggleIM && JuggleIM.default && typeof JuggleIM.default.init === 'function') {
      this.im = JuggleIM.default.init({
        appkey: this.config.appKey,
        serverList: [this.config.serverUrl],
        navList: []
      })
    } else if (JuggleIM && typeof JuggleIM.init === 'function') {
      this.im = JuggleIM.init({
        appkey: this.config.appKey,
        serverList: [this.config.serverUrl],
        navList: []
      })
    } else {
      throw new Error('JuggleIM SDK 初始化失败，SDK 对象格式不正确')
    }

    if (!this.im || typeof this.im.connect !== 'function') {
      throw new Error('SDK 初始化失败，im 对象缺少必要的方法')
    }

    // 监听 SDK 的连接状态变化
    this.im.on(this.im.Event.STATE_CHANGED, (data) => {
      const { state, code, user } = data

      if (state === this.im.ConnectionState.CONNECTED) {
        this.isConnected = true
        this.currentUserId = user?.id || this.currentUserId
        this.eventEmitter.emit('connected', { userId: this.currentUserId, user })
      } else if (state === this.im.ConnectionState.DISCONNECTED) {
        this.isConnected = false
        this.eventEmitter.emit('disconnected', { code })
      } else if (state === this.im.ConnectionState.CONNECTING) {
        this.eventEmitter.emit('connecting')
      } else if (state === this.im.ConnectionState.RECONNECTING) {
        this.eventEmitter.emit('reconnecting')
      }
    })

    // 监听 SDK 的消息接收
    this.im.on(this.im.Event.MESSAGE_RECEIVED, (message, isPullFinished) => {
      // 判断是单聊还是群聊
      const conversationType = message.conversationType
      const isGroupMessage = conversationType === this.im.ConversationType.GROUP

      // ========== 【会话列表】收到新消息时更新内存缓存 ==========
      this._updateConversationFromMessage(message)

      if (isGroupMessage) {
        // 群聊消息
        this.eventEmitter.emit('groupMessage', message)
      } else {
        // 单聊消息
        this.eventEmitter.emit('message', message)
      }
    })
  }

  /**
   * 将消息添加到消息缓存（内部方法）
   * @param {Object} message - SDK 消息对象
   * @private
   */
  _addMessageToCache(message) {
    try {
      // 获取 conversationId，优先从多个可能的字段获取
      let conversationId = message.conversationId || message.conversation?.conversationId
      
      // 如果是单聊，SDK 可能返回的 conversationId 格式不一致
      // 需要统一处理：单聊时使用对方的 userId
      const conversationType = message.conversationType || message.conversation?.conversationType
      const isGroup = conversationType === this.im?.ConversationType?.GROUP || conversationType === 2
      
      if (!isGroup && conversationId) {
        // 单聊：conversationId 可能是对方 ID，也可能是 SDK 内部的 ID
        // 如果是 SDK 内部 ID（可能包含当前用户），需要提取对方 ID
        const senderId = message.sender?.id || message.senderUserId || ''
        const currentUserId = this.currentUserId
        
        // 如果 conversationId 包含当前用户 ID，说明是 SDK 生成的 ID，需要用对方 ID
        if (senderId && currentUserId && senderId !== currentUserId) {
          // 发送的消息：对方 ID 就是 conversationId 或 targetId
          conversationId = message.targetId || conversationId
        } else if (senderId && currentUserId && senderId === currentUserId) {
          // 自己发的消息：conversationId 应该是对方 ID（targetId）
          conversationId = message.targetId || conversationId
        }
      }
      
      if (!conversationId) {
        console.warn('[imService] 无法确定 conversationId，跳过缓存', message)
        return
      }

      // 获取会话的消息列表
      let messageList = this._messageCache.get(conversationId)
      if (!messageList) {
        messageList = []
        this._messageCache.set(conversationId, messageList)
        console.log(`[imService] 创建新会话缓存: ${conversationId}`)
      }

      // 检查消息是否已存在（通过 messageId 或 timestamp + senderId）
      const messageId = message.messageId
      const timestamp = message.sentTime || message.timestamp || Date.now()
      const senderId = message.sender?.id || message.senderUserId || ''
      
      const exists = messageList.some(msg => {
        if (messageId && msg.messageId === messageId) return true
        if (msg.sentTime === timestamp && (msg.sender?.id || msg.senderUserId) === senderId) return true
        return false
      })

      // 如果不存在，添加到列表
      if (!exists) {
        messageList.push(message)
        // 按时间排序（旧的在前）
        messageList.sort((a, b) => {
          const timeA = a.sentTime || a.timestamp || 0
          const timeB = b.sentTime || b.timestamp || 0
          return timeA - timeB
        })
        
        console.log(`[imService] 消息已添加到缓存: ${conversationId}, 当前缓存 ${messageList.length} 条`)
        
        // 限制缓存数量（最多保留 500 条）
        if (messageList.length > 500) {
          messageList = messageList.slice(-500)
          this._messageCache.set(conversationId, messageList)
        }
      } else {
        console.log(`[imService] 消息已存在，跳过: ${conversationId}`)
      }
    } catch (error) {
      console.error('添加消息到缓存失败:', error)
    }
  }

  /**
   * 从缓存获取消息（内部方法）
   * @param {string} conversationId - 会话 ID
   * @returns {Array|null} 消息列表
   * @private
   */
  _getCachedMessages(conversationId) {
    // 首先尝试直接 key
    let cachedMessages = this._messageCache.get(conversationId)
    if (cachedMessages && cachedMessages.length > 0) {
      return cachedMessages
    }
    
    // 如果找不到，返回 null
    return null
  }

  /**
   * 从消息更新会话列表（内部方法）
   * @param {Object} message - SDK 消息对象
   * @private
   */
  _updateConversationFromMessage(message) {
    try {
      let conversationId = message.conversationId || message.conversation?.conversationId
      const conversationType = message.conversationType || message.conversation?.conversationType
      
      // 单聊时，统一使用 targetId 或对方 ID 作为 conversationId
      const isGroup = conversationType === this.im?.ConversationType?.GROUP || conversationType === 2
      const type = isGroup ? 'GROUP' : 'PRIVATE'
      
      if (!isGroup && message.targetId) {
        // 单聊时，优先使用 targetId（对方的 userId）
        conversationId = message.targetId
      }
      
      if (!conversationId) {
        console.warn('[imService] 无法确定 conversationId，跳过更新会话', message)
        return
      }
      
      // 获取或创建会话
      let conversation = this._conversationCache.get(conversationId)
      
      if (!conversation) {
        // 创建新会话
        conversation = {
          id: conversationId,
          type: type,
          title: message.conversationTitle || message.conversation?.conversationTitle || conversationId,
          avatar: message.conversationPortrait || message.conversation?.conversationPortrait,
          lastMessage: undefined,
          unreadCount: 0
        }
      }

      // 更新最后一条消息
      const content = message.content?.content || message.content || ''
      const messageTime = message.sentTime || message.timestamp || Date.now()
      
      // 判断消息类型
      const messageType = message.name || message.messageType || message.content?.contentType || 'text'
      const messageContent = message.content || {}
      const isImage = messageType === 'IMAGE' || messageContent.contentType === 'image' || messageContent.imageUrl
      
      // 根据消息类型设置显示内容
      let displayContent = ''
      if (isImage) {
        displayContent = '[图片]'
      } else {
        displayContent = typeof content === 'string' ? content : JSON.stringify(content)
      }
      
      conversation.lastMessage = {
        content: displayContent,
        time: messageTime,
        senderName: message.sender?.name || message.sender?.nickname || message.sender?.id || '',
        messageType: isImage ? 'image' : 'text' // 保存消息类型，方便 UI 层处理
      }

      // 更新未读数（如果是接收的消息，未读数+1）
      if (!message.isSender && !message.isRead) {
        conversation.unreadCount = (conversation.unreadCount || 0) + 1
      }

      // 保存到缓存
      this._conversationCache.set(conversationId, conversation)
      
      // ========== 【消息缓存】同时将消息添加到消息缓存 ==========
      this._addMessageToCache(message)
      
      // ========== 【会话列表】触发会话更新事件 ==========
      this.eventEmitter.emit('conversationUpdated', conversation)
    } catch (error) {
      console.error('更新会话列表失败:', error)
    }
  }

  /**
   * 将 SDK 会话格式转换为统一格式
   * @param {Object} sdkConversation - SDK 返回的会话对象
   * @returns {Object} 统一格式的会话对象
   * @private
   */
  _convertSDKConversationToStandard(sdkConversation) {
    const conversationId = sdkConversation.conversationId || sdkConversation.targetId
    const conversationType = sdkConversation.conversationType
    const isGroup = conversationType === this.im?.ConversationType?.GROUP || conversationType === 2
    
    // 获取最后一条消息内容
    const latestMessage = sdkConversation.latestMessage || sdkConversation.msg
    let lastMessageContent = ''
    let lastMessageTime = 0
    let lastMessageType = 'text'
    
    if (latestMessage) {
      const content = latestMessage.content?.content || latestMessage.content || ''
      
      // 判断消息类型
      const messageType = latestMessage.name || latestMessage.messageType || latestMessage.content?.contentType || 'text'
      const messageContent = latestMessage.content || {}
      const isImage = messageType === 'IMAGE' || messageContent.contentType === 'image' || messageContent.imageUrl
      
      if (isImage) {
        lastMessageContent = '[图片]'
        lastMessageType = 'image'
      } else {
        lastMessageContent = typeof content === 'string' ? content : JSON.stringify(content)
        lastMessageType = 'text'
      }
      
      lastMessageTime = latestMessage.sentTime || latestMessage.timestamp || sdkConversation.sortTime || Date.now()
    }

    // 获取标题和头像
    let title = sdkConversation.conversationTitle
    let avatar = sdkConversation.conversationPortrait

    // 如果 SDK 提供了用户信息或群信息
    if (sdkConversation.targetUserInfo) {
      title = sdkConversation.targetUserInfo.nickname || title
      avatar = sdkConversation.targetUserInfo.userPortrait || avatar
    }
    if (sdkConversation.groupInfo) {
      title = sdkConversation.groupInfo.groupName || title
      avatar = sdkConversation.groupInfo.groupPortrait || avatar
    }

    return {
      id: conversationId,
      type: isGroup ? 'GROUP' : 'PRIVATE',
      title: title || conversationId,
      avatar: avatar,
      lastMessage: lastMessageContent ? {
        content: lastMessageContent,
        time: lastMessageTime,
        messageType: lastMessageType
      } : undefined,
      unreadCount: Math.max(0, sdkConversation.unreadCount || 0)
    }
  }

  /**
   * 连接 IM 服务器
   * @param {string} userId - 用户 ID
   * @param {string} token - 用户 Token
   * @returns {Promise} 连接 Promise
   */
  async connect(userId, token) {
    if (!userId || !token) {
      throw new Error('userId 和 token 不能为空')
    }

    // 如果已经连接且是同一个用户，直接返回
    if (this.isConnected && this.currentUserId === userId) {
      console.log('IM 已连接，跳过重复连接')
      return { userId: this.currentUserId, connected: true }
    }

    this.currentUserId = userId

    try {
      // 如果 SDK 未初始化，先初始化
      if (!this.im) {
        this._initSDK()
      }

      // 连接服务器
      const user = await this.im.connect({ token })
      return user
    } catch (error) {
      this.isConnected = false
      const errorMsg = error?.msg || error?.message || '连接失败'
      this.eventEmitter.emit('error', { type: 'connect', error: errorMsg, originalError: error })
      throw error
    }
  }

  /**
   * 断开连接
   */
  disconnect() {
    if (this.im && this.isConnected) {
      this.im.disconnect()
      this.isConnected = false
      this.currentUserId = null
    }
  }

  /**
   * 发送消息（单聊）
   * @param {string} toId - 接收方用户 ID
   * @param {string} text - 消息内容
   * @returns {Promise} 发送结果 Promise
   */
  async sendMessage(toId, text) {
    if (!this.isConnected) {
      throw new Error('未连接服务器，请先调用 connect()')
    }

    if (!toId || !text) {
      throw new Error('toId 和 text 不能为空')
    }

    try {
      const message = await this.im.sendMessage({
        conversationType: this.im.ConversationType.PRIVATE,
        conversationId: toId,
        name: this.im.MessageType.TEXT,
        content: {
          contentType: 'text',
          content: text
        }
      })

      // ========== 【会话列表】发送消息成功后更新会话列表 ==========
      if (message) {
        // 标记为发送者，避免增加未读数
        message.isSender = true
        // 确保 conversationId 和 targetId 正确设置（单聊时统一使用 toId）
        if (!message.conversationId) {
          message.conversationId = toId
        }
        if (!message.targetId) {
          message.targetId = toId
        }
        this._updateConversationFromMessage(message)
      }

      this.eventEmitter.emit('messageSent', { message, toId })
      return message
    } catch (error) {
      const errorMsg = error?.error?.msg || error?.msg || error?.message || '发送失败'
      this.eventEmitter.emit('error', { type: 'sendMessage', error: errorMsg, originalError: error })
      throw error
    }
  }

  /**
   * 发送群聊消息
   * @param {string} groupId - 群组 ID
   * @param {string} text - 消息内容
   * @returns {Promise} 发送结果 Promise
   */
  async sendGroupMessage(groupId, text) {
    if (!this.isConnected) {
      throw new Error('未连接服务器，请先调用 connect()')
    }

    if (!groupId || !text) {
      throw new Error('groupId 和 text 不能为空')
    }

    try {
      const message = await this.im.sendMessage({
        conversationType: this.im.ConversationType.GROUP,
        conversationId: groupId,
        name: this.im.MessageType.TEXT,
        content: {
          contentType: 'text',
          content: text
        }
      })

      // ========== 【会话列表】发送群消息成功后更新会话列表 ==========
      if (message) {
        // 标记为发送者，避免增加未读数
        message.isSender = true
        // 确保 conversationId 正确设置
        if (!message.conversationId) {
          message.conversationId = groupId
        }
        this._updateConversationFromMessage(message)
      }

      this.eventEmitter.emit('groupMessageSent', { message, groupId })
      return message
    } catch (error) {
      const errorMsg = error?.error?.msg || error?.msg || error?.message || '发送失败'
      this.eventEmitter.emit('error', { type: 'sendGroupMessage', error: errorMsg, originalError: error })
      throw error
    }
  }

  /**
   * 发送图片消息（单聊）
   * @param {string} toId - 接收方用户 ID
   * @param {string} imageUrl - 图片 URL 或 base64
   * @param {string} [thumbnailUrl] - 缩略图 URL（可选）
   * @returns {Promise} 发送结果 Promise
   */
  async sendImageMessage(toId, imageUrl, thumbnailUrl) {
    if (!this.isConnected) {
      throw new Error('未连接服务器，请先调用 connect()')
    }

    if (!toId || !imageUrl) {
      throw new Error('toId 和 imageUrl 不能为空')
    }

    try {
      const message = await this.im.sendMessage({
        conversationType: this.im.ConversationType.PRIVATE,
        conversationId: toId,
        name: this.im.MessageType.IMAGE,
        content: {
          contentType: 'image',
          imageUrl: imageUrl,
          thumbnailUrl: thumbnailUrl || imageUrl
        }
      })

      // 更新会话列表
      if (message) {
        message.isSender = true
        if (!message.conversationId) {
          message.conversationId = toId
        }
        if (!message.targetId) {
          message.targetId = toId
        }
        this._updateConversationFromMessage(message)
      }

      this.eventEmitter.emit('messageSent', { message, toId })
      return message
    } catch (error) {
      const errorMsg = error?.error?.msg || error?.msg || error?.message || '发送图片失败'
      this.eventEmitter.emit('error', { type: 'sendImageMessage', error: errorMsg, originalError: error })
      throw error
    }
  }

  /**
   * 发送图片消息（群聊）
   * @param {string} groupId - 群组 ID
   * @param {string} imageUrl - 图片 URL 或 base64
   * @param {string} [thumbnailUrl] - 缩略图 URL（可选）
   * @returns {Promise} 发送结果 Promise
   */
  async sendGroupImageMessage(groupId, imageUrl, thumbnailUrl) {
    if (!this.isConnected) {
      throw new Error('未连接服务器，请先调用 connect()')
    }

    if (!groupId || !imageUrl) {
      throw new Error('groupId 和 imageUrl 不能为空')
    }

    try {
      const message = await this.im.sendMessage({
        conversationType: this.im.ConversationType.GROUP,
        conversationId: groupId,
        name: this.im.MessageType.IMAGE,
        content: {
          contentType: 'image',
          imageUrl: imageUrl,
          thumbnailUrl: thumbnailUrl || imageUrl
        }
      })

      // 更新会话列表
      if (message) {
        message.isSender = true
        if (!message.conversationId) {
          message.conversationId = groupId
        }
        this._updateConversationFromMessage(message)
      }

      this.eventEmitter.emit('groupMessageSent', { message, groupId })
      return message
    } catch (error) {
      const errorMsg = error?.error?.msg || error?.msg || error?.message || '发送图片失败'
      this.eventEmitter.emit('error', { type: 'sendGroupImageMessage', error: errorMsg, originalError: error })
      throw error
    }
  }

  /**
   * 发送语音消息（单聊）
   * @param {string} toId - 接收方用户 ID
   * @param {Blob|File|string} voiceFile - 语音文件（Blob、File 或 base64）
   * @param {number} duration - 语音时长（秒）
   * @returns {Promise} 发送结果 Promise
   */
  async sendVoiceMessage(toId, voiceFile, duration) {
    if (!this.isConnected) {
      throw new Error('未连接服务器，请先调用 connect()')
    }

    if (!toId || !voiceFile || !duration) {
      throw new Error('toId、voiceFile 和 duration 不能为空')
    }

    try {
      // 检查 SDK 是否有 sendVoiceMessage 方法
      if (this.im && typeof this.im.sendVoiceMessage === 'function') {
        const message = await this.im.sendVoiceMessage({
          conversationType: this.im.ConversationType.PRIVATE,
          conversationId: toId,
          name: this.im.MessageType.VOICE,
          content: {
            contentType: 'voice',
            tempPath: voiceFile, // SDK 会处理 Blob/File 的上传
            duration: Math.ceil(duration)
          }
        }, {
          onprogress: (progress, message) => {
            this.eventEmitter.emit('voiceMessageProgress', { progress, message })
          },
          onerror: (error, message) => {
            this.eventEmitter.emit('error', { type: 'sendVoiceMessage', error, originalError: error })
          }
        })

        // 更新会话列表
        if (message) {
          message.isSender = true
          if (!message.conversationId) {
            message.conversationId = toId
          }
          if (!message.targetId) {
            message.targetId = toId
          }
          this._updateConversationFromMessage(message)
        }

        this.eventEmitter.emit('messageSent', { message, toId })
        return message
      } else {
        // 如果 SDK 没有 sendVoiceMessage，尝试使用 sendMessage
        // 注意：这需要 SDK 支持通过 sendMessage 发送语音
        console.warn('SDK sendVoiceMessage 方法不存在，尝试使用 sendMessage')
        throw new Error('SDK sendVoiceMessage 方法不存在，请检查 SDK 版本')
      }
    } catch (error) {
      const errorMsg = error?.error?.msg || error?.msg || error?.message || '发送语音失败'
      this.eventEmitter.emit('error', { type: 'sendVoiceMessage', error: errorMsg, originalError: error })
      throw error
    }
  }

  /**
   * 发送语音消息（群聊）
   * @param {string} groupId - 群组 ID
   * @param {Blob|File|string} voiceFile - 语音文件
   * @param {number} duration - 语音时长（秒）
   * @returns {Promise} 发送结果 Promise
   */
  async sendGroupVoiceMessage(groupId, voiceFile, duration) {
    if (!this.isConnected) {
      throw new Error('未连接服务器，请先调用 connect()')
    }

    if (!groupId || !voiceFile || !duration) {
      throw new Error('groupId、voiceFile 和 duration 不能为空')
    }

    try {
      if (this.im && typeof this.im.sendVoiceMessage === 'function') {
        const message = await this.im.sendVoiceMessage({
          conversationType: this.im.ConversationType.GROUP,
          conversationId: groupId,
          name: this.im.MessageType.VOICE,
          content: {
            contentType: 'voice',
            tempPath: voiceFile,
            duration: Math.ceil(duration)
          }
        }, {
          onprogress: (progress, message) => {
            this.eventEmitter.emit('voiceMessageProgress', { progress, message })
          },
          onerror: (error, message) => {
            this.eventEmitter.emit('error', { type: 'sendGroupVoiceMessage', error, originalError: error })
          }
        })

        // 更新会话列表
        if (message) {
          message.isSender = true
          if (!message.conversationId) {
            message.conversationId = groupId
          }
          this._updateConversationFromMessage(message)
        }

        this.eventEmitter.emit('groupMessageSent', { message, groupId })
        return message
      } else {
        console.warn('SDK sendVoiceMessage 方法不存在，尝试使用 sendMessage')
        throw new Error('SDK sendVoiceMessage 方法不存在，请检查 SDK 版本')
      }
    } catch (error) {
      const errorMsg = error?.error?.msg || error?.msg || error?.message || '发送语音失败'
      this.eventEmitter.emit('error', { type: 'sendGroupVoiceMessage', error: errorMsg, originalError: error })
      throw error
    }
  }

  /**
   * 监听单聊消息
   * @param {Function} callback - 消息回调函数
   * @returns {Function} 取消监听的函数
   */
  onMessage(callback) {
    if (typeof callback !== 'function') {
      throw new Error('callback 必须是一个函数')
    }
    return this.eventEmitter.on('message', callback)
  }

  /**
   * 监听群聊消息
   * @param {Function} callback - 消息回调函数
   * @returns {Function} 取消监听的函数
   */
  onGroupMessage(callback) {
    if (typeof callback !== 'function') {
      throw new Error('callback 必须是一个函数')
    }
    return this.eventEmitter.on('groupMessage', callback)
  }

  /**
   * 撤回消息
   * @param {string} messageId - 要撤回的消息 ID
   * @param {string} conversationId - 会话 ID
   * @param {string} conversationType - 会话类型：'PRIVATE' 或 'GROUP'
   * @param {number} [sentTime] - 消息发送时间（可选）
   * @param {Object} [extras] - 扩展信息（可选）
   * @returns {Promise} 撤回结果 Promise
   */
  async recallMessage(messageId, conversationId, conversationType, sentTime, extras = {}) {
    if (!this.isConnected) {
      throw new Error('未连接服务器，请先调用 connect()')
    }

    if (!messageId) {
      throw new Error('messageId 不能为空')
    }

    if (!conversationId) {
      throw new Error('conversationId 不能为空')
    }

    if (!conversationType) {
      throw new Error('conversationType 不能为空')
    }

    if (!this.im || typeof this.im.recallMessage !== 'function') {
      throw new Error('SDK recallMessage 方法不存在')
    }

    try {
      // 转换会话类型为 SDK 格式
      const sdkConversationType = conversationType === 'GROUP' 
        ? (this.im?.ConversationType?.GROUP || 2)
        : (this.im?.ConversationType?.PRIVATE || 1)

      // 构建 Message 对象（SDK 需要的格式）
      const message = {
        messageId: messageId,
        conversationId: conversationId,
        conversationType: sdkConversationType,
        sentTime: sentTime || Date.now()
      }

      // 如果有扩展信息，添加到 message 对象
      if (extras && Object.keys(extras).length > 0) {
        message.exts = extras
      }

      const result = await this.im.recallMessage(message)
      this.eventEmitter.emit('messageRecalled', { messageId, result })
      return result
    } catch (error) {
      const errorMsg = error?.error?.msg || error?.msg || error?.message || '撤回失败'
      this.eventEmitter.emit('error', { type: 'recallMessage', error: errorMsg, originalError: error })
      throw error
    }
  }

  /**
   * 监听消息撤回事件
   * @param {Function} callback - 回调函数，参数为 { conversationId, conversationType, content, sender }
   * @returns {Function} 取消监听的函数
   */
  onMessageRecalled(callback) {
    if (typeof callback !== 'function') {
      throw new Error('callback 必须是一个函数')
    }

    // 监听 SDK 的 MESSAGE_RECALLED 事件
    const handler = (data) => {
      callback(data)
    }
    
    if (this.im && this.im.on) {
      this.im.on(this.im.Event.MESSAGE_RECALLED, handler)
      
      // 返回取消监听的函数
      return () => {
        if (this.im && this.im.off) {
          this.im.off(this.im.Event.MESSAGE_RECALLED, handler)
        }
      }
    } else {
      // 如果 SDK 还未初始化，通过 eventEmitter 监听
      return this.eventEmitter.on('messageRecalled', callback)
    }
  }

  /**
   * 获取会话的历史消息
   * @param {string} conversationId - 会话 ID
   * @param {string} conversationType - 会话类型：'PRIVATE' 或 'GROUP'
   * @param {Object} options - 获取选项
   * @param {number} options.count - 获取数量，默认 50
   * @param {number} options.time - 起始时间戳，0 表示从最新开始
   * @param {string} options.order - 排序方式：'forward' 或 'backward'，默认 'backward'（从新到旧）
   * @returns {Promise<Array>} 消息列表 Promise
   */
  async getHistoryMessages(conversationId, conversationType, options = {}) {
    if (!this.isConnected) {
      throw new Error('未连接服务器，请先调用 connect()')
    }

    if (!conversationId || !conversationType) {
      throw new Error('conversationId 和 conversationType 不能为空')
    }

    try {
      const { count = 50, time = 0, order = 'backward' } = options

      // 转换会话类型为 SDK 格式
      const sdkConversationType = conversationType === 'GROUP' 
        ? (this.im?.ConversationType?.GROUP || 2)
        : (this.im?.ConversationType?.PRIVATE || 1)

      // 构建会话对象
      const conversation = {
        conversationId: conversationId,
        conversationType: sdkConversationType
      }

      // 调用 SDK 的 getMessages 方法
      // 根据搜索结果，SDK 可能有 im.getMessages 或 im.message.getMessages
      let getMessagesFunc = null
      if (this.im && typeof this.im.getMessages === 'function') {
        getMessagesFunc = this.im.getMessages.bind(this.im)
      } else if (this.im && this.im.message && typeof this.im.message.getMessages === 'function') {
        getMessagesFunc = this.im.message.getMessages.bind(this.im.message)
      } else {
        console.warn('[imService] SDK getMessages 方法不存在，从缓存读取')
        // 不抛出错误，直接从缓存读取
        const cachedMessages = this._getCachedMessages(conversationId)
        if (cachedMessages && cachedMessages.length > 0) {
          console.log(`[imService] 从本地缓存加载 ${cachedMessages.length} 条消息（SDK 方法不可用）`)
          const limit = count || 50
          return cachedMessages.slice(-limit)
        }
        return []
      }

      // 构建参数（根据 SDK 源码，应该直接传递包含 conversationType 和 conversationId 的对象）
      // 而不是嵌套的 conversation 对象
      const params = {
        conversationId: conversationId,
        conversationType: sdkConversationType,
        count: count,
        time: time
      }

      // 如果有 order 参数，添加到 params
      if (order && this.im.MessageOrder) {
        params.order = order === 'forward' 
          ? this.im.MessageOrder.FORWARD 
          : this.im.MessageOrder.BACKWARD
      }
      
      console.log('[imService] 调用 getHistoryMessages:', {
        conversationId,
        conversationType: conversationType,
        sdkConversationType,
        params
      })

      let result
      try {
        result = await getMessagesFunc(params)
      } catch (sdkError) {
        // SDK 调用失败，尝试从缓存读取
        console.warn('[imService] SDK getMessages 调用失败，尝试从缓存读取:', sdkError)
        const cachedMessages = this._getCachedMessages(conversationId)
        if (cachedMessages && cachedMessages.length > 0) {
          console.log(`[imService] 从本地缓存加载 ${cachedMessages.length} 条消息（SDK 调用失败）`)
          const limit = count || 50
          return cachedMessages.slice(-limit)
        }
        // 如果缓存也没有，返回空数组而不是抛出错误
        console.log(`[imService] 缓存也为空，返回空数组`)
        return []
      }

      // 解析返回结果（SDK 可能返回不同的格式）
      let messages = []
      if (result && result.messages && Array.isArray(result.messages)) {
        messages = result.messages
      } else if (Array.isArray(result)) {
        messages = result
      } else if (result && result.list && Array.isArray(result.list)) {
        messages = result.list
      }
      
      console.log(`[imService] SDK 返回 ${messages.length} 条消息`)

      // 按时间排序（旧的在前）
      messages.sort((a, b) => {
        const timeA = a.sentTime || a.time || 0
        const timeB = b.sentTime || b.time || 0
        return timeA - timeB
      })

      // 如果有从 SDK 获取到的消息，更新到本地缓存
      if (messages.length > 0) {
        messages.forEach(msg => {
          this._addMessageToCache(msg)
        })
        return messages
      }

      // ========== 【消息缓存】如果 SDK 返回空，从本地缓存读取 ==========
      const cachedMessages = this._getCachedMessages(conversationId)
      if (cachedMessages && cachedMessages.length > 0) {
        console.log(`[imService] 从本地缓存加载 ${cachedMessages.length} 条消息（conversationId: ${conversationId}）`)
        const limit = options.count || 50
        return cachedMessages.slice(-limit) // 返回最新的 limit 条
      }

      console.log(`[imService] 本地缓存为空（conversationId: ${conversationId}）`)
      return []
    } catch (error) {
      console.error('获取历史消息失败:', error)
      
      // ========== 【消息缓存】出错时也尝试从本地缓存读取 ==========
      const cachedMessages = this._getCachedMessages(conversationId)
      if (cachedMessages && cachedMessages.length > 0) {
        console.log(`[imService] SDK 调用失败，从本地缓存加载 ${cachedMessages.length} 条消息（conversationId: ${conversationId}）`)
        const limit = options.count || 50
        return cachedMessages.slice(-limit)
      }
      
      console.log(`[imService] 本地缓存也为空（conversationId: ${conversationId}）`)
      
      return []
    }
  }

  /**
   * 监听连接成功事件
   * @param {Function} callback - 回调函数
   * @returns {Function} 取消监听的函数
   */
  onConnected(callback) {
    return this.eventEmitter.on('connected', callback)
  }

  /**
   * 监听断开连接事件
   * @param {Function} callback - 回调函数
   * @returns {Function} 取消监听的函数
   */
  onDisconnected(callback) {
    return this.eventEmitter.on('disconnected', callback)
  }

  /**
   * 监听连接中事件
   * @param {Function} callback - 回调函数
   * @returns {Function} 取消监听的函数
   */
  onConnecting(callback) {
    return this.eventEmitter.on('connecting', callback)
  }

  /**
   * 监听错误事件
   * @param {Function} callback - 回调函数
   * @returns {Function} 取消监听的函数
   */
  onError(callback) {
    return this.eventEmitter.on('error', callback)
  }

  /**
   * 监听消息发送成功事件
   * @param {Function} callback - 回调函数
   * @returns {Function} 取消监听的函数
   */
  onMessageSent(callback) {
    return this.eventEmitter.on('messageSent', callback)
  }

  /**
   * 移除所有事件监听
   */
  removeAllListeners() {
    this.eventEmitter.removeAllListeners()
  }

  /**
   * 获取连接状态
   * @returns {boolean} 是否已连接
   */
  getConnectionStatus() {
    return this.isConnected
  }

  /**
   * 获取当前用户 ID
   * @returns {string|null} 当前用户 ID
   */
  getCurrentUserId() {
    return this.currentUserId
  }

  /**
   * ========== 【会话列表】获取最近会话列表 ==========
   * @param {number} limit - 返回的最大数量，默认 50
   * @returns {Promise<Array>} 会话列表 Promise
   */
  async fetchRecentConversations(limit = 50) {
    if (!this.isConnected) {
      throw new Error('未连接服务器，请先调用 connect()')
    }

    // 优先尝试使用 SDK 提供的 getConversations 方法
    if (this.im && typeof this.im.getConversations === 'function') {
      try {
        const result = await this.im.getConversations({
          count: limit,
          time: 0 // 0 表示获取最新的
        })

        if (result && result.conversations && Array.isArray(result.conversations)) {
          // 转换 SDK 格式为标准格式
          const conversations = result.conversations
            .slice(0, limit)
            .map(conv => {
              const standard = this._convertSDKConversationToStandard(conv)
              // 同步更新内存缓存
              this._conversationCache.set(standard.id, standard)
              return standard
            })
          
          return conversations
        }
      } catch (error) {
        console.warn('SDK getConversations 调用失败，使用内存缓存:', error)
        // 如果 SDK 调用失败，继续使用内存缓存
      }
    }

    // 如果 SDK 不支持或调用失败，使用内存缓存
    const cachedConversations = Array.from(this._conversationCache.values())
      .sort((a, b) => {
        // 按最后消息时间倒序排序
        const timeA = a.lastMessage?.time || 0
        const timeB = b.lastMessage?.time || 0
        return timeB - timeA
      })
      .slice(0, limit)

    // 如果内存缓存为空，返回一些模拟数据（用于演示）
    if (cachedConversations.length === 0) {
      console.warn('会话列表为空，返回模拟数据（仅用于演示）')
      return this._getMockConversations(limit)
    }

    return cachedConversations
  }

  /**
   * 获取模拟会话数据（仅用于演示，当 SDK 和缓存都为空时）
   * @param {number} limit - 返回数量
   * @returns {Array} 模拟会话列表
   * @private
   */
  _getMockConversations(limit) {
    const mockConversations = [
      {
        id: 'user002',
        type: 'PRIVATE',
        title: '王金主',
        avatar: '/default-avatar.png',
        lastMessage: {
          content: '刚才的转账我已经收到了，谢谢！',
          time: Date.now() - 3600000 // 1小时前
        },
        unreadCount: 3
      },
      {
        id: 'group001',
        type: 'GROUP',
        title: '核心团队交流群',
        avatar: null,
        lastMessage: {
          content: '李总: 咱们这次的业绩非常不错！',
          time: Date.now() - 86400000 // 1天前
        },
        unreadCount: 12
      },
      {
        id: 'user003',
        type: 'PRIVATE',
        title: '官方客服',
        avatar: '/default-avatar.png',
        lastMessage: {
          content: '您好，很高兴为您服务。',
          time: Date.now() - 172800000 // 2天前
        },
        unreadCount: 0
      }
    ]

    return mockConversations.slice(0, limit)
  }

  /**
   * 清除会话的未读数（可选方法）
   * @param {string} conversationId - 会话 ID
   */
  clearConversationUnread(conversationId) {
    const conversation = this._conversationCache.get(conversationId)
    if (conversation) {
      conversation.unreadCount = 0
      this._conversationCache.set(conversationId, conversation)
      // 触发更新事件
      this.eventEmitter.emit('conversationUpdated', conversation)
    }
  }

  /**
   * ========== 【会话列表】订阅会话更新事件 ==========
   * 当收到新消息或发送消息时，会话列表会更新，此方法用于监听这些更新
   * @param {Function} callback - 回调函数，参数为更新后的会话对象
   * @returns {Function} 取消监听的函数
   */
  onConversationUpdated(callback) {
    if (typeof callback !== 'function') {
      throw new Error('callback 必须是一个函数')
    }
    return this.eventEmitter.on('conversationUpdated', callback)
  }
}

// 导出单例
export default new IMService()

