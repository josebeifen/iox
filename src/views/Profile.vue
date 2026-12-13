<template>
  <div class="bg-[#F5F7FA] min-h-screen pb-[calc(60px+env(safe-area-inset-bottom))]">
    
    <!-- 头部背景 -->
    <div class="header-bg-container absolute top-0 left-0 w-full h-[320px] bg-gradient-to-br from-[#EB3C31] via-[#e3a19d] to-[#F5F7FA] rounded-b-[40px] overflow-hidden z-0">
      <div class="absolute w-64 h-64 -top-10 -right-10 rounded-full border border-white/5 bg-white/2"></div>
      <div class="absolute w-40 h-40 top-20 -left-10 rounded-full border border-white/5 bg-white/2"></div>
    </div>

    <!-- 顶部导航 -->
    <header class="relative z-20 px-5 flex justify-between items-center text-white pt-[max(12px,env(safe-area-inset-top))] mb-6">
      <div class="w-8"></div>
      <div class="text-[17px] font-semibold tracking-wide opacity-90">个人中心</div>
      <div class="w-8 flex justify-end relative">
        <i class="far fa-bell text-lg"></i>
        <span class="absolute top-0 right-0.5 w-2 h-2 bg-[#D4B06A] rounded-full border border-white/30"></span>
      </div>
    </header>

    <main class="relative z-10 px-4">
      
      <!-- 用户信息卡片 -->
      <div class="flex items-center gap-4 text-white mb-6 pl-2">
        <div class="relative">
          <div class="w-[68px] h-[68px] rounded-full p-[2px] bg-gradient-to-b from-[#F3E5C2] to-[#D4B06A] shadow-lg">
            <img :src="userAvatar" class="w-full h-full rounded-full object-cover border-2 border-[#C2261C]">
          </div>
          <div class="absolute -bottom-1 -right-1 bg-[#1F1F1F] text-[#EBCB8B] text-[9px] font-bold px-1.5 py-[1px] rounded border border-[#EBCB8B]/30 shadow-sm">
            SVIP
          </div>
        </div>
        
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1 flex-wrap">
            <h2 class="text-xl font-bold tracking-tight">{{ userStore.nickname?.value || userStore.userId?.value || '未设置昵称' }}</h2>
            <div 
              :class="[
                'bg-white/10 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-medium flex items-center gap-1 border border-white/10',
                authStatus === 'approved' ? 'text-white/90' : 'text-white/60'
              ]"
            >
              <span>{{ authStatusText }}</span>
              <i 
                :class="[
                  'text-xs',
                  authStatus === 'approved' ? 'fas fa-check-circle text-green-500' : 'fas fa-times-circle text-gray-400'
                ]"
              ></i>
            </div>
            <div class="bg-white/10 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-white/90 font-medium flex items-center gap-1 border border-white/10">
              UID: {{ userStore.userId?.value?.slice(0, 8) || 'N/A' }}
            </div>
          </div>
          <div class="flex justify-between items-center pr-2">
            <div class="text-white/70 text-sm font-light tracking-wide">{{ maskedPhone }}</div>
            <button 
              @click="$router.push('/profile/user-info')"
              class="flex items-center gap-1 text-xs text-white/80 bg-black/10 px-2.5 py-1 rounded-full active:bg-black/20 backdrop-blur-sm border border-white/10"
            >
              设置 <i class="fas fa-angle-right text-[10px]"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- 资产卡片（可折叠） -->
      <div class="bg-white rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)] border border-gray-50 relative overflow-hidden mb-5">
        <div class="absolute -top-10 -right-10 w-40 h-40 bg-[#D4B06A]/10 blur-[50px] rounded-full pointer-events-none"></div>
        
        <div class="rounded-2xl overflow-hidden relative z-10">
          <div 
            @click="toggleWallet"
            class="px-5 py-4 flex justify-between items-center border-b border-gray-100 cursor-pointer bg-gray-50/40 transition-colors active:bg-gray-50/80"
          >
            <div class="flex items-center gap-2">
              <div class="w-1 h-3 bg-[#D4B06A] rounded-full shadow-sm"></div>
              <span class="text-sm font-bold text-[#3E2B26] tracking-wide">我的资产</span>
              <div 
                @click.stop="toggleEye"
                class="ml-2 w-6 h-6 rounded-full flex items-center justify-center active:bg-gray-200/50 transition-all"
              >
                <i :class="['fas text-xs', showBalance ? 'fa-eye text-gray-400' : 'fa-eye-slash text-gray-400']"></i>
              </div>
            </div>
            <div class="flex items-center gap-1 text-xs text-gray-400 font-medium">
              <span>总览</span>
              <i :class="['fas fa-chevron-down text-[10px] transition-transform duration-300', walletExpanded ? 'rotate-180' : '']"></i>
            </div>
          </div>

          <transition name="wallet">
            <div v-if="walletExpanded" class="p-5 bg-white">
              <div class="grid grid-cols-3 gap-2 text-center">
                <!-- 补贴钱包 -->
                <div class="flex flex-col items-center justify-center gap-1.5 cursor-pointer rounded-lg p-2 h-[72px] transition-colors active:bg-gray-50 border border-[#e0e2e3]">
                  <span class="text-[11px] text-gray-500">补贴钱包</span>
                  <span class="text-xl font-bold text-gray-900 tracking-tight">{{ showBalance ? formatBalance(userStore.subsidyWallet?.value || 0) : '****' }}</span>
                </div>

                <!-- 金豆钱包 -->
                <div class="flex flex-col items-center justify-center gap-1.5 cursor-pointer rounded-lg p-2 h-[72px] transition-colors active:bg-gray-50 border border-[#c9ac73]">
                  <span class="text-[11px] text-gray-500">金豆钱包</span>
                  <span class="text-xl font-bold text-[#D4B06A] tracking-tight">{{ showBalance ? formatNumber(userStore.beanWallet?.value || 0) : '****' }}</span>
                </div>

                <!-- 薪资钱包 -->
                <div class="flex flex-col items-center justify-center gap-1.5 cursor-pointer rounded-lg p-2 h-[72px] transition-colors active:bg-gray-50 border border-[#e0e2e3]">
                  <span class="text-[11px] text-gray-500">薪资钱包</span>
                  <span class="text-xl font-bold text-gray-900 tracking-tight">{{ showBalance ? formatNumber(userStore.salaryWallet?.value || 0) : '****' }}</span>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <!-- 快捷功能 -->
      <div class="bg-white rounded-2xl p-4 shadow-[0_4px_16px_rgba(0,0,0,0.04)] mb-5">
        <div class="grid grid-cols-4 gap-2">
          <!-- 邀请好友 -->
          <div @click="$router.push('/profile/invite-friend')" class="flex flex-col items-center gap-2 cursor-pointer active:opacity-60 transition-opacity">
            <div class="w-11 h-11 rounded-[14px] bg-red-50 flex items-center justify-center text-red-500 shadow-sm border border-red-100/50">
              <i class="fas fa-share-alt text-lg"></i>
            </div>
            <span class="text-xs font-medium text-gray-700">邀请好友</span>
          </div>

          <!-- 金豆兑换 -->
          <div @click="$router.push('/profile/bean-exchange')" class="flex flex-col items-center gap-2 cursor-pointer active:opacity-60 transition-opacity">
            <div class="w-11 h-11 rounded-[14px] bg-orange-50 flex items-center justify-center text-orange-500 shadow-sm border border-orange-100/50">
              <i class="fas fa-coins text-lg"></i>
            </div>
            <span class="text-xs font-medium text-gray-700">金豆兑换</span>
          </div>

          <!-- 账单明细 -->
          <div @click="$router.push('/profile/bill-detail')" class="flex flex-col items-center gap-2 cursor-pointer active:opacity-60 transition-opacity">
            <div class="w-11 h-11 rounded-[14px] bg-purple-50 flex items-center justify-center text-purple-600 shadow-sm border border-purple-100/50">
              <i class="fas fa-file-invoice text-lg"></i>
            </div>
            <span class="text-xs font-medium text-gray-700">账单明细</span>
          </div>

          <!-- 每日签到 -->
          <div @click="$router.push('/main/checkin')" class="flex flex-col items-center gap-2 cursor-pointer active:opacity-60 transition-opacity">
            <div class="w-11 h-11 rounded-[14px] bg-green-50 flex items-center justify-center text-green-600 shadow-sm border border-green-100/50">
              <i class="fas fa-calendar-check text-lg"></i>
            </div>
            <span class="text-xs font-medium text-gray-700">每日签到</span>
          </div>
        </div>
      </div>

      <!-- 设置菜单 -->
      <div class="space-y-4 pb-4">
        <div class="bg-white rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden">
          <!-- 余额提现 -->
          <div 
            @click="$router.push('/profile/withdraw')"
            class="px-5 py-4 flex justify-between items-center active:bg-gray-50 cursor-pointer border-b border-gray-50"
          >
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">
                <i class="fas fa-wallet"></i>
              </div>
              <span class="text-sm font-medium text-gray-800">余额提现</span>
            </div>
            <i class="fas fa-chevron-right text-xs text-gray-300"></i>
          </div>

          <!-- 银行卡管理 -->
          <div 
            @click="$router.push('/profile/bank-card')"
            class="px-5 py-4 flex justify-between items-center active:bg-gray-50 cursor-pointer border-b border-gray-50"
          >
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">
                <i class="fas fa-credit-card"></i>
              </div>
              <span class="text-sm font-medium text-gray-800">银行卡管理</span>
            </div>
            <i class="fas fa-chevron-right text-xs text-gray-300"></i>
          </div>

          <!-- 交易密码 -->
          <div 
            @click="$router.push('/profile/set-trade-password')"
            class="px-5 py-4 flex justify-between items-center active:bg-gray-50 cursor-pointer"
          >
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs">
                <i class="fas fa-shield-alt"></i>
              </div>
              <span class="text-sm font-medium text-gray-800">交易密码</span>
            </div>
            <i class="fas fa-chevron-right text-xs text-gray-300"></i>
          </div>
        </div>

        <!-- 实名认证 -->
        <div class="bg-white rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden">
          <div 
            @click="$router.push('/profile/real-name-auth')"
            class="px-5 py-4 flex justify-between items-center active:bg-gray-50 cursor-pointer"
          >
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center text-xs">
                <i class="fas fa-id-card"></i>
              </div>
              <span class="text-sm font-medium text-gray-800">实名认证</span>
            </div>
            <i class="fas fa-chevron-right text-xs text-gray-300"></i>
          </div>
        </div>

        <!-- 会员转账 -->
        <div class="bg-white rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden">
          <div 
            @click="$router.push('/main/transfer')"
            class="px-5 py-4 flex justify-between items-center active:bg-gray-50 cursor-pointer"
          >
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs">
                <i class="fas fa-paper-plane"></i>
              </div>
              <span class="text-sm font-medium text-gray-800">会员转账</span>
            </div>
            <i class="fas fa-chevron-right text-xs text-gray-300"></i>
          </div>
        </div>
        
        <!-- 退出登录 -->
        <div class="text-center py-2">
          <button 
            @click="handleLogout"
            class="text-xs text-gray-400 font-medium active:text-gray-600"
          >
            退出当前账号
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import imService from '../services/im'
import { getUserWallets, updateUserWallets, getRealNameAuthStatus } from '../services/api'

