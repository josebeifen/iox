/**
 * API 服务
 * 提供统一的 API 调用接口
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

/**
 * 生成图片验证码
 * @returns {Object} { code: string, image: string } 验证码文本和 base64 图片
 */
export function generateCaptcha() {
  // 生成4位随机验证码
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  
  // 创建简单的验证码图片（使用 Canvas）
  const canvas = document.createElement('canvas')
  canvas.width = 120
  canvas.height = 40
  const ctx = canvas.getContext('2d')
  
  // 背景
  ctx.fillStyle = '#f5f5f5'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  // 绘制验证码文字
  ctx.font = 'bold 24px Arial'
  ctx.fillStyle = '#333'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  
  // 添加一些干扰线
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.3)`
    ctx.beginPath()
    ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height)
    ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height)
    ctx.stroke()
  }
  
  // 绘制每个字符，添加随机位置偏移
  const charWidth = canvas.width / 4
  for (let i = 0; i < code.length; i++) {
    const x = charWidth * i + charWidth / 2
    const y = canvas.height / 2
    const offsetX = (Math.random() - 0.5) * 10
    const offsetY = (Math.random() - 0.5) * 10
    const rotation = (Math.random() - 0.5) * 0.5
    
    ctx.save()
    ctx.translate(x + offsetX, y + offsetY)
    ctx.rotate(rotation)
    ctx.fillText(code[i], 0, 0)
    ctx.restore()
  }
  
  // 转换为 base64
  const image = canvas.toDataURL('image/png')
  
  return { code, image }
}

/**
 * 重置密码
 * @param {Object} params - 重置密码参数
 * @param {string} params.phone - 手机号
 * @param {string} params.name - 姓名
 * @param {string} params.idCard - 身份证号
 * @param {string} params.newPassword - 新密码
 * @returns {Promise<Object>} { success: boolean, error?: string }
 */
export async function resetPassword(params) {
  try {
    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/users/reset-password`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(params)
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    console.log('重置密码请求:', params)
    
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟成功响应
    return {
      success: true,
      message: '密码重置成功'
    }
  } catch (error) {
    console.error('重置密码失败:', error)
    return {
      success: false,
      error: error.message || '重置密码失败，请重试'
    }
  }
}

/**
 * 更新用户信息
 * @param {Object} params - 用户信息参数
 * @param {string} params.nickname - 昵称
 * @param {string} params.email - 邮箱
 * @param {string} params.gender - 性别 (male/female)
 * @param {string} params.signature - 个性签名
 * @param {string} params.avatar - 头像（base64 或 URL）
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function updateUserInfo(params) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/users/update`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     ...params
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    console.log('更新用户信息请求:', { userId, ...params })
    
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟成功响应
    return {
      success: true,
      data: {
        userId,
        ...params
      },
      message: '更新成功'
    }
  } catch (error) {
    console.error('更新用户信息失败:', error)
    return {
      success: false,
      error: error.message || '更新失败，请重试'
    }
  }
}

/**
 * 获取用户钱包余额
 * @returns {Promise<Object>} { success: boolean, data?: { subsidyWallet: number, beanWallet: number, salaryWallet: number }, error?: string }
 */
export async function getUserWallets() {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/users/wallets`, {
    //   method: 'GET',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // TODO: 调用实际的后端 API 从数据库加载
    // 当前从 localStorage 读取，如果为空则返回 0（不从数据库加载时使用默认值）
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const subsidyStr = localStorage.getItem('juggleim_subsidy_wallet')
    const beanStr = localStorage.getItem('juggleim_bean_wallet')
    const salaryStr = localStorage.getItem('juggleim_salary_wallet')
    
    const subsidyWallet = subsidyStr !== null ? (parseFloat(subsidyStr) || 0) : 0
    const beanWallet = beanStr !== null ? (parseFloat(beanStr) || 0) : 0
    const salaryWallet = salaryStr !== null ? (parseFloat(salaryStr) || 0) : 0
    
    return {
      success: true,
      data: {
        subsidyWallet,
        beanWallet,
        salaryWallet
      }
    }
  } catch (error) {
    console.error('获取钱包余额失败:', error)
    return {
      success: false,
      error: error.message || '获取钱包余额失败，请重试'
    }
  }
}

/**
 * 更新用户钱包余额
 * @param {Object} params - 钱包更新参数
 * @param {number|null} params.subsidyWallet - 补贴钱包余额
 * @param {number|null} params.beanWallet - 金豆钱包余额
 * @param {number|null} params.salaryWallet - 薪资钱包余额
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function updateUserWallets(params) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/users/wallets`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     ...params
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 保存到 localStorage
    console.log('更新钱包余额请求:', { userId, ...params })
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // 更新 localStorage
    if (params.subsidyWallet !== undefined) {
      localStorage.setItem('juggleim_subsidy_wallet', params.subsidyWallet.toString())
    }
    if (params.beanWallet !== undefined) {
      localStorage.setItem('juggleim_bean_wallet', params.beanWallet.toString())
    }
    if (params.salaryWallet !== undefined) {
      localStorage.setItem('juggleim_salary_wallet', params.salaryWallet.toString())
    }
    
    return {
      success: true,
      data: {
        userId,
        ...params
      },
      message: '更新成功'
    }
  } catch (error) {
    console.error('更新钱包余额失败:', error)
    return {
      success: false,
      error: error.message || '更新失败，请重试'
    }
  }
}

/**
 * 检查交易密码是否已设置
 * @returns {Promise<Object>} { isSet: boolean, error?: string }
 */
