<template>
  <div v-loading='loading' class="animated">
    <div class="text-center mb-5">
      <el-carousel height="500px" :interval='5000' :style="{'border-radius':'10px'}">
        <el-carousel-item v-for="(item, index) in carouselData" :key="index">
          <div class="h-100 w-100 bgi-no-repeat bgi-size-cover bgi-position-x-center"
            :style="{ 'background-image': 'url(' + item.file_banner.url + ')','object-fit': 'cover' ,'background-size': 'cover', 'background-repeat': 'no-repeat','border-radius':'10px' }">
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>

    <DiscoverPaketReklame />
    <PaketBidding @lihat-semua="goToReklameList"  @data-length="getDatalength"/>
    <PaketSedangTayang @lihat-semua="goToReklameList"  @data-length="getDatalength"/>
    <PaketPeninjauan @lihat-semua="goToReklameList"  @data-length="getDatalength"/>
    <PaketAnwijzing @lihat-semua="goToReklameList" @data-length="getDatalength"/>
    <PaketSegeraTayang @lihat-semua="goToReklameList"  @data-length="getDatalength"/>

    <div v-if="lengthdata === 0">
      <div
        v-if="themeMode === 'light'"
        class="no-data-container bg-white"
      >
        <div class="no-data-icon">
          <img :src="getAssetPath('media/illustrations/sigma-1/18.png')" class="w-25" />
        </div>
        <div class="no-data-message">“Oops, paket belum tersedia!”</div>
        <div class="no-data-description">
          “Mungkin belum ada paket baru atau paket saat ini masih berlangsung.”
        </div>
        <div class="no-data-description">
          “Coba cek lagi nanti atau hubungi kami untuk informasi lebih lanjut.”
        </div>
      </div>

      <div v-else class="no-data-container">
        <div class="no-data-icon">
          <img :src="getAssetPath('media/illustrations/sigma-1/18-dark.png')" class="w-25" />
        </div>
        <div class="no-data-message text-white">“Oops, paket belum tersedia!”</div>
        <div class="no-data-description text-white">
          “Mungkin belum ada paket baru atau paket saat ini masih berlangsung.”
        </div>
        <div class="no-data-description text-white">
          “Coba cek lagi nanti atau hubungi kami untuk informasi lebih lanjut.”
        </div>
      </div>
    </div>
    <div class="mt-10 text-center">
      <el-button tabindex="3" color="#e9f3ff" :loading="false" size="large" @click="goToReklameList('penyampaian_dok_persyaratan')" id="kt_sign_in_submit_1">
        Tampilkan lebih banyak
      </el-button>
    </div>
  </div>
</template>
      
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref,onMounted,computed } from "vue";

import DiscoverPaketReklame from "./contents/DiscoverPaketReklame.vue";
import ApiService from "@/core/services/ApiService";
import PaketSegeraTayang from "./contents/PaketSegeraTayang.vue";
import PaketAnwijzing from "./contents/PaketAnwijzing.vue";
import PaketPeninjauan from "./contents/PaketPeninjauan.vue";
import PaketSedangTayang from "./contents/PaketSedangTayang.vue";

import { useRouter } from "vue-router";
import PaketBidding from "./contents/PaketBidding.vue";
import { themeMode } from '@/core/helpers/config'

export default defineComponent({
  name: "mitra-homepage",
  components: {
    DiscoverPaketReklame,
    PaketSegeraTayang,
    PaketAnwijzing,
    PaketPeninjauan,
    PaketSedangTayang,
    PaketBidding
},
  setup() {
    const rndNumber = () => {
      let number = Math.floor(Math.random() * 85) + 1;
      return number
    };

    const route = useRouter();
    const loading = ref(false)
    const carouselDatas = ref([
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
    const lengthdata = ref(0)
    const totalBidder = computed(() => Number(lengthdata.value)  ?? 0) 
    const carouselData = ref<any>([])

    onMounted(async() => {
      let itemdata 
      loading.value = true
      itemdata = await loadDataObject()
      carouselData.value = itemdata?.data
      loading.value = false
    })


    const loadDataObject = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post('landing-config/banner/dataset', {}  ).then((resp) => {
            // console.log('res',resp.data)
            let resApi = {};
              if (resp.status === 200) {
                if(resp.data.success === false){
                  resApi = {
                    data: {},
                    message: 'Data Tidak Ditemukan',
                    status : resp.status
                  }
                }
                else{
                  resApi = {
                    data: resp.data.data,
                    message: 'Data Ditemukan',
                    status : resp.status
                  };
                }
              } else {
                resApi = {
                  data: {},
                  message: 'Data Tidak Ditemukan',
                  status : 404
                }
              }
            resolve(resApi); 
          }).catch((err) => {
          })
        }, 500);
      });
      
    }

    const getDatalength = (payload) => {
      lengthdata.value = payload
    };
    const goToReklameList = (payload) => {
      // console.log(payload)
      route.push(`reklame-list/${payload}`);
    };
    return {
      getAssetPath,
      carouselData,
      getDatalength,
      loading,
      totalBidder,
      themeMode,
      lengthdata,
      goToReklameList
    };
  },
});
</script>