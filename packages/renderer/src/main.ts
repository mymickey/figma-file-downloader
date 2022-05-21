import { createApp } from 'vue'
import App from './App.vue'
import { store, key } from '../store'
import './samples/node-api'

const app = createApp(App)
app.use(store, key)
app.mount('#app')
  .$nextTick(window.removeLoading)
