#!/bin/bash

# 数据库初始化脚本
# MySQL 配置
MYSQL_USER="root"
MYSQL_PASSWORD="Aa123456.."
DB_NAME="im_db"

echo "=========================================="
echo "  初始化 JuggleIM 数据库"
echo "=========================================="
echo ""

# 创建数据库
echo "步骤 1: 创建数据库..."
mysql -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" -e "CREATE DATABASE IF NOT EXISTS $DB_NAME CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✓ 数据库创建成功: $DB_NAME"
else
    echo "✗ 数据库创建失败，请检查 MySQL 连接"
    exit 1
fi

# 导入表结构
echo ""
echo "步骤 2: 导入表结构..."
mysql -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" "$DB_NAME" < im-server-master/docs/jim.sql 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✓ 表结构导入成功"
else
    echo "✗ 表结构导入失败"
    exit 1
fi

# 验证表
echo ""
echo "步骤 3: 验证表..."
TABLE_COUNT=$(mysql -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" -e "USE $DB_NAME; SHOW TABLES;" 2>/dev/null | wc -l | tr -d ' ')

if [ "$TABLE_COUNT" -gt 1 ]; then
    echo "✓ 发现 $((TABLE_COUNT - 1)) 个表"
    echo ""
    echo "主要表列表:"
    mysql -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" -e "USE $DB_NAME; SHOW TABLES;" 2>/dev/null | head -10
else
    echo "✗ 表数量异常"
    exit 1
fi

# 配置连接地址
echo ""
echo "步骤 4: 配置连接地址..."
mysql -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" "$DB_NAME" <<EOF 2>/dev/null
INSERT INTO globalconfs (conf_key, conf_value) 
VALUES ('connect_address', '{"default":["ws://127.0.0.1:9003"]}')
ON DUPLICATE KEY UPDATE conf_value = '{"default":["ws://127.0.0.1:9003"]}';
EOF

if [ $? -eq 0 ]; then
    echo "✓ 连接地址配置成功"
else
    echo "⚠ 连接地址配置失败（可能已存在）"
fi

echo ""
echo "=========================================="
echo "  数据库初始化完成！"
echo "=========================================="
echo ""
echo "数据库信息:"
echo "  数据库名: $DB_NAME"
echo "  用户名: $MYSQL_USER"
echo "  连接地址: 127.0.0.1:3306"
echo ""
echo "下一步:"
echo "  1. 启动 im-server:"
echo "     cd im-server-master/launcher"
echo "     go run main.go"
echo ""
echo "  2. 创建应用并注册用户:"
echo "     ./quick-start.sh"
echo ""



