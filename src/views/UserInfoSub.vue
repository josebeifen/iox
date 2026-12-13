<template>
  <div class="relative min-h-screen bg-[#F5F7FA] pb-[calc(70px+env(safe-area-inset-bottom))]">
    
    <!-- 1. 背景层 -->
    <div class="header-bg absolute top-0 left-0 w-full h-[260px] bg-gradient-to-b from-white via-white to-[#F5F7FA] rounded-b-[40px] overflow-hidden z-0">
      <div class="header-orb absolute w-80 h-80 -top-24 -right-24 opacity-60 rounded-full bg-[rgba(212,176,106,0.04)] border border-[rgba(212,176,106,0.06)]"></div>
      <div class="header-orb absolute w-48 h-48 top-24 -left-12 opacity-40 rounded-full bg-[rgba(212,176,106,0.04)] border border-[rgba(212,176,106,0.06)]"></div>
    </div>

    <!-- 2. 顶部导航 -->
    <header class="relative z-10 px-5 pt-[max(16px,env(safe-area-inset-top))] flex justify-between items-center mb-4">
      <button 
        @click="$router.back()" 
        class="w-9 h-9 flex items-center justify-center bg-white/80 backdrop-blur-md rounded-full shadow-sm active:bg-gray-100 transition-colors border border-gray-100"
      >
        <i class="fas fa-chevron-left text-gray-700 text-sm"></i>
      </button>
      <div class="text-lg font-bold text-[#1A1A1A] tracking-wide">个人信息</div>
      <div class="w-9"></div>
    </header>

    <!-- 3. 主内容区域 -->
    <main class="relative z-10 px-4 space-y-4 pb-8">
      
      <!-- 头像上传卡片 -->
      <div class="bg-white rounded-3xl p-6 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col items-center justify-center relative overflow-hidden">
        <div 
          class="relative w-24 h-24 group cursor-pointer"
          @click="triggerAvatarUpload"
        >
          <!-- 头像预览 -->
          <img 
            :src="displayAvatar" 
            class="w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
          >
          <!-- 遮罩层 -->
          <div class="absolute inset-0 bg-black/40 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <i class="fas fa-camera text-xl mb-1"></i>
            <span class="text-[10px]">更换</span>
          </div>
          <!-- 相机图标 (常驻) -->
          <div class="absolute bottom-0 right-0 bg-[#c52e37] text-white w-8 h-8 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
            <i class="fas fa-camera text-xs"></i>
          </div>
        </div>
        <input 
          ref="avatarInput"
          type="file" 
          class="hidden" 
          accept="image/*" 
          @change="handleAvatarChange"
        >
        <p class="text-xs text-gray-400 mt-3">点击头像更换</p>
      </div>

      <!-- 基本信息表单 -->
      <div class="bg-white rounded-3xl p-2 shadow-[0_4px_16px_rgba(0,0,0,0.04)] overflow-hidden">
        <div class="px-5 py-3 border-b border-gray-50 flex items-center gap-2">
          <div class="w-1 h-4 bg-[#c52e37] rounded-full"></div>
          <span class="text-base font-bold text-[#1A1A1A]">基本信息</span>
        </div>

        <div class="p-4 space-y-4">
          <!-- 账号 (只读) -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs text-gray-500 font-medium ml-1">账号 (不可修改)</label>
            <div class="bg-gray-50 rounded-xl px-4 py-3 text-gray-400 text-sm flex items-center gap-2 border border-transparent">
              <i class="fas fa-user-lock text-gray-400"></i>
              <span>{{ maskedPhone }}</span>
            </div>
          </div>

          <!-- 昵称 -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs text-gray-500 font-medium ml-1">昵称</label>
            <div 
              :class="['form-input bg-gray-50 rounded-xl px-4 py-3 flex items-center gap-2 border transition-all', 
                       focusState.nickname ? 'border-[#c52e37] bg-white shadow-[0_0_0_3px_rgba(197,46,55,0.05)]' : 'border-transparent']"
            >
              <i class="fas fa-smile text-[#D4B06A]"></i>
              <input 
                v-model="form.nickname"
                type="text" 
                @focus="focusState.nickname = true"
                @blur="focusState.nickname = false"
                class="flex-1 bg-transparent outline-none text-sm text-[#1A1A1A] placeholder-gray-400" 
                placeholder="请输入昵称"
              >
            </div>
          </div>

          <!-- 邮箱 -->
          <div class="flex flex-col gap-1.5">
            <label class="text-xs text-gray-500 font-medium ml-1">邮箱</label>
            <div 
              :class="['form-input bg-gray-50 rounded-xl px-4 py-3 flex items-center gap-2 border transition-all', 
                       focusState.email ? 'border-[#c52e37] bg-white shadow-[0_0_0_3px_rgba(197,46,55,0.05)]' : 'border-transparent']"
            >
              <i class="fas fa-envelope text-[#D4B06A]"></i>
              <input 
                v-model="form.email"
                type="email" 
                @focus="focusState.email = true"
                @blur="focusState.email = false"
                class="flex-1 bg-transparent outline-none text-sm text-[#1A1A1A] placeholder-gray-400" 
                placeholder="绑定邮箱 (选填)"
              >
            </div>
          </div>
        </div>
      </div>

      <!-- 性别选择 -->
      <div class="bg-white rounded-3xl p-5 shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-1 h-4 bg-[#c52e37] rounded-full"></div>
          <span class="text-base font-bold text-[#1A1A1A]">性别</span>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <label class="cursor-pointer">
            <input 
              type="radio" 
              name="gender" 
              value="male"
              v-model="form.gender"
              @change="handleGenderChange"
              class="hidden"
            >
            <div 
              :class="['border rounded-xl py-3 flex items-center justify-center gap-2 transition-all', 
                       form.gender === 'male' 
                         ? 'bg-[#c52e37] text-white border-[#c52e37] shadow-[0_4px_10px_rgba(197,46,55,0.3)]' 
                         : 'bg-gray-50 border-gray-100 text-gray-500']"
            >
              <i class="fas fa-mars text-lg"></i>
              <span class="text-sm font-bold">男</span>
            </div>
          </label>
          <label class="cursor-pointer">
            <input 
              type="radio" 
              name="gender" 
              value="female"
              v-model="form.gender"
              @change="handleGenderChange"
              class="hidden"
            >
            <div 
              :class="['border rounded-xl py-3 flex items-center justify-center gap-2 transition-all', 
                       form.gender === 'female' 
                         ? 'bg-[#c52e37] text-white border-[#c52e37] shadow-[0_4px_10px_rgba(197,46,55,0.3)]' 
                         : 'bg-gray-50 border-gray-100 text-gray-500']"
            >
              <i class="fas fa-venus text-lg"></i>
              <span class="text-sm font-bold">女</span>
            </div>
          </label>
        </div>
      </div>

      <!-- 个性签名 -->
      <div class="bg-white rounded-3xl p-5 shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
        <div class="flex items-center gap-2 mb-3">
          <div class="w-1 h-4 bg-[#c52e37] rounded-full"></div>
          <span class="text-base font-bold text-[#1A1A1A]">个性签名</span>
        </div>
        <div 
          :class="['relative form-input bg-gray-50 rounded-xl p-3 border transition-all', 
                   focusState.signature ? 'border-[#c52e37] bg-white shadow-[0_0_0_3px_rgba(197,46,55,0.05)]' : 'border-transparent']"
        >
          <textarea 
            v-model="form.signature"
            @focus="focusState.signature = true"
            @blur="focusState.signature = false"
            rows="3" 
            class="w-full bg-transparent outline-none text-sm text-[#1A1A1A] placeholder-gray-400 resize-none" 
            placeholder="写下您的个性签名..." 
            maxlength="100"
          ></textarea>
          <div class="text-right text-[10px] text-gray-400 mt-1">
            <span>{{ form.signature.length }}</span>/100
          </div>
        </div>
      </div>

      <!-- 底部操作区 -->
      <div class="pt-4 pb-8 space-y-4">
        <button 
          @click="handleSave"
          :disabled="isSaving"
          :class="['w-full bg-gradient-to-r from-[#c52e37] to-[#E6453A] text-white font-bold py-3.5 rounded-xl shadow-[0_8px_24px_-6px_rgba(180,51,64,0.2)] active:scale-[0.98] transition-transform text-base flex items-center justify-center gap-2', 
                   isSaving ? 'opacity-80' : '']"
        >
          <i :class="['fas', isSaving ? 'fa-spinner fa-spin' : 'fa-save']"></i> 
          {{ isSaving ? '保存中...' : '保存修改' }}
        </button>
        
        <button 
          @click="handleLogout"
          class="w-full bg-white text-[#999999] border border-gray-200 font-medium py-3.5 rounded-xl active:bg-gray-50 transition-colors text-sm flex items-center justify-center gap-2"
        >
          <i class="fas fa-sign-out-alt"></i> 注销登录
        </button>
      </div>

    </main>

    <!-- Toast -->
    <transition name="toast">
      <div 
        v-if="toastMessage"
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-2.5 rounded-xl text-sm z-[100] shadow-lg text-center font-medium backdrop-blur-sm pointer-events-none"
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
import { updateUserInfo } from '../services/api'
import imService from '../services/im'

