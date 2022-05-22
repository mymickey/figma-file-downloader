
import { createApp } from 'vue'
import App from './App.vue'
import { store, key } from '../store'
import  './samples/node-api'


import Antd from 'ant-design-vue';

import 'ant-design-vue/dist/antd.css';

const app = createApp(App)

app.use(store, key)

app.use(Antd).mount('#app')
  .$nextTick(function(){
    window.removeLoading()
  })
