<template>
  <div class="bg-gray-800 min-h-screen">
    
    <!-- 测试按钮 -->
    <div class="p-10 text-center">
      <button 
        @click="openRedPacketModal"
        class="px-6 py-3 bg-[#FA9D3B] text-white rounded-lg font-bold shadow-lg"
      >
        模拟点击聊天中的红包
      </button>
    </div>

    <!-- 红包弹窗 -->
    <transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="showModal"
        class="fixed inset-0 z-[100] flex items-center justify-center"
      >
        <!-- 背景遮罩 -->
        <div 
          @click="closeRedPacket"
          class="absolute inset-0 bg-black/80 backdrop-blur-sm"
        ></div>

        <!-- 红包卡片 -->
        <div 
          class="relative w-[320px] h-[480px] bg-[#B01F12] rounded-2xl overflow-hidden shadow-2xl"
          :style="{ backgroundImage: `url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239e1a0d' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')` }"
        >
          <!-- 关闭状态 -->
          <transition
            enter-active-class="transition-opacity duration-500"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition-opacity duration-300"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <div 
              v-if="!isOpened"
              class="absolute inset-0 flex flex-col items-center"
            >
              <!-- 红包弧线背景 -->
              <div class="absolute w-[150%] h-full bg-[#CF2414] rounded-full -top-[60%] -left-[25%] shadow-[0_4px_20px_rgba(0,0,0,0.2)] z-10 flex flex-col items-center justify-end pb-16">
                <div class="flex flex-col items-center gap-2 relative z-20 translate-y-10">
                  <div class="w-12 h-12 rounded-full p-0.5 bg-[#F2D083]">
                    <img 
                      :src="redPacketInfo.avatar" 
                      class="w-full h-full rounded-full border-2 border-[#CF2414]"
                    >
                  </div>
                  <div class="text-[#F2D083] font-bold text-base">{{ redPacketInfo.sender }}的红包</div>
                  <div class="text-white/80 text-sm tracking-wide mt-1">{{ redPacketInfo.wishes }}</div>
                </div>
              </div>

              <!-- 支付宝图标 -->
              <div class="absolute bottom-10 text-[#F2D083]/30 text-6xl opacity-50">
                <i class="fab fa-alipay"></i>
              </div>
              
              <!-- 底部提示 -->
              <div class="absolute bottom-4 text-white/40 text-[10px]">
                爱国心 · 资金安全保障中
              </div>

              <!-- "開" 按钮 -->
              <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 mt-16">
                <button 
                  @click="openMoney"
                  :style="isOpening ? { animation: 'spinY 1s infinite linear' } : {}"
                  :class="['w-24 h-24 rounded-full bg-[#F2D083] border-4 border-[#FDF3DC] shadow-[0_8px_20px_rgba(0,0,0,0.3)] flex items-center justify-center active:scale-95 transition-transform group']"
                >
                  <span class="text-[#CF2414] font-bold text-4xl font-serif group-hover:scale-110 transition-transform">開</span>
                </button>
              </div>
              
              <!-- 关闭按钮 -->
              <div 
                @click="closeRedPacket"
                class="absolute top-4 left-4 text-white/50 text-xl cursor-pointer p-2 z-50"
              >
                <i class="fas fa-times"></i>
              </div>
            </div>
          </transition>

          <!-- 打开状态 -->
          <transition
            enter-active-class="transition-opacity duration-500"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition-opacity duration-300"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <div 
              v-if="isOpened"
              class="absolute inset-0 bg-[#F5F5F5] flex flex-col items-center pt-20"
            >
              <!-- 顶部红色弧线 -->
              <div class="absolute top-0 w-full h-16 bg-[#CF2414] rounded-b-[50%] scale-x-150"></div>
              
              <!-- 关闭按钮 -->
              <div 
                @click="closeRedPacket"
                class="absolute top-4 left-4 text-white/80 text-xl cursor-pointer p-2 z-50"
              >
                <i class="fas fa-times"></i>
              </div>

              <div class="relative z-10 flex flex-col items-center w-full px-6">
                
                <!-- 发送者信息 -->
                <div class="flex items-center gap-2 mb-2">
                  <img 
                    :src="redPacketInfo.avatar" 
                    class="w-6 h-6 rounded-full"
                  >
                  <span class="text-gray-500 text-xs font-bold">{{ redPacketInfo.sender }}的红包</span>
                </div>
                <div class="text-gray-400 text-xs mb-8">{{ redPacketInfo.wishes }}</div>

                <!-- 金额显示 -->
                <div class="text-[#CF2414] text-5xl font-bold mb-2 flex items-baseline gap-1" style="font-family: 'DIN Alternate', 'Helvetica Neue Bold', sans-serif;">
                  {{ redPacketInfo.amount }} <span class="text-base text-gray-800 font-normal">元</span>
                </div>

                <!-- 存入提示 -->
                <div class="text-[#D4B06A] text-xs font-medium mb-12 cursor-pointer">
                  已存入余额，可直接提现 >
                </div>

                <!-- 领取详情 -->
                <div class="w-full border-t border-gray-200 pt-6">
                  <div class="flex justify-between items-center text-xs text-gray-400 mb-2">
                    <span>领取详情</span>
                    <span>{{ receiveDetails.length }}/{{ redPacketInfo.totalCount }}个</span>
                  </div>
                  <div 
                    v-for="detail in receiveDetails"
                    :key="detail.id"
                    class="flex items-center justify-between py-2"
                  >
                    <div class="flex items-center gap-2">
                      <img 
                        :src="detail.avatar" 
                        class="w-8 h-8 rounded-full bg-gray-200"
                      >
                      <div>
                        <div class="text-gray-800 font-bold text-sm">{{ detail.name }}</div>
                        <div class="text-gray-400 text-[10px]">{{ detail.time }}</div>
                      </div>
                    </div>
                    <div class="text-gray-800 font-bold text-sm">{{ detail.amount }}元</div>
                  </div>
                </div>
              </div>

              <!-- 查看记录 -->
              <div 
                @click="viewRecords"
                class="absolute bottom-4 text-blue-600 text-xs cursor-pointer"
              >
                查看我的红包记录
              </div>
            </div>
          </transition>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 弹窗显示状态