const router = useRouter()
const userStore = useUserStore()

// 表单数据
const form = ref({
  nickname: '',
  email: '',
  gender: 'male',
  signature: ''
})

// 焦点状态
const focusState = ref({
  nickname: false,
  email: false,
  signature: false
})

// 头像相关
const avatarInput = ref(null)
const avatarPreview = ref('') // 自定义上传的头像（base64）

// 保存状态
const isSaving = ref(false)

// Toast 消息
const toastMessage = ref('')

// 手机号脱敏显示
const maskedPhone = computed(() => {
  const phone = userStore.userId?.value || ''
  if (phone && phone.length === 11) {
    return `${phone.slice(0, 3)}****${phone.slice(7)}`
  }
  return phone || '未绑定'
})

// 显示的头像（优先使用上传的头像，否则根据性别显示默认头像）
const displayAvatar = computed(() => {
  if (avatarPreview.value) {
    return avatarPreview.value
  }
  // 根据性别返回默认头像
  if (form.value.gender === 'male') {
    return '/nan-1.png'
  } else if (form.value.gender === 'female') {
    return '/nv-2.png'
  }
  return '/nv-0.png' // 默认头像
})

// 触发头像上传
const triggerAvatarUpload = () => {
  avatarInput.value?.click()
}

// 处理头像选择
const handleAvatarChange = (event) => {
  const file = event.target.files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      avatarPreview.value = e.target.result
      showToast('头像已选择')
    }
    reader.readAsDataURL(file)
  }
}

