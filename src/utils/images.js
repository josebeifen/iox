/**
 * 图片资源工具函数
 */

// 默认头像
export const DEFAULT_AVATAR = '/default-avatar.png'

// 获取头像 URL（如果为空或无效，返回默认头像）
export function getAvatarUrl(avatar) {
  if (!avatar || avatar === '') {
    return DEFAULT_AVATAR
  }
  // 如果是外部 URL，直接返回
  if (avatar.startsWith('http://') || avatar.startsWith('https://')) {
    return avatar
  }
  // 如果是相对路径，确保以 / 开头
  if (!avatar.startsWith('/')) {
    return '/' + avatar
  }
  return avatar
}


