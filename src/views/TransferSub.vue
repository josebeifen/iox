<template>
  <div class="relative min-h-screen bg-[#F5F7FA] font-[-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif] [-webkit-tap-highlight-color:transparent] pb-[env(safe-area-inset-bottom)] w-screen overflow-x-hidden flex flex-col h-screen">
    
    <!-- 1. 背景层 -->
    <div class="absolute top-0 left-0 w-full h-[260px] bg-gradient-to-br from-[#C93830] via-[#A62F28] to-[#F5F7FA] rounded-b-[40px] z-0 overflow-hidden">
      <div class="absolute w-72 h-72 -top-20 -right-20 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]"></div>
      <div class="absolute w-40 h-40 top-20 -left-10 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]"></div>
    </div>

    <!-- 2. 顶部导航 -->
    <header class="relative z-20 px-5 pt-[max(12px,env(safe-area-inset-top))] flex justify-between items-center mb-6 text-white shrink-0">
      <button 
        @click="$router.back()"
        class="w-9 h-9 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full shadow-sm active:bg-white/20 transition-colors border border-white/20"
      >
        <i class="fas fa-chevron-left text-sm"></i>
      </button>
      <div class="text-lg font-bold tracking-wide">会员转账</div>
      <button 
        @click="openRecordSheet"
        class="w-9 h-9 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full shadow-sm active:bg-white/20 transition-colors border border-white/20"
      >
        <i class="fas fa-file-invoice text-sm"></i>
      </button>
    </header>

    <!-- 3. 主内容区域 -->
    <main class="relative z-10 px-4 flex-1 overflow-y-auto pb-8 [-webkit-scrollbar:display:none] [scrollbar-width:none]">
      
      <div class="bg-white rounded-3xl p-6 shadow-[0_8px_24px_-6px_rgba(180,51,64,0.2)] relative overflow-hidden">
        
        <!-- 1. 接收人 -->
        <div class="mb-6">
          <label class="text-xs font-bold text-gray-400 mb-2.5 block uppercase tracking-wider pl-1">接收人</label>
          <div 
            :class="['flex items-center border-b pb-3 transition-colors', 
                     receiverFocused ? 'border-[#b43340]' : 'border-gray-100']"
          >
            <div 
              :class="['w-9 h-9 rounded-full flex items-center justify-center mr-3 border transition-all', 
                       receiverFocused 
                         ? 'border-[#b43340]/30 bg-red-50 text-[#b43340]' 
                         : 'bg-gray-50 text-gray-400 border-gray-100']"
            >
              <i class="fas fa-user text-sm"></i>
            </div>
            <input 
              v-model="receiver"
              @focus="receiverFocused = true"
              @blur="receiverFocused = false"
              type="text" 
              class="flex-1 outline-none font-bold text-gray-800 text-[17px] placeholder-gray-300 bg-transparent font-['DIN Alternate','Roboto',Arial,sans-serif] tracking-wide" 
              placeholder="输入对方 UID / 手机号"
            >
            <button class="w-9 h-9 flex items-center justify-center active:bg-gray-50 rounded-full transition-colors text-gray-400 hover:text-[#b43340]">
              <i class="far fa-address-book text-lg"></i>
            </button>
          </div>
        </div>

        <!-- 2. 资产类型选择 -->
        <div class="mb-8">
          <label class="text-xs font-bold text-gray-400 mb-3 block uppercase tracking-wider pl-1">选择转账资产</label>
          <div class="grid grid-cols-2 gap-3">
            <!-- 选项 1: 金豆 -->
            <div 
              @click="switchAsset('bean')"
              :class="['relative border-2 rounded-2xl p-3 flex items-center gap-3 cursor-pointer transition-all active:scale-[0.98]', 
                       currentAsset === 'bean' 
                         ? 'border-[#b43340] bg-[#FFF5F5]' 
                         : 'border-transparent bg-gray-50 hover:bg-gray-100']"
            >
              <div 
                :class="['w-10 h-10 rounded-full flex items-center justify-center shadow-sm shrink-0', 
                         currentAsset === 'bean' ? 'bg-[#b43340] text-white' : 'bg-white text-[#D4B06A] border border-gray-100']"
              >
                <i class="fas fa-coins text-sm"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div 
                  :class="['text-[13px] font-bold', 
                           currentAsset === 'bean' ? 'text-[#1A1A1A]' : 'text-gray-500']"
                >金豆钱包</div>
                <div 
                  :class="['text-[10px]', 
                           currentAsset === 'bean' ? 'text-[#C93830] opacity-80' : 'text-gray-400']"
                >{{ currentAsset === 'bean' ? '免手续费' : '实时到账' }}</div>
              </div>
              <!-- 对勾 -->
              <div 
                v-if="currentAsset === 'bean'"
                class="absolute top-0 right-0 w-5 h-5 bg-[#b43340] rounded-bl-xl rounded-tr-lg flex items-center justify-center"
              >
                <i class="fas fa-check text-[10px] text-white"></i>
              </div>
            </div>

            <!-- 选项 2: 余额 -->
            <div 
              @click="switchAsset('balance')"
              :class="['relative border-2 rounded-2xl p-3 flex items-center gap-3 cursor-pointer transition-all active:scale-[0.98]', 
                       currentAsset === 'balance' 
                         ? 'border-[#b43340] bg-[#FFF5F5]' 
                         : 'border-transparent bg-gray-50 hover:bg-gray-100']"
            >
              <div 
                :class="['w-10 h-10 rounded-full flex items-center justify-center shadow-sm shrink-0', 
                         currentAsset === 'balance' ? 'bg-[#b43340] text-white' : 'bg-white text-[#D4B06A] border border-gray-100']"
              >
                <i class="fas fa-wallet text-sm"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div 
                  :class="['text-[13px] font-bold', 
                           currentAsset === 'balance' ? 'text-[#1A1A1A]' : 'text-gray-500']"
                >余额钱包</div>
                <div 
                  :class="['text-[10px]', 
                           currentAsset === 'balance' ? 'text-[#C93830] opacity-80' : 'text-gray-400']"
                >实时到账</div>
              </div>
              <!-- 对勾 -->
              <div 
                v-if="currentAsset === 'balance'"
                class="absolute top-0 right-0 w-5 h-5 bg-[#b43340] rounded-bl-xl rounded-tr-lg flex items-center justify-center"
              >
                <i class="fas fa-check text-[10px] text-white"></i>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. 转账金额 -->
        <div class="mb-10">
          <label class="text-xs font-bold text-gray-400 mb-2 block uppercase tracking-wider pl-1">转账金额</label>
          <div 
            :class="['relative flex items-end border-b-2 pb-2 transition-colors', 
                     amountFocused ? 'border-[#b43340]' : 'border-gray-100']"
          >
            <span class="text-3xl font-bold text-[#1A1A1A] mr-2 transition-all">
              {{ assetData[currentAsset].icon }}
            </span>
            <input 
              v-model.number="amount"
              @focus="amountFocused = true"
              @blur="amountFocused = false"
              @input="checkInput"
              type="number" 
              class="flex-1 outline-none font-bold text-[40px] text-[#1A1A1A] font-['DIN Alternate','Roboto',Arial,sans-serif] placeholder-gray-200 caret-[#b43340] bg-transparent h-12" 
              placeholder="0"
            >
            <span class="text-sm font-bold text-gray-400 mb-2 ml-2 transition-all">
              {{ assetData[currentAsset].unit }}
            </span>
          </div>
          
          <div class="flex justify-between mt-3 text-xs px-1">
            <span class="text-gray-400">
              可用余额: 
              <span class="font-['DIN Alternate','Roboto',Arial,sans-serif] font-bold text-gray-600">
                {{ assetData[currentAsset].balance }}
              </span>
            </span>
            <span 
              @click="fillAll"
              class="text-[#b43340] font-bold cursor-pointer active:opacity-60"
            >全部转出</span>
          </div>
        </div>

        <!-- 确认按钮 -->
        <button 
          @click="showPayModal"
          :disabled="!canSubmit"
          :class="['w-full py-4 rounded-xl font-bold text-[16px] shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2', 
                   canSubmit 
                     ? 'bg-[#1A1A1A] text-[#D4B06A]' 
                     : 'bg-[#1A1A1A] text-[#D4B06A] opacity-50 cursor-not-allowed']"
        >
          <span>确认转账</span>
          <i class="fas fa-arrow-right text-xs"></i>
        </button>

      </div>
      
      <div class="text-center mt-8 text-[10px] text-gray-300 font-['DIN Alternate','Roboto',Arial,sans-serif] tracking-wide flex items-center justify-center gap-1 opacity-60">
        <i class="fas fa-lock"></i> Secure Transfer System Encrypted
      </div>

    </main>

    <!-- ================= 弹窗组件 ================= -->
    <!-- 遮罩层 -->
    <div 
      v-if="showMask"
      @click="closeAllModals"
      class="fixed inset-0 bg-black/60 z-40 transition-opacity duration-300"
    ></div>

    <!-- 转账记录列表 (拉起) -->
    <div 
      :class="['fixed bottom-0 left-0 w-full h-[85vh] bg-[#F5F7FA] rounded-t-[24px] transition-transform duration-300 z-60 flex flex-col pb-[env(safe-area-inset-bottom)]', 
               showRecordSheet ? 'translate-y-0' : 'translate-y-full']"
    >
      <div class="bg-white p-4 text-center border-b border-gray-100 rounded-t-2xl relative shrink-0 z-10">
        <span class="font-bold text-[17px] text-[#1A1A1A]">转账记录</span>
        <div 
          @click="closeRecordSheet"
          class="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 active:bg-gray-100"
        >
          <i class="fas fa-times text-sm"></i>
        </div>
      </div>
      
      <div class="flex-1 overflow-y-auto p-4 space-y-3">
        <!-- 记录 1 -->
        <div 
          @click="showDetail('王金主', '882719', '100.00', '余额', '2025-11-29 12:30:45', 'T202511290001')"
          class="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div class="flex items-center gap-3">
            <img src="https://i.pravatar.cc/150?img=11" class="w-10 h-10 rounded-full border border-gray-100">
            <div>
              <div class="text-[15px] font-bold text-[#1A1A1A] mb-0.5">转给 王金主</div>
              <div class="text-[11px] text-gray-400">今天 12:30</div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-[16px] font-bold font-['DIN Alternate','Roboto',Arial,sans-serif] text-[#1A1A1A]">- 100.00</div>
            <div class="text-[10px] text-gray-400 mt-0.5">余额转账</div>
          </div>
        </div>

        <!-- 记录 2 -->
        <div 
          @click="showDetail('李财务', '665544', '50.00', '金豆', '2025-11-28 09:15:20', 'T202511280002')"
          class="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div class="flex items-center gap-3">
            <img src="https://i.pravatar.cc/150?img=33" class="w-10 h-10 rounded-full border border-gray-100">
            <div>
              <div class="text-[15px] font-bold text-[#1A1A1A] mb-0.5">转给 李财务</div>
              <div class="text-[11px] text-gray-400">昨天 09:15</div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-[16px] font-bold font-['DIN Alternate','Roboto',Arial,sans-serif] text-[#D4B06A]">- 50.00</div>
            <div class="text-[10px] text-gray-400 mt-0.5">金豆转账</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 转账详情弹窗 (Detail Modal) -->
    <div 
      v-if="showDetailModal"
      @click.self="closeDetail"
      :class="['fixed inset-0 z-70 flex items-center justify-center transition-opacity duration-200', 
               showDetailModal ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none']"
    >
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="closeDetail"></div>
      
      <div 
        :class="['bg-white w-[320px] rounded-3xl overflow-hidden relative z-10 shadow-2xl transition-transform duration-200', 
                 showDetailModal ? 'scale-100' : 'scale-90']"
      >
        <!-- 头部状态 -->
        <div class="bg-[#FA9D3B] h-28 flex flex-col items-center justify-center text-white relative overflow-hidden">
          <div class="absolute -bottom-6 -right-6 text-white/10 text-8xl"><i class="fas fa-check-circle"></i></div>
          <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30 mb-2">
            <i class="fas fa-check text-2xl"></i>
          </div>
          <div class="font-bold text-lg">转账成功</div>
        </div>
        
        <div class="p-6">
          <!-- 金额大字 -->
          <div class="text-center mb-8 pb-6 border-b border-dashed border-gray-200">
            <div class="text-xs text-gray-400 mb-1">交易金额</div>
            <div class="text-4xl font-bold font-['DIN Alternate','Roboto',Arial,sans-serif] text-[#1A1A1A]">
              {{ detailData.amount }}
            </div>
          </div>

          <!-- 详细列表 -->
          <div class="space-y-4 text-[13px]">
            <div class="flex justify-between items-center">
              <span class="text-gray-400">收款人</span>
              <div class="flex items-center gap-2">
                <img :src="detailData.avatar" class="w-5 h-5 rounded-full">
                <span class="font-bold text-gray-800">{{ detailData.name }}</span>
              </div>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-400">对方UID</span>
              <span class="font-['DIN Alternate','Roboto',Arial,sans-serif] text-gray-600">{{ detailData.uid }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-400">货币类型</span>
              <span class="text-gray-800 font-medium bg-gray-50 px-2 py-0.5 rounded">{{ detailData.type }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-400">交易时间</span>
              <span class="font-['DIN Alternate','Roboto',Arial,sans-serif] text-gray-600">{{ detailData.time }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-400">交易单号</span>
              <div class="flex items-center gap-1">
                <span class="font-['DIN Alternate','Roboto',Arial,sans-serif] text-xs text-gray-500">{{ detailData.no }}</span>
                <i class="far fa-copy text-xs text-[#b43340] cursor-pointer"></i>
              </div>
            </div>
          </div>

          <button 
            @click="closeDetail"
            class="w-full mt-8 py-3 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 active:bg-gray-50 transition-colors"
          >
            关闭
          </button>
        </div>
      </div>
    </div>

    <!-- 支付密码键盘 -->
    <div 
      :class="['fixed bottom-0 left-0 w-full bg-[#F5F5F7] rounded-t-2xl z-50 transition-transform duration-300 pb-[env(safe-area-inset-bottom)]', 
               showPwdSheet ? 'translate-y-0' : 'translate-y-full']"
    >
      <div class="bg-white p-4 text-center rounded-t-2xl border-b relative">
        <i 
          @click="closePayModal"
          class="fas fa-times absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 p-2 text-xl cursor-pointer hover:text-gray-600 transition-colors"
        ></i>
        <h3 class="font-bold text-gray-800 text-[16px]">请输入支付密码</h3>
      </div>
      <div class="p-8 text-center bg-white">
        <div class="text-sm text-gray-500 mb-2">转账给 UID:{{ receiver || '8829' }}</div>
        <div class="text-[36px] font-bold text-[#1A1A1A] font-['DIN Alternate','Roboto',Arial,sans-serif] mb-8 tracking-tight flex items-center justify-center gap-1">
          <span class="text-2xl text-gray-400">{{ assetData[currentAsset].icon }}</span> 
          <span>{{ amount || '0' }}</span>
        </div>
        <div class="flex justify-center gap-3 mb-4">
          <div 
            v-for="i in 6" 
            :key="i"
            class="w-12 h-12 border rounded-lg flex items-center justify-center bg-gray-50 border-gray-200"
          >
            <div 
              :class="['w-3 h-3 rounded-full bg-black transition-all duration-100', 
                       password.length >= i ? 'opacity-100 scale-100' : 'opacity-0 scale-50']"
            ></div>
          </div>
        </div>
        <div class="text-right text-xs text-blue-600 font-bold pr-2 cursor-pointer">忘记密码?</div>
      </div>
      <div class="grid grid-cols-3 gap-[1px] bg-[#D2D5DB]">
        <div 
          v-for="num in [1,2,3,4,5,6,7,8,9]"
          :key="num"
          @click="inputPwd(num)"
          class="bg-white py-3.5 text-2xl text-center font-medium active:bg-gray-200"
        >{{ num }}</div>
        <div class="bg-[#ebedf0] py-3.5"></div>
        <div 
          @click="inputPwd(0)"
          class="bg-white py-3.5 text-2xl text-center font-medium active:bg-gray-200"
        >0</div>
        <div 
          @click="delPwd"
          class="bg-[#ebedf0] py-3.5 text-center flex items-center justify-center active:bg-white"
        >
          <i class="fas fa-backspace text-xl text-gray-600"></i>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div 
      v-if="toastMessage"
      class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-2.5 rounded-xl text-sm z-[100] shadow-lg text-center font-medium backdrop-blur-sm pointer-events-none transition-opacity"
    >
      {{ toastMessage }}
    </div>

  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 表单数据
const receiver = ref('')
const receiverFocused = ref(false)
const amount = ref(null)
const amountFocused = ref(false)
const currentAsset = ref('bean') // 'bean' | 'balance'

// 资产数据
const assetData = {
  bean: { icon: '🫘', unit: '个', balance: '1,200' },
  balance: { icon: '¥', unit: '元', balance: '8,880.00' }
}

// 弹窗状态
const showMask = ref(false)
const showRecordSheet = ref(false)
const showDetailModal = ref(false)
const showPwdSheet = ref(false)
const password = ref([])

// 详情数据
const detailData = ref({
  name: '',
  uid: '',
  amount: '0.00',
  type: '',
  time: '',
  no: '',
  avatar: ''
})

// Toast
const toastMessage = ref('')

// 计算属性
const canSubmit = computed(() => {
  return amount.value && amount.value > 0 && receiver.value.trim()
})

// 资产切换
const switchAsset = (type) => {
  currentAsset.value = type
  checkInput()
}

// 输入检查
const checkInput = () => {
  // 按钮状态由 canSubmit 计算属性控制
}

// 全部转出
const fillAll = () => {
  if (currentAsset.value === 'bean') {
    amount.value = 1200
  } else {
    amount.value = 8880
  }
  checkInput()
}

// 打开记录列表
const openRecordSheet = () => {
  showMask.value = true
  nextTick(() => {
    showRecordSheet.value = true
  })
}

// 关闭记录列表
const closeRecordSheet = () => {
  showRecordSheet.value = false
  setTimeout(() => {
    showMask.value = false
  }, 300)
}

// 显示详情
const showDetail = (name, uid, amt, type, time, no) => {
  const avatars = { '王金主': 11, '李财务': 33 }
  detailData.value = {
    name,
    uid,
    amount: (type === '余额' ? '¥ ' : '') + amt,
    type,
    time,
    no,
    avatar: `https://i.pravatar.cc/150?img=${avatars[name] || 1}`
  }
  closeRecordSheet()
  nextTick(() => {
    showDetailModal.value = true
  })
}

// 关闭详情
const closeDetail = () => {
  showDetailModal.value = false
}

// 显示支付密码键盘
const showPayModal = () => {
  if (!canSubmit.value) return
  showMask.value = true
  password.value = []
  nextTick(() => {
    showPwdSheet.value = true
  })
}

// 关闭支付密码键盘
const closePayModal = () => {
  showPwdSheet.value = false
  password.value = []
  setTimeout(() => {
    showMask.value = false
  }, 300)
}

// 输入密码
const inputPwd = (n) => {
  if (password.value.length < 6) {
    password.value.push(n)
    if (password.value.length === 6) {
      setTimeout(() => {
        closePayModal()
        showToast('转账成功')
        amount.value = null
        receiver.value = ''
        checkInput()
      }, 300)
    }
  }
}

// 删除密码
const delPwd = () => {
  if (password.value.length > 0) {
    password.value.pop()
  }
}

// 关闭所有弹窗
const closeAllModals = () => {
  closePayModal()
  closeRecordSheet()
  closeDetail()
}

// 显示 Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 2000)
}
</script>


