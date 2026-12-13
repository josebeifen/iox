import { adminPost } from './adminApi'

export interface LoginRequest {
  account: string
  password: string
}

export interface LoginResponse {
  account: string
  authorization: string
  env: string
  role_type: number
  is_commercial: boolean
}

/**
 * 登录
 */
export async function login(params: LoginRequest): Promise<LoginResponse> {
  return await adminPost<LoginResponse>('/login', params)
}

