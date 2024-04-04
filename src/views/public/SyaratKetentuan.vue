<template>
    <DefaultHeader />
    <section class="d-flex justify-content-center align-items-center" style="height: 75vh;">
    <div>
      :: Syarat & Ketentuan on developement ::
    </div>
  </section>
  </template>
    
  <script lang="ts">
  import { getAssetPath } from "@/core/helpers/assets";
  import { defineComponent } from "vue";
  import DefaultHeader from "@/layouts/public-layout/components/header/DefaultHeader.vue";
  
  export default defineComponent({
    name: "public-syarat-ketentuan",
    components: {
      DefaultHeader
    },
    setup() {
      return {
        getAssetPath,
      };
    },
  });
  </script>
    