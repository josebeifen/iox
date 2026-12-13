<template>
  <div class="bg-[#F5F7FA] font-[-apple-system,BlinkMacSystemFont,Segoe_UI,Helvetica,Arial,sans-serif] h-[100dvh] w-screen flex flex-col overflow-x-hidden [-webkit-tap-highlight-color:transparent]">
    
    <!-- 背景图 -->
    <div 
      class="fixed inset-0 w-screen h-[100dvh] bg-[url('/beijing-zhuce-bai.jpg')] bg-center-top bg-cover bg-no-repeat z-0 overflow-hidden"
    >
      <div class="absolute w-96 h-96 -top-32 -right-32 rounded-full bg-[rgba(180,51,64,0.02)] border border-[rgba(180,51,64,0.04)]"></div>
      <div class="absolute w-64 h-64 top-40 -left-20 rounded-full bg-[rgba(180,51,64,0.02)] border border-[rgba(180,51,64,0.04)]"></div>
    </div>

    <!-- 顶部返回 -->
    <header class="relative z-20 px-5 pt-[max(12px,env(safe-area-inset-top))] pb-0 flex items-center shrink-0">
      <button 
        @click="$router.back()"
        class="w-9 h-9 flex items-center justify-center bg-white/85 rounded-full shadow-sm active:bg-gray-100 transition-colors text-[#1A1A1A] border border-white/70"
      >
        <i class="fas fa-arrow-left text-sm"></i>
      </button>
    </header>

    <!-- 内容 -->
    <main class="relative z-10 px-6 flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pt-2 pb-[max(20px,env(safe-area-inset-bottom))]">
      
      <!-- LOGO + 标题 -->
      <div class="text-center mb-6 shrink-0 relative z-20">
        <div class="w-24 h-24 bg-white/10 rounded-2xl mx-auto flex items-center justify-center shadow-[0_12px_30px_-8px_rgba(180,51,64,0.25)] mb-4">
          <img src="/xin.png" alt="logo" class="w-24 h-24 object-contain">
        </div>
      </div>

      <!-- 半透明卡片 -->
      <div class="max-w-sm mx-auto w-full bg-white/82 backdrop-blur-md rounded-3xl shadow-[0_12px_30px_-8px_rgba(180,51,64,0.25)] border border-white/60 px-5 py-6 mt-2 mb-8">
        
        <div class="mb-4">
          <h2 class="text-lg font-bold text-[#1A1A1A] mb-1.5 flex items-center gap-2">
            <span class="w-1 h-4 bg-[#b43340] rounded-full"></span>
            <span>注册账号</span>
          </h2>
          <p class="text-xs text-[#999999]">创建您的账号，开启精彩之旅</p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-3.5">
          
          <!-- 手机号 -->
          <div 
            :class="['bg-white rounded-xl flex items-center px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 ease-in-out border', 
                     focusState.phone ? 'border-[#b43340] bg-white shadow-[0_0_0_3px_rgba(180,51,64,0.05)]' : 'border-[#E5E7EB]']"
          >
            <div :class="['w-7 flex justify-center mr-2 transition-colors', focusState.phone ? 'text-[#b43340]' : 'text-gray-400']">
              <i class="fas fa-mobile-alt text-lg"></i>
            </div>
            <input 
              v-model="form.phone"
              type="tel" 
              maxlength="11"
              @focus="focusState.phone = true"
              @blur="focusState.phone = false"
              class="flex-1 bg-transparent outline-none text-[15px] text-[#1A1A1A] placeholder-gray-400"
              placeholder="请输入手机号码"
            >
          </div>

          <!-- 验证码 -->
          <div 
            :class="['bg-white rounded-xl flex items-center px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 ease-in-out border', 
                     focusState.code ? 'border-[#b43340] bg-white shadow-[0_0_0_3px_rgba(180,51,64,0.05)]' : 'border-[#E5E7EB]']"
          >
            <div :class="['w-7 flex justify-center mr-2 transition-colors', focusState.code ? 'text-[#b43340]' : 'text-gray-400']">
              <i class="fas fa-sms text-sm"></i>
            </div>
            <input 
              v-model="form.code"
              type="text"
              maxlength="6"
              @focus="focusState.code = true"
              @blur="focusState.code = false"
              class="flex-1 bg-transparent outline-none text-[15px] text-[#1A1A1A] placeholder-gray-400"
              placeholder="请输入验证码"
            >
            <button 
              type="button"
              @click="sendCode"
              :disabled="codeCountdown > 0"
              :class="['ml-2 text-xs px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap', 
                       codeCountdown > 0 ? 'text-gray-400 bg-gray-100 cursor-not-allowed' : 'text-[#b43340] bg-[#b43340]/10 active:bg-[#b43340]/20']"
            >
              {{ codeCountdown > 0 ? `${codeCountdown}s` : '获取验证码' }}
            </button>
          </div>

          <!-- 密码 -->
          <div 
            :class="['bg-white rounded-xl flex items-center px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 ease-in-out border', 
                     focusState.password ? 'border-[#b43340] bg-white shadow-[0_0_0_3px_rgba(180,51,64,0.05)]' : 'border-[#E5E7EB]']"
          >
            <div :class="['w-7 flex justify-center mr-2 transition-colors', focusState.password ? 'text-[#b43340]' : 'text-gray-400']">
              <i class="fas fa-lock text-sm"></i>
            </div>
            <input 
              v-model="form.password"
              :type="showPassword.password ? 'text' : 'password'"
              @focus="focusState.password = true"
              @blur="focusState.password = false"
              class="flex-1 bg-transparent outline-none text-[15px] text-[#1A1A1A] placeholder-gray-400"
              placeholder="设置密码（至少6位）"
            >
            <i 
              :class="['ml-2 cursor-pointer p-1 text-sm transition-colors', showPassword.password ? 'fas fa-eye text-[#b43340]' : 'fas fa-eye-slash text-gray-300']"
              @click="togglePassword('password')"
            ></i>
          </div>

          <!-- 确认密码 -->
          <div 
            :class="['bg-white rounded-xl flex items-center px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 ease-in-out border', 
                     focusState.confirmPassword ? 'border-[#b43340] bg-white shadow-[0_0_0_3px_rgba(180,51,64,0.05)]' : 'border-[#E5E7EB]']"
          >
            <div :class="['w-7 flex justify-center mr-2 transition-colors', focusState.confirmPassword ? 'text-[#b43340]' : 'text-gray-400']">
              <i class="fas fa-check-circle text-sm"></i>
            </div>
            <input 
              v-model="form.confirmPassword"
              :type="showPassword.confirmPassword ? 'text' : 'password'"
              @focus="focusState.confirmPassword = true"
              @blur="focusState.confirmPassword = false"
              class="flex-1 bg-transparent outline-none text-[15px] text-[#1A1A1A] placeholder-gray-400"
              placeholder="确认密码"
            >
            <i 
              :class="['ml-2 cursor-pointer p-1 text-sm transition-colors', showPassword.confirmPassword ? 'fas fa-eye text-[#b43340]' : 'fas fa-eye-slash text-gray-300']"
              @click="togglePassword('confirmPassword')"
            ></i>
          </div>

          <!-- 协议同意 -->
          <div class="flex items-start pt-1">
            <label class="relative flex items-start cursor-pointer select-none">
              <input 
                v-model="agreeTerms"
                type="checkbox" 
                class="hidden"
              >
              <div :class="['w-4 h-4 border rounded mr-2 mt-0.5 relative transition-colors flex-shrink-0', agreeTerms ? 'bg-black border-black' : 'bg-white border-black']">
                <i v-if="agreeTerms" class="fas fa-check text-white text-[10px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></i>
              </div>
              <span class="text-xs text-[#666666] leading-relaxed">
                我已阅读并同意
                <button type="button" class="text-[#b43340]">《用户协议》</button>
                和
                <button type="button" class="text-[#b43340]">《隐私政策》</button>
              </span>
            </label>
          </div>

          <!-- 提交按钮 -->
          <button 
            type="submit"
            :disabled="isSubmitting"
            :class="['w-full bg-gradient-to-r from-[#b43340] to-[#d64b56] text-white font-bold py-3.5 rounded-2xl shadow-[0_12px_30px_-8px_rgba(180,51,64,0.25)] transition-all text-[17px] tracking-wide mt-4', 
                     isSubmitting ? 'opacity-80 cursor-not-allowed' : 'active:scale-[0.98]']"
          >
            {{ isSubmitting ? '注册中...' : '立即注册' }}
          </button>

          <!-- 登录链接 -->
          <div class="text-center pt-2">
            <span class="text-xs text-[#999999]">已有账号？</span>
            <button 
              type="button"
              @click="$router.push('/login')"
              class="text-[#b43340] font-medium text-xs ml-1 active:opacity-80"
            >
              立即登录
            </button>
          </div>

        </form>
      </div>
    </main>

    <!-- Toast 提示 -->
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
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-3 rounded-xl text-sm z-[100] shadow-lg text-center"
      >
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import imService from '../services/im'

