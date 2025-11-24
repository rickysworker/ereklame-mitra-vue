<!-- <template>
  <div class="d-flex gap-2 overflow-auto animated mb-5">
       <el-select 
         placeholder="Cari Berdasarkan"
         size="large"
         v-model="searchBy.label"
         id="searchByCari" 
         style="width: 240px">
         <el-option
           v-for="item in optionsSelectCari"
           :key="item.value"
           :label="item.label"
           :value="item.value"
         />
       </el-select>
       <div class="d-flex align-items-center position-relative w-100">
           <span class="svg-icon svg-icon-1 position-absolute ms-6">
               <i class="bi bi-search fs-2"></i>
           </span>
           <input type="text" v-model="searchBy.value"
           class="form-control  min-w-100px ps-15 w-100 h-40px" @keyup.enter="handleEnterSearch"
           placeholder="Tentukan dan ketikan kata kunci pencarian, kemudian tekan 'enter' ..." clearable/>
       </div>
   </div>
   <div class="card" style="background-color:lavender;">
     <div v-loading='loading' 
       element-loading-text="Sedang Memuat..."
       class="animated card-body ">

      <div v-if="dataList.data?.length > 0" class="row g-5 ">
        <template v-for="(item, index) in dataList.data" :key="item">
          <div class="col-12 col-md-4">
            <div class="ribbon ribbon-end ribbon-clip " >
              <div class="ribbon-label fs-7 text-dark" style="margin-top: 15px;" >
                <i class="bi bi-stopwatch-fill fs-3 me-2 text-danger"></i>
                {{ convertTime(item?.current_timeline[0]?.start_date) }} - {{ convertTime(item?.current_timeline[0]?.end_date) }}
                <span class="ribbon-inner bg-light-warning"></span>
              </div>
            </div>
            <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up">
              <div class="p-0 overlay overflow-hidden ">
                <div class="overlay-wrapper">
                  <img :src="checkCover(item.cover)" alt="" class="w-100 rounded h-250px" style="object-fit: cover;"/>
                </div>
                <div class="overlay-layer bg-dark bg-opacity-25 align-items-center justify-content-center">
                  <div class="d-flex flex-grow-1 flex-center py-5">
                    <router-link :to="`/paket-reklame/show/${item.guid_paket}`">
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
                  <div class="fs-7 fs-md-6" v-html="truncatedWords(item.deskripsi)"></div>
  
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
                

                <div class="no-data-description" style="color: white;">"Mungkin karena belum ada paket baru atau paket saat ini masih berlangsung."</div>
                <div class="no-data-description" style="color: white;" >"Jangan khawatir, coba cek kembali nanti atau hubungi kami untuk informasi lebih lanjut."</div>
          </div>
      </div>
 
       <div  class="col-12 mt-5">
             <div class="d-flex align-items-center position-relative w-100 gap-4">
               <span>{{textpagination}}</span>
               <el-pagination
               size="small"
               v-model:current-page="currentPage4"
               v-model:page-size="pageSize4"
               :page-sizes="[6, 12, 18, 24]"
               :background="background"
               layout=" sizes, prev, pager, next, jumper"
               :total="totalPagination"
               @size-change="handleSizeChange"
               @current-change="handleCurrentChange"
               />
             </div>
       </div>
     </div>
   </div>
   
