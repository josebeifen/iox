import { adminGet, adminPost } from './adminApi'
import { useAdminStore } from '../stores/adminStore'

export interface User {
  user_id: string
  nickname: string
  user_portrait: string
  created_time?: number
  last_active_time?: number
}

export interface UsersResponse {
  items: User[]
  offset?: string
}

/**
 * 查询用户列表
 */
export async function getUsers(params?: {
  user_id?: string
  nickname?: string
  offset?: string
  count?: number
}) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const queryParams: Record<string, any> = {
    app_key: appKey
  }
  
  if (params?.user_id) {
    queryParams.user_id = params.user_id
  }
  if (params?.nickname) {
    queryParams.nickname = params.nickname
  }
  if (params?.offset) {
    queryParams.offset = params.offset
  }
  if (params?.count) {
    queryParams.count = params.count.toString()
  }

  return adminGet<UsersResponse>('/apps/users/list', queryParams)
}

/**
 * 添加用户
 */
export async function addUser(data: {
  user_id: string
  nickname: string
  user_portrait?: string
  ext_fields?: Record<string, any>
}) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  return adminPost('/apps/users/add', {
    app_key: appKey,
    ...data
  })
}

/**
 * 更新用户
 */
export async function updateUser(data: {
  user_id: string
  nickname?: string
  user_portrait?: string
  ext_fields?: Record<string, any>
}) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  return adminPost('/apps/users/update', {
    app_key: appKey,
    ...data
  })
}

/**
 * 封禁用户
 */
export async function banUsers(items: Array<{
  user_id: string
  ban_type: number
  end_time_offset?: number
  scope_key?: string
  scope_value?: string
}>) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  return adminPost('/apps/users/ban', {
    app_key: appKey,
    items
  })
}

/**
 * 解禁用户
 */
export async function unbanUsers(items: Array<{
  user_id: string
  scope_key?: string
}>) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  return adminPost('/apps/users/unban', {
    app_key: appKey,
    items
  })
}

