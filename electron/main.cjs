const { app, BrowserWindow, Menu, ipcMain, shell, dialog } = require('electron')
const path = require('path')
const { fork, spawn } = require('child_process')
const net = require('net')
const fs = require('fs')

// 鎹曡幏鏈鐞嗙殑寮傚父锛岄槻姝㈡暣涓簲鐢ㄩ棯閫€
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error)
})

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason)
})

if (process.env.KQ_USER_DATA_DIR) {
  fs.mkdirSync(process.env.KQ_USER_DATA_DIR, { recursive: true })
  app.setPath('userData', process.env.KQ_USER_DATA_DIR)
}

app.setAppUserModelId('com.kunqiong.webtools')
app.disableHardwareAcceleration()

const gotSingleInstanceLock = app.requestSingleInstanceLock()
if (!gotSingleInstanceLock) {
  app.quit()
}

let mainWindow = null
let serverProcess = null
let currentAppUrl = null
let loadRetryTimer = null
let isQuitting = false
let startupRecovered = false
let appLoadedOnce = false
let loadAttempts = 0

function createLoadingHtml(message = 'Starting Kunqiong WebTools...') {
  return `<!doctype html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <title>Kunqiong WebTools</title>
      <style>
        :root { color-scheme: light; }
        * { box-sizing: border-box; }
        body {
          margin: 0;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: "Segoe UI", system-ui, sans-serif;
          background: linear-gradient(135deg, #eef2ff, #f8fafc 60%, #e0f2fe);
          color: #0f172a;
        }
        .card {
          width: min(420px, calc(100vw - 48px));
          padding: 28px 24px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.92);
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.12);
          text-align: center;
        }
        .spinner {
          width: 42px;
          height: 42px;
          margin: 0 auto 16px;
          border: 4px solid rgba(99, 102, 241, 0.15);
          border-top-color: #6366f1;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        .title {
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 10px;
        }
        .message {
          font-size: 14px;
          color: #475569;
          line-height: 1.6;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="spinner"></div>
        <div class="title">Kunqiong WebTools</div>
        <div class="message">${message}</div>
      </div>
    </body>
  </html>`
}

function getLoadingUrl(message) {
  return `data:text/html;charset=UTF-8,${encodeURIComponent(createLoadingHtml(message))}`
}

function ensureWindowVisible() {
  if (!mainWindow || mainWindow.isDestroyed()) {
    return
  }

  if (mainWindow.isMinimized()) {
    mainWindow.restore()
  }

  mainWindow.setSkipTaskbar(false)
  mainWindow.show()
  mainWindow.moveTop()
  mainWindow.focus()
  mainWindow.flashFrame(true)

  setTimeout(() => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.flashFrame(false)
    }
  }, 1200)
}

function clearLoadRetryTimer() {
  if (loadRetryTimer) {
    clearTimeout(loadRetryTimer)
    loadRetryTimer = null
  }
}

function scheduleReload() {
  clearLoadRetryTimer()
  loadRetryTimer = setTimeout(() => {
    if (!mainWindow || mainWindow.isDestroyed() || !currentAppUrl) {
      return
    }

    console.log('Retrying to load app:', currentAppUrl)
    mainWindow.loadURL(currentAppUrl).catch((error) => {
      console.error('Retry load failed:', error)
      scheduleReload()
    })
  }, 1500)
}

function checkPort(port) {
  return new Promise((resolve) => {
    const server = net.createServer()

    server.once('error', () => resolve(false))
    server.once('listening', () => {
      server.close(() => resolve(true))
    })

    server.listen(port, '127.0.0.1')
  })
}

function waitForServer(port, retries = 30) {
  return new Promise((resolve, reject) => {
    let tries = 0

    const check = () => {
      const client = new net.Socket()

      client.once('connect', () => {
        client.destroy()
        resolve()
      })

      client.once('error', () => {
        client.destroy()
        tries += 1
        if (tries > retries) {
          reject(new Error(`Server start timeout on port ${port}`))
          return
        }
        setTimeout(check, 1000)
      })

      client.connect(port, '127.0.0.1')
    }

    check()
  })
}

