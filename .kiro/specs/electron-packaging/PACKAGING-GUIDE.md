# Electron 应用打包指南

## 目录

1. [概述](#概述)
2. [快速开始](#快速开始)
3. [打包流程详解](#打包流程详解)
4. [配置选项说明](#配置选项说明)
5. [常见问题与解决方案](#常见问题与解决方案)
6. [高级配置](#高级配置)
7. [故障排查](#故障排查)

---

## 概述

本文档详细说明了全能站长工具 Electron 应用的打包配置和流程。该应用使用 `electron-builder` 作为打包工具，支持生成 Windows 安装程序和便携版可执行文件。

### 技术栈

- **前端**: React + Vite
- **后端**: Node.js + Express
- **桌面框架**: Electron
- **打包工具**: electron-builder

### 打包产物

打包完成后会生成以下文件（位于 `dist-electron` 目录）：

- **NSIS 安装程序**: `全能站长工具 Setup 1.0.1.exe` - 标准 Windows 安装程序
- **便携版**: `全能站长工具 1.0.1.exe` - 免安装可执行文件
- **未打包目录**: `win-unpacked/` - 用于调试的完整应用目录

---

## 快速开始

### 前置要求

- Node.js 16+ 
- npm 或 yarn
- Windows 操作系统（用于打包 Windows 应用）

### 一键打包

```bash
# 完整打包流程（推荐）
npm run pack
```

这个命令会自动执行：
1. 清理旧的构建产物
2. 构建前端应用
3. 构建后端服务器
4. 复制必要文件
5. 使用 electron-builder 打包

### 分步执行

如果需要分步执行或调试，可以使用以下命令：

```bash
# 1. 预构建（前端+后端+文件复制）
npm run prebuild

# 2. 打包为安装程序和便携版
npm run build:electron

# 3. 仅打包为目录（用于快速测试）
npm run pack:dir
```

---

## 打包流程详解

### 第一步：预构建 (prebuild)

预构建脚本 (`scripts/prebuild.cjs`) 负责准备所有打包所需的文件。

#### 1.1 清理旧构建产物

```javascript
// 删除以下目录
- electron/dist      // 旧的前端构建产物
- dist-electron      // 旧的打包输出
```

**为什么需要清理？**
- 避免旧文件干扰新构建
- 确保打包结果的一致性
- 防止文件冲突

#### 1.2 构建前端应用

```bash
npm run build:frontend
# 等同于: vite build
```

**输出目录**: `dist/`

**构建内容**:
- 编译 React 组件
- 打包 JavaScript 和 CSS
- 优化资源文件
- 生成 `index.html`

#### 1.3 复制前端产物

```javascript
// 从 dist/ 复制到 electron/dist/
fs.copy('dist', 'electron/dist')
```

**为什么需要复制？**
- electron-builder 的工作目录是 `electron/`
- 需要将前端产物放在 electron 目录下才能被打包

#### 1.4 复制应用图标

```javascript
// 从 public/app.ico 复制到 electron/app.ico
fs.copy('public/app.ico', 'electron/app.ico')
```

**图标用途**:
- 开发环境：窗口图标
- 生产环境：应用图标、任务栏图标、文件图标

#### 1.5 构建后端服务器

```bash
cd electron/server
npm run build
```

**构建内容**:
- 编译 TypeScript 源代码（如果有）
- 生成 `electron/server/dist/` 目录
- 保留 `node_modules` 用于运行时

### 第二步：Electron 打包 (electron-builder)

electron-builder 会根据 `package.json` 中的 `build` 配置执行打包。

#### 2.1 收集文件

根据 `files` 配置收集需要打包的文件：

```json
"files": [
  "**/*",                    // 包含 electron 目录下所有文件
  "!dist/**/*",              // 排除根目录的 dist
  "!**/*.map",               // 排除 source map
  "!**/*.ts",                // 排除 TypeScript 源文件
  "!server/src/**/*",        // 排除后端源代码
  "server/node_modules/**/*" // 包含后端依赖
]
```

#### 2.2 打包到 ASAR

大部分文件会被打包到 `app.asar` 归档文件中，但以下文件会被解包：

```json
"asarUnpack": [
  "server/**/*"  // 后端服务器需要解包（因为要 fork 子进程）
]
```

**为什么 server 需要解包？**
- Node.js 的 `fork()` 无法直接从 asar 中启动进程
- 需要访问真实的文件系统路径

#### 2.3 复制额外资源

```json
"extraResources": [
  {
    "from": "dist",
    "to": "dist"
  },
  {
    "from": "../public/app.ico",
    "to": "app.ico"
  }
]
```

这些文件会被复制到 `resources/` 目录，不会被打包到 asar 中。

#### 2.4 生成安装程序

根据 `win` 和 `nsis` 配置生成 Windows 安装程序：

- 创建 NSIS 安装脚本
- 嵌入应用图标
- 配置安装选项
- 生成安装程序 exe

#### 2.5 生成便携版

生成单个可执行文件，无需安装即可运行。

### 打包后的目录结构

```
dist-electron/
├── win-unpacked/                    # 未打包的应用目录
│   ├── resources/
│   │   ├── app.asar                 # 主应用代码（已压缩）
│   │   ├── app.asar.unpacked/       # 解包的文件
│   │   │   └── server/              # 后端服务器
│   │   │       ├── index.js
│   │   │       ├── routes/
│   │   │       └── node_modules/
│   │   ├── dist/                    # 前端静态文件
│   │   │   ├── index.html
│   │   │   └── assets/
│   │   └── app.ico                  # 应用图标
│   ├── 全能站长工具.exe              # 应用主程序
│   └── ...                          # Electron 运行时文件
├── 全能站长工具 Setup 1.0.1.exe     # NSIS 安装程序
└── 全能站长工具 1.0.1.exe            # 便携版
```

---

## 配置选项说明

### package.json 中的 build 配置

#### 基础配置

```json
{
  "build": {
    "appId": "com.kunqiong.webtools",
    "productName": "全能站长工具",
    "directories": {
      "app": "electron",
      "output": "dist-electron"
    }
  }
}
```

**配置说明**:

| 选项 | 说明 | 示例值 |
|------|------|--------|
| `appId` | 应用唯一标识符，用于 Windows 注册表和快捷方式 | `com.kunqiong.webtools` |
| `productName` | 产品显示名称，用于安装程序和快捷方式 | `全能站长工具` |
| `directories.app` | Electron 应用目录 | `electron` |
| `directories.output` | 打包输出目录 | `dist-electron` |

#### 文件包含/排除配置

```json
{
  "files": [
    "**/*",                    // 包含所有文件
    "!dist/**/*",              // 排除根目录的 dist
    "!**/*.map",               // 排除 source map 文件
    "!**/*.ts",                // 排除 TypeScript 源文件
    "!**/*.d.ts",              // 排除类型定义文件
    "!**/README*",             // 排除 README 文件
    "!**/*.md",                // 排除 Markdown 文件
    "!**/test/**",             // 排除测试目录
    "!**/*.test.js",           // 排除测试文件
    "!server/src/**/*",        // 排除后端源代码
    "server/node_modules/**/*" // 包含后端依赖
  ]
}
```

**文件模式语法**:
- `**/*` - 匹配所有文件和子目录
- `!pattern` - 排除匹配的文件
- `*.ext` - 匹配特定扩展名
- `dir/**/*` - 匹配目录下所有内容

#### ASAR 解包配置

```json
{
  "asarUnpack": [
    "server/**/*"
  ]
}
```

**何时需要解包？**
- 需要 fork 子进程的代码
- 需要动态加载的原生模块
- 需要直接文件系统访问的资源

#### 额外资源配置

```json
{
  "extraResources": [
    {
      "from": "dist",
      "to": "dist",
      "filter": ["**/*"]
    },
    {
      "from": "../public/app.ico",
      "to": "app.ico"
    }
  ]
}
```

**extraResources vs files**:
- `files`: 打包到 app.asar 中
- `extraResources`: 复制到 resources/ 目录，不打包

#### Windows 平台配置

```json
{
  "win": {
    "target": ["nsis", "portable"],
    "icon": "public/app.ico",
    "requestedExecutionLevel": "asInvoker"
  }
}
```

**配置说明**:

| 选项 | 说明 | 可选值 |
|------|------|--------|
| `target` | 打包目标格式 | `nsis`, `portable`, `zip`, `7z`, `msi` |
| `icon` | 应用图标路径 | `.ico` 文件路径 |
| `requestedExecutionLevel` | 执行权限级别 | `asInvoker`, `highestAvailable`, `requireAdministrator` |

#### NSIS 安装程序配置

```json
{
  "nsis": {
    "oneClick": false,
    "allowToChangeInstallationDirectory": true,
    "createDesktopShortcut": true,
    "createStartMenuShortcut": true,
    "shortcutName": "全能站长工具",
    "installerIcon": "public/app.ico",
    "uninstallerIcon": "public/app.ico"
  }
}
```

**配置说明**:

| 选项 | 说明 | 默认值 |
|------|------|--------|
| `oneClick` | 是否单击安装（无界面） | `true` |
| `allowToChangeInstallationDirectory` | 允许用户选择安装目录 | `false` |
| `createDesktopShortcut` | 创建桌面快捷方式 | `true` |
| `createStartMenuShortcut` | 创建开始菜单快捷方式 | `true` |
| `shortcutName` | 快捷方式名称 | `productName` |
| `installerIcon` | 安装程序图标 | `icon` |
| `uninstallerIcon` | 卸载程序图标 | `icon` |

**高级 NSIS 选项**:

```json
{
  "nsis": {
    "perMachine": false,              // 为所有用户安装
    "allowElevation": true,           // 允许提升权限
    "runAfterFinish": true,           // 安装后运行
    "deleteAppDataOnUninstall": false,// 卸载时删除用户数据
    "menuCategory": false,            // 开始菜单分类
    "artifactName": "${productName}-Setup-${version}.${ext}"
  }
}
```

---

## 常见问题与解决方案

### 1. 打包后应用无法启动

**症状**: 双击 exe 文件后没有反应或闪退

**可能原因**:
- 后端服务器启动失败
- 资源文件路径错误
- 端口被占用

**解决方案**:

1. **查看日志文件**:
   ```
   %APPDATA%\kunqiong-webtools\server.log
   ```

2. **检查端口占用**:
   ```bash
   netstat -ano | findstr :3002
   ```

3. **使用未打包版本调试**:
   ```bash
   npm run pack:dir
   cd dist-electron/win-unpacked
   全能站长工具.exe
   ```

### 2. 应用图标显示为默认图标

**症状**: 任务栏、文件管理器中显示 Electron 默认图标

**可能原因**:
- 图标文件路径错误
- 图标文件格式不正确
- App User Model ID 未设置

**解决方案**:

1. **检查图标文件**:
   ```bash
   # 确保图标文件存在
   ls public/app.ico
   ls electron/app.ico
   ```

2. **验证图标格式**:
   - 必须是 `.ico` 格式
   - 建议包含多个尺寸: 16x16, 32x32, 48x48, 256x256

3. **检查 App User Model ID**:
   ```javascript
   // electron/main.js
   app.setAppUserModelId('com.kunqiong.webtools')
   ```

4. **清除 Windows 图标缓存**:
   ```bash
   # 删除图标缓存
   del /f /s /q %localappdata%\IconCache.db
   # 重启 Windows Explorer
   taskkill /f /im explorer.exe
   start explorer.exe
   ```

### 3. 前端页面加载失败

**症状**: 应用启动后显示空白页面或加载错误

**可能原因**:
- 静态文件路径错误
- 后端服务器未启动
- 前端构建产物缺失

**解决方案**:

1. **检查静态文件路径**:
   ```javascript
   // electron/main.js
   const staticPath = isDev
     ? path.join(__dirname, 'dist')
     : path.join(process.resourcesPath, 'dist')
   
   console.log('Static path:', staticPath)
   console.log('Exists:', fs.existsSync(staticPath))
   ```

2. **验证前端构建产物**:
   ```bash
   # 检查 electron/dist 目录
   ls electron/dist
   # 应该包含 index.html 和 assets 目录
   ```

3. **检查 extraResources 配置**:
   ```json
   "extraResources": [
     {
       "from": "dist",
       "to": "dist"
     }
   ]
   ```

### 4. 后端 API 请求失败

**症状**: 前端页面加载成功，但 API 请求返回错误

**可能原因**:
- 后端服务器未启动
- 端口配置错误
- 后端依赖缺失

**解决方案**:

1. **检查服务器进程**:
   ```javascript
   // electron/main.js
   serverProcess.on('error', (err) => {
     console.error('Server process error:', err)
   })
   ```

2. **验证后端依赖**:
   ```bash
   # 检查 electron/server/node_modules
   ls electron/server/node_modules
   ```

3. **检查 asarUnpack 配置**:
   ```json
   "asarUnpack": [
     "server/**/*"
   ]
   ```

### 5. 打包体积过大

**症状**: 生成的安装程序或便携版文件过大（>200MB）

**可能原因**:
- 包含了不必要的依赖
- 包含了开发依赖
- 包含了源代码和测试文件

**解决方案**:

1. **优化 files 配置**:
   ```json
   "files": [
     "**/*",
     "!**/*.map",
     "!**/*.ts",
     "!**/test/**",
     "!**/README*"
   ]
   ```

2. **分析打包内容**:
   ```bash
   # 使用 pack:dir 生成未打包版本
   npm run pack:dir
   # 检查 dist-electron/win-unpacked 目录大小
   ```

3. **排除开发依赖**:
   ```bash
   # 确保后端依赖正确分类
   cd electron/server
   npm install --production
   ```

### 6. 构建过程中出现错误

**症状**: 执行 `npm run pack` 时报错

**常见错误及解决方案**:

#### 错误: "Cannot find module 'fs-extra'"

```bash
# 安装缺失的依赖
npm install --save-dev fs-extra
```

#### 错误: "EBUSY: resource busy or locked"

```bash
# 关闭占用文件的进程
# 1. 关闭正在运行的应用
# 2. 关闭 VS Code 或其他编辑器
# 3. 重试构建
```

#### 错误: "Application entry file not found"

```json
// 检查 electron/package.json
{
  "main": "main.js"  // 确保指向正确的入口文件
}
```

#### 错误: "Icon file not found"

```bash
# 确保图标文件存在
ls public/app.ico
# 如果不存在，创建或复制图标文件
```

### 7. 安装程序无法运行

**症状**: 双击安装程序后没有反应或报错

**可能原因**:
- 安装程序损坏
- 杀毒软件拦截
- 权限不足

**解决方案**:

1. **以管理员身份运行**:
   - 右键点击安装程序
   - 选择"以管理员身份运行"

2. **检查杀毒软件**:
   - 临时禁用杀毒软件
   - 将安装程序添加到白名单

3. **使用便携版**:
   - 如果安装程序有问题，尝试使用便携版

### 8. 卸载后残留文件

**症状**: 卸载应用后仍有文件残留

**残留位置**:
```
C:\Users\<用户名>\AppData\Roaming\kunqiong-webtools\
```

**解决方案**:

1. **手动删除**:
   ```bash
   rmdir /s /q "%APPDATA%\kunqiong-webtools"
   ```

2. **配置自动清理**:
   ```json
   "nsis": {
     "deleteAppDataOnUninstall": true
   }
   ```

---

## 高级配置

### 1. 多平台打包

虽然当前配置仅支持 Windows，但可以扩展支持 macOS 和 Linux：

```json
{
  "build": {
    "mac": {
      "target": ["dmg", "zip"],
      "icon": "public/app.icns",
      "category": "public.app-category.developer-tools"
    },
    "linux": {
      "target": ["AppImage", "deb"],
      "icon": "public/app.png",
      "category": "Development"
    }
  }
}
```

### 2. 代码签名

为应用添加数字签名可以避免 Windows SmartScreen 警告：

```json
{
  "win": {
    "certificateFile": "path/to/certificate.pfx",
    "certificatePassword": "password",
    "signingHashAlgorithms": ["sha256"],
    "signDlls": true
  }
}
```

**注意**: 需要购买代码签名证书

### 3. 自动更新

集成 electron-updater 实现自动更新：

```json
{
  "build": {
    "publish": {
      "provider": "github",
      "owner": "your-username",
      "repo": "your-repo"
    }
  }
}
```

```javascript
// electron/main.js
const { autoUpdater } = require('electron-updater')

app.whenReady().then(() => {
  autoUpdater.checkForUpdatesAndNotify()
})
```

### 4. 压缩优化

启用压缩可以减小安装程序体积：

```json
{
  "nsis": {
    "compression": "maximum"
  },
  "compression": "maximum"
}
```

**压缩级别**:
- `store` - 不压缩（最快）
- `normal` - 标准压缩
- `maximum` - 最大压缩（最慢）

### 5. 自定义安装界面

自定义 NSIS 安装程序的外观：

```json
{
  "nsis": {
    "installerHeader": "build/installerHeader.bmp",
    "installerSidebar": "build/installerSidebar.bmp",
    "installerHeaderIcon": "public/app.ico",
    "license": "LICENSE.txt",
    "warningsAsErrors": false
  }
}
```

**图片要求**:
- `installerHeader`: 150x57 像素
- `installerSidebar`: 164x314 像素

### 6. 环境变量配置

在不同环境使用不同配置：

```json
{
  "scripts": {
    "pack:dev": "cross-env NODE_ENV=development npm run pack",
    "pack:prod": "cross-env NODE_ENV=production npm run pack"
  }
}
```

```javascript
// electron/main.js
const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged
```

---

## 故障排查

### 调试技巧

#### 1. 启用详细日志

```bash
# 设置环境变量启用详细日志
set DEBUG=electron-builder
npm run pack
```

#### 2. 使用目录打包模式

```bash
# 生成未打包的目录，便于检查文件
npm run pack:dir
```

#### 3. 检查打包内容

```bash
# 解压 asar 文件查看内容
npm install -g asar
asar extract dist-electron/win-unpacked/resources/app.asar extracted
```

#### 4. 查看应用日志

```javascript
// electron/main.js
const logPath = path.join(app.getPath('userData'), 'app.log')
console.log('Log file:', logPath)
```

### 性能优化

#### 1. 并行构建

```json
{
  "scripts": {
    "build:all": "concurrently \"npm run build:frontend\" \"npm run build:backend\""
  }
}
```

#### 2. 增量构建

```javascript
// scripts/prebuild.cjs
// 只在文件变化时重新构建
if (!hasChanged('src')) {
  console.log('Source unchanged, skipping build')
  return
}
```

#### 3. 缓存优化

```json
{
  "build": {
    "buildDependenciesFromSource": false,
    "nodeGypRebuild": false
  }
}
```

### 测试清单

打包前的测试清单：

- [ ] 前端构建成功（`npm run build:frontend`）
- [ ] 后端构建成功（`cd electron/server && npm run build`）
- [ ] 图标文件存在（`public/app.ico`）
- [ ] 依赖安装完整（`npm install`）
- [ ] 开发模式运行正常（`npm run dev`）
- [ ] 预构建脚本成功（`npm run prebuild`）
- [ ] 目录打包成功（`npm run pack:dir`）
- [ ] 未打包版本可运行
- [ ] 完整打包成功（`npm run pack`）
- [ ] 安装程序可运行
- [ ] 便携版可运行
- [ ] 应用图标正确显示
- [ ] 所有功能正常工作

---

## 附录

### A. 相关文件清单

| 文件路径 | 说明 |
|---------|------|
| `package.json` | 根配置文件，包含 electron-builder 配置 |
| `electron/package.json` | Electron 应用配置 |
| `electron/main.js` | Electron 主进程入口 |
| `electron/preload.js` | 预加载脚本 |
| `scripts/prebuild.cjs` | 预构建脚本 |
| `public/app.ico` | 应用图标 |
| `electron/server/` | 后端服务器代码 |
| `dist-electron/` | 打包输出目录 |

### B. 常用命令速查

```bash
# 开发
npm run dev                    # 启动开发服务器

# 构建
npm run build:frontend         # 仅构建前端
npm run prebuild              # 预构建（前端+后端+复制）
npm run build:electron        # 仅执行 electron-builder
npm run pack                  # 完整打包流程
npm run pack:dir              # 打包为目录（快速测试）

# 清理
rm -rf electron/dist          # 清理前端产物
rm -rf dist-electron          # 清理打包输出
rm -rf electron/server/dist   # 清理后端产物
```

### C. 参考资源

- [electron-builder 官方文档](https://www.electron.build/)
- [Electron 官方文档](https://www.electronjs.org/docs)
- [NSIS 文档](https://nsis.sourceforge.io/Docs/)
- [Vite 官方文档](https://vitejs.dev/)

### D. 版本历史

| 版本 | 日期 | 变更说明 |
|------|------|---------|
| 1.0.1 | 2024-01 | 初始版本，支持 Windows 打包 |

---

## 总结

本文档涵盖了 Electron 应用打包的完整流程，从快速开始到高级配置，从常见问题到故障排查。建议：

1. **首次打包**: 按照"快速开始"章节执行
2. **遇到问题**: 查阅"常见问题与解决方案"章节
3. **优化配置**: 参考"配置选项说明"和"高级配置"章节
4. **调试问题**: 使用"故障排查"章节的技巧

如有其他问题，请查看日志文件或联系开发团队。
