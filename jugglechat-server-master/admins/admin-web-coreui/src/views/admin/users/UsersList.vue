<template>
  <div>
    <!-- 页面标题和操作栏 -->
    <div class="mb-4">
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <h4 class="mb-1 fw-bold">用户管理</h4>
          <p class="text-muted mb-0">管理和查看用户列表</p>
        </div>
        <CButton color="primary" @click="handleAddUser">
          <CIcon icon="cil-plus" class="me-2" />
          添加用户
        </CButton>
      </div>
    </div>

    <!-- 搜索栏 -->
    <CCard class="mb-4">
      <CCardBody>
        <CRow class="g-3">
          <CCol :md="4">
            <CFormLabel>用户名称</CFormLabel>
            <CFormInput
              v-model="searchKeyword"
              placeholder="请输入用户名称或用户ID"
              @keyup.enter="handleSearch"
            />
          </CCol>
          <CCol :md="4" class="d-flex align-items-end">
            <CButton color="primary" @click="handleSearch">
              <CIcon icon="cil-magnifying-glass" class="me-2" />
              查询
            </CButton>
            <CButton color="secondary" variant="outline" class="ms-2" @click="handleReset">
              重置
            </CButton>
          </CCol>
        </CRow>
      </CCardBody>
    </CCard>

    <!-- 用户列表表格 -->
    <CCard>
      <CCardBody>
        <CTable hover responsive>
          <thead>
            <tr>
              <th>用户ID</th>
              <th>注册时间</th>
              <th>用户账号</th>
              <th>手机号</th>
              <th>邮箱</th>
              <th>用户状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="isLoading">
              <td :colspan="7" class="text-center py-5">
                <CSpinner />
                <p class="text-muted mt-2 mb-0">加载中...</p>
              </td>
            </tr>
            <tr v-else-if="users.length === 0">
              <td :colspan="7" class="text-center py-5">
                <CIcon icon="cil-user" size="3xl" class="text-muted mb-3" />
                <p class="text-muted mb-0">暂无用户数据</p>
              </td>
            </tr>
            <tr v-else v-for="user in users" :key="user.user_id">
              <td>
                <div class="d-flex align-items-center">
                  <CAvatar
                    :src="user.user_portrait || getDefaultAvatar(user.user_id)"
                    :text="getAvatarText(user.user_id)"
                    size="sm"
                    class="me-2"
                  />
                  <span class="text-truncate" style="max-width: 150px;">{{ user.user_id }}</span>
                </div>
              </td>
              <td>{{ formatTime(user.created_time) }}</td>
              <td>{{ user.nickname || '-' }}</td>
              <td>{{ user.phone || '-' }}</td>
              <td>{{ user.email || '-' }}</td>
              <td>
                <CBadge :color="user.state === 0 ? 'success' : 'danger'">
                  <CIcon :icon="user.state === 0 ? 'cil-check-circle' : 'cil-ban'" class="me-1" />
                  {{ user.state === 0 ? '正常' : '封禁' }}
                </CBadge>
              </td>
              <td>
                <CButton
                  v-if="user.state === 0"
                  color="danger"
                  size="sm"
                  variant="outline"
                  @click="handleBanUser(user)"
                >
                  封禁
                </CButton>
                <CButton
                  v-else
                  color="success"
                  size="sm"
                  variant="outline"
                  @click="handleUnbanUser(user)"
                >
                  解禁
                </CButton>
              </td>
            </tr>
          </tbody>
        </CTable>

        <!-- 分页 -->
        <div v-if="!isLoading && users.length > 0" class="d-flex justify-content-between align-items-center mt-3">
          <div class="text-muted small">
            共 {{ totalCount }} 条记录
          </div>
          <CPagination v-model="currentPage" :pages="totalPages" @update:model-value="handlePageChange" />
        </div>
      </CCardBody>
    </CCard>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import {
  CCard,
  CCardBody,
  CButton,
  CTable,
  CFormLabel,
  CFormInput,
  CRow,
  CCol,
  CSpinner,
  CBadge,
  CAvatar,
  CPagination,
} from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { useAdminStore } from '@/stores/adminStore'
import { getUsers, banUsers, unbanUsers } from '@/services/userService'

