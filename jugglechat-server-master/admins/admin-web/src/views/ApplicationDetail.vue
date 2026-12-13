<template>
  <div class="card">
    <div class="card-body">
      <h4 class="card-title mb-4">应用详情</h4>
      <p class="text-muted">App Key: {{ appKey }}</p>
      <p class="text-muted">功能开发中...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useAdminStore } from '../stores/adminStore'

const route = useRoute()
const adminStore = useAdminStore()

const appKey = route.params.appKey as string

// 设置当前应用 Key
adminStore.setAppKey(appKey)
</script>

