<template>
  <div class="bg-[#F5F7FA] font-[-apple-system,SF_Pro_Text,Helvetica,Arial,sans-serif] h-screen flex flex-col">
    <!-- 头部 -->
    <header class="bg-gradient-to-br from-[#bd3c44] to-[#bd3c44] text-white z-50 shrink-0 pt-[max(12px,env(safe-area-inset-top))] shadow-[0_4px_15px_rgba(235,60,49,0.2)]">
      <div class="px-4 py-3 flex justify-between items-center">
        <button 
          @click="$router.back()" 
          class="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full backdrop-blur active:bg-white/20"
        >
          <i class="fas fa-chevron-left"></i>
        </button>
        <div class="text-center">
          <h1 class="font-bold text-base">{{ chatInfo.name }}</h1>
          <p class="text-[10px] opacity-80 flex items-center justify-center gap-1">
            <span class="w-1.5 h-1.5 bg-green-400 rounded-full"></span> {{ chatInfo.status }}
          </p>
        </div>
        <button class="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full backdrop-blur active:bg-white/20">
          <i class="fas fa-ellipsis-h"></i>
        </button>
      </div>
    </header>

    <!-- 消息列表 -->
    <main 
      ref="chatContainerRef" 
      class="flex-1 overflow-y-auto px-4 py-4 space-y-5 bg-[#F5F7FA] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
    >
      <template v-for="(item, index) in messageList" :key="index">
        <!-- 时间分隔 -->
        <div v-if="item.type === 'time'" class="text-center">
          <span class="text-[10px] text-gray-400 bg-gray-200/50 px-2 py-0.5 rounded">{{ item.content }}</span>
        </div>

        <!-- 文本消息 - 对方 -->
        <div v-else-if="item.type === 'text' && !item.isSelf" class="flex items-start gap-3">
          <img :src="item.avatar" class="w-10 h-10 rounded-lg border border-gray-200 shadow-sm shrink-0">
          <div class="bg-white text-gray-800 px-4 py-2.5 rounded-xl rounded-tl-none shadow-[0_2px_8px_rgba(0,0,0,0.05)] max-w-[75%] relative text-sm leading-relaxed">
            <!-- 气泡左侧小三角 -->
            <div class="absolute top-3 -left-1.5 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[6px] border-r-white"></div>
            {{ item.content }}
          </div>
        </div>

        <!-- 文本消息 - 自己 -->
        <div v-else-if="item.type === 'text' && item.isSelf" class="flex items-start justify-end gap-3">
          <div class="bg-[#EB3C31] text-white px-4 py-2.5 rounded-xl rounded-tr-none shadow-[0_-2px_10px_rgba(0,0,0,0.02)] max-w-[75%] relative text-sm leading-relaxed">
            <!-- 气泡右侧小三角 -->
            <div class="absolute top-3 -right-1.5 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[6px] border-l-[#b9434a]"></div>
            {{ item.content }}
          </div>
          <img :src="item.avatar" class="w-10 h-10 rounded-lg border border-gray-200 shadow-sm shrink-0">
        </div>

        <!-- 转账消息 -->
        <div v-else-if="item.type === 'transfer'" class="flex items-start gap-3">
          <img :src="item.avatar" class="w-10 h-10 rounded-lg border border-gray-200 shadow-sm shrink-0">
          <div>
            <div class="bg-[#FA9D3B] text-white rounded-xl shadow-md w-60 overflow-hidden relative">
              <div class="p-3 flex items-center gap-3">
                <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30">
                  <i class="fas fa-coins text-xl"></i>
                </div>
                <div>
                  <div class="text-base font-bold">¥ {{ item.amount }}</div>
                  <div class="text-xs opacity-90">{{ item.title }}</div>
                </div>
              </div>
              <div class="bg-white/10 py-1.5 px-3 text-[10px] text-white/80">
                {{ item.subtitle }}
              </div>
            </div>
          </div>
        </div>

        <!-- 语音消息 - 自己 -->
        <div v-else-if="item.type === 'voice' && item.isSelf" class="flex items-start justify-end gap-3">
          <div class="bg-[#EB3C31] text-white px-4 py-2.5 rounded-xl rounded-tr-none shadow-[0_-2px_10px_rgba(0,0,0,0.02)] min-w-[100px] relative flex items-center justify-end gap-2 cursor-pointer active:opacity-80">
            <!-- 气泡右侧小三角 -->
            <div class="absolute top-3 -right-1.5 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[6px] border-l-[#b9434a]"></div>
            <span class="text-xs">{{ item.duration }}"</span>
            <i class="fas fa-rss transform rotate-90 text-sm"></i>
          </div>
          <img :src="item.avatar" class="w-10 h-10 rounded-lg border border-gray-200 shadow-sm shrink-0">
        </div>
      </template>
    </main>

    <!-- 底部输入栏 -->
    <footer class="bg-[#F7F7F7] border-t border-gray-200 z-50 shrink-0 pb-[env(safe-area-inset-bottom)]">
      <div class="px-3 py-2 flex items-end gap-2">
        <button class="w-9 h-9 rounded-full flex items-center justify-center text-gray-600 active:bg-gray-200 mb-0.5">
          <i class="far fa-dot-circle text-2xl"></i>
        </button>
        
        <div class="flex-1 bg-white rounded-xl min-h-[40px] px-3 py-2 shadow-sm border border-gray-200">
          <textarea 
            v-model="inputText"
            @input="handleInput"
            ref="inputRef"
            rows="1"
            class="w-full bg-transparent outline-none text-sm text-gray-800 resize-none max-h-24 pt-0.5"
            placeholder="发送消息..."
          ></textarea>
        </div>

        <button class="w-9 h-9 rounded-full flex items-center justify-center text-gray-600 active:bg-gray-200 mb-0.5">
          <i class="far fa-smile text-2xl"></i>
        </button>
        
        <button 
          v-show="!showSendBtn"
          @click="toggleMorePanel" 
          class="w-9 h-9 rounded-full bg-[#bd3c44] flex items-center justify-center text-white shadow-md active:scale-90 transition-transform mb-0.5"
        >
          <i class="fas fa-plus text-lg"></i>
        </button>
        
        <button 
          v-show="showSendBtn"
          @click="sendMessage" 
          class="h-9 px-4 bg-[#bd3c44] text-white text-sm font-bold rounded-lg shadow-md active:scale-95 mb-0.5"
        >
          发送
        </button>
      </div>

      <!-- 更多功能面板 -->
      <div 
        ref="morePanelRef"
        class="h-0 transition-all duration-300 bg-[#F7F7F7] border-t border-gray-200 overflow-hidden"
        :class="{ '!hidden': !isPanelOpen }"
      >
        <div class="grid grid-cols-4 gap-4 p-6">
          <div class="flex flex-col items-center gap-2 cursor-pointer active:opacity-70">
            <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-gray-500 shadow-sm border border-gray-100">
              <i class="far fa-image text-2xl"></i>
            </div>
            <span class="text-xs text-gray-500">相册</span>
          </div>
          <div class="flex flex-col items-center gap-2 cursor-pointer active:opacity-70">
            <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-gray-500 shadow-sm border border-gray-100">
              <i class="fas fa-camera text-xl"></i>
            </div>
            <span class="text-xs text-gray-500">拍摄</span>
          </div>
          <div class="flex flex-col items-center gap-2 cursor-pointer active:opacity-70">
            <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#bd3c44] shadow-sm border border-gray-100">
              <i class="fas fa-paper-plane text-xl"></i>
            </div>
            <span class="text-xs text-gray-500">转账</span>
          </div>
          <div class="flex flex-col items-center gap-2 cursor-pointer active:opacity-70">
            <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-orange-500 shadow-sm border border-gray-100">
              <i class="fas fa-envelope text-xl"></i>
            </div>
            <span class="text-xs text-gray-500">红包</span>
          </div>
          <div class="flex flex-col items-center gap-2 cursor-pointer active:opacity-70">
            <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#D4B06A] shadow-sm border border-gray-100">
              <i class="fas fa-user-plus text-xl"></i>
            </div>
            <span class="text-xs text-gray-500">邀请</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, watch, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import imService from '@/services/im.js'
