import axios, { type InternalAxiosRequestConfig, type AxiosError, type AxiosResponse } from 'axios'

// 创建 axios 实例
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/admingateway',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器：添加认证 token 和 app_key
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 从 localStorage 获取 token
    const token = localStorage.getItem('admin_authorization')
    if (token && config.headers) {
      config.headers.Authorization = token
    }
    
    // 从 localStorage 获取 app_key，如果没有则从 URL 参数或 store 获取
    const appKey = localStorage.getItem('admin_app_key')
    if (appKey && config.headers) {
      config.headers.appkey = appKey
    }
    
    return config
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  }
)

// 响应拦截器：统一处理错误
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    const result = response.data as any
    
    // 检查业务错误码（0 表示成功）
    if (result.code !== undefined && result.code !== 0 && result.code !== '0') {
      // 检测认证失败错误码（1001 = AdminErrorCode_AuthFail）
      if (result.code === 1001) {
        // 清除登录状态（直接操作 localStorage，避免循环依赖）
        localStorage.removeItem('admin_account')
        localStorage.removeItem('admin_authorization')
        localStorage.removeItem('admin_role_type')
        localStorage.removeItem('admin_env')
        localStorage.removeItem('admin_is_commercial')
        localStorage.removeItem('admin_app_key')
        
        // 跳转到登录页（避免循环导入，使用 window.location）
        const currentPath = window.location.hash || window.location.pathname
        if (!currentPath.includes('/pages/login')) {
          console.warn('登录已过期（错误码：1001），跳转到登录页面')
          // 使用 setTimeout 确保在下一个事件循环中执行，避免阻塞当前响应处理
          setTimeout(() => {
            window.location.href = '/#/pages/login?redirect=' + encodeURIComponent(currentPath)
          }, 100)
        }
        
        return Promise.reject(new Error('登录已过期，请重新登录'))
      }
      
      return Promise.reject(new Error(result.msg || result.message || '请求失败'))
    }
    
    // 如果返回的是 data 字段，返回 data，否则返回整个 result
    return result.data !== undefined ? result.data : result
  },
  (error: AxiosError) => {
    // 处理网络错误
    if (error.message && (error.message.includes('Failed to fetch') || error.message.includes('NetworkError'))) {
      return Promise.reject(new Error('后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）'))
    }
    
    // 处理 HTTP 错误
    if (error.response) {
      const { status, data } = error.response
      
      // 检查响应数据中的错误码
      const errorData = data as any
      if (errorData && errorData.code === 1001) {
        // 认证失败，清除登录状态并跳转（直接操作 localStorage，避免循环依赖）
        localStorage.removeItem('admin_account')
        localStorage.removeItem('admin_authorization')
        localStorage.removeItem('admin_role_type')
        localStorage.removeItem('admin_env')
        localStorage.removeItem('admin_is_commercial')
        localStorage.removeItem('admin_app_key')
        
        const currentPath = window.location.hash || window.location.pathname
        if (!currentPath.includes('/pages/login')) {
          console.warn('登录已过期（错误码：1001），跳转到登录页面')
          // 使用 setTimeout 确保在下一个事件循环中执行
          setTimeout(() => {
            window.location.href = '/#/pages/login?redirect=' + encodeURIComponent(currentPath)
          }, 100)
        }
        
        return Promise.reject(new Error('登录已过期，请重新登录'))
      }
      
      // 500 错误可能是后端服务未启动
      if (status === 500 || status === 0) {
        const errorText = typeof data === 'string' ? data : JSON.stringify(data)
        if (!errorText || errorText.includes('Failed to fetch')) {
          return Promise.reject(new Error('后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）'))
        }
      }
      
      // 处理业务错误
      const errorMsg = (data as any)?.msg || (data as any)?.message || error.message || '请求失败'
      return Promise.reject(new Error(errorMsg))
    }
    
    return Promise.reject(error)
  }
)

export default apiClient

