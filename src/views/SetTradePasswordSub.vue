<template>
  <div class="bg-[#F5F7FA] min-h-screen">
    <header class="bg-white px-4 py-3 flex items-center">
      <button @click="$router.back()" class="mr-4">
        <i class="fas fa-arrow-left"></i>
      </button>
      <h1 class="text-lg font-bold">设置交易密码</h1>
    </header>
    <div class="p-4">
      <p class="text-gray-500">功能开发中...</p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>
