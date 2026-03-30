# Electron 应用打包体积优化指南

## 快速检查清单

### 🔍 分析当前包大小
```powershell
# 检查未打包应用总大小
Get-ChildItem -Path "dist-electron/win-unpacked" -Recurse -File | 
  Measure-Object -Property Length -Sum | 
  Select-Object @{Name="TotalSizeMB";Expression={[math]::Round($_.Sum / 1MB, 2)}}, Count

# 检查各目录大小
Get-ChildItem -Path "dist-electron/win-unpacked" -Directory | 
  ForEach-Object { 
    $size = (Get-ChildItem $_.FullName -Recurse -File | Measure-Object -Property Length -Sum).Sum
    [PSCustomObject]@{Name=$_.Name; SizeMB=[math]::Round($size/1MB, 2)} 
  } | Sort-Object SizeMB -Descending

# 检查安装包大小
Get-ChildItem -Path "dist-electron" -File -Filter "*.exe" | 
  ForEach-Object { 
    [PSCustomObject]@{Name=$_.Name; SizeMB=[math]::Round($_.Length/1MB, 2)} 
  }

# 检查 locales 目录
Get-ChildItem -Path "dist-electron/win-unpacked/locales"

# 检查 node_modules 中最大的包
Get-ChildItem -Path "dist-electron/win-unpacked/resources/app.asar.unpacked/server/node_modules" -Directory | 
  ForEach-Object { 
    $size = (Get-ChildItem $_.FullName -Recurse -File -ErrorAction SilentlyContinue | 
      Measure-Object -Property Length -Sum).Sum
    [PSCustomObject]@{Name=$_.Name; SizeMB=[math]::Round($size/1MB, 2)} 
  } | Sort-Object SizeMB -Descending | Select-Object -First 15
```

## 🎯 优化策略

### 1. Electron 语言包优化 ⭐⭐⭐⭐⭐
**影响**: 最大（可节省 30-40 MB）

```json
{
  "build": {
    "electronLanguages": ["zh-CN", "en-US"]
  }
}
```

**说明**:
- Electron 默认包含 55+ 种语言
- 大多数应用只需要 1-3 种语言
- 每个语言包约 0.4-0.8 MB

