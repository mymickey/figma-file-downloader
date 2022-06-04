<template>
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
            <DownloadOutlined @click="addToTransfers(record.key, record.thumbnail_url)" />
          </span>
        </div>
      </template>
      <!-- <template v-if="column.key === 'dl_label'">
        <span>
          {{ record.dl_label() }}
          <template v-if="record.downloadState">
            ({{ record.downloadState }})
          </template>
        </span>
      </template> -->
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
</template>

<script>
import { mapGetters, mapState } from 'vuex'
import { format } from 'timeago.js';
import { invokeElectron } from '../samples/utils';
import { DownloadOutlined } from '@ant-design/icons-vue';
var isRunning = false;
export default {
  components: {
    DownloadOutlined
  },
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
          width:'60%'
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
        // {
        //   title: 'downloadState',
        //   key: 'dl_label',
        // },
        // {
        //   title: "",
        //   key: 'action'
        // }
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
    },
    openFile(k) {
      const link = `https://www.figma.com/file/${k}`
      invokeElectron("openBrowser", link)
    },
    addToTransfers(k, imgUrl) {
      const shoot = document.querySelector('#key-' + k)
      const target = document.querySelector('[data-menu-id=transfers] span')
      const eleFlyItem = document.createElement('div')
      const eleFlyImg = document.createElement('img')
      eleFlyImg.src = imgUrl
      eleFlyImg.style['background-size'] = 'contain'
      eleFlyImg.style['background-position'] = 'center'
      eleFlyImg.style['background-repeat'] = 'no-repeat'
      eleFlyImg.style['background-color'] = '#e5e5e5'

      eleFlyImg.style.transition = eleFlyItem.style.transition = 'transform .5s'
      eleFlyImg.style.height = eleFlyItem.style.height = '24px'
      eleFlyImg.style.width = eleFlyItem.style.width = '24px'
      eleFlyImg.style.position = eleFlyItem.style.position = 'absolute'
      eleFlyItem.style.display = 'none'

      eleFlyItem.style['transition-timing-function'] = 'linear'

      eleFlyImg.style['transition-timing-function'] = 'cubic-bezier(.55,0,.85,.36)'

      eleFlyItem.appendChild(eleFlyImg)

      // 现在按钮距离购物车的距离
      var boundBtn = shoot.getBoundingClientRect();
      var boundCart = target.getBoundingClientRect();
      // 中心点的水平垂直距离
      var offsetX = boundCart.left + boundCart.width / 2 - (boundBtn.left + boundBtn.width / 2);
      var offsetY = boundCart.top + boundCart.height / 2 - (boundBtn.top + boundBtn.height / 2);
      // 页面滚动尺寸
      var scrollTop = document.documentElement.scrollTop || document.body.scrollTop || 0;
      var scrollLeft = document.documentElement.scrollLeft || document.body.scrollLeft || 0;
      if (isRunning == false) {
        document.body.appendChild(eleFlyItem)
        // 购物车图形出现与初始定位
        eleFlyItem.style.display = 'block';
        eleFlyItem.style.left = (boundBtn.left + scrollLeft + shoot.clientWidth / 2) + 'px';
        eleFlyItem.style.top = (boundBtn.top + scrollTop + shoot.clientHeight / 2) + 'px';
        // 开始动画
        eleFlyItem.style.transform = 'translateX(' + offsetX + 'px)';
        eleFlyImg.style.transform = 'translateY(' + offsetY + 'px)';
        // 动画标志量
        isRunning = true;
        setTimeout(function () {
          isRunning = false;
          document.body.removeChild(eleFlyItem)
        }, 480);
      }
    }
  }
}

</script>
<style lang="less" scoped>
.name-ct {
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  position: relative;

  .thumb {

    height: 24px;
    width: 24px;
    min-width: 24px;
    min-height: 24px;

    border-radius: 2px;
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    background-color: rgb(229, 229, 229);
  }

  .name {
    margin-left: 10px;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .action-ct {
    display: none;
    cursor: pointer;
    position: absolute;
    right:-15px;
    top:0;
    background-color: #fafafa;
    padding-left: 5px;
  }

  
}

.ant-table-cell-row-hover {
  .action-ct {
    display: block;
  }
}
</style>