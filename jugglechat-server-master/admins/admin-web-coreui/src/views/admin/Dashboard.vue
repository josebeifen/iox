<template>
  <div>
    <!-- 页面标题 -->
    <div class="db-header nav-underline-border mb-4">
      <strong class="db-header-title">我的应用</strong>
    </div>
    
    <!-- 应用列表容器 -->
    <div class="db-apps" ref="appsContainer" style="max-height: 600px; overflow-y: auto;">
      <!-- 创建应用卡片（管理员） -->
      <div v-if="isAdmin" class="db-app">
        <div class="db-app-header bd-bottom">
          <div class="db-app-name">{{ isCommercial ? '导入应用' : '创建应用' }}</div>
        </div>
        <div class="db-app-body db-create-body">
          <div class="db-app-create cicon cicon-add" @click="handleCreateApp"></div>
        </div>
      </div>

      <!-- 应用列表 -->
      <div v-for="app in apps" :key="app.app_key" class="db-app">
        <div class="db-app-header bd-bottom">
          <div class="db-app-name">{{ app.name || app.app_name }}</div>
        </div>
        <div class="db-app-body">
          <div class="row db-row">
            <div class="col-md-6 db-left">应用名称</div>
            <div class="col-md-6 db-right">{{ app.app_name }}</div>
          </div>
          <div class="row db-row">
            <div class="col-md-6 db-left">App-Key</div>
            <div class="col-md-6 db-right cicon cicon-copy" @click="copyAppKey(app.app_key)">
              {{ app.app_key }}
            </div>
          </div>
          <div class="row db-row">
            <div class="col-md-6 db-left">创建时间</div>
            <div class="col-md-6 db-right">{{ app.created_time }}</div>
          </div>
          <div class="row db-row">
            <div class="col-md-6 db-left">已注册用户</div>
            <div class="col-md-6 db-right">{{ app.cur_user_count }}</div>
          </div>
          <div class="row db-row">
            <div class="col-md-6 db-left">授权用户总数</div>
            <div class="col-md-6 db-right">{{ app.max_user_count === -1 ? '无限制' : app.max_user_count }}</div>
          </div>
          <div class="row db-row">
            <div class="col-md-6 db-left">部署方式</div>
            <div class="col-md-6 db-right">{{ app.kind }}</div>
          </div>
          <div class="row db-row">
            <div class="col-md-6 db-left">到期时间</div>
            <div class="col-md-6 db-right">{{ app.ended_time }}</div>
          </div>
        </div>
        <div class="db-app-footer bd-top">
          <CButton color="primary" variant="outline" @click="handleViewDetail(app)">查看明细</CButton>
        </div>
      </div>

      <!-- 加载状态 -->
      <div v-if="isLoading" class="text-center py-5">
        <CSpinner />
        <p class="text-muted mt-3 mb-0">加载中...</p>
      </div>

      <!-- 空状态 -->
      <div v-if="!isLoading && apps.length === 0 && !isAdmin" class="text-center py-5">
        <CIcon icon="cil-apps" size="3xl" class="text-muted mb-3" />
        <h5 class="text-muted">暂无应用</h5>
        <p class="text-muted mb-0">您还没有创建任何应用</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  CButton,
  CSpinner,
} from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { useAdminStore } from '@/stores/adminStore'
import { getApplications, type Application } from '@/services/applicationService'

const router = useRouter()
const adminStore = useAdminStore()

const apps = ref<Application[]>([])
const offset = ref('')
const hasMore = ref(true)
const isLoading = ref(false)
const appsContainer = ref<HTMLElement | null>(null)

const isAdmin = computed(() => adminStore.roleType === 1)
const isCommercial = computed(() => adminStore.isCommercial)