const router = useRouter()
const userStore = useUserStore()

// 表单数据
const form = ref({
  phone: '',
  code: '',
  password: '',
  confirmPassword: ''
})

// 验证码倒计时
const codeCountdown = ref(0)

// 焦点状态
const focusState = ref({
  phone: false,
  code: false,
  password: false,
  confirmPassword: false
})

// 密码显示/隐藏
const showPassword = ref({
  password: false,
  confirmPassword: false
})

// 同意协议
const agreeTerms = ref(false)

// 提交状态
const isSubmitting = ref(false)

// Toast 消息
const toastMessage = ref('')

// 切换密码显示
const togglePassword = (field) => {
  showPassword.value[field] = !showPassword.value[field]
}

// 发送验证码
const sendCode = async () => {
  const { phone } = form.value
  
  if (!phone) {
    showToast('请先输入手机号码')
    return
  }
  
  if (!/^1[3-9]\d{9}$/.test(phone)) {
    showToast('请输入正确的手机号码')
    return
  }
  
  // TODO: 调用发送验证码 API
  // await sendSmsCode({ phone })
  
  // 开始倒计时
  codeCountdown.value = 60
  const timer = setInterval(() => {
    codeCountdown.value--
    if (codeCountdown.value <= 0) {
      clearInterval(timer)
    }
  }, 1000)
  
  showToast('验证码已发送')
}

