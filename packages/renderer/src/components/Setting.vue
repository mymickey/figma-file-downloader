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
      <div class="setting-row" v-if="isExpired">
        <span class="label">Buy</span>
        <div class="content">
          <a-space>
            <span>an license</span>
            <a-tooltip placement="top">
              <template #title>
                <span>Coming soon!</span>
              </template>
              <a-button shape="circle" size="small">
                <template #icon>
                  <PlusOutlined />
                </template>
              </a-button>
            </a-tooltip>
          </a-space>
        </div>
      </div>
      <div class="setting-row" v-if="expireAtDate">
        <span class="label">License</span>
        <div class="content">
          <a-space>
            <span>Due in {{ expireAtDate }}</span>
            <a-button shape="circle" size="small" :loading="accountRefreshing" @click="refreshAccountInfo">
              <template #icon>
                <RedoOutlined />
              </template>
            </a-button>
          </a-space>
        </div>
      </div>
      <div class="setting-row">
        <span class="label">Feedback</span>
        <div class="content">
          <a style="color:gray" href="mailto:figmafile.hello@gmail.com">an issue</a>
        </div>
      </div>
      <div class="setting-row">
        <span class="label">Version</span>
        <div class="content">
          <span style="color:gray">{{ version }}</span>
        </div>
      </div>
      <div class="setting-row">
        <span class="label">Website</span>
        <div class="content">
          <a @click="openWebsite">Open</a>
        </div>
      </div>
    </div>
  </div>
</template>
<script >
import { mapGetters, mapState } from 'vuex'
import { invokeElectron } from '../samples/utils'
import { RedoOutlined, PlusOutlined } from '@ant-design/icons-vue';
import { version } from '../../../../package.json';
import { shell } from 'electron'

export default {
  components: {
    RedoOutlined,
    PlusOutlined
  },
  data() {
    return {
      accountRefreshing: false,
      version,
    }
  },
  computed: {
    ...mapState(['sessionState', 'downloadPath', 'isExpired']),
    ...mapGetters(['expireAtDate'])
  },
  mounted() {
    this.refreshAccountInfo()
  },
  methods: {
    async refreshAccountInfo() {
      this.accountRefreshing = true
      await this.$store.dispatch('getAccountInfo')
        .catch(e => {
          console.log(e)
        })
      this.accountRefreshing = false
    },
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
      setTimeout(() => {
        location.reload()
      }, 1000);
    },
    openWebsite(e) {
      e.preventDefault()
      const s = 'https://figmafile.com'
      shell.openExternal(s)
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