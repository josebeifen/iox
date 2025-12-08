<template>
  <div class="bg-[#f5f6fa] font-[-apple-system,BlinkMacSystemFont,'SF Pro Text','Helvetica Neue',Arial,sans-serif] min-h-screen [-webkit-tap-highlight-color:transparent] select-none overflow-x-hidden">
    
    <!-- 顶部导航栏 -->
    <div class="bg-white p-4 pt-[max(20px,env(safe-area-inset-top))] flex items-center justify-between border-b border-gray-100">
      <button 
        @click="$router.back()"
        class="w-8 h-8 flex items-center justify-center"
      >
        <i class="fas fa-chevron-left text-gray-600"></i>
      </button>
      <span class="font-bold text-gray-900">设置交易密码</span>
      <div class="w-8"></div>
    </div>

    <!-- 主内容 -->
    <div class="p-6">
      <h2 class="text-xl font-bold mb-1 text-gray-900">设置新密码</h2>
      <p class="text-xs text-gray-400 mb-6">请设置6位数字密码</p>
      
      <!-- 新密码输入 -->
      <input 
        v-model="newPassword"
        type="password" 
        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-4 outline-none text-gray-900"
        placeholder="新密码" 
        maxlength="6"
        @input="validatePassword"
      >
      
      <!-- 确认密码输入 -->
      <input 
        v-model="confirmPassword"
        type="password" 
        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-8 outline-none text-gray-900"
        placeholder="确认密码" 
        maxlength="6"
        @input="validatePassword"
      >
      
      <!-- 保存按钮 -->
      <button 
        @click="savePassword"
        :disabled="!isValid || isSaving"
        :class="['w-full py-3.5 rounded-full font-bold transition-all', 
                 isValid && !isSaving ? 'bg-[#c52e37] text-white shadow-lg active:scale-95' : 'bg-gray-300 text-gray-500 cursor-not-allowed']"
      >
        {{ isSaving ? '保存中...' : '保存' }}
      </button>
    </div>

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
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-4 py-2 rounded-lg text-sm z-[200] shadow-lg backdrop-blur-sm"
      >
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 新密码
const newPassword = ref('')

// 确认密码
const confirmPassword = ref('')

// 保存中状态
const isSaving = ref(false)

// Toast消息
const toastMessage = ref('')

// 验证密码格式
const isValid = computed(() => {
  // 密码必须是6位数字
  const isNumeric = /^\d{6}$/.test(newPassword.value)
  // 两次密码必须一致
  const isMatch = newPassword.value === confirmPassword.value && newPassword.value.length > 0
  return isNumeric && isMatch
})

// 验证密码输入
const validatePassword = () => {
  // 只允许数字输入
  newPassword.value = newPassword.value.replace(/\D/g, '')
  confirmPassword.value = confirmPassword.value.replace(/\D/g, '')
}

// 保存密码
const savePassword = async () => {
  if (!isValid.value || isSaving.value) return

  // 验证两次密码是否一致
  if (newPassword.value !== confirmPassword.value) {
    showToast('两次密码输入不一致')
    return
  }

  // 验证密码格式
  if (!/^\d{6}$/.test(newPassword.value)) {
    showToast('密码必须是6位数字')
    return
  }

  isSaving.value = true

  try {
    // TODO: 调用API保存交易密码
    // await api.setPaymentPassword(newPassword.value)
    
    // 模拟API请求
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    showToast('密码设置成功')
    
    // 延迟后返回上一页
    setTimeout(() => {
      router.back()
    }, 1500)
  } catch (error) {
    showToast('设置失败，请重试')
    isSaving.value = false
  }
}

// 显示Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 2000)
}
</script>


