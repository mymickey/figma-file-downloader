<template>
  <div class='dl-fig'>
    <webview :src="src"></webview>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, nextTick } from 'vue'
const src = ref('')

</script>