// 显示 Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 2000)
}

// 处理提交
const handleSubmit = async () => {
  const { phone, code, password, confirmPassword } = form.value
  
  // 验证必填字段
  if (!phone || !code || !password || !confirmPassword) {
    showToast('请填写完整信息')
    return
  }
  
  // 验证手机号格式
  if (!/^1[3-9]\d{9}$/.test(phone)) {
    showToast('请输入正确的手机号码')
    return
  }
  
  // 验证密码长度
  if (password.length < 6) {
    showToast('密码长度至少6位')
    return
  }
  
  // 验证密码一致性
  if (password !== confirmPassword) {
    showToast('两次输入的密码不一致')
    return
  }
  
  // 验证协议
  if (!agreeTerms.value) {
    showToast('请先同意用户协议和隐私政策')
    return
  }
  
  isSubmitting.value = true
  
  try {
    // TODO: 调用注册 API
    // const result = await register({ phone, code, password })
    
    // 模拟注册成功（实际应该从 API 获取）
    const testToken = 'Cgd0ZXN0YXBwGiD370ENKIo7r0-lO6E64sOQ7z80qaLHzUuM2pECmH36Jg=='
    const userId = phone
    
    // 保存用户信息（设置默认头像为 /nv-0.png）
    userStore.setUser({
      userId: userId,
      token: testToken,
      nickname: phone,
      avatar: '/nv-0.png'
    })
    
    // 保存默认头像到 localStorage（用于模拟后端存储）
    localStorage.setItem(`juggleim_user_avatar_${userId}`, '/nv-0.png')
    
    // 连接 IM 服务
    try {
      await imService.connect(userId, testToken)
      console.log('IM 连接成功')
    } catch (error) {
      console.error('IM 连接失败:', error)
    }
    
    showToast('注册成功')
    
    // 延迟跳转到设置交易密码页面（首次注册需要设置交易密码）
    setTimeout(() => {
      router.push('/profile/set-trade-password?from=register')
    }, 1000)
    
  } catch (error) {
    console.error('注册失败:', error)
    showToast(error?.message || '注册失败，请重试')
  } finally {
    isSubmitting.value = false
  }
}
</script>
