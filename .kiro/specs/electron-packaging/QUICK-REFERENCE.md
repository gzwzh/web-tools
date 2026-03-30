# Electron 打包快速参考

## 一键打包

```bash
npm run pack
```

这是最常用的命令，会自动完成所有步骤。

---

## 常用命令

### 开发相关

```bash
# 启动开发服务器
npm run dev

# 构建前端（不打包）
npm run build:frontend
```

### 打包相关

```bash
# 完整打包流程（推荐）
npm run pack

# 预构建（前端+后端+文件复制）
npm run prebuild

# 仅执行 electron-builder
npm run build:electron

# 打包为目录（用于快速测试）
npm run pack:dir
```

### 清理相关

```bash
# Windows
rmdir /s /q electron\dist
rmdir /s /q dist-electron

# Linux/Mac
rm -rf electron/dist
rm -rf dist-electron
```

---

## 打包输出

打包完成后，文件位于 `dist-electron/` 目录：

```
dist-electron/
├── 全能站长工具 Setup 1.0.1.exe    # 安装程序
├── 全能站长工具 1.0.1.exe           # 便携版
└── win-unpacked/                    # 未打包目录（用于调试）
```

---

## 快速故障排查

### 问题：打包失败

```bash
# 1. 清理旧文件
rmdir /s /q electron\dist
rmdir /s /q dist-electron

# 2. 重新安装依赖
npm install

# 3. 重新打包
npm run pack
```

### 问题：应用无法启动

```bash
# 1. 使用目录模式打包
npm run pack:dir

# 2. 运行未打包版本
cd dist-electron\win-unpacked
全能站长工具.exe

# 3. 查看日志
type %APPDATA%\kunqiong-webtools\server.log
```

### 问题：图标显示错误

```bash
# 1. 检查图标文件
dir public\app.ico
dir electron\app.ico

# 2. 清除 Windows 图标缓存
del /f /s /q %localappdata%\IconCache.db
taskkill /f /im explorer.exe
start explorer.exe
```

---

## 配置文件位置

| 文件 | 说明 |
|------|------|
| `package.json` | electron-builder 配置 |
| `electron/package.json` | Electron 应用配置 |
| `electron/main.js` | 主进程入口 |
| `scripts/prebuild.cjs` | 预构建脚本 |

---

## 重要路径

### 开发环境

```javascript
// 前端静态文件
electron/dist/

// 后端服务器
electron/server/index.js

// 应用图标
electron/app.ico
```

### 生产环境

```javascript
// 前端静态文件
process.resourcesPath/dist/

// 后端服务器
process.resourcesPath/app.asar.unpacked/server/index.js

// 应用图标
process.resourcesPath/app.ico
```

---

## 测试清单

打包前快速检查：

- [ ] `npm install` 已执行
- [ ] `public/app.ico` 存在
- [ ] `npm run build:frontend` 成功
- [ ] `npm run prebuild` 成功
- [ ] `npm run pack:dir` 成功
- [ ] 未打包版本可运行
- [ ] `npm run pack` 成功
- [ ] 安装程序可运行
- [ ] 便携版可运行

---

## 获取帮助

详细文档：`.kiro/specs/electron-packaging/PACKAGING-GUIDE.md`

常见问题：查看 PACKAGING-GUIDE.md 的"常见问题与解决方案"章节
