import { adminGet, adminPost } from './adminApi'
import { useAdminStore } from '../stores/adminStore'

export interface Conversation {
  sender: {
    user_id: string
    nickname: string
    avatar: string
  }
  receiver?: {
    user_id: string
    nickname: string
    avatar: string
  }
  group?: {
    group_id: string
    group_name: string
    group_portrait: string
  }
  channel_type: number // 1:单聊 2:群聊
  time: number
}

export interface ConversationsResponse {
  items: Conversation[]
}

export interface HistoryMessage {
  sender: {
    user_id: string
    nickname: string
    avatar: string
  }
  msg_id: string
  msg_time: number
  msg_type: string
  msg_content: string
}

export interface HistoryMessagesResponse {
  items: HistoryMessage[]
}

/**
 * 查询会话列表（使用 SDK）
 */
export async function getConversations(params: {
  start?: number
  count?: number
  target_id?: string
  channel_type?: number // 1:单聊 2:群聊
}) {
  const adminStore = useAdminStore()
  const queryParams: Record<string, any> = {
    app_key: adminStore.appKey || '',
    ...params
  }
  
  if (params.start) {
    queryParams.start = params.start.toString()
  }
  if (params.count) {
    queryParams.count = params.count.toString()
  }
  if (params.channel_type) {
    queryParams.channel_type = params.channel_type.toString()
  }

  return adminGet<ConversationsResponse>('/apps/convers/list', queryParams)
}

/**
 * 查询历史消息（使用 SDK）
 */
export async function getHistoryMessages(params: {
  channel_type: number // 1:单聊 2:群聊
  from_id?: string
  target_id?: string
  start?: number // 起始时间戳
  count?: number
  order?: number // 0:倒序 1:正序
}) {
  const adminStore = useAdminStore()
  const queryParams: Record<string, any> = {
    app_key: adminStore.appKey || '',
    channel_type: params.channel_type.toString(),
    ...params
  }
  
  if (params.start) {
    queryParams.start = params.start.toString()
  }
  if (params.count) {
    queryParams.count = params.count.toString()
  }
  if (params.order !== undefined) {
    queryParams.order = params.order.toString()
  }

  return adminGet<HistoryMessagesResponse>('/apps/historymsgs/list', queryParams)
}

/**
 * 撤回消息
 */
export async function recallMessage(params: {
  from_id: string
  target_id: string
  channel_type: number // 1:单聊 2:群聊
  msg_id: string
  msg_time: number
}) {
  const adminStore = useAdminStore()
  const request = {
    app_key: adminStore.appKey || '',
    ...params
  }
  return adminPost('/apps/messages/recall', request)
}

