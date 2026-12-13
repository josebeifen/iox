<template>
  <div class="bg-[#F5F7FA] min-h-screen relative flex flex-col">
    
    <!-- 头部背景 -->
    <div class="header-bg absolute top-0 left-0 w-full h-[320px] bg-gradient-to-br from-[#C93830] via-[#A62F28] to-[#F5F7FA] rounded-b-[40px] overflow-hidden z-0">
      <div class="absolute w-72 h-72 -top-20 -right-20 rounded-full border border-white/5 bg-white/5"></div>
      <div class="absolute w-40 h-40 top-20 -left-10 rounded-full border border-white/5 bg-white/5"></div>
    </div>

    <!-- 顶部导航 -->
    <header class="relative z-10 px-5 pt-[max(12px,env(safe-area-inset-top))] flex justify-between items-center mb-2">
      <button 
        @click="$router.back()" 
        class="w-9 h-9 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full shadow-sm active:bg-white/20 transition-colors text-white border border-white/20"
      >
        <i class="fas fa-chevron-left text-sm"></i>
      </button>
      <div class="text-lg font-bold text-white tracking-wide">邀请好友</div>
      <div class="w-9"></div>
    </header>

    <!-- 主内容区域 -->
    <main class="relative z-10 flex-1 overflow-y-auto pb-8 flex flex-col">
      
      <!-- 提示语 -->
      <div class="text-center text-white/90 mb-4 mt-1 px-6">
        <h2 class="text-2xl font-bold tracking-wider mb-1">专属海报</h2>
        <p class="text-xs opacity-80 bg-white/10 inline-block px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
          左右滑动切换样式
        </p>
      </div>

      <!-- 海报轮播区 -->
      <div 
        ref="carouselRef"
        class="poster-carousel pb-6 overflow-x-auto scroll-smooth"
        @scroll="handleScroll"
      >
        <!-- 海报 1: 经典白金 -->
        <div class="poster-slide" ref="poster1Ref">
          <div class="bg-white rounded-[24px] p-6 shadow-[0_15px_40px_-10px_rgba(201,56,48,0.3)] relative overflow-hidden poster-bg-1 text-[#1A1A1A] h-auto aspect-[3/4.5] flex flex-col items-center justify-between border-4 border-white">
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4B06A] to-transparent opacity-50"></div>
            <div class="mt-4 text-center">
              <div class="w-16 h-16 rounded-full p-0.5 border-2 border-[#D4B06A] mx-auto mb-3 overflow-hidden">
                <img :src="userAvatar" class="w-full h-full object-cover rounded-full">
              </div>
              <div class="text-lg font-bold">{{ userStore.nickname?.value || '用户' }}</div>
              <div class="text-xs opacity-60 mt-1">诚邀您加入 · 共享财富</div>
            </div>
            <div class="flex-1 flex items-center justify-center w-full my-4">
              <div class="bg-white p-3 rounded-xl shadow-inner border border-gray-100">
                <img :src="qrCodeUrl" class="w-40 h-40 object-contain mix-blend-multiply opacity-90">
              </div>
            </div>
            <div class="text-center w-full">
              <div class="text-xs opacity-50 mb-1">我的邀请码</div>
              <div class="text-3xl font-bold tracking-widest text-[#C93830]">{{ inviteCode }}</div>
              <div class="mt-4 text-[10px] opacity-40">长按识别二维码加入我们</div>
            </div>
          </div>
        </div>

        <!-- 海报 2: 国潮红金 -->
        <div class="poster-slide" ref="poster2Ref">
          <div class="rounded-[24px] p-6 shadow-[0_15px_40px_-10px_rgba(201,56,48,0.3)] relative overflow-hidden poster-bg-2 h-auto aspect-[3/4.5] flex flex-col items-center justify-between border-4 border-[#A62F28] text-white">
            <div class="absolute inset-0 opacity-10 pattern-bg"></div>
            <div class="mt-6 text-center relative z-10">
              <div class="text-2xl font-bold tracking-[0.2em] mb-2 text-[#FFD700]">爱国心</div>
              <div class="w-16 h-16 rounded-full border-2 border-[#FFD700] mx-auto mb-2 overflow-hidden bg-white/20 p-1">
                <img :src="userAvatar" class="w-full h-full object-cover rounded-full">
              </div>
              <div class="text-sm opacity-90">{{ userStore.nickname?.value || '用户' }}</div>
            </div>
            <div class="bg-white p-2 rounded-lg shadow-lg relative z-10">
              <img :src="qrCodeUrl" class="w-40 h-40 object-contain">
            </div>
            <div class="text-center w-full relative z-10">
              <div class="text-sm opacity-80 mb-1 text-[#FFD700]">INVITE CODE</div>
              <div class="text-4xl font-bold tracking-widest text-white">{{ inviteCode }}</div>
            </div>
          </div>
        </div>

        <!-- 海报 3: 黑金尊享 -->
        <div class="poster-slide" ref="poster3Ref">
          <div class="rounded-[24px] p-6 shadow-[0_15px_40px_-10px_rgba(201,56,48,0.3)] relative overflow-hidden poster-bg-3 h-auto aspect-[3/4.5] flex flex-col items-center justify-between border-4 border-[#3E2B26] text-[#D4B06A]">
            <div class="mt-4 text-center w-full border-b border-white/10 pb-4">
              <i class="fas fa-crown text-3xl mb-2"></i>
              <div class="text-xl font-serif tracking-widest">VIP INVITATION</div>
            </div>
            <div class="flex-1 flex flex-col justify-center items-center gap-4">
              <div class="text-sm opacity-80">{{ userStore.nickname?.value || '用户' }} 邀请您成为合伙人</div>
              <div class="p-1 border border-[#D4B06A]/50 rounded-lg">
                <div class="bg-white p-2 rounded">
                  <img :src="qrCodeUrl" class="w-36 h-36 object-contain">
                </div>
              </div>
            </div>
            <div class="text-center w-full border-t border-white/10 pt-4">
              <div class="text-[10px] opacity-50 mb-1">邀请码</div>
              <div class="text-2xl font-bold tracking-widest">{{ inviteCodeFormatted }}</div>
            </div>
          </div>
        </div>

        <!-- 海报 4: 极简商务 -->
        <div class="poster-slide" ref="poster4Ref">
          <div class="rounded-[24px] p-8 shadow-[0_15px_40px_-10px_rgba(201,56,48,0.3)] relative overflow-hidden poster-bg-4 h-auto aspect-[3/4.5] flex flex-col items-center justify-center border-4 border-white text-[#0284C7]">
            <div class="absolute top-0 right-0 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl"></div>
            <div class="bg-white/60 backdrop-blur-sm rounded-2xl p-6 w-full text-center shadow-sm">
              <div class="w-14 h-14 rounded-full mx-auto mb-3 overflow-hidden shadow-sm">
                <img :src="userAvatar" class="w-full h-full object-cover">
              </div>
              <div class="text-gray-800 font-bold mb-6">{{ userStore.nickname?.value || '用户' }}</div>
              <img :src="qrCodeUrl" class="w-40 h-40 mx-auto object-contain mix-blend-darken">
              <div class="mt-6 pt-4 border-t border-gray-200">
                <div class="text-xs text-gray-400">邀请码</div>
                <div class="text-3xl font-bold text-gray-800">{{ inviteCode }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 海报 5: 风景遮罩 -->
        <div class="poster-slide" ref="poster5Ref">
          <div class="rounded-[24px] shadow-[0_15px_40px_-10px_rgba(201,56,48,0.3)] relative overflow-hidden poster-bg-5 h-auto aspect-[3/4.5] flex flex-col items-center justify-end pb-10 border-4 border-white/20">
            <div class="absolute inset-0 bg-black/30"></div>
            <div class="relative z-10 bg-white/90 backdrop-blur-md w-[85%] rounded-2xl p-5 text-center shadow-2xl text-gray-800">
              <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-white overflow-hidden shadow-md">
                <img :src="userAvatar" class="w-full h-full object-cover">
              </div>
              <div class="mt-6 mb-4">
                <div class="text-sm font-bold">{{ userStore.nickname?.value || '用户' }}</div>
                <div class="text-[10px] text-gray-500">邀请您一起看世界</div>
              </div>
              <img :src="qrCodeUrl" class="w-32 h-32 mx-auto object-contain">
              <div class="mt-3 text-[#C93830] font-bold text-xl">{{ inviteCode }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 指示点 -->
      <div class="flex justify-center gap-2 mb-6 mt-2">
        <div 
          v-for="(dot, index) in 5" 
          :key="index"
          :class="['rounded-full transition-all', currentIndex === index ? 'bg-[#D4B06A] w-4' : 'bg-gray-300 w-2']"
          class="h-2"
        ></div>
      </div>

      <!-- 底部操作区 -->
      <div class="px-6 space-y-4">
        <!-- 复制操作 -->
        <div class="bg-white rounded-2xl p-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex justify-between items-center">
          <div>
            <div class="text-xs text-gray-400 mb-1">专属邀请链接</div>
            <div class="text-xs text-gray-600 font-mono w-48 truncate">{{ inviteLink }}</div>
          </div>
          <button 
            @click="copyLink"
            class="bg-[#FFF0F0] text-[#C93830] px-3 py-1.5 rounded-lg text-xs font-bold active:scale-95 transition-transform"
          >
            复制链接
          </button>
        </div>

        <!-- 保存按钮 -->
        <button 
          @click="generatePoster"
          :disabled="isGenerating"
          class="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C93830] to-[#E6453A] text-white font-bold shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <i v-if="isGenerating" class="fas fa-spinner fa-spin"></i>
          <i v-else class="fas fa-download"></i>
          <span>{{ isGenerating ? '生成中...' : '保存海报到相册' }}</span>
        </button>
        
        <div class="text-center text-[10px] text-gray-400 pb-4">
          保存后可分享至微信、朋友圈
        </div>
      </div>
    </main>

    <!-- 生成结果弹窗 -->
    <transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="showResultModal"
        class="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-6 backdrop-blur-sm"
        @click="showResultModal = false"
      >
        <div class="text-white text-sm mb-4">长按下方图片保存</div>
        <img :src="resultImage" class="w-full max-w-sm rounded-xl shadow-2xl mb-6" @click.stop>
        <button 
          @click="showResultModal = false"
          class="bg-white/20 text-white px-6 py-2 rounded-full text-sm backdrop-blur"
        >
          关闭
        </button>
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
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-2.5 rounded-xl text-sm z-[100] shadow-lg text-center font-medium backdrop-blur-sm pointer-events-none"
      >
        {{ toastMessage }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

// 轮播相关
const carouselRef = ref(null)
const currentIndex = ref(0)
const poster1Ref = ref(null)
const poster2Ref = ref(null)
const poster3Ref = ref(null)
const poster4Ref = ref(null)
const poster5Ref = ref(null)

// 用户信息
const inviteCode = computed(() => {
  // 生成邀请码（基于用户ID）
  const userId = userStore.userId?.value || '000000'
  // 取用户ID的后6位作为邀请码，如果不足6位则补0
  return userId.slice(-6).padStart(6, '0')
})

const inviteCodeFormatted = computed(() => {
  const code = inviteCode.value
  return `${code.slice(0, 3)} ${code.slice(3)}`
})

const inviteLink = computed(() => {
  return `t.znumh.top/r?code=${inviteCode.value}`
})

// 二维码URL
const qrCodeUrl = computed(() => {
  return `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(inviteLink.value)}`
})

// 用户头像
const userAvatar = computed(() => {
  const customAvatar = userStore.avatar?.value
  if (customAvatar && customAvatar.trim() !== '' && customAvatar.startsWith('data:')) {
    return customAvatar
  }
  const gender = userStore.gender?.value
  if (gender === 'male') {
    return '/nan-1.png'
  } else if (gender === 'female') {
    return '/nv-2.png'
  }
  return '/nv-0.png'
})

// 生成海报相关
const isGenerating = ref(false)
const showResultModal = ref(false)
const resultImage = ref('')

// Toast
const toastMessage = ref('')

// 处理滚动
const handleScroll = () => {
  if (!carouselRef.value) return
  
  const scrollLeft = carouselRef.value.scrollLeft
  const width = carouselRef.value.offsetWidth
  const index = Math.round(scrollLeft / (width * 0.8))
  
  if (index !== currentIndex.value && index >= 0 && index < 5) {
    currentIndex.value = index
  }
}

// 复制链接
const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(inviteLink.value)
    showToast('链接已复制')
  } catch (error) {
    console.error('复制失败:', error)
    // 降级方案：使用传统方法
    const textArea = document.createElement('textarea')
    textArea.value = inviteLink.value
    textArea.style.position = 'fixed'
    textArea.style.opacity = '0'
    document.body.appendChild(textArea)
    textArea.select()
    try {
      document.execCommand('copy')
      showToast('链接已复制')
    } catch (err) {
      showToast('复制失败，请手动复制')
    }
    document.body.removeChild(textArea)
  }
}

// 生成海报
const generatePoster = async () => {
  if (isGenerating.value) return
  
  isGenerating.value = true
  
  try {
    // 动态加载 html2canvas
    const html2canvas = (await import('html2canvas')).default
    
    // 获取当前显示的海报元素
    const posterRefs = [poster1Ref, poster2Ref, poster3Ref, poster4Ref, poster5Ref]
    const currentPoster = posterRefs[currentIndex.value]?.value?.firstElementChild
    
    if (!currentPoster) {
      throw new Error('找不到海报元素')
    }
    
    // 生成canvas
    const canvas = await html2canvas(currentPoster, {
      scale: 2, // 高清
      useCORS: true, // 允许跨域图片
      backgroundColor: null,
      logging: false,
    })
    
    // 转换为图片
    const imgData = canvas.toDataURL('image/png')
    resultImage.value = imgData
    showResultModal.value = true
    
  } catch (error) {
    console.error('生成海报失败:', error)
    showToast('生成失败，请重试')
  } finally {
    isGenerating.value = false
  }
}

// 显示Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 1500)
}

