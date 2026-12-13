import { ref, computed } from 'vue'
import { setAuthToken, clearAuthToken } from '../services/adminApi'

// 用户信息
const account = ref<string | null>(null)
const authorization = ref<string | null>(null)
const roleType = ref<number | null>(null)
const env = ref<string | null>(null)
const isCommercial = ref<boolean>(false)
const appKey = ref<string | null>(null)

// 从 localStorage 加载
function loadFromStorage() {
  const storedAccount = localStorage.getItem('admin_account')
  const storedAuth = localStorage.getItem('admin_authorization')
  
  // 只加载非空的值
  account.value = storedAccount && storedAccount.trim() !== '' ? storedAccount : null
  authorization.value = storedAuth && storedAuth.trim() !== '' ? storedAuth : null
  
  // 如果 account 或 authorization 为空，清除所有登录信息
  if (!account.value || !authorization.value) {
    account.value = null
    authorization.value = null
    roleType.value = null
    env.value = null
    isCommercial.value = false
    appKey.value = null
    clearAuthToken()
    return
  }
  
  roleType.value = localStorage.getItem('admin_role_type') ? Number(localStorage.getItem('admin_role_type')) : null
  env.value = localStorage.getItem('admin_env')
  isCommercial.value = localStorage.getItem('admin_is_commercial') === 'true'
  appKey.value = localStorage.getItem('admin_app_key')
  
  // 如果有 token，设置到 API 服务中
  if (authorization.value) {
    setAuthToken(authorization.value)
  }
}

// 保存到 localStorage
function saveToStorage() {
  if (account.value) {
    localStorage.setItem('admin_account', account.value)
  } else {
    localStorage.removeItem('admin_account')
  }
  
  if (authorization.value) {
    localStorage.setItem('admin_authorization', authorization.value)
    setAuthToken(authorization.value)
  } else {
    localStorage.removeItem('admin_authorization')
    clearAuthToken()
  }
  
  if (roleType.value !== null) {
    localStorage.setItem('admin_role_type', String(roleType.value))
  } else {
    localStorage.removeItem('admin_role_type')
  }
  
  if (env.value) {
    localStorage.setItem('admin_env', env.value)
  } else {
    localStorage.removeItem('admin_env')
  }
  
  localStorage.setItem('admin_is_commercial', String(isCommercial.value))
  
  if (appKey.value) {
    localStorage.setItem('admin_app_key', appKey.value)
  } else {
    localStorage.removeItem('admin_app_key')
  }
}

// 初始化
loadFromStorage()

export function useAdminStore() {
  // 是否已登录（确保 account 和 authorization 都存在且不为空字符串）
  const isLoggedIn = computed(() => {
    return !!(
      account.value && 
      authorization.value && 
      account.value.trim() !== '' && 
      authorization.value.trim() !== ''
    )
  })

  /**
   * 设置登录信息
   */
  function setLoginInfo(data: {
    account: string
    authorization: string
    roleType?: number
    env?: string
    isCommercial?: boolean
  }) {
    account.value = data.account
    authorization.value = data.authorization
    if (data.roleType !== undefined) {
      roleType.value = data.roleType
    }
    if (data.env !== undefined) {
      env.value = data.env
    }
    if (data.isCommercial !== undefined) {
      isCommercial.value = data.isCommercial
    }
    saveToStorage()
  }

  /**
   * 设置当前应用 Key
   */
  function setAppKey(key: string | null) {
    appKey.value = key
    saveToStorage()
  }

  /**
   * 退出登录
   */
  function logout() {
    account.value = null
    authorization.value = null
    roleType.value = null
    env.value = null
    isCommercial.value = false
    appKey.value = null
    saveToStorage()
  }

  return {
    // 状态
    account,
    authorization,
    roleType,
    env,
    isCommercial,
    appKey,
    
    // 计算属性
    isLoggedIn,
    
    // 方法
    setLoginInfo,
    setAppKey,
    logout
  }
}

