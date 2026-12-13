#!/bin/bash

# JuggleIM 管理后台启动脚本

echo "=========================================="
echo "JuggleIM 管理后台启动脚本"
echo "=========================================="
echo ""

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 请在 admin-web-coreui 目录下运行此脚本"
    exit 1
fi

# 检查 node_modules 是否存在
if [ ! -d "node_modules" ]; then
    echo "📦 正在安装依赖..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
    echo "✅ 依赖安装完成"
fi

# 检查端口是否被占用
if lsof -Pi :5174 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  端口 5174 已被占用"
    echo "正在尝试停止现有进程..."
    lsof -ti:5174 | xargs kill -9 2>/dev/null
    sleep 2
fi

echo ""
echo "🚀 启动开发服务器..."
echo "访问地址: http://localhost:5174"
echo "登录页面: http://localhost:5174/#/pages/login"
echo ""
echo "按 Ctrl+C 停止服务器"
echo "=========================================="
echo ""

# 启动开发服务器
npm run dev

