<template>
  <div class="bg-[#F5F7FA] min-h-screen relative flex flex-col overflow-hidden">
    <!-- 1. 顶部导航 -->
    <header class="bg-white safe-top px-4 pb-3 flex justify-between items-center shadow-sm shrink-0 z-20">
      <button @click="$router.back()" class="w-10 h-10 flex items-center justify-start text-gray-800 active:opacity-50">
        <i class="fas fa-chevron-left text-lg"></i>
      </button>
      <div class="font-bold text-[17px] text-gray-900">银行卡管理</div>
      <div class="w-10"></div>
    </header>

    <!-- 2. 银行卡列表 -->
    <main class="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
      <div class="text-xs text-gray-500 mb-2 pl-1">我的卡片 ({{ bankCards.length }})</div>

      <!-- 银行卡卡片 -->
      <div 
        v-for="card in bankCards" 
        :key="card.id"
        @click="openCardOptions(card)"
        :class="[
          'relative w-full h-48 rounded-2xl overflow-hidden shadow-lg text-white transform transition-transform active:scale-[0.98] cursor-pointer',
          getCardGradient(card.bankName)
        ]"
      >
        <!-- 背景 -->
        <div class="absolute inset-0 card-pattern"></div>
        <!-- Logo水印 -->
        <i :class="['absolute -right-6 -bottom-6 text-[120px] text-white/5 rotate-12', getCardIcon(card.bankName)]"></i>
        
        <div class="relative z-10 p-6 flex flex-col h-full justify-between">
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                <i :class="['text-lg', getCardIcon(card.bankName)]"></i>
              </div>
              <div>
                <div class="text-base font-bold tracking-wide">{{ card.bankName }}</div>
                <div class="text-[10px] text-white/70">{{ card.cardType === 'savings' ? '储蓄卡' : '信用卡' }}</div>
              </div>
            </div>
            <i class="fas fa-ellipsis-h text-white/80 text-lg p-2 -mr-2"></i>
          </div>
          <div>
            <div class="text-[22px] font-mono tracking-widest mb-2">
              **** **** **** {{ card.cardTail }}
            </div>
            
            <!-- 默认标记 -->
            <div 
              v-if="card.isDefault"
              class="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] text-white font-medium border border-white/20"
            >
              <i class="fas fa-check-circle text-xs"></i> 默认收款卡
            </div>
          </div>
        </div>
      </div>

      <!-- 添加新卡按钮 -->
      <div 
        @click="showAddCardPage = true"
        class="w-full h-20 rounded-2xl border-2 border-dashed border-gray-300 bg-white flex flex-col items-center justify-center text-gray-400 gap-1 active:bg-gray-50 transition-colors cursor-pointer mt-2"
      >
        <i class="fas fa-plus text-xl"></i>
        <span class="text-xs font-medium">添加银行卡</span>
      </div>

      <div class="text-center mt-6">
        <p class="text-[10px] text-gray-400 flex items-center justify-center gap-1">
          <i class="fas fa-shield-alt text-[#c52e37]"></i> 
          银行级数据加密保护中
        </p>
      </div>
    </main>

    <!-- ================= 3. 添加银行卡全屏页 ================= -->
    <div 
      :class="[
        'fixed inset-0 bg-[#F5F7FA] z-50 transform transition-transform duration-300 flex flex-col',
        showAddCardPage ? 'translate-y-0' : 'translate-y-full'
      ]"
    >
      <!-- 导航 -->
      <div class="bg-white safe-top px-4 pb-3 flex justify-between items-center shadow-sm shrink-0 z-20">
        <button @click="closeAddCard" class="text-[16px] text-gray-600">取消</button>
        <div class="font-bold text-[17px] text-gray-900">添加银行卡</div>
        <div class="w-8"></div>
      </div>

      <div class="p-4 flex-1 overflow-y-auto">
        <div class="text-xs text-gray-500 mb-2 pl-2">请绑定持卡人本人的银行卡</div>
        
        <div class="bg-white rounded-xl overflow-hidden shadow-sm mb-6">
          <!-- 持卡人 -->
          <div class="flex items-center px-4 py-4 border-b border-gray-100">
            <span class="w-20 text-[15px] text-gray-800 font-medium">持卡人</span>
            <input 
              :value="realNameValue"
              type="text" 
              readonly
              :class="[
                'flex-1 text-[15px] outline-none bg-transparent',
                realName ? 'text-black' : 'text-gray-400'
              ]"
              placeholder="请先完成实名认证"
            >
            <i class="fas fa-info-circle text-gray-300 ml-2"></i>
          </div>
          
          <!-- 所属银行 -->
          <div 
            @click="showBankSelect = true"
            class="flex items-center px-4 py-4 border-b border-gray-100 active:bg-gray-50 cursor-pointer"
          >
            <span class="w-20 text-[15px] text-gray-800 font-medium">所属银行</span>
            <input 
              :value="newCard.bankName || '请选择所属银行'"
              type="text" 
              readonly
              :class="[
                'flex-1 text-[15px] outline-none bg-transparent pointer-events-none',
                newCard.bankName ? 'text-black' : 'text-gray-400'
              ]"
            >
            <i class="fas fa-chevron-right text-gray-300 text-xs ml-2"></i>
          </div>

          <!-- 卡号 -->
          <div class="flex items-center px-4 py-4">
            <span class="w-20 text-[15px] text-gray-800 font-medium">卡号</span>
            <input 
              v-model="newCard.cardNumber"
              @input="formatCardNumber"
              type="tel" 
              class="flex-1 text-[15px] text-black outline-none bg-transparent font-mono tracking-wide" 
              placeholder="请输入银行卡号" 
              maxlength="23"
            >
            <i class="fas fa-camera text-[#c52e37] text-lg ml-2"></i>
          </div>
        </div>

        <!-- 手机号 -->
        <div class="bg-white rounded-xl overflow-hidden shadow-sm mb-8">
          <div class="flex items-center px-4 py-4">
            <span class="w-20 text-[15px] text-gray-800 font-medium">手机号</span>
            <input 
              v-model="newCard.phone"
              type="tel" 
              class="flex-1 text-[15px] text-black outline-none bg-transparent" 
              placeholder="银行预留手机号" 
              maxlength="11"
            >
          </div>
        </div>

        <button 
          @click="submitCard"
          :disabled="!canSubmitCard"
          :class="[
            'w-full text-white py-3.5 rounded-xl font-bold text-[16px] shadow-lg active:scale-95 transition-transform',
            canSubmitCard 
              ? 'bg-[#c52e37]' 
              : 'bg-gray-300 opacity-50 cursor-not-allowed'
          ]"
        >
          下一步
        </button>
      </div>
    </div>

    <!-- ================= 4. 银行选择弹窗 ================= -->
    <div 
      v-if="showBankSelect"
      @click="showBankSelect = false"
      class="fixed inset-0 bg-black/50 z-[70] transition-opacity duration-200"
    ></div>
    <div 
      :class="[
        'fixed bottom-0 left-0 w-full bg-[#F2F2F7] rounded-t-2xl z-[71] transform transition-transform duration-300 pb-safe-bottom max-h-[60vh] flex flex-col',
        showBankSelect ? 'translate-y-0' : 'translate-y-full'
      ]"
    >
      <div class="bg-white p-4 text-center border-b border-gray-100 rounded-t-2xl relative">
        <span class="font-bold text-[16px]">选择银行</span>
        <div 
          @click="showBankSelect = false"
          class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
        >
          <i class="fas fa-times"></i>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto bg-white">
        <div 
          v-for="bank in bankList" 
          :key="bank.name"
          @click="selectBank(bank.name)"
          class="flex items-center px-5 py-4 border-b border-gray-50 active:bg-gray-50 cursor-pointer"
        >
          <div :class="['w-8 h-8 rounded-full flex items-center justify-center text-white mr-3', bank.color]">
            <i :class="['text-xs', bank.icon]"></i>
          </div>
          <span class="text-[15px]">{{ bank.name }}</span>
        </div>
      </div>
    </div>

    <!-- ================= 5. 底部操作菜单 ================= -->
    <div 
      v-if="showActionSheet"
      @click="closeCardOptions"
      class="fixed inset-0 bg-black/50 z-60 transition-opacity duration-200"
    ></div>
    <div 
      :class="[
        'fixed bottom-0 left-0 w-full bg-[#F2F2F7] rounded-t-2xl z-61 transform transition-transform duration-300 pb-safe-bottom',
        showActionSheet ? 'translate-y-0' : 'translate-y-full'
      ]"
    >
      <div class="bg-white mb-2 rounded-t-2xl overflow-hidden">
        <div class="py-3 text-center text-xs text-gray-400 border-b border-gray-100">管理卡片</div>
        <div 
          v-if="!currentCard?.isDefault"
          @click="setAsDefault"
          class="py-4 text-center text-[16px] text-blue-600 active:bg-gray-50 border-b border-gray-100 cursor-pointer"
        >
          设为默认收款卡
        </div>
        <div 
          @click="unbindCard"
          class="py-4 text-center text-[16px] text-red-500 active:bg-gray-50 cursor-pointer"
        >
          解除绑定
        </div>
      </div>
      <div 
        @click="closeCardOptions"
        class="bg-white py-4 text-center text-[16px] font-bold active:bg-gray-50 cursor-pointer"
      >
        取消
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
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getBankCards, addBankCard, setDefaultBankCard, deleteBankCard, getRealNameAuthStatus } from '../services/api'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