</template> -->
<template>
  <div class=" p-5 bg-gradient-reklame rounded-4">
    <div class="d-flex gap-2 overflow-auto">
      <el-select
        v-model="searchBy.label"
        placeholder="Cari berdasarkan"
        size="large"
        class="min-w-240px"
        id="searchByCari3"
        style="width: 240px"
      >
        <el-option
          v-for="opt in optionsSelectCari"
          :key="opt.value"
          :label="opt.label"
          :value="opt.value"
        />
      </el-select>

      <div class="d-flex align-items-center position-relative w-100">
        <span class="position-absolute ms-6">
          <i class="bi bi-search fs-2"></i>
        </span>
        <input
          v-model="searchBy.value"
          type="text"
          class="form-control ps-15 w-100 h-40px"
          placeholder="Tentukan & ketik kata kunci, lalu tekan Enter…"
          @keyup.enter="handleEnterSearch"
        />
      </div>
    </div>


    <!-- DAFTAR KARTU -->
    <div class="card-body">
      <div
        v-loading="loading"
        element-loading-text="Sedang Memuat..."
        class="mt-2"
      >
        <div v-if="dataList.data.length" class="p-5 row g-5 gap-5">
          <div class="row row-cols-1 row-cols-md-4 g-4">
            <article
              v-for="item in dataList.data"
              :key="item.guid_paket"
              class="col"
            >
              <div class="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">

                <!-- Media -->
                <div class="position-relative card-hover" style="height: 14rem; overflow: hidden;">
                  <img
                    :src="item.cover"
                    :alt="item.nama_paket"
                    class="w-100 h-100 object-cover"
                  />

                  <!-- Lot / Sapras -->
                  <span
                    class="position-absolute top-0 start-0 m-2 px-3 py-1 rounded-pill bg-white bg-opacity-90
                           fw-bold small shadow-sm"
                          :class="item.current_timeline.length > 0 ? 'text-success bg-hover-success text-hover-white' : 'text-danger bg-hover-danger text-hover-white' "
                  >
                    {{ item.current_timeline.length > 0 ? item.current_timeline[0].nama_timeline : 'Timeline Bermasalah' }}
                  </span>

                  <!-- Hover overlay -->
                  <div class="overlay-layer d-flex align-items-center justify-content-center">
                    <router-link
                      :to="`/paket-reklame/show/${item.guid_paket}`"
                      class="text-decoration-none"
                    >
                      <span class="btn btn-light fw-semibold px-4 py-2 shadow-sm">Detail Paket</span>
                    </router-link>
                  </div>
                </div>

                <!-- Body -->
                <div class="card-body p-3">
                  <h3 class="fw-bold fs-6 d-flex align-items-center " style="height:30px;">
                    {{ item.nama_paket }}
                  </h3>

                  <p class="" style="border-top: 2px double #6c757d;"></p>
                  <div class="d-flex align-items-center justify-content-between text-muted">
                    <p class="text-primary fw-bold fs-6 small">
                      {{ parserColumnValue('numberNoFractionCurrency', item.nilai_batas_bawah) }}
                    </p>
                    <!-- <p class="text-muted fw-semibold small text-uppercase mb-2">{{ item.nama_file_pengumuman_paket }}</p> -->
                    <p class="text-muted fw-semibold small text-uppercase">{{ item.total_objek }} Objek</p>
                  </div>
                  
                  <div class=" d-flex justify-content-between ">

                    <span :class="item.current_timeline[0] ? item.current_timeline[0].status_paket_timeline === 'OPEN' ?' text-success' : item.current_timeline[0].status_paket_timeline === 'WAIT' ? ' text-info' : ' text-danger' : ' text-danger'" class="fw-bold tabular-nums small ">
                      {{ moment(item?.current_timeline[0]?.start_date).format('DD MMM YYYY') }}
                      -
                      {{ moment(item?.current_timeline[0]?.end_date).format('DD MMM YYYY') }}
                    </span>

                  </div>
                    <span class="small text-muted">
                      {{item.current_timeline[0]  ? item.current_timeline[0]?.status_paket_timeline === 'OPEN' ? ' Paket Berlangsung': 'Paket Berakhir' : ' Paket Berakhir' }}
                    </span>
                  <div class="mt-1">
                    <a :href="item.file_pengumuman_paket" target='_blank' class=" fw-semibold small text-uppercase text-primary text-hover-muted"> Download Pengumuman Paket</a>

                  </div>
                </div>

              </div>
            </article>
          </div>
        </div>

        <!-- EMPTY STATE -->
        <div v-else>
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

        <!-- PAGINATION -->
        <div class="col-12 mt-5">
          <div class="d-flex align-items-center gap-4">
            <span class="text-white">{{ textpagination }}</span>
            <el-pagination
              size="small"
              v-model:current-page="currentPage4"
              v-model:page-size="pageSize4"
              :page-sizes="[8, 16, 24, 32]"
              :background="true"
              layout="sizes, prev, pager, next, jumper"
              :total="totalPagination"
               @size-change="handleSizeChange"
               @current-change="handleCurrentChange"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
 <script lang="ts">
 import { getAssetPath } from "@/core/helpers/assets";
 import { defineComponent, ref,onMounted } from "vue";
 import { ErrorMessage, Field, Form as VForm } from "vee-validate";
 import { parserColumnValue } from "@/core/helpers/parser";
 import ApiService from "@/core/services/ApiService";
 import { ElNotification } from "element-plus";
