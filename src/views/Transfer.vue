<template>
  <div class="bg-[#F5F7FA] font-[-apple-system,'SF Pro Text',Helvetica,Arial,sans-serif] min-h-screen relative [-webkit-tap-highlight-color:transparent] pb-[env(safe-area-inset-bottom)]">
    
    <!-- 头部背景 -->
    <div class="absolute top-0 left-0 w-full h-[260px] bg-gradient-to-br from-[#c52e37] to-[#c52e37] rounded-b-[40px] z-0"></div>

    <!-- 顶部导航栏 -->
    <header class="relative z-10 px-4 pt-4 mb-6 flex justify-between items-center text-white">
      <button 
        @click="$router.back()"
        class="w-8 h-8 flex items-center justify-center bg-white/10 rounded-full backdrop-blur-md active:bg-white/20"
      >
        <i class="fas fa-chevron-left"></i>
      </button>
      <div class="text-[17px] font-semibold">会员转账</div>
      <div class="w-8"></div>
    </header>

    <main class="relative z-10 px-4">
      
      <!-- 转账表单卡片 -->
      <div class="bg-white rounded-2xl shadow-[0_12px_32px_-8px_rgba(235,60,49,0.2)] p-6 overflow-hidden relative">
        
        <!-- 收款人输入 -->
        <div class="mb-6">
          <label class="text-xs font-bold text-gray-400 mb-2 block uppercase tracking-wider">
            Recipient
          </label>
          <div class="flex items-center border-b border-gray-100 pb-2">
            <div class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mr-3">
              <i class="fas fa-user text-xs"></i>
            </div>
            <input 
              v-model="recipientUID"
              type="text" 
              class="flex-1 outline-none font-bold text-gray-800 text-lg placeholder-gray-300"
              :style="{ fontFamily: 'DIN Alternate, Roboto Mono, monospace' }"
              placeholder="输入对方 UID"
            >
            <i class="fas fa-address-book text-gray-400 text-lg p-2"></i>
          </div>
        </div>

        <!-- 资产类型选择 -->
        <div class="mb-6">
          <label class="text-xs font-bold text-gray-400 mb-3 block uppercase tracking-wider">
            Asset Type
          </label>
          <div class="grid grid-cols-2 gap-3">
            <!-- 金豆钱包 -->
            <div 
              @click="switchAsset('bean')"
              :class="['asset-card relative border-2 rounded-xl p-3 flex items-center gap-3 cursor-pointer transition-all', 
                       currentAsset === 'bean' ? 'border-[#c52e37] bg-red-50' : 'border-transparent bg-gray-50 hover:bg-gray-100']"
            >
              <div 
                :class="['w-8 h-8 rounded-full flex items-center justify-center shadow-sm', 
                         currentAsset === 'bean' ? 'bg-[#c52e37] text-white' : 'bg-white text-[#D4B06A] border border-gray-100']"
              >
                <i class="fas fa-coins text-xs"></i>
              </div>
              <div>
                <div class="text-xs font-bold text-gray-600">金豆钱包</div>
                <div class="text-[10px] text-gray-400">免手续费</div>
              </div>
              <div 
                v-if="currentAsset === 'bean'"
                class="absolute top-0 right-0 w-4 h-4 bg-[#c52e37] rounded-bl-lg flex items-center justify-center"
              >
                <i class="fas fa-check text-[8px] text-white"></i>
              </div>
            </div>

            <!-- 余额钱包 -->
            <div 
              @click="switchAsset('balance')"
              :class="['asset-card relative border-2 rounded-xl p-3 flex items-center gap-3 cursor-pointer transition-all', 
                       currentAsset === 'balance' ? 'border-[#c52e37] bg-red-50' : 'border-transparent bg-gray-50 hover:bg-gray-100']"
            >
              <div 
                :class="['w-8 h-8 rounded-full flex items-center justify-center shadow-sm', 
                         currentAsset === 'balance' ? 'bg-[#c52e37] text-white' : 'bg-white text-[#D4B06A] border border-gray-100']"
              >
                <i class="fas fa-wallet text-xs"></i>
              </div>
              <div>
                <div class="text-xs font-bold text-gray-600">余额钱包</div>
                <div class="text-[10px] text-gray-400">实时到账</div>
              </div>
              <div 
                v-if="currentAsset === 'balance'"
                class="absolute top-0 right-0 w-4 h-4 bg-[#c52e37] rounded-bl-lg flex items-center justify-center"
              >
                <i class="fas fa-check text-[8px] text-white"></i>
              </div>
            </div>
          </div>
        </div>

        <!-- 转账金额 -->
        <div class="mb-8">
          <label class="text-xs font-bold text-gray-400 mb-2 block uppercase tracking-wider">
            Amount
          </label>
          <div 
            :class="['relative flex items-end border-b-2 pb-2 transition-colors', 
                     amountInputFocused ? 'border-[#c52e37]' : 'border-gray-100']"
          >
            <span 
              class="text-3xl font-bold text-gray-800 mr-2 transition-all"
              :style="{ fontFamily: 'DIN Alternate, Roboto Mono, monospace' }"
            >
              {{ assetData[currentAsset].icon }}
            </span>
            <input 
              v-model.number="amount"
              @focus="amountInputFocused = true"
              @blur="amountInputFocused = false"
              type="number" 
              class="flex-1 outline-none font-bold text-4xl text-gray-800 placeholder-gray-200"
              :style="{ fontFamily: 'DIN Alternate, Roboto Mono, monospace' }"
              placeholder="0"
            >
            <span 
              class="text-sm font-bold text-gray-500 mb-1.5 ml-2 transition-all"
              :style="{ fontFamily: 'DIN Alternate, Roboto Mono, monospace' }"
            >
              {{ assetData[currentAsset].unit }}
            </span>
          </div>
          
          <div class="flex justify-between mt-2 text-xs">
            <span class="text-gray-400">
              可用余额: 
              <span 
                class="font-bold text-[#1F1F1F]"
                :style="{ fontFamily: 'DIN Alternate, Roboto Mono, monospace' }"
              >
                {{ assetData[currentAsset].balance }}
              </span>
            </span>
            <span 
              @click="transferAll"
              class="text-[#c52e37] font-bold cursor-pointer"
            >
              全部转出
            </span>
          </div>
        </div>

        <!-- 确认转账按钮 -->
        <button 
          @click="showPayModal"
          class="w-full bg-[#1F1F1F] text-[#D4B06A] py-4 rounded-xl font-bold text-base shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <span>确认转账</span>
          <i class="fas fa-arrow-right text-xs"></i>
        </button>

      </div>
      
      <!-- 底部安全提示 -->
      <div class="text-center mt-6 text-xs text-black/20" :style="{ fontFamily: 'DIN Alternate, Roboto Mono, monospace' }">
        Secure Transfer System Encrypted
      </div>
    </main>

    <!-- 支付密码弹窗 -->
    <transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="showPayModalFlag"
        class="fixed inset-0 z-50"
      >
        <!-- 背景遮罩 -->
        <div 
          @click="hidePayModal"
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
        ></div>
        
        <!-- 弹窗内容 -->
        <transition
          enter-active-class="transition-transform duration-300 ease-out"
          enter-from-class="translate-y-full"
          enter-to-class="translate-y-0"
          leave-active-class="transition-transform duration-300 ease-in"
          leave-from-class="translate-y-0"
          leave-to-class="translate-y-full"
        >
          <div 
            v-if="showPayModalFlag"
            class="absolute bottom-0 left-0 w-full bg-[#F5F5F7] rounded-t-2xl pb-[env(safe-area-inset-bottom)]"
          >
            
            <!-- 弹窗头部 -->
            <div class="relative bg-white rounded-t-2xl border-b border-gray-100 p-4 text-center">
              <div class="text-lg font-bold text-gray-800">请输入支付密码</div>
              <div class="w-8 h-1 bg-gray-200 rounded-full mx-auto mt-2"></div>
              <div 
                @click="hidePayModal"
                class="absolute left-4 top-4 text-2xl text-gray-400 cursor-pointer"
              >
                ×
              </div>
            </div>

            <!-- 密码输入区域 -->
            <div class="bg-white p-6 pb-8 text-center">
              <div class="text-sm text-gray-500 mb-2">
                转账给 <span class="font-bold text-gray-800">UID:{{ recipientUID || '8829' }}</span>
              </div>
              <div 
                class="text-4xl font-bold text-[#1F1F1F] mb-8"
                :style="{ fontFamily: 'DIN Alternate, Roboto Mono, monospace' }"
              >
                <span>{{ assetData[currentAsset].icon }}</span> 
                <span>{{ amount || '0' }}</span>
              </div>

              <!-- 密码圆点 -->
              <div class="flex justify-center gap-2 mb-4">
                <div 
                  v-for="i in 6"
                  :key="i"
                  class="w-12 h-12 bg-white border border-gray-300 rounded-lg flex items-center justify-center shadow-inner"
                >
                  <div 
                    :class="['w-2.5 h-2.5 bg-black rounded-full transition-all duration-100', 
                             password.length >= i ? 'opacity-100 scale-100' : 'opacity-0 scale-50']"
                  ></div>
                </div>
              </div>
              
              <!-- 忘记密码 -->
              <div class="text-right text-xs text-blue-600 font-bold pr-6 cursor-pointer">
                忘记密码?
              </div>
            </div>

            <!-- 数字键盘 -->
            <div class="grid grid-cols-3 gap-[1px] bg-gray-200 pt-[1px]">
              <div 
                v-for="num in 9"
                :key="num"
                @click="pressKey(num)"
                class="bg-white p-5 text-center text-2xl font-bold text-gray-800 cursor-pointer active:bg-gray-100"
              >
                {{ num }}
              </div>
              <div class="bg-[#ebedf0] p-5"></div>
              <div 
                @click="pressKey(0)"
                class="bg-white p-5 text-center text-2xl font-bold text-gray-800 cursor-pointer active:bg-gray-100"
              >
                0
              </div>
              <div 
                @click="deleteKey"
                class="bg-[#ebedf0] p-5 text-center flex items-center justify-center cursor-pointer active:bg-white"
              >
                <i class="fas fa-backspace text-xl text-gray-600"></i>
              </div>
            </div>

          </div>
        </transition>
      </div>
    </transition>

    <!-- Toast -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div 
        v-if="toastMessage"
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-2.5 rounded-full text-sm z-[100] shadow-lg backdrop-blur-sm"
      >
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 收款人UID
const recipientUID = ref('')

