<template>
  <div class="card">
    <div class="card-body">
      <h4 class="card-title mb-4">用户管理</h4>
      
      <div v-if="!adminStore.appKey" class="alert alert-warning">
        请先在首页选择应用
      </div>
      
      <div v-else>
        <!-- 搜索栏 -->
        <div class="row mb-3">
          <div class="col-md-4">
            <input
              v-model="searchUserId"
              type="text"
              class="form-control"
              placeholder="用户ID"
            />
          </div>
          <div class="col-md-4">
            <input
              v-model="searchNickname"
              type="text"
              class="form-control"
              placeholder="昵称"
            />
          </div>
          <div class="col-md-4">
            <button class="btn btn-primary" @click="loadUsers(true)">搜索</button>
            <button class="btn btn-secondary ms-2" @click="resetSearch">重置</button>
          </div>
        </div>

        <!-- 用户列表 -->
        <div class="table-responsive">
          <table class="table table-hover">
            <thead>
              <tr>
                <th>用户ID</th>
                <th>昵称</th>
                <th>头像</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in users" :key="user.user_id">
                <td>{{ user.user_id }}</td>
                <td>{{ user.nickname }}</td>
                <td>
                  <img
                    v-if="user.user_portrait"
                    :src="user.user_portrait"
                    alt="头像"
                    style="width: 40px; height: 40px; border-radius: 50%;"
                  />
                  <span v-else class="text-muted">无</span>
                </td>
                <td>
                  <button class="btn btn-sm btn-primary" @click="viewUser(user)">查看</button>
                  <button class="btn btn-sm btn-danger ms-1" @click="banUser(user)">封禁</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 加载更多 -->
        <div v-if="hasMore" class="text-center mt-3">
          <button class="btn btn-outline-primary" @click="loadUsers(false)" :disabled="isLoading">
            {{ isLoading ? '加载中...' : '加载更多' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAdminStore } from '../stores/adminStore'
import { getUsers, banUsers, type User } from '../services/userService'

const adminStore = useAdminStore()

const users = ref<User[]>([])
const searchUserId = ref('')
const searchNickname = ref('')
const offset = ref('')
const hasMore = ref(true)
const isLoading = ref(false)

const loadUsers = async (reset = false) => {
  if (isLoading.value || !adminStore.appKey) return
  
  isLoading.value = true
  try {
    const response = await getUsers({
      user_id: searchUserId.value || undefined,
      nickname: searchNickname.value || undefined,
      offset: reset ? undefined : offset.value,
      count: 20
    })
    
    if (reset) {
      users.value = response.items
    } else {
      users.value.push(...response.items)
    }
    
    offset.value = response.offset || ''
    hasMore.value = !!response.offset
  } catch (error: any) {
    console.error('加载用户列表失败:', error)
    alert(error.message || '加载失败')
  } finally {
    isLoading.value = false
  }
}

const resetSearch = () => {
  searchUserId.value = ''
  searchNickname.value = ''
  loadUsers(true)
}

const viewUser = (user: User) => {
  alert(`用户ID: ${user.user_id}\n昵称: ${user.nickname}`)
}

const banUser = async (user: User) => {
  if (!confirm(`确定要封禁用户 ${user.nickname} 吗？`)) return
  
  try {
    await banUsers([{
      user_id: user.user_id,
      ban_type: 1
    }])
    alert('封禁成功')
    loadUsers(true)
  } catch (error: any) {
    alert(error.message || '封禁失败')
  }
}

onMounted(() => {
  if (adminStore.appKey) {
    loadUsers(true)
  }
})
</script>

