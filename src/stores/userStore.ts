import { ref, computed } from 'vue'

// localStorage 键名
const STORAGE_KEYS = {
  USER_ID: 'juggleim_user_id',
  TOKEN: 'juggleim_token',
  NICKNAME: 'juggleim_nickname',
  AVATAR: 'juggleim_avatar',
  GENDER: 'juggleim_gender',
  EMAIL: 'juggleim_email',
  SIGNATURE: 'juggleim_signature',
  REAL_NAME: 'juggleim_real_name',
  SUBSIDY_WALLET: 'juggleim_subsidy_wallet',
  BEAN_WALLET: 'juggleim_bean_wallet',
  SALARY_WALLET: 'juggleim_salary_wallet'
}

// 用户状态
const userId = ref<string | null>(null)
const token = ref<string | null>(null)
const nickname = ref<string | null>(null)
const avatar = ref<string | null>(null)
const gender = ref<string | null>(null)
const email = ref<string | null>(null)
const signature = ref<string | null>(null)
const realName = ref<string | null>(null)
const subsidyWallet = ref<number>(0)
const beanWallet = ref<number>(0)
const salaryWallet = ref<number>(0)

// 从 localStorage 读取用户信息
const loadUserFromStorage = () => {
  try {
    userId.value = localStorage.getItem(STORAGE_KEYS.USER_ID)
    token.value = localStorage.getItem(STORAGE_KEYS.TOKEN)
    nickname.value = localStorage.getItem(STORAGE_KEYS.NICKNAME)
    avatar.value = localStorage.getItem(STORAGE_KEYS.AVATAR)
    gender.value = localStorage.getItem(STORAGE_KEYS.GENDER)
    email.value = localStorage.getItem(STORAGE_KEYS.EMAIL)
    signature.value = localStorage.getItem(STORAGE_KEYS.SIGNATURE)
    realName.value = localStorage.getItem(STORAGE_KEYS.REAL_NAME)
    
    // 读取钱包余额（如果 localStorage 中没有值，保持为 0，不从数据库加载时使用默认值）
    const subsidy = localStorage.getItem(STORAGE_KEYS.SUBSIDY_WALLET)
    const bean = localStorage.getItem(STORAGE_KEYS.BEAN_WALLET)
    const salary = localStorage.getItem(STORAGE_KEYS.SALARY_WALLET)
    
    if (subsidy !== null) {
      const val = parseFloat(subsidy)
      if (!isNaN(val)) subsidyWallet.value = val
    }
    if (bean !== null) {
      const val = parseFloat(bean)
      if (!isNaN(val)) beanWallet.value = val
    }
    if (salary !== null) {
      const val = parseFloat(salary)
      if (!isNaN(val)) salaryWallet.value = val
    }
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

    if (avatar.value) {
      localStorage.setItem(STORAGE_KEYS.AVATAR, avatar.value)
    } else {
      localStorage.removeItem(STORAGE_KEYS.AVATAR)
    }

    if (gender.value) {
      localStorage.setItem(STORAGE_KEYS.GENDER, gender.value)
    } else {
      localStorage.removeItem(STORAGE_KEYS.GENDER)
    }

    if (email.value) {
      localStorage.setItem(STORAGE_KEYS.EMAIL, email.value)
    } else {
      localStorage.removeItem(STORAGE_KEYS.EMAIL)
    }

    if (signature.value) {
      localStorage.setItem(STORAGE_KEYS.SIGNATURE, signature.value)
    } else {
      localStorage.removeItem(STORAGE_KEYS.SIGNATURE)
    }
    
    if (realName.value) {
      localStorage.setItem(STORAGE_KEYS.REAL_NAME, realName.value)
    } else {
      localStorage.removeItem(STORAGE_KEYS.REAL_NAME)
    }
    
    // 保存钱包余额
    localStorage.setItem(STORAGE_KEYS.SUBSIDY_WALLET, subsidyWallet.value.toString())
    localStorage.setItem(STORAGE_KEYS.BEAN_WALLET, beanWallet.value.toString())
    localStorage.setItem(STORAGE_KEYS.SALARY_WALLET, salaryWallet.value.toString())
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
   * @param {string|null} payload.avatar - 用户头像
   * @param {string|null} payload.gender - 用户性别 (male/female)
   * @param {string|null} payload.email - 用户邮箱
   * @param {string|null} payload.signature - 个性签名
   * @param {number|null} payload.subsidyWallet - 补贴钱包余额
   * @param {number|null} payload.beanWallet - 金豆钱包余额
   * @param {number|null} payload.salaryWallet - 薪资钱包余额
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
    if (payload.avatar !== undefined) {
      avatar.value = payload.avatar
    }
    if (payload.gender !== undefined) {
      gender.value = payload.gender
    }
    if (payload.email !== undefined) {
      email.value = payload.email
    }
    if (payload.signature !== undefined) {
      signature.value = payload.signature
    }
    if (payload.realName !== undefined) {
      realName.value = payload.realName
    }
    if (payload.subsidyWallet !== undefined) {
      subsidyWallet.value = payload.subsidyWallet
    }
    if (payload.beanWallet !== undefined) {
      beanWallet.value = payload.beanWallet
    }
    if (payload.salaryWallet !== undefined) {
      salaryWallet.value = payload.salaryWallet
    }
    
    // 保存到 localStorage
    saveUserToStorage()
  }
  
  /**
   * 更新钱包余额
   * @param {Object} payload - 钱包更新信息
   * @param {number|null} payload.subsidyWallet - 补贴钱包余额
   * @param {number|null} payload.beanWallet - 金豆钱包余额
   * @param {number|null} payload.salaryWallet - 薪资钱包余额
   */
  const updateWallets = (payload) => {
    if (payload.subsidyWallet !== undefined) {
      subsidyWallet.value = payload.subsidyWallet
    }
    if (payload.beanWallet !== undefined) {
      beanWallet.value = payload.beanWallet
    }
    if (payload.salaryWallet !== undefined) {
      salaryWallet.value = payload.salaryWallet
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
    avatar.value = null
    gender.value = null
    email.value = null
    signature.value = null
    subsidyWallet.value = 0
    beanWallet.value = 0
    salaryWallet.value = 0
    
    // 清除 localStorage
    saveUserToStorage()
  }

  /**
   * 根据性别获取默认头像
   * @param {string} genderValue - 性别值 (male/female/null)
   * @returns {string} 头像路径
   */
  const getDefaultAvatar = (genderValue) => {
    if (genderValue === 'male') {
      return '/nan-1.png'
    } else if (genderValue === 'female') {
      return '/nv-2.png'
    }
    return '/nv-0.png' // 默认头像
  }

  /**
   * 获取用户头像（优先使用自定义头像，否则使用默认头像）
   */
  const userAvatar = computed(() => {
    // 如果有自定义头像（且不是空字符串），使用自定义头像
    if (avatar.value && avatar.value.trim() !== '') {
      return avatar.value
    }
    // 否则返回默认头像 /nv-0.png
    return '/nv-0.png'
  })

  return {
    // 状态
    userId,
    token,
    nickname,
    avatar,
    gender,
    email,
    signature,
    realName,
    subsidyWallet,
    beanWallet,
    salaryWallet,
    
    // 计算属性
    isLoggedIn,
    userAvatar,
    
    // 方法
    setUser,
    clearUser,
    updateWallets,
    getDefaultAvatar
  }
}

