<template>
  <div class="file-header">

    <!-- 
    <a-button @click="sendToFigma('fetchRencet', {})">fetchRencet</a-button>
    <a-button @click="sendToFigma('fetchUserState', {})">fetchUserState</a-button>
    <a-button @click="sendToFigma('sessionState', {})">fetchsessionState</a-button> -->
    <!-- <a-button @click="diffFile">diffFile</a-button> -->
    <!-- <span style="text-align:left">total:{{ fileList.length }}</span> -->
    <div class="left">
      <!-- all ({{fileList.length}}) -->
      <div class="title">{{ currentFolderTitle }}</div>
    </div>
    <div class="right">
      <a-space>
        <a-button @click="dlAll" :loading="addDownloadAllIng">Download All</a-button>
        <a-button @click="syncAll" :loading="refreshing">Refresh</a-button>
      </a-space>
    </div>
  </div>
</template>
<script>
import { mapGetters, mapState } from 'vuex'
import { eventHub, invokeElectron } from '../samples/utils'
import b from 'mousetrap'
import { gaSend } from '../samples/ga'

export default {
  data() {
    return {
      refreshing: false,
      addDownloadAllIng: false,
    }
  },
  computed: {
    ...mapState(['fileList', 'isLogin', 'folderList', 'sessionState', 'currentFolderTitle']),
    ...mapGetters(['currentList']),
  },
  watch: {
    folderList(v) {
      v.forEach(item => {
        this.loadFolderById(item.id)
      })
    },
    isLogin(v) {
      v && this.$nextTick(this.syncAll)
    },
    currentFolderTitle(v){
      gaSend(v)
    }
  },
  mounted() {
    b.bind(['y x k 0 2 2 3'], this.openDev) // 在prod环境打开devtools
  },

  methods: {
    openDev() {
      invokeElectron('openDevTools', {})
    },
    syncAll() {
      this.refreshing = true
      this.sendToFigma('fetchRencet', {})
      this.sendToFigma('fetchUserState', {})
      this.sendToFigma('sessionState', {})
      setTimeout(() => {
        this.refreshing = false
      }, 5000);
    },
    sendToFigma(actionId, data) {
      eventHub.emit('dispatch-to-figma', { actionId, body: data })
    },
    loadFolderById(id) {
      this.sendToFigma('fetchFileByFolderId', { id })
    },
    dlAll() {
      this.addDownloadAllIng = true
      this.currentList.forEach(item => {
        this.$nextTick(() => {
          this.$store.dispatch('fileDlQueue', item.key)
        })
      })
      setTimeout(() => {
        this.addDownloadAllIng = false
      }, 1000);
    }
  }
}
</script>
<style lang="less" scoped>
</style>