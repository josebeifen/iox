<template>
  <div class="card">
    <div class="card-body">
      <h4 class="card-title mb-4">群组管理</h4>
      
      <div v-if="!adminStore.appKey" class="alert alert-warning">
        请先在首页选择应用
      </div>
      
      <div v-else>
        <!-- 搜索栏 -->
        <div class="row mb-3">
          <div class="col-md-4">
            <input
              v-model="searchGroupId"
              type="text"
              class="form-control"
              placeholder="群组ID"
            />
          </div>
          <div class="col-md-4">
            <input
              v-model="searchName"
              type="text"
              class="form-control"
              placeholder="群组名称"
            />
          </div>
          <div class="col-md-4">
            <button class="btn btn-primary" @click="loadGroups(true)">搜索</button>
            <button class="btn btn-secondary ms-2" @click="resetSearch">重置</button>
          </div>
        </div>

        <!-- 群组列表 -->
        <div class="table-responsive">
          <table class="table table-hover">
            <thead>
              <tr>
                <th>群组ID</th>
                <th>群组名称</th>
                <th>成员数</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="group in groups" :key="group.group_id">
                <td>{{ group.group_id }}</td>
                <td>{{ group.group_name }}</td>
                <td>{{ group.member_count }}</td>
                <td>
                  <button class="btn btn-sm btn-primary" @click="viewGroup(group)">查看</button>
                  <button class="btn btn-sm btn-danger ms-1" @click="dissolveGroup(group)">解散</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 加载更多 -->
        <div v-if="hasMore" class="text-center mt-3">
          <button class="btn btn-outline-primary" @click="loadGroups(false)" :disabled="isLoading">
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
import { getGroups, dissolveGroups, type Group } from '../services/groupService'

const adminStore = useAdminStore()

const groups = ref<Group[]>([])
const searchGroupId = ref('')
const searchName = ref('')
const offset = ref('')
const hasMore = ref(true)
const isLoading = ref(false)

const loadGroups = async (reset = false) => {
  const appKey = adminStore.appKey?.value || adminStore.appKey
  if (isLoading.value || !appKey) return
  
  isLoading.value = true
  try {
    const response = await getGroups({
      group_id: searchGroupId.value || undefined,
      name: searchName.value || undefined,
      offset: reset ? undefined : offset.value,
      count: 20
    })
    
    if (reset) {
      groups.value = response.items
    } else {
      groups.value.push(...response.items)
    }
    
    offset.value = response.offset || ''
    hasMore.value = !!response.offset
  } catch (error: any) {
    console.error('加载群组列表失败:', error)
    alert(error.message || '加载失败')
  } finally {
    isLoading.value = false
  }
}

const resetSearch = () => {
  searchGroupId.value = ''
  searchName.value = ''
  loadGroups(true)
}

const viewGroup = (group: Group) => {
  alert(`群组ID: ${group.group_id}\n群组名称: ${group.group_name}\n成员数: ${group.member_count}`)
}

const dissolveGroup = async (group: Group) => {
  if (!confirm(`确定要解散群组 ${group.group_name} 吗？`)) return
  
  try {
    await dissolveGroups([group.group_id])
    alert('解散成功')
    loadGroups(true)
  } catch (error: any) {
    alert(error.message || '解散失败')
  }
}

onMounted(() => {
  if (adminStore.appKey) {
    loadGroups(true)
  }
})
</script>

