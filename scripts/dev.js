import fs from 'fs'
import os from 'os'
import path from 'path'
import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import electron from 'electron'
import react from '@vitejs/plugin-react-swc'
import { createServer } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8').replace(/^\uFEFF/, ''))
const userDataDir = path.join(os.tmpdir(), 'kunqiong-webtools-dev-user-data')

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
}

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`)
}

async function start() {
  try {
    log('Starting Vite dev server...', colors.blue)

    const viteServer = await createServer({
      configFile: false,
      root,
      base: './',
      define: {
        __APP_VERSION__: JSON.stringify(pkg.version),
      },
      plugins: [react()],
      resolve: {
        alias: {
          '@': path.resolve(root, './src'),
          '@components': path.resolve(root, './src/components'),
          '@pages': path.resolve(root, './src/pages'),
          '@utils': path.resolve(root, './src/utils'),
          '@hooks': path.resolve(root, './src/hooks'),
          '@data': path.resolve(root, './src/data'),
          '@types': path.resolve(root, './src/types'),
          '@workers': path.resolve(root, './src/workers'),
        },
      },
      server: {
        host: '127.0.0.1',
        port: 5888,
        strictPort: false,
        proxy: {
          '/api': {
            target: 'http://localhost:3888',
            changeOrigin: true,
          },
          '/ws': {
            target: 'ws://localhost:3888',
            ws: true,
          },
        },
      },
      build: {
        target: 'esnext',
        minify: false,
        rollupOptions: {
          output: {
            chunkFileNames: 'assets/js/[name]-[hash].js',
            entryFileNames: 'assets/js/[name]-[hash].js',
            assetFileNames: 'assets/[ext]/[name]-[hash][extname]',
          },
        },
        chunkSizeWarningLimit: 2000,
        reportCompressedSize: false,
        cssCodeSplit: true,
        sourcemap: false,
      },
    })

    await viteServer.listen()

    const address = viteServer.httpServer?.address()
    const port = typeof address === 'string' ? 5888 : (address?.port ?? 5888)

    log(`Vite started at http://127.0.0.1:${port}`, colors.green)

    log('Starting backend watcher...', colors.blue)
    const serverBuild = spawn('cmd', ['/c', 'npm', 'run', 'dev:server'], {
      cwd: root,
      stdio: 'inherit',
    })

    serverBuild.on('error', (error) => {
      log(`Backend watcher failed: ${error}`, colors.red)
    })

    serverBuild.on('close', (code, signal) => {
      log(`Backend watcher exited (code=${code ?? 'null'}, signal=${signal ?? 'null'})`, colors.yellow)
    })

    log('Starting Electron...', colors.blue)
    const electronEnv = {
      ...process.env,
      VITE_DEV_SERVER_URL: `http://127.0.0.1:${port}`,
      KQ_USER_DATA_DIR: userDataDir,
    }

    delete electronEnv.ELECTRON_RUN_AS_NODE

    const electronProcess = spawn(electron, ['.'], {
      cwd: root,
      env: electronEnv,
      stdio: 'inherit',
    })

    electronProcess.on('error', (error) => {
      log(`Electron failed to start: ${error}`, colors.red)
    })

    electronProcess.on('close', (code, signal) => {
      log(`Electron exited (code=${code ?? 'null'}, signal=${signal ?? 'null'})`, colors.yellow)
      viteServer.close()
      if (!serverBuild.killed) {
        serverBuild.kill()
      }
      process.exit(code ?? 0)
    })
  } catch (error) {
    log(`Startup failed: ${error}`, colors.red)
    process.exit(1)
  }
}

start()
