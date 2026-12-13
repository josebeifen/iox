<template>
  <div class="bg-[#F5F7FA] min-h-screen relative">
    <!-- 1. 背景层 -->
    <div class="header-bg absolute top-0 left-0 w-full h-[260px] bg-gradient-to-br from-[#C93830] via-[#A62F28] to-[#F5F7FA] rounded-b-[40px] overflow-hidden z-0">
      <div class="absolute w-72 h-72 -top-20 -right-20 rounded-full border border-white/10 bg-white/5"></div>
      <div class="absolute w-40 h-40 top-20 -left-10 rounded-full border border-white/10 bg-white/5"></div>
    </div>

    <!-- 2. 顶部导航 -->
    <header class="relative z-10 px-5 safe-top flex justify-between items-center mb-4 text-white">
      <button @click="$router.back()" class="w-9 h-9 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full shadow-sm active:bg-white/20 transition-colors border border-white/20">
        <i class="fas fa-chevron-left text-sm"></i>
      </button>
      <div class="text-lg font-bold tracking-wide">余额提现</div>
      <div class="w-9 h-9 flex items-center justify-center" @click="showRecordSheet = true">
        <span class="text-xs opacity-90 cursor-pointer hover:text-[#D4B06A] transition-colors">记录</span>
      </div>
    </header>

    <!-- 3. 主内容区域 -->
    <main class="relative z-10 px-4 flex-1 overflow-y-auto pb-8">
      <!-- 钱包选择器 -->
      <div class="bg-white rounded-2xl p-4 shadow-sm mb-4">
        <div class="text-xs text-gray-400 mb-3">选择提现钱包</div>
        <div class="grid grid-cols-2 gap-3">
          <div 
            @click="selectWallet('subsidy')"
            :class="[
              'p-3 rounded-xl border-2 cursor-pointer transition-all',
              currentWallet === 'subsidy' 
                ? 'border-[#b43340] bg-[#FCECEC]' 
                : 'border-gray-100 bg-gray-50'
            ]"
          >
            <div class="text-xs text-gray-500 mb-1">补贴钱包</div>
            <div class="text-lg font-bold font-din text-gray-900">¥{{ formatBalance(walletBalances.subsidy) }}</div>
          </div>
          <div 
            @click="selectWallet('salary')"
            :class="[
              'p-3 rounded-xl border-2 cursor-pointer transition-all',
              currentWallet === 'salary' 
                ? 'border-[#b43340] bg-[#FCECEC]' 
                : 'border-gray-100 bg-gray-50'
            ]"
          >
            <div class="text-xs text-gray-500 mb-1">薪资钱包</div>
            <div class="text-lg font-bold font-din text-gray-900">¥{{ formatBalance(walletBalances.salary) }}</div>
          </div>
        </div>
      </div>

      <!-- 到账银行卡选择 -->
      <div 
        @click="showBankSelect = true"
        class="bg-white rounded-2xl p-4 shadow-sm mb-4 cursor-pointer active:scale-[0.99] transition-transform"
      >
        <div class="flex items-center justify-between">
          <div class="text-xs text-gray-400 mb-1">到账银行卡</div>
          <div class="text-xs text-[#b43340] font-medium">2小时内到账</div>
        </div>
        <div class="flex items-center gap-3 mt-2">
          <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#00519E] border border-blue-100">
            <i class="fas fa-university text-lg"></i>
          </div>
          <div class="flex-1">
            <div class="text-sm font-bold text-[#1A1A1A]">
              {{ selectedBankCard ? `${selectedBankCard.bankName} (${selectedBankCard.cardTail})` : '请选择银行卡' }}
            </div>
            <div class="text-xs text-gray-400 mt-0.5">
              {{ selectedBankCard ? `单笔限额 ${selectedBankCard.singleLimit.toLocaleString('zh-CN')} 元` : '点击选择银行卡' }}
            </div>
          </div>
          <i class="fas fa-chevron-right text-gray-300 text-xs"></i>
        </div>
      </div>

      <!-- 提现金额卡片 -->
      <div class="bg-white rounded-3xl p-6 shadow-lg relative overflow-hidden">
        <div class="text-sm text-gray-500 font-medium mb-6">提现金额</div>
        
        <div class="flex items-end border-b border-gray-100 pb-4 mb-3 relative">
          <span class="text-3xl font-bold text-[#1A1A1A] mr-2">¥</span>
          <input 
            v-model="amount"
            @input="calcFee"
            type="number" 
            step="0.01"
            class="flex-1 text-4xl font-bold font-din text-[#1A1A1A] outline-none caret-[#b43340] bg-transparent placeholder-gray-200" 
            placeholder="0.00"
          >
          <i 
            v-if="amount"
            @click="clearInput"
            class="fas fa-times-circle text-gray-300 text-lg cursor-pointer"
          ></i>
        </div>

        <!-- 余额提示/错误提示 -->
        <div class="flex justify-between items-center text-xs">
          <div :class="['text-gray-400', hasError ? 'text-red-500' : '']" id="balanceTip">
            <span v-if="!hasError">
              可用余额 <span class="font-din font-medium text-gray-600">¥{{ formatBalance(currentBalance) }}</span> 元
            </span>
            <span v-else>{{ errorMessage }}</span>
          </div>
          <div 
            @click="fillAll"
            class="text-[#b43340] font-bold cursor-pointer active:opacity-60"
          >
            全部提现
          </div>
        </div>
        
        <!-- 费用详情 (动态显示) -->
        <div v-if="showFeeSection" class="mt-6 pt-4 border-t border-dashed border-gray-100">
          <div class="flex justify-between text-xs text-gray-500 mb-2">
            <span>服务费 (0.1%)</span>
            <span class="font-din">- ¥ {{ fee.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-sm font-bold text-[#1A1A1A]">
            <span>实际到账</span>
            <span class="text-[#b43340] font-din">¥ {{ realAmount.toFixed(2) }}</span>
          </div>
        </div>

        <!-- 提现按钮 -->
        <button 
          @click="handleSubmit"
          :disabled="!canSubmit"
          :class="[
            'w-full mt-8 py-3.5 rounded-xl text-white font-bold shadow-lg active:scale-95 transition-transform text-[16px]',
            canSubmit 
              ? 'bg-gradient-to-r from-[#b43340] to-[#d64b56]' 
              : 'bg-gray-300 opacity-50 cursor-not-allowed'
          ]"
        >
          确认提现
        </button>
      </div>

      <!-- 底部说明 -->
      <div class="mt-6 text-center">
        <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/50 border border-white backdrop-blur-sm">
          <i class="fas fa-shield-alt text-[#D4B06A] text-xs"></i>
          <span class="text-[10px] text-gray-400">银行级资金安全保障</span>
        </div>
      </div>
    </main>

    <!-- ================= 弹窗组件 ================= -->
    <!-- 遮罩层 -->
    <div 
      v-if="showBankSelect || showPwdSheet || showRecordSheet"
      @click="closeAllModals"
      class="fixed inset-0 bg-black/60 z-40 transition-opacity duration-300"
    ></div>

    <!-- 1. 银行卡选择 -->
    <div 
      :class="[
        'fixed bottom-0 left-0 w-full bg-[#F2F2F7] rounded-t-2xl z-50 transform transition-transform duration-300 pb-safe-bottom max-h-[70vh] flex flex-col',
        showBankSelect ? 'translate-y-0' : 'translate-y-full'
      ]"
    >
      <div class="bg-white p-4 text-center border-b border-gray-100 rounded-t-2xl relative shrink-0">
        <span class="font-bold text-[16px]">选择到账银行卡</span>
        <i 
          @click="closeAllModals"
          class="fas fa-times absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer p-2"
        ></i>
      </div>
      <div class="flex-1 overflow-y-auto p-4 space-y-3 bg-white">
        <div 
          v-for="card in bankCards" 
          :key="card.id"
          @click="selectBankCard(card)"
          :class="[
            'bg-white p-4 rounded-xl flex items-center justify-between cursor-pointer active:bg-gray-50 transition-colors',
            selectedBankCard?.id === card.id ? 'border-2 border-[#b43340]/10' : 'border-2 border-transparent'
          ]"
        >
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#00519E]">
              <i class="fas fa-university"></i>
            </div>
            <div>
              <div class="text-sm font-bold">{{ card.bankName }} ({{ card.cardTail }})</div>
              <div class="text-xs text-gray-400">{{ card.cardType === 'savings' ? '储蓄卡' : '信用卡' }}</div>
            </div>
          </div>
          <i v-if="selectedBankCard?.id === card.id" class="fas fa-check-circle text-[#b43340] text-lg"></i>
        </div>
        <!-- 添加新卡 -->
        <div 
          @click="handleAddNewCard"
          class="flex items-center justify-center gap-2 p-4 text-sm text-gray-500 bg-white rounded-xl border border-dashed border-gray-300 cursor-pointer active:bg-gray-50"
        >
          <i class="fas fa-plus"></i> 使用新卡提现
        </div>
      </div>
    </div>

    <!-- 2. 支付密码键盘 -->
    <div 
      :class="[
        'fixed bottom-0 left-0 w-full bg-[#F5F5F7] rounded-t-2xl z-50 transform transition-transform duration-300 pb-safe-bottom',
        showPwdSheet ? 'translate-y-0' : 'translate-y-full'
      ]"
    >
      <div class="bg-white p-4 text-center rounded-t-2xl border-b relative">
        <i 
          @click="closeAllModals"
          class="fas fa-times absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 p-2 text-xl cursor-pointer"
        ></i>
        <h3 class="font-bold text-gray-800 text-[16px]">请输入支付密码</h3>
      </div>
      <div class="p-8 text-center bg-white">
        <div class="text-sm text-gray-500 mb-2">提现到{{ selectedBankCard?.bankName }}({{ selectedBankCard?.cardTail }})</div>
        <div class="text-4xl font-bold font-din text-gray-900 mb-8">¥ {{ parseFloat(amount || 0).toFixed(2) }}</div>
        <div class="flex justify-center gap-3 mb-4">
          <div 
            v-for="i in 6" 
            :key="i"
            :class="[
              'w-12 h-12 border rounded-lg flex items-center justify-center bg-gray-50 transition-all',
              password.length >= i ? 'border-[#b43340]' : ''
            ]"
          >
            <div 
              :class="[
                'w-3 h-3 rounded-full bg-black transition-all',
                password.length >= i ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
              ]"
            ></div>
          </div>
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

    <!-- 3. 提现记录页面 (全屏 Sheet) -->
    <div 
      :class="[
        'fixed inset-0 bg-[#F5F7FA] z-50 transform transition-transform duration-300 flex flex-col',
        showRecordSheet ? 'translate-y-0' : 'translate-y-full'
      ]"
    >
      <div class="bg-white safe-top px-4 pb-3 flex justify-between items-center shadow-sm shrink-0 z-20">
        <button @click="showRecordSheet = false" class="w-10 h-10 flex items-center justify-start text-gray-800 active:opacity-50">
          <i class="fas fa-chevron-left text-lg"></i>
        </button>
        <div class="font-bold text-[17px] text-gray-900">提现记录</div>
        <div class="w-10"></div>
      </div>
      
      <div class="flex-1 overflow-y-auto p-4 space-y-3">
        <div v-if="withdrawRecords.length === 0" class="flex flex-col items-center justify-center py-20">
          <div class="text-gray-400 text-sm">暂无提现记录</div>
        </div>
        
        <div 
          v-for="record in withdrawRecords" 
          :key="record.id"
          class="bg-white rounded-xl p-4 shadow-sm"
        >
          <div class="flex justify-between items-start mb-2">
            <div>
              <div class="text-base font-bold text-gray-900">余额提现-{{ record.bankName }}</div>
              <div class="text-xs text-gray-400 mt-1">{{ record.date }}</div>
            </div>
            <div class="text-right">
              <div class="text-lg font-bold font-din text-gray-900">-{{ formatBalance(record.amount) }}</div>
              <div 
                :class="[
                  'text-xs font-medium mt-1',
                  record.status === 'success' ? 'text-green-500' :
                  record.status === 'processing' ? 'text-orange-500' :
                  record.status === 'failed' ? 'text-red-500' :
                  'text-gray-500'
                ]"
              >
                {{ getStatusText(record.status) }}
              </div>
            </div>
          </div>
          <div class="border-t border-gray-50 pt-3 mt-2 text-xs text-gray-500 flex justify-between">
            <span>单号: {{ record.orderNo }}</span>
            <span>尾号 {{ record.cardTail }}</span>
          </div>
          <div v-if="record.failReason" class="mt-2 text-xs text-red-400">
            原因: {{ record.failReason }}
          </div>
        </div>
        
        <div v-if="withdrawRecords.length > 0" class="text-center text-xs text-gray-300 py-4">仅展示近3个月的记录</div>
      </div>
    </div>

    <!-- Toast -->
    <div 
      v-if="toastMessage"
      class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-2.5 rounded-xl text-sm z-[100] shadow-lg text-center font-medium backdrop-blur-sm pointer-events-none"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onActivated } from 'vue'
