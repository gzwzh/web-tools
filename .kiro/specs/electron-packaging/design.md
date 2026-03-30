# Design Document: Electron应用打包配置

## Overview

本设计文档描述了全能站长工具Electron应用的完整打包配置方案。该方案使用electron-builder作为打包工具，实现从源代码到可分发Windows安装包的自动化构建流程。

设计目标：
- 提供一键打包命令，自动完成前端构建、后端构建和应用打包
- 确保打包后的应用包含所有运行时依赖，可在无开发环境的Windows电脑上独立运行
- 正确配置应用图标，确保在各种场景下显示自定义图标
- 生成标准的Windows安装程序和便携式可执行文件
- 优化打包体积，排除不必要的文件

## Architecture

### 构建流程架构

```
┌─────────────────────────────────────────────────────────────┐
│                     Build Process                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Frontend Build (Vite)                                    │
│     ├─ Build React app                                       │
│     ├─ Generate dist/ directory                              │
│     └─ Copy to electron/dist/                                │
│                                                               │
│  2. Backend Build (TypeScript)                               │
│     ├─ Compile electron/server/src/ to JavaScript            │
│     ├─ Generate electron/server/dist/                        │
│     └─ Keep node_modules intact                              │
│                                                               │
│  3. Electron Packaging (electron-builder)                    │
│     ├─ Bundle Electron runtime                               │
│     ├─ Include electron/main.js                              │
│     ├─ Include electron/preload.js                           │
│     ├─ Copy electron/dist/ → resources/dist/                 │
│     ├─ Copy electron/server/ → resources/server/             │
│     ├─ Copy public/app.ico → resources/app.ico               │
│     ├─ Include all dependencies                              │
│     └─ Generate installer and portable exe                   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### 目录结构

```
project-root/
├── src/                          # 前端源代码
├── public/
│   └── app.ico                   # 应用图标
├── dist/                         # 前端构建输出（临时）
├── electron/
│   ├── main.js                   # Electron主进程
│   ├── preload.js                # 预加载脚本
│   ├── app.ico                   # 图标副本（用于开发）
│   ├── dist/                     # 前端构建产物（复制）
│   ├── server/
│   │   ├── src/                  # 后端TypeScript源代码
│   │   ├── dist/                 # 后端编译输出
│   │   ├── routes/               # API路由
│   │   ├── node_modules/         # 后端依赖
│   │   └── package.json          # 后端依赖配置
│   └── package.json              # Electron配置
├── dist-electron/                # 打包输出目录
│   ├── win-unpacked/             # 未打包的应用文件
│   ├── *.exe                     # 安装程序
│   └── *.exe (portable)          # 便携版
└── package.json                  # 根package.json（包含打包配置）
```

### 打包后的资源结构

```
Packaged App/
├── resources/
│   ├── app.asar                  # 打包的应用代码
│   │   ├── main.js
│   │   └── preload.js
│   ├── dist/                     # 前端静态文件（extraResources）
│   │   ├── index.html
│   │   ├── assets/
│   │   └── ...
│   ├── server/                   # 后端服务器（extraResources）
│   │   ├── index.js
│   │   ├── routes/
│   │   ├── node_modules/
│   │   └── package.json
│   └── app.ico                   # 应用图标（extraResources）
├── electron.exe                  # Electron可执行文件
└── ...                           # 其他Electron运行时文件
```

## Components and Interfaces

### 1. Package.json配置组件

**根package.json**：包含electron-builder配置和构建脚本

主要配置项：
- `build`: electron-builder配置对象
- `scripts`: 构建和打包脚本
- `devDependencies`: 包含electron和electron-builder

**electron/package.json**：Electron应用配置

主要配置项：
- `name`: 应用名称
- `version`: 应用版本
- `main`: 主进程入口（main.js）
- `dependencies`: Electron依赖

**electron/server/package.json**：后端服务器配置

主要配置项：
- `type`: "module"（ES模块）
- `dependencies`: 后端运行时依赖
- `devDependencies`: TypeScript编译工具

### 2. 构建脚本组件

**prebuild脚本**：
```javascript
// scripts/prebuild.js
const fs = require('fs-extra');
const path = require('path');

