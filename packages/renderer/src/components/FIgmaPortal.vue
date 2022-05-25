<template>
  <webview :useragent="userAgent" ref="portalWebview" class='figma-portal' v-if="showPortal && preloadFile"
    style="display:none; width:640px; height:480px" src="https://www.figma.com/files/recent" :preload="preloadFile">
  </webview>
  <webview :useragent="userAgent" ref="loginWebview" class='figma-login' allowpopups v-if="showLogin"
    style="display:inline-flex; width:640px; height:480px" src="https://www.figma.com/login">
  </webview>
</template>
<script  >
import { ipcRenderer } from 'electron'

import { eventHub, UA } from '../samples/utils'
import { mapGetters } from 'vuex'

// const { getters, state, dispatch } = useFileStore()
const preloadsOpt = await ipcRenderer.invoke('get-preloads')
export default {
  data() {
    return {
      userAgent: UA,
      showPortal: false,
      showLogin: false,
      preloadFile: preloadsOpt['figma'],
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
      } else if (v === false && old === null) { // 非常明确的状态告知已经是未登录状态
        this.showPortal = false
        this.showLogin = true
        this.$nextTick(this.detectloginWebview)
      }
    }
  },
  mounted() {
    this.$nextTick(this.checkLogin)
    eventHub.on('dispatch-to-figma', this.send)
  },
  methods: {
    checkLogin() {
      if (this.isLogin === null) {
        this.showPortal = true
        this.$nextTick(this.detectPortalIsLogin)
      }
    },
    // 先打开 portal 看是否已登录 如果是已经登录 则可以直接进入portal 因为webview会共享缓存 app 重新打开也会缓存登录状态
    detectPortalIsLogin() {
      console.log('detectPortalIsLogin')
      this.$refs.portalWebview.addEventListener('dom-ready', () => {
        let oldUrl = this.$refs.portalWebview.getURL()
        this.$refs.portalWebview.executeJavaScript('sentryConfig')// 能拿到window.sentryConfig 全局配置里的 user id
          .then(opt => {
            console.log(`detectPortalIsLogin opt:${JSON.stringify(opt)} url:${oldUrl}`)
            const isLogin = !!(opt && opt.id)
            this.$store.dispatch('setLogin', isLogin)
            console.log(`detectPortalIsLogin isLogin:${isLogin}`)
          })
          .catch(e => {
            console.error('detectPortalIsLogin executeJavaScript err ', e)
          })
      })
    },
    // 检查登录成功状态
    detectloginWebview() {
      console.log(`detectloginWebview`)
      this.$refs.loginWebview.addEventListener('dom-ready', () => {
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
      console.log(`dispatch-to-figma event send ${opt.actionId}`)
      if (this.$refs.portalWebview) {
        this.$refs.portalWebview.send('dispatch-to-figma', opt)
      }
    }
  }
}


</script>