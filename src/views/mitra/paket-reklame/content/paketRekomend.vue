<template>
  <!--begin::List Widget 1-->
  <div class="card" >

    <!--begin::Body-->
    <div class="card-body pt-5">
      <div class="d-flex flex-row flex-xl-row justify-content-between gap-2 mb-5" style="border-bottom: 1px;">
        <div class="fs-1 fw-bolder animated text-success ">
          Paket Rekomendasi Lainya
        </div>
        <div>
          <router-link :to="`/reklame-list`">
            <a class="badge badge-light-info fw-bolder fs-6" >Lihat Semua</a>
          </router-link>
        </div>
      </div>
      <!-- <div class="separator mt-2"></div> -->
      <div v-loading="loadRecomend" class="mx-2 mb-4 pt-2 position-relative z-index-1 row g-5 animated 
      ">
        
          <template v-if='statusexistrec'  v-for="(item, index) in items" :key="index">
              <div class="col-12 col-md-3">
                <div class="ribbon ribbon-end ribbon-clip " >
                  <div class="ribbon-label fs-7 text-dark" style="margin-top: 15px;" >
                    <i class="bi bi-stopwatch-fill fs-3 me-2 text-danger"></i>
                    {{ convertTime(item.all_timeline[0].start_date) }} - {{ convertTime(item.all_timeline[0].end_date) }}
                    <span class="ribbon-inner bg-light-warning"></span>
                  </div>
                </div>
                <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up">
                  <div class="p-0 overlay overflow-hidden">
                    <div class="overlay-wrapper">
                      <img :src="item.cover.url" alt="" class="w-100 rounded h-200px" style="object-fit: cover;" />
                    </div>
                    <div class="overlay-layer bg-dark bg-opacity-25 align-items-center justify-content-center">
                      <div class="d-flex flex-grow-1 flex-center py-5">
                        <router-link :to="`/paket-reklame/show/${item.id}`" @click.native="refreshRoute(item.id)" >
                          <span class="btn btn-light-primary btn-shadow ms-2" >Detail Paket</span>
                        </router-link>
                      </div>
                    </div>
                  </div>
                  <div class="card-body p-5 d-flex flex-column" >
                    <div class="text-truncate mb-5">
                      <label class="fs-7 fs-lg-2 fw-bolder text-dark">{{ truncatedWords(item.nama_paket) }}</label>
                    </div>
                    <!-- <div class="fs-6">
                        {{ truncatedWords(item.deskripsi_paket)}}
                    </div> -->
                  </div>
                </div>
              </div>
          </template>
          <div v-else>
            <div v-if="themeMode == 'light'" style="background-color: white;" class="no-data-container">
              <div >
                <div class="no-data-icon">
                    <img :src="getAssetPath('media/illustrations/sigma-1/18.png')" class="w-25"
                    >
                </div>
                <div class="no-data-message">"Oops, paket belum tersedia!" </div>
                

                <div class="no-data-description">"Mungkin karena belum ada paket baru atau paket saat ini masih berlangsung."</div>
                <div class="no-data-description">"Jangan khawatir, coba cek kembali nanti atau hubungi kami untuk informasi lebih lanjut."</div>
              </div>
            </div>
            <div v-else class="no-data-container">
              <div class="no-data-icon" >
                  <img :src="getAssetPath('media/illustrations/sigma-1/18-dark.png')" class="w-25"
                  >
              </div>
                <div class="no-data-message" style="color: black;">"Oops, paket belum tersedia!" </div>
                <div class="no-data-description"  style="color: black;">"Mungkin karena belum ada paket baru atau paket saat ini masih berlangsung."</div>
                <div class="no-data-description"  style="color: black;">"Jangan khawatir, coba cek kembali nanti atau hubungi kami untuk informasi lebih lanjut."</div>
          </div>
          </div>
          <!-- <span v-else >test</span> -->
        
      </div>
    </div>
    <!--end::Body-->
  </div>
  <!--end::List Widget 1-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, computed, onMounted,watch } from 'vue';
import Dropdown1 from "@/components/dropdown/Dropdown1.vue";
import dataTemplate from "@/core/data/paket";
import { useRouter } from 'vue-router';
import ApiService from "@/core/services/ApiService";
import { themeMode } from "@/core/helpers/config";
import moment from "moment";

export default defineComponent({
  name: "paketRekomendReklame",
  components: {
    Dropdown1,
  },
  props: {
    widgetClasses: String,
    id:{type:String, required : false},
  },
  emits: ['recomendPaket'],
  setup(props, { emit }) {
    const items = ref<any>()
    const idpaket = props?.id
    const router = useRouter();
    const sendData = ref<any>(
       {
           "search": null,
           "search_by" : "",
           "item_per_page": 4,
           "page" : 1,
           "filter_fields" : [
             {
               "field_name" : "ref_status",
               "operator":"=",
               "value" : 2 // 1,2,3,4
             },
             {
               "field_name" : "id",
               "operator":"<>",
               "value" : props?.id // 1,2,3,4
             },
           ],
           "sort_by" : "created_at",
           "sort" : 'DESC'
         }
     );
    const loadRecomend = ref<boolean>(true)
    const statusexistrec = ref<boolean>(true)

    onMounted(async() => {
      let dataLoad 
      // loadRecomend.value = true
      dataLoad = await loadDataReklame()
      if(dataLoad?.data.length > 0){
        items.value = dataLoad.data
        loadRecomend.value = false
        statusexistrec.value = true
        // console.log(dataLoad?.data)
        // console.log(items.value)
      }
      else{
        loadRecomend.value = false
        statusexistrec.value = false
      }
      // console.log(loadRecomend.value)

    })

    const convertTime = (date) => {
       const formattedDate = moment(date).format('DD MMM YYYY');
       return formattedDate
     }

    const loadDataReklame = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post('/paket-reklame/list', sendData.value   ).then((resp) => {
            // console.log('bmd',resp.data)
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

    const loadData = async (item) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post('/paket/show',  {id:item} ).then((resp) => {
            // console.log(resp.data)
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
            resolve(resp.data.data); 
          }).catch((err) => {
            
          })
        }, 500);
      });
    }
    const truncatedWords = (val) => {
       const words = val
       if (words.length > 15) {
         return words.substring(0, 15) + (words.length > 15 ? '...' : '');
       }
       return val;
     }

    const refreshRoute = async(item) => {
      
        // emit("recomendPaket", item);
      await router.push({ name: 'paket-reklame-show', params: { id: item } });
      window.location.reload(); // Reload the current route
    };
    return {
      items,
      getAssetPath,
      truncatedWords,
      refreshRoute,
      convertTime,
      themeMode,
      loadRecomend,
      statusexistrec
    };
  },
});
</script>
<style>
.no-data-container {
    text-align: center;
    background-color: #fff;
    padding: 40px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.box-paket{
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.no-data-icon {
    font-size: 50px;
    color: #ff6347;
    margin-bottom: 20px;
}
.no-data-message {
    font-size: 24px;
    /* color: #333; */
}
.no-data-description {
    font-size: 16px;
    /* color: #666; */
    margin-top: 10px;
}
</style>