async function prebuild() {
  // 1. 清理旧的构建产物
  await fs.remove('electron/dist');
  await fs.remove('dist-electron');
  
  // 2. 构建前端
  console.log('Building frontend...');
  await exec('npm run build');
  
  // 3. 复制前端产物到electron/dist
  console.log('Copying frontend build to electron/dist...');
  await fs.copy('dist', 'electron/dist');
  
  // 4. 复制图标到electron目录
  console.log('Copying app icon...');
  await fs.copy('public/app.ico', 'electron/app.ico');
  
  // 5. 构建后端服务器
  console.log('Building backend server...');
  await exec('cd electron/server && npm run build');
  
  console.log('Prebuild completed!');
}
```

### 3. Electron Builder配置组件

**核心配置结构**：
```json
{
  "build": {
    "appId": "com.kunqiong.webtools",
    "productName": "全能站长工具",
    "directories": {
      "output": "dist-electron",
      "buildResources": "electron/build"
    },
    "files": [
      "electron/**/*",
      "!electron/server/src/**/*",
      "!electron/server/node_modules/**/*"
    ],
    "extraResources": [
      {
        "from": "electron/dist",
        "to": "dist"
      },
      {
        "from": "electron/server",
        "to": "server",
        "filter": ["**/*", "!src/**/*"]
      },
      {
        "from": "public/app.ico",
        "to": "app.ico"
      }
    ],
    "win": {
      "target": ["nsis", "portable"],
      "icon": "public/app.ico"
    },
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "createDesktopShortcut": true,
      "createStartMenuShortcut": true,
      "shortcutName": "全能站长工具"
    }
  }
}
```

### 4. 主进程路径解析组件

**开发环境 vs 生产环境路径**：

```javascript
// electron/main.js 中的路径解析逻辑
const isDev = !app.isPackaged;

// 服务器路径
const serverPath = isDev 
  ? path.join(__dirname, 'server/index.js')
  : path.join(process.resourcesPath, 'server/index.js');

// 静态文件路径
const staticPath = isDev
  ? path.join(__dirname, 'dist')
  : path.join(process.resourcesPath, 'dist');

// 图标路径
const iconPath = isDev
  ? path.join(__dirname, 'app.ico')
  : path.join(process.resourcesPath, 'app.ico');
```

## Data Models

### 构建配置模型

```typescript
interface ElectronBuilderConfig {
  appId: string;                    // 应用唯一标识符
  productName: string;              // 产品名称
  directories: {
    output: string;                 // 输出目录
    buildResources: string;         // 构建资源目录
  };
  files: string[];                  // 要包含的文件模式
  extraResources: ResourceConfig[]; // 额外资源配置
  win: WindowsConfig;               // Windows平台配置
  nsis: NSISConfig;                 // NSIS安装程序配置
}

interface ResourceConfig {
  from: string;                     // 源路径
  to: string;                       // 目标路径
  filter?: string[];                // 文件过滤器
}

interface WindowsConfig {
  target: string[];                 // 目标格式（nsis, portable等）
  icon: string;                     // 应用图标路径
  requestedExecutionLevel?: string; // 执行权限级别
}

