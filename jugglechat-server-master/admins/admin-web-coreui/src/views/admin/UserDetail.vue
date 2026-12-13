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

    <CAlert v-if="errorMessage" color="danger" dismissible @dismiss="errorMessage = ''" class="mb-3">
      <CIcon icon="cil-warning" class="me-2" />
      {{ errorMessage }}
    </CAlert>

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

    <CRow v-else-if="userInfo && userInfo.user_id" class="mb-4">
      <!-- 基本信息 -->
      <CCol :md="12" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-user" class="me-2 text-primary" />
              基本信息
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CRow>
              <CCol :md="3" class="text-center mb-3">
                <CAvatar
                  :src="getAvatarUrl(userInfo)"
                  size="xl"
                  :status="userInfo.status === 0 ? 'success' : 'danger'"
                />
                <div class="mt-2">
                  <CBadge :color="userInfo.status === 0 ? 'success' : 'danger'">
                    {{ userInfo.status === 0 ? '正常' : '已禁用' }}
                  </CBadge>
                </div>
              </CCol>
              <CCol :md="9">
                <CRow>
                  <CCol :md="6" class="mb-3">
                    <div class="small text-body-secondary mb-1">
                      <CIcon icon="cil-tag" size="sm" class="me-1" />
                      用户ID
                    </div>
                    <div class="fw-semibold">{{ userInfo.user_id }}</div>
                  </CCol>
                  <CCol :md="6" class="mb-3">
                    <div class="small text-body-secondary mb-1">
                      <CIcon icon="cil-user" size="sm" class="me-1" />
                      昵称
                    </div>
                    <div class="fw-semibold">{{ userInfo.nickname || '未设置' }}</div>
                  </CCol>
                  <CCol :md="6" class="mb-3">
                    <div class="small text-body-secondary mb-1">
                      <CIcon icon="cil-phone" size="sm" class="me-1" />
                      手机号
                    </div>
                    <div class="fw-semibold">{{ userInfo.phone || '未绑定' }}</div>
                  </CCol>
                  <CCol :md="6" class="mb-3">
                    <div class="small text-body-secondary mb-1">
                      <CIcon icon="cil-envelope" size="sm" class="me-1" />
                      邮箱
                    </div>
                    <div class="fw-semibold">{{ userInfo.email || '未绑定' }}</div>
                  </CCol>
                  <CCol :md="6" class="mb-3">
                    <div class="small text-body-secondary mb-1">
                      <CIcon icon="cil-account-logout" size="sm" class="me-1" />
                      账号
                    </div>
                    <div class="fw-semibold">{{ userInfo.account || '未设置' }}</div>
                  </CCol>
                  <CCol :md="6" class="mb-3">
                    <div class="small text-body-secondary mb-1">
                      <CIcon icon="cil-calendar" size="sm" class="me-1" />
                      注册时间
                    </div>
                    <div class="fw-semibold">{{ formatDate(userInfo.created_time) }}</div>
                  </CCol>
                  <CCol :md="6" class="mb-3">
                    <div class="small text-body-secondary mb-1">
                      <CIcon icon="cil-clock" size="sm" class="me-1" />
                      最后登录时间
                    </div>
                    <div class="fw-semibold">{{ formatDate(userInfo.last_active_time) }}</div>
                  </CCol>
                  <CCol :md="6" class="mb-3">
                    <div class="small text-body-secondary mb-1">
                      <CIcon icon="cil-info" size="sm" class="me-1" />
                      用户类型
                    </div>
                    <div class="fw-semibold">{{ getUserTypeText(userInfo.user_type) }}</div>
                  </CCol>
                </CRow>
              </CCol>
            </CRow>
          </CCardBody>
        </CCard>
      </CCol>

      <!-- 钱包信息 -->
      <CCol :md="4" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-wallet" class="me-2 text-success" />
              钱包信息
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <div class="mb-3">
              <div class="small text-body-secondary mb-1">补贴钱包</div>
              <div class="fs-4 fw-bold text-success">
                ¥{{ formatAmount(walletInfo.subsidy_balance || 0) }}
              </div>
            </div>
            <div class="mb-3">
              <div class="small text-body-secondary mb-1">薪资钱包</div>
              <div class="fs-4 fw-bold text-primary">
                ¥{{ formatAmount(walletInfo.salary_balance || 0) }}
              </div>
            </div>
            <div class="mb-3">
              <div class="small text-body-secondary mb-1">金豆钱包</div>
              <div class="fs-4 fw-bold text-warning">
                {{ formatAmount(walletInfo.bean_balance || 0) }} 金豆
              </div>
            </div>
            <CButton color="primary" class="w-100" @click="handleViewWallets">
              <CIcon icon="cil-wallet" class="me-2" />
              钱包管理
            </CButton>
          </CCardBody>
        </CCard>
      </CCol>

      <!-- 认证信息 -->
      <CCol :md="4" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-shield-alt" class="me-2 text-info" />
              认证信息
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <div class="mb-3">
              <div class="small text-body-secondary mb-1">实名认证状态</div>
              <div>
                <CBadge :color="getKycBadgeColor(userInfo.kyc_status)">
                  {{ getKycStatusText(userInfo.kyc_status) }}
                </CBadge>
              </div>
            </div>
            <div v-if="userInfo.kyc_status === 'verified'" class="mb-3">
              <div class="small text-body-secondary mb-1">真实姓名</div>
              <div class="fw-semibold">{{ userInfo.real_name || '-' }}</div>
            </div>
            <div v-if="userInfo.kyc_status === 'verified'" class="mb-3">
              <div class="small text-body-secondary mb-1">身份证号</div>
              <div class="fw-semibold">{{ maskIdCard(userInfo.id_card) }}</div>
            </div>
            <div v-if="userInfo.kyc_status === 'pending'">
              <CButton color="info" variant="outline" class="w-100" @click="handleReviewKyc">
                <CIcon icon="cil-check-circle" class="me-2" />
                去审核
              </CButton>
            </div>
          </CCardBody>
        </CCard>
      </CCol>

      <!-- 团队信息 -->
      <CCol :md="4" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-people" class="me-2 text-warning" />
              团队信息
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <div class="mb-3">
              <div class="small text-body-secondary mb-1">上级推荐人</div>
              <div class="fw-semibold">{{ teamInfo.inviter_id || '无' }}</div>
            </div>
            <div class="mb-3">
              <div class="small text-body-secondary mb-1">1级团队</div>
              <div class="fs-5 fw-bold text-primary">{{ teamInfo.level1_count || 0 }} 人</div>
            </div>
            <div class="mb-3">
              <div class="small text-body-secondary mb-1">2级团队</div>
              <div class="fs-5 fw-bold text-info">{{ teamInfo.level2_count || 0 }} 人</div>
            </div>
            <div class="mb-3">
              <div class="small text-body-secondary mb-1">3级团队</div>
              <div class="fs-5 fw-bold text-success">{{ teamInfo.level3_count || 0 }} 人</div>
            </div>
            <CButton color="warning" variant="outline" class="w-100" @click="handleViewTeam">
              <CIcon icon="cil-people" class="me-2" />
              查看团队详情
            </CButton>
          </CCardBody>
        </CCard>
      </CCol>

      <!-- 操作记录 -->
      <CCol :md="12" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-list" class="me-2 text-secondary" />
              最近操作记录
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CTable align="middle" hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>操作时间</CTableHeaderCell>
                  <CTableHeaderCell>操作类型</CTableHeaderCell>
                  <CTableHeaderCell>操作内容</CTableHeaderCell>
                  <CTableHeaderCell>操作人</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                <CTableRow v-for="log in recentLogs" :key="log.id">
                  <CTableDataCell>{{ log.time }}</CTableDataCell>
                  <CTableDataCell>
                    <CBadge :color="log.color">{{ log.type }}</CBadge>
                  </CTableDataCell>
                  <CTableDataCell>{{ log.content }}</CTableDataCell>
                  <CTableDataCell>{{ log.admin }}</CTableDataCell>
                </CTableRow>
                <CTableRow v-if="recentLogs.length === 0">
                  <CTableDataCell colspan="4" class="text-center text-body-secondary">
                    暂无操作记录
                  </CTableDataCell>
                </CTableRow>
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
      </CCol>

      <!-- 最近交易记录 -->
      <CCol :md="12" class="mb-4">
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white">
            <CCardTitle class="mb-0 fw-semibold">
              <CIcon icon="cil-dollar" class="me-2 text-success" />
              最近交易记录
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CTable align="middle" hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>交易时间</CTableHeaderCell>
                  <CTableHeaderCell>交易类型</CTableHeaderCell>
                  <CTableHeaderCell>金额</CTableHeaderCell>
                  <CTableHeaderCell>钱包类型</CTableHeaderCell>
                  <CTableHeaderCell>描述</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                <CTableRow v-for="transaction in recentTransactions" :key="transaction.id">
                  <CTableDataCell>{{ transaction.time }}</CTableDataCell>
                  <CTableDataCell>
                    <CBadge :color="transaction.type === 'income' ? 'success' : 'danger'">
                      {{ transaction.type === 'income' ? '收入' : '支出' }}
                    </CBadge>
                  </CTableDataCell>
                  <CTableDataCell :class="transaction.type === 'income' ? 'text-success' : 'text-danger'">
                    {{ transaction.type === 'income' ? '+' : '-' }}{{ formatAmount(transaction.amount) }}
                  </CTableDataCell>
                  <CTableDataCell>{{ getWalletTypeText(transaction.wallet_type) }}</CTableDataCell>
                  <CTableDataCell>{{ transaction.description }}</CTableDataCell>
                </CTableRow>
                <CTableRow v-if="recentTransactions.length === 0">
                  <CTableDataCell colspan="5" class="text-center text-body-secondary">
                    暂无交易记录
                  </CTableDataCell>
                </CTableRow>
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </CContainer>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardHeader,
  CCardBody,
  CCardTitle,
  CButton,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CBadge,
  CAvatar,
  CSpinner,
  CAlert,
} from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { getUsers } from '@/services/userService'
import type { User } from '@/services/userService'

