#!/bin/sh

# 打印调试信息
set -x

echo "Starting Nginx and Node.js server..."

# 检查目录和文件是否存在
echo "Checking backend directory structure..."
ls -la /app/backend/
ls -la /app/backend/dist/

# 启动Nginx
echo "Starting Nginx..."
nginx -g "daemon off;" &

# 等待Nginx启动
sleep 2

# 检查Nginx是否运行
ps aux | grep nginx

# 启动Node.js后端
echo "Starting Node.js backend..."
cd /app/backend && node dist/index.js