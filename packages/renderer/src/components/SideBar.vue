<template>
  <a-menu v-model:openKeys="openKeys" v-model:selectedKeys="selectedKeys"
    style="height:100%;width: 100%;padding-top: 50px;overflow-x: hidden;" :mode="mode">
    <a-menu-item :key="SELECTED_ALL">
      <template #icon>
        <ContainerOutlined />
      </template>
      All
    </a-menu-item>
    <a-menu-item :key="SELECTED_RECENT">
      <template #icon>
        <ClockCircleOutlined />
      </template>
      Recents
    </a-menu-item>
    <a-menu-item :key="SELECTED_DRAFT">
      <template #icon>
        <FileOutlined />
      </template>
      Drafts
    </a-menu-item>
    <a-menu-item :key="SELECTED_FAVORITE">
      <template #icon>
        <HeartOutlined />
      </template>
      Favorites
    </a-menu-item>
    <a-sub-menu key="team">
      <template #icon>
        <TeamOutlined />
      </template>
      <template #title>Teams</template>
      <a-menu-item-group :key="item.id" v-for="item in teamsAndFolder">
        <template #title>{{ item.name }}</template>
        <a-menu-item :key="folder.id" v-for="folder in item.folders">{{ folder.name }}</a-menu-item>
      </a-menu-item-group>
    </a-sub-menu>
    <a-divider />
    <a-menu-item key="transfers">
      <template #icon>
        <DownloadOutlined />
      </template>
      Transfers
    </a-menu-item>
  </a-menu>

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
      openKeys: [],
      SELECTED_ALL,
      SELECTED_DRAFT,
      SELECTED_FAVORITE,
      SELECTED_FOLDER,
      SELECTED_RECENT
    }
  },
  watch: {
    selectedKeys(ks) {
      if (ks && ks.length) {
        const k = ks[0]
        if (k == 'transfers') {
        }
        else if (k == SELECTED_ALL || k == SELECTED_FAVORITE || k == SELECTED_RECENT || k == SELECTED_DRAFT) {
          this.$store.dispatch('selectedFolder', { selected: k })
        } else {
          this.$store.dispatch('selectedFolder', { selected: SELECTED_FOLDER, value: k })
        }
      }
    }
  },
  computed: {
    ...mapState(['folderList', "teams"]),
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
}
</script>