export async function checkTradePasswordSet() {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/users/trade-password/check`, {
    //   method: 'GET',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 从 localStorage 读取
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const tradePassword = localStorage.getItem('juggleim_trade_password')
    const isSet = !!tradePassword && tradePassword.length > 0
    
    return {
      isSet
    }
  } catch (error) {
    console.error('检查交易密码状态失败:', error)
    return {
      isSet: false,
      error: error.message || '检查失败，请重试'
    }
  }
}

/**
 * 设置交易密码
 * @param {string} password - 6位数字密码
 * @returns {Promise<Object>} { success: boolean, error?: string }
 */
export async function setTradePassword(password) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    if (!password || password.length !== 6 || !/^\d{6}$/.test(password)) {
      throw new Error('密码必须是6位数字')
    }

    // 检查密码是否已设置（如果已设置，应该使用重置密码功能）
    const existingPassword = localStorage.getItem('juggleim_trade_password')
    if (existingPassword && existingPassword.length > 0) {
      return {
        success: false,
        error: '交易密码已设置，请使用"修改交易密码"功能'
      }
    }

    // TODO: 调用实际的后端 API（密码应该加密后传输）
    // const response = await fetch(`${API_BASE_URL}/users/trade-password`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     password: hashPassword(password) // 应该在前端或后端加密
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 保存到 localStorage（实际应该加密存储）
    console.log('设置交易密码请求:', { userId })
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // 注意：实际应用中密码应该加密存储，这里仅用于演示
    localStorage.setItem('juggleim_trade_password', password)
    
    return {
      success: true,
      message: '密码设置成功'
    }
  } catch (error) {
    console.error('设置交易密码失败:', error)
    return {
      success: false,
      error: error.message || '设置失败，请重试'
    }
  }
}

/**
 * 验证交易密码
 * @param {string} password - 6位数字密码
 * @returns {Promise<Object>} { success: boolean, error?: string }
 */
export async function verifyTradePassword(password) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    if (!password || password.length !== 6 || !/^\d{6}$/.test(password)) {
      throw new Error('密码格式错误')
    }

    // TODO: 调用实际的后端 API（密码应该加密后传输）
    // const response = await fetch(`${API_BASE_URL}/users/trade-password/verify`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     password: hashPassword(password) // 应该在前端或后端加密
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 从 localStorage 验证
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const storedPassword = localStorage.getItem('juggleim_trade_password')
    
    if (!storedPassword) {
      return {
        success: false,
        error: '交易密码未设置'
      }
    }
    
    if (password === storedPassword) {
      return {
        success: true
      }
    } else {
      return {
        success: false,
        error: '支付密码错误'
      }
    }
  } catch (error) {
    console.error('验证交易密码失败:', error)
    return {
      success: false,
      error: error.message || '验证失败，请重试'
    }
  }
}

/**
 * 重置交易密码（需要先验证旧密码）
 * @param {string} newPassword - 新的6位数字密码
 * @returns {Promise<Object>} { success: boolean, error?: string }
 */
export async function resetTradePassword(newPassword) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    if (!newPassword || newPassword.length !== 6 || !/^\d{6}$/.test(newPassword)) {
      throw new Error('密码必须是6位数字')
    }

    // TODO: 调用实际的后端 API（密码应该加密后传输）
    // const response = await fetch(`${API_BASE_URL}/users/trade-password/reset`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     password: hashPassword(newPassword) // 应该在前端或后端加密
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 更新 localStorage
    console.log('重置交易密码请求:', { userId })
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // 注意：实际应用中密码应该加密存储，这里仅用于演示
    localStorage.setItem('juggleim_trade_password', newPassword)
    
    return {
      success: true,
      message: '密码重置成功'
    }
  } catch (error) {
    console.error('重置交易密码失败:', error)
    return {
      success: false,
      error: error.message || '重置失败，请重试'
    }
  }
}

/**
 * 获取兑换记录列表
 * @param {Object} params - 查询参数
 * @param {number} params.page - 页码（从1开始）
 * @param {number} params.pageSize - 每页数量
 * @returns {Promise<Object>} { success: boolean, data?: Array, total?: number, error?: string }
 */
export async function getExchangeRecords(params = {}) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    const { page = 1, pageSize = 20 } = params

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/exchange/records?page=${page}&pageSize=${pageSize}`, {
    //   method: 'GET',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 从 localStorage 读取记录
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // 从 localStorage 读取兑换记录（JSON 字符串）
    const recordsStr = localStorage.getItem('juggleim_exchange_records')
    let allRecords = []
    
    if (recordsStr) {
      try {
        allRecords = JSON.parse(recordsStr)
        // 确保是数组且只包含当前用户的记录
        if (Array.isArray(allRecords)) {
          allRecords = allRecords.filter(r => r.userId === userId)
        } else {
          allRecords = []
        }
      } catch (e) {
        allRecords = []
      }
    }
    
    // 按时间倒序排序
    allRecords.sort((a, b) => {
      const timeA = new Date(a.createdTime || a.date).getTime()
      const timeB = new Date(b.createdTime || b.date).getTime()
      return timeB - timeA
    })
    
    // 分页
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const records = allRecords.slice(start, end)
    
    return {
      success: true,
      data: records,
      total: allRecords.length,
      page,
      pageSize
    }
  } catch (error) {
    console.error('获取兑换记录失败:', error)
    return {
      success: false,
      error: error.message || '获取兑换记录失败，请重试',
      data: [],
      total: 0
    }
  }
}

/**
 * 创建兑换记录
 * @param {Object} params - 兑换记录参数
 * @param {string} params.exchangeType - 兑换类型: 'beanToRmb' 或 'rmbToBean'
 * @param {number} params.exchangeAmount - 兑换数量
 * @param {number} params.resultAmount - 获得数量
 * @param {number} params.beanWalletBefore - 兑换前金豆余额
 * @param {number} params.beanWalletAfter - 兑换后金豆余额
 * @param {number} params.subsidyWalletBefore - 兑换前补贴钱包余额
 * @param {number} params.subsidyWalletAfter - 兑换后补贴钱包余额
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function createExchangeRecord(params) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/exchange/records`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     ...params
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 保存到 localStorage
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // 生成订单号
    const orderNo = `E${Date.now().toString().slice(-11)}`
    const now = new Date()
    
    // 格式化日期
    const formatDate = (date) => {
      const today = new Date()
      const yesterday = new Date(today)
      yesterday.setDate(yesterday.getDate() - 1)
      
      if (date.toDateString() === today.toDateString()) {
        return `今天 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
      } else if (date.toDateString() === yesterday.toDateString()) {
        return `昨天 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
      } else {
        return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
      }
    }
    
    const typeName = params.exchangeType === 'beanToRmb' ? '金豆转余额' : '余额转金豆'
    const amountSymbol = params.exchangeType === 'beanToRmb' ? '¥' : 'BEAN' // BEAN 表示金豆，显示时使用图片
    const icon = params.exchangeType === 'beanToRmb' ? 'fa-coins' : 'fa-wallet'
    const color = params.exchangeType === 'beanToRmb' ? 'text-[#b43340]' : 'text-[#D4B06A]'
    
    const record = {
      id: Date.now().toString(),
      userId: userId,
      exchangeType: params.exchangeType,
      typeName: typeName,
      exchangeAmount: params.exchangeAmount,
      resultAmount: params.resultAmount,
      amount: `+ ${params.resultAmount.toFixed(2)}`,
      amountSymbol: amountSymbol,
      cost: `${params.exchangeAmount} ${params.exchangeType === 'beanToRmb' ? '金豆' : '元'}`,
      date: formatDate(now),
      createdTime: now.toISOString(),
      no: orderNo,
      orderNo: orderNo,
      icon: icon,
      color: color,
      beanWalletBefore: params.beanWalletBefore,
      beanWalletAfter: params.beanWalletAfter,
      subsidyWalletBefore: params.subsidyWalletBefore,
      subsidyWalletAfter: params.subsidyWalletAfter
    }
    
    // 读取现有记录
    const recordsStr = localStorage.getItem('juggleim_exchange_records')
    let allRecords = []
    
    if (recordsStr) {
      try {
        allRecords = JSON.parse(recordsStr)
        if (!Array.isArray(allRecords)) {
          allRecords = []
        }
      } catch (e) {
        allRecords = []
      }
    }
    
    // 添加新记录到开头
    allRecords.unshift(record)
    
    // 限制最多保存100条记录
    if (allRecords.length > 100) {
      allRecords = allRecords.slice(0, 100)
    }
    
    // 保存回 localStorage
    localStorage.setItem('juggleim_exchange_records', JSON.stringify(allRecords))
    
    return {
      success: true,
      data: record
    }
  } catch (error) {
    console.error('创建兑换记录失败:', error)
    return {
      success: false,
      error: error.message || '创建兑换记录失败，请重试'
    }
  }
}

/**
 * 检查今日是否已签到
 * @returns {Promise<Object>} { success: boolean, data?: { checked: boolean, continuousDays: number }, error?: string }
 */
