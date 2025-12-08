<template>
  <div class="main-layout min-h-screen bg-[#F5F7FA] pb-[calc(60px+env(safe-area-inset-bottom))]">
    <!-- 主内容区域 -->
    <router-view v-slot="{ Component, route }">
      <transition
        :name="transitionName"
        mode="out-in"
      >
        <component :is="Component" :key="route.path" />
      </transition>
    </router-view>

    <!-- 底部导航（仅在需要显示的页面显示） -->
    <BottomNav
      v-if="showBottomNav"
      v-model="activeBottomNav"
      :show-unread-dot="hasUnreadMessages"
      @tab-change="handleTabChange"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BottomNav from '@/components/BottomNav.vue'

const route = useRoute()
const router = useRouter()

// 底部导航显示状态
const showBottomNav = computed(() => {
  // 检查当前路由或其匹配的路由中是否有 showBottomNav meta
  const matched = route.matched
  for (let i = matched.length - 1; i >= 0; i--) {
    if (matched[i].meta?.showBottomNav === true) {
      console.log('[MainLayout] 显示底部导航 (通过 meta)', route.path)
      return true
    }
  }
  // 或者检查路径是否在 /main 下
  const shouldShow = route.path.startsWith('/main/') && route.path !== '/main'
  if (shouldShow) {
    console.log('[MainLayout] 显示底部导航 (通过路径)', route.path)
  }
  return shouldShow
})

// 当前激活的底部导航索引
const activeBottomNav = ref(0)

// 是否有未读消息（用于显示红点）
const hasUnreadMessages = ref(false)

// 过渡动画名称
const transitionName = ref('fade')

// 处理Tab切换
const handleTabChange = (index) => {
  const routes = [
    { name: 'Conversations', path: '/main/conversations' },
    { name: 'Contacts', path: '/main/contacts' },
    { name: 'Team', path: '/main/team' },
    { name: 'Profile', path: '/main/profile' }
  ]

  if (routes[index]) {
    router.push(routes[index].path)
  }
}

// 监听路由变化，更新底部导航激活状态
watch(
  () => {
    // 从匹配的路由中查找 bottomNavIndex
    const matched = route.matched
    for (let i = matched.length - 1; i >= 0; i--) {
      if (typeof matched[i].meta?.bottomNavIndex === 'number') {
        return matched[i].meta.bottomNavIndex
      }
    }
    return null
  },
  (newIndex) => {
    if (typeof newIndex === 'number') {
      activeBottomNav.value = newIndex
    }
  },
  { immediate: true }
)

// 监听路由变化，更新过渡动画
watch(
  () => route.path,
  (newPath, oldPath) => {
    if (!oldPath) {
      transitionName.value = 'fade'
      return
    }

    const newLevel = newPath.split('/').length
    const oldLevel = oldPath.split('/').length

    if (newLevel > oldLevel) {
      // 进入更深层级，使用向右滑动
      transitionName.value = 'slide-left'
    } else if (newLevel < oldLevel) {
      // 返回上级，使用向左滑动
      transitionName.value = 'slide-right'
    } else {
      // 同级切换，使用淡入淡出
      transitionName.value = 'fade'
    }
  }
)

// 注入过渡动画样式（因为Tailwind不支持CSS过渡动画，所以需要动态注入）
onMounted(() => {
  if (!document.getElementById('main-layout-transitions')) {
    const style = document.createElement('style')
    style.id = 'main-layout-transitions'
    style.textContent = `
      .fade-enter-active,
      .fade-leave-active {
        transition: opacity 0.2s ease;
      }
      .fade-enter-from,
      .fade-leave-to {
        opacity: 0;
      }
      .slide-left-enter-active,
      .slide-left-leave-active {
        transition: all 0.3s ease;
      }
      .slide-left-enter-from {
        transform: translateX(100%);
        opacity: 0;
      }
      .slide-left-leave-to {
        transform: translateX(-100%);
        opacity: 0;
      }
      .slide-right-enter-active,
      .slide-right-leave-active {
        transition: all 0.3s ease;
      }
      .slide-right-enter-from {
        transform: translateX(-100%);
        opacity: 0;
      }
      .slide-right-leave-to {
        transform: translateX(100%);
        opacity: 0;
      }
    `
    document.head.appendChild(style)
  }
})
</script>

