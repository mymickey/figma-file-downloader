<template>
  <a-row class="login-ct">
    <a-col :span="12" class="login-btn-ct">
      <h1 class="product-title" style="margin-top:20px">Figma File Downloader</h1>
      <a-button>
        Figma Login
         <template #icon><ArrowRightOutlined /></template>
      </a-button>
    </a-col>
    <a-col :span="12">
      <FigmaPortal></FigmaPortal>
    </a-col>
  </a-row>
</template>
<script>
import FigmaPortal from './FigmaPortalV2.vue'
import { ArrowRightOutlined } from '@ant-design/icons-vue';

export default {
  components: {
    FigmaPortal,
    ArrowRightOutlined
  }
}
</script>
<style scoped lang="less">
.login-ct {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;

  .login-btn-ct {
    display: flex;
    justify-content: center;
    align-items: center;
    border-right: 1px solid #a7a3a3;
    .product-title {
      position: absolute;
      left: 20px;
      top: 20px;
    }
  }
}
</style>