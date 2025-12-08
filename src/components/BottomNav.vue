<template>
  <nav class="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-lg border-t border-gray-200 z-50 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
    <div class="grid grid-cols-4 h-[60px]">
      
      <!-- Tab 1: 对话 -->
      <div 
        @click="switchTab(0)"
        :class="['flex flex-col items-center justify-center gap-1 cursor-pointer group transition-colors', 
                 activeTab === 0 ? 'text-[#c52e37]' : 'text-gray-400 hover:bg-gray-50']"
      >
        <div class="relative icon-container">
          <i 
            ref="tab0Icon"
            :class="['text-[24px] mb-0.5 transition-colors', 
                     activeTab === 0 ? 'fas fa-comment-dots' : 'far fa-comment-dots']"
          ></i>
          <!-- 未读消息红点/数字 -->
          <span 
            v-if="displayUnreadCount > 0"
            :class="['absolute -top-0.5 -right-1.5 flex items-center justify-center rounded-full bg-[#c52e37] border-2 border-white shadow-sm',
                     displayUnreadCount > 99 ? 'min-w-[24px] h-5 px-1' : 'min-w-[18px] h-[18px] px-0.5']"
          >
            <span :class="['text-white font-bold leading-none', 
                          displayUnreadCount > 99 ? 'text-[9px]' : 'text-[10px]']">
              {{ displayUnreadCount > 99 ? '99+' : displayUnreadCount }}
            </span>
          </span>
        </div>
        <span :class="['text-[10px] transition-colors', activeTab === 0 ? 'font-bold' : 'font-medium']">
          对话
        </span>
      </div>

      <!-- Tab 2: 通讯录 -->
      <div 
        @click="switchTab(1)"
        :class="['flex flex-col items-center justify-center gap-1 cursor-pointer group transition-colors', 
                 activeTab === 1 ? 'text-[#c52e37]' : 'text-gray-400 hover:bg-gray-50']"
      >
        <div class="relative icon-container">
          <i 
            ref="tab1Icon"
            :class="['text-[24px] mb-0.5 transition-colors', 
                     activeTab === 1 ? 'fas fa-address-book' : 'far fa-address-book']"
          ></i>
        </div>
        <span :class="['text-[10px] transition-colors', activeTab === 1 ? 'font-bold' : 'font-medium']">
          通讯录
        </span>
      </div>

      <!-- Tab 3: 团队 -->
      <div 
        @click="switchTab(2)"
        :class="['flex flex-col items-center justify-center gap-1 cursor-pointer group transition-colors', 
                 activeTab === 2 ? 'text-[#c52e37]' : 'text-gray-400 hover:bg-gray-50']"
      >
        <div class="relative icon-container">
          <i 
            ref="tab2Icon"
            class="fas fa-users text-[24px] mb-0.5 transition-colors"
          ></i>
        </div>
        <span :class="['text-[10px] transition-colors', activeTab === 2 ? 'font-bold' : 'font-medium']">
          团队
        </span>
      </div>

      <!-- Tab 4: 我的 (默认激活) -->
      <div 
        @click="switchTab(3)"
        :class="['flex flex-col items-center justify-center gap-1 cursor-pointer group transition-colors', 
                 activeTab === 3 ? 'text-[#c52e37]' : 'text-gray-400 hover:bg-gray-50']"
      >
        <div class="relative icon-container">
          <i 
            ref="tab3Icon"
            :class="['text-[24px] mb-0.5 transition-colors', 
                     activeTab === 3 ? 'fas fa-user' : 'far fa-user']"
          ></i>
        </div>
        <span :class="['text-[10px] transition-colors', activeTab === 3 ? 'font-bold' : 'font-medium']">
          我的
        </span>
      </div>

    </div>
  </nav>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Props
const props = defineProps({
  modelValue: {
    type: Number,
    default: 3 // 默认激活"我的"tab (个人中心)
  },
  totalUnread: {
    type: Number,
    default: 0
  }
})

// 计算显示的未读数
const displayUnreadCount = computed(() => {
  const count = props.totalUnread || 0
  return Math.max(0, count)
})

// Emits
const emit = defineEmits(['update:modelValue', 'tab-change'])

// 当前激活的tab
const activeTab = ref(props.modelValue)

// 图标refs
const tab0Icon = ref(null)
const tab1Icon = ref(null)
const tab2Icon = ref(null)
const tab3Icon = ref(null)

// 图标配置：[空心类名, 实心类名]
const icons = [
  ['far fa-comment-dots', 'fas fa-comment-dots'], // 对话
  ['far fa-address-book', 'fas fa-address-book'], // 通讯录
  ['fas fa-users', 'fas fa-users'],               // 团队 (只有实心版)
  ['far fa-user', 'fas fa-user']                  // 我的
]

// 图标refs数组
const iconRefs = [
  tab0Icon,
  tab1Icon,
  tab2Icon,
  tab3Icon
]

// 切换Tab
const switchTab = (index) => {
  if (activeTab.value === index) return

  // 更新激活状态
  activeTab.value = index
  emit('update:modelValue', index)
  emit('tab-change', index)

  // 触发果冻动画（使用 requestAnimationFrame 确保动画流畅）
  const activeIcon = iconRefs[index].value
  if (activeIcon) {
    // 先移除动画类（如果存在），强制浏览器重绘
    activeIcon.classList.remove('jelly-animate')
    
    // 使用 requestAnimationFrame 确保下一帧添加类，触发重绘
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        activeIcon.classList.add('jelly-animate')
        
        // 动画结束后移除类
        const handleAnimationEnd = () => {
          activeIcon.classList.remove('jelly-animate')
          activeIcon.removeEventListener('animationend', handleAnimationEnd)
        }
        activeIcon.addEventListener('animationend', handleAnimationEnd, { once: true })
      })
    })
  }

  // 路由跳转（与 MainLayout 保持一致）
  const routes = ['/main/conversations', '/main/contacts', '/main/team', '/main/profile']
  if (routes[index]) {
    router.push(routes[index])
  }
}

// 监听激活状态变化，更新图标
watch(activeTab, (newIndex, oldIndex) => {
  // 更新所有图标的类名
  iconRefs.forEach((iconRef, index) => {
    if (iconRef.value) {
      const isActive = newIndex === index
      // 保留基础类名，只更新图标类
      const baseClasses = 'text-[24px] mb-0.5 transition-colors'
      iconRef.value.className = `${icons[index][isActive ? 1 : 0]} ${baseClasses}`
    }
  })
}, { immediate: true })

// 监听外部变化
const updateActiveTab = (newValue) => {
  activeTab.value = newValue
}

// 注入动画样式（因为Tailwind不支持自定义keyframes，所以需要动态注入）
onMounted(() => {
  if (!document.getElementById('bottom-nav-jelly-animation')) {
    const style = document.createElement('style')
    style.id = 'bottom-nav-jelly-animation'
    style.textContent = `
      @keyframes jelly {
        0% { transform: scale(1, 1); }
        30% { transform: scale(1.25, 0.75); }
        40% { transform: scale(0.75, 1.25); }
        50% { transform: scale(1.15, 0.85); }
        65% { transform: scale(0.95, 1.05); }
        75% { transform: scale(1.05, 0.95); }
        100% { transform: scale(1, 1); }
      }
      .jelly-animate {
        animation: jelly 0.6s both;
      }
      /* 图标过渡效果 */
      .icon-container i {
        transition: color 0.2s ease;
      }
    `
    document.head.appendChild(style)
  }
})

defineExpose({
  updateActiveTab,
  switchTab
})
</script>

