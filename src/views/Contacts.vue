<template>
  <div class="bg-[#F2F2F7] font-[-apple-system,BlinkMacSystemFont,sans-serif] min-h-screen flex flex-col w-screen overflow-x-hidden text-black [-webkit-tap-highlight-color:transparent] pb-[calc(60px+env(safe-area-inset-bottom))]">
    
    <!-- 顶部导航栏 -->
    <div class="bg-[#F2F2F7] pt-[max(10px,env(safe-area-inset-top))] px-4 pb-2 z-20 shrink-0">
      <div class="flex justify-between items-center h-11 mb-2">
        <h1 class="text-[34px] font-bold text-black tracking-tight">通讯录</h1>
        <div 
          @click="showToast('添加好友')"
          class="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm text-[#007AFF] cursor-pointer active:scale-95 transition-transform"
        >
          <i class="fas fa-user-plus text-lg"></i>
        </div>
      </div>
      
      <!-- 搜索框 -->
      <div class="relative">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <i class="fas fa-search text-gray-400 text-sm"></i>
        </div>
        <input 
          v-model="searchQuery"
          type="text" 
          class="w-full bg-[#E3E3E8] text-black placeholder-gray-500 text-[17px] rounded-xl py-2 pl-9 pr-4 outline-none focus:bg-white transition-colors" 
          placeholder="搜索"
        >
      </div>
    </div>

    <!-- 主内容 -->
    <main class="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] relative" ref="contactListRef">
      
      <!-- 功能入口 -->
      <div class="mt-4 bg-white border-y border-[#C6C6C8] shadow-sm">
        
        <div 
          @click="showToast('新的朋友')"
          class="flex items-center p-3 pl-4 relative cursor-pointer active:bg-[#E5E5EA] transition-colors bg-white"
        >
          <div class="w-9 h-9 bg-orange-500 rounded-[10px] mr-3 flex items-center justify-center text-white text-lg">
            <i class="fas fa-user-friends"></i>
          </div>
          <div class="flex-1 flex justify-between items-center pr-4">
            <span class="text-[17px] text-black">新的朋友</span>
            <div class="bg-red-500 text-white text-[12px] font-bold px-1.5 min-w-[20px] h-5 rounded-full flex items-center justify-center">
              2
            </div>
          </div>
          <div class="absolute bottom-0 right-0 w-[calc(100%-60px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
        </div>

        <div 
          @click="showToast('群聊')"
          class="flex items-center p-3 pl-4 relative cursor-pointer active:bg-[#E5E5EA] transition-colors bg-white"
        >
          <div class="w-9 h-9 bg-green-500 rounded-[10px] mr-3 flex items-center justify-center text-white text-lg">
            <i class="fas fa-users"></i>
          </div>
          <div class="flex-1 text-[17px] text-black">群聊</div>
          <i class="fas fa-chevron-right text-gray-300 text-xs mr-4"></i>
          <div class="absolute bottom-0 right-0 w-[calc(100%-60px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
        </div>

        <div 
          @click="showToast('标签')"
          class="flex items-center p-3 pl-4 relative cursor-pointer active:bg-[#E5E5EA] transition-colors bg-white"
        >
          <div class="w-9 h-9 bg-blue-500 rounded-[10px] mr-3 flex items-center justify-center text-white text-lg">
            <i class="fas fa-tags"></i>
          </div>
          <div class="flex-1 text-[17px] text-black">标签</div>
          <i class="fas fa-chevron-right text-gray-300 text-xs mr-4"></i>
        </div>
      </div>

      <!-- 联系人列表 -->
      
      <!-- A组 -->
      <div id="group-A">
        <div class="sticky top-0 z-10 bg-[#F2F2F7] text-[#8E8E93] px-4 py-1.5 text-[13px] font-semibold">
          A
        </div>
        <div class="bg-white border-y border-[#C6C6C8]">
          <div 
            v-for="(contact, index) in contactsByGroup.A"
            :key="contact.id"
            @click="openChat(contact.name)"
            class="flex items-center p-3 pl-4 relative cursor-pointer active:bg-[#E5E5EA] transition-colors bg-white"
          >
            <div v-if="index < contactsByGroup.A.length - 1" class="absolute bottom-0 right-0 w-[calc(100%-60px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <img 
              :src="contact.avatar" 
              class="w-9 h-9 rounded-full bg-gray-200 object-cover mr-3"
            >
            <div class="flex-1 text-[17px] text-black font-medium">{{ contact.name }}</div>
          </div>
        </div>
      </div>

      <!-- L组 -->
      <div id="group-L">
        <div class="sticky top-0 z-10 bg-[#F2F2F7] text-[#8E8E93] px-4 py-1.5 text-[13px] font-semibold">
          L
        </div>
        <div class="bg-white border-y border-[#C6C6C8]">
          <div 
            v-for="(contact, index) in contactsByGroup.L"
            :key="contact.id"
            @click="openChat(contact.name)"
            class="flex items-center p-3 pl-4 relative cursor-pointer active:bg-[#E5E5EA] transition-colors bg-white"
          >
            <div v-if="index < contactsByGroup.L.length - 1" class="absolute bottom-0 right-0 w-[calc(100%-60px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <img 
              :src="contact.avatar" 
              class="w-9 h-9 rounded-full bg-gray-200 object-cover mr-3"
            >
            <div class="flex-1 text-[17px] text-black font-medium">{{ contact.name }}</div>
          </div>
        </div>
      </div>

      <!-- W组（上级特殊样式） -->
      <div id="group-W">
        <div class="sticky top-0 z-10 bg-[#F2F2F7] text-[#8E8E93] px-4 py-1.5 text-[13px] font-semibold">
          W
        </div>
        <div class="bg-white border-y border-[#C6C6C8]">
          <div 
            @click="openChat('王金主')"
            class="flex items-center p-3 pl-4 relative cursor-pointer active:bg-[#E5E5EA] transition-colors bg-yellow-50/50"
          >
            <div class="absolute bottom-0 right-0 w-[calc(100%-60px)] h-[0.5px] bg-[#C6C6C8] scale-y-50"></div>
            <div class="relative mr-3">
              <img 
                src="/default-avatar.png" 
                class="w-9 h-9 rounded-full bg-gray-200 object-cover border border-[#D4B06A]"
              >
            </div>
            <div class="flex-1 flex items-center gap-2">
              <span class="text-[17px] text-black font-semibold">王金主</span>
              <span class="text-[10px] text-[#D4B06A] bg-[#D4B06A]/10 px-1.5 py-0.5 rounded border border-[#D4B06A]/20 font-medium">
                上级
              </span>
            </div>
          </div>
          <div 
            @click="openChat('王小二')"
            class="flex items-center p-3 pl-4 relative cursor-pointer active:bg-[#E5E5EA] transition-colors bg-white"
          >
            <img 
              src="/default-avatar.png" 
              class="w-9 h-9 rounded-full bg-gray-200 object-cover mr-3"
            >
            <div class="flex-1 text-[17px] text-black font-medium">王小二</div>
          </div>
        </div>
      </div>

      <!-- 底部统计 -->
      <div class="py-8 text-center text-[13px] text-gray-400 mb-10">
        共 {{ totalContacts }} 位联系人
      </div>

    </main>

    <!-- 右侧索引条 -->
    <div class="fixed top-1/2 right-1 -translate-y-1/2 z-30 flex flex-col items-center gap-1 text-[11px] text-[#007AFF] font-semibold w-5">
      <a 
        href="#"
        @click.prevent="scrollToTop"
        class="h-4 flex items-center"
      >
        ↑
      </a>
      <a 
        v-for="group in indexGroups"
        :key="group"
        :href="`#group-${group}`"
        @click.prevent="scrollToGroup(group)"
        class="h-4 flex items-center"
      >
        {{ group }}
      </a>
      <a 
        href="#"
        class="h-4 flex items-center"
      >
        #
      </a>
    </div>

    <!-- 底部导航 -->
    <nav class="fixed bottom-0 left-0 w-full bg-[rgba(249,249,249,0.94)] backdrop-blur-[20px] [-webkit-backdrop-filter:blur(20px)] border-t border-black/30 z-40 pb-[env(safe-area-inset-bottom)]">
      <div class="grid grid-cols-4 h-[50px]">
        <div 
          @click="switchTab(0)"
          class="flex flex-col items-center justify-center cursor-pointer"
        >
          <i class="fas fa-comment text-[20px] text-gray-400 mb-[2px]"></i>
          <span class="text-[10px] text-gray-500 font-medium">对话</span>
        </div>
        <div 
          @click="switchTab(1)"
          class="flex flex-col items-center justify-center cursor-pointer"
        >
          <i class="fas fa-address-book text-[20px] text-[#c52e37] mb-[2px]"></i>
          <span class="text-[10px] text-[#c52e37] font-semibold">通讯录</span>
        </div>
        <div 
          @click="switchTab(2)"
          class="flex flex-col items-center justify-center cursor-pointer"
        >
          <i class="fas fa-users text-[20px] text-gray-400 mb-[2px]"></i>
          <span class="text-[10px] text-gray-500 font-medium">团队</span>
        </div>
        <div 
          @click="switchTab(3)"
          class="flex flex-col items-center justify-center cursor-pointer"
        >
          <i class="fas fa-cog text-[20px] text-gray-400 mb-[2px]"></i>
          <span class="text-[10px] text-gray-500 font-medium">设置</span>
        </div>
      </div>
    </nav>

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
        class="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-5 py-2.5 rounded-full text-sm z-[100] shadow-lg backdrop-blur-sm"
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

