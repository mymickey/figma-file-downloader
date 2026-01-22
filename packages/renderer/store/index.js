// store.ts


import { createStore, Store, useStore } from 'vuex'
import dayjs from 'dayjs'
import _ from 'lodash'
import { accountInfo } from '../api/api.js'
import { eventHub } from '../src/samples/utils.ts'
import { gaSend, mixLogin, mixDownloadDone, mixDownloadErr } from '../src/samples/ga'

const MAX_DL_COUNT = 5 // 未注册情况下最大下载总数
export const MAX_DL_ERROR_MSG = 'Maximum count limit,need to buy an license'
export const SELECTED_ALL = 'All'
export const SELECTED_RECENT = 'Recents'
export const SELECTED_DRAFT = 'Draft'
export const SELECTED_FAVORITE = 'Favorite'
export const SELECTED_FOLDER = 'Folder'

export const FILE_STATUS_DL_DEFAULT = 0 // 默认状态
export const FILE_STATUS_DL_QUEUE = 1//  进入下载队列
export const FILE_STATUS_DL_PROGRESS = 2//  下载中
export const FILE_STATUS_DL_DONE = 3 // 下载完成
export const FILE_STATUS_DL_ERR = 100// 下载发生了错误
export const FILE_STATUS_DL_LABEL = {
  [FILE_STATUS_DL_DEFAULT]: "default",
  [FILE_STATUS_DL_QUEUE]: "queue",
  [FILE_STATUS_DL_PROGRESS]: "progress",
  [FILE_STATUS_DL_DONE]: "done",
  [FILE_STATUS_DL_ERR]: "err"
}
// export interface SelectedFolder {
//   selected: string,
//   value: number
// }
// 为 store state 声明类型
// export interface State {
//   count: number,
//   fileList: fileItem[],
//   folderList: folderItem[],
//   teams: team[],
//   isLogin: boolean | null,
//   sessionState: any,
//   selectedFolder: SelectedFolder,
//   selectedSetting: boolean,
//   selectedTransfer: boolean,
//   currentFolderTitle: string,
//   downloadPath: string,// 下载
//   isExpired: boolean,// 账户付费时间是否过期
//   expireAt: string,// 账户过期时间
//   currentDlCount: number,// 当前下载总量
// }

// export interface fileItem {
//   name: string,
//   key: string,
//   is_favorited: boolean,
//   created_at: string,
//   updated_at: string,
//   accessed_at: string,// 最后一次打开的时间
//   thumbnail_url: string,
//   downloadState?: string,
//   folder_id: string,
//   is_recent?: boolean,
//   size?: number,
//   savePath?: string,// 文件下载后的保存位置
//   dl_status?: number, // 下载状态数字常量
//   dl_label: () => string
//   isQueue: () => boolean
//   isProgress: () => boolean
//   isDone: () => boolean
//   isErr: () => boolean,
//   isDefault: () => boolean
// }
// interface folderItem {
//   name: string,
//   id: string,
//   team_id: string,
//   team_name: string,
//   is_draft: boolean
// }
// interface team {
//   id: string,
//   name: string
// }



// 定义 injection key
export const key = Symbol()