export async function checkTodayCheckin() {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/checkin/today`, {
    //   method: 'GET',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 从 localStorage 检查
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const today = new Date().toISOString().split('T')[0] // YYYY-MM-DD
    const checkinRecordsStr = localStorage.getItem('juggleim_checkin_records')
    let checkinRecords = []
    
    if (checkinRecordsStr) {
      try {
        checkinRecords = JSON.parse(checkinRecordsStr)
        if (!Array.isArray(checkinRecords)) {
          checkinRecords = []
        }
      } catch (e) {
        checkinRecords = []
      }
    }
    
    // 查找今天的签到记录
    const todayRecord = checkinRecords.find(r => r.userId === userId && r.checkinDate === today)
    
    // 计算连续签到天数
    let continuousDays = 0
    if (checkinRecords.length > 0) {
      // 按日期倒序排序
      const sortedRecords = checkinRecords
        .filter(r => r.userId === userId)
        .sort((a, b) => new Date(b.checkinDate) - new Date(a.checkinDate))
      
      if (sortedRecords.length > 0) {
        let expectedDate = new Date()
        expectedDate.setHours(0, 0, 0, 0)
        
        for (let i = 0; i < sortedRecords.length; i++) {
          const recordDate = new Date(sortedRecords[i].checkinDate)
          recordDate.setHours(0, 0, 0, 0)
          
          const diffDays = Math.floor((expectedDate - recordDate) / (1000 * 60 * 60 * 24))
          
          if (diffDays === 0 || (i === 0 && diffDays === 1)) {
            continuousDays++
            expectedDate = new Date(recordDate)
            expectedDate.setDate(expectedDate.getDate() - 1)
          } else {
            break
          }
        }
      }
    }
    
    return {
      success: true,
      data: {
        checked: !!todayRecord,
        continuousDays: continuousDays
      }
    }
  } catch (error) {
    console.error('检查签到状态失败:', error)
    return {
      success: false,
      error: error.message || '检查失败，请重试'
    }
  }
}

/**
 * 执行签到（防刷：基于日期，不是时间戳）
 * @returns {Promise<Object>} { success: boolean, data?: { beanReward: number, continuousDays: number }, error?: string }
 */
export async function doCheckin() {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API（后端必须验证日期，防止刷）
    // const response = await fetch(`${API_BASE_URL}/checkin`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     checkinDate: new Date().toISOString().split('T')[0] // 后端必须验证这个日期
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 防刷验证
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const today = new Date().toISOString().split('T')[0] // YYYY-MM-DD
    const checkinRecordsStr = localStorage.getItem('juggleim_checkin_records')
    let checkinRecords = []
    
    if (checkinRecordsStr) {
      try {
        checkinRecords = JSON.parse(checkinRecordsStr)
        if (!Array.isArray(checkinRecords)) {
          checkinRecords = []
        }
      } catch (e) {
        checkinRecords = []
      }
    }
    
    // 防刷：检查今天是否已签到
    const todayRecord = checkinRecords.find(r => r.userId === userId && r.checkinDate === today)
    if (todayRecord) {
      return {
        success: false,
        error: '今日已签到，请勿重复签到'
      }
    }
    
    // 计算连续签到天数
    let continuousDays = 1
    if (checkinRecords.length > 0) {
      const sortedRecords = checkinRecords
        .filter(r => r.userId === userId)
        .sort((a, b) => new Date(b.checkinDate) - new Date(a.checkinDate))
      
      if (sortedRecords.length > 0) {
        const lastRecord = sortedRecords[0]
        const lastDate = new Date(lastRecord.checkinDate)
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        yesterday.setHours(0, 0, 0, 0)
        
        lastDate.setHours(0, 0, 0, 0)
        
        // 如果昨天签到了，连续天数+1
        if (lastDate.getTime() === yesterday.getTime()) {
          continuousDays = (lastRecord.continuousDays || 1) + 1
        }
      }
    }
    
    // 计算奖励金豆（每日10个，连续签到有额外奖励）
    let beanReward = 10
    if (continuousDays >= 30) {
      beanReward = 300 // 连续30天额外奖励
    } else if (continuousDays >= 20) {
      beanReward = 200 // 连续20天额外奖励
    } else if (continuousDays >= 10) {
      beanReward = 100 // 连续10天额外奖励
    }
    
    // 创建签到记录
    const checkinRecord = {
      id: Date.now().toString(),
      userId: userId,
      checkinDate: today,
      beanReward: beanReward,
      continuousDays: continuousDays,
      createdTime: new Date().toISOString()
    }
    
    checkinRecords.push(checkinRecord)
    
    // 限制最多保存365条记录
    if (checkinRecords.length > 365) {
      checkinRecords = checkinRecords.slice(-365)
    }
    
    localStorage.setItem('juggleim_checkin_records', JSON.stringify(checkinRecords))
    
    // 更新金豆钱包
    const wallets = await getUserWallets()
    if (wallets.success && wallets.data) {
      const currentBeanWallet = wallets.data.beanWallet ?? 0
      await updateUserWallets({
        beanWallet: currentBeanWallet + beanReward
      })
    }
    
    // 创建账单记录
    await createBillRecord({
      billType: 'checkin',
      walletType: 'bean',
      amount: beanReward,
      title: '每日签到',
      description: `连续签到${continuousDays}天`,
      balanceBefore: wallets.success && wallets.data ? (wallets.data.beanWallet ?? 0) : 0,
      balanceAfter: wallets.success && wallets.data ? (wallets.data.beanWallet ?? 0) + beanReward : beanReward
    })
    
    return {
      success: true,
      data: {
        beanReward: beanReward,
        continuousDays: continuousDays
      }
    }
  } catch (error) {
    console.error('签到失败:', error)
    return {
      success: false,
      error: error.message || '签到失败，请重试'
    }
  }
}

/**
 * 获取签到记录列表
 * @param {Object} params - 查询参数
 * @param {number} params.limit - 返回数量限制
 * @returns {Promise<Object>} { success: boolean, data?: Array, error?: string }
 */
export async function getCheckinRecords(params = {}) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/checkin/records?limit=${params.limit || 30}`, {
    //   method: 'GET',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const checkinRecordsStr = localStorage.getItem('juggleim_checkin_records')
    let checkinRecords = []
    
    if (checkinRecordsStr) {
      try {
        checkinRecords = JSON.parse(checkinRecordsStr)
        if (!Array.isArray(checkinRecords)) {
          checkinRecords = []
        }
      } catch (e) {
        checkinRecords = []
      }
    }
    
    // 过滤当前用户的记录，按日期倒序
    const userRecords = checkinRecords
      .filter(r => r.userId === userId)
      .sort((a, b) => new Date(b.checkinDate) - new Date(a.checkinDate))
      .slice(0, params.limit || 30)
    
    return {
      success: true,
      data: userRecords
    }
  } catch (error) {
    console.error('获取签到记录失败:', error)
    return {
      success: false,
      error: error.message || '获取失败，请重试'
    }
  }
}

/**
 * 获取银行卡列表
 * @returns {Promise<Object>} { success: boolean, data?: Array, error?: string }
 */
export async function getBankCards() {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/bank-cards`, {
    //   method: 'GET',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const cardsStr = localStorage.getItem('juggleim_bank_cards')
    let cards = []
    
    if (cardsStr) {
      try {
        cards = JSON.parse(cardsStr)
        if (!Array.isArray(cards)) {
          cards = []
        }
      } catch (e) {
        cards = []
      }
    }
    
    // 过滤当前用户的卡片
    const userCards = cards.filter(card => card.userId === userId)
    
    return {
      success: true,
      data: userCards
    }
  } catch (error) {
    console.error('获取银行卡列表失败:', error)
    return {
      success: false,
      error: error.message || '获取失败，请重试'
    }
  }
}

/**
 * 添加银行卡
 * @param {Object} params - 银行卡参数
 * @param {string} params.bankName - 银行名称
 * @param {string} params.cardNumber - 卡号
 * @param {string} params.cardType - 卡类型
 * @param {string} params.accountName - 持卡人姓名
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function addBankCard(params) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API（卡号应该加密存储）
    // const response = await fetch(`${API_BASE_URL}/bank-cards`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     ...params
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const cardTail = params.cardNumber.slice(-4)
    const card = {
      id: Date.now().toString(),
      userId: userId,
      bankName: params.bankName,
      cardNumber: params.cardNumber, // 实际应用中应该加密存储
      cardTail: cardTail,
      cardType: params.cardType || 'savings',
      accountName: params.accountName || '',
      isDefault: false,
      singleLimit: 50000,
      dailyLimit: 200000,
      createdTime: new Date().toISOString()
    }
    
    // 读取现有卡片
    const cardsStr = localStorage.getItem('juggleim_bank_cards')
    let cards = []
    
    if (cardsStr) {
      try {
        cards = JSON.parse(cardsStr)
        if (!Array.isArray(cards)) {
          cards = []
        }
      } catch (e) {
        cards = []
      }
    }
    
    // 如果是第一张卡片，设为默认
    const userCards = cards.filter(c => c.userId === userId)
    if (userCards.length === 0) {
      card.isDefault = true
    }
    
    cards.push(card)
    localStorage.setItem('juggleim_bank_cards', JSON.stringify(cards))
    
    return {
      success: true,
      data: card
    }
  } catch (error) {
    console.error('添加银行卡失败:', error)
    return {
      success: false,
      error: error.message || '添加失败，请重试'
    }
  }
}

/**
 * 设置默认银行卡
 * @param {string} cardId - 银行卡ID
 * @returns {Promise<Object>} { success: boolean, error?: string }
 */
export async function setDefaultBankCard(cardId) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/bank-cards/${cardId}/set-default`, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const cardsStr = localStorage.getItem('juggleim_bank_cards')
    let cards = []
    
    if (cardsStr) {
      try {
        cards = JSON.parse(cardsStr)
        if (!Array.isArray(cards)) {
          cards = []
        }
      } catch (e) {
        cards = []
      }
    }
    
    // 更新默认卡片
    cards.forEach(card => {
      if (card.userId === userId) {
        card.isDefault = (card.id === cardId)
      }
    })
    
    localStorage.setItem('juggleim_bank_cards', JSON.stringify(cards))
    
    return {
      success: true
    }
  } catch (error) {
    console.error('设置默认银行卡失败:', error)
    return {
      success: false,
      error: error.message || '设置失败，请重试'
    }
  }
}

