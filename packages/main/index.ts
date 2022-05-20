import { json } from 'body-parser'
import { app, BrowserWindow, shell, ipcMain, session } from 'electron'
import { release } from 'os'
import { join } from 'path'
const figmaEventName = 'figma-page-msg' // figma 官方网页 preload 中提供的数据
// Disable GPU Acceleration for Windows 7
if (release().startsWith('6.1')) app.disableHardwareAcceleration()

// Set application name for Windows 10+ notifications
if (process.platform === 'win32') app.setAppUserModelId(app.getName())

if (!app.requestSingleInstanceLock()) {
  app.quit()
  process.exit(0)
}
process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = 'true'

let win: BrowserWindow | null = null

async function createWindow() {
  win = new BrowserWindow({
    title: 'Main window',
    webPreferences: {
      preload: join(__dirname, '../preload/index.cjs'),
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true,
    },
  })

  if (app.isPackaged) {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  } else {
    // 🚧 Use ['ENV_NAME'] avoid vite:define plugin
    const url = `http://${process.env['VITE_DEV_SERVER_HOST']}:${process.env['VITE_DEV_SERVER_PORT']}`

    win.loadURL(url)
    // win.webContents.openDevTools()
    import("electron-devtools-installer").then((installer) => {
      installer
        .default(installer.VUEJS3_DEVTOOLS.id)
        .then((name) => console.log(`已安装: ${name}`))
        .catch((err) => console.log("无法安装 vue-devtools: \n", err));
    });
    console.log("中文测试");
    console.log("\u4E2D\u6587\u6D4B\u8BD5");
  }

  // Test active push message to Renderer-process
  win.webContents.on('did-finish-load', () => {
    win?.webContents.send('main-process-message', new Date().toLocaleString())
  })

  // Make all links open with the browser, not with the application
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https:')) shell.openExternal(url)
    return { action: 'deny' }
  })
}

app.whenReady().then(createWindow)
  .then(() => {
    session.defaultSession.on('will-download', (event, item, webContents) => {
      const filename = item.getFilename()
      const filetype = item.getMimeType()//.replace('.application', '')
      console.log(`start download file:${filename}.${filetype}`)
      item.setSavePath(`/Users/mickey/work/git/github/electron-vite-vue/electron-vite-vue/figma/${filename}`)
    })
  })
  .then(() => [
    win?.webContents.on('dom-ready', () => {
      win?.webContents.send('figma-preload', 'file:' + join(__dirname, '../preload/figma.cjs'))
    })

  ])

app.on('window-all-closed', () => {
  win = null
  if (process.platform !== 'darwin') app.quit()
})

app.on('second-instance', () => {
  if (win) {
    // Focus on the main window if the user tried to open another
    if (win.isMinimized()) win.restore()
    win.focus()
  }
})

app.on('activate', () => {
  const allWindows = BrowserWindow.getAllWindows()
  if (allWindows.length) {
    allWindows[0].focus()
  } else {
    createWindow()
  }
})
function openDetail(link: string, p: BrowserWindow) {
  win && win.webContents.send('login-success', 'ok')
}
function createChildWindow(p: BrowserWindow) {
  const child = new BrowserWindow({ parent: p, show: false, height: 520, width: 500 })
  return child
}
function tryOpenFigmaMain(url: string, p: BrowserWindow) {
  const isLogin = url.indexOf('https://www.figma.com/finish_google_sso?') >= 0
  if (isLogin) {
    const child = createChildWindow(p)

    child.once('ready-to-show', () => {
      child.show()
    })
    child.loadURL('https://www.figma.com/files/')
  }
  console.log('isLogin', { isLogin, url })
}

ipcMain.on(figmaEventName, (event, jsonData) => {
  if (jsonData.err) {
    console.log(`${figmaEventName} err ${jsonData.err}`)
    event.returnValue = 'ok'
    return
  }
  if (jsonData.body.error) {
    console.log(`${figmaEventName} body err ${jsonData.body.error}`)
    event.returnValue = 'ok'
    return
  }
  try {
    win?.webContents.send(figmaEventName, jsonData)
    console.log(`main receive ${figmaEventName} ${jsonData.actionId} success`)
    event.returnValue = 'ok'
  } catch (e) {
    console.error(`main receive ${figmaEventName} err ${jsonData}`)
    event.returnValue = 'fail'
  }
})
ipcMain.on('open-window', (event, link) => {
  let oldLink = link
  if (win) {
    const child = createChildWindow(win)

    child.once('ready-to-show', () => {
      child.show()
    })
    const contents = child.webContents
    contents.on('will-redirect', (e, url, isInPlace, isMainFrame) => {
      console.log('will-redirect', url)
      win && tryOpenFigmaMain(url, win)
    })

    child.loadURL(link)
    // contents.setWindowOpenHandler(({ url }) => {// 当页面中用户尝试点击任意 a 链接发生新建 tab 或者 window 的时候的处理器
    //   setTimeout(() => {
    //     if (child && !child.isDestroyed()) {
    //       child.loadURL(url)// 在子窗口打开用户点击的链接
    //     }
    //   }, 0);
    //   return { action: 'deny' }// 组织新创建打开链接
    // })
    setInterval(() => {
      if (contents && !contents.isDestroyed()) {
        let newLink = contents.getURL()
        if (isLoginOK(oldLink, newLink)) {
          loginSuccess()
        }
        if (newLink != oldLink) {
          console.log('link become new', { newLink, oldLink })
          oldLink = newLink
        }
      }
    }, 1000)
  }
  console.log('open-window', link)
  event.returnValue = 'ok'
})
function isLoginOK(old: string, newer: string) {
  return newer.indexOf('https://www.figma.com/files') >= 0 && old.indexOf('https://www.figma.com/login') >= 0
}
function loginSuccess() {
  console.log('loginSuccess')
  const link = 'https://www.figma.com/file/6UuXi8KyYCohcc8jYlH3LY/haha123'
  win && openDetail(link, win)
}

