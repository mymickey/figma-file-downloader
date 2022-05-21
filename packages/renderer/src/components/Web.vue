<template>
  <div class="webview-ct">
    <webview ref="figmaPortalWebview" class='figma-portal' v-if="showFigmaPortalWebview && preloadFile"
      style="display:inline-flex; width:640px; height:480px" src="https://www.figma.com/files" :preload="preloadFile">
    </webview>
    <webview ref="figmaLoginWebview" class='figma-login' allowpopups v-if="showFigmaLoginWebview"
      style="display:inline-flex; width:640px; height:480px" src="https://www.figma.com/login">
    </webview>
    <div>
      <button @click="sendToFigma('fetchRencet', {})">fetchRencet</button>
      <button @click="sendToFigma('fetchUserState', {})">fetchUserState</button>
      <button @click="diffFile">diffFile</button>
      <span style="text-align:left">total:{{ fileList.length }}</span>
    </div>
    <h2 style="text-align:left">teams</h2>
    <ul class='teams' v-if='teams.length > 0'>
      <li v-for='item in teams' :key='item.id'>{{ item.name }}</li>
    </ul>
    <h2 style="text-align:left">folders</h2>
    <ul class='folder' v-if='folderList.length > 0'>
      <li v-for='item in folderList' :key='item.id'>{{ item.name }} id:{{ item.id }} count:
        <b>{{ getFileByFolderId(item.id).length }}</b>
        <button @click="sendToFigma('fetchFileByFolderId', { id: item.id })">fetch</button>
        <ol v-if='getFileByFolderId(item.id).length'>
          <li v-for="file in getFileByFolderId(item.id)" :key="file.key">{{ file.name }}</li>
        </ol>
      </li>
      <li>
        favorite count :<b>{{ favorites.length }}</b>
        <ol v-if='favorites.length'>
          <li v-for="file in favorites" :key="file.key">{{ file.name }}</li>
        </ol>
      </li>
    </ul>
    <h2 style="text-align:left">recents {{ recentFiles.length }} <button
        @click="showRecent = !showRecent">toggle</button> </h2>
    <ul class='recent' v-if='recentFiles.length > 0 && showRecent'>
      <li v-for='item in recentFiles' :key='item.key'>
        {{ item.name }}
        status:{{ item.dl_label() }}
        <button @click="fileDlQueue(item.key)">dl</button>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import { ipcRenderer } from 'electron'
import { onMounted, ref, nextTick, computed } from 'vue'
import { useFileStore } from '../../store'

const { getters, state, dispatch } = useFileStore()
const eventName = 'figma-page-msg'
const figmaPortalWebview = ref<HTMLInputElement | null>(null)
const figmaLoginWebview = ref<HTMLInputElement | null>(null)
const showFigmaPortalWebview = ref(true)
const showFigmaLoginWebview = ref(false)
const preloadFile = ref('')

const showRecent = ref(false)

function loginSuccess() {
  console.log('loginSuccess')
  showFigmaPortalWebview.value = true
  showFigmaLoginWebview.value = false
}
function isLoginOK(old: string, newer: string) {
  console.log(`isLoginOK `, { old, newer })
  return newer.indexOf('https://www.figma.com/files') >= 0 && old.indexOf('https://www.figma.com/login') >= 0
}
function detectFigmaLoginWebview() {
  figmaLoginWebview.value?.addEventListener('dom-ready', () => {
    let oldUrl = figmaLoginWebview.value.getURL()
    figmaLoginWebview.value?.addEventListener('did-start-navigation', (event) => {
      const url = event.url
      if (isLoginOK(oldUrl, url)) {
        loginSuccess()
      }
    })
  })
}
const folderList = computed(() => state.folderList)
const fileList = computed(() => state.fileList)
const teams = computed(() => state.teams)
const favorites = computed(() => getters.favorites)
const recentFiles = computed(() => getters.recentFiles)


function getFileByFolderId(k: string) {
  return getters.getFileByFolderId(k)
}
function fileDlQueue(k: string) {
  dispatch('fileDlQueue', k)
}

onMounted(async () => {
  detectFigmaLoginWebview()
  const preloadsOpt: any = await ipcRenderer.invoke('get-preloads')
  preloadFile.value = preloadsOpt['figma']

  ipcRenderer.on('figma-preload', (e, arg) => {
    console.log('figma-preload args', arg)
    preloadFile.value = arg
  })

  ipcRenderer.on(eventName, (e, jsonData) => {
    console.log(`render receive data ${eventName} ${jsonData}`)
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
    }
  })
})

function sendToFigma(actionId: string, data: Object) {
  figmaPortalWebview.value.send('dispatch-to-figma', { actionId, body: data })
  // const ok = ipcRenderer.sendSync('dispatch-to-figma', )
  // console.log(`sendToFigma result ${ok}`)
}

function findListByKey(k: string) {
  const item = fileList.value.find(item => item.key == k)
  return item
}
// 当一个文件被处于 is_favorited状态时
// 可能会呈现在 recent 接口中，但是 https://www.figma.com/api/user/state 中拿不到所有文件夹
function diffFile() {
  const folderIds = {}
  const recents = {}
  const noShowFiles = {}
  folderList.value.forEach(folder => {
    console.log('folder name', folder.name, 'is draft ', folder.is_draft)
    const ls = getFileByFolderId(folder.id)
    ls.forEach(item => {
      folderIds[item.key] = true
    })
  })
  getRecentFiles().forEach(f => {
    recents[f.key] = true
  })

  fileList.value.forEach(f => {
    if (!recents[f.key]) {
      noShowFiles[f.key] = f
    }
    if (!folderIds[f.key]) {
      noShowFiles[f.key] = f
    }
  })

  console.log(`file in folder total ${Object.keys(folderIds).length}`)
  console.log(`file in recent total ${Object.keys(recents).length}`)
  console.log(`no show file total ${Object.keys(noShowFiles).length} ${JSON.stringify(noShowFiles, null, 2)}`)
}
</script>