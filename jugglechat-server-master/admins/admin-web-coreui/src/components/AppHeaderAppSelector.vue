<template>
  <CDropdown variant="nav-item" placement="bottom-start">
    <CDropdownToggle class="d-flex align-items-center">
      <CIcon icon="cil-apps" class="me-2" />
      <span v-if="selectedApp" class="me-2">{{ selectedApp.name || selectedApp.app_name }}</span>
      <span v-else-if="adminStore.appKey" class="me-2">{{ adminStore.appKey }}</span>
      <span v-else class="me-2 text-muted">选择应用</span>
      <CBadge v-if="selectedApp" :color="selectedApp.app_type === 1 ? 'info' : 'success'" class="me-2">
        {{ selectedApp.app_type === 1 ? '私有云' : '公有云' }}
      </CBadge>
      <CIcon icon="cil-chevron-bottom" />
    </CDropdownToggle>
    <CDropdownMenu class="app-selector-menu">
      <CDropdownHeader>
        <div class="d-flex justify-content-between align-items-center">
          <strong>应用列表</strong>
          <CButton
            v-if="isAdmin"
            color="primary"
            size="sm"
            @click.stop="handleCreateApp"
          >
            <CIcon icon="cil-plus" class="me-1" />
            {{ isCommercial ? '导入应用' : '创建应用' }}
          </CButton>
        </div>
      </CDropdownHeader>
      <CDropdownDivider />
      <div v-if="isLoading" class="text-center p-3">
        <CSpinner size="sm" />
        <p class="text-muted small mb-0 mt-2">加载中...</p>
      </div>
      <div v-else-if="apps.length === 0" class="text-center p-3">
        <CIcon icon="cil-warning" size="lg" class="text-warning mb-2" />
        <p class="text-muted small mb-1">无法加载应用列表</p>
        <p class="text-muted small mb-2">可能的原因：</p>
        <ul class="text-start text-muted small mb-2" style="font-size: 0.85rem;">
          <li>后端服务未启动（端口 8080）</li>
          <li>代理服务不可用</li>
          <li>网络连接问题</li>
        </ul>
        <CButton color="primary" size="sm" variant="outline" @click.stop="loadApps">
          <CIcon icon="cil-reload" class="me-1" />
          重新加载
        </CButton>
      </div>
      <CDropdownItem
        v-for="app in apps"
        :key="app.app_key"
        :active="selectedApp?.app_key === app.app_key"
        @click="handleSelectApp(app)"
        class="d-flex justify-content-between align-items-center"
      >
        <div class="flex-grow-1">
          <div class="fw-semibold">{{ app.name || app.app_name }}</div>
          <div class="small text-muted text-truncate" style="max-width: 200px;">{{ app.app_key }}</div>
        </div>
        <CBadge :color="app.app_type === 1 ? 'info' : 'success'" class="ms-2">
          {{ app.app_type === 1 ? '私有云' : '公有云' }}
        </CBadge>
      </CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownHeader,
  CDropdownDivider,
  CBadge,
  CButton,
  CSpinner,
} from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { useAdminStore } from '@/stores/adminStore'
import { getApplications, type Application } from '@/services/applicationService'
import apiClient from '@/utils/axios'

const router = useRouter()
const adminStore = useAdminStore()

const apps = ref<Application[]>([])
const isLoading = ref(false)

const isAdmin = computed(() => adminStore.roleType === 1)
const isCommercial = computed(() => adminStore.isCommercial)

const selectedApp = computed(() => {
  if (!adminStore.appKey) return null
  return apps.value.find(app => app.app_key === adminStore.appKey) || null
})

