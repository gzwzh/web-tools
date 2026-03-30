@echo off
REM ============================================================================
REM 安装程序测试准备脚本
REM 
REM 此脚本帮助准备安装程序测试环境
REM ============================================================================

echo.
echo ========================================
echo 全能站长工具 - 安装程序测试准备
echo ========================================
echo.

REM 检查是否在项目根目录
if not exist "package.json" (
    echo [错误] 请在项目根目录运行此脚本！
    pause
    exit /b 1
)

echo [1/5] 检查安装程序是否存在...
echo.

REM 查找最新的安装程序
set "INSTALLER_DIR=dist-electron"
set "INSTALLER_FILE="

if exist "%INSTALLER_DIR%" (
    for %%f in ("%INSTALLER_DIR%\全能站长工具 Setup*.exe") do (
        set "INSTALLER_FILE=%%f"
    )
)

if "%INSTALLER_FILE%"=="" (
    echo [警告] 未找到安装程序！
    echo.
    echo 是否现在生成安装程序？ (Y/N)
    set /p BUILD_NOW=
    
    if /i "%BUILD_NOW%"=="Y" (
        echo.
        echo [2/5] 生成安装程序...
        echo 这可能需要几分钟时间，请耐心等待...
        echo.
        call npm run pack
        
        if errorlevel 1 (
            echo.
            echo [错误] 安装程序生成失败！
            pause
            exit /b 1
        )
        
        REM 重新查找安装程序
        for %%f in ("%INSTALLER_DIR%\全能站长工具 Setup*.exe") do (
            set "INSTALLER_FILE=%%f"
        )
    ) else (
        echo.
        echo [提示] 请先运行 'npm run pack' 生成安装程序
        pause
        exit /b 1
    )
) else (
    echo [成功] 找到安装程序: %INSTALLER_FILE%
)

echo.
echo [3/5] 创建测试目录...

REM 创建测试目录
set "TEST_DIR=installer-test"
if not exist "%TEST_DIR%" mkdir "%TEST_DIR%"

echo [成功] 测试目录: %TEST_DIR%

echo.
echo [4/5] 复制安装程序到测试目录...

REM 复制安装程序
copy "%INSTALLER_FILE%" "%TEST_DIR%\" >nul
if errorlevel 1 (
    echo [错误] 复制安装程序失败！
    pause
    exit /b 1
)

echo [成功] 安装程序已复制到测试目录

echo.
echo [5/5] 复制测试文档...

REM 复制测试文档
copy ".kiro\specs\electron-packaging\task-9.2-installer-testing-guide.md" "%TEST_DIR%\" >nul
copy ".kiro\specs\electron-packaging\task-9.2-quick-checklist.md" "%TEST_DIR%\" >nul

echo [成功] 测试文档已复制

echo.
echo ========================================
echo 准备完成！
echo ========================================
echo.
echo 测试目录: %CD%\%TEST_DIR%
echo.
echo 下一步操作：
echo.
echo 选项1：使用Windows Sandbox测试（推荐）
echo   1. 启用Windows Sandbox（如果尚未启用）
echo   2. 启动Windows Sandbox
echo   3. 将 %TEST_DIR% 文件夹拖入Sandbox
echo   4. 在Sandbox中运行安装程序
echo.
echo 选项2：使用虚拟机测试
echo   1. 启动Windows虚拟机
echo   2. 通过共享文件夹或网络传输 %TEST_DIR% 文件夹
echo   3. 在虚拟机中运行安装程序
echo.
echo 选项3：在当前系统测试（不推荐）
echo   1. 直接在 %TEST_DIR% 中运行安装程序
echo   注意：这会在当前系统安装应用
echo.
echo 测试指南：
echo   - 详细指南: task-9.2-installer-testing-guide.md
echo   - 快速清单: task-9.2-quick-checklist.md
echo.
echo 是否现在打开测试目录？ (Y/N)
set /p OPEN_DIR=

if /i "%OPEN_DIR%"=="Y" (
    start "" "%TEST_DIR%"
)

echo.
echo 按任意键退出...
pause >nul