/**
 * 删除银行卡
 * @param {string} cardId - 银行卡ID
 * @returns {Promise<Object>} { success: boolean, error?: string }
 */
export async function deleteBankCard(cardId) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/bank-cards/${cardId}`, {
    //   method: 'DELETE',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const cardsStr = localStorage.getItem('juggleim_bank_cards')
    let cards = []
    
    if (cardsStr) {
      try {
        cards = JSON.parse(cardsStr)
        if (!Array.isArray(cards)) {
          cards = []
        }
      } catch (e) {
        cards = []
      }
    }
    
    // 删除指定卡片
    const filteredCards = cards.filter(card => !(card.userId === userId && card.id === cardId))
    
    // 如果删除的是默认卡，且还有其他卡片，设置第一张为默认
    const deletedCard = cards.find(card => card.userId === userId && card.id === cardId)
    if (deletedCard?.isDefault) {
      const remainingCards = filteredCards.filter(card => card.userId === userId)
      if (remainingCards.length > 0) {
        remainingCards[0].isDefault = true
      }
    }
    
    localStorage.setItem('juggleim_bank_cards', JSON.stringify(filteredCards))
    
    return {
      success: true
    }
  } catch (error) {
    console.error('删除银行卡失败:', error)
    return {
      success: false,
      error: error.message || '删除失败，请重试'
    }
  }
}

/**
 * 申请提现
 * @param {Object} params - 提现参数
 * @param {string} params.walletType - 钱包类型: subsidy, salary
 * @param {number} params.amount - 提现金额
 * @param {string} params.bankCardId - 银行卡ID
 * @param {string} params.tradePassword - 交易密码
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function submitWithdraw(params) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // 验证交易密码
    const verifyResult = await verifyTradePassword(params.tradePassword)
    if (!verifyResult.success) {
      return {
        success: false,
        error: verifyResult.error || '交易密码错误'
      }
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/withdraw`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     ...params
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // 验证金额
    if (!params.amount || params.amount <= 0) {
      return {
        success: false,
        error: '提现金额必须大于0'
      }
    }
    
    // 获取钱包余额
    const wallets = await getUserWallets()
    if (!wallets.success || !wallets.data) {
      return {
        success: false,
        error: '获取钱包信息失败'
      }
    }
    
    const walletTypeMap = {
      'subsidy': 'subsidyWallet',
      'salary': 'salaryWallet'
    }
    
    const walletKey = walletTypeMap[params.walletType]
    if (!walletKey) {
      return {
        success: false,
        error: '无效的钱包类型'
      }
    }
    
    const currentBalance = wallets.data[walletKey] ?? 0
    
    // 计算手续费（0.1%）
    const feeRate = 0.001
    const fee = params.amount * feeRate
    const realAmount = params.amount - fee
    
    // 验证余额是否足够
    if (currentBalance < params.amount) {
      return {
        success: false,
        error: '余额不足'
      }
    }
    
    // 获取银行卡信息
    const cardsResult = await getBankCards()
    if (!cardsResult.success || !cardsResult.data || cardsResult.data.length === 0) {
      return {
        success: false,
        error: '请先添加银行卡'
      }
    }
    
    const selectedCard = cardsResult.data.find(card => card.id === params.bankCardId) || cardsResult.data.find(card => card.isDefault)
    if (!selectedCard) {
      return {
        success: false,
        error: '银行卡不存在'
      }
    }
    
    // 验证单笔限额
    if (params.amount > selectedCard.singleLimit) {
      return {
        success: false,
        error: `提现金额超过单笔限额（${selectedCard.singleLimit}元）`
      }
    }
    
    // 生成订单号
    const orderNo = `W${Date.now().toString().slice(-11)}`
    
    // 更新钱包余额
    const newBalance = currentBalance - params.amount
    const updateParams = {}
    updateParams[walletKey] = newBalance
    
    const updateResult = await updateUserWallets(updateParams)
    if (!updateResult.success) {
      return {
        success: false,
        error: '更新钱包失败'
      }
    }
    
    // 创建提现记录
    const withdrawRecord = {
      id: Date.now().toString(),
      userId: userId,
      walletType: params.walletType,
      amount: params.amount,
      fee: fee,
      realAmount: realAmount,
      bankCardId: selectedCard.id,
      bankName: selectedCard.bankName,
      cardTail: selectedCard.cardTail,
      orderNo: orderNo,
      status: 'processing', // 银行处理中
      balanceBefore: currentBalance,
      balanceAfter: newBalance,
      createdTime: new Date().toISOString()
    }
    
    // 保存提现记录
    const recordsStr = localStorage.getItem('juggleim_withdraw_records')
    let records = []
    
    if (recordsStr) {
      try {
        records = JSON.parse(recordsStr)
        if (!Array.isArray(records)) {
          records = []
        }
      } catch (e) {
        records = []
      }
    }
    
    records.unshift(withdrawRecord)
    
    // 限制最多保存200条记录
    if (records.length > 200) {
      records = records.slice(0, 200)
    }
    
    localStorage.setItem('juggleim_withdraw_records', JSON.stringify(records))
    
    // 创建账单记录
    await createBillRecord({
      billType: 'withdraw',
      walletType: params.walletType,
      amount: -params.amount,
      title: `余额提现-${selectedCard.bankName}`,
      description: `提现到${selectedCard.bankName}(${selectedCard.cardTail})，手续费${fee.toFixed(2)}元`,
      balanceBefore: currentBalance,
      balanceAfter: newBalance,
      orderNo: orderNo
    })
    
    return {
      success: true,
      data: withdrawRecord
    }
  } catch (error) {
    console.error('提现失败:', error)
    return {
      success: false,
      error: error.message || '提现失败，请重试'
    }
  }
}

/**
 * 获取提现记录列表
 * @param {Object} params - 查询参数
 * @param {number} params.limit - 返回数量限制
 * @returns {Promise<Object>} { success: boolean, data?: Array, error?: string }
 */
