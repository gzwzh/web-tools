# Electron Builder 配置参考

本文档详细说明了 `package.json` 中 `build` 配置的所有选项。

---

## 目录

1. [基础配置](#基础配置)
2. [文件配置](#文件配置)
3. [Windows 配置](#windows-配置)
4. [NSIS 配置](#nsis-配置)
5. [高级配置](#高级配置)
6. [完整配置示例](#完整配置示例)

---

## 基础配置

### appId

**类型**: `string`  
**必需**: 是  
**说明**: 应用的唯一标识符，用于 Windows 注册表、快捷方式等

```json
{
  "build": {
    "appId": "com.kunqiong.webtools"
  }
}
```

**命名规范**:
- 使用反向域名格式：`com.company.app`
- 只能包含字母、数字、点和连字符
- 不能以数字开头

### productName

**类型**: `string`  
**必需**: 否（默认使用 package.json 的 name）  
**说明**: 产品显示名称，用于安装程序、快捷方式等

```json
{
  "build": {
    "productName": "全能站长工具"
  }
}
```

**注意**:
- 可以包含中文和空格
- 会显示在开始菜单、桌面快捷方式等位置

### directories

**类型**: `object`  
**必需**: 否  
**说明**: 配置各种目录路径

```json
{
  "build": {
    "directories": {
      "app": "electron",           // Electron 应用目录
      "output": "dist-electron",   // 打包输出目录
      "buildResources": "build"    // 构建资源目录
    }
  }
}
```

**选项说明**:

| 选项 | 默认值 | 说明 |
|------|--------|------|
| `app` | `.` | Electron 应用的根目录 |
| `output` | `dist` | 打包输出目录 |
| `buildResources` | `build` | 构建资源目录（图标、安装程序图片等） |

---

## 文件配置

### files

**类型**: `Array<string | object>`  
**必需**: 否  
**说明**: 指定要包含在打包中的文件

```json
{
  "build": {
    "files": [
      "**/*",                    // 包含所有文件
      "!**/*.map",               // 排除 source map
      "!**/*.ts",                // 排除 TypeScript 源文件
      "!**/*.d.ts",              // 排除类型定义
      "!**/README*",             // 排除 README
      "!**/*.md",                // 排除 Markdown
      "!**/test/**",             // 排除测试目录
      "!**/__tests__/**",        // 排除测试目录
      "!**/*.test.js",           // 排除测试文件
      "!**/*.spec.js",           // 排除测试文件
      "server/node_modules/**/*" // 包含后端依赖
    ]
  }
}
```

**模式语法**:

| 模式 | 说明 | 示例 |
|------|------|------|
| `*` | 匹配任意字符（不包括 `/`） | `*.js` |
| `**` | 匹配任意字符（包括 `/`） | `**/*.js` |
| `!` | 排除匹配的文件 | `!*.map` |
| `{a,b}` | 匹配 a 或 b | `*.{js,ts}` |

**高级配置**:

```json
{
  "files": [
    {
      "from": "src",
      "to": "app",
      "filter": ["**/*", "!**/*.test.js"]
    }
  ]
}
```

### extraResources

**类型**: `Array<string | object>`  
**必需**: 否  
**说明**: 额外的资源文件，会被复制到 `resources/` 目录，不会打包到 asar

```json
{
  "build": {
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
}
```

**何时使用 extraResources**:
- 静态文件（HTML、CSS、图片等）
- 需要直接文件系统访问的资源
- 大文件（避免打包到 asar 影响性能）

**extraResources vs files**:

| 特性 | files | extraResources |
|------|-------|----------------|
| 位置 | `app.asar` | `resources/` |
| 访问方式 | 通过 asar | 直接文件系统 |
| 性能 | 更快（已压缩） | 较慢 |
| 适用场景 | 代码文件 | 静态资源 |

### asarUnpack

**类型**: `Array<string>`  
**必需**: 否  
**说明**: 指定需要从 asar 中解包的文件

```json
{
  "build": {
    "asarUnpack": [
      "server/**/*",
      "node_modules/native-module/**/*"
    ]
  }
}
```

**何时需要解包**:
- 需要 fork 子进程的代码
- 原生模块（.node 文件）
- 需要动态加载的文件
- 需要直接文件系统访问的代码

**解包后的路径**:
```javascript
// 开发环境
path.join(__dirname, 'server/index.js')

// 生产环境
path.join(process.resourcesPath, 'app.asar.unpacked/server/index.js')
```

---

## Windows 配置

### win

**类型**: `object`  
**必需**: 否  
**说明**: Windows 平台特定配置

```json
{
  "build": {
    "win": {
      "target": ["nsis", "portable"],
      "icon": "public/app.ico",
      "requestedExecutionLevel": "asInvoker",
      "signingHashAlgorithms": ["sha256"],
      "signDlls": false
    }
  }
}
```

#### win.target

**类型**: `Array<string | object>`  
**默认值**: `["nsis"]`  
**说明**: 打包目标格式

**可选值**:

| 值 | 说明 | 输出 |
|----|------|------|
| `nsis` | NSIS 安装程序 | `.exe` 安装程序 |
| `portable` | 便携版 | 单个 `.exe` 文件 |
| `zip` | ZIP 压缩包 | `.zip` 文件 |
| `7z` | 7-Zip 压缩包 | `.7z` 文件 |
| `msi` | MSI 安装程序 | `.msi` 文件 |
| `appx` | Windows Store | `.appx` 文件 |

**高级配置**:

```json
{
  "target": [
    {
      "target": "nsis",
      "arch": ["x64", "ia32"]
    },
    "portable"
  ]
}
```

#### win.icon

**类型**: `string`  
**必需**: 否  
**说明**: 应用图标路径

```json
{
  "win": {
    "icon": "public/app.ico"
  }
}
```

**图标要求**:
- 格式：`.ico`
- 推荐尺寸：16x16, 32x32, 48x48, 256x256
- 最大尺寸：256x256
- 颜色深度：32位（带透明通道）

**创建图标**:

```bash
# 使用 png-to-ico
npm install -g png-to-ico
png-to-ico icon.png > app.ico

# 或使用在线工具
# https://convertio.co/zh/png-ico/
```

#### win.requestedExecutionLevel

**类型**: `string`  
**默认值**: `"asInvoker"`  
**说明**: 应用执行权限级别

**可选值**:

| 值 | 说明 | 使用场景 |
|----|------|----------|
| `asInvoker` | 继承启动者权限 | 普通应用（推荐） |
| `highestAvailable` | 尽可能高的权限 | 需要提升权限的应用 |
| `requireAdministrator` | 必须管理员权限 | 系统工具 |

#### win.signingHashAlgorithms

**类型**: `Array<string>`  
**默认值**: `["sha256"]`  
**说明**: 代码签名哈希算法

```json
{
  "win": {
    "signingHashAlgorithms": ["sha256"],
    "certificateFile": "path/to/cert.pfx",
    "certificatePassword": "password"
  }
}
```

**注意**: 需要购买代码签名证书

---

## NSIS 配置

### nsis

**类型**: `object`  
**必需**: 否  
**说明**: NSIS 安装程序配置

```json
{
  "build": {
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "allowElevation": true,
      "createDesktopShortcut": true,
      "createStartMenuShortcut": true,
      "shortcutName": "全能站长工具",
      "installerIcon": "public/app.ico",
      "uninstallerIcon": "public/app.ico",
      "installerHeader": "build/installerHeader.bmp",
      "installerSidebar": "build/installerSidebar.bmp",
      "license": "LICENSE.txt",
      "runAfterFinish": true,
      "deleteAppDataOnUninstall": false,
      "perMachine": false,
      "menuCategory": false,
      "artifactName": "${productName}-Setup-${version}.${ext}"
    }
  }
}
```

#### 基础选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `oneClick` | `boolean` | `true` | 单击安装（无界面） |
| `allowToChangeInstallationDirectory` | `boolean` | `false` | 允许选择安装目录 |
| `allowElevation` | `boolean` | `true` | 允许提升权限 |
| `perMachine` | `boolean` | `false` | 为所有用户安装 |

#### 快捷方式选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `createDesktopShortcut` | `boolean` | `true` | 创建桌面快捷方式 |
| `createStartMenuShortcut` | `boolean` | `true` | 创建开始菜单快捷方式 |
| `shortcutName` | `string` | `productName` | 快捷方式名称 |
| `menuCategory` | `boolean \| string` | `false` | 开始菜单分类 |

#### 图标和界面选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `installerIcon` | `string` | `icon` | 安装程序图标 |
| `uninstallerIcon` | `string` | `icon` | 卸载程序图标 |
| `installerHeader` | `string` | - | 安装程序头部图片（150x57） |
| `installerSidebar` | `string` | - | 安装程序侧边栏图片（164x314） |
| `installerHeaderIcon` | `string` | - | 安装程序头部图标 |

#### 行为选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `runAfterFinish` | `boolean` | `true` | 安装后运行应用 |
| `deleteAppDataOnUninstall` | `boolean` | `false` | 卸载时删除用户数据 |
| `license` | `string` | - | 许可协议文件路径 |

#### 文件名选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `artifactName` | `string` | `${productName} Setup ${version}.${ext}` | 安装程序文件名 |

**文件名变量**:
- `${productName}` - 产品名称
- `${version}` - 版本号
- `${ext}` - 文件扩展名
- `${name}` - package.json 的 name
- `${os}` - 操作系统
- `${arch}` - 架构

#### 高级选项

```json
{
  "nsis": {
    "include": "build/installer.nsh",
    "script": "build/installer.nsi",
    "warningsAsErrors": false,
    "displayLanguageSelector": false,
    "installerLanguages": ["en_US", "zh_CN"],
    "language": "2052",
    "multiLanguageInstaller": false
  }
}
```

---

## 高级配置

### compression

**类型**: `string`  
**默认值**: `"normal"`  
**说明**: 压缩级别

```json
{
  "build": {
    "compression": "maximum"
  }
}
```

**可选值**:
- `store` - 不压缩（最快）
- `normal` - 标准压缩
- `maximum` - 最大压缩（最慢，体积最小）

### asar

**类型**: `boolean | object`  
**默认值**: `true`  
**说明**: 是否使用 asar 打包

```json
{
  "build": {
    "asar": true
  }
}
```

**高级配置**:

```json
{
  "asar": {
    "smartUnpack": true,
    "ordering": "order.txt"
  }
}
```

### buildDependenciesFromSource

**类型**: `boolean`  
**默认值**: `false`  
**说明**: 是否从源代码构建依赖

```json
{
  "build": {
    "buildDependenciesFromSource": false
  }
}
```

### nodeGypRebuild

**类型**: `boolean`  
**默认值**: `false`  
**说明**: 是否重新编译原生模块

```json
{
  "build": {
    "nodeGypRebuild": false
  }
}
```

### npmRebuild

**类型**: `boolean`  
**默认值**: `true`  
**说明**: 是否执行 npm rebuild

```json
{
  "build": {
    "npmRebuild": true
  }
}
```

### publish

**类型**: `object | Array<object>`  
**必需**: 否  
**说明**: 发布配置（用于自动更新）

```json
{
  "build": {
    "publish": {
      "provider": "github",
      "owner": "your-username",
      "repo": "your-repo",
      "releaseType": "release"
    }
  }
}
```

**支持的提供商**:
- `github` - GitHub Releases
- `s3` - Amazon S3
- `generic` - 通用 HTTP 服务器
- `bintray` - Bintray

---

## 完整配置示例

### 基础配置

```json
{
  "name": "kunqiong-webtools",
  "version": "1.0.1",
  "description": "全能站长工具",
  "author": "Kunqiong",
  "build": {
    "appId": "com.kunqiong.webtools",
    "productName": "全能站长工具",
    "directories": {
      "app": "electron",
      "output": "dist-electron"
    },
    "files": [
      "**/*",
      "!**/*.map",
      "!**/*.ts",
      "!**/test/**"
    ],
    "win": {
      "target": ["nsis", "portable"],
      "icon": "public/app.ico"
    },
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "createDesktopShortcut": true,
      "createStartMenuShortcut": true
    }
  }
}
```

### 完整配置

```json
{
  "name": "kunqiong-webtools",
  "version": "1.0.1",
  "description": "全能站长工具 - 一站式站长工具集合",
  "author": "Kunqiong",
  "license": "MIT",
  "build": {
    "appId": "com.kunqiong.webtools",
    "productName": "全能站长工具",
    "copyright": "Copyright © 2024 Kunqiong",
    "directories": {
      "app": "electron",
      "output": "dist-electron",
      "buildResources": "build"
    },
    "files": [
      "**/*",
      "!dist/**/*",
      "!**/*.map",
      "!**/*.ts",
      "!**/*.d.ts",
      "!**/README*",
      "!**/*.md",
      "!**/CHANGELOG*",
      "!**/LICENSE*",
      "!**/.npmignore",
      "!**/.gitignore",
      "!**/test/**",
      "!**/tests/**",
      "!**/__tests__/**",
      "!**/*.test.js",
      "!**/*.spec.js",
      "!server/src/**/*",
      "server/node_modules/**/*"
    ],
    "asarUnpack": [
      "server/**/*"
    ],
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
    ],
    "win": {
      "target": [
        {
          "target": "nsis",
          "arch": ["x64"]
        },
        {
          "target": "portable",
          "arch": ["x64"]
        }
      ],
      "icon": "public/app.ico",
      "requestedExecutionLevel": "asInvoker",
      "artifactName": "${productName}-${version}-${arch}.${ext}"
    },
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "allowElevation": true,
      "createDesktopShortcut": true,
      "createStartMenuShortcut": true,
      "shortcutName": "全能站长工具",
      "installerIcon": "public/app.ico",
      "uninstallerIcon": "public/app.ico",
      "license": "LICENSE.txt",
      "runAfterFinish": true,
      "deleteAppDataOnUninstall": false,
      "perMachine": false,
      "menuCategory": false,
      "artifactName": "${productName}-Setup-${version}.${ext}",
      "compression": "maximum",
      "warningsAsErrors": false
    },
    "portable": {
      "artifactName": "${productName}-${version}-Portable.${ext}"
    },
    "compression": "normal",
    "asar": true,
    "buildDependenciesFromSource": false,
    "nodeGypRebuild": false,
    "npmRebuild": true
  }
}
```

---

## 配置验证

### 验证配置语法

```bash
# 使用 JSON 验证工具
npm install -g jsonlint
jsonlint package.json
```

### 测试配置

```bash
# 使用目录模式快速测试
npm run pack:dir

# 检查输出目录
dir dist-electron\win-unpacked
```

### 常见配置错误

1. **JSON 语法错误**:
   ```json
   // 错误：多余的逗号
   {
     "files": ["**/*",]
   }
   
   // 正确
   {
     "files": ["**/*"]
   }
   ```

2. **路径错误**:
   ```json
   // 错误：使用反斜杠
   {
     "icon": "public\\app.ico"
   }
   
   // 正确：使用正斜杠
   {
     "icon": "public/app.ico"
   }
   ```

3. **文件模式错误**:
   ```json
   // 错误：忘记排除前缀
   {
     "files": ["**/*.map"]
   }
   
   // 正确：使用 ! 排除
   {
     "files": ["!**/*.map"]
   }
   ```

---

## 参考资源

- [electron-builder 官方文档](https://www.electron.build/)
- [配置选项完整列表](https://www.electron.build/configuration/configuration)
- [Windows 配置](https://www.electron.build/configuration/win)
- [NSIS 配置](https://www.electron.build/configuration/nsis)
