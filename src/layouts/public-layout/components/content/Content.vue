<template>
  <div id="kt_app_content" class="app-content flex-column-fluid">
    <RouterView></RouterView>
  </div>
</template>
  
<script lang="ts">
import { defineComponent } from "vue";
import { RouterView } from "vue-router";

export default defineComponent({
  name: "default-layout-content",
  components: {
    RouterView,
  },
  setup() {
    return {
    };
  },
});
</script>