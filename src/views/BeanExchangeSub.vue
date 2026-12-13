<template>
  <div class="bg-[#F5F7FA] min-h-screen relative flex flex-col">
    
    <!-- 头部背景 -->
    <div class="header-bg absolute top-0 left-0 w-full h-[280px] bg-gradient-to-br from-[#C93830] via-[#A62F28] to-[#F5F7FA] rounded-b-[40px] overflow-hidden z-0">
      <div class="absolute w-72 h-72 -top-20 -right-20 rounded-full border border-white/5 bg-white/5"></div>
      <div class="absolute w-40 h-40 top-20 -left-10 rounded-full border border-white/5 bg-white/5"></div>
    </div>

    <!-- 顶部导航 -->
    <header class="relative z-10 px-5 pt-[max(12px,env(safe-area-inset-top))] flex justify-between items-center mb-6 text-white shrink-0">
      <button 
        @click="$router.back()" 
        class="w-9 h-9 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full shadow-sm active:bg-white/20 transition-colors border border-white/20"
      >
        <i class="fas fa-chevron-left text-sm"></i>
      </button>
      <div class="text-lg font-bold tracking-wide">金豆兑换</div>
      <button 
        @click="openRecordSheet"
        class="w-9 h-9 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full shadow-sm active:bg-white/20 transition-colors border border-white/20 cursor-pointer"
      >
        <i class="fas fa-history text-xs opacity-90"></i>
      </button>
    </header>

    <!-- 主内容区域 -->
    <main class="relative z-10 px-4 flex-1 overflow-y-auto pb-8">
      
      <!-- 兑换模式切换 (Tab) -->
      <div class="bg-white/90 backdrop-blur-md rounded-2xl p-1.5 flex shadow-lg mb-6">
        <div 
          @click="switchMode('beanToRmb')"
          :class="['flex-1 py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300', 
                   currentMode === 'beanToRmb' ? 'bg-[#b43340] text-white shadow-md scale-100' : 'text-gray-500 hover:bg-gray-50']"
        >
          <i class="fas fa-coins text-xs"></i>
          <span :class="['text-sm', currentMode === 'beanToRmb' ? 'font-bold' : 'font-medium']">金豆转余额</span>
        </div>
        <div 
          @click="switchMode('rmbToBean')"
          :class="['flex-1 py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300', 
                   currentMode === 'rmbToBean' ? 'bg-[#b43340] text-white shadow-md scale-100' : 'text-gray-500 hover:bg-gray-50']"
        >
          <i class="fas fa-wallet text-xs"></i>
          <span :class="['text-sm', currentMode === 'rmbToBean' ? 'font-bold' : 'font-medium']">余额转金豆</span>
        </div>
      </div>

      <!-- 兑换卡片 -->
      <div class="bg-white rounded-3xl p-6 shadow-[0_12px_30px_-8px_rgba(180,51,64,0.25)] relative overflow-hidden">
        
        <!-- 汇率提示 -->
        <div class="flex justify-between items-center mb-6 text-xs text-gray-400">
          <span>当前汇率</span>
          <span class="text-[#b43340] font-bold bg-red-50 px-2 py-0.5 rounded">1 金豆 = 1.00 元</span>
        </div>

        <!-- 输入区域 -->
        <div class="mb-8">
          <label class="text-xs font-bold text-gray-400 mb-3 block uppercase tracking-wider pl-1">兑换数量</label>
          <div 
            :class="['relative flex items-end border-b-2 pb-2 transition-colors', 
                     focusState ? 'border-[#b43340]' : 'border-gray-100']"
            class="group"
          >
            <span :class="['mr-3 transition-all flex items-center', focusState ? 'text-[#b43340]' : 'text-[#1A1A1A]']">
              <img v-if="currentMode === 'beanToRmb'" src="/jindou.png" alt="金豆" class="w-8 h-8 object-contain" />
              <span v-else class="text-3xl font-bold">¥</span>
            </span>
            <input 
              v-model="amount"
              type="number"
              @focus="focusState = true"
              @blur="focusState = false"
              @input="calcExchange"
              class="flex-1 outline-none font-bold text-[40px] text-[#1A1A1A] placeholder-gray-200 caret-[#b43340] bg-transparent h-12"
              placeholder="0"
            >
            <span class="text-sm font-bold text-gray-400 mb-2 ml-2 transition-all">
              {{ currentMode === 'beanToRmb' ? '个' : '元' }}
            </span>
            <i 
              v-if="amount"
              @click="clearInput"
              class="fas fa-times-circle text-gray-300 text-lg cursor-pointer absolute right-0 top-1/2 -translate-y-1/2"
            ></i>
          </div>
          
          <div class="flex justify-between mt-3 text-xs px-1">
            <span class="text-gray-400">
              持有: <span class="font-bold text-gray-600">{{ formatBalance(availableBalance) }}</span>
            </span>
            <span 
              @click="fillAll"
              class="text-[#b43340] font-bold cursor-pointer active:opacity-60"
            >
              全部兑换
            </span>
          </div>
        </div>

        <!-- 结果预览 -->
        <div class="border-2 border-dashed border-gray-100 rounded-2xl p-4 bg-gray-50/50 flex justify-between items-center mb-8">
          <div class="text-xs text-gray-400">
            <p class="mb-1">预计获得</p>
            <p class="scale-90 origin-left opacity-60">实时到账</p>
          </div>
          <div class="text-right">
            <div class="text-2xl font-bold text-[#1A1A1A] flex items-baseline gap-1">
              <img v-if="currentMode === 'rmbToBean'" src="/jindou.png" alt="金豆" class="w-6 h-6 object-contain" />
              <span v-else class="text-sm text-gray-400">{{ resultSymbol }}</span>
              <span>{{ resultAmount }}</span>
            </div>
          </div>
        </div>

        <!-- 确认按钮 -->
        <button 
          @click="showPayModal"
          :disabled="!canSubmit"
          :class="['w-full py-4 rounded-xl font-bold text-[16px] shadow-lg transition-all flex items-center justify-center gap-2', 
                   canSubmit ? 'bg-[#1A1A1A] text-[#D4B06A] active:scale-[0.98]' : 'bg-gray-300 text-gray-500 opacity-50 cursor-not-allowed']"
        >
          <span>确认兑换</span>
          <i class="fas fa-exchange-alt text-xs"></i>
        </button>
      </div>
      
      <div class="text-center mt-8 text-[10px] text-gray-300 tracking-wide flex items-center justify-center gap-1 opacity-60">
        <i class="fas fa-lock"></i> 安全交换系统数据加密
      </div>
    </main>

    <!-- ================= 弹窗组件 ================= -->
    
    <!-- 遮罩层 -->
    <transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="showMask"
        @click="closeAllModals"
        class="fixed inset-0 bg-black/60 z-40"
      ></div>
    </transition>

    <!-- 1. 兑换记录列表 -->
    <transition
      enter-active-class="transition-transform duration-300 ease-out"
      enter-from-class="translate-y-full"
      enter-to-class="translate-y-0"
      leave-active-class="transition-transform duration-300 ease-in"
      leave-from-class="translate-y-0"
      leave-to-class="translate-y-full"
    >
      <div 
        v-if="showRecordSheet"
        class="fixed bottom-0 left-0 w-full bg-[#F5F7FA] border-t-[24px] border-t-[#F5F7FA] rounded-t-[24px] z-[100] flex flex-col max-h-[85vh] pb-[env(safe-area-inset-bottom)]"
      >
        <div class="bg-white p-4 text-center border-b border-gray-100 rounded-t-2xl relative shrink-0">
          <span class="font-bold text-[16px] text-[#1A1A1A]">兑换记录</span>
          <i 
            @click="closeRecordSheet"
            class="fas fa-times absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer p-2"
          ></i>
        </div>
        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          <div 
            v-for="record in records" 
            :key="record.id"
            @click="showDetail(record)"
            class="bg-white p-4 rounded-xl flex items-center justify-between border border-gray-100 cursor-pointer active:scale-[0.98] transition-transform shadow-sm"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                <i :class="['fas text-sm', record.icon]"></i>
              </div>
              <div>
                <div class="text-[15px] font-bold text-gray-800">{{ record.typeName }}</div>
                <div class="text-xs text-gray-400 mt-0.5">{{ record.date }}</div>
              </div>
            </div>
            <div :class="['text-[16px] font-bold flex items-center gap-1', record.color]">
              <img v-if="record.exchangeType === 'rmbToBean' || record.amountSymbol === 'BEAN' || record.amountSymbol === '🫘'" src="/jindou.png" alt="金豆" class="w-4 h-4 object-contain" />
              <span>{{ record.amount }}</span>
            </div>
          </div>
          
          <div v-if="records.length === 0" class="text-center py-8 text-gray-400 text-sm">
            暂无兑换记录
          </div>
        </div>
      </div>
    </transition>

    <!-- 2. 兑换明细详情 -->
    <transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="showDetailModal"
        class="fixed inset-0 z-[105] flex items-center justify-center pointer-events-none"
        @click="closeDetail"
      >
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"></div>
        <div 
          @click.stop
          class="bg-white w-[300px] rounded-2xl overflow-hidden relative z-[106] shadow-2xl pointer-events-auto animate-pop-in"
        >
          <!-- 头部状态 -->
          <div class="bg-[#b43340] h-24 flex items-center justify-center text-white relative overflow-hidden">
            <i class="fas fa-check-circle text-white/10 text-8xl absolute -bottom-4 -right-4"></i>
            <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30 mb-2">
              <i class="fas fa-check text-2xl"></i>
            </div>
            <div class="font-bold text-lg ml-3">兑换成功</div>
          </div>
          
          <div class="p-6">
            <!-- 金额 -->
            <div class="text-center mb-6 pb-6 border-b border-dashed border-gray-200">
              <div class="text-xs text-gray-400 mb-1">获得金额</div>
              <div class="text-3xl font-bold text-[#1A1A1A] flex items-center justify-center gap-2">
                <img v-if="detailRecord?.exchangeType === 'rmbToBean' || detailRecord?.amountSymbol === 'BEAN' || detailRecord?.amountSymbol === '🫘'" src="/jindou.png" alt="金豆" class="w-8 h-8 object-contain" />
                <span>{{ detailRecord?.amount?.replace('+ ', '') || '0.00' }}</span>
              </div>
            </div>

            <!-- 详情 -->
            <div class="space-y-3 text-[13px]">
              <div class="flex justify-between items-center">
                <span class="text-gray-400">兑换类型</span>
                <span class="text-gray-800 font-medium">{{ detailRecord?.typeName || '' }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-400">消耗资产</span>
                <span class="text-gray-800">{{ detailRecord?.cost || '' }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-400">交易时间</span>
                <span class="text-gray-600">{{ detailRecord?.date || '' }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-400">交易单号</span>
                <div class="flex items-center gap-1">
                  <span class="text-xs text-gray-500">{{ detailRecord?.no || '' }}</span>
                  <i 
                    @click="copyOrderNo"
                    class="far fa-copy text-xs text-[#b43340] cursor-pointer"
                  ></i>
                </div>
              </div>
            </div>

            <button 
              @click="closeDetail"
              class="w-full mt-6 py-2.5 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 active:bg-gray-50 transition-colors"
            >
              关闭
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- 3. 支付密码键盘 -->
    <transition
      enter-active-class="transition-transform duration-300 ease-out"
      enter-from-class="translate-y-full"
      enter-to-class="translate-y-0"
      leave-active-class="transition-transform duration-300 ease-in"
      leave-from-class="translate-y-0"
      leave-to-class="translate-y-full"
    >
      <div 
        v-if="showPwdSheet"
        class="fixed bottom-0 left-0 w-full bg-white border-t-[24px] border-t-white rounded-t-[24px] z-[110] h-auto pb-[env(safe-area-inset-bottom)]"
      >
        <div class="bg-white p-4 text-center border-b relative">
          <i 
            @click="closeAllModals"
            class="fas fa-times absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 p-2 text-xl cursor-pointer"
          ></i>
          <h3 class="font-bold text-gray-800 text-[16px]">请输入支付密码</h3>
        </div>
        <div class="p-8 text-center bg-white">
          <div class="text-sm text-gray-500 mb-2">确认兑换</div>
          <div class="text-[36px] font-bold text-[#1A1A1A] mb-8 tracking-tight flex items-center justify-center gap-1">
            <img v-if="currentMode === 'beanToRmb'" src="/jindou.png" alt="金豆" class="w-8 h-8 object-contain" />
            <span v-else class="text-2xl text-gray-400">¥</span>
            <span>{{ amount || '0' }}</span>
          </div>
          <div class="flex justify-center gap-3 mb-4">
            <div 
              v-for="i in 6" 
              :key="i"
              class="password-box w-12 h-12 border rounded-lg flex items-center justify-center bg-gray-50 border-gray-200 transition-all"
            >
              <div :class="['w-3 h-3 bg-black rounded-full transition-all', password.length >= i ? 'opacity-100 scale-100' : 'opacity-0 scale-50']"></div>
            </div>
          </div>
          <div class="text-right text-xs text-blue-600 font-bold pr-2 cursor-pointer" @click="$router.push('/profile/set-trade-password')">
            忘记密码?
          </div>
        </div>
        <div class="grid grid-cols-3 gap-[1px] bg-[#D2D5DB]">
          <div 
            v-for="num in [1,2,3,4,5,6,7,8,9]"
            :key="num"
            @click="inputPwd(num)"
            class="bg-white py-3.5 text-2xl text-center font-medium active:bg-gray-200 cursor-pointer"
          >
            {{ num }}
          </div>
          <div class="bg-[#ebedf0] py-3.5"></div>
          <div 
            @click="inputPwd(0)"
            class="bg-white py-3.5 text-2xl text-center font-medium active:bg-gray-200 cursor-pointer"
          >
            0
          </div>
          <div 
            @click="delPwd"
            class="bg-[#ebedf0] py-3.5 text-center flex items-center justify-center active:bg-white cursor-pointer"
          >
            <i class="fas fa-backspace text-xl text-gray-600"></i>
          </div>
        </div>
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
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-2.5 rounded-xl text-sm z-[120] shadow-lg text-center font-medium backdrop-blur-sm pointer-events-none"
      >
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import { getUserWallets, updateUserWallets, checkTradePasswordSet, verifyTradePassword, getExchangeRecords, createExchangeRecord, createBillRecord } from '../services/api'

const router = useRouter()
const userStore = useUserStore()

// 模式切换
const currentMode = ref('beanToRmb') // 'beanToRmb' | 'rmbToBean'

// 汇率和余额（初始值为 0，将从数据库加载）
const RATE = 1.00
const balances = ref({
  bean: 0,
  rmb: 0
})

// 输入相关
const amount = ref('')
const focusState = ref(false)

// 弹窗状态
const showMask = ref(false)
const showRecordSheet = ref(false)
const showDetailModal = ref(false)
const showPwdSheet = ref(false)

// 支付密码
const password = ref([])

// 兑换记录（从数据库加载）
const records = ref([])

const detailRecord = ref(null)

// Toast
const toastMessage = ref('')

// 加载钱包数据
const loadWallets = async () => {
  try {
    const wallets = await getUserWallets()
    if (wallets.success && wallets.data) {
      // 使用数据库返回的值，如果为 undefined 或 null 则使用 0
      balances.value.bean = wallets.data.beanWallet ?? 0
      balances.value.rmb = wallets.data.subsidyWallet ?? 0
      // 同步到 userStore
      userStore.updateWallets({
        beanWallet: balances.value.bean,
        subsidyWallet: balances.value.rmb,
        salaryWallet: wallets.data.salaryWallet ?? 0
      })
    } else {
      // 使用 userStore 中的数据，如果为 undefined 或 null 则使用 0
      balances.value.bean = userStore.beanWallet?.value ?? 0
      balances.value.rmb = userStore.subsidyWallet?.value ?? 0
    }
  } catch (error) {
    console.error('加载钱包数据失败:', error)
    // 使用 userStore 中的数据作为后备，如果为 undefined 或 null 则使用 0
    balances.value.bean = userStore.beanWallet?.value ?? 0
    balances.value.rmb = userStore.subsidyWallet?.value ?? 0
  }
}

// 加载兑换记录
const loadExchangeRecords = async () => {
  try {
    const result = await getExchangeRecords({ page: 1, pageSize: 50 })
    if (result.success && result.data) {
      records.value = result.data
    } else {
      records.value = []
    }
  } catch (error) {
    console.error('加载兑换记录失败:', error)
    records.value = []
  }
}

// 计算属性
const availableBalance = computed(() => {
  return currentMode.value === 'beanToRmb' ? balances.value.bean : balances.value.rmb
})

const resultSymbol = computed(() => {
  return currentMode.value === 'beanToRmb' ? '¥' : 'BEAN' // BEAN 表示金豆，显示时使用图片
})

const resultAmount = computed(() => {
  const val = parseFloat(amount.value) || 0
  if (val <= 0) return '0.00'
  return (val * RATE).toFixed(2)
})

const canSubmit = computed(() => {
  const val = parseFloat(amount.value) || 0
  return val > 0 && val <= availableBalance.value
})

// 格式化余额
const formatBalance = (val) => {
  if (typeof val === 'number') {
    return val.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }
  return val
}

// 切换模式
const switchMode = (mode) => {
  currentMode.value = mode
  clearInput()
}

// 计算兑换
const calcExchange = () => {
  // 实时计算已在 computed 中处理
}

// 全部兑换
const fillAll = () => {
  amount.value = availableBalance.value.toString()
  calcExchange()
}

// 清空输入
const clearInput = () => {
  amount.value = ''
  password.value = []
}

// 打开记录弹窗
const openRecordSheet = async () => {
  // 打开时重新加载记录
  await loadExchangeRecords()
  showMask.value = true
  showRecordSheet.value = true
}

// 关闭记录弹窗
const closeRecordSheet = () => {
  showRecordSheet.value = false
  setTimeout(() => {
    if (!showPwdSheet.value && !showDetailModal.value) {
      showMask.value = false
    }
  }, 300)
}

// 显示详情
const showDetail = (record) => {
  detailRecord.value = record
  closeRecordSheet()
  setTimeout(() => {
    showDetailModal.value = true
    showMask.value = true
  }, 300)
}

// 关闭详情
const closeDetail = () => {
  showDetailModal.value = false
  setTimeout(() => {
    if (!showPwdSheet.value && !showRecordSheet.value) {
      showMask.value = false
    }
  }, 300)
}

// 复制订单号
const copyOrderNo = async () => {
  if (!detailRecord.value?.no) return
  try {
    await navigator.clipboard.writeText(detailRecord.value.no)
    showToast('订单号已复制')
  } catch (error) {
    showToast('复制失败')
  }
}

// 显示支付密码弹窗
const showPayModal = async () => {
  if (!canSubmit.value) return
  
  // 检查是否已设置交易密码
  try {
    const checkResult = await checkTradePasswordSet()
    if (!checkResult.isSet) {
      showToast('请先设置交易密码')
      setTimeout(() => {
        router.push('/profile/set-trade-password')
      }, 1500)
      return
    }
  } catch (error) {
    console.error('检查交易密码状态失败:', error)
    showToast('检查失败，请重试')
    return
  }
  
  showMask.value = true
  showPwdSheet.value = true
  password.value = []
}

// 关闭所有弹窗
const closeAllModals = () => {
  showPwdSheet.value = false
  showRecordSheet.value = false
  showDetailModal.value = false
  setTimeout(() => {
    showMask.value = false
  }, 300)
}

// 输入密码
const inputPwd = async (num) => {
  if (password.value.length < 6) {
    password.value.push(num)
    if (password.value.length === 6) {
      // 验证交易密码
      const pwdStr = password.value.join('')
      try {
        const verifyResult = await verifyTradePassword(pwdStr)
        if (verifyResult.success) {
          setTimeout(() => {
            handleExchange()
          }, 300)
        } else {
          // 明确提示支付密码错误
          const errorMsg = verifyResult.error || '支付密码错误'
          showToast(errorMsg === '密码错误' ? '支付密码错误' : errorMsg)
          password.value = []
          // 添加视觉反馈：密码输入框抖动效果
          const passwordBoxes = document.querySelectorAll('.password-box')
          passwordBoxes.forEach(box => {
            box.classList.add('shake')
            setTimeout(() => box.classList.remove('shake'), 500)
          })
        }
      } catch (error) {
        console.error('验证交易密码失败:', error)
        showToast('验证失败，请重试')
        password.value = []
      }
    }
  }
}

// 删除密码
const delPwd = () => {
  if (password.value.length > 0) {
    password.value.pop()
  }
}

// 处理兑换
const handleExchange = async () => {
  try {
    const exchangeAmount = parseFloat(amount.value)
    const resultAmount = exchangeAmount * RATE
    
    // 计算新余额
    let newBeanWallet = balances.value.bean
    let newSubsidyWallet = balances.value.rmb
    
    if (currentMode.value === 'beanToRmb') {
      newBeanWallet -= exchangeAmount
      newSubsidyWallet += resultAmount
    } else {
      newSubsidyWallet -= exchangeAmount
      newBeanWallet += resultAmount
    }
    
    // 验证余额是否足够
    if (newBeanWallet < 0 || newSubsidyWallet < 0) {
      showToast('余额不足')
      password.value = []
      return
    }
    
    // 保存更新前的余额（用于记录）
    const beanWalletBefore = balances.value.bean
    const subsidyWalletBefore = balances.value.rmb
    
    // 更新本地余额
    balances.value.bean = newBeanWallet
    balances.value.rmb = newSubsidyWallet
    
    // 保存到数据库
    const updateResult = await updateUserWallets({
      beanWallet: newBeanWallet,
      subsidyWallet: newSubsidyWallet
    })
    
    if (!updateResult.success) {
      throw new Error(updateResult.error || '更新钱包失败')
    }
    
    // 同步到 userStore
    userStore.updateWallets({
      beanWallet: newBeanWallet,
      subsidyWallet: newSubsidyWallet
    })
    
    // 保存兑换记录到数据库
    const recordResult = await createExchangeRecord({
      exchangeType: currentMode.value,
      exchangeAmount: exchangeAmount,
      resultAmount: resultAmount,
      beanWalletBefore: beanWalletBefore,
      beanWalletAfter: newBeanWallet,
      subsidyWalletBefore: subsidyWalletBefore,
      subsidyWalletAfter: newSubsidyWallet
    })
    
    let newRecord = null
    if (recordResult.success && recordResult.data) {
      newRecord = recordResult.data
      // 添加到本地列表（用于立即显示）
      records.value.unshift(newRecord)
      
      // 创建账单记录
      if (currentMode.value === 'beanToRmb') {
        // 金豆转余额：金豆减少（支出），余额增加（收入）
        await createBillRecord({
          billType: 'exchange',
          walletType: 'bean',
          amount: -exchangeAmount,
          title: '金豆转余额',
          description: `消耗${exchangeAmount}金豆`,
          balanceBefore: beanWalletBefore,
          balanceAfter: newBeanWallet,
          orderNo: recordResult.data.orderNo || recordResult.data.no
        })
        await createBillRecord({
          billType: 'exchange',
          walletType: 'subsidy',
          amount: resultAmount,
          title: '金豆转余额',
          description: `获得${resultAmount}元`,
          balanceBefore: subsidyWalletBefore,
          balanceAfter: newSubsidyWallet,
          orderNo: recordResult.data.orderNo || recordResult.data.no
        })
      } else {
        // 余额转金豆：余额减少（支出），金豆增加（收入）
        await createBillRecord({
          billType: 'exchange',
          walletType: 'subsidy',
          amount: -exchangeAmount,
          title: '余额转金豆',
          description: `消耗${exchangeAmount}元`,
          balanceBefore: subsidyWalletBefore,
          balanceAfter: newSubsidyWallet,
          orderNo: recordResult.data.orderNo || recordResult.data.no
        })
        await createBillRecord({
          billType: 'exchange',
          walletType: 'bean',
          amount: resultAmount,
          title: '余额转金豆',
          description: `获得${resultAmount}金豆`,
          balanceBefore: beanWalletBefore,
          balanceAfter: newBeanWallet,
          orderNo: recordResult.data.orderNo || recordResult.data.no
        })
      }
    } else {
      // 如果保存失败，仍然创建本地记录用于显示
      const now = new Date()
      const formatDate = (date) => {
        const today = new Date()
        const yesterday = new Date(today)
        yesterday.setDate(yesterday.getDate() - 1)
        
        if (date.toDateString() === today.toDateString()) {
          return `今天 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
        } else if (date.toDateString() === yesterday.toDateString()) {
          return `昨天 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
        } else {
          return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
        }
      }
      
      newRecord = {
        id: Date.now().toString(),
        typeName: currentMode.value === 'beanToRmb' ? '金豆转余额' : '余额转金豆',
        date: formatDate(now),
        amount: `+ ${resultAmount.toFixed(2)}`,
        amountSymbol: currentMode.value === 'beanToRmb' ? '¥' : 'BEAN', // BEAN 表示金豆，显示时使用图片
        cost: `${exchangeAmount} ${currentMode.value === 'beanToRmb' ? '金豆' : '元'}`,
        no: `E${Date.now().toString().slice(-11)}`,
        icon: currentMode.value === 'beanToRmb' ? 'fa-coins' : 'fa-wallet',
        color: currentMode.value === 'beanToRmb' ? 'text-[#b43340]' : 'text-[#D4B06A]'
      }
      records.value.unshift(newRecord)
    }
    
    // 关闭弹窗
    closeAllModals()
    
    // 显示成功提示
    showToast('兑换成功')
    
    // 清空输入
    clearInput()
    
    // 显示详情
    setTimeout(() => {
      showDetail(newRecord)
    }, 500)
    
  } catch (error) {
    console.error('兑换失败:', error)
    showToast('兑换失败，请重试')
    password.value = []
  }
}

// 组件挂载时加载钱包数据和兑换记录
onMounted(() => {
  loadWallets()
  loadExchangeRecords()
})

// 显示Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 2000)
}
</script>

<style scoped>
.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 280px;
  background: linear-gradient(160deg, #C93830 0%, #A62F28 60%, #F5F7FA 100%);
  border-bottom-left-radius: 40px;
  border-bottom-right-radius: 40px;
  z-index: 0;
  overflow: hidden;
}

@keyframes popIn {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-pop-in {
  animation: popIn 0.2s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
}

/* 密码错误时的抖动动画 */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
  20%, 40%, 60%, 80% { transform: translateX(4px); }
}

.password-box.shake {
  animation: shake 0.5s ease-in-out;
  border-color: #ef4444;
  background-color: #fef2f2;
}
</style>
