<template>
    <div class="text-center mt-10">
      <h2 class="fw-bolder text-primary"> Beriklan di Aset Pemprov DKI Jakarta </h2>
    </div>
    <div class="row mt-10 animated"><br>
        <div class="col-12 col-md-3 mb-5" style="height: 20vh">
          <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up"> 
            <div class="card-body p-5 d-flex flex-column mt-3">
              <div class="text-center">
                <i class="bi bi-hand-thumbs-up fs-5x text-primary mt-10"></i>
              </div>
              <div class="text-center mt-3">
                <span class="text-hover-primary">Berada di Lokasi Strategis</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-3 mb-5" style="height: 20vh">
          <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up"> 
            <div class="card-body p-5 d-flex flex-column mt-3">
              <div class="text-center">
                <i class="bi bi-info-circle fs-5x text-primary mt-10"></i>
              </div>
              <div class="text-center mt-3">
                <span class="text-hover-primary">Mendukung perbaikan layanan publik di Pemprov DKI Jakarta.</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-3 mb-5" style="height: 20vh">
          <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up"> 
            <div class="card-body p-5 d-flex flex-column mt-3">
              <div class="text-center">
                <i class="bi bi-star-half fs-5x text-primary mt-10"></i>
              </div>
              <div class="text-center mt-3">
                <span class="text-hover-primary">Memberikan kontribusi untuk pembangunan dan perbaikan infrastruktur di Pemprov DKI Jakarta.</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-3 mb-5" style="height: 20vh">
          <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up"> 
            <div class="card-body p-5 d-flex flex-column mt-3">
              <div class="text-center">
                <i class="bi bi-stack fs-5x text-primary mt-10"></i>
              </div>
              <div class="text-center mt-3">
                <span class="text-hover-primary">Informasi proses pemilihan mitra disajikan secara terbuka dan transparan.</span>
              </div>
            </div>
          </div>
        </div>
    </div>
    <div class="d-flex flex-column flex-md-row justify-content-between mt-10 gap-2">
      <div class="flex-column flex-lg-row-auto fs-3x fw-bold w-100 w-lg-500px" style="font-family:'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;">
        Pilihan Paket Reklame
      </div>
      <div class="flex-column flex-lg-row-auto w-100 w-lg-200px">
        <span class="text-gray-700 fs-5" style="float:right;margin-top: 20px;">{{ recordInfo?.record_total }} paket reklame tersedia</span>
      </div>
    </div>
    <div class="separator mb-2" style="border: groove;"></div>
    <div v-loading="loading" >
      <div v-if="dataList.data.length > 0" class="pt-5 row g-5 ">
        <template v-for="(item, index) in dataList.data" :key="item">
          <div class=" col-12 col-md-4">                
            <div class="ribbon ribbon-end ribbon-clip " >
              <div class="ribbon-label fs-7 text-dark" style="margin-top: 15px;" >
                <i class="bi bi-stopwatch-fill fs-3 me-2 text-danger"></i>
                {{ convertTime(item.all_timeline[0].start_date) }} - {{ convertTime(item.all_timeline[0].end_date) }}
                <span class="ribbon-inner bg-light-warning"></span>
              </div>
            </div>
            <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up ">
              <div class="p-0 overlay overflow-hidden " >
                <div class="overlay-wrapper">
                  <img :src="checkCover(item.cover)" alt="" class="w-100 rounded h-250px" style="object-fit: cover;"/>
                </div>
                <div class="overlay-layer bg-dark bg-opacity-25 align-items-center justify-content-center">
                  <div class="d-flex flex-grow-1 flex-center py-5">
                    <router-link :to="`/paket-reklame/show/${item.id}`">
                      <span class="btn btn-light-primary btn-shadow ms-2">Detail Paket</span>
                    </router-link>
                  </div>
                </div>
              </div>
              <div class="card-body p-5 d-flex flex-column">
                <div clas s="text-truncate mb-5">
                  <span class="fs-4 fs-lg-2 fw-bolder">{{ item.nama_paket }}</span>
                </div>
              </div>
              <div class="card-footer p-5 d-flex flex-column gap-2">
                <div class="fs-6 d-flex flex-column flex-md-row flex-wrap justify-content-between gap-4">
                  <dd class="row col-12 col-lg-12">
                    <label class="col-7 col-md-7 fs-7 w-lg-200px"><i class='bi bi-cash text-primary'></i>&nbsp; Nilai Batas Bawah</label>
                    <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                    <span class="col-4 col-md-4 fs-7 badge badge-light-primary fw-bold">{{
                        parserColumnValue('numberNoFractionCurrency', item.nilai_batas_bawah) }}
                    </span>
                  </dd>
                  <dd class="row col-12 col-lg-12">
                    <label class="col-6 col-md-6 fs-7 w-lg-200px ">
                    <i class=' bi bi-hourglass-split text-danger'></i>  &nbsp;Masa Sewa</label>
                    <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                    <span class="col-4 col-md-4 fs-7 badge badge-light-danger fw-bold" >{{item.masa_sewa_tahun }} Tahun {{item.masa_sewa_hari }} Hari</span>
                  </dd>
                  <dd class="row col-12 col-lg-12">
                    <label class="col-md-7 col-7 fs-7 w-lg-200px">
                    <i class='bi bi-projector-fill text-info fs-7'></i> &nbsp;Jumlah Objek</label>
                    <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                    <span class="col-md-4 col-4 fs-7 badge badge-light-info fw-bold">{{ item.total_objek }} </span>
                  </dd>
                  <dd class="row col-12 col-lg-12">
                    <label class="col-md-7 col-7 fs-7 w-lg-200px "> 
                    <i class='bi bi-projector-fill text-primary fs-7'></i> &nbsp;Surat Pengumuman Paket</label>
                    <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                    <a :href=item.file_pengumuman_paket class="col-4 col-md-4 badge badge-light-primary fw-bold fs-7" target="_blank" download>{{truncatedWordsDoc(item.nama_file_pengumuman_paket)}} &nbsp;</a>
                  </dd>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
      <div v-else>
        <div v-if="themeMode == 'light'" class="no-data-container" style="background-color: white;">
              <div class="no-data-icon">
                  <img :src="getAssetPath('media/illustrations/sigma-1/18.png')" class="w-25"
                  >
              </div>
                <div class="no-data-message">"Oops, paket belum tersedia!" </div>
                <div class="no-data-description">"Mungkin karena belum ada paket baru atau paket saat ini masih berlangsung."</div>
                <div class="no-data-description">"Jangan khawatir, coba cek kembali nanti atau hubungi kami untuk informasi lebih lanjut."</div>
          </div>
          <div v-else class="no-data-container">
              <div class="no-data-icon">
                  <img :src="getAssetPath('media/illustrations/sigma-1/18-dark.png')" class="w-25"
                  >
              </div>
                <div class="no-data-message">"Oops, paket belum tersedia!" </div>
                <div class="no-data-description">"Mungkin karena belum ada paket baru atau paket saat ini masih berlangsung."</div>
                <div class="no-data-description">"Jangan khawatir, coba cek kembali nanti atau hubungi kami untuk informasi lebih lanjut."</div>
          </div>
      </div>
    <div class="mt-10 text-center">
      <el-button tabindex="3" color="#e9f3ff" :loading="false" size="large" @click="goToReklameList()" id="kt_sign_in_submit_1">
        Tampilkan lebih banyak
      </el-button>
    </div>
    </div>
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref,onMounted } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { parserColumnValue } from "@/core/helpers/parser";
import router from "@/router/router";
import  ContentTimelineVue from "./ContentTimeline.vue";
import ApiService from "@/core/services/ApiService";
import { themeMode } from "@/core/helpers/config";
import moment from "moment";

