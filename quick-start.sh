#!/bin/bash

# JuggleIM 快速启动脚本
# 用于快速测试第一个消息发送

echo "=========================================="
echo "  JuggleIM 快速启动脚本"
echo "=========================================="
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 配置
APP_KEY="testapp"
APP_SECRET=""  # 需要从创建应用的响应中获取
SERVER_URL="http://127.0.0.1:9001"
ADMIN_URL="http://127.0.0.1:8090"

echo "步骤 1: 检查服务端是否运行..."
if curl -s "$ADMIN_URL" > /dev/null 2>&1; then
    echo -e "${GREEN}✓ 服务端运行正常${NC}"
else
    echo -e "${RED}✗ 服务端未运行！${NC}"
    echo "请先启动 im-server:"
    echo "  cd im-server-master/launcher"
    echo "  go run main.go"
    exit 1
fi

echo ""
echo "步骤 2: 创建应用（如果不存在）..."
echo "请输入 app_key (默认: testapp):"
read -r input_app_key
APP_KEY=${input_app_key:-testapp}

echo "创建应用: $APP_KEY"
response=$(curl -s -X POST "$ADMIN_URL/admingateway/apps/create" \
  -H "Content-Type: application/json" \
  -d "{\"app_key\":\"$APP_KEY\",\"app_name\":\"测试应用\"}")

echo "响应: $response"

# 提取 app_secret
APP_SECRET=$(echo "$response" | grep -o '"app_secret":"[^"]*' | cut -d'"' -f4)

if [ -z "$APP_SECRET" ]; then
    echo -e "${YELLOW}⚠ 应用可能已存在，尝试从数据库获取 app_secret...${NC}"
    # 尝试从数据库获取
    APP_SECRET=$(mysql -u root -p'Aa123456..' im_db -Nse "SELECT app_secret FROM apps WHERE app_key='$APP_KEY';" 2>/dev/null)
    
    if [ -z "$APP_SECRET" ]; then
        echo -e "${YELLOW}⚠ 无法从数据库获取，请输入 app_secret:${NC}"
        read -r APP_SECRET
    else
        echo -e "${GREEN}✓ 从数据库获取到 app_secret${NC}"
    fi
fi

if [ -z "$APP_SECRET" ]; then
    echo -e "${RED}✗ 无法获取 app_secret${NC}"
    exit 1
fi

echo -e "${GREEN}✓ App Key: $APP_KEY${NC}"
echo -e "${GREEN}✓ App Secret: $APP_SECRET${NC}"

echo ""
echo "步骤 3: 生成签名并注册用户..."

# 生成签名参数
NONCE=$(openssl rand -hex 8)
TIMESTAMP=$(python3 -c "import time; print(int(time.time() * 1000))" 2>/dev/null || echo $(($(date +%s) * 1000)))
SIGNATURE=$(echo -n "${APP_SECRET}${NONCE}${TIMESTAMP}" | shasum -a 1 | awk '{print $1}')

echo "注册用户 user001..."
user1_response=$(curl -s -X POST "$SERVER_URL/apigateway/users/register" \
  -H "Content-Type: application/json" \
  -H "appkey: $APP_KEY" \
  -H "nonce: $NONCE" \
  -H "timestamp: $TIMESTAMP" \
  -H "signature: $SIGNATURE" \
  -d '{"user_id":"user001","nickname":"用户1"}')

echo "响应: $user1_response"

# 提取 token
TOKEN1=$(echo "$user1_response" | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN1" ]; then
    echo -e "${RED}✗ 注册用户失败${NC}"
    echo "请检查错误信息"
    exit 1
fi

echo -e "${GREEN}✓ 用户1 Token: $TOKEN1${NC}"

# 注册第二个用户
NONCE=$(openssl rand -hex 8)
TIMESTAMP=$(python3 -c "import time; print(int(time.time() * 1000))" 2>/dev/null || echo $(($(date +%s) * 1000)))
SIGNATURE=$(echo -n "${APP_SECRET}${NONCE}${TIMESTAMP}" | shasum -a 1 | awk '{print $1}')

echo ""
echo "注册用户 user002..."
user2_response=$(curl -s -X POST "$SERVER_URL/apigateway/users/register" \
  -H "Content-Type: application/json" \
  -H "appkey: $APP_KEY" \
  -H "nonce: $NONCE" \
  -H "timestamp: $TIMESTAMP" \
  -H "signature: $SIGNATURE" \
  -d '{"user_id":"user002","nickname":"用户2"}')

echo "响应: $user2_response"

TOKEN2=$(echo "$user2_response" | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN2" ]; then
    echo -e "${RED}✗ 注册用户2失败${NC}"
    exit 1
fi

echo -e "${GREEN}✓ 用户2 Token: $TOKEN2${NC}"

echo ""
echo "=========================================="
echo "  配置完成！"
echo "=========================================="
echo ""
echo "📝 配置信息："
echo "  App Key: $APP_KEY"
echo "  App Secret: $APP_SECRET"
echo ""
echo "👤 用户1："
echo "  User ID: user001"
echo "  Token: $TOKEN1"
echo ""
echo "👤 用户2："
echo "  User ID: user002"
echo "  Token: $TOKEN2"
echo ""
echo "🚀 下一步："
echo "  1. 打开 test.html"
echo "  2. 在第一个窗口："
echo "     - 用户ID: user001"
echo "     - Token: $TOKEN1"
echo "     - 点击连接"
echo "  3. 在第二个窗口："
echo "     - 用户ID: user002"
echo "     - Token: $TOKEN2"
echo "     - 点击连接"
echo "  4. 在第一个窗口发送消息给 user002"
echo ""


