<template>
  <a-table :dataSource="currentList" :columns="columns" :pagination="false" :scroll="{ y: 'calc(100vh - 187px)' }">

    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'name'">
        <i :style="{ backgroundImage: 'url(' + record.thumbnail_url + ')' }" class="thumb"></i>
        <span class="name">
          {{ record.name }}
        </span>
      </template>
      <template v-if="column.key === 'dl_label'">
        <span>
          {{ record.dl_label() }}
          <template v-if="record.downloadState">
            ({{ record.downloadState }})
          </template>
        </span>
      </template>
      <template v-if="column.key === 'action'">
        <span>
          <a v-if="!record.ing() && !record.isDone()" @click="dlFileByKey(record.key)">download</a>
          <a-divider type="vertical" />
          <a v-if="record.isDone()">view</a>
        </span>
      </template>
    </template>
  </a-table>
</template>

<script>
import { mapGetters, mapState } from 'vuex'
import { format } from 'timeago.js';

export default {
  data() {
    return {
      columns: [
        // {
        //   title: 'index',
        //   dataIndex: 'key',
        //   customRender: ({ text, record, index }) => index + 1,
        // },
        {
          title: 'File name',
          dataIndex: 'name',
          key: 'name',
        },
        {
          title: 'Created',
          dataIndex: 'created_at',
          customRender: ({ text, record, index }) => format(text),
          key: 'key',
        },
        {
          title: 'Updated',
          dataIndex: 'updated_at',
          customRender: ({ text, record, index }) => format(text),
        },
        {
          title: 'Last viewed',
          dataIndex: 'accessed_at',
          customRender: ({ text, record, index }) => format(text),
        },
        {
          title: 'downloadState',
          key: 'dl_label',
        },
        {
          title: "action",
          key: 'action'
        }
      ]
    }
  },
  computed: {
    ...mapGetters(['currentList'])
  },
  methods: {
    dlFileByKey(k) {
      this.$store.dispatch('fileDlQueue', k)
    },
    agoTime(dateStr) {
      return format(dateStr)
    }
  }
}

</script>
<style lang="less" scoped>
.thumb {
  display: inline-block;
  height: 24px;
  width: 24px;
  position: relative;
  top: 3px;
  left: 0;
  border-radius: 2px;
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  background-color: rgb(229, 229, 229);
}

.name {
  margin-left: 10px;
  position: relative;
  top: -4px;
  left: 0;
}
</style>