export async function getWithdrawRecords(params = {}) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/withdraw/records?limit=${params.limit || 50}`, {
    //   method: 'GET',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const recordsStr = localStorage.getItem('juggleim_withdraw_records')
    let records = []
    
    if (recordsStr) {
      try {
        records = JSON.parse(recordsStr)
        if (!Array.isArray(records)) {
          records = []
        }
      } catch (e) {
        records = []
      }
    }
    
    // 过滤当前用户的记录，按时间倒序
    const userRecords = records
      .filter(r => r.userId === userId)
      .sort((a, b) => new Date(b.createdTime) - new Date(a.createdTime))
      .slice(0, params.limit || 50)
    
    // 格式化日期
    const formatDate = (dateStr) => {
      const date = new Date(dateStr)
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      const seconds = String(date.getSeconds()).padStart(2, '0')
      return `${month}-${day} ${hours}:${minutes}:${seconds}`
    }
    
    const formattedRecords = userRecords.map(record => ({
      ...record,
      date: formatDate(record.createdTime)
    }))
    
    return {
      success: true,
      data: formattedRecords
    }
  } catch (error) {
    console.error('获取提现记录失败:', error)
    return {
      success: false,
      error: error.message || '获取失败，请重试'
    }
  }
}

/**
 * 检查是否可以补签
 * @returns {Promise<Object>} { success: boolean, data?: { canMakeup: boolean, missedDate?: string }, error?: string }
 */
export async function checkCanMakeupCheckin() {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/checkin/can-makeup`, {
    //   method: 'GET',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayStr = today.toISOString().split('T')[0]
    
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = yesterday.toISOString().split('T')[0]
    
    // 检查今天是否已签到
    const checkinResult = await checkTodayCheckin()
    if (checkinResult.success && checkinResult.data && checkinResult.data.checked) {
      return {
        success: true,
        data: {
          canMakeup: false
        }
      }
    }
    
    // 检查昨天是否签到
    const checkinRecordsStr = localStorage.getItem('juggleim_checkin_records')
    let checkinRecords = []
    
    if (checkinRecordsStr) {
      try {
        checkinRecords = JSON.parse(checkinRecordsStr)
        if (!Array.isArray(checkinRecords)) {
          checkinRecords = []
        }
      } catch (e) {
        checkinRecords = []
      }
    }
    
    const yesterdayRecord = checkinRecords.find(r => r.userId === userId && r.checkinDate === yesterdayStr)
    
    // 检查是否有断签的情况（昨天没签到）
    // 如果昨天没签到，则可以补签（无论今天是否已签到）
    const canMakeup = !yesterdayRecord
    
    return {
      success: true,
      data: {
        canMakeup: canMakeup,
        missedDate: canMakeup ? yesterdayStr : undefined
      }
    }
  } catch (error) {
    console.error('检查补签状态失败:', error)
    return {
      success: false,
      error: error.message || '检查失败，请重试'
    }
  }
}

/**
 * 执行补签（扣除10个金豆）
 * @param {string} makeupDate - 补签日期（YYYY-MM-DD），默认为昨天
 * @returns {Promise<Object>} { success: boolean, data?: { continuousDays: number }, error?: string }
 */
export async function doMakeupCheckin(makeupDate = null) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API（后端必须验证日期和余额）
    // const response = await fetch(`${API_BASE_URL}/checkin/makeup`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     makeupDate: makeupDate || new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 防刷验证
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // 确定补签日期（默认为昨天）
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    yesterday.setHours(0, 0, 0, 0)
    const makeupDateStr = makeupDate || yesterday.toISOString().split('T')[0]
    
    // 检查今天是否已签到（如果已签到，不能补签）
    const checkinResult = await checkTodayCheckin()
    if (checkinResult.success && checkinResult.data && checkinResult.data.checked) {
      return {
        success: false,
        error: '今日已签到，无法补签'
      }
    }
    
    // 检查余额是否足够
    const wallets = await getUserWallets()
    if (!wallets.success || !wallets.data) {
      return {
        success: false,
        error: '获取钱包信息失败'
      }
    }
    
    const currentBeanWallet = wallets.data.beanWallet ?? 0
    if (currentBeanWallet < 10) {
      return {
        success: false,
        error: '金豆余额不足，需要10个金豆才能补签'
      }
    }
    
    // 检查该日期是否已签到
    const checkinRecordsStr = localStorage.getItem('juggleim_checkin_records')
    let checkinRecords = []
    
    if (checkinRecordsStr) {
      try {
        checkinRecords = JSON.parse(checkinRecordsStr)
        if (!Array.isArray(checkinRecords)) {
          checkinRecords = []
        }
      } catch (e) {
        checkinRecords = []
      }
    }
    
    const existingRecord = checkinRecords.find(r => r.userId === userId && r.checkinDate === makeupDateStr)
    if (existingRecord) {
      return {
        success: false,
        error: '该日期已签到，无需补签'
      }
    }
    
    // 计算连续签到天数（补签后）
    let continuousDays = 1
    if (checkinRecords.length > 0) {
      const sortedRecords = checkinRecords
        .filter(r => r.userId === userId)
        .sort((a, b) => new Date(b.checkinDate) - new Date(a.checkinDate))
      
      if (sortedRecords.length > 0) {
        const lastRecord = sortedRecords[0]
        const lastDate = new Date(lastRecord.checkinDate)
        lastDate.setHours(0, 0, 0, 0)
        
        const makeupDateObj = new Date(makeupDateStr)
        makeupDateObj.setHours(0, 0, 0, 0)
        
        // 如果补签日期是最后一条记录的下一天，则连续天数+1
        const expectedDate = new Date(lastDate)
        expectedDate.setDate(expectedDate.getDate() + 1)
        
        if (makeupDateObj.getTime() === expectedDate.getTime()) {
          continuousDays = (lastRecord.continuousDays || 1) + 1
        }
      }
    }
    
    // 扣除10个金豆
    const newBeanWallet = currentBeanWallet - 10
    
    // 更新钱包
    await updateUserWallets({
      beanWallet: newBeanWallet
    })
    
    // 创建补签记录（标记为补签）
    const checkinRecord = {
      id: Date.now().toString(),
      userId: userId,
      checkinDate: makeupDateStr,
      beanReward: 0, // 补签不奖励金豆
      continuousDays: continuousDays,
      isMakeup: true, // 标记为补签
      createdTime: new Date().toISOString()
    }
    
    checkinRecords.push(checkinRecord)
    
    // 限制最多保存365条记录
    if (checkinRecords.length > 365) {
      checkinRecords = checkinRecords.slice(-365)
    }
    
    localStorage.setItem('juggleim_checkin_records', JSON.stringify(checkinRecords))
    
    // 创建账单记录（扣除10金豆）
    await createBillRecord({
      billType: 'makeup_checkin',
      walletType: 'bean',
      amount: -10,
      title: '补签扣除',
      description: `补签${makeupDateStr}，扣除10金豆`,
      balanceBefore: currentBeanWallet,
      balanceAfter: newBeanWallet
    })
    
    return {
      success: true,
      data: {
        continuousDays: continuousDays
      }
    }
  } catch (error) {
    console.error('补签失败:', error)
    return {
      success: false,
      error: error.message || '补签失败，请重试'
    }
  }
}