interface NSISConfig {
  oneClick: boolean;                // 是否单击安装
  allowToChangeInstallationDirectory: boolean; // 允许更改安装目录
  createDesktopShortcut: boolean;   // 创建桌面快捷方式
  createStartMenuShortcut: boolean; // 创建开始菜单快捷方式
  shortcutName: string;             // 快捷方式名称
  installerIcon?: string;           // 安装程序图标
  uninstallerIcon?: string;         // 卸载程序图标
  installerHeader?: string;         // 安装程序头部图片
  installerSidebar?: string;        // 安装程序侧边栏图片
}
```

### 构建脚本配置模型

```typescript
interface BuildScripts {
  prebuild: string;                 // 预构建脚本
  build: string;                    // 前端构建脚本
  "build:electron": string;         // Electron打包脚本
  "build:server": string;           // 后端构建脚本
  pack: string;                     // 完整打包脚本
}
```

### 路径配置模型

```typescript
interface PathConfig {
  isDev: boolean;                   // 是否开发环境
  serverPath: string;               // 服务器入口路径
  staticPath: string;               // 静态文件路径
  iconPath: string;                 // 图标文件路径
  resourcesPath: string;            // 资源根路径
}
```

## Correctness Properties

*属性是一种特征或行为，应该在系统的所有有效执行中保持为真——本质上是关于系统应该做什么的形式化陈述。属性作为人类可读规范和机器可验证正确性保证之间的桥梁。*

### Property 1: 构建产物完整性

*对于任何*成功的打包构建，打包后的应用应该包含所有必需的资源文件（前端dist、后端server、应用图标），并且这些文件应该位于正确的resources目录下。

**Validates: Requirements 2.1, 2.2, 2.3, 2.4, 2.5**

### Property 2: 依赖包含完整性

*对于任何*打包后的应用，应该包含所有生产依赖（electron/server/node_modules中的所有dependencies），并且不应该包含任何开发依赖（devDependencies）。

**Validates: Requirements 3.1, 3.2, 3.3**

### Property 3: 图标配置正确性

*对于任何*打包后的应用，应用图标应该来自public/app.ico，并且在Windows资源管理器、任务栏和开始菜单中都应该显示该自定义图标。

**Validates: Requirements 5.1, 5.2, 5.3, 5.4**

### Property 4: 路径解析一致性

*对于任何*环境（开发或生产），主进程中的路径解析逻辑应该能够正确定位到服务器入口、静态文件和图标文件，并且这些路径应该在app.isPackaged标志的控制下正确切换。

**Validates: Requirements 6.4**

### Property 5: 构建脚本幂等性

*对于任何*构建脚本执行，多次运行相同的构建命令应该产生相同的打包结果（除了时间戳和哈希值），并且不应该因为之前的构建残留而失败。

**Validates: Requirements 4.1, 4.5**

### Property 6: 独立运行能力

*对于任何*打包后的应用，在没有安装Node.js、npm或任何开发工具的Windows系统上，应用应该能够成功启动并运行所有核心功能。

**Validates: Requirements 6.1, 6.2, 6.3, 6.4, 6.5**

### Property 7: 安装程序功能完整性

*对于任何*生成的NSIS安装程序，应该支持自定义安装目录、创建快捷方式、静默安装，并且安装后的应用应该能够正常运行。

**Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5**

### Property 8: 输出文件命名一致性

*对于任何*打包输出，文件名应该包含应用名称和版本号，并且应该生成安装程序和便携版两种格式，文件应该输出到dist-electron目录。

**Validates: Requirements 8.1, 8.2, 8.3**

## Error Handling

### 构建错误处理

1. **前端构建失败**
   - 检测：Vite构建返回非零退出码
   - 处理：停止构建流程，输出详细错误信息
   - 恢复：修复前端代码错误后重新运行

2. **后端构建失败**
   - 检测：TypeScript编译返回错误
   - 处理：停止构建流程，输出编译错误
   - 恢复：修复后端代码错误后重新运行

3. **文件复制失败**
   - 检测：fs-extra操作抛出异常
   - 处理：输出具体的文件路径和错误原因
   - 恢复：检查文件权限和磁盘空间后重试

4. **electron-builder打包失败**
   - 检测：electron-builder返回错误
   - 处理：输出详细的打包日志
   - 恢复：根据错误类型修复配置或依赖

### 运行时错误处理

1. **资源文件缺失**
   - 检测：fs.existsSync检查文件是否存在
   - 处理：输出警告信息，使用默认值或降级方案
   - 示例：图标文件不存在时使用Electron默认图标

2. **服务器启动失败**
   - 检测：端口占用或服务器进程异常退出
   - 处理：记录错误日志到用户数据目录
   - 恢复：尝试使用备用端口或提示用户

3. **路径解析错误**
   - 检测：路径不存在或无法访问
   - 处理：输出详细的路径信息和环境变量
   - 恢复：回退到备用路径或提示用户重新安装

## Testing Strategy

### 单元测试

**测试目标**：验证各个组件的独立功能

1. **路径解析测试**
   - 测试开发环境路径解析
   - 测试生产环境路径解析
   - 测试图标路径回退逻辑

2. **配置验证测试**
   - 测试electron-builder配置的JSON有效性
   - 测试文件过滤器模式
   - 测试extraResources配置

3. **脚本执行测试**
   - 测试prebuild脚本的文件操作
   - 测试清理脚本的目录删除
   - 测试复制脚本的文件完整性

### 集成测试

**测试目标**：验证完整的构建流程

1. **完整构建流程测试**
   - 执行完整的pack命令
   - 验证所有中间产物生成
   - 验证最终打包文件存在

2. **打包产物验证测试**
   - 解压打包后的应用
   - 验证resources目录结构
   - 验证所有必需文件存在

3. **应用启动测试**
   - 在干净的Windows虚拟机中安装应用
   - 验证应用能够成功启动
   - 验证前端页面加载
   - 验证后端API响应

### 属性测试

**测试目标**：验证通用正确性属性

每个属性测试应该运行至少100次迭代，使用随机生成的测试数据。

1. **Property 1测试：构建产物完整性**
   - 标签：**Feature: electron-packaging, Property 1: 构建产物完整性**
   - 生成：随机的构建配置变体
   - 验证：打包后resources目录包含所有必需文件

2. **Property 2测试：依赖包含完整性**
   - 标签：**Feature: electron-packaging, Property 2: 依赖包含完整性**
   - 生成：随机的依赖配置
   - 验证：打包后包含所有生产依赖，不包含开发依赖

3. **Property 3测试：图标配置正确性**
   - 标签：**Feature: electron-packaging, Property 3: 图标配置正确性**
   - 生成：不同的图标文件路径
   - 验证：打包后的exe文件包含正确的图标资源

4. **Property 4测试：路径解析一致性**
   - 标签：**Feature: electron-packaging, Property 4: 路径解析一致性**
   - 生成：随机的app.isPackaged状态
   - 验证：路径解析逻辑返回正确的路径

5. **Property 5测试：构建脚本幂等性**
   - 标签：**Feature: electron-packaging, Property 5: 构建脚本幂等性**
   - 生成：随机的构建次数（2-5次）
   - 验证：多次构建产生相同的结果

6. **Property 6测试：独立运行能力**
   - 标签：**Feature: electron-packaging, Property 6: 独立运行能力**
   - 生成：不同的Windows环境配置
   - 验证：应用在无开发环境的系统上能够运行

7. **Property 7测试：安装程序功能完整性**
   - 标签：**Feature: electron-packaging, Property 7: 安装程序功能完整性**
   - 生成：随机的安装选项
   - 验证：安装程序支持所有配置的功能

8. **Property 8测试：输出文件命名一致性**
   - 标签：**Feature: electron-packaging, Property 8: 输出文件命名一致性**
   - 生成：随机的版本号
   - 验证：输出文件名包含正确的版本信息

### 测试工具

- **单元测试框架**：Jest
- **文件系统测试**：mock-fs或临时目录
- **进程执行测试**：execa
- **属性测试库**：fast-check（JavaScript/TypeScript的属性测试库）
- **虚拟机测试**：Windows Sandbox或VirtualBox

### 测试配置

```json
{
  "jest": {
    "testEnvironment": "node",
    "testMatch": ["**/__tests__/**/*.test.js"],
    "collectCoverage": true,
    "coverageDirectory": "coverage",
    "coverageReporters": ["text", "lcov", "html"]
  }
}
```

### 持续集成

- 在CI/CD管道中运行所有测试
- 每次提交时验证构建配置
- 定期在干净环境中测试打包流程
- 自动化生成测试报告
