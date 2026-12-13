<template>
  <div class="wrapper d-flex flex-column min-vh-100">
    <!-- 侧边栏 -->
    <aside class="sidebar sidebar-fixed" :class="{ 'sidebar-lg-show': sidebarVisible }" id="sidebar">
      <nav class="sidebar-nav">
        <ul class="nav">
          <li class="nav-item">
            <router-link to="/main/dashboard" class="nav-link" active-class="active">
              <i class="nav-icon fas fa-home"></i> 首页
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/main/users" class="nav-link" active-class="active">
              <i class="nav-icon fas fa-users"></i> 用户管理
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/main/groups" class="nav-link" active-class="active">
              <i class="nav-icon fas fa-user-friends"></i> 群组管理
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/main/conversations" class="nav-link" active-class="active">
              <i class="nav-icon fas fa-comments"></i> 会话列表
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/main/applications" class="nav-link" active-class="active">
              <i class="nav-icon fas fa-cube"></i> 应用管理
            </router-link>
          </li>
        </ul>
      </nav>
    </aside>

    <!-- 主内容区 -->
    <div class="body flex-grow-1 d-flex flex-column" :class="{ 'sidebar-lg-show': sidebarVisible }">
      <!-- 顶部导航栏 -->
      <header class="header header-sticky mb-4">
        <div class="container-fluid">
          <div class="d-flex align-items-center justify-content-between">
            <div class="d-flex align-items-center">
              <button 
                class="header-toggler d-lg-none me-3" 
                type="button" 
                @click="toggleSidebar"
                aria-label="切换侧边栏"
              >
                <span class="header-toggler-icon"></span>
              </button>
              <button 
                class="header-toggler d-none d-lg-inline-flex me-3" 
                type="button" 
                @click="toggleSidebar"
                aria-label="切换侧边栏"
              >
                <span class="header-toggler-icon"></span>
              </button>
              <h1 class="h4 mb-0">管理后台</h1>
            </div>
            
            <div class="d-flex align-items-center gap-3">
              <div v-if="adminStore.appKey?.value || adminStore.appKey" class="text-muted small">
                <i class="fas fa-key me-1"></i>
                <span>{{ adminStore.appKey?.value || adminStore.appKey }}</span>
              </div>
              <div class="text-muted small">
                <i class="fas fa-user-circle me-1"></i>
                <span>{{ adminStore.account?.value || adminStore.account }}</span>
              </div>
              <button
                @click="handleLogout"
                class="btn btn-outline-secondary btn-sm"
              >
                <i class="fas fa-sign-out-alt me-1"></i>退出登录
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- 页面内容 -->
      <main class="body flex-grow-1 px-3">
        <div class="container-fluid">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '../stores/adminStore'

const router = useRouter()
const adminStore = useAdminStore()

const sidebarVisible = ref(true)

const toggleSidebar = () => {
  sidebarVisible.value = !sidebarVisible.value
  const sidebar = document.getElementById('sidebar')
  const body = document.querySelector('.body')
  
  if (sidebar) {
    if (sidebarVisible.value) {
      sidebar.classList.add('sidebar-lg-show')
    } else {
      sidebar.classList.remove('sidebar-lg-show')
    }
  }
  
  // 更新 body 的类名以匹配侧边栏状态
  if (body) {
    if (sidebarVisible.value) {
      body.classList.add('sidebar-lg-show')
    } else {
      body.classList.remove('sidebar-lg-show')
    }
  }
  
  // 保存状态到 localStorage
  localStorage.setItem('sidebar_visible', String(sidebarVisible.value))
}

const handleLogout = () => {
  if (confirm('确定要退出登录吗？')) {
    adminStore.logout()
    router.push('/login')
  }
}

// 初始化：检查 localStorage 中的侧边栏状态
onMounted(() => {
  const savedState = localStorage.getItem('sidebar_visible')
  if (savedState !== null) {
    sidebarVisible.value = savedState === 'true'
  }
  // 应用当前状态
  const sidebar = document.getElementById('sidebar')
  const body = document.querySelector('.body')
  if (sidebar) {
    if (sidebarVisible.value) {
      sidebar.classList.add('sidebar-lg-show')
    } else {
      sidebar.classList.remove('sidebar-lg-show')
    }
  }
  if (body) {
    if (sidebarVisible.value) {
      body.classList.add('sidebar-lg-show')
    } else {
      body.classList.remove('sidebar-lg-show')
    }
  }
})
</script>

<style scoped>
.wrapper {
  position: relative;
}

.sidebar {
  background-color: #fff;
  box-shadow: 0 0 0.5rem rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.nav-link {
  color: #495057;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  text-decoration: none;
  transition: all 0.2s;
}

.nav-link:hover,
.nav-link.active {
  background-color: #f8f9fa;
  color: #0741d1;
}

.nav-icon {
  width: 1.5rem;
  margin-right: 0.5rem;
  text-align: center;
}

.header {
  background-color: #fff;
  border-bottom: 1px solid #dee2e6;
  padding: 0.75rem 0;
  z-index: 1000;
}

.header-toggler {
  background: none;
  border: none;
  padding: 0.5rem;
  cursor: pointer;
  color: #495057;
}

.header-toggler:hover {
  color: #0741d1;
}

.header-toggler-icon {
  display: block;
  width: 1.5rem;
  height: 1.5rem;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cline x1='3' y1='12' x2='21' y2='12'%3E%3C/line%3E%3Cline x1='3' y1='6' x2='21' y2='6'%3E%3C/line%3E%3Cline x1='3' y1='18' x2='21' y2='18'%3E%3C/line%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}

.body {
  transition: margin-left 0.3s ease;
}

/* 确保内容区域正确对齐 */
.body.sidebar-lg-show {
  margin-left: 0;
}

@media (min-width: 992px) {
  .body.sidebar-lg-show {
    margin-left: 256px;
  }
}
</style>