// 状态
const bankCards = ref([])
const showAddCardPage = ref(false)
const showBankSelect = ref(false)
const showActionSheet = ref(false)
const currentCard = ref(null)
const toastMessage = ref('')
// 确保 realName 是字符串类型，避免显示 [object Object]
const realName = computed(() => {
  const name = userStore.realName
  if (!name) return null
  // 如果是字符串，直接返回
  if (typeof name === 'string') return name.trim() || null
  // 如果是对象，尝试提取 realName 属性
  if (typeof name === 'object' && name !== null) {
    const extracted = name.realName || name.name || name.value || null
    return typeof extracted === 'string' ? extracted.trim() : null
  }
  return null
})

// 显示用的值，确保是字符串
const realNameValue = computed(() => {
  const name = realName.value
  return name || '请先完成实名认证'
})

const newCard = ref({
  bankName: '',
  cardNumber: '',
  accountName: '',
  phone: '',
  cardType: 'savings'
})

// 银行列表
const bankList = [
  { name: '中国建设银行', color: 'bg-[#00519E]', icon: 'fas fa-landmark' },
  { name: '中国工商银行', color: 'bg-[#C71B1E]', icon: 'fas fa-university' },
  { name: '招商银行', color: 'bg-[#B21F3A]', icon: 'fas fa-credit-card' },
  { name: '中国农业银行', color: 'bg-[#009174]', icon: 'fas fa-leaf' },
  { name: '中国银行', color: 'bg-[#B71C1C]', icon: 'fas fa-money-bill-wave' }
]

