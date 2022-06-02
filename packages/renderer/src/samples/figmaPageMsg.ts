import { ipcRenderer } from 'electron'
import { useFileStore } from '../../store'
import { invokeElectron } from './utils'


export function init() {
  const storeOpt = useFileStore()
  const { getters, state, dispatch } = storeOpt
  ipcRenderer.invoke('get-preloads')
    .then(opt => {
      // 获得系统默认下载路径 是download文件夹
      const downloadPath = opt['downloadPath']
      console.log('set downloadPath', downloadPath)
      if (downloadPath) {
        dispatch('setDownloadPath', downloadPath)
      }
    })
    .then(async () => {
      // 从本地缓存中获取之前选取过的下载路径
      const dlPath = localStorage.getItem("setDownloadPath")
      console.log('localStorage downloadPath', dlPath)
      if (dlPath) {
        const has = await invokeElectron('checkDownloadDir', dlPath)
        if (has) {
          // 如果存在旧的下载路径 则将其更新
          dispatch('setDownloadPath', dlPath)
          invokeElectron('setDownloadPath', dlPath)
        } else {
          // 否则删除
          localStorage.removeItem('setDownloadPath')
        }
      }
    })



  const eventName = 'figma-page-msg'
  ipcRenderer.on(eventName, (e, jsonData) => {
    console.log(`render receive data ${eventName} ${jsonData.actionId} ${jsonData}`)
    const data = jsonData.body
    const actionId = jsonData.actionId
    if (actionId == 'recentFile') {
      if (data && data.meta && data.meta.recent_files) {
        data.meta.recent_files.forEach((item: any) => {
          dispatch('createFile', item)
          dispatch('changeFileState', { is_recent: true, key: item.key })
        })
      } else {
        console.log(`${eventName} ${data} err `)
      }
    } else if (actionId == 'userState') {
      if (data && data.meta) {
        dispatch('createFolder', data.meta)
      }
    } else if (actionId == 'fileByFilderId') {
      if (data && data.meta) {
        console.log(`receive ${data.meta.folder.name} count ${data.meta.files.length}`)
        data.meta.files.forEach((item: any) => {
          dispatch('createFile', item)
        })
      }
    } else if (actionId == 'donwload-file') {
      dispatch('fileDlDone', data)
      console.log(`file download state change key:${data.key} downloadState:${data.downloadState}`,)
    } else if (actionId == 'sessionState') {
      dispatch('sessionState', data.meta)
      // console.log(`sessionState ${JSON.stringify(data)}`,)
    }
  })
}