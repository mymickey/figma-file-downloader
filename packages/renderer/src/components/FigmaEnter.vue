<template>
  <webview :useragent="userAgent" ref="portalWebview" class='figma-portal' v-if="showPortal && preloadFile"
    style="display:none; width:640px; height:480px" src="https://www.figma.com/files/recent" :preload="preloadFile">
  </webview>
  <webview :useragent="userAgent" ref="loginWebview" class='figma-login' allowpopups v-if="showLogin"
    src="https://www.figma.com/login">
  </webview>
  <div class="loading" v-if="showLoading">
    <LoadingOutlined :style="{ fontSize: '40px' }" />
  </div>
</template>
<script  >
import { ipcRenderer } from 'electron'
import { eventHub, UA } from '../samples/utils'
import { mapGetters } from 'vuex'
import { message } from 'ant-design-vue';
import { LoadingOutlined } from '@ant-design/icons-vue';

// const { getters, state, dispatch } = useFileStore()
export default {
  components: { LoadingOutlined },
  data() {

    return {
      showLoading: true,
      userAgent: UA,
      showPortal: false,
      showLogin: false,
      portalOnReady: false,// ready 后才能给webview发送消息
      preloadFile: '',
      wattingPortalOnReadyCallbacks: [],// 登录后立即会给webview发消息 但是webview可能还没触发 dom ready,现存在这里晚点发
    }
  },
  computed: {
    ...mapGetters(['isLogin'])
  },
  watch: {
    isLogin(v, old) {
      if (v) {
        this.showPortal = true
        this.showLogin = false
        this.$nextTick(this.detectPortalIsLogin)
      } else if (v === false || old === null) { // 非常明确的状态告知已经是未登录状态
        this.showPortal = false
        this.showLogin = true
        this.$nextTick(this.detectloginWebview)
      }
    },
    portalOnReady(v) {
      if (v) {
        let cb = null
        while (cb = this.wattingPortalOnReadyCallbacks.shift()) {
          cb()
        }
      }
    }
  },
  async mounted() {

    eventHub.on('dispatch-to-figma', this.send)
    const preloadsOpt = await ipcRenderer.invoke('get-preloads')
      .catch(e => {
        message.error('get preload err [error code p]');
        setTimeout(() => {
          location.reload()
        }, 3000);
      })
    this.preloadFile = preloadsOpt['figma']
    this.$nextTick(this.checkLogin)
  },
  methods: {
    checkLogin() {
      if (this.isLogin === null) {
        this.showPortal = true// 先进入文件列表页看看是否能获取到 window.sentryConfig 的信息如果是则已经登录
        this.$nextTick(this.detectPortalIsLogin)
      }
    },
    // 先打开 portal 看看是否已登录 如果是已经登录 则可以直接进入portal 因为webview会共享缓存 app 重新打开也会缓存登录状态
    detectPortalIsLogin() {
      console.log('detectPortalIsLogin')
      this.$refs.portalWebview.addEventListener('dom-ready', () => {
        let oldUrl = this.$refs.portalWebview.getURL()
        this.$refs.portalWebview.executeJavaScript('sentryConfig')// 能拿到window.sentryConfig 全局配置里的 user id
          .then(opt => {
            console.log(`detectPortalIsLogin opt:${JSON.stringify(opt)} url:${oldUrl}`)
            const isLogin = !!(opt && opt.id)
            this.$store.dispatch('setLogin', isLogin)
            this.portalOnReady = isLogin
            console.log(`detectPortalIsLogin isLogin:${isLogin}`)
          })
          .catch(e => {
            console.error('detectPortalIsLogin executeJavaScript err ', e)
            message.error('network request [error code 1]');
            setTimeout(() => {
              location.reload()
            }, 5000);
          })
      })
    },
    // 检查登录成功状态
    detectloginWebview() {
      console.log(`detectloginWebview`)
      this.$refs.loginWebview.addEventListener('dom-ready', () => {
        this.showLoading = false
        let oldUrl = this.$refs.loginWebview.getURL()
        console.log(`detectloginWebview url:${oldUrl}`)
        this.$refs.loginWebview.addEventListener('did-start-navigation', (event) => {
          const url = event.url
          console.log(`detectloginWebview did-start-navigation url:${oldUrl}`)
          if (this.isLoginOK(oldUrl, url)) {
            this.$store.dispatch('setLogin', true)
          }
        })
      })
    },
    isLoginOK(old, newer) {
      console.log(`isLoginOK `, { old, newer })
      return newer.indexOf('https://www.figma.com/files') >= 0 && old.indexOf('https://www.figma.com/login') >= 0
    },
    send(opt) {
      const callback = () => {
        this.$nextTick(() => {
          console.log(`dispatch-to-figma event send ${opt.actionId}`)
          if (this.$refs.portalWebview) {
            this.$refs.portalWebview.send('dispatch-to-figma', opt)
          } else {
            console.error('portalWebview not found')
          }
        })
      }
      if (this.portalOnReady) {
        callback()
      } else {
        this.wattingPortalOnReadyCallbacks.push(callback)
      }
    }
  }
}


</script>
<style scoped lang="less">
.figma-login,
.loading {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>