const route = useRoute()
const router = useRouter()

const userId = route.params.id as string
const loading = ref(false)
const errorMessage = ref('')
const userInfo = ref<any>(null)
const walletInfo = ref<any>({})
const teamInfo = ref<any>({})
const recentLogs = ref<any[]>([])
const recentTransactions = ref<any[]>([])

// 格式化金额
const formatAmount = (amount: number) => {
  return new Intl.NumberFormat('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

// 格式化日期
const formatDate = (timestamp?: number) => {
  if (!timestamp) return '-'
  // 后端返回的是 UnixMilli，直接使用
  const date = new Date(timestamp)
  return date.toLocaleString('zh-CN')
}

// 获取用户类型文本
const getUserTypeText = (type?: number) => {
  const map: Record<number, string> = {
    0: '普通用户',
    1: '管理员',
    2: '机器人',
  }
  return map[type || 0] || '普通用户'
}

// 获取实名认证状态文本
const getKycStatusText = (status?: string) => {
  const map: Record<string, string> = {
    verified: '已认证',
    pending: '待认证',
    unverified: '未认证',
  }
  return map[status || 'unverified'] || '未认证'
}

// 获取实名认证状态颜色
const getKycBadgeColor = (status?: string) => {
  const map: Record<string, string> = {
    verified: 'success',
    pending: 'warning',
    unverified: 'secondary',
  }
  return map[status || 'unverified'] || 'secondary'
}

// 脱敏身份证号
const maskIdCard = (idCard?: string) => {
  if (!idCard) return '-'
  if (idCard.length <= 8) return idCard
  return idCard.substring(0, 4) + '****' + idCard.substring(idCard.length - 4)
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

// 获取头像URL
const getAvatarUrl = (user: any) => {
  return user?.avatar || user?.user_portrait || '/default-avatar.png'
}

// 获取用户类型文本
const getUserTypeText = (type?: number) => {
  const map: Record<number, string> = {
    0: '普通用户',
    1: '管理员',
    2: '机器人',
  }
  return map[type || 0] || '普通用户'
}

// 加载用户详情
const loadUserDetail = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const response = await getUsers({ user_id: userId })
    if (response.items && response.items.length > 0) {
      userInfo.value = response.items[0]
      
      // TODO: 调用获取钱包信息API
      walletInfo.value = {
        subsidy_balance: 1250.50,
        salary_balance: 3200.00,
        bean_balance: 560,
      }
      
      // TODO: 调用获取团队信息API
      teamInfo.value = {
        inviter_id: 'user_12345',
        level1_count: 25,
        level2_count: 120,
        level3_count: 350,
      }
      
      // TODO: 调用获取操作记录API
      recentLogs.value = [
        { id: 1, time: '2024-01-15 10:30:00', type: '钱包调整', content: '增加补贴钱包余额 100元', admin: '管理员A', color: 'info' },
        { id: 2, time: '2024-01-14 15:20:00', type: '账户操作', content: '启用账户', admin: '管理员B', color: 'success' },
      ]
      
      // TODO: 调用获取交易记录API
      recentTransactions.value = [
        { id: 1, time: '2024-01-15 10:30:00', type: 'income', amount: 100, wallet_type: 'subsidy', description: '管理员调整' },
        { id: 2, time: '2024-01-14 09:15:00', type: 'expense', amount: 50, wallet_type: 'bean', description: '金豆兑换' },
      ]
    } else {
      errorMessage.value = '用户不存在'
    }
  } catch (error: any) {
    console.error('加载用户详情失败:', error)
    errorMessage.value = error.message || '加载用户详情失败，请稍后重试'
  } finally {
    loading.value = false
  }
}

// 查看钱包
const handleViewWallets = () => {
  router.push(`/admin/users/${userId}/wallets`)
}

// 查看团队
const handleViewTeam = () => {
  router.push(`/admin/team?user_id=${userId}`)
}

// 审核实名认证
const handleReviewKyc = () => {
  router.push(`/admin/kyc-review?user_id=${userId}`)
}

onMounted(() => {
  loadUserDetail()
})
</script>

