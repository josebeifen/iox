<template>
  <div class="bg-[#F5F7FA] font-[-apple-system,BlinkMacSystemFont,Segoe_UI,Helvetica,Arial,sans-serif] h-[100dvh] w-screen flex flex-col overflow-x-hidden [-webkit-tap-highlight-color:transparent]">
    
    <!-- 背景图 -->
    <div 
      class="fixed inset-0 w-screen h-[100dvh] bg-[url('/beijing-denglu-bai.jpg')] bg-center-top bg-cover bg-no-repeat z-0 overflow-hidden"
    >
      <div class="absolute w-96 h-96 -top-20 -right-20 rounded-full bg-[rgba(180,51,64,0.03)] border border-[rgba(180,51,64,0.05)]"></div>
      <div class="absolute w-64 h-64 bottom-20 -left-10 rounded-full bg-[rgba(180,51,64,0.03)] border border-[rgba(180,51,64,0.05)]"></div>
    </div>

    <div class="main-container relative z-10 px-6 flex-1 flex flex-col justify-center overflow-y-auto pb-[max(20px,env(safe-area-inset-bottom))]">
      
      <!-- 顶部 LOGO + 标语 -->
      <div class="text-center mb-8 shrink-0">
        <div class="w-24 h-24 bg-white/10 rounded-2xl mx-auto flex items-center justify-center shadow-[0_12px_30px_-8px_rgba(180,51,64,0.25)] mb-4">
          <img src="/xin.png" alt="logo" class="w-24 h-24 object-contain">
        </div>
      </div>

      <!-- 登录卡片 -->
      <div class="bg-white/20 backdrop-blur-sm rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 border border-white/30 w-full max-w-sm mx-auto">
        <h2 class="text-lg font-bold text-[#1A1A1A] mb-6 flex items-center gap-2">
          <span class="w-1 h-4 bg-[#b43340] rounded-full"></span>
          <span>账号登录</span>
        </h2>
        
        <form @submit.prevent="handleLogin" class="space-y-5">
          
          <!-- 账号 -->
          <div 
            :class="['bg-white rounded-xl flex items-center px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-all duration-300 ease-in-out border', 
                     focusState.phone ? 'border-[#b43340] bg-white shadow-[0_0_0_3px_rgba(180,51,64,0.08)]' : 'border-[#E5E7EB]']"
          >
            <div :class="['w-7 text-center border-r border-gray-200 mr-3 pr-2 transition-colors', focusState.phone ? 'text-[#b43340]' : 'text-gray-400']">
              <i class="fas fa-mobile-alt text-lg"></i>
            </div>
            <input 
              v-model="form.phone"
              type="tel" 
              maxlength="11"
              @focus="focusState.phone = true"
              @blur="focusState.phone = false"
              class="flex-1 bg-transparent outline-none text-base text-[#1A1A1A] placeholder-gray-400 font-medium"
              placeholder="请输入账号手机号码"
            >
          </div>

          <!-- 密码 -->
          <div 
            :class="['bg-white rounded-xl flex items-center px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-all duration-300 ease-in-out border', 
                     focusState.password ? 'border-[#b43340] bg-white shadow-[0_0_0_3px_rgba(180,51,64,0.08)]' : 'border-[#E5E7EB]']"
          >
            <div :class="['w-7 text-center border-r border-gray-200 mr-3 pr-2 transition-colors', focusState.password ? 'text-[#b43340]' : 'text-gray-400']">
              <i class="fas fa-lock text-base"></i>
            </div>
            <input 
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              @focus="focusState.password = true"
              @blur="focusState.password = false"
              class="flex-1 bg-transparent outline-none text-base text-[#1A1A1A] placeholder-gray-400 font-medium"
              placeholder="请输入密码"
            >
            <i 
              :class="['ml-2 cursor-pointer p-2 text-sm transition-colors', showPassword ? 'fas fa-eye text-[#b43340]' : 'fas fa-eye-slash text-gray-300']"
              @click="showPassword = !showPassword"
            ></i>
          </div>

          <!-- 记住账号 / 忘记密码 -->
          <div class="flex justify-between items-center pt-1 px-1 text-xs">
            <label class="relative flex items-center cursor-pointer select-none">
              <input 
                v-model="rememberMe"
                type="checkbox" 
                class="hidden"
              >
              <div :class="['w-4 h-4 border rounded mr-2 relative transition-colors flex-shrink-0', rememberMe ? 'bg-[#b43340] border-[#b43340]' : 'bg-white border-gray-300']">
                <i v-if="rememberMe" class="fas fa-check text-white text-[10px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></i>
              </div>
              <span class="text-[#999999]">记住账号</span>
            </label>
            <button 
              type="button" 
              @click="$router.push('/forgot-password')"
              class="text-[#b43340] font-medium active:opacity-80"
            >
              忘记密码?
            </button>
          </div>

          <!-- 登录按钮 -->
          <button 
            type="submit"
            :disabled="isSubmitting"
            :class="['w-full bg-gradient-to-r from-[#b43340] to-[#d64b56] text-white font-bold py-3.5 rounded-2xl shadow-[0_12px_30px_-8px_rgba(180,51,64,0.25)] active:scale-[0.98] transition-all text-[17px] mt-3 tracking-wide flex items-center justify-center gap-2', 
                     isSubmitting ? 'opacity-80 cursor-not-allowed' : '']"
          >
            <i class="fas fa-shield-alt text-sm opacity-90"></i>
            <span>{{ isSubmitting ? '登录中...' : '立即登录' }}</span>
          </button>

          <!-- 注册链接 -->
          <div class="text-center pt-2">
            <span class="text-xs text-[#999999]">还没有账号？</span>
            <button 
              type="button"
              @click="$router.push('/register')"
              class="text-[#b43340] font-medium text-xs ml-1 active:opacity-80"
            >
              立即注册
            </button>
          </div>
        </form>
      </div>
    </div>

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
  password: ''
})