// 处理性别切换（自动更新头像）
const handleGenderChange = () => {
  // 如果用户没有上传自定义头像，则根据性别自动切换默认头像
  if (!avatarPreview.value) {
    // 头像会自动通过 displayAvatar computed 更新
    showToast('头像已切换')
  }
}

// 显示 Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 1500)
}

// 保存个人信息
const handleSave = async () => {
  if (isSaving.value) return
  
  isSaving.value = true
  
  try {
    // 调用 API 保存个人信息
    // 如果没有上传自定义头像，avatar 传 null，让系统根据性别使用默认头像
    const result = await updateUserInfo({
      nickname: form.value.nickname,
      email: form.value.email,
      gender: form.value.gender,
      signature: form.value.signature,
      avatar: avatarPreview.value || null // 如果上传了自定义头像，使用自定义头像；否则传 null，使用默认头像
    })
    
    if (result.success) {
      // 更新本地用户信息
      // 保存头像：如果有上传的自定义头像，保存 base64；否则保存 null（让系统根据性别使用默认头像）
      const avatarToSave = avatarPreview.value && avatarPreview.value.trim() !== '' 
        ? avatarPreview.value 
        : null
      
      userStore.setUser({
        nickname: form.value.nickname,
        email: form.value.email,
        gender: form.value.gender,
        signature: form.value.signature,
        avatar: avatarToSave
      })
      
      console.log('[UserInfoSub] 保存用户信息:', {
        nickname: form.value.nickname,
        gender: form.value.gender,
        hasAvatar: !!avatarToSave,
        avatarLength: avatarToSave?.length || 0
      })
      
      showToast('保存成功')
      
      // 延迟返回，让用户看到成功提示
      setTimeout(() => {
        router.back()
      }, 500)
    } else {
      showToast(result.error || '保存失败，请重试')
    }
  } catch (error) {
    console.error('保存失败:', error)
    showToast('保存失败，请重试')
  } finally {
    isSaving.value = false
  }
}

// 注销登录
const handleLogout = () => {
  if (confirm('确定要退出并注销当前账号吗？')) {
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
      console.error('注销失败:', error)
      showToast('注销失败')
    }
  }
}

// 初始化数据
onMounted(() => {
  // 加载用户信息
  form.value.nickname = userStore.nickname?.value || ''
  form.value.email = userStore.email?.value || ''
  form.value.gender = userStore.gender?.value || 'male'
  form.value.signature = userStore.signature?.value || ''
  
  // 加载头像（如果有自定义头像，使用自定义头像；否则根据性别显示默认头像）
  if (userStore.avatar?.value) {
    avatarPreview.value = userStore.avatar.value
  } else {
    // 不设置 avatarPreview，让 displayAvatar 根据性别自动选择默认头像
    avatarPreview.value = ''
  }
})
</script>

<style scoped>
/* Toast 动画 */
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
}
</style>
