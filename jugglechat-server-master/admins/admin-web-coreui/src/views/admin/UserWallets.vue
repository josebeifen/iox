<template>
  <CContainer fluid>
    <CRow class="mb-3">
      <CCol>
        <CButton color="secondary" variant="outline" @click="$router.back()">
          <CIcon icon="cil-arrow-left" class="me-2" />
          返回
        </CButton>
      </CCol>
    </CRow>

    <CRow v-if="loading">
      <CCol>
        <CCard>
          <CCardBody class="text-center py-5">
            <CSpinner />
            <div class="mt-3">加载中...</div>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>

    <CRow v-else>
      <!-- 钱包余额展示 -->
      <CCol :md="12" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-wallet" class="me-2 text-primary" />
              钱包余额
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CRow>
              <CCol :md="4">
                <div class="text-center p-4 border rounded">
                  <div class="small text-body-secondary mb-2">补贴钱包</div>
                  <div class="fs-2 fw-bold text-success">
                    ¥{{ formatAmount(walletInfo.subsidy_balance || 0) }}
                  </div>
                </div>
              </CCol>
              <CCol :md="4">
                <div class="text-center p-4 border rounded">
                  <div class="small text-body-secondary mb-2">薪资钱包</div>
                  <div class="fs-2 fw-bold text-primary">
                    ¥{{ formatAmount(walletInfo.salary_balance || 0) }}
                  </div>
                </div>
              </CCol>
              <CCol :md="4">
                <div class="text-center p-4 border rounded">
                  <div class="small text-body-secondary mb-2">金豆钱包</div>
                  <div class="fs-2 fw-bold text-warning">
                    {{ formatAmount(walletInfo.bean_balance || 0) }} 金豆
                  </div>
                </div>
              </CCol>
            </CRow>
          </CCardBody>
        </CCard>
      </CCol>

      <!-- 手动调整余额 -->
      <CCol :md="12" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-dollar" class="me-2 text-success" />
              手动调整余额
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CForm @submit.prevent="handleSubmitAdjust">
              <CRow>
                <CCol :md="3">
                  <CFormLabel>钱包类型</CFormLabel>
                  <CFormSelect v-model="adjustForm.walletType" required>
                    <option value="">请选择钱包类型</option>
                    <option value="subsidy">补贴钱包</option>
                    <option value="salary">薪资钱包</option>
                    <option value="bean">金豆钱包</option>
                  </CFormSelect>
                </CCol>
                <CCol :md="3">
                  <CFormLabel>操作类型</CFormLabel>
                  <CFormSelect v-model="adjustForm.operation" required>
                    <option value="">请选择操作类型</option>
                    <option value="add">增加</option>
                    <option value="subtract">减少</option>
                  </CFormSelect>
                </CCol>
                <CCol :md="3">
                  <CFormLabel>金额</CFormLabel>
                  <CFormInput
                    v-model.number="adjustForm.amount"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="请输入金额"
                    required
                  />
                </CCol>
                <CCol :md="3">
                  <CFormLabel>&nbsp;</CFormLabel>
                  <CButton color="primary" type="submit" class="w-100" :disabled="adjustSubmitting">
                    <CSpinner v-if="adjustSubmitting" size="sm" class="me-2" />
                    确认调整
                  </CButton>
                </CCol>
              </CRow>
              <CRow class="mt-3">
                <CCol>
                  <CFormLabel>调整原因</CFormLabel>
                  <CFormTextarea
                    v-model="adjustForm.reason"
                    rows="2"
                    placeholder="请输入调整原因（必填）"
                    required
                  />
                </CCol>
              </CRow>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>

      <!-- 钱包变动历史 -->
      <CCol :md="12">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <div class="d-flex justify-content-between align-items-center">
              <CCardTitle class="mb-0 fw-semibold">
                <CIcon icon="cil-list" class="me-2 text-info" />
                钱包变动历史
              </CCardTitle>
              <div class="d-flex gap-2">
                <CFormSelect v-model="filterForm.walletType" size="sm" style="width: 150px" @change="handleFilter">
                  <option value="">全部钱包</option>
                  <option value="subsidy">补贴钱包</option>
                  <option value="salary">薪资钱包</option>
                  <option value="bean">金豆钱包</option>
                </CFormSelect>
                <CFormSelect v-model="filterForm.type" size="sm" style="width: 120px" @change="handleFilter">
                  <option value="">全部类型</option>
                  <option value="income">收入</option>
                  <option value="expense">支出</option>
                </CFormSelect>
                <CFormInput
                  v-model="filterForm.startDate"
                  type="date"
                  size="sm"
                  style="width: 150px"
                  @change="handleFilter"
                />
                <CFormInput
                  v-model="filterForm.endDate"
                  type="date"
                  size="sm"
                  style="width: 150px"
                  @change="handleFilter"
                />
              </div>
            </div>
          </CCardHeader>
          <CCardBody>
            <CTable align="middle" hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>变动时间</CTableHeaderCell>
                  <CTableHeaderCell>钱包类型</CTableHeaderCell>
                  <CTableHeaderCell>变动类型</CTableHeaderCell>
                  <CTableHeaderCell>变动金额</CTableHeaderCell>
                  <CTableHeaderCell>变动后余额</CTableHeaderCell>
                  <CTableHeaderCell>变动原因</CTableHeaderCell>
                  <CTableHeaderCell>操作人</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                <CTableRow v-for="record in walletHistory" :key="record.id">
                  <CTableDataCell>{{ record.time }}</CTableDataCell>
                  <CTableDataCell>
                    <CBadge :color="getWalletBadgeColor(record.wallet_type)">
                      {{ getWalletTypeText(record.wallet_type) }}
                    </CBadge>
                  </CTableDataCell>
                  <CTableDataCell>
                    <CBadge :color="record.type === 'income' ? 'success' : 'danger'">
                      {{ record.type === 'income' ? '收入' : '支出' }}
                    </CBadge>
                  </CTableDataCell>
                  <CTableDataCell :class="record.type === 'income' ? 'text-success' : 'text-danger'">
                    {{ record.type === 'income' ? '+' : '-' }}{{ formatAmount(record.amount) }}
                  </CTableDataCell>
                  <CTableDataCell>{{ formatAmount(record.balance_after) }}</CTableDataCell>
                  <CTableDataCell>{{ record.reason }}</CTableDataCell>
                  <CTableDataCell>{{ record.operator || '系统' }}</CTableDataCell>
                </CTableRow>
                <CTableRow v-if="walletHistory.length === 0">
                  <CTableDataCell colspan="7" class="text-center text-body-secondary">
                    暂无变动记录
                  </CTableDataCell>
                </CTableRow>
              </CTableBody>
            </CTable>

            <!-- 分页 -->
            <CRow class="mt-3">
              <CCol class="d-flex justify-content-between align-items-center">
                <div class="text-body-secondary">
                  共 {{ totalRecords }} 条记录，每页 {{ pageSize }} 条
                </div>
                <CPagination
                  v-model:active-page="currentPage"
                  :pages="totalPages"
                  @update:active-page="handlePageChange"
                />
              </CCol>
            </CRow>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </CContainer>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardHeader,
  CCardBody,
  CCardTitle,
  CButton,
  CForm,
  CFormInput,
  CFormSelect,
  CFormLabel,
  CFormTextarea,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CPagination,
  CBadge,
  CSpinner,
} from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'

