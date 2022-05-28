<template>
  <a-row class="login-ct">
    <a-col :span="12" class="login-btn-ct">
      <h1 class="product-title">Figma file master</h1>
      <a-button>to go Figma login</a-button>
    </a-col>
    <a-col :span="12">
      <FigmaPortal></FigmaPortal>
    </a-col>
  </a-row>
</template>
<script>
import FigmaPortal from './FigmaPortal.vue'

export default {
  components: {
    FigmaPortal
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