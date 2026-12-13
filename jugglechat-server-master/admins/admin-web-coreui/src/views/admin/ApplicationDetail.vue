<template>
  <div>
    <!-- 渲染子路由（Basic.vue, Features.vue 等） -->
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/adminStore'

const route = useRoute()
const router = useRouter()
const adminStore = useAdminStore()

const appKey = route.params.appKey as string

// 设置当前应用 Key
onMounted(() => {
  if (appKey) {
    adminStore.setAppKey(appKey)
    
    // 如果当前路径是 /admin/applications/:appKey，重定向到 basic
    if (route.path === `/admin/applications/${appKey}`) {
      router.replace(`/admin/applications/${appKey}/basic`)
    }
  }
})
</script>
