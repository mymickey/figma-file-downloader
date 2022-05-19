<template>
  <button @click="gotoLoginFigma">go to login figma</button>
</template>
<script lang="ts" >
import { ipcRenderer } from 'electron'

export default {
  data() {
    return {
    }
  },
  methods: {
    gotoLoginFigma() {
      // window.open("https://google.com")
      const result = ipcRenderer.sendSync('open-window','https://www.figma.com/login')
      console.log('open win result', result)
    }
  }
}
</script>