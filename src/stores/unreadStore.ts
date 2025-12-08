import { ref } from 'vue'

// 全局未读消息总数
const totalUnread = ref<number>(0)

/**
 * 未读消息数量管理 Store
 * @returns {Object} 未读消息状态和方法
 */
export function useUnreadStore() {
  /**
   * 设置总未读数量
   * @param {number} count - 未读消息总数
   */
  const setTotalUnread = (count: number) => {
    totalUnread.value = Math.max(0, count)
  }

  /**
   * 增加未读数量
   * @param {number} count - 要增加的数量（默认为 1）
   */
  const increase = (count: number = 1) => {
    totalUnread.value = Math.max(0, totalUnread.value + count)
  }

  /**
   * 减少未读数量
   * @param {number} count - 要减少的数量（默认为 1）
   */
  const decrease = (count: number = 1) => {
    totalUnread.value = Math.max(0, totalUnread.value - count)
  }

  /**
   * 根据会话列表同步总未读数
   * 遍历所有会话，累加每个会话的 unreadCount
   * @param {Array<Object>} conversations - 会话列表
   * @param {Object} conversations[].unreadCount - 会话未读数
   */
  const syncFromConversations = (conversations: Array<{ unreadCount?: number }>) => {
    if (!Array.isArray(conversations)) {
      console.warn('syncFromConversations: conversations 必须是数组')
      totalUnread.value = 0
      return
    }

    // 累加所有会话的未读数
    const total = conversations.reduce((sum, conv) => {
      const unread = conv?.unreadCount || 0
      return sum + Math.max(0, unread) // 确保未读数为非负数
    }, 0)

    totalUnread.value = total
  }

  return {
    // 状态
    totalUnread,
    
    // 方法
    setTotalUnread,
    increase,
    decrease,
    syncFromConversations
  }
}