// 当前资产类型
const currentAsset = ref('bean') // 'bean' or 'balance'

// 转账金额
const amount = ref(null)

// 金额输入框焦点状态
const amountInputFocused = ref(false)

// 支付密码弹窗显示状态
const showPayModalFlag = ref(false)

// 支付密码
const password = ref([])

// Toast消息
const toastMessage = ref('')

// 资产数据
const assetData = reactive({
  bean: {
    icon: '🫘',
    unit: '个',
    balance: '1,200',
  },
  balance: {
    icon: '¥',
    unit: '元',
    balance: '8,880.00',
  }
})

// 切换资产类型
const switchAsset = (type) => {
  currentAsset.value = type
}

// 全部转出
const transferAll = () => {
  const balance = assetData[currentAsset.value].balance.replace(/,/g, '')
  amount.value = parseFloat(balance)
  showToast('已填入全部余额')
}

// 显示支付密码弹窗
const showPayModal = () => {
  if (!amount.value || amount.value <= 0) {
    showToast('请输入转账数量')
    return
  }
  
  if (!recipientUID.value) {
    showToast('请输入收款人UID')
    return
  }

  showPayModalFlag.value = true
  password.value = []
}

// 隐藏支付密码弹窗
const hidePayModal = () => {
  showPayModalFlag.value = false
  password.value = []
}

// 输入数字
const pressKey = (num) => {
  if (password.value.length < 6) {
    password.value.push(num)
    
    // 密码输完自动提交
    if (password.value.length === 6) {
      setTimeout(() => {
        hidePayModal()
        showToast('支付成功！')
        // TODO: 调用支付API，成功后跳转或刷新
        // 重置表单
        amount.value = null
        recipientUID.value = ''
      }, 300)
    }
  }
}

// 删除数字
const deleteKey = () => {
  if (password.value.length > 0) {
    password.value.pop()
  }
}

// 显示Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 1500)
}
</script>