export default defineComponent({
  name: "DiscoverPaketReklame",
  components: {
    ErrorMessage,
    Field,
    ContentTimelineVue
  },
  setup(props, { emit }) {
    
    /* Sort & Filter Components */
    
  const loading = ref(true)
  const recordInfo = ref<any>()
  const showFilterConst = ref<Boolean>(false)
 
  const dataList = ref<any>({
      data:[]
    });
  const sendData = ref<any>(
    {
        "search": null,
        "search_by" : "",
        "item_per_page": 3,
        "page" : 1,
        "filter_fields" : [
          {
            "field_name" : "ref_status",
            "operator":"=",
            "value" : 2 // 1,2,3,4
          },
        ],
        "sort_by" : "created_at",
        "sort" : 'DESC'
      }
  );


    // const dataList = ref<any>({
    //   data: [
    //     {
    //       "id":'1', // String
    //       "nama_paket": 'Reklame Jalan Sudirman', // String
    //       "paket_desc": 'Justo pulvinar cubilia ac hac curabitur pellentesque nunc lobortis class accumsan, ridiculus phasellus massa pretium a suscipit ultrices tincidunt euismod habitant, sed platea sollicitudin sem tristique dis', // String
    //       "nilai_batas_bawah": 2500000000, // Number
    //       "masa_sewa_tahun": 1, // Number
    //       "masa_sewa_bulan": 2,// Number
    //       "masa_sewa_hari": 3,// Number
    //       "jumlah_objek": 3,// Number
    //       "file_pengumuman_paket": {'nama_file':'test1.pdf','url':'#'},// Object
    //       "data_cover": [],// Array
    //       "status_paket": 'open' ,// String
    //       "start_date": "2024-05-01", //StartDate Timeline Penyampaian Dokumen
    //       "end_date": "2024-06-01" //EndDate Timeline Penyampaian Dokumen
    //     },
    //     {
    //       "id":'2', // String
    //       "nama_paket": 'Reklame Gatot Subroto', // String
    //       "paket_desc": 'Lorem ipsum dolor sit amet consectetur adipiscing elit, laoreet faucibus vitae ultricies eget morbi eleifend quam, sapien platea lacus', // String
    //       "nilai_batas_bawah": 3500000000, // Number
    //       "masa_sewa_tahun": 2, // Number
    //       "masa_sewa_bulan": 1,// Number
    //       "masa_sewa_hari": 20,// Number
    //       "jumlah_objek": 3,// Number
    //       "file_pengumuman_paket": {'nama_file':'test2.pdf','url':'#'},// Object
    //       "data_cover": [],// Array
    //       "status_paket": 'open' ,// String
    //       "start_date": "2024-05-01", //StartDate Timeline Penyampaian Dokumen
    //       "end_date": "2024-06-01" //EndDate Timeline Penyampaian Dokumen
    //     },
    //     {
    //       "id":'3', // String
    //       "nama_paket": 'Reklame Sarinah', // String
    //       "paket_desc": 'Justo pulvinar cubilia ac hac curabitur pellentesque nunc lobortis class accumsan, ridiculus phasellus massa pretium a suscipit ultrices tincidunt euismod habitant, sed platea sollicitudin sem tristique dis', // String
    //       "nilai_batas_bawah": 1500000000, // Number
    //       "masa_sewa_tahun": 1, // Number
    //       "masa_sewa_bulan": 5,// Number
    //       "masa_sewa_hari": 1,// Number
    //       "jumlah_objek": 3,// Number
    //       "file_pengumuman_paket": {'nama_file':'test3.pdf','url':'#'},// Object
    //       "data_cover": [],// Array
    //       "status_paket": 'open' ,// String
    //       "start_date": "2024-05-01", //StartDate Timeline Penyampaian Dokumen
    //       "end_date": "2024-06-01" //EndDate Timeline Penyampaian Dokumen
    //     },
    //   ],
    //   meta: {
    //     record_shown: 10,
    //     record_total: 100,
    //     item_per_page: 10,
    //     page: 1,
    //     page_total: 10
    //   }
    // });
    onMounted(async() => {
      const load = await loadDataList()
      if(load){
        dataList.value = load
        loading.value = false
      }
      
  })

  const loadDataList = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post('/paket-reklame/list',  sendData.value ).then((resp) => {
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
                  recordInfo.value = resp.data.record_information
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
    const goToReklameList = () => {
      router.push('/reklame-list')
    };
    const rndNumber = () => Math.floor(Math.random() * 80) + 1;
    const limitbatas = ref<any>(parserColumnValue('numberNoFractionCurrency', 1000000000))
    const showFilter = () => {
      if(showFilterConst.value === false){
        showFilterConst.value = true 
      }else{
        showFilterConst.value = false 
      }
    };

    const truncatedWords = (val) => {
      const words = val
      if (words.length > 100) {
        return words.substring(0, 100) + (words.length > 100 ? '...' : '');
      }
      return val;
    }

    const truncatedWordsDoc = (val) => {
      const words = val
      if(val){
        if (words.length > 15) {
          return words.substring(0, 15) + (words.length > 15 ? '...' : '');
        }
        return val;
      }
      return val;
    }

    const checkCover = (val) =>{
      if(val){
        return val.url
      }
      return getAssetPath('media/landing/Image_not_available.png')
    }

    const convertTime = (date) => {
      const year = new Date(date).getFullYear();
      const month = ('0' + (new Date(date).getMonth() + 1)).slice(-2); 
      const day = ('0' + new Date(date).getDate()).slice(-2);

      const formattedDate = moment(date).format('DD MMM YYYY');
      // console.log(te)
      // const formattedDate = `${year}-${month}-${day}`;
      return formattedDate
    }
    return {
      recordInfo,
      getAssetPath,
      parserColumnValue,
      rndNumber,
      loading,
      dataList,
      showFilter,
      limitbatas,
      showFilterConst,
      themeMode,
      goToReklameList,
      truncatedWords,
      truncatedWordsDoc,
      checkCover,
      convertTime
      // SearchIcon
    };
  }
});

</script>

<style>

section {
  height: 100vh;
}

.tag {
  opacity: 0;
  transform: translate(0, 10vh);
  transition: all 1s;
}

.tag.visible {
  opacity: 1;
  transform: translate(0, 0);
}

.moveSection { 
  animation: fadeIn 5s;
  -webkit-animation: fadeIn 5s;
  -moz-animation: fadeIn 5s;
  -o-animation: fadeIn 5s;
  -ms-animation: fadeIn 5s; }


@keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@-moz-keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@-webkit-keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@-o-keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@-ms-keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
.slider-demo-block {
  display: flex;
  align-items: center;
}
.slider-demo-block .el-slider {
  margin-top: 0;
  margin-left: 12px;
}
.slider-demo-block .demonstration {
  font-size: 14px;
  /* color: var(--el-text-color-secondary); */
  line-height: 44px;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 0;
}
.slider-demo-block .demonstration + .el-slider {
  flex: 0 0 80%;
}

.no-data-container {
            margin-top: 50px;
            text-align: center;
            /* background-color: #fff; */
            padding: 40px;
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