// 是否可以提交
const canSubmitCard = computed(() => {
  const cardNum = newCard.value.cardNumber.replace(/\s/g, '')
  return cardNum.length >= 16 && 
         newCard.value.bankName && 
         realName.value && // 必须完成实名认证
         newCard.value.phone.length === 11
})

// 获取银行卡渐变背景
const getCardGradient = (bankName) => {
  const gradients = {
    '中国建设银行': 'bg-gradient-to-r from-[#00519E] to-[#003D7A]',
    '中国工商银行': 'bg-gradient-to-r from-[#C71B1E] to-[#9E1518]',
    '招商银行': 'bg-gradient-to-r from-[#B21F3A] to-[#8B182D]',
    '中国农业银行': 'bg-gradient-to-r from-[#009174] to-[#00705A]',
    '中国银行': 'bg-gradient-to-r from-[#B71C1C] to-[#8F1515]'
  }
  return gradients[bankName] || 'bg-gradient-to-r from-gray-600 to-gray-800'
}

// 获取银行卡图标
const getCardIcon = (bankName) => {
  const icons = {
    '中国建设银行': 'fas fa-landmark',
    '中国工商银行': 'fas fa-university',
    '招商银行': 'fas fa-credit-card',
    '中国农业银行': 'fas fa-leaf',
    '中国银行': 'fas fa-money-bill-wave'
  }
  return icons[bankName] || 'fas fa-university'
}

// 格式化卡号（每4位加空格）
const formatCardNumber = (event) => {
  let value = event.target.value.replace(/\D/g, '')
  const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ')
  newCard.value.cardNumber = formatted
  
  // 自动识别银行（如果未选择）
  if (value.length >= 6 && !newCard.value.bankName) {
    if (value.startsWith('62')) {
      newCard.value.bankName = '中国建设银行'
    } else if (value.startsWith('4')) {
      newCard.value.bankName = '招商银行'
    } else if (value.startsWith('6222')) {
      newCard.value.bankName = '中国工商银行'
    }
  }
}

// 选择银行
const selectBank = (bankName) => {
  newCard.value.bankName = bankName
  showBankSelect.value = false
}

// 关闭添加卡片页面
const closeAddCard = () => {
  showAddCardPage.value = false
  // 重置表单
  newCard.value = {
    bankName: '',
    cardNumber: '',
    accountName: '',
    phone: '',
    cardType: 'savings'
  }
}

