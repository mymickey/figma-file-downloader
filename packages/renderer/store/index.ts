// store.ts


import { Interface } from 'readline'
import { InjectionKey } from 'vue'
import { createStore, Store, useStore } from 'vuex'

export const SELECTED_ALL = 'all'
export const SELECTED_RECENT = 'recent'
export const SELECTED_DRAFT = 'draft'
export const SELECTED_FAVORITE = 'favorite'
export const SELECTED_FOLDER = 'folder'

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
export interface SelectedFolder {
  selected: string,
  value: number
}
// 为 store state 声明类型
export interface State {
  count: number,
  fileList: fileItem[],
  folderList: folderItem[],
  teams: team[],
  isLogin: boolean | null,
  sessionState: any,
  selectedFolder: SelectedFolder,
  selectedSetting: boolean,
  selectedTransfer: boolean
}

export interface fileItem {
  name: string,
  key: string,
  is_favorited: boolean,
  downloadState?: string,
  folder_id: string,
  is_recent?: boolean,
  size?: number,
  dl_status?: number, // 下载状态数字常量
  dl_label: () => string
  isQueue: () => boolean
  isProgress: () => boolean
  isDone: () => boolean
  isErr: () => boolean,
  isDefault: () => boolean
}
interface folderItem {
  name: String,
  id: string,
  team_id: string,
  team_name: string,
  is_draft: boolean
}
interface team {
  id: string,
  name: string
}



// 定义 injection key
export const key: InjectionKey<Store<State>> = Symbol()

export const store = createStore<State>({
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
  },
  getters: {
    isLogin(state) { return state.isLogin },
    count(state) {
      return state.count
    },
    fileTotal(state) {
      return state.fileList.length
    },
    recentFiles(state: State) {
      return state.fileList.filter(item => item.is_recent)
    },
    favorites(state: State) {
      return state.fileList.filter(item => item.is_favorited)
    },
    drafts(state: State, getters) {
      const draft = state.folderList.find(item => item.is_draft)
      if (draft) {
        return getters.getFileByFolderId(draft.id)
      }
      return []
    },
    getFileByFolderId: (state: State) => (id: string): fileItem[] => {
      return state.fileList.filter(item => item.folder_id == id)
    },
    findFileByKey: (state: State) => (k: string): fileItem => {
      return state.fileList.find(item => item.key == k)
    },
    currentList(state, getters) {
      if (state.selectedFolder.selected == SELECTED_FOLDER) {
        const folderId = state.selectedFolder.value
        return getters.getFileByFolderId(folderId)
      } else if (state.selectedFolder.selected == SELECTED_DRAFT) {
        return getters.drafts
      }
      else if (state.selectedFolder.selected == SELECTED_FAVORITE) {
        return getters.favorites
      }
      else if (state.selectedFolder.selected == SELECTED_RECENT) {
        return getters.recentFiles
      }
      return state.fileList
    }
  },
  mutations: {
    setLogin(state, ok) {
      state.isLogin = ok
    },
    createFile(state, f: fileItem) {
      state.fileList.push(f)
    },
    createFolder(state, meta: any) {
      const draftId = meta.drafts_folder_id
      state.teams = meta.teams
      state.folderList = meta.folders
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
    changeFileState(state, opt: any) {
      const old = this.getters.findFileByKey(opt.key)
      if (old) {
        for (let p in opt) {
          old[p] = opt[p]
        }
      }
    },
    sessionState(state, data) {
      state.sessionState = data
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
    }
  },
  actions: {
    selectedSetting({ commit }, is: boolean) {
      commit('selectedSetting', is)
    },
    selectedTransfer({ commit }, is: boolean) {
      commit('selectedTransfer', is)
    },
    setLogin({ commit }, ok: boolean) {
      commit('setLogin', ok)
    },
    sessionState({ commit }, data) {
      commit('sessionState', data)
    },
    createFile({ commit }, f: any) {
      const old = this.getters.findFileByKey(f.key)
      if (!old) {
        const item = createFile(f)
        commit('createFile', item)
      }
    },
    createFolder({ commit }, meta: any) {
      commit('createFolder', meta)
    },
    changeFileState({ commit }, opt: any) {
      commit('changeFileState', opt)
    },
    fileDlDone({ commit }, { downloadState, key }) {
      if (downloadState == 'completed') {
        commit('changeFileState', { key, dl_status: FILE_STATUS_DL_DONE })
      } else {
        commit('changeFileState', { key, dl_status: FILE_STATUS_DL_ERR, downloadState })
      }
    },
    fileDlProgress({ commit }, key) {
      commit('changeFileState', { key, dl_status: FILE_STATUS_DL_PROGRESS })
    },
    fileDlErr({ commit }, key: string) {
      commit('changeFileState', { key, dl_status: FILE_STATUS_DL_ERR })
    },
    fileDlQueue({ commit }, key: string) {
      commit('changeFileState', { key, dl_status: FILE_STATUS_DL_QUEUE })
    },
    selectedFolder({ commit }, sel: SelectedFolder) {
      commit('selectedFolder', sel)
    }
  }
})

export function useFileStore() {
  return useStore(key)
}
function createFile(item: any) {
  const isRecent = item.is_recent === true
  const f = {
    key: item.key,
    name: item.name,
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
  } as fileItem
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
  return this.dl_status == FILE_STATUS_DL_DEFAULT
}
function ing() {// 下载进行中
  return this.isProgress() || this.isQueue()
}