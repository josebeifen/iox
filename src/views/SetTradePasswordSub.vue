<template>
  <div class="bg-[#F9FAFB] min-h-screen relative flex flex-col">
    
    <!-- 顶部背景 -->
    <div class="header-bg absolute top-0 left-0 w-full h-[240px] bg-gradient-to-b from-white to-[#F9FAFB] z-0"></div>

    <!-- 顶部导航 -->
    <header class="relative z-10 px-5 safe-top flex items-center justify-between mb-6 shrink-0 h-11">
      <button 
        @click="$router.back()" 
        class="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-sm active:bg-gray-50 transition-colors border border-gray-100 text-gray-600"
      >
        <i class="fas fa-chevron-left text-sm"></i>
      </button>
      <div class="text-[17px] font-bold text-[#1F2937] tracking-wide">交易密码</div>
      <div class="w-9"></div>
    </header>

    <!-- 主内容区域 -->
    <main class="relative z-10 flex-1 overflow-y-auto no-scrollbar px-6 pb-8 flex flex-col items-center">
      
      <!-- ===== 状态 A: 未设置 (初始) ===== -->
      <div 
        v-if="!isPasswordSet && !showInputView" 
        class="w-full flex flex-col items-center transition-all duration-300"
      >
        <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-inner text-gray-400">
          <i class="fas fa-shield-alt text-4xl"></i>
        </div>
        <h2 class="text-xl font-bold text-[#1F2937] mb-2">设置交易密码</h2>
        <p class="text-sm text-[#9CA3AF] text-center mb-10 px-8">
          {{ route.query.from === 'register' ? '欢迎注册！为保障资金安全，请先设置交易密码' : '为保障资金安全，在提现、转账等操作时需要验证此密码' }}
        </p>
        
        <button 
          @click="startSetPwd" 
          class="w-full bg-[#b43340] text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-[0.98] transition-transform text-[16px]"
        >
          立即设置
        </button>
      </div>

      <!-- ===== 状态 B: 已设置 (完成) ===== -->
      <div 
        v-if="isPasswordSet && !showInputView" 
        class="w-full flex flex-col items-center transition-all duration-300"
      >
        <div class="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-green-100 text-[#07C160] relative">
          <i class="fas fa-shield text-4xl"></i>
          <i class="fas fa-check absolute text-lg -bottom-1 -right-1 bg-[#07C160] text-white rounded-full w-6 h-6 flex items-center justify-center border-2 border-white"></i>
        </div>
        <h2 class="text-xl font-bold text-[#1F2937] mb-2">密码已设置</h2>
        <p class="text-sm text-[#9CA3AF] text-center mb-10">您的账户资金正在受到安全保护</p>
        
        <div class="w-full space-y-3">
          <button 
            @click="startResetPwd" 
            class="w-full bg-white border border-gray-200 text-[#1F2937] font-medium py-3.5 rounded-xl active:bg-gray-50 transition-colors text-[15px] shadow-sm"
          >
            修改交易密码
          </button>
          <button 
            @click="forgotPwd" 
            class="w-full text-[#9CA3AF] text-sm py-2 active:opacity-60"
          >
            忘记密码?
          </button>
        </div>
      </div>

      <!-- ===== 状态 C: 输入流程 (设置/重置) ===== -->
      <div 
        v-if="showInputView" 
        class="w-full flex flex-col items-center transition-all duration-300 absolute top-0 left-0 px-6 pt-4 h-full bg-[#F9FAFB] z-20"
      >
        <div class="text-center mb-8">
          <h2 class="text-xl font-bold text-[#1F2937] mb-2 transition-opacity duration-200" :style="{ opacity: titleOpacity }">{{ inputTitle }}</h2>
          <p class="text-sm text-[#9CA3AF] transition-opacity duration-200" :style="{ opacity: subtitleOpacity }">{{ inputSubtitle }}</p>
        </div>

        <!-- 6位密码框 -->
        <div class="flex gap-2 mb-8 justify-center w-full">
          <div 
            v-for="i in 6" 
            :key="i"
            :class="['pwd-box', i === inputVal.length + 1 ? 'active' : '']"
          >
            <div :class="['pwd-dot', i <= inputVal.length ? 'show' : '']"></div>
          </div>
        </div>

        <p class="text-xs text-[#9CA3AF] mt-auto mb-4">本操作由爱国心平台安全系统保护</p>
      </div>

    </main>

    <!-- 安全键盘 (底部滑出) -->
    <transition
      enter-active-class="transition-transform duration-200 ease-out"
      enter-from-class="translate-y-full"
      enter-to-class="translate-y-0"
      leave-active-class="transition-transform duration-200 ease-in"
      leave-from-class="translate-y-0"
      leave-to-class="translate-y-full"
    >
      <div 
        v-if="showInputView"
        class="fixed bottom-0 left-0 w-full bg-[#D2D5DB] z-50 pb-safe-bottom"
      >
        <div class="grid grid-cols-3 gap-[1px] pt-[1px]">
          <div 
            v-for="num in [1,2,3,4,5,6,7,8,9]"
            :key="num"
            @click="tapKey(num)"
            class="bg-white py-3.5 text-2xl text-center font-medium active:bg-gray-200 cursor-pointer"
          >
            {{ num }}
          </div>
          <div class="bg-[#ebedf0] py-3.5"></div>
          <div 
            @click="tapKey(0)"
            class="bg-white py-3.5 text-2xl text-center font-medium active:bg-gray-200 cursor-pointer"
          >
            0
          </div>
          <div 
            @click="tapDel"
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
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-3 rounded-xl text-sm z-[100] hidden shadow-lg text-center pointer-events-none"
        :class="{ '!block': toastMessage }"
      >
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { checkTradePasswordSet, setTradePassword, verifyTradePassword, resetTradePassword } from '../services/api'

