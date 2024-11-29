<template >
  <div ref="scroll_target">
    <!-- <pre>{{ dataShown.data }}</pre> -->
    <div :class="['header', { 'header--sticky': isSticky }]" :hidden="hideSticky" >
      <div class="d-flex flex-row justify-content-between">
        <div class="flex-warp">
          <h1 v-if="themeMode==='light'" >{{ dataShown.nama_paket }}</h1>
          <h1 v-else style="color:black">{{ dataShown.nama_paket }}</h1>
        </div>
        <div class="flex-warp">
              <StatusItem2 :current_timeline="timelines_process ? timelines_process : timelineStore[0]" :formUser="formDataUser" :id="idPaket"></StatusItem2>
        </div>
      </div>
    </div>
    <div class="card d-flex flex-column flex-lg-row mb-5 " >
      <div v-loading="loading" class="p-5 flex-column flex-lg-row-auto w-100 w-lg-550px rounded animated"  style="background-color: rgb(241 250 255);" >
        <div class="card p-2 border border-warning" style="position: sticky;top: 95px; border-radius: 10px;">
          <el-carousel class="h-100"  :interval='5000' >
            <el-carousel-item v-for="(item, index) in dataShown.data_cover" :key="index" >
              <div class="h-100 w-100 bgi-no-repeat bgi-size-cover bgi-position-center" :style="{ backgroundImage: `url(${item.url})` }" >
              </div>
            </el-carousel-item>
          </el-carousel>
        </div>

      </div>

      <!-- Header -->
      <div v-loading="loading" class="d-flex flex-column flex-lg-row-fluid" >
        <div class="card"  >
          <div class="card d-flex flex-column flex-md-row justify-content-between align-items-center p-5 gap-4"  >
            <div class="fs-2 fw-bolder animated">
              {{ dataShown.nama_paket }}
            </div>
            <div class="card-toolbar ">
              <StatusItem2 :current_timeline="timelines_process ? timelines_process : timelineStore[0]" :formUser="formDataUser" :id="idPaket"></StatusItem2>
            </div>
          </div>
          <el-tabs v-model="activeName" class="demo-tabs px-5 animated" @tab-click="handleClick">
            <el-tab-pane label="Informasi Paket" name="first" style="padding: 0px !important">
                <dd class="row ">
                  <label class="col-8 col-md-8 fs-7 w-lg-200px">Nilai Batas Bawah</label>
                  <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                  <span class="col-3 col-md-3 fs-7 badge badge-light-primary fw-bold">{{ nilaiBatasBawah }} &nbsp;
                  <i class='bi bi-cash text-primary fs-7'></i></span>
                </dd>
                <dd class="row ">
                  <label class="col-8 col-md-8 fs-7 w-lg-200px ">Masa Sewa</label>
                  <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                  <span class="col-3 fs-7 badge badge-light-danger fw-bold" >{{ dataShown.masa_sewa_tahun }} Tahun {{ dataShown.masa_sewa_hari }} Hari &nbsp;
                  <i class='fs-7 bi bi-hourglass-split text-danger'></i></span>
                </dd>
                <dd class="row ">
                  <label class="col-md-8 col-8 fs-7 w-lg-200px">Jumlah Objek</label>
                  <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                  <span class="col-md-3 col-3 fs-7 badge badge-light-info fw-bold">{{ dataShown.total_objek }} &nbsp;
                  <i class='bi bi-projector-fill text-info fs-7'></i></span>
                </dd>
                <dd class="row ">
                  <label class="col-md-8 col-8 fs-7 w-lg-200px ">Surat Pengumuman Paket</label>
                  <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                  <a :href='dataShown.file_pengumuman_paket?.url' class="col-3 col-md-3 badge badge-light-primary fw-bold fs-7" target="_blank">{{ truncatedWordsDoc(dataShown.file_pengumuman_paket?.file_name) }} &nbsp;
                  <i class='bi bi-projector-fill text-primary fs-7'></i></a>
                </dd>
            </el-tab-pane>
            <el-tab-pane label="Deskripsi" name="second">
              <div class="fs-6 fs-md-3 d-flex overflow-auto text-muted" style="max-height:200px">
              <p class="fs-7 fs-md-6">{{ dataShown.deskripsi_paket }}</p></div>
            </el-tab-pane>
            <el-tab-pane v-if="loadRevisi" name="third" style="color: red !important;">
              <template #label>
                <span style="color:red">
                  <span>Revisi</span>
                </span>
              </template>
              <el-table :data="exFileRevisi" stripe style="width: 100%">
                <el-table-column prop="file_revisi.file_name" label="File Name" width="180" />
                <el-table-column prop="deskripsi_revisi" label="Deskripsi" />
              </el-table>
            </el-tab-pane>
          </el-tabs>
          <div class="card-footer w-100 " >
            <StatusItem :current_timeline="timelines_process ? timelines_process : timelineStore[0]" :batas_bawah="nilaiBatasBawah" :batas_bawah_number="nilaiBatasBawah_number" :id="idPaket" :formDataUser="formDataUser" ></StatusItem>
          </div>
        </div>
      </div>
      <!-- End Header -->
    </div>
    <div class="d-flex d-flex flex-column flex-lg-row gap-5 mb-5 animated">
      <div class="flex-column flex-lg-row-auto w-100 w-lg-850px">
        <!-- DaftarObject Reklame -->
        <div v-loading='loadingObject' class="card mb-5">
          <div class="card-header ">
            <div class="fw-bolder fs-6 fs-md-3 text-success " style="place-content: center;">Daftar Objek Reklame</div>
          </div>
          <div class="card-body">
            
            <el-table :data="dataObject.data" header-cell-class-name="bg-light-primary fs-6 text-uppercase" style="width: 100%"
              size="large" scrollbar-always-on>
              <el-table-column prop="lokasi" label="Lokasi" width="250">
                <template #default="scope">
                  <div class="d-flex align-items-center">
                    <div class="symbol symbol-50px me-3">
                      <el-popover
                        placement="right"
                        :width="400"
                        popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 20px;"
                      >
                        <template #reference>
                          <el-avatar :src="scope.row.file_foto_objek.url" style="border-radius: 0%;"/>
                        </template>
                        <template #default>
                          <div
                            class="demo-rich-conent"
                            style="display: flex; gap: 16px; flex-direction: column"
                          >
                            <el-avatar
                              :size="300"
                              :src="scope.row.file_foto_objek.url"
                              style="margin-bottom: 8px;margin-left:25px;border-radius: 0%;"
                            />
                          </div>
                        </template>
                      </el-popover>
                    </div>
                    <div class="d-flex justify-content-start flex-column">
                      <a
                        href="#"
                        class="text-gray-800 fw-bold text-hover-primary mb-1 fs-6"
                        >{{ scope.row.nama_objek }}</a
                      >
                      <a class="text-info cursor-pointer text-hover-primary"
                        :href="`http://maps.google.com?q=${parseFloat(scope.row.latitude)},${parseFloat(scope.row.longitude)}`" target="_blank">Lihat
                        Map</a>
                      <a :href='scope.row.file_foto_objek.url' download>Download Image</a>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="jenis_sarpras" label="Jenis Reklame" width="150">
                <template #default="scope">
                    <div class="d-flex justify-content-start flex-column">
                      <span >{{ scope.row.nama_jenis_sarpras }}</span>
                      <span >{{ scope.row.nama_jenis_reklame }}</span>
                    </div>
                </template>
              </el-table-column>
              <el-table-column prop="jumlah_slot" label="Total Spot" width="80" />
              <el-table-column prop="spesifikasi_teknis" label="Spesifikasi" />
            </el-table>

            <div  class="col-12 mt-5">
                  <div class="d-flex align-items-center position-relative w-100 gap-4">
                    <span>{{textpagination}}</span>
                    <el-pagination
                    size="small"
                    v-model:current-page="currentPage4"
                    v-model:page-size="pageSize4"
                    :page-sizes="[5, 10, 15, 20]"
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
        <!-- End Daftar Object Reklame -->

        <!-- Sebaran Objek Reklame-->
        <div  v-loading='loadingObject' class="card">
          <div class="card-header ">
            <div class="fw-bolder fs-6 fs-md-3 text-success " style="place-content: center;">Sebaran Objek Reklame</div>
          </div>
          <div class="card-body">
            <GoogleMap api-key="AIzaSyARtCME4w3a-tCO65Ic-4HPY2lEy-LBVnY" style="width: 100%; height: 500px" :center="checkCenterMap"
              :zoom="20">
              <MarkerCluster>
                <Marker v-for="(item, i) in dataObject.data" :key="i" :options="{ position: { lat: parseFloat(item.latitude), lng:parseFloat(item.longitude)} }">
                  <InfoWindow>
                    <div id="content">
                      <div id="siteNotice"></div>
                      <h1 id="firstHeading" class="ps-2 fs-4">Objek {{ i + 1 }}</h1>
                      <div class="separator border-secondary my-2"></div>
                      <div id="bodyContent" class="ps-2 pe-5 pb-5">
                        <div class="d-flex flex-column gap-2">
                          <div>Lokasi : {{ item.alamat }} </div>
                          <div>Jenis Sarpras : {{ item.nama_jenis_sarpras }} </div>
                          <div>Jenis Reklame : {{ item.nama_jenis_reklame }} </div>
                          <div>Jumlah Titik : {{ item.jumlah_slot }} </div>
                          <div>Spesifikasi : {{ item.spesifikasi_teknis }} </div>
                        </div>
                      </div>
                    </div>
                  </InfoWindow>
                </Marker>
              </MarkerCluster>
            </GoogleMap>
          </div>
        </div>
        <!-- End Sebaran Objek Reklame-->
      </div>
      <!-- Time Line -->
      <div v-loading="loading" class="d-flex flex-column flex-lg-row-fluid " >
        <div class="card "  >
          <div class="card-header ">
            <div class="fw-bolder fs-6 fs-md-3 text-success text-decoration-underline" style="place-content: center;">Timeline</div>
          </div>
          <div class="card-body overflow-auto" style="max-height: 1050px;">
          <!--begin::Tab Content-->
          <div class="tab-content">
            <!--begin::Tab panel-->
            <div id="kt_activity_today" class="card-body p-0 tab-pane fade show active" role="tabpanel"
              aria-labelledby="kt_activity_today_tab">
              <!--begin::Timeline-->
              <div class="timeline" >
                <div class="timeline-item" v-for="item in timelineStore">
                    <KTActivityItem1 v-if='item.is_display_mitra' :dataset="item" :label="item.nama" :status="item.status_mitra_timeline" :dateStart="convertTime(item.start_date)" :dateEnd="convertTime(item.end_date)" :icon='item.icons' :current_timeline="timelines_process" @itemTimeline="setDataTLonclick"></KTActivityItem1>
                  </div>
              </div>
              <!--end::Timeline-->
            </div>
            <!--end::Tab panel-->
          </div>
          <!--end::Tab Content-->
          </div>
        </div>
      </div>
      <!-- End Time Line -->
    </div>
    <div v-loading="loading" class="card">
      <paketRekomendReklame :id="idPaket" >

      </paketRekomendReklame>
    </div>
  </div>

