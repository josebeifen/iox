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
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const queryParams: Record<string, any> = {
    app_key: appKey
  }
  
  if (params.start !== undefined) {
    queryParams.start = params.start.toString()
  }
  if (params.count !== undefined) {
    queryParams.count = params.count.toString()
  }
  if (params.target_id) {
    queryParams.target_id = params.target_id
  }
  if (params.channel_type !== undefined) {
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
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const queryParams: Record<string, any> = {
    app_key: appKey,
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
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const request = {
    app_key: appKey,
    ...params
  }
  return adminPost('/apps/messages/recall', request)
}

