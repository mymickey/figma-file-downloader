// import { v4 as uuidv4 } from 'uuid';
// import axios from 'axios'
import { log } from 'console';
import electron from 'electron'

const { ipcRenderer } = electron

function trace(args, action) {
  return ipcRenderer.send('call-mix', action, args)
}

export function gaSend(pageName) {

}
export function mixErr(errMsg) {
  trace({
    msg: errMsg,
    event: 'gerr'
  }, 'trace')
}
export function mixLogin(opt) {
  trace(opt, 'login-count');// 用户登录递增一次
  console.log('mixLogin', opt)
}

export function mixDownloadDone(opt) {
  trace(opt, 'dd');// 用户完成一次下载
  console.log('mixDownloadDone', opt)
}

export function mixDownloadErr(opt) {
  trace(opt, 'derr');// 用户下载错误
  console.log('mixDownloadErr', opt)
}