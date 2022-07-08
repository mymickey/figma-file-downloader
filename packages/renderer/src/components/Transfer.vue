<template>
  <div class="file-header">
    <div class="title">Transfers</div>
  </div>
  <div class="list">
    <a-table :dataSource="currentList" :columns="columns" :pagination="false" :scroll="{ y: 'calc(100vh - 187px)' }">

      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'name'">
          <div class="name-ct" :title="record.name">
            <i :id="'key-' + record.key" :style="{ backgroundImage: 'url(' + record.thumbnail_url + ')' }"
              class="thumb"></i>
            <span class="name" @click="openFile(record.key)">
              {{ record.name }}
            </span>
            <span class="action-ct">
              <a-space>
              <SearchOutlined title="view" v-if="record.isDone()" @click="openInFolder(record)" />
              <DownloadOutlined v-if="!record.isProgress() && !record.isQueue()" title="download" @click="this.$store.dispatch('fileDlQueue', record.key)" />
              </a-space>
            </span>
          </div>
        </template>
        <template v-if="column.key === 'dl_label'">
          <span>
            <!-- {{ record.dl_label() }} -->
            <template v-if="record.isQueue()">
              <a-tooltip placement="top">
                <template #title>
                  <span>waiting</span>
                </template>
                <MinusOutlined />
              </a-tooltip>
            </template>
            <template v-if="record.isProgress()">
              <LoadingOutlined />
            </template>
            <template v-if="record.isErr()">
              <a-tooltip placement="top">
                <template #title>
                  <span v-if="record.downloadState">{{record.downloadState}}</span>
                </template>
                <ExclamationCircleTwoTone two-tone-color="#f7d35c" />
              </a-tooltip>
            </template>
            <template v-if="record.isDone()">
              <CheckCircleTwoTone two-tone-color="#52c41a"/>
            </template>
          </span>
        </template>
        <template v-if="column.key === 'action'">
          <span class="action-ct">
            <!-- <a v-if="!record.ing() && !record.isDone()" @click="dlFileByKey(record.key)">download</a>
          <a-divider type="vertical" />
          <a v-if="record.isDone()">view</a> -->
            <!-- <DownloadOutlined @click="addToTransfers(record.key, record.thumbnail_url)" /> -->
          </span>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script>
import { mapGetters, mapState } from 'vuex'
import { format } from 'timeago.js';
import { invokeElectron } from '../samples/utils';
import { SearchOutlined, DownloadOutlined, LoadingOutlined, CheckCircleTwoTone,ExclamationCircleTwoTone,MinusOutlined } from '@ant-design/icons-vue';
export default {
  components: {
    SearchOutlined,
    DownloadOutlined,
    LoadingOutlined,
    CheckCircleTwoTone,
    ExclamationCircleTwoTone,
    MinusOutlined
  },
  data() {
    return {
      columns: [

        {
          title: 'File Name',
          dataIndex: 'name',
          key: 'name',
          width: '80%'
        },
        {
          title: 'State',
          key: 'dl_label',
        },
        // {
        //   title: "",
        //   key: 'action'
        // }
      ]
    }
  },
  computed: {
    ...mapState(['fileList', 'downloadPath']),
    ...mapGetters(['queueFiles']),
    currentList() {
      return this.queueFiles
    }
  },
  methods: {
    openInFolder(record) {
      const fileSavePath = record.savePath
      fileSavePath && invokeElectron('showItemInFolder', fileSavePath)
    },
    openFile(k) {
      const link = `https://www.figma.com/file/${k}`
      invokeElectron("openBrowser", link)
    },
  }
}
</script>