const router = useRouter()
const route = useRoute()

// 状态管理
const isPasswordSet = ref(false)
const showInputView = ref(false)
const currentFlow = ref('') // 'set', 'set-confirm', 'reset-old', 'reset-new', 'reset-confirm'
const inputVal = ref([])
const tempPwd = ref('') // 暂存第一次输入的新密码
const inputTitle = ref('输入6位密码')
const inputSubtitle = ref('请设置您的新交易密码')
const titleOpacity = ref(1)
const subtitleOpacity = ref(1)
const toastMessage = ref('')

// 页面初始化
const initPage = async () => {
  try {
    const result = await checkTradePasswordSet()
    console.log('[SetTradePasswordSub] checkTradePasswordSet 结果:', result)
    isPasswordSet.value = result.isSet || false
    console.log('[SetTradePasswordSub] isPasswordSet:', isPasswordSet.value)
  } catch (error) {
    console.error('检查交易密码状态失败:', error)
    isPasswordSet.value = false
  }
}

// 开始设置流程
const startSetPwd = () => {
  currentFlow.value = 'set'
  showInputView.value = true
  inputTitle.value = '设置交易密码'
  inputSubtitle.value = '请输入6位数字密码'
  inputVal.value = []
  updateDots()
}

// 开始重置流程
const startResetPwd = () => {
  currentFlow.value = 'reset-old'
  showInputView.value = true
  inputTitle.value = '验证身份'
  inputSubtitle.value = '请输入旧交易密码'
  inputVal.value = []
  updateDots()
}

// 忘记密码
const forgotPwd = () => {
  showToast('请联系客服找回密码')
}

// 键盘输入逻辑
const tapKey = (num) => {
  if (inputVal.value.length < 6) {
    inputVal.value.push(num)
    updateDots()
    
    if (inputVal.value.length === 6) {
      setTimeout(handleInputComplete, 200)
    }
  }
}

const tapDel = () => {
  if (inputVal.value.length > 0) {
    inputVal.value.pop()
    updateDots()
  }
}

const updateDots = () => {
  // 视觉更新已在模板中通过响应式数据完成
}

