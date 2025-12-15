<template>
    <div class="animated mb-5">
        <div  class="d-flex flex-column gap-2">
            <div class="card border border-gray-300">
                <div class="card-body p-0" style="background-color: whitesmoke;">
                    <div class="mx-2 my-4 pt-2 position-relative z-index-1">
                        <div class="mb-2 d-flex gap-2 overflow-auto">
                            <el-select 
                            placeholder="Cari Berdasarkan"
                            size="large"
                            v-model="searchBy.label"
                            id="searchByCari" 
                            class="form-control-solid "
                            style="width: 200px;">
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
                                class="form-control form-control-solid w-100 ps-15 fs-7" @keyup.enter="handleEnterSearch"
                                placeholder="Tentukan pencarian berdasarkan nama atau deskripsi lalu ketik kata kunci pencarian, dan tekan 'enter' ..." style='background-color: white;' clearable/>
                            </div>
                            <div >
                                <el-tooltip content="Filter Pencarian" placement="top">
                                    <div class="btn btn-icon btn-light-info btn-lg" style="background-color:azure;">
                                        <i class="bi bi-funnel fs-3"></i>
                                    </div>
                                </el-tooltip>
                            </div>
                        </div>
                        <div class="separator my-2 border-secondary"></div>
                        <div v-if="tableData.length != 0">
                            <div v-loading="loadingDataPaket">
                                <template v-for="(menu, i) in tableData" :key="i">
                                    <div class="animated card border border-gray-300 my-4 mb-4">
                                        <div class="d-flex p-2 align-items-top h-125px">
                                            <div class="d-flex w-150px">
                                                <img :src="menu.cover?.[0].url" class="w-100 position-center max-height: 125px object-fit: contain">
                                            </div>
                                            <div class="d-flex flex-lg-row justify-content-between w-100">
                                                <div class="d-flex flex-column w-100 mx-2">
                                                    <div class="d-flex flex-lg-row justify-content-between">
                                                        <!-- <router-link :to="`/paket-reklame/show/${menu.paket_id}`"> -->
                                                            <div class="d-flex flex-md-row gap-2 mt-3">
                                                                <a class="fw-bolder fs-5 hover-effect" :href="getAssetPath(`#/paket-reklame/show/${menu.paket_id}`)">{{ menu.nama_paket }} 
                                                                <i class="fas fa-eye"></i></a>
                                                            </div>
                                                        <!-- </router-link> -->
                                                        <div class="mt-3">  
                                                        </div>
                                                        <div class="mt-3">
                                                            <span v-html="changeStatusButton(menu)" style="margin-right: 5px;">
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div class="separator my-2 border-secondary"></div>
                                                    <span class="fs-8 text-muted text-truncated ">Deskripsi</span>
                                                    <div>  
                                                        <el-tooltip class="item" effect="dark" :content="menu.deskripsi" placement="bottom">

                                                            <span v-html="menu.deskripsi.slice(0,300) + '.'" class="mt-2 fs-8" style="margin-right: 5px;color: grey;"></span>
                                                        </el-tooltip>
                                                    </div>
                                                </div>
                                                <div class="d-flex flex-column border border-left-2 border-top-0 border-right-0 border-bottom-0 border-color-black gap-1 w-lg-300px" >
                                                    <div class="m-2 w-100">
                                                        <div class="text-center w-100">Nominal Pengembalian</div>
                                                        <div class="text-center w-100 my-1"><span class="fw-bolder fs-5 text-danger">{{ parserColumnValue('numberNoFractionCurrency', menu.nominal_pengembalian) }}</span></div>

                                                        <div class="text-center w-100"><span class="text-muted fs-8">Status Pengembalian</span></div>
                                                        <div class="text-center w-100 mt-1" >
                                                            <div v-html="changeStatus(menu)" style="margin-right: 5px;"  @click="showPopupDlg(menu)">
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </template>
                                <div class="separator my-2 mb-2 border-secondary"></div>
                                <div class="px-1 my-2">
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
                        <div v-else>
                            <div class="no-data-container">
                                    <div class="no-data-icon">
                                        <img v-if="themeMode == 'light'" :src="getAssetPath('media/illustrations/sigma-1/18.png')" class="w-50"
                                        >
                                        <img v-else :src="getAssetPath('media/illustrations/sigma-1/18-dark.png')" class="w-50"
                                        >
                                    </div>
                                    <div class="card badge badge-light-primary">
                                        <div class="no-data-message mb-2" >"Oops, paket belum tersedia!" </div>
                                        <div class="no-data-description mb-2 fs-7"  >"Mungkin karena belum ada paket yang memerlukan pengembalian dana."</div>
                                        <div class="no-data-description mb-2 fs-7"  >"Jangan khawatir, coba cek kembali nanti atau hubungi kami untuk informasi lebih lanjut."</div>
                                    </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

