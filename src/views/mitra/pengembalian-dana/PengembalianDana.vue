<template>
    <div class="animated mb-5">
        <div v-loading="loadMenuConfig" class="d-flex flex-column gap-2">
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
                        <div  v-if="loadingDataPaket">
                            <template v-for="(menu, i) in configMenu" :key="i">
                                <div class="animated card border border-gray-300 my-4">
                                    <div class="d-flex mb-2 p-2 align-items-top">
                                        <!-- <pre>{{configMenus}}</pre> -->
                                        
                                        <div class="d-flex w-150px">
                                            <img :src="menu.cover?.[0].url" class="w-100 position-center">
                                        </div>
                                        <div class="d-flex flex-lg-row justify-content-between w-100">
                                            <div class="d-flex flex-column w-100 mx-2">
                                                <div class="d-flex flex-lg-row justify-content-between">
                                                    <div class="mt-3">
                                                        <h2 class="fw-bolder">{{ menu.nama_paket }}</h2>
                                                        <span class="fs-8 badge badge-light-danger">{{ menu.masa_sewa }}</span>
                                                    </div>
                                                    <div class="mt-3">  
                                                    </div>
                                                    <div class="mt-3">
                                                        <span v-html="changeStatus(menu.status)" style="margin-right: 5px;">
                                                        </span>
                                                    </div>
                                                </div>
                                                <div class="separator my-2 border-secondary"></div>
                                                <span class="fs-8 text-muted text-truncated">Deskripsi</span>
                                                <div>  
                                                    <span class="fs-8 ">{{ menu.deskripsi_paket }}</span>
                                                </div>
                                            </div>
                                            <div class="d-flex flex-column border border-left-2 border-top-0 border-right-0 border-bottom-0 border-color-black gap-1 w-lg-300px" >
                                                <div class="mt-5 w-100">
                                                    <div class="text-center w-100">Nominal Pengembalian</div>
                                                    <div class="text-center w-100 my-1"><span class="fw-bolder fs-5 text-danger">{{ parserColumnValue('numberNoFractionCurrency', menu.nilai_batas_bawah) }}</span></div>

                                                    <div class="text-center w-100"><span class="text-muted fs-8">Periode Pengembalian</span></div>
                                                    <div class="text-center w-100 my-1 "><span class="fw-bolder fs-7 badge badge-light-danger">{{ convertTime(menu.timeline_start_date) }} - {{ convertTime(menu.timeline_end_date) }}</span></div>
                                                    <div class="text-center w-100 my-2" >
                                                        
                                                            <span v-html="changeStatusButton(menu.status)" style="margin-right: 5px;">
                                                            </span>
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
                        <div v-else>
                            <div class="no-data-container">
                                    <div class="no-data-icon">
                                        <img v-if="themeMode == 'light'" :src="getAssetPath('media/illustrations/sigma-1/18.png')" class="w-50"
                                        >
                                        <img v-else :src="getAssetPath('media/illustrations/sigma-1/18-dark.png')" class="w-50"
                                        >
                                        <!-- &#128577; -->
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
        const cfgMenus = ref<any>(router.currentRoute.value.query.cfgMenu)
        const configMenu = ref<any>()
        const activeConfigPage = ref<any>()
        const loadingDataPaket = ref<Boolean>(true)
        const loadMenuConfig = ref<Boolean>(false)
        const codeTL = ref(cfgMenus.value ? cfgMenus.value : '')
        // const tableData = ref<any>([{}])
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
            "kode": codeTL.value,
            "search": null,
            "search_by" : "nama_paket",
            "item_per_page": pageSize4.value,
            "page" : currentPage4.value,
            "filter_fields" : [
            ],
            "sort_by" : "kode",
            "sort" : "ASC"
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
        const tableData = ref<any>([
            {
                id: 1,
                nama_paket: "Paket Reklame",
                nilai_batas_bawah: 10000000,
                masa_sewa: "1 Tahun 2 Bulan 40 Hari",
                deskripsi_paket: "Lorem ipsum dolor sit amet consectetur adipiscing elit fusce eu, himenaeos enim ac maecenas ultrices orci mauris gravida posuere, dictumst taciti varius eros volutpat cursus ridiculus primis. Morbi porttitor condimentum at himenaeos leo neque eu, id dis maecenas vel taciti",
                status: "Proses",
                timeline: "verifikasi-dokumen-kualifikasi",
                timeline_start_date: "2024-09-01",
                timeline_end_date: "2024-10-20",
                cover:[{
                    url:getAssetPath('/media/illustrations/sigma-1/2.png')
                }]
            },
            {
                id: 1,
                nama_paket: "Paket Testing ",
                nilai_batas_bawah: 32000000,
                masa_sewa: "1 Tahun 2 Bulan 40 Hari",
                deskripsi_paket: "Lorem ipsum dolor sit amet consectetur adipiscing elit fusce eu, himenaeos enim ac maecenas ultrices orci mauris gravida posuere, dictumst taciti varius eros volutpat cursus ridiculus primis. Morbi porttitor condimentum at himenaeos leo neque eu, id dis maecenas vel taciti",
                status: "done",
                timeline: "verifikasi-dokumen-kualifikasi",
                timeline_start_date: "2024-09-30",
                timeline_end_date: "2024-10-20",
                cover:[{
                    url:getAssetPath('/media/illustrations/sigma-1/3.png')
                }]
            },
            {
                id: 1,
                nama_paket: "Paket Jalan Soedrajat",
                nilai_batas_bawah: 20400000,
                masa_sewa: "1 Tahun 2 Bulan 40 Hari",
                deskripsi_paket: "Lorem ipsum dolor sit amet consectetur adipiscing elit fusce eu, himenaeos enim ac maecenas ultrices orci mauris gravida posuere, dictumst taciti varius eros volutpat cursus ridiculus primis. Morbi porttitor condimentum at himenaeos leo neque eu, id dis maecenas vel taciti",
                status: "wait",
                timeline: "verifikasi-dokumen-kualifikasi",
                timeline_start_date: "2024-09-30",
                timeline_end_date: "2024-10-21",
                cover:[{
                    url:getAssetPath('/media/illustrations/sigma-1/1.png')
                }]
            },
            {
                id: 1,
                nama_paket: "Paket Teuku Umar",
                nilai_batas_bawah: 12000000,
                masa_sewa: "1 Tahun 2 Bulan 40 Hari",
                deskripsi_paket: "Lorem ipsum dolor sit amet consectetur adipiscing elit fusce eu, himenaeos enim ac maecenas ultrices orci mauris gravida posuere, dictumst taciti varius eros volutpat cursus ridiculus primis. Morbi porttitor condimentum at himenaeos leo neque eu, id dis maecenas vel taciti",
                status: "Proses",
                timeline: "verifikasi-dokumen-kualifikasi",
                timeline_start_date: "2024-09-30",
                timeline_end_date: "2024-10-11",
                cover:[{
                    url:getAssetPath('/media/illustrations/sigma-1/6.png')
                }]
            }
        ]);
        onMounted(() => {

            // ApiService.post('/config/timeline/dataset', { }).then((resp) => {
            //     // console.log('timeline',resp.data.data)
            //     if (resp.status === 200) {
            //         configMenu.value = resp.data.data
            //         configMenu.value.splice(0,1)
            //         // console.log(configMenu.value)
            //         if(cfgMenus.value){
            //             let data = configMenu.value.find(menu => menu.kode === cfgMenus.value);
            //             // console.log(data)
            //             if(data){
            //                 activeConfigPage.value = data
            //             }
            //             else{   
            //                 activeConfigPage.value = configMenu.value[0]
            //             }
            //         }
            //         loadMenuConfig.value = true

            //         getTableData();
            //     }
            //     else {
            //         ElNotification({ title: 'Error', message: resp.data.massage, type: 'error', duration: 1500, })
            //         loadMenuConfig.value = true
            //     }
            // }).catch((error) => {
            //         loadMenuConfig.value = true
            //     // console.log('Error:', error);
            //       Swal.fire({
            //         title: "<strong><u>Error Message</u></strong>",
            //         icon: "error",
            //         html: `
            //          <label>`+ error.response.data.message+`</label>
            //          <a>`+ error.response.data.message+`</a>
            //         `,
            //        });
            // })

            if(tableData.value.length > 0){
                loadingDataPaket.value = true
                console.log(loadMenuConfig.value)
            }
            else{
                loadingDataPaket.value = false
            }
            
            configMenu.value = tableData.value
        });
        

        /* Get Data */
        
        const getTableData = () => {
            // tableData.value = [];
            let data = payloads.value
            loadingTable.value = true;
            setTimeout(() => {
                // console.log(payloads.value)
                ApiService.post('/mitra/getPaketByKdTimeline', data ).then((resp) => {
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
                            // console.log(tableData.value)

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

                    loadingTable.value = false;
                }).catch((err) => {

                    loadingTable.value = false;
                })
            }, 500);
        };


        watch(
            () => codeTL.value,
            () => {
                getTableData();
                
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
        getTableData();
     }
     
    const convertTime = (date) => {
      const formattedDate = moment(date).format('DD MMM YYYY');
      return formattedDate
    }

    const changeStatus = (val) => {
        var div = document.createElement(`div`);
        if(val === 'done'){
            return div.innerHTML = `<a class="badge badge-light-success">Berakhir</a>`;
             
        }
        if(val === 'wait'){
            return div.innerHTML = `<a class="badge badge-light-info">Menunggu</a>`;
             
        }
        else{
            return div.innerHTML = `<a class="badge badge-light-primary">Berlangsung</a>`;
        }
    }
    const changeStatusButton = (val) => {
        var div = document.createElement(`div`);
        if(val === 'done'){
            return div.innerHTML = `<button class="btn btn-success btn-sm">
                                    <i class="bi fs-3 me-3  bi-wallet2" ></i>Dokumen Pengembalian </button>`;
             
        }
        if(val === 'wait'){
            return div.innerHTML = `<a class="badge badge-light-info text-warp">-</a>`;
             
        }
        else{
            return div.innerHTML = `<a class="badge badge-light-primary">Sedang dalam proses</a>`;
        }
    }
    
 
      
        return {
            codeTL,
            route,
            configMenu,
            payloads,
            activeConfigPage,
            getAssetPath,
            parserColumnValue,
            changeStatus,
            loadingTable,
            loadingDataPaket,
            tableData,
            loadMenuConfig,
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
            changeStatusButton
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



</style>