// 初始化：设置轮播容器样式
onMounted(() => {
  nextTick(() => {
    if (carouselRef.value) {
      // 确保每个海报卡片宽度正确
      const slides = carouselRef.value.querySelectorAll('.poster-slide')
      slides.forEach((slide, index) => {
        slide.style.flex = '0 0 85%'
        slide.style.scrollSnapAlign = 'center'
        if (index === 0) {
          slide.classList.add('active')
        }
      })
    }
  })
})
</script>

<style scoped>
.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 320px;
  background: linear-gradient(160deg, #C93830 0%, #A62F28 60%, #F5F7FA 100%);
  border-bottom-left-radius: 40px;
  border-bottom-right-radius: 40px;
  z-index: 0;
  overflow: hidden;
}

.poster-carousel {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  gap: 16px;
  padding: 0 24px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.poster-carousel::-webkit-scrollbar {
  display: none;
}

.poster-slide {
  flex: 0 0 85%;
  scroll-snap-align: center;
  position: relative;
  transform: scale(0.95);
  transition: transform 0.3s;
}

.poster-slide.active {
  transform: scale(1);
}

/* 海报背景样式 */
.poster-bg-1 {
  background: linear-gradient(135deg, #FFFDF7 0%, #FFFFFF 100%);
}

.poster-bg-2 {
  background: linear-gradient(135deg, #C93830 0%, #8B1D29 100%);
  color: white !important;
}

.poster-bg-3 {
  background: radial-gradient(circle at top right, #3E2B26, #1A1A1A);
  color: #D4B06A !important;
}

.poster-bg-4 {
  background: linear-gradient(180deg, #E0F2FE 0%, #FFFFFF 100%);
  color: #0284C7 !important;
}

.poster-bg-5 {
  background: url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1000&auto=format&fit=crop') center/cover;
  color: white !important;
}

.pattern-bg {
  background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
</style>
z