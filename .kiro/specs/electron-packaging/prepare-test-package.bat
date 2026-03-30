@echo off
REM 准备测试包脚本
REM 此脚本帮助准备用于干净环境测试的文件

echo ========================================
echo 全能站长工具 - 测试包准备脚本
echo ========================================
echo.

REM 检查dist-electron目录是否存在
if not exist "dist-electron" (
    echo [错误] dist-electron 目录不存在
    echo 请先运行 npm run pack 构建应用
    pause
    exit /b 1
)

REM 创建测试包目录
set TEST_DIR=test-package
if exist "%TEST_DIR%" (
    echo [信息] 清理旧的测试包目录...
    rmdir /s /q "%TEST_DIR%"
)

echo [信息] 创建测试包目录...
mkdir "%TEST_DIR%"

REM 复制安装程序
echo [信息] 复制安装程序...
copy "dist-electron\全能站长工具 Setup 1.0.1.exe" "%TEST_DIR%\" >nul
if errorlevel 1 (
    echo [错误] 复制安装程序失败
    pause
    exit /b 1
)

REM 复制便携版
echo [信息] 复制便携版...
copy "dist-electron\全能站长工具 1.0.1.exe" "%TEST_DIR%\" >nul
if errorlevel 1 (
    echo [错误] 复制便携版失败
    pause
    exit /b 1
)

REM 复制测试文档
echo [信息] 复制测试文档...
copy ".kiro\specs\electron-packaging\task-9.1-quick-checklist.md" "%TEST_DIR%\测试检查清单.md" >nul
copy ".kiro\specs\electron-packaging\task-9.1-clean-environment-testing-guide.md" "%TEST_DIR%\详细测试指南.md" >nul

REM 创建README
echo [信息] 创建README文件...
(
echo # 全能站长工具 - 测试包
echo.
echo ## 包含文件
echo.
echo 1. **全能站长工具 Setup 1.0.1.exe** - NSIS安装程序
echo    - 完整的安装向导
echo    - 支持自定义安装目录
echo    - 创建开始菜单和桌面快捷方式
echo.
echo 2. **全能站长工具 1.0.1.exe** - 便携版
echo    - 免安装，直接运行
echo    - 适合快速测试
echo.
echo 3. **测试检查清单.md** - 快速测试检查清单
echo    - 15分钟快速测试流程
echo    - 核心测试项清单
echo.
echo 4. **详细测试指南.md** - 完整测试指南
echo    - 详细的测试步骤
echo    - 问题排查指南
echo    - 测试报告模板
echo.
echo ## 测试环境要求
echo.
echo - 干净的Windows 10/11系统
echo - 不要安装Node.js、npm、Git等开发工具
echo - 推荐使用Windows Sandbox或虚拟机
echo.
echo ## 快速开始
echo.
echo 1. 将此文件夹复制到测试环境
echo 2. 阅读"测试检查清单.md"
echo 3. 运行安装程序或便携版
echo 4. 按照检查清单进行测试
echo.
echo ## 测试目标
echo.
echo 验证应用能够在没有开发环境的Windows系统上：
echo - ✅ 成功启动
echo - ✅ 前端页面正常加载
echo - ✅ 后端API正常响应
echo - ✅ 应用图标正确显示
echo.
echo ## 支持
echo.
echo 如有问题，请查看"详细测试指南.md"中的问题排查部分。
) > "%TEST_DIR%\README.md"

echo.
echo ========================================
echo [成功] 测试包准备完成！
echo ========================================
echo.
echo 测试包位置: %TEST_DIR%\
echo.
echo 包含文件:
dir /b "%TEST_DIR%"
echo.
echo 下一步:
echo 1. 将 %TEST_DIR% 文件夹复制到测试环境
echo 2. 在测试环境中阅读 README.md
echo 3. 按照测试检查清单进行测试
echo.
pause