import { useUserStore } from '@/stores/userStore'
import { useIM } from '@/composables/useIM'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

// ========== 【用户状态管理】从 userStore 读取用户信息 ==========
// 从 userStore 获取用户信息
const currentUserId = ref(userStore.userId.value || '')
const token = ref(userStore.token.value || '')

// ========== 【IM 连接管理】使用统一的 useIM hook ==========
const { ensureConnected } = useIM()
const targetUserId = ref(route.query.targetUserId || route.params.id || 'user002')
const chatName = ref(route.query.name || '王金主 (上级)')
const currentUserAvatar = ref('/default-avatar.png')
const targetUserAvatar = ref('/default-avatar.png')

// 聊天信息
const chatInfo = ref({
  name: chatName.value,
  status: '在线'
})

// 消息列表（初始假数据，匹配 HTML）
const messageList = ref([
  {
    type: 'time',
    content: '昨天 14:23'
  },
  {
    type: 'text',
    isSelf: false,
    content: '你好，关于昨天说的团队扶持政策，我已经发给你了，记得查看一下。',
      avatar: '/default-avatar.png'
  },
  {
    type: 'text',
    isSelf: true,
    content: '收到，我现在就去看看，谢谢老大！🙏',
      avatar: '/default-avatar.png'
  },
  {
    type: 'time',
    content: '15:05'
  },
  {
    type: 'transfer',
    isSelf: false,
    amount: '8,880.00',
    title: '会员补贴转账',
    subtitle: '爱国心·会员专属补贴',
      avatar: '/default-avatar.png'
  },
  {
    type: 'voice',
    isSelf: true,
    duration: '12',
      avatar: '/default-avatar.png'
  }
])

