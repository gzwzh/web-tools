# Implementation Plan: Electron应用打包配置

## Overview

本实施计划将electron-builder打包配置分解为一系列可执行的任务。实施顺序遵循：配置准备 → 构建脚本 → 打包配置 → 测试验证的流程，确保每个步骤都能独立验证并为下一步奠定基础。

## Tasks

- [x] 1. 安装和配置electron-builder依赖
  - 在根package.json中添加electron-builder作为devDependency
  - 安装fs-extra用于文件操作
  - 安装cross-env用于跨平台环境变量设置
  - _Requirements: 1.1, 3.4_

- [ ] 2. 创建预构建脚本
  - [x] 2.1 创建scripts/prebuild.js文件
    - 实现清理旧构建产物的逻辑（删除electron/dist和dist-electron目录）
    - 实现前端构建调用（执行npm run build）
    - 实现前端产物复制（从dist复制到electron/dist）
    - 实现图标文件复制（从public/app.ico复制到electron/app.ico）
    - 实现后端构建调用（在electron/server目录执行npm run build）
    - 添加详细的控制台输出显示构建进度
    - _Requirements: 4.2, 4.3, 4.4_

  - [ ]* 2.2 编写预构建脚本的单元测试
    - 测试清理功能是否正确删除目录
    - 测试文件复制功能是否保持文件完整性
    - 测试错误处理逻辑
    - _Requirements: 4.2, 4.3, 4.4_

- [ ] 3. 配置electron-builder
  - [x] 3.1 在根package.json中添加build配置
    - 配置appId为"com.kunqiong.webtools"
    - 配置productName为"全能站长工具"
    - 配置directories.output为"dist-electron"
    - 配置files数组，包含electron目录但排除源代码
    - 配置extraResources，包含前端dist、后端server和图标文件
    - _Requirements: 1.1, 1.2, 2.1, 2.2, 2.3, 2.4, 2.5_

  - [x] 3.2 配置Windows平台特定选项
    - 配置win.target为["nsis", "portable"]
    - 配置win.icon为"public/app.ico"
    - 配置win.requestedExecutionLevel为"asInvoker"
    - _Requirements: 1.3, 5.1_

  - [x] 3.3 配置NSIS安装程序选项
    - 配置nsis.oneClick为false（允许自定义安装）
    - 配置nsis.allowToChangeInstallationDirectory为true
    - 配置nsis.createDesktopShortcut为true
    - 配置nsis.createStartMenuShortcut为true
    - 配置nsis.shortcutName为"全能站长工具"
    - 添加nsis.installerIcon和nsis.uninstallerIcon配置
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

  - [-] 3.4 编写配置验证测试

    - 验证build配置的JSON结构有效性
    - 验证files模式能正确匹配文件
    - 验证extraResources路径配置正确
    - _Requirements: 1.1, 2.5_

- [ ] 4. 更新package.json脚本
  - [x] 4.1 添加构建相关脚本
    - 添加"prebuild": "node scripts/prebuild.js"
    - 添加"build:electron": "electron-builder --win"
    - 添加"pack": "npm run prebuild && npm run build:electron"
    - 添加"pack:dir": "npm run prebuild && electron-builder --win --dir"（用于测试）
    - _Requirements: 4.1, 4.5_

  - [x] 4.2 更新electron/package.json
    - 确保name、version、description字段正确
    - 确保main字段指向"main.js"
    - 添加author和license字段
    - _Requirements: 1.4_

- [ ] 5. 优化主进程路径解析
  - [x] 5.1 更新electron/main.js中的路径解析逻辑
    - 确保isDev变量使用app.isPackaged判断
    - 更新serverPath的开发和生产环境路径
    - 更新staticPath的开发和生产环境路径
    - 更新iconPath的开发和生产环境路径，添加多个备选路径
    - 添加文件存在性检查和警告日志
    - _Requirements: 6.4, 5.4_

  - [ ]* 5.2 编写路径解析单元测试
    - 测试开发环境路径解析
    - 测试生产环境路径解析
    - 测试图标路径回退逻辑
    - _Requirements: 6.4_

- [ ] 6. 配置文件过滤和优化
  - [x] 6.1 优化electron-builder的files配置
    - 排除electron/server/src目录（TypeScript源代码）
    - 排除electron/server/node_modules中的开发依赖
    - 排除不必要的文件（.map, .ts, README等）
    - 添加必要的文件包含规则
    - _Requirements: 3.2, 3.3_

  - [x] 6.2 配置asarUnpack选项
    - 将electron/server目录配置为不打包到asar（因为需要fork子进程）
    - 确保node_modules可以被正确访问
    - _Requirements: 3.3, 6.3_

- [ ] 7. 创建图标资源
  - [x] 7.1 准备应用图标文件
    - 确认public/app.ico存在且格式正确
    - 如果需要，使用png-to-ico工具生成多尺寸ico文件
    - 复制图标到electron目录用于开发环境
    - _Requirements: 5.1, 5.4_

  - [x] 7.2 配置App User Model ID
    - 在electron/main.js中添加app.setAppUserModelId调用
    - 使用与appId一致的标识符
    - _Requirements: 5.5_

- [ ] 8. 测试打包流程
  - [x] 8.1 执行测试打包
    - 运行npm run pack:dir生成未打包的应用目录
    - 检查dist-electron/win-unpacked目录结构
    - 验证resources目录包含所有必需文件
    - 验证应用能够在本地启动
    - _Requirements: 8.1, 8.5_

  - [x] 8.2 执行完整打包
    - 运行npm run pack生成安装程序和便携版
    - 验证生成的文件名包含版本号
    - 验证文件大小合理（不包含不必要的文件）
    - _Requirements: 8.2, 8.3_

  - [ ]* 8.3 编写端到端测试
    - 创建自动化测试脚本验证打包流程
    - 测试在干净环境中的应用安装和启动
    - 验证所有核心功能正常工作
    - _Requirements: 6.5, 6.6_

- [ ] 9. 验证独立运行能力
  - [-] 9.1 在干净的Windows环境中测试
    - 在没有Node.js的Windows虚拟机或Windows Sandbox中安装应用
    - 验证应用能够成功启动
    - 验证前端页面正常加载
    - 验证后端API正常响应
    - 验证应用图标正确显示
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 5.2, 5.3, 5.4_

  - [x] 9.2 测试安装程序功能
    - 测试自定义安装目录功能
    - 测试桌面快捷方式创建
    - 测试开始菜单快捷方式创建
    - 测试静默安装模式（使用/S参数）
    - 测试卸载功能
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ] 10. 文档和优化
  - [x] 10.1 创建打包文档
    - 编写打包流程说明文档
    - 记录常见问题和解决方案
    - 添加打包命令使用示例
    - 记录打包配置的各个选项说明
    - _Requirements: 4.1_

  - [x] 10.2 优化打包体积
    - 分析打包后的文件大小
    - 识别并排除不必要的大文件
    - 优化node_modules的包含策略
    - 考虑使用electron-builder的压缩选项
    - _Requirements: 3.2_

- [x] 11. Checkpoint - 确保所有测试通过
  - 确保所有测试通过，如有问题请询问用户

## Notes

- 任务按照依赖顺序排列，建议按顺序执行
- 标记为`*`的任务为可选测试任务，可以跳过以加快MVP开发
- 每个任务都引用了具体的需求编号，便于追溯
- 建议在虚拟机或Windows Sandbox中测试打包后的应用，避免污染开发环境
- 打包过程可能需要较长时间，建议在网络良好的环境下进行
- 首次打包时electron-builder会下载Electron运行时，需要耐心等待