export const store = createStore({
  state: {
    count: 0,
    teams: [],
    fileList: [],
    folderList: [],
    isLogin: null,
    sessionState: {},
    selectedFolder: { selected: SELECTED_ALL, value: 0 },
    selectedSetting: false,
    selectedTransfer: false,
    downloadState: '',
    downloadPath: '',
    currentFolderTitle: SELECTED_ALL,// 内容部分的大标题
    isExpired: true,
    expireAt: '',
    currentDlCount: 0,
  },
  getters: {
    isLogin(state) { return state.isLogin },
    // 只有有过购买行为的才会有这条记录 没有过期时间则说明这个账号从未购买过
    expireAtDate(state) {
      if (state.expireAt) {
        return dayjs(state.expireAt).format('YYYY-MM-DD HH:mm:ss')
      }
      return
    },
    count(state) {
      return state.count
    },
    fileTotal(state) {
      return state.fileList.length
    },
    recentFiles(state) {
      return state.fileList.filter(item => item.is_recent)
    },
    favorites(state) {
      return state.fileList.filter(item => item.is_favorited)
    },
    // 下载队列中
    queueFiles(state) {
      return state.fileList.filter(item => !item.isDefault())
    },
    drafts(state, getters) {
      const draft = state.folderList.find(item => item.is_draft)
      if (draft) {
        return getters.getFileByFolderId(draft.id)
      }
      return []
    },
    getFileByFolderId: (state) => (id) => {
      return state.fileList.filter(item => item.folder_id == id)
    },
    findFileByKey: (state) => (k) => {
      return state.fileList.find(item => item.key == k)
    },
    currentList(state, getters) {
      if (state.selectedFolder.selected == SELECTED_FOLDER) {
        const folderId = state.selectedFolder.value
        const folderItem = state.folderList.find(folder => folder.id == folderId)
        state.currentFolderTitle = folderItem.name
        return getters.getFileByFolderId(folderId)
      } else if (state.selectedFolder.selected == SELECTED_DRAFT) {
        state.currentFolderTitle = SELECTED_DRAFT
        return getters.drafts
      }
      else if (state.selectedFolder.selected == SELECTED_FAVORITE) {
        state.currentFolderTitle = SELECTED_FAVORITE
        return getters.favorites
      }
      else if (state.selectedFolder.selected == SELECTED_RECENT) {
        state.currentFolderTitle = SELECTED_RECENT
        return getters.recentFiles
      }
      state.currentFolderTitle = SELECTED_ALL
      return state.fileList
    },
    currentUser(state) {
      if (state.sessionState && state.sessionState.users && state.sessionState.users.length) {
        return state.sessionState.users[0]
      }
    },
    currentUserEmail(state, getters) {
      const user = getters.currentUser
      if (user) {
        return user.email
      }
      return ''
    },
    // 取累加下载总数
    dlTotalFromCache(state, getters) {
      // 如果注册未过期则返回0
      if (state.isExpired === false) {
        return 0
      }
      const email = getters.currentUserEmail
      // 未找到用户信息则返回最大数
      if (!email) {
        return MAX_DL_COUNT
      }
      // 从本地缓存取下载总量
      const countStr = localStorage.getItem(`${email}-dl-count`)
      if (countStr) {
        const n = parseInt(countStr)
        state.currentDlCount = n  // 为了第一次取能赋值成功,因为默认情况下是 0
      }
      return state.currentDlCount
    },
    // 如果未注册是否能停止其下载
    canStopDlFromAccount(state, getters) {
      return MAX_DL_COUNT <= getters.dlTotalFromCache
    },
  },
  mutations: {
    dlTotalIncrement(state, total) {
      state.currentDlCount = total
    },
    setLogin(state, ok) {
      state.isLogin = ok
    },
    createFile(state, f) {
      state.fileList.push(f)
    },
    createFolder(state, meta) {
      const draftId = meta.drafts_folder_id
      state.teams = meta.teams
      state.folderList = meta.folders || []
      state.folderList.forEach(folder => {
        if (folder.id == draftId) {
          folder.is_draft = true
          folder.name = 'draft'
        }
        const tItem = state.teams.find((item) => item.id == folder.team_id)
        if (tItem) {
          folder.team_name = tItem.name
        }
      });
    },
    changeFileState(state, opt) {
      const old = this.getters.findFileByKey(opt.key)
      if (old) {
        for (let p in opt) {
          if (opt[p] != old[p]) {
            old[p] = opt[p]
            eventHub.emit('fileAttrChange', { key: p, newValue: opt[p], target: old })
          }
        }
      }
    },
    sessionState(state, data) {
      state.sessionState = data
      mixLogin({
        userId: _.get(data, 'users[0].email'),
        userName: _.get(data, 'users[0].name')
      })
    },
    selectedFolder(state, sel) {
      state.selectedFolder = sel
    },
    selectedSetting(state, is) {
      state.selectedSetting = is
      if (is) {
        state.selectedTransfer = false
      }
    },
    selectedTransfer(state, is) {
      state.selectedTransfer = is
      if (is) {
        state.selectedSetting = false
      }
    },
    setDownloadPath(state, downloadPath) {
      state.downloadPath = downloadPath
    },
    setAccountInfo(state, opt) {
      state.isExpired = opt.expired
      state.expireAt = opt.expire_at
    }
  },
  actions: {
    setDownloadPath({ commit }, s) {
      commit('setDownloadPath', s)
    },
    selectedSetting({ commit }, is) {
      commit('selectedSetting', is)
    },
    selectedTransfer({ commit }, is) {
      commit('selectedTransfer', is)
    },
    setLogin({ commit }, ok) {
      commit('setLogin', ok)
    },
    sessionState({ commit }, data) {
      commit('sessionState', data)
    },
    createFile({ commit }, f) {
      const old = this.getters.findFileByKey(f.key)
      if (!old) {
        const item = createFile(f)
        commit('createFile', item)
      }
    },
    createFolder({ commit }, meta) {
      commit('createFolder', meta)
    },
    changeFileState({ commit }, opt) {
      commit('changeFileState', opt)
    },
    fileDlDone({ commit, getters, dispatch, state }, { downloadState, key, savePath }) {
      if (downloadState) {
        gaSend('file-dl-' + downloadState)
      }
      if (downloadState == 'completed') {
        mixDownloadDone({
          userId: _.get(state, 'sessionState.users[0].email'),
        })
        commit('changeFileState', {
          key,
          dl_status: FILE_STATUS_DL_DONE,
          savePath,
          downloadState: '',// 如果已经完成则将以前的失败状态清空
        })
        dispatch('dlTotalIncrement')// 记录下载次数
      } else {
        commit('changeFileState', { key, dl_status: FILE_STATUS_DL_ERR, downloadState })
        mixDownloadErr({
          userId: _.get(state, 'sessionState.users[0].email'),
        })
      }
    },
    fileDlProgress({ commit }, key) {
      commit('changeFileState', { key, dl_status: FILE_STATUS_DL_PROGRESS })
    },
    fileDlErr({ commit }, key) {
      commit('changeFileState', { key, dl_status: FILE_STATUS_DL_ERR })
    },
    fileDlQueue({ commit, getters, dispatch }, key) {
      const file = getters.findFileByKey(key)
      if (file && file.ing()) {// 已经在下载中则返回
        return
      }
      const opt = { key, dl_status: FILE_STATUS_DL_QUEUE }
      if (file) {
        opt.downloadState = '' // 如果之前的文件下载错误 重新进入队列时 需情况老的状态
      }
      commit('changeFileState', opt)

    },
    selectedFolder({ commit }, sel) {
      commit('selectedFolder', sel)
    },
    // 取账户信息
    getAccountInfo({ state, commit }) {
      if (state.sessionState && state.sessionState.users) {
        const account = state.sessionState.users[0].email
        return accountInfo(account)
          .then(resp => {
            return resp.json()
          })
          .then(data => {
            commit('setAccountInfo', data)
          })
          .catch(e => {
            console.error('store getAccountInfo', e)
          })
      }
    },
    // 累加下载总数到缓存 
    dlTotalIncrement({ state, getters, commit }) {
      const email = getters.currentUserEmail
      if (email && email.length) {
        let total = getters.dlTotalFromCache
        total++
        localStorage.setItem(`${email}-dl-count`, total)
        commit('dlTotalIncrement', total)
      }
    },
  }
})

