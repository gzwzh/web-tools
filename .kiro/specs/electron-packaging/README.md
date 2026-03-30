# Electron 应用打包文档

欢迎使用全能站长工具 Electron 应用打包文档！本文档集提供了完整的打包指南、配置说明和故障排查方法。

---

## 📚 文档导航

### 🚀 [快速参考 (QUICK-REFERENCE.md)](./QUICK-REFERENCE.md)

**适合**: 已经熟悉打包流程，需要快速查找命令的开发者

**内容**:
- 常用打包命令
- 快速故障排查
- 重要路径速查
- 测试清单

**使用场景**: 日常打包、快速查找命令

---

### 📖 [完整打包指南 (PACKAGING-GUIDE.md)](./PACKAGING-GUIDE.md)

**适合**: 首次打包或需要深入了解打包流程的开发者

**内容**:
- 打包流程详解（6个步骤）
- 配置选项说明
- 常见问题与解决方案（8个问题）
- 高级配置（代码签名、自动更新等）
- 故障排查技巧

**使用场景**: 学习打包流程、解决复杂问题、配置高级功能

---

### 🔧 [故障排查指南 (TROUBLESHOOTING.md)](./TROUBLESHOOTING.md)

**适合**: 遇到打包或运行问题的开发者

**内容**:
- 构建阶段问题（3个问题）
- 打包阶段问题（3个问题）
- 运行时问题（3个问题）
- 图标问题（2个问题）
- 性能问题（2个问题）
- 环境问题（2个问题）

**使用场景**: 打包失败、应用无法启动、图标显示错误等

---

### ⚙️ [配置参考 (CONFIGURATION-REFERENCE.md)](./CONFIGURATION-REFERENCE.md)

**适合**: 需要自定义打包配置的开发者

**内容**:
- 基础配置（appId, productName, directories）
- 文件配置（files, extraResources, asarUnpack）
- Windows 配置（target, icon, requestedExecutionLevel）
- NSIS 配置（完整的安装程序选项）
- 高级配置（compression, asar, publish）
- 完整配置示例

**使用场景**: 修改打包配置、添加新功能、优化打包结果

---

## 🎯 快速开始

### 第一次打包？

1. 阅读 [快速参考](./QUICK-REFERENCE.md) 了解基本命令
2. 执行一键打包：
   ```bash
   npm run pack
   ```
3. 如果遇到问题，查看 [故障排查指南](./TROUBLESHOOTING.md)

### 需要修改配置？

1. 查看 [配置参考](./CONFIGURATION-REFERENCE.md) 了解所有选项
2. 修改 `package.json` 中的 `build` 配置
3. 使用 `npm run pack:dir` 快速测试
4. 使用 `npm run pack` 生成最终安装程序

### 遇到问题？

1. 查看 [故障排查指南](./TROUBLESHOOTING.md) 找到对应问题
2. 按照解决步骤操作
3. 如果问题仍未解决，查看 [完整打包指南](./PACKAGING-GUIDE.md) 的详细说明

---

## 📋 常用命令速查

```bash
# 一键打包（推荐）
npm run pack

# 快速测试（不生成安装程序）
npm run pack:dir

# 仅预构建
npm run prebuild

# 仅执行 electron-builder
npm run build:electron

# 清理构建产物
rmdir /s /q electron\dist
rmdir /s /q dist-electron
```

---

## 🗂️ 文档结构

```
.kiro/specs/electron-packaging/
├── README.md                           # 本文件 - 文档导航
├── QUICK-REFERENCE.md                  # 快速参考
├── PACKAGING-GUIDE.md                  # 完整打包指南
├── TROUBLESHOOTING.md                  # 故障排查指南
├── CONFIGURATION-REFERENCE.md          # 配置参考
├── requirements.md                     # 需求文档
├── design.md                           # 设计文档
├── tasks.md                            # 任务列表
└── [其他测试和验证文档]
```

---

## 🎓 学习路径

### 初学者路径

1. **第一步**: 阅读 [快速参考](./QUICK-REFERENCE.md)
   - 了解基本命令
   - 执行第一次打包

2. **第二步**: 阅读 [完整打包指南](./PACKAGING-GUIDE.md) 的"打包流程详解"
   - 理解打包的6个步骤
   - 了解每个步骤的作用

3. **第三步**: 实践打包
   - 执行 `npm run pack`
   - 测试生成的安装程序

4. **第四步**: 遇到问题时查看 [故障排查指南](./TROUBLESHOOTING.md)

### 进阶路径

1. **自定义配置**: 阅读 [配置参考](./CONFIGURATION-REFERENCE.md)
   - 修改应用图标
   - 自定义安装程序界面
   - 优化打包体积

2. **高级功能**: 阅读 [完整打包指南](./PACKAGING-GUIDE.md) 的"高级配置"
   - 代码签名
   - 自动更新
   - 多平台打包

3. **性能优化**: 阅读 [故障排查指南](./TROUBLESHOOTING.md) 的"性能问题"
   - 减小打包体积
   - 加快打包速度

---

## 🔍 按场景查找

### 场景：首次打包