<!-- Pop Up cek Data Lunas & Keterangan -->
<el-dialog v-model="popUpDlgDok" :title='titleDlg' class="fw-bolder" top="5vh" width="50%" :close-on-click-modal=false >
    <div class="p-5 border-top border-bottom border-secondary">
        <div class="card">
            <div  v-if='dataChoice.status_pengembalian === "PAID"' class="card-body py-3 px-5 ">
                <div class="row col-12 col-lg-12 mb-3">
                    <div class="col-6 col-lg-6">
                        <label class=" text-dark">Nominal Pengembalian </label>
                    </div>
                    <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                    <div class="col-5 col-lg-5">
                    <span class=" text-info text-decoration-underline"> {{parserColumnValue('numberNoFractionCurrency',dataChoice.nominal_pengembalian)}} </span>
                    </div>
                </div>
                <div class="row col-12 col-lg-12 mb-2">
                    <div class="col-6 col-lg-6">
                    <label class=" text-dark">File STS Jaminan</label>
                    </div>
                    <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                    <div class="col-5 col-lg-5">
                    <a :href='dataChoice?.file_sts_jaminan' class="fs-7" target="blank">DOKUMEN_STS_JAMINAN.pdf</a>
                    </div>
                </div>
                <div class="row col-12 col-lg-12 mb-2">
                    <div class="col-6 col-lg-6">
                    <label class=" text-dark">File Bukti Bayar Jaminan </label> 
                    </div>
                    <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                    <div class="col-5 col-lg-5">
                    <a :href='dataChoice?.file_bukti_bayar_jaminan' class="fs-7" target="blank">BUKTI_BAYAR_JAMINAN.pdf</a>
                    </div>
                </div>
                <div class="separator my-2 border-secondary"></div>
                <div class="row col-12 col-lg-12 mb-2">
                    <div class="col-6 col-lg-6">
                    <label class=" text-muted">File Bukti Pengembalian Jaminan </label> 
                    </div>
                    <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                    <div class="col-5 col-lg-5">
                    <a :href='dataChoice?.file_bukti_pengembalian_jaminan?.url' class="fs-7" target="blank">BUKTI_PENGEMBALIAN_JAMINAN.pdf</a>
                    </div>
                </div>
                <div class="row col-12 col-lg-12">
                    <div class="col-6 col-lg-6">
                        <label class=" text-muted">Tanggal Proses Verifikasi</label>
                    </div>
                    <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                    <div class="col-5 col-lg-5">
                    <span class="fs-7">{{moment(dataChoice.tanggal_pengembalian_jaminan).format('DD MMM YYYY HH:MM:SS')}}</span>
                    </div>
                </div>
                <div class="mt-5" >
                    <span class="fs-7 text-muted text-wrap text-start" style="font-weight: normal;">Dana anda telah selesai dilakukan pengembalian, mohon untuk mengecek kembali data anda dan jika ada kesalahan silahkan hubungi kami langsung. terima kasih.</span><br>
                </div>
            </div>
            <div v-else-if='dataChoice.status_pengembalian === "REJECTED"'  class="card-body py-3 px-5 ">
                <div class="row col-12 col-lg-12 mb-3">
                    <div class="col-4 col-md-4">
                        <label class=" text-dark">Nominal Pengembalian </label>
                    </div>
                    <div class="col-1 col-md-1"><span style="float:right">:</span></div>
                    <div class="col-7 col-md-7">
                    <span class=" text-info text-decoration-underline"> {{parserColumnValue('numberNoFractionCurrency',dataChoice.nominal_pengembalian)}} </span>
                    </div>
                </div>
                <div class="row col-12 col-lg-12 mb-2">
                    <div class="col-4 col-md-4">
                    <label class=" text-dark">File STS Jaminan</label>
                    </div>
                    <div class="col-1 col-md-1"><span style="float:right">:</span></div>
                    <div class="col-7 col-md-7">
                    <a :href='dataChoice?.file_sts_jaminan' class="fs-7" target="blank">DOKUMEN_STS_JAMINAN.pdf</a>
                    </div>
                </div>
                <div class="row col-12 col-lg-12 mb-2">
                    <div class="col-4 col-md-4">
                    <label class=" text-dark">File Bukti Bayar Jaminan </label> 
                    </div>
                    <div class="col-1 col-md-1"><span style="float:right">:</span></div>
                    <div class="col-7 col-md-7">
                    <a :href='dataChoice?.file_bukti_bayar_jaminan' class="fs-7" target="blank">BUKTI_BAYAR_JAMINAN.pdf</a>
                    </div>
                </div>
                <div class="separator my-2 border-secondary"></div>
                <div class="row col-12 col-lg-12 mb-2">
                    <div class="col-4 col-md-4">
                    <label class="text-danger">Catatan Keterangan Pengembalian</label> 
                    </div>
                    <div class="col-1 col-md-1"><span style="float:right">:</span></div>
                    <div class="col-7 col-md-7"><span>{{ dataChoice.keterangan_pengembalian }}
                    </span>
                    </div>
                </div>
                <div class="row col-12 col-lg-12">
                    <div class="col-4 col-md-4">
                        <label class="text-danger">Tanggal Proses Verifikasi</label>
                    </div>
                    <div class="col-1 col-md-1"><span style="float:right">:</span></div>
                    <div class="col-7 col-md-7">
                    <span class="fs-7">{{moment(dataChoice.tanggal_pengembalian_jaminan).format('DD MMM YYYY HH:MM:SS')}}</span>
                    </div>
                </div>
                <div class="mt-5">
                    <span class="fs-8 text-muted" style="font-weight: normal;">Mohon untuk mengecek kembali data anda, jika ada kesalahan silahkan hubungi kami langsung. terima kasih</span><br>
                </div>
            </div>
        </div>
    </div>

    <!-- <pre>{{ formLabel }} </pre> -->
    <template #footer>
    <div class="dialog-footer d-flex flex-lg-row" style="justify-content:right">
        <el-button @click="popUpDlgDok = false" >Close</el-button>
    </div>
    </template>