const router = useRouter()
const userStore = useUserStore()

// 资产卡片状态
const walletExpanded = ref(true)
const showBalance = ref(true)

// 用户头像（从 userStore 获取）
const userAvatar = computed(() => {
  // 优先使用自定义头像（base64 格式）
  const customAvatar = userStore.avatar?.value
  if (customAvatar && customAvatar.trim() !== '' && customAvatar.startsWith('data:')) {
    console.log('[Profile] 使用自定义头像，长度:', customAvatar.length)
    return customAvatar
  }
  
  // 否则根据性别返回默认头像
  const gender = userStore.gender?.value
  console.log('[Profile] 头像信息:', { 
    hasCustomAvatar: !!customAvatar, 
    gender,
    avatarValue: customAvatar?.substring(0, 50) || 'null'
  })
  
  if (gender === 'male') {
    return '/nan-1.png'
  } else if (gender === 'female') {
    return '/nv-2.png'
  }
  
  // 默认头像
  return '/nv-0.png'
})

// 切换钱包展开/折叠
const toggleWallet = () => {
  walletExpanded.value = !walletExpanded.value
}

// 切换余额显示/隐藏
const toggleEye = () => {
  showBalance.value = !showBalance.value
}

// 手机号脱敏显示
const maskedPhone = computed(() => {
  const phone = userStore.userId?.value || ''
  if (phone && phone.length === 11) {
    return `${phone.slice(0, 3)}****${phone.slice(7)}`
  }
  return phone || '未绑定'
})

