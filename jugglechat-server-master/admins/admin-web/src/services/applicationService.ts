import { adminGet, adminPost } from './adminApi'

export interface Application {
  app_key: string
  app_name: string
  name: string
  app_type: number
  created_time: string
  ended_time: string | number
  cur_user_count: string
  max_user_count: string | number
  kind: string
}

export interface ApplicationsResponse {
  items?: Application[]
  offset?: string
  has_more?: boolean
  data?: {
    items: Application[]
    offset?: string
    has_more?: boolean
  }
}

/**
 * 获取应用列表
 * 优先使用代理接口 /apps/list，如果失败则返回空列表
 * 注意：代理接口需要外部服务配置，如果未配置会返回 500
 */
export async function getApplications(params?: {
  offset?: string
  count?: number
}) {
  // 使用代理接口 /apps/list，这个接口不需要 app_key
  const queryParams: Record<string, any> = {}
  
  if (params?.offset) {
    queryParams.offset = params.offset
  }
  
  if (params?.count) {
    queryParams.count = params.count.toString()
  }

  try {
    return await adminGet<ApplicationsResponse>('/apps/list', queryParams)
  } catch (error: any) {
    // 如果代理接口失败（通常是 500），返回空列表
    // 这通常意味着代理服务未配置或不可用
    console.warn('代理接口 /apps/list 不可用，返回空列表:', error.message)
    return {
      items: [],
      offset: '',
      has_more: false
    } as ApplicationsResponse
  }
}

/**
 * 创建应用
 */
export async function createApplication(data: {
  app_name: string
  app_type?: number
}) {
  return adminPost('/apps/applications/add', data)
}

/**
 * 更新应用
 */
export async function updateApplication(data: {
  app_key: string
  app_name?: string
}) {
  return adminPost('/apps/applications/update', data)
}

/**
 * 删除应用
 */
export async function deleteApplications(appKeys: string[]) {
  return adminPost('/apps/applications/delete', { app_keys: appKeys })
}

/**
 * 激活应用
 */
export async function activeApplication(appKey: string) {
  return adminPost('/apps/active', { app_key: appKey })
}

