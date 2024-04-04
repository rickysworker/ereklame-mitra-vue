<template>
    <div class="app-navbar flex-shrink-0">
        <div class="app-navbar-item gap-2">
            <a href="#"
                class="btn btn-icon btn-custom btn-active-light btn-active-color-primary w-30px h-30px w-md-40px h-md-40px"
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
            <router-link :to="'/sign-in'">
                <span class="btn btn-custom btn-light-primary fs-6">Get Started</span>
            </router-link>
        </div>
    </div>
</template>
  
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { computed, defineComponent } from "vue";
import KTThemeModeSwitcher from "@/layouts/main-layout/theme-mode/ThemeModeSwitcher.vue";
import { ThemeModeComponent } from "@/assets/ts/layout";
import { useThemeStore } from "@/stores/theme";

export default defineComponent({
    name: "header-navbar",
    components: {
        KTThemeModeSwitcher,
    },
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
  