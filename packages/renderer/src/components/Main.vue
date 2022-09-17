<template>
  <div id="components-layout-demo-basic" class="code-box">
    <div class="titlebar"></div>
    <a-layout style="height:100%">
      <a-layout-sider width="240">
        <SideBar class="file-sidebar"></SideBar>
      </a-layout-sider>
      <a-layout class="file-content">
        <a-layout-content v-show="!selectedSetting && !selectedTransfer">
          <Header></Header>
          <Files></Files>
        </a-layout-content>
        <a-layout-content v-if="selectedSetting">
          <Setting></Setting>
        </a-layout-content>
        <a-layout-content v-show="selectedTransfer">
          <Transfer></Transfer>
        </a-layout-content>
      </a-layout>
    </a-layout>
  </div>
</template>
<script>

import Files from './Files.vue'
import Header from './Header.vue'
import SideBar from './SideBar.vue'
import Setting from './Setting.vue'
import Transfer from './Transfer.vue'
import { mapState, mapGetters } from 'vuex'
import { gaSend } from '../samples/ga'

export default {
  components: {
    Transfer,
    Files,
    Setting,
    Header,
    SideBar
  },
  computed: {
    ...mapState(['selectedSetting', 'selectedTransfer'])
  },
  mounted() {
    console.log(gaSend)
    gaSend('main')
  }
}
</script>
<style scope lang="less">
#components-layout-demo-basic {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #fff;

  .titlebar {
    height: 50px;
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    -webkit-app-region: drag;
  }

  .file-content {
    background-color: #fff;
    padding: 0px 38px;
  }
}

#components-layout-demo-basic .code-box-demo {
  // text-align: center;
}

#components-layout-demo-basic .ant-layout-header,
#components-layout-demo-basic .ant-layout-footer {

  // background: #7dbcea;
}

[data-theme='dark'] #components-layout-demo-basic .ant-layout-header {
  /* background: #6aa0c7; */
}

[data-theme='dark'] #components-layout-demo-basic .ant-layout-footer {
  /* background: #6aa0c7; */
}

#components-layout-demo-basic .ant-layout-footer {
  // line-height: 1.5;
}

#components-layout-demo-basic .ant-layout-sider {

  // line-height: 120px;
  /* background: #3ba0e9; */
}

[data-theme='dark'] #components-layout-demo-basic .ant-layout-sider {
  /* background: #3499ec; */
}

#components-layout-demo-basic .ant-layout-content {
  // min-height: 120px;

  // line-height: 120px;
  /* background: rgba(16, 142, 233, 1); */
}

[data-theme='dark'] #components-layout-demo-basic .ant-layout-content {
  /* background: #107bcb; */
}

#components-layout-demo-basic>.code-box-demo>.ant-layout+.ant-layout {
  // margin-top: 48px;
}
</style>