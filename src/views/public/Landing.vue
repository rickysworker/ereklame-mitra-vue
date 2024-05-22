<template>
  <div class="animated">
    <div class="text-center">
      <el-carousel height="400px" :interval='5000'  :style="{'border-radius':'10px'}">
        <el-carousel-item v-for="(item, index) in carouselData" :key="index">
          <div class="h-100 w-100 bgi-no-repeat bgi-size-cover bgi-position-x-center bgi-position-y-bottom"
            :style="{ 'background-image': 'url(' + item.path + ')', 'background-size': 'cover', 'background-repeat': 'no-repeat','border-radius':'10px' }">
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
    <DiscoverPaketReklamePublic />
  </div>
</template>
  
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent,ref } from "vue";
import LandingHeader from "@/layouts/public-layout/components/header/LandingHeader.vue";
import DiscoverPaketReklamePublic from "../public/content/DiscoverPaketReklamePublic.vue";

export default defineComponent({
  name: "public-landing",
  components: {
    LandingHeader,
    DiscoverPaketReklamePublic
  },
  setup() {
    const rndNumber = () => {
      let number = Math.floor(Math.random() * 85) + 1;
      return number
    };
    const carouselData = ref([
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      
    ]);
    return {
      getAssetPath,
      carouselData
    };
  },
});
</script>
  