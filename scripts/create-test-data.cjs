const fs = require('fs')
const path = require('path')

// 生成测试用户数据
function generateTestUsers() {
  const users = []
  const inviteRelations = []
  
  // 基础手机号
  const basePhone = 15999812030
  
  // 1. 创建第一个用户：15999812030（15999812037的上级）
  const user1 = {
    userId: String(basePhone),
    phone: String(basePhone),
    password: '123456',
    nickname: `用户${basePhone}`,
    createdTime: new Date().toISOString()
  }
  users.push(user1)
  
  // 2. 创建第二个用户：15999812037（中间节点）
  const user2 = {
    userId: String(basePhone + 7),
    phone: String(basePhone + 7),
    password: '123456',
    nickname: `用户${basePhone + 7}`,
    createdTime: new Date().toISOString()
  }
  users.push(user2)
  
  // 设置 15999812030 是 15999812037 的上级（1级关系）
  inviteRelations.push({
    userId: String(basePhone + 7),
    inviterId: String(basePhone),
    inviteCode: String(basePhone).slice(-6),
    level: 1,
    createdTime: new Date().toISOString()
  })
  
  // 3. 创建199个用户作为15999812037的下级
  // 分配：约66个1级，66个2级，67个3级
  const level1Count = 66
  const level2Count = 66
  const level3Count = 67
  
  let currentPhone = basePhone + 10 // 从15999812040开始
  
  // 创建1级下级用户（直接下级）
  const level1Users = []
  for (let i = 0; i < level1Count; i++) {
    const phone = String(currentPhone + i)
    const user = {
      userId: phone,
      phone: phone,
      password: '123456',
      nickname: `用户${phone}`,
      createdTime: new Date().toISOString()
    }
    users.push(user)
    level1Users.push(user)
    
    // 设置邀请关系：15999812037 是这些用户的邀请人（1级）
    inviteRelations.push({
      userId: phone,
      inviterId: String(basePhone + 7),
      inviteCode: String(basePhone + 7).slice(-6),
      level: 1,
      createdTime: new Date().toISOString()
    })
  }
  
  currentPhone += level1Count
  
  // 创建2级下级用户（1级用户的下级）
  const level2Users = []
  for (let i = 0; i < level2Count; i++) {
    const phone = String(currentPhone + i)
    const user = {
      userId: phone,
      phone: phone,
      password: '123456',
      nickname: `用户${phone}`,
      createdTime: new Date().toISOString()
    }
    users.push(user)
    level2Users.push(user)
    
    // 设置邀请关系：随机选择一个1级用户作为邀请人（2级关系）
    const inviter = level1Users[Math.floor(Math.random() * level1Users.length)]
    inviteRelations.push({
      userId: phone,
      inviterId: inviter.userId,
      inviteCode: inviter.userId.slice(-6),
      level: 2,
      createdTime: new Date().toISOString()
    })
  }
  
  currentPhone += level2Count
  
  // 创建3级下级用户（2级用户的下级）
  for (let i = 0; i < level3Count; i++) {
    const phone = String(currentPhone + i)
    const user = {
      userId: phone,
      phone: phone,
      password: '123456',
      nickname: `用户${phone}`,
      createdTime: new Date().toISOString()
    }
    users.push(user)
    
    // 设置邀请关系：随机选择一个2级用户作为邀请人（3级关系）
    const inviter = level2Users[Math.floor(Math.random() * level2Users.length)]
    inviteRelations.push({
      userId: phone,
      inviterId: inviter.userId,
      inviteCode: inviter.userId.slice(-6),
      level: 3,
      createdTime: new Date().toISOString()
    })
  }
  
  return {
    users,
    inviteRelations,
    summary: {
      totalUsers: users.length,
      level1Count: level1Count,
      level2Count: level2Count,
      level3Count: level3Count,
      totalRelations: inviteRelations.length
    }
  }
}

// 生成SQL插入语句
function generateSQL() {
  const data = generateTestUsers()
  
  let sql = '-- 生成测试用户数据\n'
  sql += `-- 总共 ${data.users.length} 个用户\n`
  sql += `-- 15999812030 是 15999812037 的上级\n`
  sql += `-- 199个用户是15999812037的下级（66个1级，66个2级，67个3级）\n`
  sql += `-- 所有用户密码: 123456\n\n`
  
  sql += '-- 插入用户数据\n'
  sql += 'INSERT INTO `users` (`user_id`, `nickname`, `phone`, `login_pass`, `app_key`, `created_time`) VALUES\n'
  
  data.users.forEach((user, index) => {
    const passwordHash = `SHA1('${user.password}')`
    const values = `('${user.userId}', '${user.nickname}', '${user.phone}', ${passwordHash}, 'default', NOW())`
    sql += values
    if (index < data.users.length - 1) {
      sql += ',\n'
    } else {
      sql += ';\n\n'
    }
  })
  
  sql += '-- 插入邀请关系数据\n'
  sql += 'INSERT INTO `invite_relations` (`user_id`, `inviter_id`, `invite_code`, `level`, `app_key`, `created_time`) VALUES\n'
  
  data.inviteRelations.forEach((rel, index) => {
    const values = `('${rel.userId}', '${rel.inviterId}', '${rel.inviteCode}', ${rel.level}, 'default', NOW())`
    sql += values
    if (index < data.inviteRelations.length - 1) {
      sql += ',\n'
    } else {
      sql += ';\n\n'
    }
  })
  
  return sql
}

// 生成localStorage格式的数据
function generateLocalStorageData() {
  const data = generateTestUsers()
  
  // 生成用户数据（模拟localStorage存储）
  const userData = {}
  data.users.forEach(user => {
    userData[`juggleim_user_${user.userId}`] = JSON.stringify({
      userId: user.userId,
      phone: user.phone,
      password: user.password,
      nickname: user.nickname,
      createdTime: user.createdTime
    })
  })
  
  // 生成邀请关系数据
  const relationsData = {
    [`juggleim_invite_relations`]: JSON.stringify(data.inviteRelations)
  }
  
  return {
    userData,
    relationsData,
    summary: data.summary
  }
}

// 主函数
function main() {
  const projectRoot = process.cwd()
  
  // 生成SQL文件
  const sql = generateSQL()
  const sqlPath = path.join(projectRoot, 'test-data.sql')
  fs.writeFileSync(sqlPath, sql, 'utf8')
  console.log(`✅ SQL文件已生成: ${sqlPath}`)
  
  // 生成JSON文件（用于前端localStorage）
  const localStorageData = generateLocalStorageData()
  const jsonPath = path.join(projectRoot, 'test-data.json')
  fs.writeFileSync(jsonPath, JSON.stringify(localStorageData, null, 2), 'utf8')
  console.log(`✅ JSON文件已生成: ${jsonPath}`)
  
  // 打印摘要
  console.log('\n📊 数据摘要:')
  console.log(`   总用户数: ${localStorageData.summary.totalUsers}`)
  console.log(`   1级关系: ${localStorageData.summary.level1Count} 个`)
  console.log(`   2级关系: ${localStorageData.summary.level2Count} 个`)
  console.log(`   3级关系: ${localStorageData.summary.level3Count} 个`)
  console.log(`   总邀请关系: ${localStorageData.summary.totalRelations} 条`)
  console.log('\n📝 关键用户:')
  console.log(`   15999812030 (上级)`)
  console.log(`   15999812037 (中间节点，有199个下级)`)
  console.log(`   所有用户密码: 123456`)
}

// 运行
main()