// 提交卡片
const submitCard = async () => {
  if (!canSubmitCard.value) {
    return
  }
  
  // 检查是否已完成实名认证
  if (!realName.value) {
    showToast('请先完成实名认证')
    setTimeout(() => {
      router.push('/profile/real-name-auth')
    }, 1500)
    return
  }
  
  const cardNum = newCard.value.cardNumber.replace(/\s/g, '')
  
  if (cardNum.length < 16) {
    showToast('请输入正确的银行卡号')
    return
  }
  
  try {
    showToast('正在验证卡片信息...')
    
    const result = await addBankCard({
      bankName: newCard.value.bankName,
      cardNumber: cardNum,
      cardType: newCard.value.cardType,
      accountName: realName.value // 使用实名认证的姓名
    })
    
    if (result.success) {
      showToast('添加成功')
      closeAddCard()
      await loadBankCards()
    } else {
      showToast(result.error || '添加失败，请重试')
    }
  } catch (error) {
    console.error('添加银行卡失败:', error)
    showToast('添加失败，请重试')
  }
}

// 打开卡片操作菜单
const openCardOptions = (card) => {
  currentCard.value = card
  showActionSheet.value = true
}

// 关闭卡片操作菜单
const closeCardOptions = () => {
  showActionSheet.value = false
  currentCard.value = null
}

// 设为默认
const setAsDefault = async () => {
  if (!currentCard.value) {
    return
  }
  
  try {
    const result = await setDefaultBankCard(currentCard.value.id)
    if (result.success) {
      showToast('已设为默认收款卡')
      await loadBankCards()
      closeCardOptions()
    } else {
      showToast(result.error || '设置失败，请重试')
    }
  } catch (error) {
    console.error('设置默认银行卡失败:', error)
    showToast('设置失败，请重试')
  }
}

// 解绑卡片
const unbindCard = async () => {
  if (!currentCard.value) {
    return
  }
  
  if (!confirm('确定要解绑这张银行卡吗？')) {
    return
  }
  
  try {
    const result = await deleteBankCard(currentCard.value.id)
    if (result.success) {
      showToast('解绑成功')
      await loadBankCards()
      closeCardOptions()
    } else {
      showToast(result.error || '解绑失败，请重试')
    }
  } catch (error) {
    console.error('解绑银行卡失败:', error)
    showToast('解绑失败，请重试')
  }
}

// 加载银行卡列表
const loadBankCards = async () => {
  try {
    const result = await getBankCards()
    if (result.success && result.data) {
      bankCards.value = result.data
    }
  } catch (error) {
    console.error('加载银行卡列表失败:', error)
  }
}

// 显示Toast
const showToast = (message) => {
  toastMessage.value = message
  setTimeout(() => {
    toastMessage.value = ''
  }, 1500)
}

// 组件挂载
// 加载实名认证信息（从数据库表 real_name_auth 读取）
const loadRealNameAuth = async () => {
  try {
    // 调用 getRealNameAuthStatus() 从数据库表 real_name_auth 读取
    const result = await getRealNameAuthStatus()
    console.log('[BankCardManageSub] getRealNameAuthStatus 返回结果:', result)
    
    if (result.success && result.data) {
      // 如果已通过审核，更新userStore中的realName
      if (result.data.status === 'approved' && result.data.realName) {
        // 确保 realName 是字符串类型
        const nameStr = typeof result.data.realName === 'string' 
          ? result.data.realName 
          : (result.data.realName?.realName || result.data.realName?.name || String(result.data.realName))
        
        console.log('[BankCardManageSub] 设置真实姓名:', nameStr, '类型:', typeof nameStr)
        userStore.setUser({ realName: nameStr })
        localStorage.setItem('juggleim_real_name', nameStr)
        console.log('[BankCardManageSub] userStore.realName 更新后:', userStore.realName)
      } else {
        // 如果未通过或未认证，清空 realName
        userStore.setUser({ realName: null })
        localStorage.removeItem('juggleim_real_name')
      }
    }
  } catch (error) {
    console.error('加载实名认证状态失败:', error)
  }
}

onMounted(async () => {
  await loadBankCards()
  await loadRealNameAuth()
})
</script>

<style scoped>
.safe-top {
  padding-top: max(12px, env(safe-area-inset-top));
}

.pb-safe-bottom {
  padding-bottom: max(20px, env(safe-area-inset-bottom));
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.card-pattern {
  background-image: radial-gradient(circle at 10% 20%, rgba(255,255,255,0.1) 0%, transparent 20%),
                    radial-gradient(circle at 90% 80%, rgba(255,255,255,0.1) 0%, transparent 20%);
}
</style>