const route = useRoute()
const userId = route.params.id as string

const loading = ref(false)
const walletInfo = ref<any>({})
const walletHistory = ref<any[]>([])
const adjustSubmitting = ref(false)

// 调整表单
const adjustForm = ref({
  walletType: '',
  operation: '',
  amount: 0,
  reason: '',
})

// 筛选表单
const filterForm = ref({
  walletType: '',
  type: '',
  startDate: '',
  endDate: '',
})

// 分页
const currentPage = ref(1)
const pageSize = ref(20)
const totalRecords = ref(0)

// 总页数
const totalPages = computed(() => {
  return Math.ceil(totalRecords.value / pageSize.value)
})

// 格式化金额
const formatAmount = (amount: number) => {
  return new Intl.NumberFormat('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

// 获取钱包类型文本
const getWalletTypeText = (type?: string) => {
  const map: Record<string, string> = {
    subsidy: '补贴钱包',
    salary: '薪资钱包',
    bean: '金豆钱包',
  }
  return map[type || ''] || type || '-'
}

// 获取钱包类型颜色
const getWalletBadgeColor = (type?: string) => {
  const map: Record<string, string> = {
    subsidy: 'success',
    salary: 'primary',
    bean: 'warning',
  }
  return map[type || ''] || 'secondary'
}

// 加载钱包信息
const loadWalletInfo = async () => {
  loading.value = true
  try {
    // TODO: 调用获取钱包信息API
    walletInfo.value = {
      subsidy_balance: 1250.50,
      salary_balance: 3200.00,
      bean_balance: 560,
    }
    
    await loadWalletHistory()
  } catch (error: any) {
    console.error('加载钱包信息失败:', error)
    // TODO: 显示错误提示
  } finally {
    loading.value = false
  }
}

// 加载钱包变动历史
const loadWalletHistory = async () => {
  try {
    // TODO: 调用获取钱包变动历史API
    walletHistory.value = [
      {
        id: 1,
        time: '2024-01-15 10:30:00',
        wallet_type: 'subsidy',
        type: 'income',
        amount: 100,
        balance_after: 1250.50,
        reason: '管理员手动调整',
        operator: '管理员A',
      },
      {
        id: 2,
        time: '2024-01-14 09:15:00',
        wallet_type: 'bean',
        type: 'expense',
        amount: 50,
        balance_after: 560,
        reason: '金豆兑换',
        operator: '系统',
      },
    ]
    totalRecords.value = walletHistory.value.length
  } catch (error: any) {
    console.error('加载钱包变动历史失败:', error)
  }
}

// 提交调整
const handleSubmitAdjust = async () => {
  if (!adjustForm.value.walletType || !adjustForm.value.operation || !adjustForm.value.reason) {
    // TODO: 显示错误提示
    return
  }
  
  adjustSubmitting.value = true
  try {
    // TODO: 调用调整钱包API
    await new Promise((resolve) => setTimeout(resolve, 1000)) // 模拟API调用
    
    // 重置表单
    adjustForm.value = {
      walletType: '',
      operation: '',
      amount: 0,
      reason: '',
    }
    
    // 重新加载数据
    await loadWalletInfo()
    // TODO: 显示成功提示
  } catch (error: any) {
    console.error('调整钱包失败:', error)
    // TODO: 显示错误提示
  } finally {
    adjustSubmitting.value = false
  }
}

// 筛选
const handleFilter = () => {
  currentPage.value = 1
  loadWalletHistory()
}

// 分页变化
const handlePageChange = (page: number) => {
  currentPage.value = page
  loadWalletHistory()
}

onMounted(() => {
  loadWalletInfo()
})
</script>

