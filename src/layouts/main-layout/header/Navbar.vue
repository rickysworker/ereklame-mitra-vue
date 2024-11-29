<template>
  <div class="app-navbar flex-shrink-0">
    <div class="app-navbar-item align-items-stretch ms-1 ms-lg-3">
      <!-- <KTSearch /> -->
    </div>
    <!-- <div class="app-navbar-item ms-1 ms-lg-3">
      <div
        class="btn btn-icon btn-custom btn-icon-muted btn-active-light btn-active-color-primary w-30px h-30px w-md-40px h-md-40px"
        data-kt-menu-trigger="click" data-kt-menu-attach="parent" data-kt-menu-placement="bottom-end">
        <span class="svg-icon svg-icon-1">
          <inline-svg :src="getAssetPath('media/icons/duotune/general/gen025.svg')" />
        </span>
      </div>
      <KTQuickLinksMenu />
    </div> -->
    
    <div class="app-navbar-item ms-1 ms-lg-3">
      
      <a class="fw-semobold text-muted text-hover-primary fs-7"
            >{{userdata.nama_perusahaan ? userdata.nama_perusahaan : ''}}</a
          >
    </div>
    
    <!--begin::Notifications-->
    <div class="app-navbar-item ms-1 ms-lg-3">
      <!--begin::Menu- wrapper-->
      <div
        class="btn btn-icon btn-custom btn-icon-muted btn-active-light btn-active-color-primary w-30px h-30px w-md-40px h-md-40px"
        data-kt-menu-trigger="click"
        data-kt-menu-attach="parent"
        data-kt-menu-placement="bottom-end"
      >
        <el-badge is-dot type="danger" >
          <span class="svg-icon svg-icon-1">
            <inline-svg
              :src="getAssetPath('media/icons/duotune/general/gen007.svg')"
            />
          </span>
        </el-badge>
        
      </div>
      <KTNotificationMenu/>
      <!--end::Menu wrapper-->
    </div>
    <!--end::Notifications-->
    <div class="app-navbar-item ms-1 ms-lg-3">
      <a href="#" class="btn btn-icon btn-active-light-primary btn-custom w-30px h-30px w-md-40px h-md-40px"
        data-kt-menu-trigger="{default:'click', lg: 'hover'}" data-kt-menu-attach="parent"
        data-kt-menu-placement="bottom-end">
        <span v-if="themeMode === 'light'" class="svg-icon theme-dark-hide svg-icon-2">
          <inline-svg :src="getAssetPath('media/icons/duotune/general/gen060.svg')" />
        </span>
        <span v-else class="svg-icon theme-light-hide svg-icon-2">
          <inline-svg :src="getAssetPath('media/icons/duotune/general/gen061.svg')" />
        </span>
      </a>
      <KTThemeModeSwitcher />
    </div>
    <div v-if="displayGetStarted === false"  class="app-navbar-item ms-1 ms-lg-3">
      <router-link :to="'/sign-in'">
                <span class="btn btn-custom btn-light-primary fs-6">Get Started</span>
      </router-link>
    </div>
    <div v-else class="app-navbar-item ms-1 ms-lg-3" id="kt_header_user_menu_toggle">
      <div class="cursor-pointer symbol symbol-30px symbol-md-40px" data-kt-menu-trigger="click"
        data-kt-menu-attach="parent" data-kt-menu-placement="bottom-end">
        <img :src="getAssetPath('media/avatars/blank.png')" alt="user" />
      </div>
      <KTUserMenu />
    </div>
    <div class="app-navbar-item d-lg-none ms-2 me-n3" title="Show header menu">
      <div class="btn btn-icon btn-active-color-primary w-30px h-30px" id="kt_app_header_menu_toggle">
        <span class="svg-icon svg-icon-1">
          <inline-svg :src="getAssetPath('media/icons/duotune/text/txt001.svg')" />
        </span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, computed ,ref, onMounted, watch} from "vue";
import KTSearch from "@/layouts/main-layout/search/Search.vue";
import KTQuickLinksMenu from "@/layouts/main-layout/menus/QuickLinksMenu.vue";
import KTUserMenu from "@/layouts/main-layout/menus/UserAccountMenu.vue";
import KTThemeModeSwitcher from "@/layouts/main-layout/theme-mode/ThemeModeSwitcher.vue";
import KTNotificationMenu from "@/layouts/main-layout/menus/NotificationsMenu.vue";
import { useThemeStore } from "@/stores/theme";
import JwtService from "@/core/services/JwtService";
import { useAuthStore } from "@/stores/auth";

export default defineComponent({
  name: "header-navbar",
  components: {
    KTSearch,
    KTQuickLinksMenu,
    KTUserMenu,
    KTThemeModeSwitcher,
    KTNotificationMenu,
  },
  setup() {
    const store = useThemeStore();
    const displayGetStarted = ref<Boolean>(false);
    // const userdata = ref<any>(JSON.parse(window.localStorage.getItem('data_user') as string || '' as string) || {});

    const userdata =  ref<any>(window.localStorage.getItem("data_user") !== 'undefined'
      ? JSON.parse((window.localStorage.getItem("data_user") as string))
      : {})


    onMounted(() => {
      displayGetStarted.value = true
      // if(JwtService.getToken()){
      //   displayGetStarted.value = true
      // }
      // console.log(JwtService.getToken())
    });



    const themeMode = computed(() => {
      // showButtonGetStarted
      return store.mode;
    });


    return {
      themeMode,
      getAssetPath,
      displayGetStarted,
      userdata
    };
  },
});
</script>
