#!/bin/bash

# 备份脚本 - 修改设置、邀请、兑换功能
# 创建时间: $(date)

BACKUP_DIR="backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_NAME="backup_${TIMESTAMP}_修改设置邀请兑换功能"
BACKUP_PATH="${BACKUP_DIR}/${BACKUP_NAME}"

echo "=========================================="
echo "开始备份系统..."
echo "备份名称: ${BACKUP_NAME}"
echo "备份路径: ${BACKUP_PATH}"
echo "=========================================="

# 创建备份目录
mkdir -p "${BACKUP_PATH}"

# 1. 备份前端代码
echo "正在备份前端代码..."
mkdir -p "${BACKUP_PATH}/frontend"
cp -r src "${BACKUP_PATH}/frontend/"
cp -r public "${BACKUP_PATH}/frontend/"
cp package.json "${BACKUP_PATH}/frontend/"
cp package-lock.json "${BACKUP_PATH}/frontend/"
cp vite.config.js "${BACKUP_PATH}/frontend/"
cp tailwind.config.js "${BACKUP_PATH}/frontend/"
cp postcss.config.js "${BACKUP_PATH}/frontend/"
cp index.html "${BACKUP_PATH}/frontend/"

# 2. 备份后端服务
echo "正在备份后端服务..."
mkdir -p "${BACKUP_PATH}/backend"
cp -r jugglechat-server-master "${BACKUP_PATH}/backend/"

# 3. 备份数据库迁移脚本
echo "正在备份数据库迁移脚本..."
mkdir -p "${BACKUP_PATH}/database"
if [ -f "add-wallet-fields.sql" ]; then
  cp add-wallet-fields.sql "${BACKUP_PATH}/database/"
fi
if [ -d "jugglechat-server-master/commons/dbcommons/sqls" ]; then
  cp -r jugglechat-server-master/commons/dbcommons/sqls "${BACKUP_PATH}/database/"
fi

# 4. 创建备份说明文件
cat > "${BACKUP_PATH}/README.md" << EOF
# 系统备份说明

## 备份信息
- **备份时间**: $(date '+%Y-%m-%d %H:%M:%S')
- **备份名称**: ${BACKUP_NAME}
- **备注**: 修改设置、邀请、兑换功能

## 备份内容

### 1. 前端代码 (frontend/)
- Vue.js 前端应用代码
- 包含以下主要功能：
  - 设置交易密码功能 (SetTradePasswordSub.vue)
  - 邀请好友功能 (InviteFriendSub.vue)
  - 金豆兑换功能 (BeanExchangeSub.vue)
  - 用户信息设置 (UserInfoSub.vue)
  - 个人中心页面 (Profile.vue)
  - 钱包余额显示和更新

### 2. 后端服务 (backend/)
- jugglechat-server-master 后端服务代码
- 包含数据库迁移脚本和 API 服务

### 3. 数据库迁移脚本 (database/)
- 钱包余额字段初始化脚本 (20251208.sql)
- 交易密码存储说明 (20251208_trade_password.sql)
- 兑换记录表创建脚本 (20251208_exchange_records.sql)

## 主要功能更新

### 1. 交易密码功能
- ✅ 设置交易密码页面实现
- ✅ 交易密码验证功能
- ✅ 注册时强制设置交易密码
- ✅ 金豆兑换时验证交易密码

### 2. 邀请好友功能
- ✅ 邀请海报生成
- ✅ 二维码动态生成
- ✅ 邀请链接复制功能
- ✅ 海报保存功能

### 3. 金豆兑换功能
- ✅ 金豆转余额功能
- ✅ 余额转金豆功能
- ✅ 兑换记录查看
- ✅ 兑换明细显示
- ✅ 数据库记录存储

### 4. 钱包功能
- ✅ 补贴钱包余额显示
- ✅ 金豆钱包余额显示
- ✅ 薪资钱包余额显示
- ✅ 钱包余额从数据库加载
- ✅ 钱包余额更新功能

## 数据库变更

### 用户表扩展 (userexts)
- subsidy_wallet: 补贴钱包余额
- bean_wallet: 金豆钱包余额
- salary_wallet: 薪资钱包余额
- trade_password: 交易密码（加密存储）

### 兑换记录表 (exchange_records)
- 存储所有兑换交易记录
- 包含兑换前后余额变化
- 支持按用户和时间查询

## 恢复说明

1. 恢复前端代码：
   \`\`\`bash
   cp -r frontend/src/* /path/to/project/src/
   cp -r frontend/public/* /path/to/project/public/
   cp frontend/package.json /path/to/project/
   \`\`\`

2. 恢复后端代码：
   \`\`\`bash
   cp -r backend/jugglechat-server-master/* /path/to/backend/
   \`\`\`

3. 执行数据库迁移：
   \`\`\`bash
   # 数据库迁移脚本会自动执行
   # 确保后端服务重启以执行迁移
   \`\`\`

## 注意事项

- 备份不包含 node_modules 和 dist 目录
- 备份不包含数据库数据，仅包含结构变更脚本
- 恢复时需要重新安装依赖: \`npm install\`
- 恢复后需要重新编译前端: \`npm run build\`

EOF

# 5. 创建文件清单
echo "正在生成文件清单..."
find "${BACKUP_PATH}" -type f > "${BACKUP_PATH}/file_list.txt" 2>/dev/null

# 6. 计算备份大小
BACKUP_SIZE=$(du -sh "${BACKUP_PATH}" | cut -f1)
FILE_COUNT=$(find "${BACKUP_PATH}" -type f | wc -l | tr -d ' ')

echo "=========================================="
echo "备份完成！"
echo "备份路径: ${BACKUP_PATH}"
echo "备份大小: ${BACKUP_SIZE}"
echo "文件数量: ${FILE_COUNT}"
echo "=========================================="

# 7. 创建压缩包（可选）
echo "是否创建压缩包? (y/n)"
read -t 5 CREATE_ZIP || CREATE_ZIP="y"
if [ "$CREATE_ZIP" = "y" ] || [ "$CREATE_ZIP" = "Y" ]; then
  echo "正在创建压缩包..."
  cd "${BACKUP_DIR}"
  tar -czf "${BACKUP_NAME}.tar.gz" "${BACKUP_NAME}"
  ZIP_SIZE=$(du -sh "${BACKUP_NAME}.tar.gz" | cut -f1)
  echo "压缩包已创建: ${BACKUP_DIR}/${BACKUP_NAME}.tar.gz"
  echo "压缩包大小: ${ZIP_SIZE}"
fi

echo "备份完成！"