// 格式化余额（带小数点）
const formatBalance = (val) => {
  return val.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// 格式化数字（不带小数点）
const formatNumber = (val) => {
  return val.toLocaleString('zh-CN')
}

// 加载钱包数据
const loadWallets = async () => {
  try {
    const wallets = await getUserWallets()
    if (wallets.success && wallets.data) {
      // 使用数据库返回的值，如果为 undefined 或 null 则使用 0
      userStore.updateWallets({
        subsidyWallet: wallets.data.subsidyWallet ?? 0,
        beanWallet: wallets.data.beanWallet ?? 0,
        salaryWallet: wallets.data.salaryWallet ?? 0
      })
    }
  } catch (error) {
    console.error('加载钱包数据失败:', error)
  }
}

// 退出登录
const handleLogout = async () => {
  if (confirm('确定要退出登录吗？')) {
    try {
      // 断开 IM 连接
      if (imService.isConnected) {
        imService.disconnect()
      }
      
      // 清除用户信息
      userStore.clearUser()
      
      // 跳转到登录页
      router.replace('/login')
    } catch (error) {
      console.error('退出登录失败:', error)
    }
  }
}

// 认证状态
const authStatus = ref('unverified') // unverified, pending, approved, rejected

// 认证状态文本
const authStatusText = computed(() => {
  const statusMap = {
    'approved': '已认证',
    'pending': '审核中',
    'rejected': '未认证',
    'unverified': '未认证'
  }
  return statusMap[authStatus.value] || '未认证'
})

// 加载认证状态
const loadAuthStatus = async () => {
  try {
    const result = await getRealNameAuthStatus()
    if (result.success && result.data) {
      authStatus.value = result.data.status || 'unverified'
      
      // 如果已通过，更新userStore中的realName
      if (result.data.status === 'approved' && result.data.realName) {
        userStore.setUser({ realName: result.data.realName })
        localStorage.setItem('juggleim_real_name', result.data.realName)
      }
    }
  } catch (error) {
    console.error('加载认证状态失败:', error)
  }
}

// 组件挂载时加载钱包数据和认证状态
onMounted(() => {
  loadWallets()
  loadAuthStatus()
})
</script>

<style scoped>
.header-bg-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 320px;
  background: linear-gradient(160deg, #EB3C31 0%, #e3a19d 60%, #F5F7FA 95%);
  border-bottom-left-radius: 40px;
  border-bottom-right-radius: 40px;
  z-index: 0;
  overflow: hidden;
}

.wallet-enter-active,
.wallet-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  max-height: 200px;
  opacity: 1;
}

.wallet-enter-from,
.wallet-leave-to {
  max-height: 0;
  opacity: 0;
  padding-top: 0;
  padding-bottom: 0;
}
</style>
