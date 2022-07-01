<template>
  <div class="side-menu-ct">
    <div class="side-menu-inner">
      <a-menu v-model:selectedKeys="selectedKeys" class="side-menu" :mode="mode">
        <a-menu-item :key="SELECTED_ALL">
          <template #icon>
            <ContainerOutlined />
          </template>
          <div>
            <span>
              All
            </span>
            <span class="folder-in-total">{{ fileTotal }}</span>
          </div>

        </a-menu-item>
        <a-menu-item :key="SELECTED_RECENT">
          <template #icon>
            <ClockCircleOutlined />
          </template>
          <span>
            Recents
          </span>
          <span class="folder-in-total">{{ recentFiles.length }}</span>
        </a-menu-item>
        <a-menu-item :key="SELECTED_DRAFT">
          <template #icon>
            <FileOutlined />
          </template>
          <span>
            Drafts
          </span>
          <span class="folder-in-total">{{ drafts.length }}</span>
        </a-menu-item>
        <a-menu-item :key="SELECTED_FAVORITE">
          <template #icon>
            <HeartOutlined />
          </template>
          <div>
            <span>
              Favorites
            </span>
            <span class="folder-in-total">{{ favorites.length }}</span>
          </div>
        </a-menu-item>
        <a-sub-menu key="team">
          <template #icon>
            <TeamOutlined />
          </template>
          <template #title>Teams</template>
          <a-menu-item-group :key="item.id" v-for="item in teamsAndFolder">
            <template #title>{{ item.name }}</template>
            <a-menu-item :key="folder.id" v-for="folder in item.folders">
              <span>
                {{ folder.name }}
              </span>
              <span class="folder-in-total">{{ getFileByFolderId(folder.id).length }}</span>
            </a-menu-item>
          </a-menu-item-group>
        </a-sub-menu>
        <a-divider />
        <a-menu-item key="transfers">
          <template #icon>
            <DownloadOutlined />
          </template>
          <span>Transfers</span>
          <span class="folder-in-total">{{ queueFiles.length }}</span>
        </a-menu-item>
      </a-menu>
    </div>
    <div class="setting" :class="{ selected: selectedSetting }" @click="!selectedSetting && setSetting(true)">
      <span v-if="sessionState.users">{{ sessionState.users[0].name }}</span>
    </div>

  </div>
</template>
<script >
import { FileOutlined, ClockCircleOutlined, HeartOutlined, DownloadOutlined, TeamOutlined, ContainerOutlined } from '@ant-design/icons-vue';
import { mapState, mapGetters } from 'vuex'

import { SELECTED_ALL, SELECTED_DRAFT, SELECTED_FAVORITE, SELECTED_FOLDER, SELECTED_RECENT } from '../../store'
export default {
  components: {
    TeamOutlined,
    DownloadOutlined,
    HeartOutlined,
    FileOutlined,
    ClockCircleOutlined,
    ContainerOutlined
  },
  data() {
    return {
      mode: 'inline',
      theme: 'light',
      selectedKeys: [SELECTED_ALL],
      SELECTED_ALL,
      SELECTED_DRAFT,
      SELECTED_FAVORITE,
      SELECTED_FOLDER,
      SELECTED_RECENT
    }
  },
  watch: {
    sessionState() {
      if (this.sessionState.users) {
        this.$store.dispatch('getAccountInfo')
      }
    },
    selectedSetting(v) {
      if (v) {
        this.selectedKeys = []
      }
    },
    selectedKeys(ks) {
      if (ks && ks.length) {
        const k = ks[0]
        this.$store.dispatch('selectedTransfer', false)
        if (k == 'transfers') {
          this.$store.dispatch('selectedTransfer', true)
        } else if (k == SELECTED_ALL || k == SELECTED_FAVORITE || k == SELECTED_RECENT || k == SELECTED_DRAFT) {
          this.$store.dispatch('selectedFolder', { selected: k })
        } else {
          this.$store.dispatch('selectedFolder', { selected: SELECTED_FOLDER, value: k })
        }
        this.setSetting(false)
      }
    }
  },
  computed: {
    ...mapState(['folderList', "teams", "selectedSetting", "sessionState"]),
    ...mapGetters(["recentFiles", "favorites", "drafts", "fileTotal", "getFileByFolderId", "queueFiles"]),
    teamsAndFolder() {
      const teams = this.teams
      const folderList = this.folderList
      const ret = []
      teams.forEach(t => {
        if (t.id) {
          const team = {
            id: t.id,
            name: t.name,
          }
          const folders = folderList.filter(folder => folder.team_id == t.id)
          team.folders = folders
          ret.push(team)
        }
      })
      return ret
    }
  },
  methods: {
    setSetting(is) {
      this.$store.dispatch('selectedSetting', is)
    }
  }
}
</script>
<style lang="less">
.side-menu-ct {
  padding-top: 50px;
  padding-bottom: 40px;
  height: 100%;
  background-color: #f5f5f6;
  overflow: hidden;
  position: relative;

  .side-menu-inner {
    overflow-x: hidden;
    overflow-y: scroll;
    height: 100%;

    .side-menu {
      width: 100%;
      height: 100%;
      background-color: transparent;

      .folder-in-total {
        float: right;
        color: #80808094;
        font-size: 12px;
      }
    }
  }

  .setting {
    // background-color: red;
    cursor: pointer;
    height: 39px;
    width: 100%;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    line-height: 39px;
    border-top: 1px solid rgba(0, 0, 0, 0.06);

    &:hover {
      background-color: #e3e3e585;
    }

    &.selected {
      background-color: #e3e3e5;
    }
  }
}
</style>
