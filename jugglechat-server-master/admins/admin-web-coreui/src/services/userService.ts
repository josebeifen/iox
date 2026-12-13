import apiClient from '@/utils/axios'
import { useAdminStore } from '@/stores/adminStore'

export interface User {
  user_id: string
  nickname: string
  avatar?: string
  user_portrait?: string
  pinyin?: string
  user_type?: number
  phone?: string
  email?: string
  account?: string
  status: number // 0=正常, 1=禁用
  created_time?: number // UnixMilli
  last_active_time?: number
  // 扩展字段
  kyc_status?: string
  inviter_id?: string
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
  keywords?: string
  offset?: string
  count?: number
  app_key?: string
}): Promise<UsersResponse> {
  const adminStore = useAdminStore()
  const appKey = params?.app_key || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先设置应用 Key (app_key)')
  }
  
  const queryParams: Record<string, any> = {}
  
  if (params?.user_id) {
    queryParams.user_id = params.user_id
  }
  if (params?.nickname) {
    queryParams.nickname = params.nickname
  }
  if (params?.keywords) {
    queryParams.keywords = params.keywords
  }
  if (params?.offset) {
    queryParams.offset = params.offset
  }
  if (params?.count) {
    queryParams.count = params.count.toString()
  }

  // 后端 API 需要 app_key 作为 query 参数
  queryParams.app_key = appKey

  const response = await apiClient.get<UsersResponse>('/apps/users/list', { params: queryParams })
  return response as unknown as UsersResponse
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
  const appKey = adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  return apiClient.post('/apps/users/add', {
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
  const appKey = adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  return apiClient.post('/apps/users/update', {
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
  const appKey = adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  return apiClient.post('/apps/users/ban', {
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
  const appKey = adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  return apiClient.post('/apps/users/unban', {
    app_key: appKey,
    items
  })
}

/**
 * 重置用户密码
 */
export async function resetUserPassword(userId: string, newPassword?: string): Promise<void> {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  
  // 如果没有提供新密码，生成一个随机密码
  if (!newPassword) {
    newPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8)
  }
  
  // TODO: 调用后端重置密码API
  // 目前使用通用的用户更新密码接口
  return apiClient.post('/apps/users/reset-password', {
    app_key: appKey,
    user_id: userId,
    new_password: newPassword
  })
}

/**
 * 获取用户钱包信息
 */
export interface UserWallet {
  user_id: string
  subsidy_balance: number // 补贴钱包余额
  salary_balance: number   // 薪资钱包余额
  bean_balance: number     // 金豆钱包余额
}

export async function getUserWallet(userId: string): Promise<UserWallet> {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  
  const response = await apiClient.get<UserWallet>('/apps/users/wallet', {
    params: {
      app_key: appKey,
      user_id: userId
    }
  })
  return response as unknown as UserWallet
}

/**
 * 调整用户钱包余额
 */
export interface AdjustWalletRequest {
  user_id: string
  wallet_type: 'subsidy' | 'salary' | 'bean' // 钱包类型
  operation: 'add' | 'subtract' // 操作类型：增加或减少
  amount: number // 金额
  reason: string // 调整原因
}

export async function adjustUserWallet(data: AdjustWalletRequest): Promise<void> {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  
  return apiClient.post('/apps/users/wallet/adjust', {
    app_key: appKey,
    ...data
  })
}