export function useFileStore() {
  return useStore(key)
}

function createFile(item) {
  const isRecent = item.is_recent === true
  const f = {
    key: item.key,
    name: item.name,
    created_at: item.created_at,
    updated_at: item.updated_at,
    accessed_at: item.accessed_at,
    thumbnail_url: item.thumbnail_url,
    folder_id: item.folder_id,
    is_favorited: item.is_favorited,
    is_recent: isRecent,
    dl_label: fileDlLabel,
    isQueue: isQueue,
    isDone: isDone,
    isErr: isErr,
    isDefault: isDefault,
    isProgress: isProgress,
    ing: ing,
  }
  return f
}
// 下载状态标签
function fileDlLabel() {
  return FILE_STATUS_DL_LABEL[this.dl_status] || FILE_STATUS_DL_LABEL[FILE_STATUS_DL_DEFAULT]
}
function isQueue() {
  return this.dl_status == FILE_STATUS_DL_QUEUE
}
function isProgress() {
  return this.dl_status == FILE_STATUS_DL_PROGRESS
}
function isDone() {
  return this.dl_status == FILE_STATUS_DL_DONE
}
function isErr() {
  return this.dl_status == FILE_STATUS_DL_ERR
}
function isDefault() {
  return this.dl_status == FILE_STATUS_DL_DEFAULT || this.dl_status == window.undefined
}
function ing() {// 下载进行中
  return this.isProgress() || this.isQueue()
}