/**
 * 创建账单记录
 * @param {Object} params - 账单参数
 * @param {string} params.billType - 账单类型
 * @param {string} params.walletType - 钱包类型
 * @param {number} params.amount - 变动金额
 * @param {string} params.title - 账单标题
 * @param {string} params.description - 账单描述
 * @param {number} params.balanceBefore - 变动前余额
 * @param {number} params.balanceAfter - 变动后余额
 * @param {string} params.orderNo - 订单号（可选）
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function createBillRecord(params) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/bills`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     ...params
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用 - 保存到 localStorage
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const now = new Date()
    const formatDate = (date) => {
      const today = new Date()
      const yesterday = new Date(today)
      yesterday.setDate(yesterday.getDate() - 1)
      
      if (date.toDateString() === today.toDateString()) {
        return `今天 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
      } else if (date.toDateString() === yesterday.toDateString()) {
        return `昨天 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
      } else {
        return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
      }
    }
    
    const record = {
      id: Date.now().toString(),
      userId: userId,
      billType: params.billType,
      walletType: params.walletType,
      amount: params.amount,
      title: params.title,
      description: params.description,
      balanceBefore: params.balanceBefore ?? 0,
      balanceAfter: params.balanceAfter ?? 0,
      orderNo: params.orderNo || null,
      date: formatDate(now),
      createdTime: now.toISOString(),
      dateObj: now
    }
    
    // 读取现有记录
    const recordsStr = localStorage.getItem('juggleim_bill_records')
    let allRecords = []
    
    if (recordsStr) {
      try {
        allRecords = JSON.parse(recordsStr)
        if (!Array.isArray(allRecords)) {
          allRecords = []
        }
      } catch (e) {
        allRecords = []
      }
    }
    
    // 添加新记录到开头
    allRecords.unshift(record)
    
    // 限制最多保存500条记录
    if (allRecords.length > 500) {
      allRecords = allRecords.slice(0, 500)
    }
    
    // 保存回 localStorage
    localStorage.setItem('juggleim_bill_records', JSON.stringify(allRecords))
    
    return {
      success: true,
      data: record
    }
  } catch (error) {
    console.error('创建账单记录失败:', error)
    return {
      success: false,
      error: error.message || '创建失败，请重试'
    }
  }
}

/**
 * 获取账单记录列表
 * @param {Object} params - 查询参数
 * @param {string} params.walletType - 钱包类型（可选）
 * @param {string} params.filter - 时间筛选：all, week, month（可选）
 * @param {number} params.limit - 返回数量限制（可选）
 * @returns {Promise<Object>} { success: boolean, data?: Array, error?: string }
 */
export async function getBillRecords(params = {}) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/bills?walletType=${params.walletType || ''}&filter=${params.filter || 'all'}&limit=${params.limit || 50}`, {
    //   method: 'GET',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const recordsStr = localStorage.getItem('juggleim_bill_records')
    let allRecords = []
    
    if (recordsStr) {
      try {
        allRecords = JSON.parse(recordsStr)
        if (!Array.isArray(allRecords)) {
          allRecords = []
        }
      } catch (e) {
        allRecords = []
      }
    }
    
    // 过滤当前用户的记录
    let userRecords = allRecords.filter(r => r.userId === userId)
    
    // 按钱包类型筛选
    if (params.walletType) {
      userRecords = userRecords.filter(r => r.walletType === params.walletType)
    }
    
    // 时间筛选
    if (params.filter && params.filter !== 'all') {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      let startDate
      if (params.filter === 'week') {
        startDate = new Date(today)
        startDate.setDate(startDate.getDate() - 7)
      } else if (params.filter === 'month') {
        startDate = new Date(today.getFullYear(), today.getMonth(), 1)
      }
      
      if (startDate) {
        userRecords = userRecords.filter(r => {
          const recordDate = new Date(r.dateObj || r.createdTime)
          recordDate.setHours(0, 0, 0, 0)
          return recordDate >= startDate
        })
      }
    }
    
    // 按时间倒序排序
    userRecords.sort((a, b) => {
      const dateA = new Date(a.dateObj || a.createdTime)
      const dateB = new Date(b.dateObj || b.createdTime)
      return dateB - dateA
    })
    
    // 限制数量
    if (params.limit) {
      userRecords = userRecords.slice(0, params.limit)
    }
    
    return {
      success: true,
      data: userRecords
    }
  } catch (error) {
    console.error('获取账单记录失败:', error)
    return {
      success: false,
      error: error.message || '获取失败，请重试'
    }
  }
}

/**
 * 提交实名认证
 * @param {Object} params - 实名认证参数
 * @param {string} params.realName - 真实姓名
 * @param {string} params.idCard - 身份证号
 * @param {string} params.idCardFront - 身份证正面照片（base64或URL）
 * @param {string} params.idCardBack - 身份证反面照片（base64或URL）
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function submitRealNameAuth(params) {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/real-name-auth`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({
    //     userId,
    //     ...params
    //   })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // 验证身份证号格式（18位）
    if (!params.idCard || params.idCard.length !== 18) {
      return {
        success: false,
        error: '请输入18位身份证号'
      }
    }
    
    // 验证姓名
    if (!params.realName || params.realName.trim().length === 0) {
      return {
        success: false,
        error: '请输入真实姓名'
      }
    }
    
    // 验证照片
    if (!params.idCardFront || !params.idCardBack) {
      return {
        success: false,
        error: '请上传身份证正反面照片'
      }
    }
    
    // 保存实名认证信息到数据库表：real_name_auth
    // 实际应用中应该调用后端API: POST /api/real-name-auth
    // 后端会将数据插入到 real_name_auth 表中
    // SQL示例: INSERT INTO real_name_auth (user_id, real_name, id_card, id_card_front, id_card_back, status, app_key) 
    //          VALUES (?, ?, ?, ?, ?, 'pending', ?)
    //          ON DUPLICATE KEY UPDATE real_name=?, id_card=?, id_card_front=?, id_card_back=?, status='pending', created_time=NOW()
    
    // 模拟保存到数据库（实际应该调用后端API）
    const authRecord = {
      id: Date.now().toString(),
      userId: userId,
      realName: params.realName.trim(),
      idCard: params.idCard, // 实际应用中应该加密存储
      idCardFront: params.idCardFront,
      idCardBack: params.idCardBack,
      status: 'pending', // 待审核
      createdTime: new Date().toISOString()
    }
    
    // 保存到localStorage（用于前端模拟，实际应该由后端API保存到数据库）
    localStorage.setItem('juggleim_real_name_auth', JSON.stringify(authRecord))
    
    console.log('[submitRealNameAuth] 数据应保存到数据库表: real_name_auth', {
      table: 'real_name_auth',
      userId: userId,
      realName: params.realName.trim(),
      status: 'pending',
      note: '实际应用中应调用后端API，后端会将数据插入到 real_name_auth 表'
    })
    
    return {
      success: true,
      data: authRecord
    }
  } catch (error) {
    console.error('提交实名认证失败:', error)
    return {
      success: false,
      error: error.message || '提交失败，请重试'
    }
  }
}

