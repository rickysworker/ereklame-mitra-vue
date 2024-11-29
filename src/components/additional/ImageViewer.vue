<template>
    <div class="h-100 w-100">
        <img :src="imageSrc" class="cursor-pointer rounded border border-gray-300"
            :style="{ 'height': h, 'width': w }" style="object-fit: cover; object-position: center;border-radius: 10px; position: relative;" @click="toggleZoom" />
        <teleport to="body">
            <div v-if="isZoomed" class="backdrop" @click="toggleZoom">
                <img :src="imageSrc" class="zoomed-image" />
            </div>
        </teleport>
    </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, watch } from "vue";
import { getAssetPath } from "@/core/helpers/assets";

export default defineComponent({
    name: "base-image-viewer",
    components: {},
    props: {
        imageSrc: { type: String, required: true },
        h: { type: String, default: '150px' },
        w: { type: String, default: '250px' },
    },
    emits: ["dlgClose", "dlgReset", "dlgConfirm"],
    setup(props, { emit }) {
        const isZoomed = ref<any>(false);
        const toggleZoom = () => {
            isZoomed.value = !isZoomed.value;
        }
        return {
            getAssetPath,
            isZoomed,
            toggleZoom

        };
    },
});
</script>
<style scoped>
.zoomed-image {
    max-width: 90%;
    max-height: 90%;
    transition: transform 0.3s ease;
}

.backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: zoom-out;
    z-index: 9999;
    /* Ensure it's on top of everything */
    overflow: hidden;
    /* Prevents scrollbars */
}
</style>