**选择语言**:
- `zh-CN`: 简体中文
- `zh-TW`: 繁体中文
- `en-US`: 英文
- `ja`: 日文
- `ko`: 韩文
- 更多语言代码见 [Chromium 语言列表](https://source.chromium.org/chromium/chromium/src/+/main:ui/base/l10n/l10n_util.cc)

### 2. 压缩级别优化 ⭐⭐⭐⭐
**影响**: 中等（可节省 5-10 MB）

```json
{
  "build": {
    "compression": "maximum"
  }
}
```

**选项**:
- `store`: 不压缩（最快，最大）
- `normal`: 标准压缩（默认）
- `maximum`: 最大压缩（最慢，最小）

**权衡**:
- `maximum` 会增加 20-30% 打包时间
- 但可以显著减小安装包大小
- 推荐用于生产环境

### 3. 架构限制 ⭐⭐⭐
**影响**: 中等（避免重复构建）

```json
{
  "build": {
    "win": {
      "target": [
        { "target": "nsis", "arch": ["x64"] },
        { "target": "portable", "arch": ["x64"] }
      ]
    }
  }
}
```

**说明**:
- 现代 Windows 基本都是 64 位
- 避免构建 32 位版本
- 如需支持 32 位，使用 `["x64", "ia32"]`

### 4. 文件过滤优化 ⭐⭐⭐⭐
**影响**: 中等（可节省 3-10 MB）

```json
{
  "build": {
    "files": [
      "**/*",
      // 排除源代码
      "!**/*.ts",
      "!**/*.tsx",
      "!**/*.map",
      
      // 排除文档
      "!**/README*",
      "!**/*.md",
      "!**/CHANGELOG*",
      "!**/LICENSE*",
      
      // 排除配置文件
      "!**/.eslintrc*",
      "!**/.prettierrc*",
      "!**/tsconfig*.json",
      "!**/jest.config*",
      
      // 排除测试
      "!**/test/**",
      "!**/tests/**",
      "!**/__tests__/**",
      "!**/*.test.js",
      "!**/*.spec.js",
      
      // 排除 node_modules 中的文档和测试
      "!**/node_modules/*/{CHANGELOG.md,README.md,README,readme.md,readme}",
      "!**/node_modules/*/{test,__tests__,tests,powered-test,example,examples}",
      "!**/node_modules/*.d.ts",
      "!**/node_modules/.bin",
      
      // 排除临时文件
      "!**/*.{iml,o,hprof,orig,pyc,pyo,rbc,swp,csproj,sln,xproj}",
      "!**/{.DS_Store,.git,.hg,.svn,CVS,RCS,SCCS}",
      "!**/{thumbs.db,.flowconfig,.idea,.vs,.nyc_output}",
      
      // 排除 CI/CD 配置
      "!**/{appveyor.yml,.travis.yml,circle.yml}",
      "!**/{npm-debug.log,yarn.lock,.yarn-integrity,.yarn-metadata.json}"
    ]
  }
}
```

### 5. 移除 Package Scripts ⭐⭐
**影响**: 小（可节省 1-2 MB）

```json
{
  "build": {
    "removePackageScripts": true
  }
}
```

**说明**:
- 从 node_modules 的 package.json 中移除 scripts 字段
- 打包后的应用不需要这些脚本

### 6. asar 打包优化 ⭐⭐⭐
**影响**: 中等（提高加载速度，略微减小体积）

```json
{
  "build": {
    "asar": true,
    "asarUnpack": [
      "server/**/*",
      "**/*.node"
    ]
  }
}
```

**说明**:
- `asar: true`: 将应用打包成单个 asar 文件
- `asarUnpack`: 需要解包的文件（如 native 模块、需要动态加载的文件）

### 7. 差异化更新 ⭐⭐
**影响**: 不减小初始包大小，但减小更新包大小

```json
{
  "build": {
    "nsis": {
      "differentialPackage": true
    }
  }
}
```

**说明**:
- 生成 .blockmap 文件
- 支持增量更新
- 用户更新时只需下载变化部分

## 🔧 高级优化

### 前端优化

#### 1. 代码分割
```typescript
// 路由级别的代码分割
const Home = lazy(() => import('./pages/Home'))
const Tools = lazy(() => import('./pages/Tools'))

<Suspense fallback={<Loading />}>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/tools" element={<Tools />} />
  </Routes>
</Suspense>
```

#### 2. Vite 构建优化
```typescript
// vite.config.ts
export default defineConfig({
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['lucide-react'],
          'utils-vendor': ['crypto-js', 'date-fns']
        }
      }
    }
  }
})
```

#### 3. 图片优化
```bash
# 使用 sharp 压缩图片
npm install sharp --save-dev

# 转换为 WebP
sharp input.png -o output.webp
```

### 后端优化

#### 1. 依赖审查
```bash
# 分析依赖大小
npm install -g cost-of-modules
cost-of-modules --no-install

# 查找替代方案
npm install -g bundle-phobia-cli
bundle-phobia [package-name]
```

#### 2. 移除未使用的依赖
```bash
# 检查未使用的依赖
npm install -g depcheck
depcheck

# 移除未使用的依赖
npm uninstall [package-name]
```

#### 3. 使用更小的替代库
| 原库 | 大小 | 替代方案 | 大小 | 节省 |
|------|------|----------|------|------|
| moment | 288 KB | date-fns | 78 KB | 210 KB |
| lodash | 531 KB | lodash-es (部分导入) | ~50 KB | 480 KB |
| axios | 142 KB | native fetch | 0 KB | 142 KB |
| underscore | 860 KB | lodash-es | ~50 KB | 810 KB |

## 📊 优化效果评估

### 优化前检查
```bash
npm run pack
```

记录:
- 未打包应用大小
- 安装程序大小
- locales 目录大小
- 主要目录大小

### 应用优化
按照上述策略修改 package.json

### 优化后检查
```bash
npm run pack
```

对比:
- 总体积减少百分比
- 各部分优化效果
- 功能完整性测试

### 功能测试
- [ ] 应用正常启动
- [ ] 界面显示正常
- [ ] 所有功能正常工作
- [ ] 语言切换正常（如果支持）
- [ ] 后端 API 正常响应

## 🎯 优化目标

### 小型应用（< 50 MB）
- ✅ 语言包优化
- ✅ 文件过滤
- ✅ 压缩优化
- ⚠️ 代码分割（可选）

### 中型应用（50-100 MB）
- ✅ 所有基础优化
- ✅ 代码分割
- ✅ 依赖审查
- ⚠️ 图片优化

### 大型应用（> 100 MB）
- ✅ 所有优化措施
- ✅ 模块化架构
- ✅ 动态加载
- ✅ CDN 资源（如果适用）

## 📈 优化效果预期

| 优化措施 | 预期节省 | 难度 | 推荐度 |
|----------|----------|------|--------|
| 语言包优化 | 30-40 MB | ⭐ | ⭐⭐⭐⭐⭐ |
| 压缩优化 | 5-10 MB | ⭐ | ⭐⭐⭐⭐ |
| 文件过滤 | 3-10 MB | ⭐⭐ | ⭐⭐⭐⭐ |
| 架构限制 | 避免重复 | ⭐ | ⭐⭐⭐ |
| 代码分割 | 5-15 MB | ⭐⭐⭐ | ⭐⭐⭐ |
| 依赖优化 | 1-5 MB | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| 图片优化 | 2-10 MB | ⭐⭐ | ⭐⭐⭐ |

## ⚠️ 常见问题

### Q: 优化后应用无法启动？
A: 检查是否排除了必要的文件，特别是:
- native 模块（.node 文件）
- 动态加载的资源
- 后端服务器代码

### Q: 语言包优化后界面显示异常？
A: 确保包含了应用使用的语言:
```json
"electronLanguages": ["zh-CN", "en-US"]
```

### Q: 压缩后打包时间太长？
A: 可以使用 `normal` 压缩或在开发时使用 `store`:
```json
"compression": "normal"  // 或 "store"
```

### Q: 如何验证优化效果？
A: 使用本指南开头的 PowerShell 命令进行对比

## 📚 参考资料

- [electron-builder 官方文档](https://www.electron.build/)
- [Electron 应用优化指南](https://www.electronjs.org/docs/latest/tutorial/performance)
- [Vite 构建优化](https://vitejs.dev/guide/build.html)
- [Bundle Phobia](https://bundlephobia.com/) - 检查包大小
- [Package Phobia](https://packagephobia.com/) - 检查安装大小

## 🎉 总结

通过系统的优化策略，可以显著减小 Electron 应用的打包体积。建议优先实施:

1. **语言包优化** - 最大效果，最简单
2. **压缩优化** - 显著效果，无副作用
3. **文件过滤** - 中等效果，需要仔细配置
4. **架构限制** - 避免不必要的构建

记住：**优化后必须进行完整的功能测试！**
