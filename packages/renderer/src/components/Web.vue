<template>
  <div class="webview-ct">
    <webview v-if="showWebview" style="display:inline-flex; width:640px; height:480px"
      src="https://www.figma.com/files"
      :preload="preloadFile"
      >
    </webview>
  </div>
</template>

<script lang="ts" setup>
import { ipcRenderer } from 'electron'
import { onMounted, ref } from 'vue'
const showWebview = ref<boolean>(false)
const preloadFile =ref<string>('')
onMounted(() => {
  ipcRenderer.on('login-success', (e,arg) => {
    console.log('args',arg)
    showWebview.value = true
    preloadFile.value = arg
  })
})

</script>