import { themeMode } from "@/core/helpers/config";
import moment from "moment";
 
 export default defineComponent({
   name: "Katalog Saya",
   components: {
     ErrorMessage,
     Field,
   },
   setup(props, { emit }) {
     
     /* Sort & Filter Components */
     const sortFilterValue = ref<any>({
       sort: 'DESC'
     });
     const optionsSelectCari = ref<any>(
       [
         {
           value: 'nama_paket',
           label: 'Nama Paket',
         },
         {
           value: 'deskripsi_paket',
           label: 'Deskripsi',
         },
       ]
     )
     
     const searchBy = ref<any>({
       value:'',
       label:''
     })
     const loading = ref(true)
     const currentPage4 = ref(1)
     const pageSize4 = ref(8)
     const background = ref(true)
     const section = ref(null);
     const optSortTime = ref([
       { label: 'Terbaru', value: 'newest' },
       { label: 'Telama', value: 'oldest' },
       { label: 'Akan Berakhir', value: 'ending-soon' },
       { label: 'Batas Bawah: Tinggi ke Rendah', value: 'price-limit:htl' },
       { label: 'Batas Bawah: Rendah ke Tinggi', value: 'price-limit:lth' },
     ]);
 
     const textpagination = ref()
     const totalPagination = ref<number>(0)
 
     const dataList = ref<any>({
      data:[
        {current_timeline:[
          {
            nama_timeline:'',
            start_date:'',
            end_date:''
          }]
        }
      ]
     });
     const sendData = ref<any>(
       {
           "search": null,
           "search_by" : "",
           "item_per_page": pageSize4.value,
           "page" : currentPage4.value,
           "filter_fields" : [
            //  {
            //    "field_name" : "ref_status",
            //    "operator":"=",
            //    "value" : 2 // 1,2,3,4
            //  },
           ],
           "sort_by" : "created_at",
           "sort" : sortFilterValue.value.sort
         }
     );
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
           ApiService.post('/paket/list-on-mitra',  sendData.value ).then((resp) => {
            //  console.log(resp.data)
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
                   textpagination.value = 'Menampilkan ' + resp.data.record_information.record_shown + ' dari ' + resp.data.record_information.record_total + ' total data'
                   totalPagination.value = resp.data.record_information.record_total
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
            console.log(err)
           })
         }, 500);
       });
     }
     const rndNumber = () => Math.floor(Math.random() * 80) + 1;
     const limitbatas = ref<any>(parserColumnValue('numberNoFractionCurrency', 1000000000))
     const truncatedWords = (val) => {
       const words = val ? val : ''
       if (words.length > 100) {
         return words.substring(0, 100) + (words.length > 100 ? '...' : '');
       }
       return val;
     }
 
     const truncatedWordsDoc = (val) => {
       const words = val ? val : ''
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
         return val
       }
       return getAssetPath('media/landing/Image_not_available.png')
     }
 
     const convertTime = (date) => {
       const year = new Date(date).getFullYear();
       const month = ('0' + (new Date(date).getMonth() + 1)).slice(-2); 
       const day = ('0' + new Date(date).getDate()).slice(-2);
 
       const formattedDate = moment(date).format('DD MMM YYYY');
       return formattedDate
     }
 
     const handleSizeChange = async(val: number) => {
        //  console.log(`${val} items per page`)
         loading.value = true
         // console.log(`current page: ${val}`)
         sendData.value.item_per_page = val
         const load = await loadDataList()
         if(load){
           dataList.value = load
           loading.value = false
         }
     }
 
     const handleCurrentChange = async(val: number) => {
         loading.value = true
         // console.log(`current page: ${val}`)
         sendData.value.page = val
         const load = await loadDataList()
         if(load){
           dataList.value = load
           loading.value = false
         }
     }
 
 
     const handleEnterSearch = async() =>{
       loading.value = true
       if(searchBy.value.label){
         sendData.value.search = searchBy.value.value
         sendData.value.search_by = searchBy.value.label
 
         const load = await loadDataList()
         
        //  console.log(load)
         if(load){
           dataList.value = load
         }
         loading.value = false
       }
       else{
         // document.getElementById('myInput').focus();
         loading.value = false
         ElNotification({ title: 'Attention', message: 'Silahkan pilih pencarian', type: 'warning', duration: 1500, })
         
       }
     }
 
     return {
       getAssetPath,
       parserColumnValue,
       rndNumber,
       moment,
       loading,
       optionsSelectCari,
       sortFilterValue,
       optSortTime,
       dataList,
       limitbatas,
       currentPage4,
       pageSize4,
       textpagination,
       background,
       searchBy,
       totalPagination,
       themeMode,
       handleEnterSearch,
       truncatedWords,
       truncatedWordsDoc,
       handleSizeChange,
       handleCurrentChange,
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
            /* margin-top: 50px; */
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

.card-hover .overlay-layer {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.55);
  opacity: 0;
  display: flex;
  visibility: hidden;
  transition: all 0.35s ease;
  backdrop-filter: blur(3px);
  }

  /* saat hover gambar */
  .card-hover:hover .overlay-layer {
  opacity: 1;
  visibility: visible;
  }

  .card-hover img {
  transition: transform 0.6s ease;
  }

  /* efek zoom kecil pada gambar */
  .card-hover:hover img {
  transform: scale(1.08);
  }

  /* tombol di dalam overlay */
  .card-hover .btn-light {
    background-color: #f8fafc;
    color: #1e293b;
    border: none;
    transition: all 0.25s ease;
  }

  .card-hover .btn-light:hover {
    background-color: #0d6efd;
    color: #548dff;
    transform: translateY(-2px);
  }
  .bg-gradient-reklame {
    background: linear-gradient(180deg, #4c89c2 0%, #06bc85 100%);
  }
  .hover-primary {
    transition: all 0.2s ease-in-out;
    cursor: pointer;
  }

  .hover-primary:hover {
    background-color: #0d6efd !important; /* primary */
    color: #fff !important;               /* teks jadi putih */
    border-color: #7c8da6 !important;
  }
 </style>
 