import { useRouter } from 'vue-router'
import { getUserWallets, getBankCards, setDefaultBankCard, submitWithdraw, getWithdrawRecords, verifyTradePassword } from '../services/api'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

// 状态
const currentWallet = ref('subsidy') // subsidy, salary
const walletBalances = ref({
  subsidy: 0,
  salary: 0
})
const selectedBankCard = ref(null)
const bankCards = ref([])
const amount = ref('')
const fee = ref(0)
const realAmount = ref(0)
const showFeeSection = ref(false)
const hasError = ref(false)
const errorMessage = ref('')
const showBankSelect = ref(false)
const showPwdSheet = ref(false)
const showRecordSheet = ref(false)
const password = ref([])
const withdrawRecords = ref([])
const toastMessage = ref('')
const isSubmitting = ref(false)

// 当前钱包余额
const currentBalance = computed(() => {
  return walletBalances.value[currentWallet.value] || 0
})

// 是否可以提交
const canSubmit = computed(() => {
  const amountNum = parseFloat(amount.value || 0)
  return !isSubmitting.value && 
         amountNum > 0 && 
         amountNum <= currentBalance.value && 
         selectedBankCard.value && 
         !hasError.value
})

// 选择钱包
const selectWallet = (walletType) => {
  currentWallet.value = walletType
  amount.value = ''
  calcFee()
}

