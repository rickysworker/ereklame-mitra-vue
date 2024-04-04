<template>
  <div class="mb-0" id="home">
    <div class="bgi-no-repeat bgi-size-contain bgi-position-x-center bgi-position-y-bottom"
      :style="{ 'background-image': 'linear-gradient(to bottom,rgb(10 11 21 / 50%),rgb(0 0 0 / 10%)),url(' + getAssetPath('media/landing/billboard-bg.jpeg') + ')', 'background-size': 'cover', 'background-repeat': 'no-repeat' }">
      <div class="landing-header" data-kt-sticky="true" data-kt-sticky-name="landing-header"
        data-kt-sticky-offset="{default: '200px', lg: '300px'}">
        <div class="container">
          <!--begin::Wrapper-->
          <div class="d-flex justify-content-start">
            <!--begin::Logo-->
            <div class="d-flex align-items-center flex-equal">
              <!--begin::Mobile menu toggle-->
              <button class="btn btn-icon btn-active-color-primary me-3 d-flex d-lg-none text-gray-500" id="kt_landing_menu_toggle">
                <i class="ki-duotone ki-abstract-14 fs-2hx">
                  <span class="path1"></span>
                  <span class="path2"></span>
                </i>
              </button>
              <!--end::Mobile menu toggle-->
              <!--begin::Logo image-->
              <router-link to="/">
                <img alt="Logo" :src="getAssetPath('media/landing/jakarta-kolaborasi.png')"
                  class="logo-default h-25px h-lg-50px" />
                <img alt="Logo" :src="getAssetPath('media/landing/jakarta-kolaborasi-dark.png')"
                  class="logo-sticky h-25px h-lg-50px" />
              </router-link>
              <!--end::Logo image-->
            </div>
            <!--end::Logo-->
            <NavbarMenu />
            <UserMenu />
          </div>
        </div>
      </div>
      <div class="text-white min-h-350px min-h-lg-500px ps-9 mt-20">
        <div class="text-right mb-5 mb-lg-10 px-lg-20 py-lg-20">
          <!--begin::Title-->
          <h1 class="text-white lh-base fw-bold fs-2x fs-lg-3x mb-15">Eros ante duis nisi volutpat fermentum montes
            viverra dignissim, natoque fringilla hac
          </h1>
          <!--end::Title-->
          <div>
            <span class="btn btn-lg btn-primary fw-bolder fs-2x">Try It</span>
          </div>
        </div>
      </div>
      <div class="mt-n1 landing-curve">
        <svg viewBox="15 -1 1470 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1 48C4.93573 47.6644 8.85984 47.3311 12.7725 47H1489.16C1493.1 47.3311 1497.04 47.6644 1501 48V47H1489.16C914.668 -1.34764 587.282 -1.61174 12.7725 47H1V48Z"
            fill="var(--kt-app-bg-color)"></path>
        </svg>
      </div>
    </div>

  </div>
</template>
  
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent } from "vue";
import NavbarMenu from "@/layouts/public-layout/components/header/navbar/NavbarMenu.vue";
import UserMenu from "@/layouts/public-layout/components/header/navbar/UserMenu.vue";

export default defineComponent({
  name: "layout-header",
  components: {
    NavbarMenu,
    UserMenu,
  },
  setup() {
    return {
      getAssetPath,
    };
  },
});
</script>