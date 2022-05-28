import { ipcRenderer } from 'electron'
import { useFileStore } from '../../store'


export function init() {
  const storeOpt = useFileStore()
  const { getters, state, dispatch } = storeOpt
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