// 计算手续费
const calcFee = () => {
  const amountNum = parseFloat(amount.value || 0)
  
  if (!amountNum || amountNum <= 0) {
    showFeeSection.value = false
    hasError.value = false
    errorMessage.value = ''
    return
  }
  
  if (amountNum > currentBalance.value) {
    hasError.value = true
    errorMessage.value = '输入金额超过可用余额'
    showFeeSection.value = false
    return
  }
  
  hasError.value = false
  errorMessage.value = ''
  showFeeSection.value = true
  
  // 计算手续费（0.1%）
  const feeRate = 0.001
  fee.value = amountNum * feeRate
  realAmount.value = amountNum - fee.value
}

// 全部提现
const fillAll = () => {
  amount.value = currentBalance.value.toFixed(2)
  calcFee()
}

// 清空输入
const clearInput = () => {
  amount.value = ''
  calcFee()
}

// 加载钱包余额
const loadWallets = async () => {
  try {
    const wallets = await getUserWallets()
    if (wallets.success && wallets.data) {
      walletBalances.value = {
        subsidy: wallets.data.subsidyWallet ?? 0,
        salary: wallets.data.salaryWallet ?? 0
      }
    }
  } catch (error) {
    console.error('加载钱包数据失败:', error)
  }
}

// 加载银行卡列表
const loadBankCards = async () => {
  try {
    const result = await getBankCards()
    if (result.success && result.data) {
      bankCards.value = result.data
      
      // 如果没有选中的银行卡，选择默认银行卡
      if (!selectedBankCard.value && bankCards.value.length > 0) {
        const defaultCard = bankCards.value.find(card => card.isDefault) || bankCards.value[0]
        selectedBankCard.value = defaultCard
      }
    }
  } catch (error) {
    console.error('加载银行卡列表失败:', error)
  }
}