// 加载应用列表
const loadApps = async () => {
  // 检查是否已登录
  if (!adminStore.isLoggedIn) {
    console.warn('用户未登录，无法加载应用列表')
    apps.value = []
    return
  }
  
  isLoading.value = true
  try {
    console.log('开始加载应用列表...')
    const response = await getApplications({ count: 100 })
    console.log('应用列表响应:', response)
    apps.value = response.items || []
    
    // 如果代理接口返回空列表，尝试使用备用接口
    if (apps.value.length === 0) {
      console.log('代理接口返回空列表，尝试备用接口...')
      try {
        const backupResponse = await apiClient.get('/apps/applications/list', {
          params: { count: 100 }
        })
        console.log('备用接口响应:', backupResponse)
        if (backupResponse && (backupResponse as any).items) {
          apps.value = (backupResponse as any).items.map((app: any) => ({
            app_key: app.app_key || app.appKey,
            app_name: app.app_name || app.appName,
            name: app.app_name || app.appName,
            app_type: app.app_type || app.appType || 0,
            created_time: app.created_time || app.createdTime || '',
            ended_time: app.ended_time || app.endedTime || '',
            cur_user_count: app.cur_user_count || app.curUserCount || '0',
            max_user_count: app.max_user_count || app.maxUserCount || '0',
            kind: app.kind || ''
          }))
          console.log('从备用接口加载到', apps.value.length, '个应用')
        }
      } catch (backupError: any) {
        console.error('备用接口也失败:', backupError)
        console.error('错误详情:', backupError.response?.data || backupError.message)
      }
    } else {
      console.log('从代理接口加载到', apps.value.length, '个应用')
    }
    
    // 如果当前没有选中的应用，自动选择第一个
    if (!adminStore.appKey && apps.value.length > 0) {
      console.log('自动选择第一个应用:', apps.value[0].app_key)
      adminStore.setAppKey(apps.value[0].app_key)
    }
  } catch (error: any) {
    console.error('加载应用列表失败:', error)
    console.error('错误详情:', error.response?.data || error.message)
    
    // 检测认证失败错误（code 1001）
    const errorData = error.response?.data || {}
    if (errorData.code === 1001 || error.message?.includes('登录已过期')) {
      console.warn('登录已过期，应用选择器无法加载应用列表')
      apps.value = []
      // 不在这里跳转，让 axios 拦截器统一处理
      return
    }
    
    // 显示错误提示
    if (error.message && (error.message.includes('网络') || error.message.includes('服务'))) {
      console.error('后端服务可能未启动，请检查服务状态')
    }
    apps.value = []
  } finally {
    isLoading.value = false
  }
}

// 选择应用
const handleSelectApp = (app: Application) => {
  adminStore.setAppKey(app.app_key)
  
  // 触发全局事件，通知其他组件应用已切换
  window.dispatchEvent(new CustomEvent('app-key-changed', { detail: { appKey: app.app_key } }))
  
  // 如果当前在应用详情页，刷新页面
  const currentRoute = router.currentRoute.value
  if (currentRoute.path.includes('/admin/applications/') && currentRoute.params.appKey) {
    router.push(`/admin/applications/${app.app_key}/basic`)
  }
}

// 创建应用
const handleCreateApp = () => {
  router.push('/admin/applications/create')
}

// 监听 appKey 变化，自动加载应用列表
watch(() => adminStore.appKey, () => {
  if (adminStore.appKey && apps.value.length === 0 && adminStore.isLoggedIn) {
    loadApps()
  }
})

// 监听登录状态变化
watch(() => adminStore.isLoggedIn, (isLoggedIn) => {
  if (isLoggedIn && apps.value.length === 0) {
    console.log('用户已登录，开始加载应用列表')
    loadApps()
  }
})

onMounted(() => {
  // 等待一下确保store已初始化
  setTimeout(() => {
    // 检查是否已登录
    if (adminStore.isLoggedIn) {
      console.log('页面加载时用户已登录，开始加载应用列表')
      loadApps()
    } else {
      console.warn('页面加载时用户未登录，等待登录后再加载应用列表')
    }
  }, 100)
})
</script>

<style scoped>
:deep(.dropdown) {
  position: relative;
}

:deep(.dropdown-menu) {
  z-index: 1050 !important;
  position: absolute !important;
}

.app-selector-menu {
  min-width: 300px;
  max-width: 400px;
  max-height: 500px;
  overflow-y: auto;
  z-index: 1050 !important;
}
</style>

<style>
/* 全局样式，确保下拉菜单不被遮挡 */
.header {
  z-index: 1030;
  position: relative;
}

.dropdown-menu {
  z-index: 1050 !important;
}

.app-selector-menu {
  z-index: 1050 !important;
}
</style>
