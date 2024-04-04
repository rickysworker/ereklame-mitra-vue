<template>
  <div class="app-header-menu d-lg-block" id="kt_header_nav_wrapper">
    <div class="d-lg-block p-5 p-lg-5" data-kt-drawer="true" data-kt-drawer-name="landing-menu"
      data-kt-drawer-activate="{default: true, lg: false}" data-kt-drawer-overlay="true" data-kt-drawer-width="200px"
      data-kt-drawer-direction="start" data-kt-drawer-toggle="#kt_landing_menu_toggle" data-kt-swapper="true"
      data-kt-swapper-mode="prepend" data-kt-swapper-parent="{default: '#kt_body', lg: '#kt_header_nav_wrapper'}">
      <div
        class="menu menu-column flex-nowrap menu-rounded menu-lg-row fs-5 fw-semibold"
        id="kt_landing_menu">
        <!--begin::Menu item-->
        <div class="menu-item">
          <router-link class="menu-link" :to="'/public/landing'" active-class="active">
            <span class="menu-title">Beranda</span>
          </router-link>
        </div>
        <div class="menu-item">
          <router-link class="menu-link" :to="'/public/paket-lelang'" active-class="active">
            <span class="menu-title">Paket Lelang</span>
          </router-link>
        </div>
        <!--end::Menu item-->
        <!--begin::Menu item-->
        <div class="menu-item">
          <router-link class="menu-link" :to="'/public/syarat-ketentuan'" active-class="active">
            <span class="menu-title">Syarat & Ketentuan</span>
          </router-link>
        </div>
        <!--end::Menu item-->
        <!--begin::Menu item-->
        <div class="menu-item me-lg-1">
          <router-link class="menu-link" :to="'/public/kontak-kami'" active-class="active">
            <span class="menu-title">Kontak Kami</span>
          </router-link>
        </div>
        <!--end::Menu item-->
      </div>
    </div>
  </div>
</template>
  
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { computed, defineComponent } from "vue";
import { ThemeModeComponent } from "@/assets/ts/layout";
import { useThemeStore } from "@/stores/theme";



export default defineComponent({
  name: "header-navbar",
  setup() {
    const store = useThemeStore();

    const themeMode = computed(() => {
      if (store.mode === "system") {
        return ThemeModeComponent.getSystemMode();
      }
      return store.mode;
    });

    return {
      themeMode,
      getAssetPath,
    };
  },
});
</script>
  