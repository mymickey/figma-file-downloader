<template>
  <div class="setting">
    <div class="file-header">
      <div class="title">Settings</div>
    </div>
    <div class="setting-list">
      <div class="setting-row">
        <span class="label">Save at</span>
        <div class="content">
          <span class="path" @click="openDownloadFolder">{{ downloadPath }}</span>
          <a @click="showOpenDialog">Change</a>
        </div>
      </div>
      <div class="setting-row">
        <span class="label">Account</span>
        <div class="content">
          <span class="useremail" v-if="sessionState && sessionState.users">{{ sessionState.users[0].email }}</span>
          <a-button @click="logOut">Log out</a-button>
        </div>
      </div>
      <div class="setting-row">
        <span class="label">Feedback</span>
        <div class="content">
          <a style="color:gray" href="mailto:yzhandyxk@gmail.com">tell me</a>
        </div>
      </div>
    </div>
  </div>
</template>
<script >
import { mapGetters, mapState } from 'vuex'
import { invokeElectron } from '../samples/utils'

export default {
  data() {
    return {
    }
  },
  computed: {
    ...mapState(['sessionState', 'downloadPath'])
  },
  methods: {
    openDownloadFolder() {
      invokeElectron('openPath', this.downloadPath)
    },
    showOpenDialog() {
      invokeElectron('showOpenDialog', {
        properties: ['openDirectory']
      })
        .then(filePaths => {
          console.log('showOpenDialog done', filePaths)
          if (filePaths && filePaths[0]) {
            this.$store.dispatch('setDownloadPath', filePaths[0])
            localStorage.setItem('setDownloadPath', filePaths[0])
            invokeElectron('setDownloadPath', filePaths[0])
          }
        })
        .catch(e => {
          console.error('showOpenDialog err', e)
        })

    },
    logOut() {
      this.$store.dispatch('setLogin', false)
      invokeElectron('logout')
    }
  }
}
</script>

<style lang="less" scoped>
.setting-list {
  .setting-row {
    display: flex;
    align-self: self-start;

    line-height: 60px;


    .label {
      font-size: 14px;
      font-weight: 500;
      width: 60px;
      text-align: left;
    }

    .content {
      margin-left: 40px;

      .useremail {
        margin-right: 40px;
      }

      .path {
        background-color: #ebebeb;
        border-radius: 4px;
        height: 30px;
        display: inline-block;
        line-height: 30px;
        padding: 0 10px;
        margin-right: 40px;
        width: 400px;
        text-align: left;
        cursor: pointer;
      }
    }
  }
}
</style>