import apiClient from '@/utils/axios'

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
}): Promise<ApplicationsResponse> {
  const queryParams: Record<string, any> = {}
  
  if (params?.offset) {
    queryParams.offset = params.offset
  }
  
  if (params?.count) {
    queryParams.count = params.count.toString()
  }

  try {
    const response = await apiClient.get<ApplicationsResponse>('/apps/list', { params: queryParams })
    return response as unknown as ApplicationsResponse
  } catch (error: any) {
    // 如果代理接口失败，尝试使用备用接口 /apps/applications/list
    console.warn('代理接口 /apps/list 不可用，尝试备用接口:', error.message)
    try {
      const backupResponse = await apiClient.get<ApplicationsResponse>('/apps/applications/list', { params: queryParams })
      // 转换数据格式
      const backupData = backupResponse as any
      if (backupData && backupData.items) {
        return {
          items: backupData.items.map((app: any) => ({
            app_key: app.app_key || app.appKey,
            app_name: app.app_name || app.appName,
            name: app.app_name || app.appName || app.name,
            app_type: app.app_type || app.appType || 0,
            created_time: app.created_time || app.createdTime || '',
            ended_time: app.ended_time || app.endedTime || '',
            cur_user_count: app.cur_user_count || app.curUserCount || '0',
            max_user_count: app.max_user_count || app.maxUserCount || '0',
            kind: app.kind || ''
          })),
          offset: backupData.offset || '',
          has_more: backupData.has_more || false
        } as ApplicationsResponse
      }
    } catch (backupError: any) {
      console.error('备用接口也失败:', backupError)
      // 如果备用接口也失败，抛出错误以便上层处理
      throw new Error(`无法加载应用列表：${backupError.message || '后端服务可能未启动或网络连接失败'}`)
    }
    
    // 如果备用接口也没有数据，返回空列表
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
  return apiClient.post('/apps/applications/add', data)
}

/**
 * 更新应用
 */
export async function updateApplication(data: {
  app_key: string
  app_name?: string
}) {
  return apiClient.post('/apps/applications/update', data)
}

/**
 * 删除应用
 */
export async function deleteApplications(appKeys: string[]) {
  return apiClient.post('/apps/applications/delete', { app_keys: appKeys })
}

/**
 * 激活应用
 */
export async function activeApplication(appKey: string) {
  return apiClient.post('/apps/active', { app_key: appKey })
}