// 加载应用列表
const loadApps = async (reset = false) => {
  if (isLoading.value || (!hasMore.value && !reset)) return
  
  isLoading.value = true
  try {
    const params: any = { count: 20 }
    if (!reset && offset.value) {
      params.offset = offset.value
    }
    const response = await getApplications(params)
    
    const newApps = (response.items || []).map(app => ({
      ...app,
      created_time: formatTime(app.created_time),
      ended_time: app.ended_time === -1 ? '永久有效' : formatTime(String(app.ended_time)),
      cur_user_count: numberWithCommas(app.cur_user_count),
      max_user_count: app.max_user_count === -1 ? -1 : numberWithCommas(String(app.max_user_count)),
      kind: app.app_type === 1 ? '私有云' : '公有云'
    }))
    
    if (reset) {
      apps.value = newApps
    } else {
      apps.value.push(...newApps)
    }
    
    // 处理分页信息
    if (response.offset) {
      offset.value = response.offset
      hasMore.value = true
    } else {
      offset.value = ''
      hasMore.value = false
    }
    
    // 如果没有更多数据，标记为没有更多
    if (newApps.length < 20) {
      hasMore.value = false
    }
  } catch (error: any) {
    console.error('加载应用列表失败:', error)
    offset.value = ''
    hasMore.value = false
  } finally {
    isLoading.value = false
  }
}

// 格式化时间
const formatTime = (time: string | number): string => {
  if (!time) return ''
  const date = new Date(Number(time) * 1000)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

// 数字格式化（添加千分位）
const numberWithCommas = (num: string | number): string => {
  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

// 复制 App Key
const copyAppKey = (appKey: string) => {
  navigator.clipboard.writeText(appKey).then(() => {
    alert('已复制到剪贴板')
  }).catch(() => {
    alert('复制失败')
  })
}

// 创建应用
const handleCreateApp = () => {
  router.push('/admin/applications/create')
}

// 查看明细
const handleViewDetail = (app: Application) => {
  adminStore.setAppKey(app.app_key)
  router.push(`/admin/applications/${app.app_key}/basic`)
}

// 监听 appKey 变化，重新加载
watch(() => adminStore.appKey, () => {
  if (adminStore.appKey) {
    loadApps(true)
  }
})

// 滚动加载
onMounted(() => {
  loadApps(true)
  
  if (appsContainer.value) {
    appsContainer.value.addEventListener('scroll', () => {
      const container = appsContainer.value
      if (!container) return
      
      const scrollTop = container.scrollTop
      const scrollHeight = container.scrollHeight
      const clientHeight = container.clientHeight
      
      if (scrollHeight - scrollTop - clientHeight < 50) {
        loadApps(false)
      }
    })
  }
})
</script>

<style scoped>
.db-header {
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid var(--cui-primary);
}

.db-header-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--cui-primary);
}

.db-app {
  background: var(--cui-body-bg);
  border: 1px solid var(--cui-border-color);
  border-radius: 0.375rem;
  margin-bottom: 1rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}

.db-app-header {
  padding: 1rem;
  border-bottom: 1px solid var(--cui-border-color);
}

.db-app-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--cui-body-color);
}

.db-app-body {
  padding: 1rem;
}

.db-row {
  margin-bottom: 0.75rem;
}

.db-left {
  color: var(--cui-text-muted);
  font-weight: 500;
}

.db-right {
  color: var(--cui-body-color);
}

.db-app-footer {
  padding: 0.75rem 1rem;
  border-top: 1px solid var(--cui-border-color);
  text-align: right;
}

.db-create-body {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}

.db-app-create {
  width: 80px;
  height: 80px;
  border: 2px dashed var(--cui-border-color);
  border-radius: 0.375rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 2rem;
  color: var(--cui-text-muted);
  transition: all 0.3s;
}

.db-app-create:hover {
  border-color: var(--cui-primary);
  color: var(--cui-primary);
}

.cicon-copy {
  cursor: pointer;
}

.cicon-copy:hover {
  color: var(--cui-primary);
}

.cicon-add:before {
  content: '+';
}

.nav-underline-border {
  border-bottom: 2px solid var(--cui-primary);
}
</style>
