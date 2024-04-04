<template>
    <div class="d-flex flex-column flex-root app-root" id="kt_app_root">
        <div class="app-page flex-column flex-column-fluid" id="kt_app_page">
            <!-- <LandingHeader /> -->
            <!--begin::Main-->
            <KTContent></KTContent>

            <!--end:::Main-->
            <KTFooter />
        </div>
    </div>
</template>
  
<script lang="ts">
import {
    defineComponent,
    nextTick,
    onBeforeMount,
    onMounted,
    watch,
} from "vue";
import LandingHeader from "@/layouts/public-layout/components/header/LandingHeader.vue";
import KTContent from "@/layouts/public-layout/components/content/Content.vue";
import KTFooter from "@/layouts/public-layout/components/footer/Footer.vue";
import { useRoute } from "vue-router";
import { reinitializeComponents } from "@/core/plugins/keenthemes";
import LayoutService from "@/core/services/LayoutService";

export default defineComponent({
    name: "default-layout",
    components: {
        LandingHeader,
        KTContent,
        KTFooter,
    },
    setup() {
        const route = useRoute();

        onBeforeMount(() => {
            LayoutService.init();
        });

        onMounted(() => {
            nextTick(() => {
                reinitializeComponents();
            });
        });

        watch(
            () => route.path,
            () => {
                nextTick(() => {
                    reinitializeComponents();
                });
            }
        );
        return {
            route
        }
    },
});
</script>
  