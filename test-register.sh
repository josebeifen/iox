#!/bin/bash

# 测试用户注册脚本

APP_KEY="testapp"
# 从数据库获取 app_secret，或手动设置
APP_SECRET="${1:-pVeB1w0lM1EEw6qn}"
SERVER_URL="http://127.0.0.1:9001"

# 生成签名参数
NONCE=$(openssl rand -hex 8)
TIMESTAMP=$(python3 -c "import time; print(int(time.time() * 1000))" 2>/dev/null || echo $(($(date +%s) * 1000)))
SIGNATURE=$(echo -n "${APP_SECRET}${NONCE}${TIMESTAMP}" | shasum -a 1 | awk '{print $1}')

echo "=== 测试用户注册 ==="
echo "App Key: $APP_KEY"
echo "Nonce: $NONCE"
echo "Timestamp: $TIMESTAMP"
echo "Signature: $SIGNATURE"
echo ""

echo "注册用户 user001..."
response=$(curl -s -X POST "$SERVER_URL/apigateway/users/register" \
  -H "Content-Type: application/json" \
  -H "appkey: $APP_KEY" \
  -H "nonce: $NONCE" \
  -H "timestamp: $TIMESTAMP" \
  -H "signature: $SIGNATURE" \
  -d '{"user_id":"user001","nickname":"用户1"}')

echo "响应: $response"
echo ""

# 提取 token
TOKEN=$(echo "$response" | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -n "$TOKEN" ]; then
    echo "✓ 注册成功！"
    echo "Token: $TOKEN"
else
    echo "✗ 注册失败"
    echo "错误信息: $response"
fi