</el-dialog>
<!-- end Popup -->
</template>

<script lang="ts">
import dataTemplate from "@/core/data/paket";
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, computed, onMounted,watch } from 'vue';
import { useRoute, useRouter } from "vue-router";
import { parserColumnValue } from "@/core/helpers/parser";
import ApiService from "@/core/services/ApiService";
import Swal from "sweetalert2";
import { ElNotification } from "element-plus";
import { themeMode } from "@/core/helpers/config";
import moment from "moment";


export default defineComponent({
    name: 'pengembalian-dana',
    components: {
    },
    setup() {
        const route = useRoute();
        const router = useRouter();
        const tableData = ref<any>([])
        const dataChoice= ref<any>()
        const activeConfigPage = ref<any>()
        const popUpDlgDok = ref<any>(false)
        const titleDlg = ref<any>('')
        const loadingDataPaket = ref<Boolean>(true)
        const loadingTable = ref<Boolean>(false);

        const searchBy = ref<any>({
          value:'',
          label:''
        })
        const currentPage4 = ref(1)
        const pageSize4 = ref(5)
        const background = ref(true)

        const textpagination = ref()
        const totalPagination = ref<number>(0)
        const payloads = ref<any>({
            "filter_fields" : [
            ],
            "page": 1,                    // optional, default: 1
            "item_per_page": 10,          // optional, default: 10
            "sort_by": "created_at",      // optional, default: "created_at"
            "sort": "DESC",                // optional, default: "ASC"
            "search": null,               // optional, default: null
            "search_by": null,            // optional, default: null

        });

        const optionsSelectCari = ref<any>(
          [
            {
              value: 'nama_paket',
              label: 'Nama Paket',
            },
            {
              value: 'deskripsi',
              label: 'Deskripsi',
            },
          ]
        )
      
        onMounted(() => {
            // getTableData()
            // if(tableData.value.length > 0){
            loadingDataPaket.value = false
            // }
        });
        

        /* Get Data */
        
        const getTableData = () => {
            let data = payloads.value
            setTimeout(() => {
                // console.log(payloads.value)
                ApiService.post('/mitra/pengembalian-dana/get-data', data ).
                then((resp) => {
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
                            tableData.value = resp.data.data,

                            textpagination.value = 'Menampilkan ' + resp.data.record_information.record_shown + ' dari ' + resp.data.record_information.record_total + ' total data'
                            totalPagination.value = resp.data.record_information.record_total
                            resApi = {
                                data: resp.data.data,
                                message: 'Data Ditemukan',
                                status : resp.status
                            };  
                        }
                    } 
                    else {
                        resApi = {
                            data: {},
                            message: 'Data Tidak Ditemukan',
                            status : 404
                        }
                    }
                }).catch((err) => {
                })
            }, 500);
        };


        watch(
            () => loadingDataPaket.value,
            () => {
                console.log(tableData.value)
                getTableData();
                // console.log(loadingDataPaket.value)
            },
            { deep: true } // Enable deep watch
        );

     const handleSizeChange = async(val: number) => {
        //  console.log(`${val} items per page`)
        //  loading.value = true
         // console.log(`current page: ${val}`)
         getTableData();
     }
 
     const handleCurrentChange = async(val: number) => {
        getTableData();
     }
     const handleEnterSearch = async() => {
        loadingDataPaket.value = true
        loadingTable.value = false
       if(searchBy.value.label){
         payloads.value.search = searchBy.value.value
         payloads.value.search_by = searchBy.value.label
 
         getTableData();
         loadingDataPaket.value = false
       }
       else{
         // document.getElementById('myInput').focus();
         loadingDataPaket.value = false
         ElNotification({ title: 'Attention', message: 'Silahkan pilih pencarian', type: 'warning', duration: 1500, })
         
       }
        
     }
     
    const convertTime = (date) => {
      const formattedDate = moment(date).format('DD MMM YYYY');
      return formattedDate
    }

    const changeStatus = (val) => {
        var div = document.createElement(`div`);
        // console.log(val)
        if(val.status_pengembalian === 'REJECTED'){
            // return div.innerHTML = `<button class="btn btn-success btn-sm">Selesai Proses Pengembalian </button>`;
            return div.innerHTML = `<button class="btn btn-sm btn-danger btn-group text-nowrap" ><i class="bi bi-eye"></i>Lihat Keterangan</button><br>`;
        }
        else if(val.status_pengembalian === 'PAID'){
            return div.innerHTML = `<button class="btn btn-sm btn-success btn-group text-nowrap" '><i class="bi bi-folder"></i>Lihat Dokumen </button><br>`;
        }
        else if(val.status_pengembalian === 'PENDING'){
            return div.innerHTML = `<a class="badge badge-light-info">-</a>`;
        }
        else if(val.status_pengembalian === 'PENDING'){
            return div.innerHTML = `<a class="badge badge-light-primary">Menunggu</a>`;
        }
        else{

        }
    }
    const showPopupDlg= (val) => {
        // console.log(val)

        if(val.status_pengembalian === 'pengembalian'){
            titleDlg.value = 'Dokumen Pengembalian'
        }
        else if(val.status_pengembalian === 'tanpa_pengembalian'){
            titleDlg.value = 'Data Keterangan Tanpa Pengembalian'
        }
        dataChoice.value = val
        popUpDlgDok.value = true
    }

    const changeStatusButton = (val) => {
        var div = document.createElement(`div`);
        if(val.status_pengembalian === 'PAID'){
            return div.innerHTML = `<a class="badge badge-light-success text-warp">Selesai Proses Pengembalian</a>`;
            // return div.innerHTML = `<button class="btn btn-success btn-sm">Selesai Proses Pengembalian`;
             
        }
        else if(val.status_pengembalian === 'REJECTED'){
            return div.innerHTML = `<a class="badge badge-light-danger text-warp">Tanpa Pengembalian</a>`;
             
        }
        else if(val.status_pengembalian === 'PENDING'){
            return div.innerHTML = `<a class="badge badge-light-info">Menunggu Proses Pengembalian</a>`;
        }
        else if(val.status_pengembalian === 'PENDING'){
            return div.innerHTML = `<a class="badge badge-light-primary">Menunggu Pemenang Pertama Batal</a>`;
        }
    }
    
 
      
    return {
            route,
            tableData,
            payloads,
            activeConfigPage,
            getAssetPath,
            parserColumnValue,
            changeStatus,
            loadingTable,
            loadingDataPaket,
            pageSize4,
            currentPage4,
            textpagination,
            totalPagination,
            background,
            themeMode,
            handleSizeChange,
            handleCurrentChange,
            convertTime,
            searchBy,
            handleEnterSearch,
            optionsSelectCari,
            changeStatusButton,
            popUpDlgDok,
            dataChoice,
            moment,
            titleDlg,
            showPopupDlg
        }
    }
})
</script>

