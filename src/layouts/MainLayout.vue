<template>
  <div class="main-layout min-h-screen bg-[#F2F2F7] flex flex-col">
    <!-- 顶部区域（可留空或根据需要添加标题） -->
    <header class="shrink-0">
      <!-- 可以根据需要添加顶部内容 -->
    </header>

    <!-- 中间内容区域 -->
    <main class="flex-1 overflow-auto">
      <router-view v-slot="{ Component, route }">
        <transition
          :name="transitionName"
          mode="out-in"
        >
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>

    <!-- 底部导航 -->
    <BottomNav
      :model-value="activeTabIndex"
      :total-unread="totalUnread"
      @update:model-value="handleTabChange"
      @tab-change="handleTabChange"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BottomNav from '@/components/BottomNav.vue'
import { useUnreadStore } from '@/stores/unreadStore'

const route = useRoute()
const router = useRouter()

// ========== 【未读消息管理】使用 unreadStore ==========
const unreadStore = useUnreadStore()
const totalUnread = computed(() => unreadStore.totalUnread.value)

// 路由路径到 tab 键的映射
const pathToTabMap = {
  '/main/chat': 'chat',
  '/main/contacts': 'contacts',
  '/main/profile': 'profile',
  '/main/team': 'team'
}

// Tab 键到数字索引的映射
const tabToIndexMap = {
  'chat': 0,
  'contacts': 1,
  'profile': 3,
  'team': 2
}

// Tab 索引到路由路径的映射
const indexToPathMap = {
  0: '/main/chat',
  1: '/main/contacts',
  2: '/main/team',
  3: '/main/profile'
}

// 根据当前路由路径计算激活的 tab 索引
const activeTabIndex = computed(() => {
  const currentPath = route.path
  const tabKey = pathToTabMap[currentPath]
  
  if (tabKey) {
    return tabToIndexMap[tabKey]
  }
  
  // 默认返回 0（chat）
  return 0
})


// 过渡动画名称
const transitionName = ref('fade')

// 处理 Tab 切换
const handleTabChange = (index) => {
  const targetPath = indexToPathMap[index]
  
  if (targetPath && targetPath !== route.path) {
    router.push(targetPath)
  }
}

// 监听路由变化，更新过渡动画
watch(
  () => route.path,
  (newPath, oldPath) => {
    if (!oldPath) {
      transitionName.value = 'fade'
      return
    }

    // 同级路由切换使用淡入淡出，其他情况可以自定义
    const isSameLevel = newPath.startsWith('/main/') && oldPath.startsWith('/main/')
    
    if (isSameLevel) {
      transitionName.value = 'fade'
    } else {
      transitionName.value = 'fade'
    }
  },
  { immediate: true }
)

// 注入过渡动画样式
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
    `
    document.head.appendChild(style)
  }
})
</script>