</template>
        
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref ,computed, onMounted,watch } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { v4 as uuidv4 } from "uuid";
import * as Yup from "yup";

import { CircleCheck } from '@element-plus/icons-vue'
import { parserColumnValue } from "@/core/helpers/parser";
import UploadSingleFile from "@/components/base/UploadSingleFile.vue";
import { GoogleMap, Marker, MarkerCluster, CustomMarker, InfoWindow } from 'vue3-google-map'
import axios from "axios";
import type { ICreateAccount } from "@/views/public/authentication/basic-flow/SignUpContent/types";
import { ElNotification } from "element-plus";
import Swal from "sweetalert2";
import KTActivityItem1 from "@/components/activity-timeline-items/Item1.vue";
import StatusItem from "@/views/mitra/paket-reklame/content/statusItem.vue";
import StatusItem2 from "@/views/mitra/paket-reklame/content/statusItem2.vue";
import paketRekomendReklame from "@/views/mitra/paket-reklame/content/paketRekomend.vue";
import { useRouter } from "vue-router";
import type { TabsPaneContext } from 'element-plus'
import dataTemplate from "@/core/data/paket";
import ApiService from "@/core/services/ApiService";
import { themeMode } from "@/core/helpers/config";

export default defineComponent({
  name: "mitra-detail-paket-reklame",
  components: {
    GoogleMap,
    Marker,
    MarkerCluster,
    CustomMarker,
    InfoWindow,
    ErrorMessage,
    Field,
    UploadSingleFile,
    VForm,
    KTActivityItem1,
    StatusItem,
    paketRekomendReklame,
    StatusItem2,
  },

  setup() {

    const rndNumber = () => {
      let number = Math.floor(Math.random() * 85) + 1;
      return number
    };
    const textpagination = ref()

    const currentPage4 = ref(1)
    const pageSize4 = ref(5)
    const background = ref(true)
    const totalPagination = ref<number>(0)

    const isSticky = ref(false)
    const hideSticky = ref(true)
    const activeName = ref('first')
    const loading = ref(true)
    const loadingObject = ref(true)
    const loadRevisi = ref(false)
    const route = useRouter()
    const idPaket = ref<any>(route.currentRoute.value.params.id)
    const timelines_process = ref<any>({})

    const dialogFormUpload = ref(false)
    const formLabelWidth = '140px'
    const penyampaianDokumenStatus = ref(false)
    const MulaiPaket = ref(false)
    const verifikasiStatus = ref(false)
    const detailVerifikasiStatus = ref(false)
    const pengumumanVerifikasiStatus = ref(false)
    const AanWijzingStatus = ref(false)
    const peninjauanKondisiStatus = ref(false)
    const jaminanPenawaranStatus = ref(false)
    const pengumumanPenawaranStatus = ref(false)
    const penawaranStatus = ref(false)
    const pengumumanPemenangStatus = ref(false)
    const pelunasanStatus = ref(false)
    const PKSStatus = ref(false)
    const acceptedStatus = ref(false)
    const rejectedStatus = ref(false)
    const scroll_target = ref()
    const dataStore = dataTemplate
    const timelineStore = ref<any>([])
    const dataShown = ref<any>({}
    )

    const searchDataObject = ref<any>({
        "search": null,
        "filter_fields" : [
          {
            "field_name" : "paket_id",
            "operator": "=",
            "value" :route.currentRoute.value.params.id
          }
        ],
        "sort_by" : "id",
        "sort" : "ASC",
        "page" : 1,
        "item_per_page" : 5
    })

    const dataObject = ref<any>({})
    const handleClick = (tab: TabsPaneContext, event: Event) => {
      // console.log(tab, event)
    }

    const nilaiBatasBawah = ref<any>('0')
    const nilaiBatasBawah_number = ref<any>(0)
    const exFileRevisi = ref({})


    onMounted(async() => {
      if(idPaket.value){
        const load = await loadDataList()
        const loadObject = await loadDataObject()
        let tl = await loadDataTimeLine()
        if(load){
          dataShown.value = load
          loading.value = false
          // let item = dataShown.value?.current_timeline[0]
          // timelines_process.value = item
          window.addEventListener('scroll', handleScroll)
        }
        if(loadObject){
          dataObject.value = loadObject
          // console.log(dataObject.value)
          loadingObject.value = false
        }
        if(tl){
          timelineStore.value = tl
          // console.log(timelineStore.value)
          loading.value = false
        }

        const rev = await loadRevisiLog()
        if(rev){
          loadRevisi.value = true
        }
        else{

          loadRevisi.value = false
        }
      }
    })

    watch(
      () => timelineStore.value,
      (nD, oD) => {
          if(timelineStore.value.data){
            timelineStore.value = timelineStore.value.data
            // console.log(timelineStore.value)
            // console.log(current_tl.value.code)
          }
          
      },
      { deep: true } // Enable deep watch
    );
    const loadDataList = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post('/paket/show',  {id:idPaket.value} ).then((resp) => {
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
                  let dataShown = resp.data.data
                  // console.log(dataShown)
                  nilaiBatasBawah_number.value = parseFloat(dataShown.nilai_batas_bawah)
                  nilaiBatasBawah.value = parserColumnValue('numberNoFractionCurrency', dataShown.nilai_batas_bawah)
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

    const loadDataObject = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post('/paket-objek/list',  searchDataObject.value ).then((resp) => {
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
          })
        }, 500);
      });
    }

    const loadDataTimeLine = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post('/paket-reklame/list-timeline',  {paket_id:idPaket.value} ).then((resp) => {
            // console.log('test',resp.data)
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
                  timelines_process.value = resp.data.current_timeline
                  // console.log(timelines_process.value)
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
    const loadRevisiLog = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post('/paket-revisi/list', {
            "search": null,
            "search_by" : "",
            "item_per_page": 3,
            "page" : 1,
            "filter_fields" : [
              {
                  "field_name": "paket_id",
                  "operator": "=",
                  "value": idPaket.value
              }
            ],
            "sort_by" : "created_at",
            "sort" : "ASC"
          } ).then((resp) => {
            // console.log('test',resp.data)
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
                  exFileRevisi.value = resp.data.data
                  // console.log(timelines_process.value)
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
            
                  // console.log(err)
          })
        }, 500);
      });
    }
    
    const tableData = [
      {
        img: getAssetPath("media/stock/600x600/img-40.jpg"),
        lokasi: 'Jalan Margonda Jakarta Barat',
        maps: { lat: -6.199643, lng: 106.765885 },
        jenis_sarpras: 'Pilar',
        jenis_reklame: 'Baliho',
        jumlah_titik: '4',
        dimensi: '10m x 5m',
        foto: 'No. 189, Grove St, Los Angeles',
      },
      {
        img: getAssetPath("media/stock/600x600/img-20.jpg"),
        lokasi: 'Jalan Monas No 87',
        maps: { lat: -6.199743, lng: 106.765885 },
        jenis_sarpras: 'JPO',
        jenis_reklame: 'LED Screen',
        jumlah_titik: '1',
        dimensi: '10m x 5m',
        foto: 'No. 189, Grove St, Los Angeles',
      },
      {
        img: getAssetPath("media/stock/600x600/img-25.jpg"),
        lokasi: 'Jalan Abdul Muis No 66 Jakarta Pusat',
        maps: { lat: -6.199843, lng: 106.765885 },
        jenis_sarpras: 'Pilar',
        jenis_reklame: 'LED Screen',
        jumlah_titik: '4',
        dimensi: '10m x 5m',
        foto: 'No. 189, Grove St, Los Angeles',
      },
    ];

    const handleScroll = () => {
      let w = window.innerWidth;
      if(w >991){
        if(window.scrollY > 95 && window.screen.width > 800){  
          isSticky.value = window.scrollY > 95; // Adjust this value as needed
          hideSticky.value = false
        }
        else{
          isSticky.value = false; // Adjust this value as needed
          hideSticky.value = true
        }
      }
    }
    
    const formDataUser =  localStorage.getItem("data_user") !== 'undefined'
      ? JSON.parse((localStorage.getItem("data_user") as string))
      : {};

    
    const setDataTLonclick = (data) => {
      // console.log(data)
        if (data.status_mitra_timeline != 'wait') {
        scroll_target.value.scrollIntoView({behavior:'smooth'})
        timelines_process.value = data
      }
      // console.log(timelines_process.value)
      // console.log(timelines_process.value)
    };
    
    const convertTime = (date) => {
      const year = new Date(date).getFullYear();
      const month = ('0' + (new Date(date).getMonth() + 1)).slice(-2); 
      const day = ('0' + new Date(date).getDate()).slice(-2);

      const formattedDate = `${year}-${month}-${day}`;
      return formattedDate
    }


    const checkCenterMap = computed(() => {
      if(dataObject.value.data){
        return {
          lat:parseFloat(dataObject.value.data[0].latitude) || 0,
          lng:parseFloat(dataObject.value.data[0].longitude) || 0
        }
      }
      else{
        return {
          lat:0,
          lng:0
        }
      }
    })

    const handleSizeChange = async(val: number) => {
        // console.log(`${val} items per page`)
        loadingObject.value = true
        // console.log(`current page: ${val}`)
        searchDataObject.value.item_per_page = val
        const load = await loadDataObject()
        if(load){
          dataObject.value = load
          loadingObject.value = false
        }
    }

    const handleCurrentChange = async(val: number) => {
        loadingObject.value = true
        // console.log(`current page: ${val}`)
        searchDataObject.value.page = val
        const load = await loadDataObject()
        if(load){
          dataObject.value = load
          loadingObject.value = false
        }
    }

    // const dataRecomendChange = async(data) => {
    //   console.log(data)
    //   // console.log(timelines_process.value)
    //   scroll_target.value.scrollIntoView({behavior:'smooth'})

    //   loading.value = true
    //   loadingObject.value = true
    //   const load = await loadDataList()
    //   const loadObject = await loadDataObject()
    //   if(load){
    //     console.log(load)
    //     dataShown.value = load
    //     loading.value = false
    //     nilaiBatasBawah_number.value = parseFloat(dataShown.value.nilai_batas_bawah)
    //     nilaiBatasBawah.value = parserColumnValue('numberNoFractionCurrency', dataShown.value.nilai_batas_bawah)
    //     let item = dataShown.value?.current_timeline[0]
    //     timelines_process.value = item
    //     window.addEventListener('scroll', handleScroll)
    //   }
    //   if(loadObject){
    //     dataObject.value = loadObject
    //     console.log(dataObject.value)
    //     loadingObject.value = false
    //   }
    //   // console.log(timelines_process.value)
    // };

    const truncatedWordsDoc = (val) => {
       const words = val ? val : ''
       if ( words.length > 15) {
         return words.substring(0, 15) + (words.length > 15 ? '...' : '');
       }
       return val;
     }
    
    return {
      getAssetPath,
      parserColumnValue,
      handleSizeChange,
      handleCurrentChange,
      dataShown,
      tableData,
      hideSticky,
      nilaiBatasBawah,
      nilaiBatasBawah_number,
      setDataTLonclick,
      dialogFormUpload,
      isSticky,
      formLabelWidth,
      formDataUser,
      CircleCheck,
      timelines_process,
      dataStore,
      penyampaianDokumenStatus,
      pengumumanVerifikasiStatus,
      AanWijzingStatus,
      peninjauanKondisiStatus,
      jaminanPenawaranStatus,
      pengumumanPenawaranStatus,
      penawaranStatus,
      pengumumanPemenangStatus,
      pelunasanStatus,
      PKSStatus,
      acceptedStatus,
      rejectedStatus,
      verifikasiStatus,
      timelineStore,
      MulaiPaket,
      detailVerifikasiStatus,
      activeName,
      handleClick,
      idPaket,
      loading,
      scroll_target,
      themeMode,
      convertTime,
      checkCenterMap,
      loadingObject,
      dataObject,
      textpagination,
      currentPage4,
      pageSize4,
      background,
      totalPagination,
      truncatedWordsDoc,
      exFileRevisi,
      loadRevisi,
      loadRevisiLog
      // dataRecomendChange
    };
  },
});
</script>


<style>
.header {
  width: 100%;
  background-color: white;
  color: white;
  padding: 10px 20px;
  transition: all 0.3s;
}

.header--sticky {
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  z-index: 99;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}
.demo-tabs > .el-tabs__content {
  padding: 12px;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  display: flex;
  align-items: center;
  margin: 0;
  text-align: center;
  height: 100%;
}
</style>