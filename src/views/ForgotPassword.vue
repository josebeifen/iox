<template>
  <div class="bg-[#F5F7FA] font-[-apple-system,BlinkMacSystemFont,Segoe_UI,Helvetica,Arial,sans-serif] h-[100dvh] w-screen flex flex-col overflow-x-hidden [-webkit-tap-highlight-color:transparent]">
    
    <!-- 背景图 -->
    <div 
      class="fixed inset-0 w-screen h-[100dvh] bg-[url('/beijing-zhaohuimima-bai.jpg')] bg-center-top bg-cover bg-no-repeat z-0 overflow-hidden"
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
            <span>找回密码</span>
          </h2>
          <p class="text-xs text-[#999999]">验证身份信息重置您的登录密码</p>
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
              placeholder="请输入注册手机号"
            >
          </div>

          <!-- 真实姓名 -->
          <div 
            :class="['bg-white rounded-xl flex items-center px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 ease-in-out border', 
                     focusState.name ? 'border-[#b43340] bg-white shadow-[0_0_0_3px_rgba(180,51,64,0.05)]' : 'border-[#E5E7EB]']"
          >
            <div :class="['w-7 flex justify-center mr-2 transition-colors', focusState.name ? 'text-[#b43340]' : 'text-gray-400']">
              <i class="fas fa-user text-sm"></i>
            </div>
            <input 
              v-model="form.name"
              type="text"
              @focus="focusState.name = true"
              @blur="focusState.name = false"
              class="flex-1 bg-transparent outline-none text-[15px] text-[#1A1A1A] placeholder-gray-400"
              placeholder="请输入真实姓名"
            >
          </div>

          <!-- 身份证号 -->
          <div 
            :class="['bg-white rounded-xl flex items-center px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 ease-in-out border', 
                     focusState.idCard ? 'border-[#b43340] bg-white shadow-[0_0_0_3px_rgba(180,51,64,0.05)]' : 'border-[#E5E7EB]']"
          >
            <div :class="['w-7 flex justify-center mr-2 transition-colors', focusState.idCard ? 'text-[#b43340]' : 'text-gray-400']">
              <i class="fas fa-id-card text-sm"></i>
            </div>
            <input 
              v-model="form.idCard"
              type="text" 
              maxlength="18"
              @focus="focusState.idCard = true"
              @blur="focusState.idCard = false"
              class="flex-1 bg-transparent outline-none text-[15px] text-[#1A1A1A] placeholder-gray-400"
              placeholder="请输入身份证号码"
            >
          </div>

          <!-- 验证码 -->
          <div 
            :class="['bg-white rounded-xl flex items-center px-4 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 ease-in-out border', 
                     focusState.captcha ? 'border-[#b43340] bg-white shadow-[0_0_0_3px_rgba(180,51,64,0.05)]' : 'border-[#E5E7EB]']"
          >
            <div :class="['w-7 flex justify-center mr-2 transition-colors', focusState.captcha ? 'text-[#b43340]' : 'text-gray-400']">
              <i class="fas fa-shield-alt text-sm"></i>
            </div>
            <input 
              v-model="form.captcha"
              type="text"
              maxlength="4"
              @focus="focusState.captcha = true"
              @blur="focusState.captcha = false"
              class="flex-1 bg-transparent outline-none text-[15px] text-[#1A1A1A] placeholder-gray-400"
              placeholder="请输入验证码"
            >
            <!-- 验证码图片 -->
            <div 
              @click="refreshCaptcha"
              class="ml-2 cursor-pointer border border-gray-200 rounded px-2 py-1 hover:border-[#b43340] transition-colors"
              title="点击刷新验证码"
            >
              <img 
                :src="captchaImage" 
                alt="验证码" 
                class="w-20 h-8 object-contain"
              >
            </div>
          </div>

          <!-- 新密码 -->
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
              placeholder="设置新密码"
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
              placeholder="确认新密码"
            >
            <i 
              :class="['ml-2 cursor-pointer p-1 text-sm transition-colors', showPassword.confirmPassword ? 'fas fa-eye text-[#b43340]' : 'fas fa-eye-slash text-gray-300']"
              @click="togglePassword('confirmPassword')"
            ></i>
          </div>

          <!-- 提交按钮 -->
          <button 
            type="submit"
            :disabled="isSubmitting"
            :class="['w-full bg-gradient-to-r from-[#b43340] to-[#d64b56] text-white font-bold py-3.5 rounded-2xl shadow-[0_12px_30px_-8px_rgba(180,51,64,0.25)] transition-all text-[17px] tracking-wide mt-4', 
                     isSubmitting ? 'opacity-80 cursor-not-allowed' : 'active:scale-[0.98]']"
          >
            {{ isSubmitting ? '验证并重置中...' : '立即重置' }}
          </button>

          <!-- 联系客服 -->
          <div class="mt-4 pt-2 text-center">
            <p class="text-xs text-gray-400">
              如忘记实名信息，请
              <button 
                type="button"
                @click="contactService"
                class="text-[#b43340] font-medium"
              >
                联系客服
              </button>
            </p>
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
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { resetPassword, generateCaptcha } from '@/services/api'

