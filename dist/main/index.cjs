"use strict";
var require$$0 = require("electron");
var os = require("os");
var require$$1 = require("path");
const figmaEventName = "figma-page-msg";
if (os.release().startsWith("6.1"))
  require$$0.app.disableHardwareAcceleration();
if (process.platform === "win32")
  require$$0.app.setAppUserModelId(require$$0.app.getName());
if (!require$$0.app.requestSingleInstanceLock()) {
  require$$0.app.quit();
  process.exit(0);
}
process.env["ELECTRON_DISABLE_SECURITY_WARNINGS"] = "true";
let win = null;
async function createWindow() {
  win = new require$$0.BrowserWindow({
    title: "Main window",
    webPreferences: {
      preload: require$$1.join(__dirname, "../preload/index.cjs"),
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true
    }
  });
  if (require$$0.app.isPackaged) {
    win.loadFile(require$$1.join(__dirname, "../renderer/index.html"));
  } else {
    const url = `http://${process.env["VITE_DEV_SERVER_HOST"]}:${process.env["VITE_DEV_SERVER_PORT"]}`;
    win.loadURL(url);
    Promise.resolve().then(function() {
      return require("./index.js");
    }).then(function(n) {
      return n.index;
    }).then((installer) => {
      installer.default(installer.VUEJS3_DEVTOOLS.id).then((name) => console.log(`\u5DF2\u5B89\u88C5: ${name}`)).catch((err) => console.log("\u65E0\u6CD5\u5B89\u88C5 vue-devtools: \n", err));
    });
    console.log("\u4E2D\u6587\u6D4B\u8BD5");
    console.log("\u4E2D\u6587\u6D4B\u8BD5");
  }
  win.webContents.on("did-finish-load", () => {
    win == null ? void 0 : win.webContents.send("main-process-message", new Date().toLocaleString());
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https:"))
      require$$0.shell.openExternal(url);
    return { action: "deny" };
  });
}
require$$0.app.whenReady().then(createWindow).then(() => {
  require$$0.session.defaultSession.on("will-download", (event, item, webContents) => {
    const filename = item.getFilename();
    const filetype = item.getMimeType();
    console.log(`start download file:${filename}.${filetype}`);
    item.setSavePath(`/Users/mickey/work/git/github/electron-vite-vue/electron-vite-vue/figma/${filename}`);
  });
}).then(() => [
  win == null ? void 0 : win.webContents.on("dom-ready", () => {
    win == null ? void 0 : win.webContents.send("figma-preload", "file:" + require$$1.join(__dirname, "../preload/figma.cjs"));
  })
]);
require$$0.app.on("window-all-closed", () => {
  win = null;
  if (process.platform !== "darwin")
    require$$0.app.quit();
});
require$$0.app.on("second-instance", () => {
  if (win) {
    if (win.isMinimized())
      win.restore();
    win.focus();
  }
});
require$$0.app.on("activate", () => {
  const allWindows = require$$0.BrowserWindow.getAllWindows();
  if (allWindows.length) {
    allWindows[0].focus();
  } else {
    createWindow();
  }
});
require$$0.ipcMain.on(figmaEventName, (event, jsonData) => {
  if (jsonData.err) {
    console.log(`${figmaEventName} err ${jsonData.err}`);
    event.returnValue = "ok";
    return;
  }
  if (jsonData.body.error) {
    console.log(`${figmaEventName} body err ${jsonData.body.error}`);
    event.returnValue = "ok";
    return;
  }
  try {
    win == null ? void 0 : win.webContents.send(figmaEventName, jsonData);
    console.log(`main receive ${figmaEventName} ${jsonData.actionId} success`);
    event.returnValue = "ok";
  } catch (e) {
    console.error(`main receive ${figmaEventName} err ${jsonData}`);
    event.returnValue = "fail";
  }
});
//# sourceMappingURL=index.cjs.map
