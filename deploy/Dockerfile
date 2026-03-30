# 使用轻量级 Node.js 18 镜像
FROM node:18-slim

# 设置工作目录
WORKDIR /app

# 复制打包后的单一可执行文件和静态资源
COPY server.mjs ./
COPY client ./client
# 复制 package.json (某些库可能仍需要它)
COPY package.json ./

# 即使是打包后的文件，我们也安装一下依赖，以防万一
RUN npm install --production

# 环境配置
ENV PORT=7564
ENV NODE_ENV=production

# 暴露端口
EXPOSE 7564

# 直接启动打包后的单一服务文件
CMD ["node", "server.mjs"]
