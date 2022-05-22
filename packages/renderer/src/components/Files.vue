<template>
  <a-table :dataSource="fileList" :columns="columns" :pagination="false" :scroll="{ y: 'calc(100vh - 200px)' }" />
</template>

<script>
import { mapGetters,mapState } from 'vuex'

export default {
  data() {
    return {
      columns: [
        {
          title: 'name',
          dataIndex: 'name',
          key: 'name',
        },
        {
          title: 'status',
          dataIndex: 'dl_status',
        },
        {
          title: 'downloadState',
          dataIndex: 'downloadState',
        }
      ]
    }
  },
  computed: {
    ...mapState(['fileList'])
  },
}
</script>