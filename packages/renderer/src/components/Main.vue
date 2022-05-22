<template>
  <div id="components-layout-demo-basic" class="code-box">
    <a-layout style="height:100%">
      <a-layout-sider>Sider</a-layout-sider>
      <a-layout>
        <a-layout-header>
          <Header >
          </Header>
        </a-layout-header>
        <a-layout-content>
          <Files></Files>
        </a-layout-content>
        <a-layout-footer>Footer</a-layout-footer>
      </a-layout>
    </a-layout>
  </div>
</template>
<script>

import Files from './Files.vue'
import Header from './Header.vue'
export default {
  components: {
    Files,
    Header
  }
}
</script>
<style>
#components-layout-demo-basic {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

#components-layout-demo-basic .code-box-demo {
  text-align: center;
}

#components-layout-demo-basic .ant-layout-header,
#components-layout-demo-basic .ant-layout-footer {

  background: #7dbcea;
}

[data-theme='dark'] #components-layout-demo-basic .ant-layout-header {
  /* background: #6aa0c7; */
}

[data-theme='dark'] #components-layout-demo-basic .ant-layout-footer {
  /* background: #6aa0c7; */
}

#components-layout-demo-basic .ant-layout-footer {
  line-height: 1.5;
}

#components-layout-demo-basic .ant-layout-sider {

  line-height: 120px;
  /* background: #3ba0e9; */
}

[data-theme='dark'] #components-layout-demo-basic .ant-layout-sider {
  /* background: #3499ec; */
}

#components-layout-demo-basic .ant-layout-content {
  min-height: 120px;

  line-height: 120px;
  /* background: rgba(16, 142, 233, 1); */
}

[data-theme='dark'] #components-layout-demo-basic .ant-layout-content {
  /* background: #107bcb; */
}

#components-layout-demo-basic>.code-box-demo>.ant-layout+.ant-layout {
  margin-top: 48px;
}
</style>