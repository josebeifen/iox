import { ref, computed } from 'vue'

// localStorage 键名
const STORAGE_KEYS = {
  USER_ID: 'juggleim_user_id',
  TOKEN: 'juggleim_token',
  NICKNAME: 'juggleim_nickname'
}

// 用户状态
const userId = ref<string | null>(null)
const token = ref<string | null>(null)
const nickname = ref<string | null>(null)

// 从 localStorage 读取用户信息
const loadUserFromStorage = () => {
  try {
    userId.value = localStorage.getItem(STORAGE_KEYS.USER_ID)
    token.value = localStorage.getItem(STORAGE_KEYS.TOKEN)
    nickname.value = localStorage.getItem(STORAGE_KEYS.NICKNAME)
  } catch (error) {
    console.error('Failed to load user from localStorage:', error)
  }
}

// 保存用户信息到 localStorage
const saveUserToStorage = () => {
  try {
    if (userId.value) {
      localStorage.setItem(STORAGE_KEYS.USER_ID, userId.value)
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER_ID)
    }

    if (token.value) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, token.value)
    } else {
      localStorage.removeItem(STORAGE_KEYS.TOKEN)
    }

    if (nickname.value) {
      localStorage.setItem(STORAGE_KEYS.NICKNAME, nickname.value)
    } else {
      localStorage.removeItem(STORAGE_KEYS.NICKNAME)
    }
  } catch (error) {
    console.error('Failed to save user to localStorage:', error)
  }
}

// 初始化：从 localStorage 读取
loadUserFromStorage()

/**
 * 用户状态管理 Store
 * @returns {Object} 用户状态和方法
 */
export function useUserStore() {
  // 是否已登录（计算属性）
  const isLoggedIn = computed(() => {
    return !!(userId.value && token.value)
  })

  /**
   * 设置用户信息
   * @param {Object} payload - 用户信息
   * @param {string|null} payload.userId - 用户ID
   * @param {string|null} payload.token - 用户令牌
   * @param {string|null} payload.nickname - 用户昵称
   */
  const setUser = (payload) => {
    if (payload.userId !== undefined) {
      userId.value = payload.userId
    }
    if (payload.token !== undefined) {
      token.value = payload.token
    }
    if (payload.nickname !== undefined) {
      nickname.value = payload.nickname
    }
    
    // 保存到 localStorage
    saveUserToStorage()
  }

  /**
   * 清除用户信息
   */
  const clearUser = () => {
    userId.value = null
    token.value = null
    nickname.value = null
    
    // 清除 localStorage
    saveUserToStorage()
  }

  return {
    // 状态
    userId,
    token,
    nickname,
    
    // 计算属性
    isLoggedIn,
    
    // 方法
    setUser,
    clearUser
  }
}

