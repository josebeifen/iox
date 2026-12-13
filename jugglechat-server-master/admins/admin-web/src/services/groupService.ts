import { adminGet, adminPost } from './adminApi'
import { useAdminStore } from '../stores/adminStore'

export interface Group {
  group_id: string
  group_name: string
  group_portrait: string
  member_count: number
  owner?: {
    user_id: string
    nickname: string
    avatar: string
  }
  created_time: number
}

export interface GroupsResponse {
  items: Group[]
  offset?: string
}

export interface GroupMember {
  user_id: string
  nickname: string
  avatar: string
  member_type: number
  role: number // 0:成员 1:群主 2:管理员
  is_mute: number
}

export interface GroupMembersResponse {
  items: GroupMember[]
  offset?: string
}

export interface GroupIdsRequest {
  app_key: string
  group_ids: string[]
}

/**
 * 查询群组列表
 */
export async function getGroups(params: {
  group_id?: string
  name?: string
  offset?: string
  count?: number
  order?: number // 0:倒序 1:正序
}) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const queryParams: Record<string, any> = {
    app_key: appKey
  }
  
  if (params.group_id) {
    queryParams.group_id = params.group_id
  }
  if (params.name) {
    queryParams.name = params.name
  }
  if (params.offset) {
    queryParams.offset = params.offset
  }
  if (params.count) {
    queryParams.count = params.count.toString()
  }
  if (params.order !== undefined) {
    queryParams.order = params.order.toString()
  }

  return adminGet<GroupsResponse>('/apps/groups/list', queryParams)
}

/**
 * 解散群组（使用 SDK）
 */
export async function dissolveGroups(groupIds: string[]) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const request: GroupIdsRequest = {
    app_key: appKey,
    group_ids: groupIds
  }
  return adminPost('/apps/groups/dissolve', request)
}

/**
 * 查询群成员列表
 */
export async function getGroupMembers(params: {
  group_id: string
  offset?: string
  count?: number
}) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const queryParams: Record<string, any> = {
    app_key: appKey,
    group_id: params.group_id,
    ...params
  }
  
  if (params.count) {
    queryParams.count = params.count.toString()
  }

  return adminGet<GroupMembersResponse>('/apps/groups/members', queryParams)
}

/**
 * 移除群成员
 */
export async function removeGroupMembers(groupId: string, memberIds: string[]) {
  const adminStore = useAdminStore()
  const request = {
    app_key: adminStore.appKey || '',
    group_id: groupId,
    member_ids: memberIds
  }
  return adminPost('/apps/groups/members/remove', request)
}

/**
 * 转让群主
 */
export async function transferGroupOwner(groupId: string, newOwnerId: string) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const request = {
    app_key: appKey,
    group_id: groupId,
    owner_id: newOwnerId
  }
  return adminPost('/apps/groups/transfer-owner', request)
}

/**
 * 设置全员禁言
 */
export async function setGroupMute(groupId: string, isMute: number) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const request = {
    app_key: appKey,
    group_id: groupId,
    is_mute: isMute // 0:取消禁言 1:全员禁言
  }
  return adminPost('/apps/groups/set-mute', request)
}

/**
 * 设置加群审批类型
 */
export async function setGroupVerifyType(groupId: string, verifyType: number) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const request = {
    app_key: appKey,
    group_id: groupId,
    verify_type: verifyType // 0:无需审批 1:需要审批
  }
  return adminPost('/apps/groups/set-verify-type', request)
}

/**
 * 设置昵称保护
 */
export async function setGroupNicknameProtect(groupId: string, protect: boolean) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const request = {
    app_key: appKey,
    group_id: groupId,
    protect: protect
  }
  return adminPost('/apps/groups/set-nickname-protect', request)
}

/**
 * 获取群设置信息
 */
export async function getGroupSettings(groupId: string) {
  const adminStore = useAdminStore()
  const appKey = adminStore.appKey?.value || adminStore.appKey || ''
  if (!appKey) {
    throw new Error('请先选择应用')
  }
  const queryParams = {
    app_key: appKey,
    group_id: groupId
  }
  return adminGet('/apps/groups/settings', queryParams)
}

