<template>
  <a-button @click="sendToFigma('fetchRencet', {})">fetchRencet</a-button>
  <a-button @click="sendToFigma('fetchUserState', {})">fetchUserState</a-button>
  <!-- <a-button @click="diffFile">diffFile</a-button> -->
  <span style="text-align:left">total:{{ fileList.length }}</span>
</template>
<script>
import { mapGetters, mapState } from 'vuex'
import { eventHub } from '../samples/utils'

export default {
  computed: {
    ...mapState(['fileList', 'isLogin', 'folderList'])
  },
  watch: {
    folderList(v) {
      v.forEach(item => {
        this.loadFolderById(item.id)
      })
    },
    isLogin(v) {
      v && this.$nextTick(() => {
        this.sendToFigma('fetchRencet', {})
        this.sendToFigma('fetchUserState', {})
      })
    }
  },
  mounted() {

  },

  methods: {
    sendToFigma(actionId, data) {
      eventHub.emit('dispatch-to-figma', { actionId, body: data })
    },
    loadFolderById(id) {
      this.sendToFigma('fetchFileByFolderId', { id })
    }
  }
}
</script>