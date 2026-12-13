/**
 * Admin API 基础服务
 */

const API_BASE_URL = import.meta.env.VITE_ADMIN_API_BASE_URL || '/admingateway'

/**
 * 获取 Authorization token
 */
function getAuthToken(): string | null {
  return localStorage.getItem('admin_authorization')
}

/**
 * 设置 Authorization token
 */
function setAuthToken(token: string): void {
  localStorage.setItem('admin_authorization', token)
}

/**
 * 清除 Authorization token
 */
function clearAuthToken(): void {
  localStorage.removeItem('admin_authorization')
}

/**
 * GET 请求
 */
export async function adminGet<T = any>(url: string, params?: Record<string, any>): Promise<T> {
  const token = getAuthToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  
  if (token) {
    headers['Authorization'] = token
  }

  let fullUrl = `${API_BASE_URL}${url}`
  if (params) {
    // 过滤掉 undefined 和 null 值
    const cleanParams: Record<string, string> = {}
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
        cleanParams[key] = String(params[key])
      }
    })
    if (Object.keys(cleanParams).length > 0) {
      const queryString = new URLSearchParams(cleanParams).toString()
      fullUrl += `?${queryString}`
    }
  }

  let response: Response
  try {
    response = await fetch(fullUrl, {
      method: 'GET',
      headers,
    })
  } catch (error: any) {
    // 网络错误或连接失败
    if (error.message && (error.message.includes('Failed to fetch') || error.message.includes('NetworkError'))) {
      throw new Error('后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）')
    }
    throw error
  }

  if (!response.ok) {
    // 如果是 500 错误，可能是后端服务未启动或网络问题
    if (response.status === 500) {
      try {
        const errorText = await response.text()
        // 如果响应为空或无法解析，可能是连接问题
        if (!errorText || errorText.trim() === '') {
          throw new Error('后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）')
        }
        // 尝试解析 JSON
        const error = JSON.parse(errorText)
        throw new Error(error.msg || error.message || '后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）')
      } catch (parseError) {
        // 解析失败，说明可能是连接问题
        throw new Error('后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）')
      }
    }
    const error = await response.json().catch(() => ({ code: response.status, msg: response.statusText }))
    throw new Error(error.msg || error.message || '请求失败')
  }

  const result = await response.json()
  
  // 检查业务错误码（0 表示成功）
  if (result.code !== undefined && result.code !== 0 && result.code !== '0') {
    throw new Error(result.msg || result.message || '请求失败')
  }

  // 如果返回的是 data 字段，返回 data，否则返回整个 result
  return result.data !== undefined ? result.data : result
}

/**
 * POST 请求
 */
export async function adminPost<T = any>(url: string, data?: any): Promise<T> {
  const token = getAuthToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  
  if (token) {
    headers['Authorization'] = token
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'POST',
      headers,
      body: data ? JSON.stringify(data) : undefined,
    })
  } catch (error: any) {
    // 网络错误或连接失败
    if (error.message && (error.message.includes('Failed to fetch') || error.message.includes('NetworkError'))) {
      throw new Error('后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）')
    }
    throw error
  }

  if (!response.ok) {
    // 如果是 500 错误，可能是后端服务未启动或网络问题
    if (response.status === 500) {
      try {
        const errorText = await response.text()
        // 如果响应为空或无法解析，可能是连接问题
        if (!errorText || errorText.trim() === '') {
          throw new Error('后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）')
        }
        // 尝试解析 JSON
        const error = JSON.parse(errorText)
        throw new Error(error.msg || error.message || '后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）')
      } catch (parseError) {
        // 解析失败，说明可能是连接问题
        throw new Error('后台 Go 服务没有运行或网络失败，请检查后端服务是否已启动（端口 8080）')
      }
    }
    const error = await response.json().catch(() => ({ code: response.status, msg: response.statusText }))
    throw new Error(error.msg || error.message || '请求失败')
  }

  const result = await response.json()
  
  // 检查业务错误码（0 表示成功）
  if (result.code !== undefined && result.code !== 0 && result.code !== '0') {
    throw new Error(result.msg || result.message || '请求失败')
  }

  // 如果返回的是 data 字段，返回 data，否则返回整个 result
  return result.data !== undefined ? result.data : result
}

export { getAuthToken, setAuthToken, clearAuthToken }

