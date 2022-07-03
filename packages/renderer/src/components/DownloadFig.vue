<template>
  <div class='dl-fig' v-show="show">
    <webview ref="wweb" :useragent="userAgent" :src="src" v-if="src"
      style="display:inline-flex; width:640px; height:480px;position:flex;left:-11111px;top:-1111px"></webview>
  </div>
</template>

<script >
import { UA } from '../samples/utils'
import { ipcRenderer } from 'electron'
import { FILE_STATUS_DL_QUEUE, FILE_STATUS_DL_PROGRESS, MAX_DL_ERROR_MSG } from '../../store'
import { mapState, mapActions, mapGetters } from 'vuex'
import { defineComponent, ref } from 'vue'
import { isDev } from '../samples/utils'
const preloadsOpt = await ipcRenderer.invoke('get-preloads')
let self = null
export default {
  mounted() {
    // const { getters, state, dispatch } = useFileStore()



  },
  setup() {
  },
  data() {

    return {
      show: true,
      preload: preloadsOpt['figma-dl'],
      queue: [],
      userAgent: UA,
    }
  },
  watch: {
    list: {
      handler(v, old) {
        self = this// onTrigger 中无法拿到 this
      },
      immediate: true,
      deep: true,
      onTrigger(e) {
        if (self) {
          self.onTrackFileChange(e)
        }
      },
    },
    src(v, old) {
      if (old != v) {
        this.$nextTick(() => {
          this.onWebviewReady()
        });
      }
    }
  },
  computed: {
    ...mapGetters(['canStopDlFromAccount']),
    ...mapState({
      list: state => state.fileList
    }),
    current() {
      if (this.queue[0]) {
        let c = this.queue[0]
        const key = c.key
        if (this.canToMaxCountErr(key)) {
          return
        }
        this.$store.dispatch('fileDlProgress', c.key)
        this.detectIfTiemout(c.key)
        return c
      }
    },
    src() {
      let s = ''
      if (this.current) {
        s = `https://www.figma.com/file/${this.current.key}`
      }
      return s
    }
  },
  methods: {
    onTrackFileChange({ key, newValue, target }) {
      if (key != "dl_status" || !newValue) { return }
      if (newValue != FILE_STATUS_DL_QUEUE && newValue != FILE_STATUS_DL_PROGRESS) {
        this.removeFromQueue(target.key)
      } else if (newValue == FILE_STATUS_DL_QUEUE) {
        this.addToQueue([target])
      }
    },
    onWebviewReady() {
      this.$refs.wweb && this.$refs.wweb.addEventListener('dom-ready', this.onWebviewReadyExec)
    },
    onWebviewReadyExec() {
      console.log('ready webview for dl')
      this.$refs.wweb && this.$refs.wweb.executeJavaScript(`
        setTimeout(()=>{
           window.DebuggingHelpers.saveLocalCopy()
        },1000)
      `)
    },
    addToQueue(ls) {
      ls.forEach(f => {
        const old = this.queue.find(item => item.key == f.key)
        if (!old) {
          this.queue.push(f)
          console.log('add to queue', f.key)
        }
      })
    },
    // 取下载总数 如果没有购买 则直接禁止
    canToMaxCountErr(key) {
      if (this.canStopDlFromAccount) {
        setTimeout(() => {
          this.$store.dispatch('fileDlDone', { key, downloadState: MAX_DL_ERROR_MSG }) // 直接提示设置成为错误记录
        }, 100);
        return true
      }
      return false
    },
    // 移除已完成的 错误的 和普通的
    removeFromQueue(key) {
      const idx = this.queue.findIndex((item) => item.key == key)
      if (idx => 0) {
        const f = this.queue[idx]
        this.queue.splice(idx, 1)
      }
    },
    detectIfTiemout(key) {
      const t = isDev ? 10000 : 60000 * 5
      setTimeout(() => {
        const item = this.list.find(item => item.key == key)
        if (!item.isDone()) {
          this.$store.dispatch('fileDlDone', { key, downloadState: "timeout" })
        }
      }, t);// 两分钟如果超时则设置为默认状态
    }
  }
}
</script>