// 搜索查询
const searchQuery = ref('')

// 联系人列表（按组分类）
const contactsByGroup = ref({
  A: [
    {
      id: 1,
      name: '阿强',
      avatar: '/default-avatar.png'
    },
    {
      id: 2,
      name: '安安',
      avatar: '/default-avatar.png'
    }
  ],
  L: [
    {
      id: 3,
      name: '李财务',
      avatar: '/default-avatar.png'
    }
  ],
  W: [
    {
      id: 4,
      name: '王金主',
      avatar: '/default-avatar.png',
      isSuperior: true
    },
    {
      id: 5,
      name: '王小二',
      avatar: '/default-avatar.png'
    }
  ]
})

// 索引组
const indexGroups = ref(['A', 'L', 'W', 'Z'])

// 联系人总数
const totalContacts = computed(() => {
  let count = 0
  Object.values(contactsByGroup.value).forEach(group => {
    count += group.length
  })
  return count
})

// 容器引用
const contactListRef = ref(null)

// Toast消息
const toastMessage = ref('')

// 显示Toast
const showToast = (msg) => {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 1500)
}

// 打开聊天
const openChat = (name) => {
  // TODO: 跳转到聊天页面
  showToast('进入聊天: ' + name)
  // router.push({ path: '/chat', query: { name } })
}

// 切换到顶部
const scrollToTop = () => {
  if (contactListRef.value) {
    contactListRef.value.scrollTop = 0
  }
}

// 滚动到指定组
const scrollToGroup = (group) => {
  const element = document.getElementById(`group-${group}`)
  if (element && contactListRef.value) {
    const offsetTop = element.offsetTop
    contactListRef.value.scrollTop = offsetTop - 60 // 减去顶部导航高度
  }
}

// 切换标签
const switchTab = (index) => {
  if (index !== 1) {
    showToast('切换页面')
    // TODO: 路由跳转
  }
}
</script>