<style>

        .loading-screen {
            position: absolute;
            width: 100%;
            height: 100%;
            background-color: #333;
            margin-top: 120px;
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .blink {
            animation: blink 2s infinite;
        }

        @keyframes blink {
            0%, 100% {
                opacity: 1;
            }

            50% {
                opacity: 0;
            }
        }

        .loading-dots {
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .dot {
            width: 10px;
            height: 10px;
            margin: 0 5px;
            background-color: #3498db;
            border-radius: 50%;
            animation: blink 1.5s infinite;
        }

        .dot:nth-child(1) {
            animation-delay: 0.3s;
        }
        .dot:nth-child(2) {
            animation-delay: 0.6s;
        }
        .dot:nth-child(3) {
            animation-delay: 0.12s;
        }
        .no-data-container {
            text-align: center;
            /* background-color: #fff; */
            padding: 40px;
            border-radius: 8px;
            /* box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); */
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

        .d-flex {
            align-items: stretch; /* Stretch content to fit the height of the parent */
        }

        /* Remove fixed height for auto-adjustment */
        .h-auto {
            height: auto !important; /* Let the content determine the height */
        }

        .ellipsis-text {
            cursor: pointer;
            display: -webkit-box; /* Required for line clamping */
            -webkit-line-clamp: 2; /* Number of lines to show */
            -webkit-box-orient: vertical; /* Orientation of the box */
            overflow: hidden; /* Hide overflowing text */
            text-overflow: ellipsis; /* Add ellipsis */
            min-width: 300px; /* Set a fixed width */
        }
        .hover-effect {
            text-decoration: none;
            color: inherit;
            transition: color 0.3s ease, text-decoration 0.3s ease;
        }
        .hover-effect:hover {
            color: #007BFF; /* Change the color on hover */
            text-decoration: underline; /* Add underline on hover */
        }
</style>