// 焦点状态
const focusState = ref({
  phone: false,
  password: false
})

// 密码显示/隐藏
const showPassword = ref(false)

// 记住账号
const rememberMe = ref(true)

// 提交状态
const isSubmitting = ref(false)

// Toast 消息
const toastMessage = ref('')

// 显示 Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 2000)
}

// 处理登录
const handleLogin = async () => {
  const { phone, password } = form.value
  
  // 验证必填字段
  if (!phone || !password) {
    showToast('请填写账号和密码')
    return
  }
  
  // 验证手机号格式
  if (!/^1[3-9]\d{9}$/.test(phone)) {
    showToast('请输入正确的手机号码')
    return
  }
  
  isSubmitting.value = true
  
  try {
    // TODO: 调用登录 API 获取 token
    // 这里先使用模拟数据，实际应该调用后端 API
    // const result = await login({ phone, password })
    
    // 模拟登录成功（实际应该从 API 获取）
    // 使用测试账号的 token（从测试指南中获取）
    const testToken = 'Cgd0ZXN0YXBwGiD370ENKIo7r0-lO6E64sOQ7z80qaLHzUuM2pECmH36Jg=='
    const userId = phone
    
    // 保存用户信息
    userStore.setUser({
      userId: userId,
      token: testToken,
      nickname: phone
    })
    
    // 连接 IM 服务
    try {
      await imService.connect(userId, testToken)
      console.log('IM 连接成功')
    } catch (error) {
      console.error('IM 连接失败:', error)
      // 即使 IM 连接失败，也允许登录
    }
    
    // 跳转到首页（默认进入对话列表）
    const redirect = router.currentRoute.value.query.redirect || '/main/conversations'
    router.push(redirect)
    
  } catch (error) {
    console.error('登录失败:', error)
    showToast(error?.message || '登录失败，请重试')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow-y: auto;
  padding-bottom: max(20px, env(safe-area-inset-bottom));
}
</style>
