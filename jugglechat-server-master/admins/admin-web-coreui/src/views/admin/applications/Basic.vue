<template>
  <div>
    <!-- Tab 导航 -->
    <ul class="nav nav-underline-border ab-underline-border mb-4">
      <li class="nav-item">
        <a class="nav-link active cicon cicon-product">
          <CIcon icon="cil-apps" class="me-1" />
          基本信息
        </a>
      </li>
    </ul>

    <!-- 基本信息表单 -->
    <div class="app-base-info">
      <CRow class="cim-ab-row mb-3">
        <CCol :sm="1">
          <CFormLabel class="col-form-label">App 名称</CFormLabel>
        </CCol>
        <CCol :sm="4">
          <div class="form-control-plaintext">{{ appInfo.app_name || '-' }}</div>
        </CCol>
        <CCol :sm="4"></CCol>
      </CRow>

      <CRow class="cim-ab-row mb-3">
        <CCol :sm="1">
          <CFormLabel class="col-form-label">App Key</CFormLabel>
        </CCol>
        <CCol :sm="4">
          <div class="form-control-plaintext">{{ appInfo.app_key || '-' }}</div>
        </CCol>
        <CCol :sm="4"></CCol>
      </CRow>

      <CRow class="cim-ab-row mb-3">
        <CCol :sm="1">
          <CFormLabel class="col-form-label">App Secret</CFormLabel>
        </CCol>
        <CCol :sm="4">
          <div class="form-control-plaintext cim-app-secret d-flex align-items-center">
            <span class="cim-secret-text me-2">{{ showSecret ? (appInfo.app_secret || '-') : '******************' }}</span>
            <CButton
              color="ghost"
              size="sm"
              variant="ghost"
              class="cim-secret-btn p-0"
              @click="showSecret = !showSecret"
            >
              <CIcon :icon="showSecret ? 'cil-eye-slash' : 'cil-eye'" class="text-primary" />
            </CButton>
          </div>
        </CCol>
        <CCol :sm="4"></CCol>
      </CRow>

      <CRow class="cim-ab-row mb-3">
        <CCol :sm="1">
          <CFormLabel class="col-form-label">App 到期时间</CFormLabel>
        </CCol>
        <CCol :sm="4">
          <div class="form-control-plaintext">{{ formatTime(appInfo.ended_time) }}</div>
        </CCol>
        <CCol :sm="4"></CCol>
      </CRow>

      <CRow class="cim-ab-row mb-3">
        <CCol :sm="1">
          <CFormLabel class="col-form-label">授权数量</CFormLabel>
        </CCol>
        <CCol :sm="2">
          <div class="form-control-plaintext">{{ appInfo.max_user_count === -1 ? '无限制' : appInfo.max_user_count }}</div>
        </CCol>
        <CCol :sm="4"></CCol>
      </CRow>

      <CRow class="cim-ab-row mb-3">
        <CCol :sm="1">
          <CFormLabel class="col-form-label">App 状态</CFormLabel>
        </CCol>
        <CCol :sm="4">
          <div class="form-control-plaintext">{{ appInfo.state === 1 ? '已上线' : '未上线' }}</div>
        </CCol>
        <CCol :sm="4"></CCol>
      </CRow>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  CRow,
  CCol,
  CFormLabel,
  CButton,
} from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { useAdminStore } from '@/stores/adminStore'
import apiClient from '@/utils/axios'

const route = useRoute()
const adminStore = useAdminStore()

const appInfo = ref<any>({})
const showSecret = ref(false)
const isLoading = ref(false)

// 加载应用基本信息
const loadAppInfo = async () => {
  const appKey = route.params.appKey as string || adminStore.appKey
  if (!appKey) {
    console.warn('未选择应用')
    return
  }

  isLoading.value = true
  try {
    // TODO: 调用实际 API 获取应用详情
    // const response = await apiClient.get(`/apps/applications/${appKey}`)
    // appInfo.value = response.data
    
    // 临时使用 mock 数据
    appInfo.value = {
      app_key: appKey,
      app_name: '测试应用',
      app_secret: 'test_secret_key_123456',
      ended_time: 0, // 1970-01-01 08:00:00
      max_user_count: 100,
      state: 1, // 1: 已上线
    }
  } catch (error: any) {
    console.error('加载应用信息失败:', error)
    alert(error.message || '加载应用信息失败')
  } finally {
    isLoading.value = false
  }
}

// 格式化时间
const formatTime = (time: string | number): string => {
  if (!time || time === -1 || time === '1970-01-01 08:00:00') {
    return '1970-01-01 08:00:00'
  }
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

onMounted(() => {
  loadAppInfo()
})
</script>

<style scoped>
.app-base-info {
  padding: 1rem 0;
}

.form-control-plaintext {
  padding: 0.375rem 0;
  margin-bottom: 0;
  line-height: 1.5;
  color: var(--cui-body-color);
  background-color: transparent;
  border: solid transparent;
  border-width: 1px 0;
}

.nav-underline-border {
  border-bottom: 2px solid var(--cui-primary);
}

.nav-underline-border .nav-link {
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  padding: 0.5rem 1rem;
  color: var(--cui-body-color);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}

.nav-underline-border .nav-link.active {
  border-bottom-color: var(--cui-primary);
  color: var(--cui-primary);
  font-weight: 500;
}

.cim-ab-row {
  margin-bottom: 1rem;
}

.cim-app-secret {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.cim-secret-text {
  flex: 1;
}

.cim-secret-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.cim-secret-btn:hover {
  opacity: 0.7;
}

.col-form-label {
  font-weight: 500;
  color: var(--cui-body-color);
  margin-bottom: 0;
  padding-top: 0.375rem;
  padding-bottom: 0.375rem;
}
</style>
