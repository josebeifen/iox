import apiClient from '@/utils/axios'

export interface LoginRequest {
  account: string
  password: string
}

/**
 * 登录响应数据（匹配 Go 后端返回的字段名）
 */
export interface LoginResponse {
  account: string
  authorization: string
  env: string
  role_type: number  // 后端返回的是 role_type（下划线）
  is_commercial: boolean  // 后端返回的是 is_commercial（下划线）
}

/**
 * 登录
 * 调用 Go 后端 /admingateway/login API
 * 
 * 后端响应格式：{ code: 0, msg: "success", data: LoginResponse }
 * axios 拦截器会自动提取 data 字段并返回
 */
export async function login(params: LoginRequest): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>('/login', params)
  return response as unknown as LoginResponse
}

