<template>
  <a-table :dataSource="fileList" :columns="columns" :pagination="false" :scroll="{ y: 'calc(100vh - 200px)' }">
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'folder_id'">
        <span>
          {{ record.folder_id }}
        </span>
      </template>
      <template v-if="column.key === 'dl_label'">
        <span>
          {{ record.dl_label() }}
        </span>
      </template>
      <template v-if="column.key === 'action'">
        <span>
          <a v-if="!record.ing() && !record.isDone()" @click="$store.dispatch('fileDlQueue',record.key)">download</a>
          <a-divider type="vertical" />
          <a v-if="record.isDone()">view</a>
        </span>
      </template>
    </template>
  </a-table>
</template>

<script>
import { mapGetters, mapState } from 'vuex'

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
          title: 'downloadState',
          key: 'dl_label',
        },
        {
          title: 'folder_id',
          dataIndex: 'folder_id'
        },
        {
          title: "action",
          key: 'action'
        }
      ]
    }
  },
  computed: {
    ...mapState(['fileList'])
  },
  methods: {
   
  }
}

</script>