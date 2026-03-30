# Electron 打包故障排查指南

本文档专注于打包过程中可能遇到的问题及其解决方案。

---

## 目录

1. [构建阶段问题](#构建阶段问题)
2. [打包阶段问题](#打包阶段问题)
3. [运行时问题](#运行时问题)
4. [图标问题](#图标问题)
5. [性能问题](#性能问题)
6. [环境问题](#环境问题)

---

## 构建阶段问题

### 问题 1: 前端构建失败

**错误信息**:
```
Error: Build failed with errors
```

**可能原因**:
- TypeScript 类型错误
- 依赖缺失
- 语法错误

**解决步骤**:

1. 检查错误详情：
   ```bash
   npm run build:frontend
   ```

2. 修复 TypeScript 错误：
   ```bash
   # 检查类型错误
   npx tsc --noEmit
   ```

3. 重新安装依赖：
   ```bash
   rm -rf node_modules
   npm install
   ```

4. 清理缓存：
   ```bash
   rm -rf node_modules/.vite
   npm run build:frontend
   ```

### 问题 2: 后端构建失败

**错误信息**:
```
Error: Cannot find module 'express'
```

**可能原因**:
- 后端依赖未安装
- package.json 配置错误

**解决步骤**:

1. 检查后端依赖：
   ```bash
   cd electron/server
   npm install
   ```

2. 验证 package.json：
   ```json
   {
     "dependencies": {
       "express": "^4.18.0"
     }
   }
   ```

3. 重新构建：
   ```bash
   npm run build
   cd ../..
   npm run pack
   ```

### 问题 3: 预构建脚本失败

**错误信息**:
```
Error: EBUSY: resource busy or locked
```

**可能原因**:
- 文件被占用
- 权限不足
- 杀毒软件干扰

**解决步骤**:

1. 关闭占用文件的进程：
   - 关闭正在运行的应用
   - 关闭 VS Code 或其他编辑器
   - 关闭命令行窗口

2. 以管理员身份运行：
   ```bash
   # 右键点击命令提示符
   # 选择"以管理员身份运行"
   npm run pack
   ```

3. 临时禁用杀毒软件

4. 手动清理：
   ```bash
   rmdir /s /q electron\dist
   rmdir /s /q dist-electron
   npm run pack
   ```

---

## 打包阶段问题

### 问题 4: electron-builder 找不到文件

**错误信息**:
```
Error: Application entry file "main.js" not found
```

**可能原因**:
- electron/package.json 配置错误
- 文件路径错误

**解决步骤**:

1. 检查 electron/package.json：
   ```json
   {
     "main": "main.js"
   }
   ```

2. 验证文件存在：
   ```bash
   dir electron\main.js
   ```

3. 检查工作目录配置：
   ```json
   // package.json
   {
     "build": {
       "directories": {
         "app": "electron"
       }
     }
   }
   ```

### 问题 5: 图标文件未找到

**错误信息**:
```
Error: Icon file not found: public/app.ico
```

**可能原因**:
- 图标文件不存在
- 路径配置错误

**解决步骤**:

1. 检查图标文件：
   ```bash
   dir public\app.ico
   ```

2. 如果不存在，创建或复制图标：
   ```bash
   # 从其他位置复制
   copy path\to\icon.ico public\app.ico
   ```

3. 验证配置：
   ```json
   {
     "build": {
       "win": {
         "icon": "public/app.ico"
       }
     }
   }
   ```

### 问题 6: 依赖打包不完整

**错误信息**:
```
Error: Cannot find module 'some-package'
```

**可能原因**:
- 依赖未正确包含
- files 配置排除了必要文件

**解决步骤**:

1. 检查 files 配置：
   ```json
   {
     "build": {
       "files": [
         "**/*",
         "!**/*.map",
         "server/node_modules/**/*"  // 确保包含后端依赖
       ]
     }
   }
   ```

2. 验证依赖安装：
   ```bash
   cd electron/server
   npm install --production
   ```

3. 使用目录模式检查：
   ```bash
   npm run pack:dir
   dir dist-electron\win-unpacked\resources\app.asar.unpacked\server\node_modules
   ```

---

## 运行时问题

### 问题 7: 应用启动后白屏

**症状**: 应用窗口打开但显示空白页面

**可能原因**:
- 前端文件未正确打包
- 后端服务器未启动
- 路径配置错误

**解决步骤**:

1. 打开开发者工具查看错误：
   ```javascript
   // electron/main.js
   // 临时启用开发者工具
   mainWindow.webContents.openDevTools()
   ```

2. 检查控制台错误信息

3. 验证静态文件路径：
   ```javascript
   // electron/main.js
   console.log('Static path:', staticPath)
   console.log('Exists:', fs.existsSync(staticPath))
   ```

4. 检查 extraResources 配置：
   ```json
   {
     "extraResources": [
       {
         "from": "dist",
         "to": "dist"
       }
     ]
   }
   ```

5. 验证文件存在：
   ```bash
   dir dist-electron\win-unpacked\resources\dist\index.html
   ```

### 问题 8: 后端 API 请求失败

**症状**: 前端加载成功，但 API 请求返回 404 或超时

**可能原因**:
- 后端服务器未启动
- 端口被占用
- 服务器路径错误

**解决步骤**:

1. 查看服务器日志：
   ```bash
   type %APPDATA%\kunqiong-webtools\server.log
   ```

2. 检查端口占用：
   ```bash
   netstat -ano | findstr :3002
   ```

3. 验证服务器路径：
   ```javascript
   // electron/main.js
   console.log('Server path:', serverPath)
   console.log('Exists:', fs.existsSync(serverPath))
   ```

4. 检查 asarUnpack 配置：
   ```json
   {
     "asarUnpack": [
       "server/**/*"
     ]
   }
   ```

5. 验证服务器文件：
   ```bash
   dir dist-electron\win-unpacked\resources\app.asar.unpacked\server\index.js
   ```

### 问题 9: 应用闪退

**症状**: 应用启动后立即关闭

**可能原因**:
- JavaScript 运行时错误
- 依赖缺失
- 配置错误

**解决步骤**:

1. 从命令行启动查看错误：
   ```bash
   cd dist-electron\win-unpacked
   全能站长工具.exe
   ```

2. 查看日志文件：
   ```bash
   type %APPDATA%\kunqiong-webtools\server.log
   ```

3. 添加错误处理：
   ```javascript
   // electron/main.js
   process.on('uncaughtException', (error) => {
     console.error('Uncaught exception:', error)
     fs.writeFileSync(
       path.join(app.getPath('userData'), 'crash.log'),
       error.stack
     )
   })
   ```

4. 使用未打包版本调试：
   ```bash
   npm run pack:dir
   cd dist-electron\win-unpacked
   全能站长工具.exe
   ```

---

## 图标问题

### 问题 10: 任务栏显示默认图标

**症状**: 应用运行时任务栏显示 Electron 默认图标

**可能原因**:
- App User Model ID 未设置
- 图标路径错误
- Windows 图标缓存

**解决步骤**:

1. 检查 App User Model ID：
   ```javascript
   // electron/main.js
   app.setAppUserModelId('com.kunqiong.webtools')
   ```

2. 验证图标路径：
   ```javascript
   // electron/main.js
   console.log('Icon path:', iconPath)
   console.log('Icon exists:', fs.existsSync(iconPath))
   ```

3. 清除 Windows 图标缓存：
   ```bash
   del /f /s /q %localappdata%\IconCache.db
   taskkill /f /im explorer.exe
   start explorer.exe
   ```

4. 重新安装应用

### 问题 11: 文件管理器中图标错误

**症状**: exe 文件在文件管理器中显示默认图标

**可能原因**:
- 图标未嵌入到 exe
- 图标格式错误

**解决步骤**:

1. 验证图标格式：
   - 必须是 .ico 格式
   - 包含多个尺寸（16x16, 32x32, 48x48, 256x256）

2. 检查 win.icon 配置：
   ```json
   {
     "win": {
       "icon": "public/app.ico"
     }
   }
   ```

3. 使用工具检查 exe 图标：
   - 右键点击 exe → 属性 → 查看图标

4. 重新打包：
   ```bash
   npm run pack
   ```

---

## 性能问题

### 问题 12: 打包速度慢

**症状**: 打包过程耗时很长（>10分钟）

**可能原因**:
- 包含了过多文件
- 网络下载慢
- 压缩级别过高

**解决步骤**:

1. 优化 files 配置：
   ```json
   {
     "files": [
       "**/*",
       "!**/*.map",
       "!**/*.ts",
       "!**/test/**"
     ]
   }
   ```

2. 降低压缩级别：
   ```json
   {
     "compression": "normal"  // 而不是 "maximum"
   }
   ```

3. 使用本地缓存：
   ```bash
   # electron-builder 会缓存 Electron 运行时
   # 首次打包会下载，后续会使用缓存
   ```

4. 使用 pack:dir 快速测试：
   ```bash
   npm run pack:dir  # 不生成安装程序，更快
   ```

### 问题 13: 打包体积过大

**症状**: 安装程序或便携版文件 >200MB

**可能原因**:
- 包含了开发依赖
- 包含了不必要的文件
- 未优化依赖

**解决步骤**:

1. 分析打包内容：
   ```bash
   npm run pack:dir
   # 检查 dist-electron/win-unpacked 目录
   ```

2. 排除不必要的文件：
   ```json
   {
     "files": [
       "**/*",
       "!**/*.map",
       "!**/*.ts",
       "!**/*.md",
       "!**/README*",
       "!**/test/**"
     ]
   }
   ```

3. 使用生产依赖：
   ```bash
   cd electron/server
   npm install --production
   ```

4. 检查大文件：
   ```bash
   # 在 win-unpacked 目录中查找大文件
   dir /s /o-s dist-electron\win-unpacked
   ```

---

## 环境问题

### 问题 14: 在干净环境中无法运行

**症状**: 在没有 Node.js 的电脑上应用无法启动

**可能原因**:
- 缺少运行时依赖
- 依赖了系统环境变量

**解决步骤**:

1. 验证打包配置：
   ```json
   {
     "build": {
       "files": [
         "**/*",
         "server/node_modules/**/*"  // 确保包含所有依赖
       ]
     }
   }
   ```

2. 检查原生模块：
   ```bash
   # 如果使用了原生模块，需要重新编译
   cd electron/server
   npm rebuild --runtime=electron --target=28.0.0
   ```

3. 在虚拟机中测试：
   - 使用 Windows Sandbox
   - 或创建干净的虚拟机
   - 不安装任何开发工具
   - 测试应用是否能运行

### 问题 15: 安装程序被杀毒软件拦截

**症状**: 安装程序无法运行或被删除

**可能原因**:
- 未签名的可执行文件
- 杀毒软件误报

**解决步骤**:

1. 临时禁用杀毒软件

2. 将安装程序添加到白名单

3. 考虑代码签名：
   ```json
   {
     "win": {
       "certificateFile": "path/to/certificate.pfx",
       "certificatePassword": "password"
     }
   }
   ```

4. 使用便携版：
   - 便携版通常不会被拦截

---

## 调试技巧

### 启用详细日志

```bash
# Windows
set DEBUG=electron-builder
npm run pack

# Linux/Mac
DEBUG=electron-builder npm run pack
```

### 检查打包内容

```bash
# 解压 asar 文件
npm install -g asar
asar extract dist-electron/win-unpacked/resources/app.asar extracted
dir extracted
```

### 查看应用日志

```javascript
// electron/main.js
const logPath = path.join(app.getPath('userData'), 'app.log')
const logStream = fs.createWriteStream(logPath, { flags: 'a' })

console.log = (...args) => {
  const message = args.join(' ') + '\n'
  logStream.write(message)
  process.stdout.write(message)
}
```

### 使用开发者工具

```javascript
// electron/main.js
// 在生产环境中临时启用
if (!isDev) {
  mainWindow.webContents.openDevTools()
}
```

---

## 获取帮助

如果以上方法都无法解决问题：

1. 查看完整文档：`.kiro/specs/electron-packaging/PACKAGING-GUIDE.md`
2. 检查 electron-builder 日志
3. 查看 GitHub Issues：https://github.com/electron-userland/electron-builder/issues
4. 联系开发团队

---

## 预防措施

为了避免常见问题，建议：

1. **定期清理**：
   ```bash
   rmdir /s /q electron\dist
   rmdir /s /q dist-electron
   ```

2. **保持依赖更新**：
   ```bash
   npm update
   ```

3. **使用版本控制**：
   - 不要提交 `node_modules`
   - 不要提交 `dist` 和 `dist-electron`

4. **测试清单**：
   - 在干净环境中测试
   - 测试所有功能
   - 验证图标显示

5. **文档记录**：
   - 记录特殊配置
   - 记录已知问题
   - 记录解决方案
