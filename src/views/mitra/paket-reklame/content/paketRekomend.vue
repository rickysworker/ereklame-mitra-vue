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
      <div class="mx-2 mb-4 pt-2 position-relative z-index-1 ">
        <div  v-loading="loadRecomend" class="p-2 row g-5 animated box-paket">
          <template v-if='statusexistrec'  v-for="(item, index) in items" :key="index">
              <div class="col-12 col-md-3">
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
                  <div class="card-body p-5 d-flex flex-column">
                    <div clas s="text-truncate mb-5">
                      <span class="fs-4 fs-lg-2 fw-bolder">{{ item.nama_paket }}</span>
                    </div>
                    <div class="fs-5">
                        {{ truncatedWords(item.deskripsi_paket)}}
                    </div>
                  </div>
                </div>
              </div>
          </template>
          <div v-else>
            <div class="no-data-container">
              <div class="no-data-icon">
                  <img v-if="themeMode == 'light'" :src="getAssetPath('media/illustrations/sigma-1/18.png')" class="w-25"
                  >
                  <img v-else :src="getAssetPath('media/illustrations/sigma-1/18-dark.png')" class="w-25"
                  >
                  <!-- &#128577; -->
              </div>
              <div class="no-data-message">Paket tidak tersedia</div>
              <div class="no-data-description">Silahkan kembali lagi nanti atau lakukan refresh pada halaman ini.</div>
            </div>
          </div>
          <!-- <span v-else >test</span> -->
        </div>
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
        console.log(dataLoad?.data)
        // console.log(items.value)
      }
      else{
        loadRecomend.value = false
        statusexistrec.value = false
      }
      // console.log(loadRecomend.value)

    })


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
       if (words.length > 50) {
         return words.substring(0, 50) + (words.length > 50 ? '...' : '');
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