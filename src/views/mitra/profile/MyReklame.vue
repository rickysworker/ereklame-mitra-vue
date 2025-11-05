<template>
    <!--begin::details View-->
    <div class="card mb-5 mb-xl-10 fade-in" id="kt_profile_details_view">
      <!--begin::Card header-->
      <div class="card-header cursor-pointer">
        <!--begin::Card title-->
        <div class="card-title m-0">
          <h3 class="fw-bold m-0">List Reklame</h3>
        </div>
        <!--end::Card title-->
        <!--begin::Search-->
        <div class="d-flex align-items-center position-relative my-1 float-right">
            <span class="svg-icon svg-icon-1 position-absolute ms-6">
                <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen021.svg')"
                />
            </span>
            <!-- <input type="text"
                class="form-control form-control-solid w-250px ps-15"
                placeholder="Search"/> -->
                <el-select 
                  placeholder="Cari Berdasarkan"
                  size="large"
                  v-model="searchBy.label"
                  id="searchByCari" 
                  class="form-control-solid"
                  style="width: 150px">
                  <el-option
                    v-for="item in optionsSelectCari"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
                <div class="d-flex align-items-center position-relative w-550px">
                    <span class="svg-icon svg-icon-1 position-absolute ms-6">
                        <i class="bi bi-search fs-2"></i>
                    </span>
                    <input type="text" v-model="searchBy.value"
                    class="form-control form-control-solid w-100 ps-15" @keyup.enter="handleEnterSearch"
                    placeholder="Tentukan dan ketikan kata kunci pencarian, kemudian tekan 'enter' ..." clearable/>
                </div>
            <!-- <div class="mx-2">
                <select class="form-select form-select-solid select2-hidden-accessible" >
                    <option label="" value="">Filter Status</option>
                    <option label="Approved" value="1">Approved</option>
                    <option label="Pending" value="2">Pending</option>
                    <option label="In Process" value="3">In Process</option>
                    <option label="Rejected" value="4">Rejected</option>
                </select>
            </div> -->
        </div>
        
        <!--end::Search-->
  
      </div>
      <!--begin::Card header-->
  
      <!--begin::Card body-->
      <div v-loading="loading">
        <div v-if='dataSet.data.length > 0' class="card-body p-9" >
          <!--begin::Table container-->
          <div v-loading='loading' class="table-responsive" >
            <!--begin::Table-->
            <table class="table table-row-dashed align-middle gs-0 gy-3 my-0">
              <!--begin::Table head-->
              <thead>
                <tr class="fs-7 fw-bold text-gray-400 border-bottom-0">
                  <th class="p-0 pb-3 min-w-250px text-start">NAMA PAKET</th>
                  <th class="p-0 pb-3 min-w-100px text-end">JUMLAH OBJECT</th>
                  <th class="p-0 pb-3 min-w-100px text-end">MASA PAKET</th>
                  <th class="p-0 pb-3 min-w-100px text-end">NOMINAL BATAS BAWAH</th>
                  <th class="p-0 pb-3 min-w-175px text-end pe-12">STATUS</th>
                  <th class="p-0 pb-3 w-50px text-end">VIEW</th>
                </tr>
              </thead>
              <!--end::Table head-->

              <!--begin::Table body-->
              <tbody>
                <template v-for="(row, i) in dataSet.data" :key="i">
                  <tr>
                    <td>
                      <div class="d-flex align-items-center">
                        <div class="symbol symbol-50px me-3">
                          <img :src="row.cover" class="" alt="" />
                        </div>

                        <div class="d-flex justify-content-start flex-column">
                          <router-link :to="`/paket-reklame/show/${row.guid_paket}`">
                            <a
                              :href="`/paket-reklame/show/${row.guid_paket}`"
                              class="text-gray-800 fw-bold text-hover-primary mb-1 fs-6"
                              >{{ row.nama_paket }}</a
                            >
                          </router-link>
                          <!-- <span class="text-gray-400 fw-semibold d-block fs-7">{{
                            row.name
                          }}</span> -->
                        </div>
                      </div>
                    </td>

                    <td class="text-end pe-0">
                      <!--begin::Label-->
                      <span class="badge badge-light-success fs-base" >
                        {{ row.total_objek }}
                      </span>
                      <!--end::Label-->
                    </td>

                    <td class="text-end pe-0">
                      <!--begin::Label-->
                      <span class="badge badge-light-success fs-base" >
                        {{ row.masa_sewa_tahun }} Tahun {{ row.masa_sewa_hari }} Hari
                      </span>
                      <!--end::Label-->
                    </td>

                    <td class="text-end pe-0">
                      <!--begin::Label-->
                      <span class="badge badge-light-danger fs-base" >
                          {{  parserColumnValue('numberNoFractionCurrency', row.nilai_batas_bawah) }}
                      </span>
                      <!--end::Label-->
                    </td>
                    <td class="text-end pe-12">
                      <span v-html="checkStatus(row.status_paket) "
                        ></span
                      >
                    </td>

                    <td class="text-end">
                      <router-link :to="`/paket-reklame/show/${row.guid_paket}`" target="_blank">
                        <a
                          class="btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-30px h-30px"
                         
                        > 
                          <span class="svg-icon svg-icon-5 svg-icon-gray-700">
                            <inline-svg
                              :src="
                                getAssetPath('media/icons/duotune/arrows/arr001.svg')
                              "
                            />
                          </span>
                        </a>
                        </router-link>
                    </td>
                  </tr>
                </template>
              </tbody>
              <!--end::Table body-->
            </table>
          </div>
          <div class="col-12 mt-10">
          <el-pagination
          v-model:current-page="currentPage4"
          v-model:page-size="pageSize4"
          :page-sizes="[5, 10, 20, 30]"
          :background="background"
          layout="total, sizes, prev, pager, next, jumper"
          :total="dataPagin?.record_total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          />
          </div>
        <!--end::Table-->
        </div>
        <div v-else class="card-body p-9">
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
                <div class="no-data-message" style="color: black;">"Oops, paket belum tersedia!" </div>
                <div class="no-data-description"  style="color: black;">"Mungkin karena belum ada paket baru atau paket saat ini masih berlangsung."</div>
                <div class="no-data-description"  style="color: black;">"Jangan khawatir, coba cek kembali nanti atau hubungi kami untuk informasi lebih lanjut."</div>
          </div>
        </div>
      </div>
      <!--end::Card body-->
    </div>
    <!--end::details View-->
  
  </template>
  
  <script lang="ts">
  import { getAssetPath } from "@/core/helpers/assets";
  import ApiService from "@/core/services/ApiService";
  import { defineComponent,ref, onMounted} from "vue";
  import { parserColumnValue } from "@/core/helpers/parser";
  import { ElNotification } from "element-plus";
  import { themeMode } from "@/core/helpers/config";

  export default defineComponent({
    name: "my Reklame",
    components: {

    },
    props: {
        className: { type: String, required: false },
    },
    setup() {
        const currentPage4 = ref(1)
        const pageSize4 = ref(5)
        const background = ref(true)
        const table = [
      {
        img: getAssetPath("media/stock/600x600/img-49.jpg"),
        title: "Mivy App",
        name: "Jane Cooper",
        description: "Testing Reklame 01",
        countobject: "10",
        price: "32,400",
        statistics: "9.2",
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        icon: true,
        chartColor: "success",
        status: {
          label: "In Process",
          state: "primary",
        },
      },
      {
        img: getAssetPath("media/stock/600x600/img-40.jpg"),
        title: "Avionica",
        name: "Esther Howard",
        description: "Testing Reklame 02",
        countobject: "20",
        price: "256,910",
        statistics: "0.4",
        icon: false,
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        chartColor: "danger",
        status: {
          label: "On Hold",
          state: "warning",
        },
      },
      {
        img: getAssetPath("media/stock/600x600/img-39.jpg"),
        title: "Charto CRM",
        name: "Jenny Wilson",
        description: "Testing Reklame 03",
        countobject: "5",
        price: "8,220",
        statistics: "9.2",
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        icon: true,
        chartColor: "success",
        status: {
          label: "In Process",
          state: "primary",
        },
      },
      {
        img: getAssetPath("media/stock/600x600/img-47.jpg"),
        title: "Tower Hill",
        name: "Cody Fisher",
        description: "Testing Reklame 04",
        countobject: "12",
        price: "74,000",
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        statistics: "9.2",
        icon: true,
        chartColor: "success",
        status: {
          label: "Completed",
          state: "success",
        },
      },
      {
        img: getAssetPath("media/stock/600x600/img-48.jpg"),
        title: "9 Degree",
        name: "Savannah Nguyen",
        countobject: "13",
        description: "Testing Reklame 05",
        price: "183,300",
        statistics: "0.4",
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        icon: false,
        chartColor: "danger",
        status: {
          label: "In Process",
          state: "primary",
        },
      },
        ];

        const searchBy = ref<any>({
          value:'',
          label:''
        })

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
        
        const dataSet = ref<any>({data:[]})
        const search = ref<string>("");
        const loading = ref(true)
        const sendData = ref<any>(
          {
              "search": null,
              "search_by" : "",
              "item_per_page": pageSize4.value,
              "page" : currentPage4.value,
              "filter_fields" : [
                // {
                //   "field_name" : "ref_status",
                //   "operator":"=",
                //   "value" : 2 // 1,2,3,4
                // },
              ],
              "sort_by" : "created_at",
              "sort" : 'DESC'
            }
        );
        const dataPagin =ref<any>(
          {item_per_page: 5,
            page: 1,
            page_total: 1,
            record_shown: 2,
            record_total: 0
          }
        )
        onMounted(async() => {
          loading.value = true
          const load = await loadDataList()
            if(load){
              dataSet.value = load
              // console.log(dataSet.value)
              loading.value = false
            }
        })
        const loadDataList = async () => {
          return new Promise((resolve, reject) => {
            setTimeout(() => {
              ApiService.post('/paket/list-on-mitra',  sendData.value ).then((resp) => {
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
                      dataPagin.value = resp.data.record_information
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

 
        const handleEnterSearch = async() =>{
          loading.value = true
          if(searchBy.value.label){
            sendData.value.search = searchBy.value.value
            sendData.value.search_by = searchBy.value.label
    
            const load = await loadDataList()
            
            if(load){
              dataSet.value = load
            }
            loading.value = false
          }
          else{
            loading.value = false
            // document.getElementById('myInput').focus();
            ElNotification({ title: 'Attention', message: 'Silahkan pilih pencarian', type: 'warning', duration: 1500, })
            
          }
        }
        
        const handleSizeChange = async(val: number) => {
            //  console.log(`${val} items per page`)
            loading.value = true
            // console.log(`current page: ${val}`)
            sendData.value.item_per_page = val
            const load = await loadDataList()
            if(load){
              dataSet.value = load
              loading.value = false
            }
        }
    
        const handleCurrentChange = async(val: number) => {
            loading.value = true
            // console.log(`current page: ${val}`)
            sendData.value.page = val
            const load = await loadDataList()
            if(load){
              dataSet.value = load
              loading.value = false
            }
        }

        const checkStatus = (val) => {
          var div = document.createElement(`div`);
          if(val === 'DONE'){
              return div.innerHTML = `<a class="badge badge-light-success">Selesai</a>`;
          }
          if(val === 'WAIT'){
              return div.innerHTML = `<a class="badge badge-light-secondary">Menunggu</a>`;
              
          }
          if(val === 'OPEN'){
              return div.innerHTML = `<a class="badge badge-light-primary">Berlangsung</a>`;
              
          }
          if(val === 'PKS'){
              return div.innerHTML = `<a class="badge badge-light-success">Selesai</a>`;
          }
          else{
              return div.innerHTML = `<a class="badge badge-light-danger">Gagal</a>`;
          }
        };

        

      return {
        loading,
        table,
        dataSet,
        currentPage4,
        pageSize4,
        searchBy,
        background,
        handleSizeChange,
        handleCurrentChange,
        getAssetPath,
        parserColumnValue,
        handleEnterSearch,
        optionsSelectCari,
        dataPagin,
        themeMode,
        checkStatus
      };
    },
  });
  </script>
  <style>

  .fade-in {
      opacity: 0; /* Mulai dengan transparan */
      animation: fadeIn 2s forwards; /* Durasi animasi 2 detik */
  }

  @keyframes fadeIn {
      to {
          opacity: 1; 
      }
  }

.no-data-container {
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
  