const showModal = ref(false)

// 红包是否已打开
const isOpened = ref(false)

// 是否正在打开（旋转动画）
const isOpening = ref(false)

// 红包信息
const redPacketInfo = ref({
  sender: '王金主',
  avatar: '/default-avatar.png',
  wishes: '恭喜发财，大吉大利',
  amount: '88.88',
  totalCount: 1
})

// 领取详情
const receiveDetails = ref([
  {
    id: 1,
    name: '我',
    avatar: '/default-avatar.png',
    amount: '88.88',
    time: '14:25'
  }
])

// 打开红包弹窗
const openRedPacketModal = () => {
  // 重置状态
  isOpened.value = false
  isOpening.value = false
  showModal.value = true
}

// 关闭红包弹窗
const closeRedPacket = () => {
  showModal.value = false
  // 延迟重置状态，等待动画完成
  setTimeout(() => {
    isOpened.value = false
    isOpening.value = false
  }, 300)
}

// 点击"開"按钮
const openMoney = () => {
  // 开始旋转动画
  isOpening.value = true

  // 模拟网络请求延迟
  setTimeout(() => {
    // 切换界面
    isOpening.value = false
    isOpened.value = true
  }, 800) // 旋转 0.8秒后打开
}

// 查看红包记录
const viewRecords = () => {
  // TODO: 跳转到红包记录页面
  console.log('查看红包记录')
  closeRedPacket()
}

// 在组件挂载时注入 CSS 动画（因为 Tailwind 不支持 rotateY 动画）
onMounted(() => {
  if (!document.getElementById('red-packet-spin-animation')) {
    const style = document.createElement('style')
    style.id = 'red-packet-spin-animation'
    style.textContent = `
      @keyframes spinY {
        0% { transform: rotateY(0deg); }
        100% { transform: rotateY(360deg); }
      }
    `
    document.head.appendChild(style)
  }
})
</script>

