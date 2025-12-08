#!/bin/bash

# 快速检查 IM 服务是否正常运行

echo "=========================================="
echo "  IM 服务连接测试"
echo "=========================================="
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查服务端口
check_port() {
    local port=$1
    local name=$2
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1 ; then
        echo -e "${GREEN}✓ $name (端口 $port) 运行正常${NC}"
        return 0
    else
        echo -e "${RED}✗ $name (端口 $port) 未运行${NC}"
        return 1
    fi
}

# 检查 HTTP 服务
check_http() {
    local url=$1
    local name=$2
    if curl -s --connect-timeout 2 "$url" > /dev/null 2>&1; then
        echo -e "${GREEN}✓ $name 可访问${NC}"
        return 0
    else
        echo -e "${RED}✗ $name 不可访问${NC}"
        return 1
    fi
}

echo "检查服务端口..."
check_port 9001 "API Gateway"
check_port 9003 "WebSocket"
check_port 8090 "管理后台"

echo ""
echo "检查 HTTP 服务..."
check_http "http://127.0.0.1:9001" "API Gateway"
check_http "http://127.0.0.1:8090" "管理后台"

echo ""
echo "=========================================="
echo "  测试账号信息"
echo "=========================================="
echo ""
echo "用户1:"
echo "  User ID: user001"
echo "  Token: Cgd0ZXN0YXBwGiD370ENKIo7r0-lO6E64sOQ7z80qaLHzUuM2pECmH36Jg=="
echo ""
echo "用户2:"
echo "  User ID: user002"
echo "  Token: Cgd0ZXN0YXBwGiD5OxueNEdDTLUDjYoOZCjyBauTFppBcXDBb3pt8jYoOw=="
echo ""
echo "=========================================="
echo "  开始测试"
echo "=========================================="
echo ""
echo "1. 打开 test.html（在两个浏览器窗口）"
echo "2. 窗口1: 用户ID=user001, Token=上面的Token1"
echo "3. 窗口2: 用户ID=user002, Token=上面的Token2"
echo "4. 两个窗口都点击'连接'"
echo "5. 互相发送消息测试"
echo ""