// 核心流程控制
const handleInputComplete = async () => {
  const pwdStr = inputVal.value.join('')
  
  if (currentFlow.value === 'set') {
    // 第一次设置 -> 转入确认
    tempPwd.value = pwdStr
    currentFlow.value = 'set-confirm'
    switchStep('再次确认', '请再次输入以确认')
    
  } else if (currentFlow.value === 'set-confirm') {
    // 确认设置
    if (pwdStr === tempPwd.value) {
      try {
        const result = await setTradePassword(pwdStr)
        if (result.success) {
          finishSuccess('密码设置成功')
          isPasswordSet.value = true
        } else {
          showToast(result.error || '设置失败，请重试')
          inputVal.value = []
          updateDots()
          currentFlow.value = 'set'
          switchStep('设置交易密码', '请输入6位数字密码')
        }
      } catch (error) {
        showToast('设置失败，请重试')
        inputVal.value = []
        updateDots()
        currentFlow.value = 'set'
        switchStep('设置交易密码', '请输入6位数字密码')
      }
    } else {
      showToast('两次密码不一致，请重新输入')
      inputVal.value = []
      updateDots()
      currentFlow.value = 'set'
      switchStep('设置交易密码', '请输入6位数字密码')
    }

  } else if (currentFlow.value === 'reset-old') {
    // 验证旧密码
    try {
      const result = await verifyTradePassword(pwdStr)
      if (result.success) {
        currentFlow.value = 'reset-new'
        switchStep('设置新密码', '请输入新的6位数字密码')
      } else {
        showToast('旧密码错误')
        inputVal.value = []
        updateDots()
      }
    } catch (error) {
      showToast('验证失败，请重试')
      inputVal.value = []
      updateDots()
    }

  } else if (currentFlow.value === 'reset-new') {
    tempPwd.value = pwdStr
    currentFlow.value = 'reset-confirm'
    switchStep('确认新密码', '请再次输入新密码')

  } else if (currentFlow.value === 'reset-confirm') {
    if (pwdStr === tempPwd.value) {
      try {
        const result = await resetTradePassword(pwdStr)
        if (result.success) {
          finishSuccess('密码重置成功')
        } else {
          showToast(result.error || '重置失败，请重试')
          inputVal.value = []
          updateDots()
          currentFlow.value = 'reset-new'
          switchStep('设置新密码', '请输入新的6位数字密码')
        }
      } catch (error) {
        showToast('重置失败，请重试')
        inputVal.value = []
        updateDots()
        currentFlow.value = 'reset-new'
        switchStep('设置新密码', '请输入新的6位数字密码')
      }
    } else {
      showToast('两次密码不一致')
      inputVal.value = []
      updateDots()
      currentFlow.value = 'reset-new'
      switchStep('设置新密码', '请输入新的6位数字密码')
    }
  }
}

const switchStep = (title, sub) => {
  inputVal.value = []
  updateDots()
  // 简单的文字切换动画
  titleOpacity.value = 0
  subtitleOpacity.value = 0
  setTimeout(() => {
    inputTitle.value = title
    inputSubtitle.value = sub
    titleOpacity.value = 1
    subtitleOpacity.value = 1
  }, 200)
}

const finishSuccess = (msg) => {
  showToast(msg)
  setTimeout(() => {
    showInputView.value = false
    initPage()
    
    // 如果是从注册页面跳转过来的，设置完密码后跳转到首页
    if (route.query.from === 'register') {
      setTimeout(() => {
        router.push('/main/conversations')
      }, 500)
    }
  }, 1500)
}

const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 2000)
}

onMounted(() => {
  initPage()
})
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { 
  display: none; 
}
.safe-top { 
  padding-top: max(12px, env(safe-area-inset-top)); 
}
.safe-bottom { 
  padding-bottom: max(20px, env(safe-area-inset-bottom)); 
}

/* 密码输入框 (6个方格) */
.pwd-box {
  width: 48px;
  height: 48px;
  border: 1px solid #E5E7EB;
  background: #FFF;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  transition: all 0.2s;
  box-shadow: 0 1px 2px rgba(0,0,0,0.02);
}
.pwd-box.active {
  border-color: #b43340;
  box-shadow: 0 0 0 3px rgba(180, 51, 64, 0.1);
}
.pwd-dot {
  width: 10px;
  height: 10px;
  background: #000;
  border-radius: 50%;
  opacity: 0;
  transform: scale(0.5);
  transition: all 0.15s;
}
.pwd-dot.show {
  opacity: 1;
  transform: scale(1);
}
</style>