// 选择银行卡
const selectBankCard = async (card) => {
  selectedBankCard.value = card
  
  // 如果不是默认卡，设置为默认
  if (!card.isDefault) {
    await setDefaultBankCard(card.id)
    // 更新本地数据
    bankCards.value.forEach(c => {
      c.isDefault = (c.id === card.id)
    })
  }
  
  closeAllModals()
  showToast('已切换至 ' + card.bankName)
}

// 添加新卡
const handleAddNewCard = () => {
  closeAllModals()
  router.push('/profile/bank-card')
}

// 提交提现
const handleSubmit = async () => {
  if (!canSubmit.value || isSubmitting.value) {
    return
  }
  
  // 检查是否设置了交易密码
  const checkResult = await import('../services/api').then(m => m.checkTradePasswordSet())
  // checkTradePasswordSet 返回 { isSet: boolean }，不是 { success: boolean, data: { isSet: boolean } }
  if (!checkResult.isSet) {
    alert('请先设置交易密码')
    router.push('/profile/set-trade-password')
    return
  }
  
  // 显示密码输入弹窗
  password.value = []
  showPwdSheet.value = true
}

// 输入密码
const inputPwd = async (num) => {
  if (password.value.length < 6) {
    password.value.push(num)
    
    if (password.value.length === 6) {
      // 密码输入完成，提交提现
      await doSubmit()
    }
  }
}

