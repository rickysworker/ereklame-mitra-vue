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
              <div class="col-12 col-md-2">
                <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up">
                  <div class="p-0 overlay overflow-hidden">
                    <div class="overlay-wrapper">
                      <img :src="item.carousel_img[0].path" alt="" class="w-100 rounded" />
                    </div>
                    <div class="overlay-layer bg-dark bg-opacity-25 align-items-center justify-content-center">
                      <div class="d-flex flex-grow-1 flex-center py-5">
                        <router-link :to="`/paket-reklame/show/${item.uuid}`">
                          <span class="btn btn-light-primary btn-shadow ms-2">Detail Paket</span>
                        </router-link>
                      </div>
                    </div>
                  </div>
                  <div class="card-body p-5 d-flex flex-column">
                    <div clas s="text-truncate mb-5">
                      <span class="fs-4 fs-lg-2 fw-bolder">{{ item.nama_paket }}</span>
                    </div>
                    <div class="fs-5">
                      {{ item.paket_desc }}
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

export default defineComponent({
  name: "paketRekomendReklame",
  components: {
    Dropdown1,
  },
  props: {
    widgetClasses: String,
  },
  setup() {
    const currentPage4 = ref(1)
    const range = ref([0,0])
    const pageSize4 = ref(6)
    const background = ref(true)
    const items = ref<any>()

    const handleSizeChange = (val: number) => {
              console.log(`${val} items per page`)
          }
    const handleCurrentChange = (val: number) => {
        console.log(`current page: ${val}`)
    }
    onMounted(() => {
      let dataTem = dataTemplate
      let datapush = [{}]
      for(let temp of dataTem){
        if(temp.timeline_process === 'submit-dok-kualif'){
          for(let data of temp.timeline){
              if(data.code === 'submit-dok-kualif'  && data.status === 'Open'
              // && ( new Date() <= new Date(data.end_date) )
              ){
                  datapush.push(temp)
              }
          }
        }
      }
      datapush.splice(0,1)
      // console.log(datapush)
      items.value = datapush

    })
    return {
      items,
      getAssetPath,
      currentPage4,
      pageSize4,
      background,
      handleSizeChange,
      handleCurrentChange,
    };
  },
});
</script>