// 连接状态
const connectionStatus = ref('disconnected') // disconnected, connecting, connected

// 输入相关
const inputText = ref('')
const inputRef = ref(null)
const showSendBtn = computed(() => inputText.value.trim().length > 0)

// 更多面板
const morePanelRef = ref(null)
const isPanelOpen = ref(false)

// 容器引用（用于滚动）
const chatContainerRef = ref(null)

// 处理输入
const handleInput = () => {
  // 自动调整高度
  if (inputRef.value) {
    inputRef.value.style.height = 'auto'
    inputRef.value.style.height = inputRef.value.scrollHeight + 'px'
  }
}

// 切换更多面板
const toggleMorePanel = () => {
  if (isPanelOpen.value) {
    // 关闭面板
    if (morePanelRef.value) {
      morePanelRef.value.style.height = '0px'
      morePanelRef.value.classList.add('hidden')
    }
    isPanelOpen.value = false
  } else {
    // 打开面板（延时让动画生效）
    isPanelOpen.value = true
    nextTick(() => {
      if (morePanelRef.value) {
        morePanelRef.value.classList.remove('hidden')
        setTimeout(() => {
          if (morePanelRef.value) {
            morePanelRef.value.style.height = '240px'
            scrollToBottom()
          }
        }, 10)
      }
    })
  }
}

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    if (chatContainerRef.value) {
      chatContainerRef.value.scrollTop = chatContainerRef.value.scrollHeight
    }
  })
}

