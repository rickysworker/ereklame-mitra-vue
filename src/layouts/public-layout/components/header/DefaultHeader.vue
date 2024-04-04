<template>
    <div class="mb-0" id="home">
        <div class="bgi-no-repeat bgi-size-contain bgi-position-x-center bgi-position-y-bottom landing-dark-bg">
            <div class="landing-header" data-kt-sticky="true" data-kt-sticky-name="landing-header"
                data-kt-sticky-offset="{default: '200px', lg: '300px'}">
                <div class="container">
                    <!--begin::Wrapper-->
                    <div class="d-flex justify-content-start">
                        <!--begin::Logo-->
                        <div class="d-flex align-items-center flex-equal">
                            <!--begin::Mobile menu toggle-->
                            <button class="btn btn-icon btn-active-color-primary me-3 d-flex d-lg-none text-gray-500"
                                id="kt_landing_menu_toggle">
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
                                <img alt="Logo" :src="getAssetPath('media/logos/landing-dark.svg')"
                                    class="logo-sticky h-20px h-lg-25px" />
                            </router-link>
                            <!--end::Logo image-->
                        </div>
                        <!--end::Logo-->
                        <NavbarMenu />
                        <UserMenu />
                    </div>
                </div>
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
    name: "layout-default-header",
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