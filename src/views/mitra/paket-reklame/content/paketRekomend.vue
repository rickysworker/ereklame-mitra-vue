<template>
  <!--begin::List Widget 1-->
  <div class="card" >

    <!--begin::Body-->
    <div class="card-body pt-5">
      <div class="d-flex flex-row flex-xl-row justify-content-between gap-2 ">
        <div class="fs-1 fw-bolder animated">
          Paket Rekomendasi Lainya
        </div>
        <div>
          <router-link :to="`/reklame-list`">
            <a class="badge badge-light-info fw-bolder fs-6" >Lihat Semua</a>
          </router-link>
        </div>
      </div>
      <!-- <div class="separator mt-2"></div> -->
      <div class="mx-2 mb-4 pt-2 position-relative z-index-1">
        <div class="pt-5 row g-5 mt-2 animated ">
          <template  v-for="(item, index) in items" :key="index">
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
    onMounted(async() => {
      let dataLoad 
      dataLoad = await loadDataReklame()
      if(dataLoad?.data){
        items.value = dataLoad.data
        
        // console.log(items.value)
      }

    })


    const loadDataReklame = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post('/paket/list', sendData.value   ).then((resp) => {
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
      refreshRoute
    };
  },
});
</script>