const adminStore = useAdminStore()

const users = ref<any[]>([])
const isLoading = ref(false)
const searchKeyword = ref('')
const currentPage = ref(1)
const pageSize = ref(20)
const totalCount = ref(0)
const offset = ref('')

const totalPages = computed(() => Math.ceil(totalCount.value / pageSize.value))

// 加载用户列表
const loadUsers = async (reset = false) => {
  if (isLoading.value) return
  
  if (!adminStore.appKey) {
    console.warn('未选择应用，无法加载用户列表')
    return
  }

  isLoading.value = true
  try {
    const params: any = {
      app_key: adminStore.appKey,
      count: pageSize.value,
    }
    
    if (!reset && offset.value) {
      params.offset = offset.value
    }
    
    if (searchKeyword.value) {
      params.keywords = searchKeyword.value
    }

    const response = await getUsers(params)
    
    const userList = response.items || []
    
    if (reset) {
      users.value = userList
    } else {
      users.value.push(...userList)
    }
    
    if (response.offset) {
      offset.value = response.offset
    } else {
      offset.value = ''
    }
    
    totalCount.value = response.total_count || userList.length
  } catch (error: any) {
    console.error('加载用户列表失败:', error)
    alert(error.message || '加载用户列表失败')
  } finally {
    isLoading.value = false
  }
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  offset.value = ''
  loadUsers(true)
}

// 重置
const handleReset = () => {
  searchKeyword.value = ''
  currentPage.value = 1
  offset.value = ''
  loadUsers(true)
}

// 分页
const handlePageChange = (page: number) => {
  currentPage.value = page
  // TODO: 实现分页逻辑
  loadUsers(true)
}

// 封禁用户
const handleBanUser = async (user: any) => {
  if (!confirm(`确定要封禁用户 ${user.user_id} 吗？`)) return
  
  try {
    await banUsers({
      app_key: adminStore.appKey!,
      items: [{
        user_id: user.user_id,
        ban_type: 1, // 1: 永久封禁
        end_time_offset: 0,
      }]
    })
    alert('封禁成功')
    loadUsers(true)
  } catch (error: any) {
    alert(error.message || '封禁失败')
  }
}

// 解禁用户
const handleUnbanUser = async (user: any) => {
  if (!confirm(`确定要解禁用户 ${user.user_id} 吗？`)) return
  
  try {
    await unbanUsers({
      app_key: adminStore.appKey!,
      items: [{
        user_id: user.user_id,
      }]
    })
    alert('解禁成功')
    loadUsers(true)
  } catch (error: any) {
    alert(error.message || '解禁失败')
  }
}

// 添加用户
const handleAddUser = () => {
  // TODO: 实现添加用户功能
  alert('添加用户功能开发中...')
}

// 格式化时间
const formatTime = (time: string | number): string => {
  if (!time) return '-'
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

// 获取默认头像
const getDefaultAvatar = (userId: string): string => {
  // 根据用户ID生成默认头像
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE']
  const index = userId.charCodeAt(0) % colors.length
  return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="${colors[index]}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="16" font-weight="bold">${getAvatarText(userId)}</text></svg>`
}

// 获取头像文字
const getAvatarText = (userId: string): string => {
  if (userId.startsWith('user')) {
    return userId.substring(4, 5).toUpperCase() || 'U'
  }
  return userId.substring(0, 1).toUpperCase() || 'U'
}

// 监听 appKey 变化
watch(() => adminStore.appKey, () => {
  if (adminStore.appKey) {
    loadUsers(true)
  } else {
    users.value = []
  }
})

onMounted(() => {
  if (adminStore.appKey) {
    loadUsers(true)
  }
})
</script>

<style scoped>
.text-truncate {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
