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
