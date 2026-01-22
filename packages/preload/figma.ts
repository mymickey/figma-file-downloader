const { ipcRenderer } = require('electron')
const eventName = 'figma-page-msg'
const dispatchToFigma = 'dispatch-to-figma'// 主进程中web页面发送的数据 用于直接中转到 figma 官方页面中
window.onload = function () {
}
ipcRenderer.on(dispatchToFigma, onWebviewEvent)
function onWebviewEvent(event: any, msg: any) {
  console.log(`onWebviewEvent ${msg.actionId} ${msg}`)
  switch (msg.actionId) {
    case 'fetchFileByFolderId': // 根据文件夹id取文件
      fetchFileByFolderId(msg.body.id)
      break;
    case 'fetchRencet':// 取最近
      fetchRencet()
      break;
    case 'fetchUserState':// 取文件夹
      fetchUserState()
      break;
    case 'sessionState':
      fetchSessionState()// 取用户信息
      break;
    default:
      break;
  }
}
function sendErr(actionId: string, reason: any) {
  ipcRenderer.sendSync(eventName, { err: reason, actionId })
}
// 最近文件
function fetchRencet() {
  const actionId = 'recentFile'
  fetch("https://www.figma.com/api/recent_files")
    .then(r => {
      return r.json()
    })
    .then((result) => {
      const ok = ipcRenderer.sendSync(eventName, { body: result, actionId })
      console.log(`${actionId} result:${ok} data:${result}`)
    })
    .catch((err) => {
      sendErr(actionId, err.message)
    })
}
// 获取所有存在的文件夹
function fetchUserState() {
  const actionId = 'userState'
  return fetch('https://www.figma.com/api/user/state')
    .then(r => {
      return r.json()
    })
    .then((result) => {
      const tids =[]
      result.meta.team_users.forEach((u ) => {
        tids.push(u.team_id)
      });
      return fetchFoldersByTeamIds(tids).then((folders)=>{
        result.meta.folders = folders
        return result 
      })
    })
    .then((result) => {
      const ok = ipcRenderer.sendSync(eventName, { body: result, actionId })
      console.log(`${actionId} result:${ok} data:${result}`)
      return result
    })
    .catch((err) => {
      sendErr(actionId, err.message)
    })
}

function fetchFileByFolderId(folderId: string) {
  const actionId = 'fileByFilderId'
  return fetch(`https://www.figma.com/api/folders/${folderId}/files`)
    .then(r => {
      return r.json()
    })
    .then((result) => {
      const ok = ipcRenderer.sendSync(eventName, { body: result, actionId })
      console.log(`${actionId} result:${ok} data:${result}`)
      return result
    })
    .catch((err) => {
      sendErr(actionId, err.message)
    })
}

function fetchSessionState() {
  const actionId = 'sessionState'
  return fetch('https://www.figma.com/api/session/state')
    .then((r) => {
      return r.json()
    })
    .then(result => {
      const ok = ipcRenderer.sendSync(eventName, { body: result, actionId })
      console.log(`${actionId} result:${ok} data:${result}`)
      return result
    })
    .catch((err) => {
      sendErr(actionId, err.message)
    })
}
// 取 team 下文件夹列表: 由于 fetchUserState 接口中已经不包含文件夹信息了所以用这个接口去 folders
function fetchFoldersByTeamId(teamId) {
  return fetch(`https://www.figma.com/api/teams/${teamId}/folders`)
    .then(r => {
      return r.json()
    })
    .then((result) => {
      console.log(`fetchFoldersByTeamId data:${result}`)
      return result.meta.folder_rows
    })
    .catch((err) => {
      sendErr("fetchFoldersByTeamId method:", err.message)
    })
}

function fetchFoldersByTeamIds(teamIds) {
  const ps = []
  for (let i = 0; i < teamIds.length; i++) {
    const tid = teamIds[i];
    ps.push(fetchFoldersByTeamId(tid))
  }
  return Promise.all(ps)
    .then((r)=>{
        return r.flat()
    })
    .catch((err) => {
      sendErr("fetchFoldersByTeamIds method:", err.message)
    })
}