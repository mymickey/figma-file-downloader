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
    </div>
    <h2>teams</h2>
    <ul class='teams' v-if='teams.length > 0'>
      <li v-for='item in teams' :key='item.id'>{{ item.name }}</li>
    </ul>
    <h2>folders</h2>
    <ul class='folder' v-if='folderList.length > 0'>
      <li v-for='item in folderList' :key='item.id'>{{ item.name }} count:
      <b>{{ getFileByFolderId(item.id)?.files.length }}</b>
        <button @click="sendToFigma('fetchFileByFolderId', { id: item.id })">fetch</button>
        <ol v-if='getFileByFolderId(item.id)?.files.length'>
          <li v-for="file in getFileByFolderId(item.id)?.files" :key="file.key">{{ file.name }}</li>
        </ol>
      </li>

    </ul>
    <h2>recents {{ recentList.length }} <button @click="showRecent = !showRecent">toggle</button> </h2>
    <ul class='recent' v-if='recentList.length > 0 && showRecent'>
      <li v-for='item in recentList' :key='item.key'>{{ item.name }}</li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import { ipcRenderer } from 'electron'
import { EventEmitter } from 'stream';
import { onBeforeMount, onMounted, ref, nextTick } from 'vue'

interface fileItem {
  name: string,
  key: string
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
interface folderMapFiles {
  id: string,
  files: fileItem[],
}
const eventName = 'figma-page-msg'

const figmaPortalWebview = ref<HTMLInputElement | null>(null)
const figmaLoginWebview = ref<HTMLInputElement | null>(null)
const showFigmaPortalWebview = ref(true )
const showFigmaLoginWebview = ref(false)
const preloadFile = ref('')
const recentList = ref<fileItem[]>([])
const folderList = ref<folderItem[]>([])
const teams = ref<teams[]>([])
const showRecent = ref(false)
const folderMapToFiles = ref<folderMapFiles[]>([])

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
    figmaLoginWebview.value?.addEventListener('did-start-navigation', (event ) => {
      const url = event.url
      if (isLoginOK(oldUrl, url)) {
        loginSuccess()
      }
    })
  })
}

onMounted(() => {
  detectFigmaLoginWebview()
  nextTick(() => {
  })

  ipcRenderer.on('figma-preload', (e, arg) => {
    console.log('figma-preload args', arg)
    preloadFile.value = arg
  })
  ipcRenderer.on('login-success', (e, arg) => {
    console.log('login-success args', arg)
    showFigmaPortalWebview.value = true
  })
  ipcRenderer.on(eventName, (e, jsonData) => {
    console.log(`render receive data ${eventName} ${jsonData}`)
    const data = jsonData.body
    const actionId = jsonData.actionId
    if (actionId == 'recentFile') {
      if (data && data.meta && data.meta.recent_files) {
        recentList.value = data.meta.recent_files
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
        const files: fileItem[] = []
        data.meta.files.forEach((f: any) => {
          const file: fileItem = { key: f.key, name: f.name }
          files.push(file)
        })

        const item: folderMapFiles = {
          id: data.meta.folder.id,
          files: files
        }
        if (!getFileByFolderId(item.id)) {
          folderMapToFiles.value.push(item)
        }
      }
    }
  })
})

function sendToFigma(actionId: string, data: Object) {
  figmaPortalWebview.value.send('dispatch-to-figma', { actionId, body: data })
  // const ok = ipcRenderer.sendSync('dispatch-to-figma', )
  // console.log(`sendToFigma result ${ok}`)
}

function getFileByFolderId(id: string) {
  return folderMapToFiles.value.find(item => item.id == id)
}

</script>