function resolveServerPath(isDev) {
  const possiblePaths = isDev
    ? [
        path.join(__dirname, 'server/index.mjs'),
        path.join(__dirname, 'server/index.js')
      ]
    : [
        path.join(process.resourcesPath, 'server/index.mjs'),
        path.join(process.resourcesPath, 'server/index.js'),
        path.join(process.resourcesPath, 'server/dist/index.js')
      ]

  return possiblePaths.find((item) => fs.existsSync(item)) || possiblePaths[0]
}

function resolveStaticPath(isDev) {
  return isDev
    ? path.join(__dirname, 'dist')
    : path.join(process.resourcesPath, 'dist')
}

function resolveIndexFile(isDev) {
  return path.join(resolveStaticPath(isDev), 'index.html')
}

function resolveIconPath(isDev) {
  const possibleIcons = isDev
    ? [path.join(__dirname, 'app.ico')]
    : [
        path.join(process.resourcesPath, 'app.ico'),
        path.join(process.resourcesPath, 'buildResources', 'icon.ico'),
        path.join(app.getAppPath(), '..', 'app.ico'),
      ]

  return possibleIcons.find((item) => fs.existsSync(item)) || possibleIcons[0]
}

function getAppUrl() {
  const devUrl = process.env.VITE_DEV_SERVER_URL
  if (devUrl) {
    return devUrl
  }

  const indexFile = resolveIndexFile(false)
  return `file://${indexFile}`
}

async function waitForDevServer(url) {
  const parsedUrl = new URL(url)
  const port = Number(parsedUrl.port || 80)
  if (!port) return

  const occupied = await checkPort(port)
  if (occupied) {
    await waitForServer(port)
  }
}

function startServerIfNeeded() {
  const isDev = Boolean(process.env.VITE_DEV_SERVER_URL)
  if (isDev) {
    return
  }

  const serverPath = resolveServerPath(false)
  if (!fs.existsSync(serverPath)) {
    console.warn('Server bundle not found:', serverPath)
    return
  }

  serverProcess = fork(serverPath, [], {
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_ENV: 'production',
    },
  })

  serverProcess.on('exit', (code, signal) => {
    console.log('Server process exited:', { code, signal })
    serverProcess = null
  })
}

function createWindow() {
  const isDev = Boolean(process.env.VITE_DEV_SERVER_URL)
  const icon = resolveIconPath(isDev)

  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    show: false,
    autoHideMenuBar: true,
    icon,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'preload.cjs'),
      webSecurity: false
    }
  })

  currentAppUrl = getAppUrl()
  const loadingMessage = isDev
    ? 'Connecting to dev server...'
    : 'Loading application...'

  mainWindow.loadURL(getLoadingUrl(loadingMessage)).catch((error) => {
    console.error('Failed to load initial loading page:', error)
  })

  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.on('did-finish-load', () => {
    appLoadedOnce = true
    startupRecovered = false
    loadAttempts = 0
    clearLoadRetryTimer()
  })

  mainWindow.webContents.on('did-fail-load', (_event, errorCode, errorDescription) => {
    if (!currentAppUrl) {
      return
    }

    console.error('Main window failed to load:', { errorCode, errorDescription, url: currentAppUrl })

    if (!startupRecovered && loadAttempts < 8) {
      startupRecovered = true
      loadAttempts += 1
      scheduleReload()
    }
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })

  if (isDev) {
    waitForDevServer(currentAppUrl)
      .then(() => {
        return mainWindow?.loadURL(currentAppUrl)
      })
      .catch((error) => {
        console.error('Dev server unavailable:', error)
        mainWindow?.loadURL(getLoadingUrl('Dev server did not start in time.'))
      })
  } else {
    startServerIfNeeded()
    mainWindow.loadURL(currentAppUrl).catch((error) => {
      console.error('Failed to load app URL:', error)
    })
  }
}

Menu.setApplicationMenu(null)

ipcMain.handle('open-external', async (_event, url) => {
  if (!url) return false
  await shell.openExternal(url)
  return true
})

app.on('second-instance', () => {
  ensureWindowVisible()
})

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    } else {
      ensureWindowVisible()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('before-quit', () => {
  isQuitting = true
  clearLoadRetryTimer()

  if (serverProcess && !serverProcess.killed) {
    try {
      serverProcess.kill()
    } catch (error) {
      console.error('Failed to kill server process:', error)
    }
  }
})