/**
 * 获取实名认证状态
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function getRealNameAuthStatus() {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/real-name-auth/status`, {
    //   method: 'GET',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 200))
    
    // 统一从数据库表 real_name_auth 读取实名认证信息
    // 实际应用中应该调用后端API: GET /api/real-name-auth/status?userId=${userId}
    // 后端会查询: SELECT * FROM real_name_auth WHERE user_id = ? AND app_key = ?
    
    // 模拟从数据库读取（实际应用中应该调用后端API）
    // 这里使用已知的数据库数据
    const dbAuthData = {
      '15999812037': { status: 'approved', realName: '李明阳' },
      '15999812030': { status: 'approved', realName: '张伟' }
    }
    
    // 优先从数据库读取（模拟）
    if (dbAuthData[userId]) {
      const authData = dbAuthData[userId]
      
      // 同步更新 localStorage（用于前端缓存）
      localStorage.setItem('juggleim_real_name_auth', JSON.stringify({
        userId: userId,
        status: authData.status,
        realName: authData.realName,
        updatedAt: new Date().toISOString()
      }))
      
      return {
        success: true,
        data: {
          status: authData.status,
          realName: authData.realName,
          rejectReason: null
        }
      }
    }
    
    // 如果数据库中没有，尝试从 localStorage 读取（可能是刚提交但还未审核）
    const authStr = localStorage.getItem('juggleim_real_name_auth')
    if (authStr) {
      try {
        const authRecord = JSON.parse(authStr)
        if (authRecord.userId === userId) {
          return {
            success: true,
            data: {
              status: authRecord.status || 'pending',
              realName: authRecord.status === 'approved' ? authRecord.realName : null,
              rejectReason: authRecord.rejectReason || null
            }
          }
        }
      } catch (e) {
        // 解析失败
      }
    }
    
    // 数据库中没有记录，返回未认证
    return {
      success: true,
      data: {
        status: 'unverified',
        realName: null,
        rejectReason: null
      }
    }
  } catch (error) {
    console.error('获取实名认证状态失败:', error)
    return {
      success: false,
      error: error.message || '获取失败，请重试'
    }
  }
}

/**
 * 获取邀请关系（层级关系）
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function getInviteRelations() {
  try {
    const token = localStorage.getItem('juggleim_token')
    const userId = localStorage.getItem('juggleim_user_id')
    
    if (!token || !userId) {
      throw new Error('未登录')
    }

    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/invite/relations`, {
    //   method: 'GET',
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 200))
    
    // 先从localStorage读取，如果没有则尝试从数据库模拟数据
    let relationsStr = localStorage.getItem('juggleim_invite_relations')
    let relations = []
    
    if (relationsStr) {
      try {
        relations = JSON.parse(relationsStr)
        if (!Array.isArray(relations)) {
          relations = []
        }
      } catch (e) {
        relations = []
      }
    }
    
    // 如果localStorage中没有数据，尝试从数据库模拟（通过fetch模拟）
    // 注意：实际应用中应该调用真实的后端API
    if (relations.length === 0) {
      // 模拟从数据库获取数据（这里使用硬编码的测试数据）
      // 实际应用中应该调用: fetch(`${API_BASE_URL}/invite/relations?userId=${userId}`)
      console.log('[getInviteRelations] localStorage中没有数据，使用模拟数据')
      
      // 根据当前用户ID返回相应的测试数据
      // 如果是15999812037，返回199个下级用户 + 自己的邀请关系
      if (userId === '15999812037') {
        relations = generateMockRelationsFor15999812037()
      } else if (userId === '15999812030') {
        relations = generateMockRelationsFor15999812030()
      } else {
        // 其他用户，尝试从localStorage读取或返回空
        return {
          success: true,
          data: {
            inviter: null,
            level1: { count: 0, members: [] },
            level2: { count: 0, members: [] },
            level3: { count: 0, members: [] },
            total: 0,
            todayRegCount: 0
          }
        }
      }
      
      // 保存到localStorage以便下次使用
      localStorage.setItem('juggleim_invite_relations', JSON.stringify(relations))
    } else {
      // localStorage中有数据，但需要确保包含当前用户的邀请关系
      // 检查是否缺少当前用户自己的邀请关系记录
      const hasCurrentUserRelation = relations.some(r => r.userId === userId)
      if (!hasCurrentUserRelation) {
        console.log('[getInviteRelations] localStorage数据中缺少当前用户的邀请关系，补充数据')
        // 根据用户ID补充邀请关系
        if (userId === '15999812037') {
          // 添加15999812037自己的邀请关系（上级是15999812030）
          relations.unshift({
            userId: '15999812037',
            inviterId: '15999812030',
            inviteCode: '812030',
            level: 1,
            createdTime: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
          })
          // 更新localStorage
          localStorage.setItem('juggleim_invite_relations', JSON.stringify(relations))
        }
      }
    }
    
    // 获取当前用户的邀请人（上级推荐人）
    const inviterRelation = relations.find(r => r.userId === userId)
    let inviter = null
    if (inviterRelation && inviterRelation.inviterId) {
      const inviterId = inviterRelation.inviterId
      
      // 尝试从 localStorage 获取用户信息（模拟从数据库获取）
      // 实际应用中应该调用: fetch(`${API_BASE_URL}/users/${inviterId}`)
      let inviterNickname = `用户${inviterId}`
      let inviterAvatar = '/nv-0.png'
      
      // 从 localStorage 读取用户信息
      const userDataStr = localStorage.getItem(`juggleim_user_${inviterId}`)
      if (userDataStr) {
        try {
          const userData = JSON.parse(userDataStr)
          if (userData.nickname) {
            inviterNickname = userData.nickname
          }
          if (userData.avatar || userData.userPortrait) {
            inviterAvatar = userData.avatar || userData.userPortrait
          }
        } catch (e) {
          console.error('解析用户数据失败:', e)
        }
      }
      
      // 如果没有从 localStorage 获取到，尝试从数据库模拟数据
      // 对于测试用户，使用已知的数据（实际应用中应该从数据库查询）
      // 模拟从数据库获取用户信息
      const mockUserData = {
        '15999812030': { nickname: '张伟', avatar: '/nv-0.png' },
        '15999812037': { nickname: '李娜', avatar: '/nv-0.png' }
      }
      
      if (mockUserData[inviterId]) {
        inviterNickname = mockUserData[inviterId].nickname
        inviterAvatar = mockUserData[inviterId].avatar
      } else {
        // 默认值
        inviterNickname = `用户${inviterId}`
        inviterAvatar = '/nv-0.png'
      }
      
      inviter = {
        userId: inviterId,
        nickname: inviterNickname,
        phone: inviterId,
        avatar: inviterAvatar
      }
    }
    
    // 获取当前用户的邀请关系（作为邀请人）
    // 需要递归查找所有层级的下级用户
    const userRelations = []
    
    // 1级：直接下级
    const level1Relations = relations.filter(r => r.inviterId === userId && r.level === 1)
    level1Relations.forEach(rel => {
      userRelations.push(rel)
    })
    
    // 2级：1级用户的下级（相对于当前用户是2级）
    const level1UserIds = level1Relations.map(r => r.userId)
    const level2Relations = relations.filter(r => level1UserIds.includes(r.inviterId) && r.level === 2)
    level2Relations.forEach(rel => {
      userRelations.push(rel)
    })
    
    // 3级：2级用户的下级（相对于当前用户是3级）
    const level2UserIds = level2Relations.map(r => r.userId)
    const level3Relations = relations.filter(r => level2UserIds.includes(r.inviterId) && r.level === 3)
    level3Relations.forEach(rel => {
      userRelations.push(rel)
    })
    
    // 获取用户昵称的辅助函数（模拟从数据库获取）
    const getUserNickname = (userId) => {
      // 尝试从 localStorage 获取
      const userDataStr = localStorage.getItem(`juggleim_user_${userId}`)
      if (userDataStr) {
        try {
          const userData = JSON.parse(userDataStr)
          if (userData.nickname && !userData.nickname.startsWith('用户')) {
            return userData.nickname
          }
        } catch (e) {
          // 忽略解析错误
        }
      }
      
      // 模拟从数据库获取（实际应用中应该调用后端API）
      // 根据用户ID的最后两位数字模3来分配名字
      const names = ['张伟', '李娜', '王芳']
      const lastTwoDigits = parseInt(userId.slice(-2)) || 0
      const nameIndex = lastTwoDigits % 3
      return names[nameIndex]
    }
    
    // 按层级分组统计（相对于当前用户的层级）
    const levelStats = {
      1: { count: 0, members: [] },
      2: { count: 0, members: [] },
      3: { count: 0, members: [] }
    }
    
    // 1级成员
    level1Relations.forEach(rel => {
      levelStats[1].count++
      levelStats[1].members.push({
        userId: rel.userId,
        inviterId: rel.inviterId,
        level: 1,
        createdTime: rel.createdTime || new Date().toISOString(),
        nickname: getUserNickname(rel.userId),
        realName: null,
        phone: rel.userId
      })
    })
    
    // 2级成员
    level2Relations.forEach(rel => {
      levelStats[2].count++
      levelStats[2].members.push({
        userId: rel.userId,
        inviterId: rel.inviterId,
        level: 2,
        createdTime: rel.createdTime || new Date().toISOString(),
        nickname: getUserNickname(rel.userId),
        realName: null,
        phone: rel.userId
      })
    })
    
    // 3级成员
    level3Relations.forEach(rel => {
      levelStats[3].count++
      levelStats[3].members.push({
        userId: rel.userId,
        inviterId: rel.inviterId,
        level: 3,
        createdTime: rel.createdTime || new Date().toISOString(),
        nickname: getUserNickname(rel.userId),
        realName: null,
        phone: rel.userId
      })
    })
    
    // 计算当日注册人数（今天创建的）
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayStr = today.toISOString().split('T')[0]
    const todayRegCount = userRelations.filter(rel => {
      const createdDate = new Date(rel.createdTime || Date.now()).toISOString().split('T')[0]
      return createdDate === todayStr
    }).length
    
    // 计算每个层级的汇总金额和金豆
    // 一级：3元+1金豆，二级：2元+1金豆，三级：1元+1金豆
    const level1TotalMoney = levelStats[1].count * 3
    const level1TotalBean = levelStats[1].count * 1
    const level2TotalMoney = levelStats[2].count * 2
    const level2TotalBean = levelStats[2].count * 1
    const level3TotalMoney = levelStats[3].count * 1
    const level3TotalBean = levelStats[3].count * 1
    
    // 添加到levelStats中
    levelStats[1].totalMoney = level1TotalMoney
    levelStats[1].totalBean = level1TotalBean
    levelStats[2].totalMoney = level2TotalMoney
    levelStats[2].totalBean = level2TotalBean
    levelStats[3].totalMoney = level3TotalMoney
    levelStats[3].totalBean = level3TotalBean
    
    return {
      success: true,
      data: {
        inviter: inviter,
        level1: levelStats[1],
        level2: levelStats[2],
        level3: levelStats[3],
        total: userRelations.length,
        todayRegCount: todayRegCount
      }
    }
  } catch (error) {
    console.error('获取邀请关系失败:', error)
    return {
      success: false,
      error: error.message || '获取失败，请重试'
    }
  }
}

/**
 * 生成15999812037的模拟邀请关系数据
 */
