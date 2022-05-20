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
      <li v-for='item in folderList' :key='item.id'>{{ item.name }} id:{{item.id}} count:
        <b>{{ getFileByFolderId(item.id).length }}</b>
        <button @click="sendToFigma('fetchFileByFolderId', { id: item.id })">fetch</button>
        <ol v-if='getFileByFolderId(item.id).length'>
          <li v-for="file in getFileByFolderId(item.id)" :key="file.key">{{ file.name }}</li>
        </ol>
      </li>

    </ul>
    <h2 style="text-align:left">recents {{ rencentLen }} <button @click="showRecent = !showRecent">toggle</button> </h2>
    <ul class='recent' v-if='rencentLen > 0 && showRecent'>
      <li v-for='item in getRecentFiles()' :key='item.key'>{{ item.name }}</li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import { ipcRenderer } from 'electron'
import { onMounted, ref, nextTick, computed } from 'vue'

interface fileItem {
  name: string,
  key: string,
  is_favorited: boolean,
  downloadState?: string,
  folder_id: string,
  is_recent?: boolean,
  size?: number,
}
interface folderItem {
  name: String,
  id: string,
  team_id: string,
  team_name: string,
  is_draft: boolean
}
interface teams {
  id: string,
  name: string
}

const eventName = 'figma-page-msg'
const figmaPortalWebview = ref<HTMLInputElement | null>(null)
const figmaLoginWebview = ref<HTMLInputElement | null>(null)
const showFigmaPortalWebview = ref(true)
const showFigmaLoginWebview = ref(false)
const preloadFile = ref('')
const folderList = ref<folderItem[]>([])
const fileList = ref<fileItem[]>([])
const teams = ref<teams[]>([])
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
const rencentLen = computed(() => fileList.value.filter(item => item.is_recent).length)
onMounted(() => {
  detectFigmaLoginWebview()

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
          const old = findListByKey(item.key)
          if (!old) {
            const f: fileItem = {
              is_recent: true,
              key: item.key,
              name: item.name,
              folder_id: item.folder_id,
              is_favorited: item.is_favorited,
            }
            fileList.value.push(f)
          } else {
            old.is_recent = true
          }
        })
      } else {
        console.log(`${eventName} ${data} err `)
      }
    } else if (actionId == 'userState') {
      if (data && data.meta) {
        const draftId = data.meta.drafts_folder_id
        teams.value = data.meta.teams
        folderList.value = data.meta.folders
        folderList.value.forEach(folder => {
          if (folder.id == draftId) {
            folder.is_draft = true
            folder.name = 'draft'
          }
          const tItem = teams.value.find((item) => item.id == folder.team_id)
          if (tItem) {
            folder.team_name = tItem.name
          }
        });
      }
    } else if (actionId == 'fileByFilderId') {
      if (data && data.meta) {
        console.log(`receive ${data.meta.folder.name} count ${data.meta.files.length}`)
        const files: fileItem[] = []
        data.meta.files.forEach((f: any) => {
          if (!findListByKey(f.key)) {
            fileList.value.push({ key: f.key, name: f.name, folder_id: f.folder_id, is_favorited: f.is_favorited })
          }
        })
      }
    } else if (actionId == 'donwload-file') {
      const f = findListByKey(data.key)
      if (f) {
        f.downloadState = data.downloadState
        console.log('file download state change', data.downloadState)
      }
    }
  })
})

function sendToFigma(actionId: string, data: Object) {
  figmaPortalWebview.value.send('dispatch-to-figma', { actionId, body: data })
  // const ok = ipcRenderer.sendSync('dispatch-to-figma', )
  // console.log(`sendToFigma result ${ok}`)
}

function getRecentFiles() {
  return fileList.value.filter(item => item.is_recent)
}
function getFileByFolderId(id: string) {
  return fileList.value.filter(item => item.folder_id == id)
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