// 格式化时间显示
const formatMessageTime = (timestamp) => {
  if (!timestamp) return ''
  
  const now = Date.now()
  const msgDate = new Date(timestamp)
  const nowDate = new Date(now)
  
  const today = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate())
  const msgDay = new Date(msgDate.getFullYear(), msgDate.getMonth(), msgDate.getDate())
  
  const diffDays = Math.floor((today - msgDay) / (1000 * 60 * 60 * 24))
  
  const hours = msgDate.getHours().toString().padStart(2, '0')
  const minutes = msgDate.getMinutes().toString().padStart(2, '0')
  
  if (diffDays === 0) {
    // 今天
    return `${hours}:${minutes}`
  } else if (diffDays === 1) {
    // 昨天
    return `昨天 ${hours}:${minutes}`
  } else if (diffDays < 7) {
    // 一周内
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    return `${weekdays[msgDate.getDay()]} ${hours}:${minutes}`
  } else {
    // 更早
    const month = (msgDate.getMonth() + 1).toString().padStart(2, '0')
    const day = msgDate.getDate().toString().padStart(2, '0')
    return `${month}-${day} ${hours}:${minutes}`
  }
}

// 检查是否需要显示时间分隔
const shouldShowTimeSeparator = (currentMsg, prevMsg) => {
  if (!prevMsg) return true
  
  // 如果上一条是时间分隔，当前不是，则显示
  if (prevMsg.type === 'time') return false
  
  // 如果两条消息时间间隔超过 5 分钟，显示时间
  const currentTime = currentMsg.timestamp || currentMsg.sentTime || Date.now()
  const prevTime = prevMsg.timestamp || prevMsg.sentTime || 0
  const diffMinutes = (currentTime - prevTime) / (1000 * 60)
  
  return diffMinutes > 5
}

// 将 SDK 消息转换为 UI 消息格式
const convertSDKMessageToUI = (sdkMessage) => {
  const senderId = sdkMessage.sender?.id || sdkMessage.senderUserId || ''
  const isSelf = senderId === currentUserId.value
  const timestamp = sdkMessage.sentTime || sdkMessage.timestamp || Date.now()
  
  // 获取消息内容
  const content = sdkMessage.content?.content || sdkMessage.content || ''
  
  // 获取发送者头像
  const avatar = isSelf ? currentUserAvatar.value : targetUserAvatar.value
  
  return {
    type: 'text',
    isSelf,
    content,
    avatar,
    timestamp,
    senderId,
    sdkMessage // 保留原始 SDK 消息对象
  }
}

// 添加消息到列表（带时间分隔）
const addMessageToList = (uiMessage) => {
  // 检查是否需要添加时间分隔
  const lastMessage = messageList.value[messageList.value.length - 1]
  if (shouldShowTimeSeparator(uiMessage, lastMessage)) {
    const timeText = formatMessageTime(uiMessage.timestamp)
    messageList.value.push({
      type: 'time',
      content: timeText,
      timestamp: uiMessage.timestamp
    })
  }
  
  // 添加消息
  messageList.value.push(uiMessage)
  
  // 滚动到底部
  scrollToBottom()
}

// 发送消息
const sendMessage = async () => {
  const text = inputText.value.trim()
  if (!text) return

  // 先添加到 UI（乐观更新）
  const optimisticMessage = {
    type: 'text',
    isSelf: true,
    content: text,
    avatar: currentUserAvatar.value,
    timestamp: Date.now(),
    senderId: currentUserId.value,
    pending: true // 标记为待确认
  }
  const messageIndex = messageList.value.length
  addMessageToList(optimisticMessage)

  // 清空输入框
  inputText.value = ''
  if (inputRef.value) {
    inputRef.value.style.height = 'auto'
  }

  // 关闭面板
  if (isPanelOpen.value) {
    toggleMorePanel()
  }

  try {
    // 如果已连接，调用 SDK 发送消息
    if (imService.getConnectionStatus()) {
      await imService.sendMessage(targetUserId.value, text)
      
      // 发送成功，移除 pending 标记
      const sentMsg = messageList.value[messageIndex]
      if (sentMsg && sentMsg.pending) {
        sentMsg.pending = false
      }
    } else {
      // 未连接时，模拟发送成功（移除 pending 标记）
      const sentMsg = messageList.value[messageIndex]
      if (sentMsg && sentMsg.pending) {
        sentMsg.pending = false
      }
      
      // 模拟回复（匹配 HTML 行为）
      setTimeout(() => {
        receiveMockMessage()
      }, 1000)
    }
  } catch (error) {
    console.error('发送消息失败:', error)
    
    // 移除失败的消息（根据索引移除）
    if (messageList.value[messageIndex] && messageList.value[messageIndex].pending) {
      messageList.value.splice(messageIndex, 1)
      // 如果移除消息后，上一条是时间分隔，且这是最后一条消息，也移除时间分隔
      if (messageIndex > 0) {
        const prevMsg = messageList.value[messageIndex - 1]
        if (prevMsg && prevMsg.type === 'time' && messageIndex >= messageList.value.length) {
          messageList.value.splice(messageIndex - 1, 1)
        }
      }
    }
    
    alert('发送失败: ' + (error?.message || error || '未知错误'))
  }
}

