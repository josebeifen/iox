<template>
  <div class="bg-[#F9FAFB] min-h-screen relative flex flex-col">
    <!-- 1. 背景层 -->
    <div class="header-bg absolute top-0 left-0 w-full h-[240px] bg-gradient-to-b from-white to-[#F9FAFB] z-0"></div>

    <!-- 2. 顶部导航 -->
    <header class="relative z-10 px-5 safe-top flex items-center justify-between mb-4 shrink-0 h-11">
      <button 
        @click="$router.back()" 
        class="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow-sm active:bg-gray-50 transition-colors border border-gray-100 text-gray-600"
      >
        <i class="fas fa-chevron-left text-sm"></i>
      </button>
      <div class="text-[17px] font-bold text-[#1F2937] tracking-wide">实名认证</div>
      <div class="w-9"></div>
    </header>

    <!-- 3. 主内容区域 -->
    <main class="relative z-10 flex-1 overflow-y-auto no-scrollbar px-4 pb-8">
      
      <!-- 状态栏 -->
      <!-- 状态 A: 未认证 -->
      <div 
        v-if="authStatus === 'unverified'"
        class="bg-white border border-gray-100 rounded-xl p-4 mb-5 flex items-start gap-3 shadow-sm"
      >
        <div class="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 shrink-0">
          <i class="fas fa-info-circle text-lg"></i>
        </div>
        <div>
          <div class="text-sm font-bold text-gray-800">未实名认证</div>
          <div class="text-xs text-gray-400 mt-1 leading-relaxed">为保障您的资金安全，请填写真实身份信息。认证通过后即可开启提现功能。</div>
        </div>
      </div>

      <!-- 状态 B: 审核中 -->
      <div 
        v-if="authStatus === 'pending'"
        class="bg-[#FFF8E1] border border-[#FFE082] rounded-xl p-4 mb-5 flex items-center gap-3"
      >
        <div class="w-10 h-10 bg-[#FFECB3] rounded-full flex items-center justify-center text-[#FFB300] shrink-0">
          <i class="fas fa-clock text-xl"></i>
        </div>
        <div>
          <div class="text-[15px] font-bold text-[#FF6F00]">正在审核中</div>
          <div class="text-xs text-[#FFA000] mt-0.5">预计 24 小时内完成审核，请耐心等待</div>
        </div>
      </div>

      <!-- 状态 C: 已通过 -->
      <div 
        v-if="authStatus === 'approved'"
        class="bg-green-50 border border-green-200 rounded-xl p-4 mb-5 flex items-center gap-3"
      >
        <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 shrink-0">
          <i class="fas fa-check-circle text-xl"></i>
        </div>
        <div>
          <div class="text-[15px] font-bold text-green-700">认证已通过</div>
          <div class="text-xs text-green-600 mt-0.5">您的实名认证已通过审核</div>
        </div>
      </div>

      <!-- 状态 D: 已拒绝 -->
      <div 
        v-if="authStatus === 'rejected'"
        class="bg-red-50 border border-red-200 rounded-xl p-4 mb-5 flex items-start gap-3"
      >
        <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600 shrink-0">
          <i class="fas fa-times-circle text-xl"></i>
        </div>
        <div>
          <div class="text-[15px] font-bold text-red-700">认证未通过</div>
          <div class="text-xs text-red-600 mt-0.5">{{ rejectReason || '请重新提交认证信息' }}</div>
        </div>
      </div>

      <!-- 表单区域 -->
      <form @submit.prevent="handleSubmit" class="space-y-4">
        
        <!-- 卡片 1: 身份信息 -->
        <div class="bg-white rounded-2xl shadow-sm overflow-hidden p-5">
          <div class="flex items-center gap-2 mb-5">
            <div class="w-1 h-4 bg-[#b43340] rounded-full"></div>
            <span class="text-[15px] font-bold text-[#1F2937]">身份信息</span>
          </div>
          
          <div class="space-y-4">
            <!-- 真实姓名 -->
            <div>
              <label class="block text-xs font-medium text-gray-500 mb-1.5 ml-1">真实姓名</label>
              <div 
                :class="[
                  'input-wrapper rounded-xl px-4 py-3 flex items-center gap-3 transition-colors',
                  isPending ? 'bg-gray-100 border-gray-200' : 'bg-gray-50 border border-gray-200'
                ]"
              >
                <i class="far fa-user text-gray-400 text-sm"></i>
                <input 
                  v-model="formData.realName"
                  @input="checkForm"
                  type="text" 
                  :disabled="isPending"
                  class="flex-1 bg-transparent outline-none text-[15px] text-[#1F2937] placeholder-gray-300 font-medium"
                  placeholder="请输入真实姓名"
                >
              </div>
            </div>

            <!-- 身份证号 -->
            <div>
              <label class="block text-xs font-medium text-gray-500 mb-1.5 ml-1">身份证号</label>
              <div 
                :class="[
                  'input-wrapper rounded-xl px-4 py-3 flex items-center gap-3 transition-colors',
                  isPending ? 'bg-gray-100 border-gray-200' : 'bg-gray-50 border border-gray-200'
                ]"
              >
                <i class="far fa-id-card text-gray-400 text-sm"></i>
                <input 
                  v-model="formData.idCard"
                  @input="checkForm"
                  type="text" 
                  :disabled="isPending"
                  class="flex-1 bg-transparent outline-none text-[15px] text-[#1F2937] placeholder-gray-300 font-mono font-bold tracking-wide"
                  placeholder="请输入18位身份证号"
                  maxlength="18"
                >
              </div>
            </div>
          </div>
        </div>

        <!-- 卡片 2: 证件照片 -->
        <div class="bg-white rounded-2xl shadow-sm overflow-hidden p-5">
          <div class="flex items-center gap-2 mb-2">
            <div class="w-1 h-4 bg-[#b43340] rounded-full"></div>
            <span class="text-[15px] font-bold text-[#1F2937]">证件上传</span>
          </div>
          <p class="text-xs text-gray-400 mb-5 pl-3">请上传身份证正反面照片，确保文字清晰可见</p>

          <div class="grid grid-cols-2 gap-4">
            <!-- 正面 -->
            <div class="flex flex-col gap-2">
              <div 
                @click="!isPending && uploadImage('front')"
                :class="[
                  'upload-box aspect-[3/2] rounded-xl flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group transition-all',
                  isPending ? 'disabled bg-gray-100' : 'bg-gray-50'
                ]"
              >
                <!-- 默认显示加号 -->
                <div v-if="!formData.idCardFront" class="flex flex-col items-center justify-center text-gray-300">
                  <i class="fas fa-camera text-2xl mb-2"></i>
                  <span class="text-[10px]">点击上传</span>
                </div>
                <!-- 上传后显示的图片 -->
                <img 
                  v-if="formData.idCardFront"
                  :src="formData.idCardFront" 
                  class="absolute inset-0 w-full h-full object-cover"
                >
                <!-- 审核中遮罩 -->
                <div v-if="isPending" class="absolute inset-0 bg-black/5"></div>
              </div>
              <span class="text-center text-xs text-gray-500 font-medium">人像面</span>
            </div>

            <!-- 反面 -->
            <div class="flex flex-col gap-2">
              <div 
                @click="!isPending && uploadImage('back')"
                :class="[
                  'upload-box aspect-[3/2] rounded-xl flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group transition-all',
                  isPending ? 'disabled bg-gray-100' : 'bg-gray-50'
                ]"
              >
                <div v-if="!formData.idCardBack" class="flex flex-col items-center justify-center text-gray-300">
                  <i class="fas fa-camera text-2xl mb-2"></i>
                  <span class="text-[10px]">点击上传</span>
                </div>
                <img 
                  v-if="formData.idCardBack"
                  :src="formData.idCardBack" 
                  class="absolute inset-0 w-full h-full object-cover"
                >
                <div v-if="isPending" class="absolute inset-0 bg-black/5"></div>
              </div>
              <span class="text-center text-xs text-gray-500 font-medium">国徽面</span>
            </div>
          </div>
        </div>

        <!-- 提交按钮 -->
        <div class="pt-4">
          <button 
            v-if="authStatus !== 'approved'"
            @click="handleSubmit"
            :disabled="!canSubmit || isSubmitting || isPending"
            :class="[
              'w-full text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-[0.98] transition-all duration-300 text-[16px]',
              canSubmit && !isSubmitting && !isPending
                ? 'bg-[#b43340] shadow-[0_8px_20px_-6px_rgba(180,51,64,0.25)]' 
                : 'bg-gray-400 opacity-50 cursor-not-allowed'
            ]"
          >
            {{ isPending ? '正在审核中...' : (isSubmitting ? '正在提交...' : '提交审核') }}
          </button>
          <p class="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
            <i class="fas fa-lock text-[#D4B06A]"></i> 信息仅用于身份验证，平台严格保密
          </p>
        </div>

      </form>

    </main>

    <!-- 隐藏的文件输入框 -->
    <input 
      ref="fileInputRef"
      type="file" 
      class="hidden" 
      accept="image/*" 
      @change="handleFileSelect"
    >

    <!-- 全屏 Loading -->
    <div 
      v-if="isSubmitting"
      class="fixed inset-0 bg-white/80 z-[100] flex flex-col items-center justify-center backdrop-blur-sm"
    >
      <div class="bg-black/80 p-6 rounded-2xl flex flex-col items-center">
        <i class="fas fa-spinner fa-spin text-white text-3xl mb-3"></i>
        <span class="text-white text-sm">正在提交...</span>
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
import { submitRealNameAuth, getRealNameAuthStatus } from '../services/api'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

