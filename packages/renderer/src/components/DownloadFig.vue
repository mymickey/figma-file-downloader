<template>
  <div class='dl-fig' v-show="show">
    <webview ref="wweb" :useragent="userAgent" :src="src" v-if="src"
      style="display:inline-flex; width:640px; height:480px;position:flex;left:-11111px;top:-1111px"></webview>
  </div>
</template>

<script lang="ts">
import { UA } from '../samples/utils'
import { ipcRenderer } from 'electron'
import { useFileStore, fileItem } from '../../store'
import { mapState, mapActions } from 'vuex'
import { defineComponent, ref } from 'vue'

const preloadsOpt: any = await ipcRenderer.invoke('get-preloads')

export default defineComponent({
  mounted() {
    // const { getters, state, dispatch } = useFileStore()



  },
  setup() {
    const preload = ref<string>(preloadsOpt['fimag-dl'])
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
    queue() {
      console.log('queue', this.queue.length)
    },
    list: {
      handler(v: fileItem, old: fileItem) {
        const wantLs = this.list.filter((item: fileItem) => { return item.isQueue() || item.isProgress() })
        this.removeFromQueue()
        if (this.queue.length == wantLs.length) {
          this.queue = wantLs
        } else if (this.queue.length < wantLs.length) {
          this.addToQueue(wantLs)
        }
      },
      deep: true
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
    ...mapState({
      list: state => state.fileList
    }),
    current() {
      if (this.queue[0]) {
        let c = this.queue[0]
        this.$store.dispatch('fileDlProgress', c.key)
        return c
      }
    },
    src() {
      let s = ''
      if (this.current) {
        s = `https://www.figma.com/file/${this.current.key}`
      }
      console.log('download src change ', s)
      return s
    }
  },
  methods: {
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
    addToQueue(ls: fileItem[]) {
      ls.forEach(f => {
        const old = this.queue.find(item => item.key == f.key)
        if (!old) {
          this.queue.push(f)
          console.log('add to queue', f.key)
        }
      })
    },

    // 移除已完成的 错误的 和普通的
    removeFromQueue() {
      const idx = this.queue.findIndex(item => item.isDone() || item.isErr() || item.isDefault())
      if (idx >= 0) {
        const f = this.queue[idx]
        this.queue.splice(idx, 1)
        this.removeFromQueue()
      }
    }
  }
})
</script>
