<template>
  <template v-for="(item, i) in MainMenuConfig" :key="i">
    <template v-if="!item.heading">
      <template v-for="(menuItem, j) in item.pages" :key="j">
        <div v-if="menuItem.heading" class="menu-item me-lg-1">
          <router-link v-if="menuItem.route" class="menu-link" :to="menuItem.route" active-class="active">
            <img style="width: 20%;" :src="menuItem.svgIcon" alt="image" /> &nbsp;
            <span class="menu-title">{{ translate(menuItem.heading) }}</span>
          </router-link>
        </div>
        <div v-else class="menu-item me-lg-1">
          <div v-if="menuItem.sectionTitle" data-kt-menu-trigger="click" data-kt-menu-placement="bottom-start"
            class="menu-item menu-lg-down-accordion me-lg-1">
            <span v-if="menuItem.route" class="menu-link py-3" active-class="active">
              <el-badge is-dot type="danger" >
              </el-badge>
              <img style="width: 20%;" :src="menuItem.svgIcon" alt="image" /> &nbsp;
              <span class="menu-title">{{ translate(menuItem.sectionTitle) }}</span>
              <span class="menu-arrow "></span>
            </span>
            <div class="menu-sub menu-sub-lg-down-accordion menu-sub-lg-dropdown menu-rounded-0 py-lg-4 w-lg-225px">
              <template v-for="(menuItems, j) in menuItem.pages" :key="j">
                <div v-if="menuItems.heading" class="menu-item">
                  <router-link v-if="menuItems.route && menuItems.route" class="menu-link" active-class="active"
                    :to="menuItems.route">
                    <img style="width: 10%;" :src="menuItems.svgIcon" alt="image" /> &nbsp;
                    <span class="menu-title">{{ translate(menuItems.heading) }}</span>
                  </router-link>
                </div>
              </template>
            </div>
          </div>
        </div>
      </template>
    </template>
  </template>
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import MainMenuConfig from "@/core/config/MainMenuConfig";
import { headerMenuIcons } from "@/core/helpers/config";
import JwtService from "@/core/services/JwtService";

export default defineComponent({
  name: "KTMenu",
  components: {},
  setup() {
    const { t, te } = useI18n();
    const route = useRoute();

    const hasActiveChildren = (match: string) => {
      console.log(route.path.indexOf(match) )
        return route.path.indexOf(match) !== -1;
    };

    const translate = (text: string) => {
      if (te(text)) {
        return t(text);
      } else {
        return text;
      }
    };

    return {
      hasActiveChildren,
      headerMenuIcons,
      MainMenuConfig,
      translate,
      getAssetPath,
    };
  },
});
</script>