// 状态
const authStatus = ref('unverified') // unverified, pending, approved, rejected
const rejectReason = ref('')
const formData = ref({
  realName: '',
  idCard: '',
  idCardFront: '',
  idCardBack: ''
})
const currentUploadType = ref('') // 'front' or 'back'
const fileInputRef = ref(null)
const isSubmitting = ref(false)
const toastMessage = ref('')

// 计算属性
const isPending = computed(() => authStatus.value === 'pending')
const canSubmit = computed(() => {
  return formData.value.realName.trim().length > 0 &&
         formData.value.idCard.length >= 15 &&
         formData.value.idCardFront &&
         formData.value.idCardBack
})

// 检查表单
const checkForm = () => {
  // 表单验证逻辑已在canSubmit中处理
}

// 上传图片
const uploadImage = (type) => {
  if (isPending.value) {
    return
  }
  currentUploadType.value = type
  fileInputRef.value?.click()
}

// 处理文件选择
const handleFileSelect = (event) => {
  const file = event.target.files?.[0]
  if (!file) {
    return
  }
  
  // 验证文件类型
  if (!file.type.startsWith('image/')) {
    showToast('请选择图片文件')
    return
  }
  
  // 验证文件大小（最大5MB）
  if (file.size > 5 * 1024 * 1024) {
    showToast('图片大小不能超过5MB')
    return
  }
  
  const reader = new FileReader()
  reader.onload = (e) => {
    const imageData = e.target.result
    
    if (currentUploadType.value === 'front') {
      formData.value.idCardFront = imageData
    } else if (currentUploadType.value === 'back') {
      formData.value.idCardBack = imageData
    }
    
    showToast('上传成功')
    checkForm()
  }
  reader.readAsDataURL(file)
  
  // 清空input，以便可以重复选择同一文件
  event.target.value = ''
}