// 模拟接收消息（用于演示）
const receiveMockMessage = () => {
  const mockMessage = {
    type: 'text',
    isSelf: false,
    content: '好的，收到！',
    avatar: targetUserAvatar.value,
    timestamp: Date.now()
  }
  addMessageToList(mockMessage)
}

// 取消监听的函数
let unsubscribeMessage = null
let unsubscribeConnected = null
let unsubscribeDisconnected = null
let unsubscribeError = null

// ========== 【IM 连接初始化】设置消息监听 ==========
const initIMListeners = () => {
  // 设置消息监听（避免重复监听）
  if (!unsubscribeMessage) {
    unsubscribeMessage = imService.onMessage((message) => {
      // 只处理当前会话的消息
      const conversationId = message.conversationId || message.conversation?.id
      if (conversationId === targetUserId.value) {
        const uiMessage = convertSDKMessageToUI(message)
        addMessageToList(uiMessage)
      }
    })

    unsubscribeConnected = imService.onConnected((data) => {
      connectionStatus.value = 'connected'
      chatInfo.value.status = '在线'
      console.log('IM 连接成功:', data)
    })

    unsubscribeDisconnected = imService.onDisconnected(() => {
      connectionStatus.value = 'disconnected'
      chatInfo.value.status = '离线'
      console.log('IM 连接断开')
    })

    unsubscribeError = imService.onError((error) => {
      console.error('IM 错误:', error)
      if (error.type === 'connect') {
        connectionStatus.value = 'disconnected'
        chatInfo.value.status = '连接失败'
        alert('连接失败: ' + error.error)
      }
    })
  }

  // 更新初始连接状态
  if (imService.getConnectionStatus()) {
    connectionStatus.value = 'connected'
    chatInfo.value.status = '在线'
  }
}

// 组件挂载后初始化
onMounted(async () => {
  // 1. 确保 IM 已连接
  try {
    await ensureConnected()
    // 更新连接状态显示
    connectionStatus.value = 'connected'
    chatInfo.value.status = '在线'
  } catch (error) {
    console.error('IM 连接失败:', error)
    connectionStatus.value = 'disconnected'
    chatInfo.value.status = '连接失败'
    // 如果连接失败（例如未登录），跳转到登录页
    router.replace('/login')
    return
  }

  // 2. 设置消息监听
  initIMListeners()
  
  // 3. 滚动到底部
  scrollToBottom()
})

// 组件卸载时清理
onUnmounted(() => {
  // 取消所有事件监听
  if (unsubscribeMessage) unsubscribeMessage()
  if (unsubscribeConnected) unsubscribeConnected()
  if (unsubscribeDisconnected) unsubscribeDisconnected()
  if (unsubscribeError) unsubscribeError()
  
  // 注意：这里不断开连接，因为可能其他组件也需要使用
  // 如果需要断开，可以调用: imService.disconnect()
})
</script>

