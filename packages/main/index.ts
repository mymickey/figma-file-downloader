
import { app, BrowserWindow, dialog, shell, DownloadItem, ipcMain, session, Menu } from 'electron'
import { release } from 'os'
import fs from 'fs'
import S from 'string'
import Mixpanel from 'mixpanel'
import { join, parse } from 'path'
const allowDownloadPrefix = 'https://www.figma.com/file/'
const figmaEventName = 'figma-page-msg' // figma 官方网页 preload 中提供的数据
process.setMaxListeners(0)
let downloadPath = "";
let mixpanel = Mixpanel.init('8d41b40b6fa8c731e639f373d9230027', { track_pageview: true });
mixpanel.set_config({ debug: true })

function UpsertKeyValue(obj: any, keyToChange: any, value: any) {
  const keyToChangeLower = keyToChange.toLowerCase();
  for (const key of Object.keys(obj)) {
    if (key.toLowerCase() === keyToChangeLower) {
      // Reassign old key
      obj[key] = value;
      // Done
      return;
    }
  }
  // Insert at end instead
  obj[keyToChange] = value;
}

(function () {
  try {
    downloadPath = app.getPath('downloads')
  } catch (e) {
    console.error('downloadPath err', e)
  }
})()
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
let isAppQuitting = false
app.on('before-quit', function (evt) {
  isAppQuitting = true;
});
async function createWindow() {
  win = new BrowserWindow({
    title: 'Main window',
    width: 1224,
    height: 600,
    titleBarStyle: 'hiddenInset',
    transparent: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.cjs'),
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true,
      devTools: true
    },
    autoHideMenuBar: true
  })
  win.setMenuBarVisibility(false)
  win.setMenu(null)
  win.removeMenu()

  const customMenus = [
    { role: 'quit' }
  ]
  if (!app.isPackaged) {
    customMenus.push({ role: 'toggleDevTools' })
  }
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    {
      label: 'Window',
      submenu: customMenus
    }
  ]))
  // 避免关闭时候webview被释放
  app.on('activate', () => { win?.show() })
  win.on('close', (event) => {
    if (!isAppQuitting) {
      event.preventDefault()
      win?.hide()
    }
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
function reportDownloadState(size, filename, downloadState, filenamefull, link, key, savePath) {
  const body = { size, filename, downloadState, filenamefull, link, key, savePath }
  console.log(`${filename} file download states ${JSON.stringify(body)}`)
  // 数据发送到 main webview
  win?.webContents.send(figmaEventName, { actionId: 'donwload-file', body })
}
app.whenReady().then(createWindow)
  .then(() => {
    const filter = {
      urls: ['https://*.figmafile.com/*', 'https://figmafile.com/*']
    }
    session.defaultSession.webRequest.onBeforeSendHeaders(
      filter,
      (details, callback) => {
        const { requestHeaders } = details;
        UpsertKeyValue(requestHeaders, 'Access-Control-Allow-Origin', ['*']);
        callback({ requestHeaders });
      },
    );

    session.defaultSession.webRequest.onHeadersReceived(filter, (details, callback) => {
      const { responseHeaders } = details;
      UpsertKeyValue(responseHeaders, 'Access-Control-Allow-Origin', ['*']);
      UpsertKeyValue(responseHeaders, 'Access-Control-Allow-Headers', ['*']);
      callback({
        responseHeaders,
      });
    });
    session.defaultSession.on('will-download', (event, item, webContents) => {
      const link = webContents.getURL()
      if (!link.startsWith(allowDownloadPrefix)) {
        console.error(`download err link ${link}`)
        event.preventDefault()
        return
      }

      const filenamefull = item.getFilename()
      const size = item.getTotalBytes()
      const filetype = item.getMimeType()
      const filename = parse(filenamefull).name
      const fileId = S(link).between(allowDownloadPrefix, '/').s
      const savePath = downloadPath + `/${filenamefull}`
      console.log(`start download file:${filename}.${filetype} to ${savePath}`)
      if (!existsFileOrDir(downloadPath)) {
        // 将figma 主页preload 钩子提供的数据发送到 main webview 告知下载目录不存在
        reportDownloadState(0, filename, 'download-dir-no-exist', filenamefull, link, fileId, '')
        event.preventDefault()
        return
      }
      /**
       * 在 figmag preload 内部触发调用下载文件时候会触发下载保存弹层
       * 在此更换目录后会阻止默认的下载弹层 从而实现自动下载
       */
      item.setSavePath(savePath)
      item.once('done', (event, state) => {
        // 数据发送到 main webview
        reportDownloadState(size, filename, state, filenamefull, link, fileId, savePath)
      })
      // item.on('updated', (event, state) => {
      //   if (state === 'interrupted') {
      //     // console.log('Download is interrupted but can be resumed')
      //     reportDownloadState(size, filename, 'interrupted', filenamefull, link, fileId)
      //   } else if (state === 'progressing') {
      //     if (item.isPaused()) {
      //       // console.log('Download is paused')
      //       reportDownloadState(size, filename, 'paused', filenamefull, link, fileId)
      //     } else {
      //       const receivedBytes = item.getReceivedBytes()
      //       const percent = parseInt(size / receivedBytes)
      //       console.log(`${filenamefull} Received total:${size} bytes:${receivedBytes} precent: ${percent}`)
      //     }
      //   }
      // })
    })
  })
  .then(() => [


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
    win?.webContents.send(figmaEventName, jsonData)// 将figma 主页preload 钩子提供的数据发送到 main webview
    console.log(`main receive ${figmaEventName} ${jsonData.actionId} success`)
    event.returnValue = 'ok'
  } catch (e) {
    console.error(`main receive ${figmaEventName} err ${jsonData}`)
    event.returnValue = 'fail'
  }
})

// render 直接调用的函数
ipcMain.handle('get-preloads', (event, someArgument) => {
  const figma = 'file:' + join(__dirname, '../preload/figma.cjs')
  const figmaDl = 'file:' + join(__dirname, '../preload/figmaDetail.cjs')
  return {
    'figma-dl': figmaDl,// 下载
    'figma': figma,// 文件列表页
    'downloadPath': downloadPath,// 下载文件夹路径
  }
})

ipcMain.handle('call-electron', async (event, action, args) => {
  let ret: any = 'ok'
  try {
    if (action == 'showItemInFolder') {
      args && shell.showItemInFolder(args)
    } else if (action == 'openPath') {
      shell.openPath(args)
    } else if (action == 'showOpenDialog') {
      const { filePaths } = await dialog.showOpenDialog(null, args)
      return filePaths
    } else if (action == 'logout') {
      session.defaultSession.clearStorageData({
        origin: 'https://www.figma.com',
        storages: ['cookies']
      })
    } else if (action == 'setDownloadPath') {
      if (existsFileOrDir(args)) {
        downloadPath = args
      }
    } else if (action == 'checkDownloadDir') {
      return existsFileOrDir(args)
    } else if (action == "openBrowser") {
      shell.openExternal(args)
    } else if (action == 'openDevTools') {
      win?.webContents.openDevTools()
    }
  }

  catch (e) {
    console.error('call-electron', action, args)
    ret = null
  }
  return ret
})

ipcMain.on('call-mix', async (event, action, args) => {
  let opt = {}
  try {
    if (args instanceof String) {
      opt = JSON.parse(args)
    } else {
      opt = args
    }
    // if (!opt.userId) {
    //   console.log('call-mix end at not found userid', { args, action })
    //   return
    // }
    var uid = opt.userId // Buffer.from(opt.userId).toString('base64')
    if (action == 'trace') {// 只有发生错误才会走到这里
      mixpanel.track(opt.event, {
        msg: opt.msg
      })
    } else if (action == 'user-login') {
      mixpanel.people.set({
        $first_name: 'user:',
        $last_name: opt.userName,
        $email: opt.userId,
        email: opt.userId,
        $distinct_id: uid,
        $name: opt.userName,
        uname: opt.userName,
      });
      mixpanel.people.increment(uid, 'login-count');// 用户登录递增一次
    } else {
      mixpanel.people.increment(uid, action);// 自定义跟踪 目前有 dd:下载完成 derr:下载错误
    }
  } catch (e) {
    console.error('call-mix err', action, args, e)
  }
  console.log('call-mix end', { opt, action, uid })
  return null
})

function existsFileOrDir(p) {
  return fs.existsSync(p)
}