<template>
  <div class="file-header">

    <!-- 
    <a-button @click="sendToFigma('fetchRencet', {})">fetchRencet</a-button>
    <a-button @click="sendToFigma('fetchUserState', {})">fetchUserState</a-button>
    <a-button @click="sendToFigma('sessionState', {})">fetchsessionState</a-button> -->
    <!-- <a-button @click="diffFile">diffFile</a-button> -->
    <!-- <span style="text-align:left">total:{{ fileList.length }}</span> -->
    <div class="left">
      all ({{fileList.length}})
    </div>
    <div class="right">
      <a-button @click="syncAll">sync</a-button>
    </div>
  </div>
</template>
<script>
import { mapGetters, mapState } from 'vuex'
import { eventHub } from '../samples/utils'

export default {
  computed: {
    ...mapState(['fileList', 'isLogin', 'folderList', 'sessionState'])
  },
  watch: {
    folderList(v) {
      v.forEach(item => {
        this.loadFolderById(item.id)
      })
    },
    isLogin(v) {
      v && this.$nextTick(this.syncAll)
    }
  },
  mounted() {

  },

  methods: {
    syncAll() {
      this.sendToFigma('fetchRencet', {})
      this.sendToFigma('fetchUserState', {})
      this.sendToFigma('sessionState', {})
    },
    sendToFigma(actionId, data) {
      eventHub.emit('dispatch-to-figma', { actionId, body: data })
    },
    loadFolderById(id) {
      this.sendToFigma('fetchFileByFolderId', { id })
    }
  }
}
</script>
<style lang="less" scoped>
.file-header {
  padding-top: 50px;
  padding-bottom:20px ;
  display: flex;
  justify-content: space-between;
}
</style>