// 删除密码
const delPwd = () => {
  if (password.value.length > 0) {
    password.value.pop()
  }
}

// 执行提现
const doSubmit = async () => {
  if (isSubmitting.value) {
    return
  }
  
  isSubmitting.value = true
  
  try {
    const amountNum = parseFloat(amount.value)
    const tradePassword = password.value.join('')
    
    const result = await submitWithdraw({
      walletType: currentWallet.value,
      amount: amountNum,
      bankCardId: selectedBankCard.value.id,
      tradePassword: tradePassword
    })
    
    if (result.success) {
      closeAllModals()
      showToast('提现申请已提交，预计2小时内到账')
      
      // 清空输入
      clearInput()
      
      // 刷新钱包余额
      await loadWallets()
      userStore.updateWallets({
        [currentWallet.value === 'subsidy' ? 'subsidyWallet' : 'salaryWallet']: walletBalances.value[currentWallet.value]
      })
      
      // 刷新提现记录
      await loadWithdrawRecords()
    } else {
      // 密码错误，清空密码重新输入
      if (result.error && result.error.includes('密码')) {
        password.value = []
        showToast(result.error || '交易密码错误')
      } else {
        closeAllModals()
        showToast(result.error || '提现失败，请重试')
      }
    }
  } catch (error) {
    console.error('提现失败:', error)
    closeAllModals()
    showToast('提现失败，请重试')
  } finally {
    isSubmitting.value = false
  }
}

// 加载提现记录
const loadWithdrawRecords = async () => {
  try {
    const result = await getWithdrawRecords({ limit: 50 })
    if (result.success && result.data) {
      withdrawRecords.value = result.data
    }
  } catch (error) {
    console.error('加载提现记录失败:', error)
  }
}

// 获取状态文本
const getStatusText = (status) => {
  const statusMap = {
    'pending': '审核中',
    'processing': '银行处理中',
    'success': '提现成功',
    'failed': '提现失败'
  }
  return statusMap[status] || status
}

// 格式化余额
const formatBalance = (val) => {
  return val.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// 关闭所有弹窗
const closeAllModals = () => {
  showBankSelect.value = false
  showPwdSheet.value = false
  password.value = []
}

// 显示Toast
const showToast = (message) => {
  toastMessage.value = message
  setTimeout(() => {
    toastMessage.value = ''
  }, 2000)
}

// 组件挂载
onMounted(async () => {
  await loadWallets()
  await loadBankCards()
  await loadWithdrawRecords()
})

// 监听路由激活，从银行卡管理页面返回时刷新银行卡列表
onActivated(async () => {
  await loadBankCards()
})
</script>

<style scoped>
.safe-top {
  padding-top: max(12px, env(safe-area-inset-top));
}

.pb-safe-bottom {
  padding-bottom: max(20px, env(safe-area-inset-bottom));
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 260px;
  background: linear-gradient(160deg, #C93830 0%, #A62F28 60%, #F5F7FA 100%);
  border-bottom-left-radius: 40px;
  border-bottom-right-radius: 40px;
  z-index: 0;
  overflow: hidden;
}
</style>