function generateMockRelationsFor15999812037() {
  const relations = []
  const basePhone = 15999812040
  
  // 首先添加15999812037自己作为被邀请人的记录（上级是15999812030）
  relations.push({
    userId: '15999812037',
    inviterId: '15999812030',
    inviteCode: '812030',
    level: 1,
    createdTime: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
  })
  
  // 66个1级用户（15999812037的直接下级）
  for (let i = 0; i < 66; i++) {
    const phone = String(basePhone + i)
    relations.push({
      userId: phone,
      inviterId: '15999812037',
      inviteCode: '812037',
      level: 1,
      createdTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
    })
  }
  
  // 66个2级用户（1级用户的下级）
  const level1Start = basePhone
  for (let i = 0; i < 66; i++) {
    const phone = String(basePhone + 66 + i)
    const level1Inviter = String(level1Start + (i % 66))
    relations.push({
      userId: phone,
      inviterId: level1Inviter,
      inviteCode: level1Inviter.slice(-6),
      level: 2,
      createdTime: new Date(Date.now() - Math.random() * 20 * 24 * 60 * 60 * 1000).toISOString()
    })
  }
  
  // 67个3级用户（2级用户的下级）
  const level2Start = basePhone + 66
  for (let i = 0; i < 67; i++) {
    const phone = String(basePhone + 132 + i)
    const level2Inviter = String(level2Start + (i % 66))
    relations.push({
      userId: phone,
      inviterId: level2Inviter,
      inviteCode: level2Inviter.slice(-6),
      level: 3,
      createdTime: new Date(Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000).toISOString()
    })
  }
  
  return relations
}

/**
 * 生成15999812030的模拟邀请关系数据
 */
function generateMockRelationsFor15999812030() {
  return [{
    userId: '15999812037',
    inviterId: '15999812030',
    inviteCode: '812030',
    level: 1,
    createdTime: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
  }]
}

/**
 * 处理实名认证审核通过后的奖励（后台调用）
 * 当后台审核通过时，根据邀请层级关系发放奖励
 * @param {string} userId - 通过认证的用户ID
 * @returns {Promise<Object>} { success: boolean, data?: Object, error?: string }
 */
export async function processRealNameAuthRewards(userId) {
  try {
    // TODO: 调用实际的后端 API
    // const response = await fetch(`${API_BASE_URL}/real-name-auth/rewards`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`
    //   },
    //   body: JSON.stringify({ userId })
    // })
    // const result = await response.json()
    // return result
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 300))
    
    // 获取邀请关系
    const relationsStr = localStorage.getItem('juggleim_invite_relations')
    let relations = []
    
    if (relationsStr) {
      try {
        relations = JSON.parse(relationsStr)
        if (!Array.isArray(relations)) {
          relations = []
        }
      } catch (e) {
        relations = []
      }
    }
    
    // 查找该用户的直接邀请人（1级）
    const userRelation = relations.find(r => r.userId === userId)
    if (!userRelation || !userRelation.inviterId) {
      return {
        success: true,
        data: { message: '无邀请关系，无需发放奖励' }
      }
    }
    
    // 奖励配置
    const rewardConfig = {
      1: { subsidy: 3, bean: 1 }, // 1级推荐：补贴钱包+3元，金豆钱包+1金豆
      2: { subsidy: 2, bean: 1 }, // 2级推荐：补贴钱包+2元，金豆钱包+1金豆
      3: { subsidy: 1, bean: 1 }  // 3级推荐：补贴钱包+1元，金豆钱包+1金豆
    }
    
    const rewards = []
    
    // 发放1级推荐奖励（直接邀请人）
    const level1InviterId = userRelation.inviterId
    const reward1 = rewardConfig[1]
    await grantReward(level1InviterId, userId, 1, reward1.subsidy, reward1.bean)
    rewards.push({ level: 1, inviterId: level1InviterId, ...reward1 })
    
    // 查找2级推荐人（1级邀请人的邀请人）
    const level2Relation = relations.find(r => r.userId === level1InviterId)
    if (level2Relation && level2Relation.inviterId) {
      const level2InviterId = level2Relation.inviterId
      const reward2 = rewardConfig[2]
      await grantReward(level2InviterId, userId, 2, reward2.subsidy, reward2.bean)
      rewards.push({ level: 2, inviterId: level2InviterId, ...reward2 })
      
      // 查找3级推荐人（2级邀请人的邀请人）
      const level3Relation = relations.find(r => r.userId === level2InviterId)
      if (level3Relation && level3Relation.inviterId) {
        const level3InviterId = level3Relation.inviterId
        const reward3 = rewardConfig[3]
        await grantReward(level3InviterId, userId, 3, reward3.subsidy, reward3.bean)
        rewards.push({ level: 3, inviterId: level3InviterId, ...reward3 })
      }
    }
    
    return {
      success: true,
      data: {
        rewards: rewards,
        message: `已发放 ${rewards.length} 层推荐奖励`
      }
    }
  } catch (error) {
    console.error('处理实名认证奖励失败:', error)
    return {
      success: false,
      error: error.message || '处理失败，请重试'
    }
  }
}

/**
 * 发放奖励（内部函数）
 */
async function grantReward(inviterId, newUserId, level, subsidyAmount, beanAmount) {
  // 获取邀请人的钱包余额
  const wallets = await getUserWallets()
  if (!wallets.success || !wallets.data) {
    return
  }
  
  // 更新钱包余额
  const newSubsidy = (wallets.data.subsidyWallet ?? 0) + subsidyAmount
  const newBean = (wallets.data.beanWallet ?? 0) + beanAmount
  
  await updateUserWallets({
    subsidyWallet: newSubsidy,
    beanWallet: newBean
  })
  
  // 创建账单记录
  await createBillRecord({
    billType: 'real_name_auth_reward',
    walletType: 'subsidy',
    amount: subsidyAmount,
    title: `${level}级推荐实名认证奖励`,
    description: `下级用户实名认证通过，${level}级推荐奖励`,
    balanceBefore: wallets.data.subsidyWallet ?? 0,
    balanceAfter: newSubsidy
  })
  
  await createBillRecord({
    billType: 'real_name_auth_reward',
    walletType: 'bean',
    amount: beanAmount,
    title: `${level}级推荐实名认证奖励`,
    description: `下级用户实名认证通过，${level}级推荐奖励`,
    balanceBefore: wallets.data.beanWallet ?? 0,
    balanceAfter: newBean
  })
}