**推荐阅读**:
1. [快速参考](./QUICK-REFERENCE.md) - 了解基本命令
2. [完整打包指南](./PACKAGING-GUIDE.md) - 第2章"快速开始"

**关键命令**:
```bash
npm run pack
```

---

### 场景：打包失败

**推荐阅读**:
1. [故障排查指南](./TROUBLESHOOTING.md) - 第1章"构建阶段问题"
2. [故障排查指南](./TROUBLESHOOTING.md) - 第2章"打包阶段问题"

**快速解决**:
```bash
# 清理并重试
rmdir /s /q electron\dist
rmdir /s /q dist-electron
npm run pack
```

---

### 场景：应用无法启动

**推荐阅读**:
1. [故障排查指南](./TROUBLESHOOTING.md) - 第3章"运行时问题"
2. [完整打包指南](./PACKAGING-GUIDE.md) - 第5章"常见问题与解决方案"

**调试步骤**:
```bash
# 使用未打包版本调试
npm run pack:dir
cd dist-electron\win-unpacked
全能站长工具.exe

# 查看日志
type %APPDATA%\kunqiong-webtools\server.log
```

---

### 场景：图标显示错误

**推荐阅读**:
1. [故障排查指南](./TROUBLESHOOTING.md) - 第4章"图标问题"
2. [完整打包指南](./PACKAGING-GUIDE.md) - 问题2"应用图标显示为默认图标"

**检查清单**:
- [ ] `public/app.ico` 文件存在
- [ ] 图标格式正确（.ico，包含多个尺寸）
- [ ] `app.setAppUserModelId()` 已设置
- [ ] Windows 图标缓存已清除

---

### 场景：修改打包配置

**推荐阅读**:
1. [配置参考](./CONFIGURATION-REFERENCE.md) - 查找需要的配置选项
2. [完整打包指南](./PACKAGING-GUIDE.md) - 第4章"配置选项说明"

**配置文件**: `package.json` 中的 `build` 字段

**测试配置**:
```bash
# 快速测试（不生成安装程序）
npm run pack:dir
```

---

### 场景：优化打包体积

**推荐阅读**:
1. [故障排查指南](./TROUBLESHOOTING.md) - 问题13"打包体积过大"
2. [完整打包指南](./PACKAGING-GUIDE.md) - 问题5"打包体积过大"

**优化方法**:
- 排除不必要的文件（`files` 配置）
- 使用生产依赖（`npm install --production`）
- 启用压缩（`compression: "maximum"`）

---

### 场景：在干净环境测试

**推荐阅读**:
1. [故障排查指南](./TROUBLESHOOTING.md) - 第6章"环境问题"
2. 现有测试文档：
   - `task-9.1-clean-environment-testing-guide.md`
   - `task-9.2-installer-testing-guide.md`

**测试环境**:
- Windows Sandbox
- 虚拟机（VirtualBox, VMware）
- 干净的物理机

---

## 📊 文档对比

| 文档 | 长度 | 深度 | 适合场景 |
|------|------|------|----------|
| 快速参考 | ⭐ | ⭐ | 日常使用、快速查找 |
| 完整指南 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 学习、深入理解 |
| 故障排查 | ⭐⭐⭐⭐ | ⭐⭐⭐ | 解决问题 |
| 配置参考 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 自定义配置 |

---

## 🆘 获取帮助

### 文档内查找

1. 使用 Ctrl+F 在文档中搜索关键词
2. 查看文档目录快速定位章节
3. 参考"按场景查找"部分

### 外部资源

- [electron-builder 官方文档](https://www.electron.build/)
- [Electron 官方文档](https://www.electronjs.org/docs)
- [GitHub Issues](https://github.com/electron-userland/electron-builder/issues)

### 联系开发团队

如果文档无法解决您的问题，请联系开发团队并提供：
- 错误信息
- 日志文件（`%APPDATA%\kunqiong-webtools\server.log`）
- 打包配置（`package.json` 中的 `build` 部分）
- 操作系统和 Node.js 版本

---

## 📝 文档维护

### 更新记录

| 日期 | 版本 | 变更说明 |
|------|------|---------|
| 2024-01 | 1.0.0 | 初始版本，包含4个主要文档 |

### 贡献指南

如果您发现文档中的错误或有改进建议：
1. 记录问题和建议
2. 提交给开发团队
3. 或直接修改文档并提交 PR

---

## ✅ 文档完整性检查

- [x] 快速参考文档
- [x] 完整打包指南
- [x] 故障排查指南
- [x] 配置参考文档
- [x] README 导航文档
- [x] 需求文档
- [x] 设计文档
- [x] 任务列表

---

## 🎉 开始使用

现在您已经了解了文档结构，可以开始使用了！

**推荐起点**:
- 如果您是新手：从 [快速参考](./QUICK-REFERENCE.md) 开始
- 如果您遇到问题：查看 [故障排查指南](./TROUBLESHOOTING.md)
- 如果您需要自定义：参考 [配置参考](./CONFIGURATION-REFERENCE.md)
- 如果您想深入学习：阅读 [完整打包指南](./PACKAGING-GUIDE.md)

祝您打包顺利！🚀