const router = useRouter()

// 表单数据
const form = ref({
  phone: '',
  name: '',
  idCard: '',
  password: '',
  confirmPassword: '',
  captcha: ''
})

// 验证码
const captchaCode = ref('')
const captchaImage = ref('')

// 焦点状态
const focusState = ref({
  phone: false,
  name: false,
  idCard: false,
  password: false,
  confirmPassword: false,
  captcha: false
})

// 密码显示/隐藏
const showPassword = ref({
  password: false,
  confirmPassword: false
})

// 提交状态
const isSubmitting = ref(false)

// Toast 消息
const toastMessage = ref('')

// 切换密码显示
const togglePassword = (field) => {
  showPassword.value[field] = !showPassword.value[field]
}

// 刷新验证码
const refreshCaptcha = () => {
  const { code, image } = generateCaptcha()
  captchaCode.value = code
  captchaImage.value = image
  form.value.captcha = '' // 清空输入
}

// 显示 Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 2000)
}

// 联系客服
const contactService = () => {
  // TODO: 打开客服页面或弹窗
  showToast('客服功能开发中')
}

// 处理提交
const handleSubmit = async () => {
  const { phone, name, idCard, password, confirmPassword, captcha } = form.value
  
  // 验证必填字段
  if (!phone || !name || !idCard || !password || !confirmPassword || !captcha) {
    showToast('请填写完整信息')
    return
  }
  
  // 验证手机号格式
  if (!/^1[3-9]\d{9}$/.test(phone)) {
    showToast('请输入正确的手机号码')
    return
  }
  
  // 验证身份证号格式
  if (!/^\d{17}[\dXx]$/.test(idCard)) {
    showToast('请输入正确的身份证号码')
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
  
  // 验证验证码
  if (captcha.toUpperCase() !== captchaCode.value.toUpperCase()) {
    showToast('验证码错误，请重新输入')
    refreshCaptcha()
    return
  }
  
  isSubmitting.value = true
  
  try {
    // 调用找回密码 API
    const result = await resetPassword({
      phone: phone,
      name: name,
      idCard: idCard,
      newPassword: password
    })
    
    if (result.success) {
      showToast('密码重置成功，请使用新密码登录')
      // 延迟跳转到登录页
      setTimeout(() => {
        router.push('/login')
      }, 2000)
    } else {
      showToast(result.error || '重置失败，请重试')
      refreshCaptcha()
    }
    
  } catch (error) {
    console.error('重置密码失败:', error)
    showToast(error?.message || '重置失败，请重试')
    refreshCaptcha()
  } finally {
    isSubmitting.value = false
  }
}

// 初始化验证码
onMounted(() => {
  refreshCaptcha()
})
</script>

