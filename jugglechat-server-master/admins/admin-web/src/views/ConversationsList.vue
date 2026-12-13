<template>
  <div class="card">
    <div class="card-body">
      <h4 class="card-title mb-4">会话列表</h4>
      
      <div v-if="!adminStore.appKey" class="alert alert-warning">
        请先在首页选择应用
      </div>
      
      <div v-else>
        <!-- 筛选栏 -->
        <div class="row mb-3">
          <div class="col-md-3">
            <select v-model="channelType" class="form-select" @change="loadConversations(true)">
              <option value="">全部</option>
              <option value="1">单聊</option>
              <option value="2">群聊</option>
            </select>
          </div>
          <div class="col-md-3">
            <input
              v-model="searchTargetId"
              type="text"
              class="form-control"
              placeholder="目标ID"
            />
          </div>
          <div class="col-md-3">
            <button class="btn btn-primary" @click="loadConversations(true)">搜索</button>
            <button class="btn btn-secondary ms-2" @click="resetSearch">重置</button>
          </div>
        </div>

        <!-- 会话列表 -->
        <div class="table-responsive">
          <table class="table table-hover">
            <thead>
              <tr>
                <th>发送者</th>
                <th>接收者/群组</th>
                <th>类型</th>
                <th>时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="conv in conversations" :key="`${conv.sender.user_id}-${conv.channel_type}-${conv.time}`">
                <td>
                  <div class="d-flex align-items-center">
                    <img
                      v-if="conv.sender.avatar"
                      :src="conv.sender.avatar"
                      alt="头像"
                      style="width: 32px; height: 32px; border-radius: 50%; margin-right: 8px;"
                    />
                    <span>{{ conv.sender.nickname }}</span>
                  </div>
                </td>
                <td>
                  <div v-if="conv.receiver" class="d-flex align-items-center">
                    <img
                      v-if="conv.receiver.avatar"
                      :src="conv.receiver.avatar"
                      alt="头像"
                      style="width: 32px; height: 32px; border-radius: 50%; margin-right: 8px;"
                    />
                    <span>{{ conv.receiver.nickname }}</span>
                  </div>
                  <div v-else-if="conv.group" class="d-flex align-items-center">
                    <img
                      v-if="conv.group.group_portrait"
                      :src="conv.group.group_portrait"
                      alt="群头像"
                      style="width: 32px; height: 32px; border-radius: 50%; margin-right: 8px;"
                    />
                    <span>{{ conv.group.group_name }}</span>
                  </div>
                </td>
                <td>{{ conv.channel_type === 1 ? '单聊' : '群聊' }}</td>
                <td>{{ formatTime(conv.time) }}</td>
                <td>
                  <button class="btn btn-sm btn-primary" @click="viewMessages(conv)">查看消息</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- 加载更多 -->
        <div v-if="hasMore" class="text-center mt-3">
          <button class="btn btn-outline-primary" @click="loadConversations(false)" :disabled="isLoading">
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
import { getConversations, type Conversation } from '../services/conversationService'

const adminStore = useAdminStore()

const conversations = ref<Conversation[]>([])
const channelType = ref('')
const searchTargetId = ref('')
const start = ref(0)
const hasMore = ref(true)
const isLoading = ref(false)

const loadConversations = async (reset = false) => {
  const appKey = adminStore.appKey?.value || adminStore.appKey
  if (isLoading.value || !appKey) return
  
  isLoading.value = true
  try {
    const response = await getConversations({
      start: reset ? 0 : start.value,
      count: 20,
      channel_type: channelType.value ? Number(channelType.value) : undefined,
      target_id: searchTargetId.value || undefined
    })
    
    if (reset) {
      conversations.value = response.items
    } else {
      conversations.value.push(...response.items)
    }
    
    start.value = response.items.length > 0 ? response.items[response.items.length - 1].time : start.value
    hasMore.value = response.items.length === 20
  } catch (error: any) {
    console.error('加载会话列表失败:', error)
    alert(error.message || '加载失败')
  } finally {
    isLoading.value = false
  }
}

const resetSearch = () => {
  channelType.value = ''
  searchTargetId.value = ''
  loadConversations(true)
}

const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp * 1000)
  return date.toLocaleString('zh-CN')
}

const viewMessages = (conv: Conversation) => {
  alert(`查看会话消息\n发送者: ${conv.sender.nickname}\n时间: ${formatTime(conv.time)}`)
}

onMounted(() => {
  if (adminStore.appKey) {
    loadConversations(true)
  }
})
</script>