// 提交表单
const handleSubmit = async () => {
  if (!canSubmit.value || isSubmitting.value || isPending.value) {
    return
  }
  
  // 验证身份证号格式
  if (formData.value.idCard.length !== 18) {
    showToast('请输入18位身份证号')
    return
  }
  
  isSubmitting.value = true
  
  try {
    const result = await submitRealNameAuth({
      realName: formData.value.realName.trim(),
      idCard: formData.value.idCard,
      idCardFront: formData.value.idCardFront,
      idCardBack: formData.value.idCardBack
    })
    
    if (result.success) {
      showToast('提交成功，等待审核')
      // 切换到审核中状态
      authStatus.value = 'pending'
      // 清空表单（但保留状态）
      formData.value = {
        realName: '',
        idCard: '',
        idCardFront: '',
        idCardBack: ''
      }
    } else {
      showToast(result.error || '提交失败，请重试')
    }
  } catch (error) {
    console.error('提交实名认证失败:', error)
    showToast('提交失败，请重试')
  } finally {
    isSubmitting.value = false
  }
}

// 加载认证状态
const loadAuthStatus = async () => {
  try {
    const result = await getRealNameAuthStatus()
    if (result.success && result.data) {
      authStatus.value = result.data.status || 'unverified'
      rejectReason.value = result.data.rejectReason || ''
      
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

// 显示Toast
const showToast = (message) => {
  toastMessage.value = message
  setTimeout(() => {
    toastMessage.value = ''
  }, 1500)
}

// 组件挂载
onMounted(async () => {
  await loadAuthStatus()
})
</script>

<style scoped>
.safe-top {
  padding-top: max(12px, env(safe-area-inset-top));
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.input-wrapper {
  transition: all 0.2s ease;
  border: 1px solid #E5E7EB;
}

.input-wrapper:focus-within {
  border-color: #b43340;
  background-color: #fff;
  box-shadow: 0 0 0 3px rgba(180, 51, 64, 0.05);
}

.input-wrapper.disabled {
  background-color: #F3F4F6;
  border-color: #E5E7EB;
  cursor: not-allowed;
}

.input-wrapper.disabled input {
  color: #6B7280;
}

.upload-box {
  background-image: url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='12' ry='12' stroke='%23D1D5DBFF' stroke-width='1' stroke-dasharray='6%2c 6' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e");
  transition: all 0.3s ease;
}

.upload-box:active:not(.disabled) {
  opacity: 0.7;
  transform: scale(0.98);
}

.upload-box.disabled {
  pointer-events: none;
  background-image: none;
  border: 1px solid #E5E7EB;
}
</style>
