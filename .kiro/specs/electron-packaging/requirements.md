# Requirements Document

## Introduction

本规范定义了全能站长工具Electron应用的完整打包配置需求。该应用是一个基于Electron的桌面应用，集成了React前端、Vite构建工具和Node.js Express后端服务器。打包配置需要确保应用能够在没有任何开发环境的Windows电脑上独立运行，并正确显示自定义应用图标。

## Glossary

- **Electron_Builder**: Electron应用打包工具，用于创建可分发的安装包
- **Main_Process**: Electron主进程，负责应用生命周期管理和窗口创建
- **Renderer_Process**: Electron渲染进程，运行前端React应用
- **Backend_Server**: Node.js Express服务器，提供API服务
- **Build_Artifacts**: 构建产物，包括前端dist目录和后端编译文件
- **App_Icon**: 应用图标文件（public/app.ico）
- **Packaged_App**: 打包后的可执行应用
- **Installer**: Windows安装程序（.exe）
- **Portable_App**: 免安装的可执行文件
- **Resources_Directory**: 打包后的资源目录，包含应用运行所需的所有文件

## Requirements

### Requirement 1: Electron Builder配置

**User Story:** 作为开发者，我需要配置electron-builder，以便能够将应用打包成Windows可执行文件和安装包。

#### Acceptance Criteria

1. THE Electron_Builder SHALL be configured in package.json with complete build settings
2. WHEN electron-builder is configured, THE System SHALL specify Windows as the target platform
3. THE Electron_Builder SHALL include configuration for both NSIS installer and portable executable
4. THE Electron_Builder SHALL specify the correct entry point (electron/main.js)
5. WHERE icon configuration is needed, THE System SHALL use public/app.ico as the application icon

### Requirement 2: 资源文件打包

**User Story:** 作为开发者，我需要确保所有必要的资源文件都被打包进应用，以便应用能够在目标机器上正常运行。

#### Acceptance Criteria

1. WHEN building the application, THE System SHALL include the frontend build artifacts (dist directory)
2. WHEN building the application, THE System SHALL include the backend server code (electron/server directory)
3. WHEN building the application, THE System SHALL include all backend dependencies from electron/server/node_modules
4. WHEN building the application, THE System SHALL include the application icon (public/app.ico)
5. THE System SHALL copy resources to the correct locations in the packaged application

### Requirement 3: 依赖管理

**User Story:** 作为开发者，我需要正确管理应用依赖，以便打包后的应用包含所有运行时依赖但排除开发依赖。

#### Acceptance Criteria

1. THE System SHALL include all production dependencies in the packaged application
2. THE System SHALL exclude development dependencies from the packaged application
3. WHEN packaging backend server, THE System SHALL include backend server's production dependencies
4. THE System SHALL use electron-builder's dependency detection to automatically include required modules
5. WHERE native modules exist, THE System SHALL rebuild them for the target platform

### Requirement 4: 构建流程

**User Story:** 作为开发者，我需要一个简单的构建命令，以便能够一键完成前端构建、后端构建和应用打包。

#### Acceptance Criteria

1. THE System SHALL provide a single npm script to execute the complete build process
2. WHEN the build script is executed, THE System SHALL first build the frontend using Vite
3. WHEN the frontend build completes, THE System SHALL copy frontend artifacts to electron/dist
4. WHEN frontend artifacts are copied, THE System SHALL build the backend server
5. WHEN all builds complete, THE System SHALL execute electron-builder to create the packaged application

### Requirement 5: 图标配置

**User Story:** 作为用户，我希望应用使用自定义图标而不是Electron默认图标，以便应用具有专业的品牌形象。

#### Acceptance Criteria

1. THE System SHALL use public/app.ico as the application icon for Windows
2. WHEN the application is installed, THE System SHALL display the custom icon in the Start Menu
3. WHEN the application is running, THE System SHALL display the custom icon in the taskbar
4. WHEN the application executable is viewed in File Explorer, THE System SHALL display the custom icon
5. THE System SHALL set the App User Model ID to ensure correct icon display in Windows

### Requirement 6: 独立运行能力

**User Story:** 作为最终用户，我希望应用能够在没有Node.js、npm等开发环境的电脑上运行，以便我可以在任何Windows电脑上使用该应用。

#### Acceptance Criteria

1. THE Packaged_App SHALL include the Electron runtime
2. THE Packaged_App SHALL include the Node.js runtime
3. THE Packaged_App SHALL include all required npm packages
4. WHEN the application is launched, THE System SHALL start without requiring external dependencies
5. THE Packaged_App SHALL be self-contained and not require internet connection for core functionality

### Requirement 7: 安装包配置

**User Story:** 作为用户，我需要一个标准的Windows安装程序，以便能够方便地安装和卸载应用。

#### Acceptance Criteria

1. THE System SHALL generate an NSIS-based Windows installer (.exe)
2. WHEN the installer runs, THE System SHALL allow users to choose installation directory
3. WHEN installation completes, THE System SHALL create Start Menu shortcuts
4. WHEN installation completes, THE System SHALL create Desktop shortcuts (optional)
5. THE Installer SHALL support silent installation mode for enterprise deployment

### Requirement 8: 打包输出

**User Story:** 作为开发者，我需要清晰的打包输出结构，以便能够轻松找到和分发打包后的文件。

#### Acceptance Criteria

1. THE System SHALL output packaged files to a dedicated output directory (dist-electron)
2. WHEN packaging completes, THE System SHALL generate both installer and portable executable
3. THE System SHALL include version information in the output filenames
4. THE System SHALL generate checksums for packaged files
5. THE System SHALL provide clear console output showing packaging progress and results
