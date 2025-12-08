import { ref } from 'vue'
import imService from '@/services/im.js'
import { useUserStore } from '@/stores/userStore'

/**
 * IM 连接状态管理组合函数
 * 
 * 全局只维护一份 juggleim 连接，不同页面通过这个 hook 共享状态
 */

// ========== 【全局单例状态】所有组件共享同一份状态 ==========
const isConnected = ref(imService.getConnectionStatus())
const isConnecting = ref(false)
const error = ref<string | null>(null)

// 取消监听的函数（全局单例）
let unsubscribeConnected = null
let unsubscribeDisconnected = null
let unsubscribeError = null
let unsubscribeConnecting = null

// 是否已初始化监听器（避免重复设置）
let listenersInitialized = false

/**
 * 设置事件监听（全局只设置一次）
 */
const setupListeners = () => {
  // 如果已经初始化过，跳过
  if (listenersInitialized) {
    return
  }
  
  listenersInitialized = true
  
  // 监听连接成功
  unsubscribeConnected = imService.onConnected(() => {
      isConnected.value = true
      isConnecting.value = false
      error.value = null
    console.log('[useIM] 连接成功')
  })

  // 监听连接断开
  unsubscribeDisconnected = imService.onDisconnected(() => {
      isConnected.value = false
      isConnecting.value = false
    console.log('[useIM] 连接断开')
  })

  // 监听连接中
  unsubscribeConnecting = imService.onConnecting(() => {
      isConnecting.value = true
      error.value = null
    console.log('[useIM] 连接中...')
  })

  // 监听错误
  unsubscribeError = imService.onError((errorData) => {
      isConnecting.value = false
      const errorMsg = errorData?.error || errorData?.message || '未知错误'
      error.value = errorMsg
      console.error('[useIM] 连接错误:', errorMsg)

      // 如果是连接错误，同时更新连接状态
      if (errorData?.type === 'connect') {
      isConnected.value = false
    }
  })
}

/**
 * IM 连接状态管理组合函数
 * @returns {Object} IM 状态和方法
 */
export function useIM() {
  const userStore = useUserStore()

  // 初始化时设置监听（只会执行一次）
  setupListeners()

  /**
   * 确保已连接
   * 如果未连接，则使用 userStore 中的 userId + token 进行连接
   * @returns {Promise<void>}
   */
  const ensureConnected = async (): Promise<void> => {
    // 检查用户是否已登录
    if (!userStore.isLoggedIn.value || !userStore.userId.value || !userStore.token.value) {
      const errorMsg = '用户未登录，请先登录'
      error.value = errorMsg
      throw new Error(errorMsg)
    }

    // 如果已经连接，直接返回
    if (isConnected.value) {
      console.log('[useIM] 已连接，跳过')
      return Promise.resolve()
    }

    // 如果正在连接中，等待连接完成
    if (isConnecting.value) {
      console.log('[useIM] 正在连接中，等待完成...')
      return new Promise((resolve, reject) => {
        // 设置超时（30秒）
        const timeout = setTimeout(() => {
          cleanupWait()
          error.value = '连接超时'
          reject(new Error('连接超时'))
        }, 30000)

        // 临时监听器
        let waitUnsubscribeConnected = null
        let waitUnsubscribeError = null

        const cleanupWait = () => {
          clearTimeout(timeout)
          if (waitUnsubscribeConnected) {
            waitUnsubscribeConnected()
          }
          if (waitUnsubscribeError) {
            waitUnsubscribeError()
          }
        }

        // 监听连接成功
        waitUnsubscribeConnected = imService.onConnected(() => {
          cleanupWait()
          resolve()
        })

        // 监听连接失败
        waitUnsubscribeError = imService.onError((errorData) => {
          if (errorData?.type === 'connect') {
            cleanupWait()
            reject(new Error(error.value || errorData?.error || '连接失败'))
          }
        })

        // 如果连接状态已经改变，立即处理
        if (isConnected.value) {
          cleanupWait()
          resolve()
        }
      })
    }

    // 开始连接
    try {
      isConnecting.value = true
      error.value = null

      await imService.connect(userStore.userId.value, userStore.token.value)
      
      // 注意：连接成功或失败的状态会通过事件监听器自动更新
      // 这里不需要手动设置，确保状态同步
      
    } catch (err) {
      isConnecting.value = false
      isConnected.value = false
      const errorMsg = err?.message || err?.error || '连接失败'
      error.value = errorMsg
      throw err
    }
  }

  /**
   * 清理监听器（全局清理）
   * 注意：这是全局状态，清理会影响所有使用该 hook 的组件
   */
  const cleanup = () => {
    if (unsubscribeConnected) {
      unsubscribeConnected()
      unsubscribeConnected = null
    }
    if (unsubscribeDisconnected) {
      unsubscribeDisconnected()
      unsubscribeDisconnected = null
    }
    if (unsubscribeError) {
      unsubscribeError()
      unsubscribeError = null
    }
    if (unsubscribeConnecting) {
      unsubscribeConnecting()
      unsubscribeConnecting = null
    }
    listenersInitialized = false
  }

  return {
    // 状态（全局共享）
    isConnected,
    isConnecting,
    error,

    // 方法
    ensureConnected,

    // 清理方法（谨慎使用，会影响所有组件）
    cleanup
  }
}

