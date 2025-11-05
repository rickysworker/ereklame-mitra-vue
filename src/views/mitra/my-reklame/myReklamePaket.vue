<template>
    <div class="animated mb-5" >
        <div v-if="loadMenuConfig" class="card p-2 d-flex flex-column flex-lg-row gap-2">
            <div class="d-flex flex-column flex-lg-row-auto w-100 w-lg-350px">
                <div class="card border border-gray-300" >
                    <div class="card-body p-0">
                        <div  class="mx-2 my-4 pt-2 position-relative z-index-1" >
                            <template v-for="(menu, i) in configMenu" :key="i" >
                                <div class="d-flex mb-2 p-2 align-items-top cursor-pointer bg-hover-light-primary"
                                    :class="[classMenu(menu), { 'border-bottom': (configMenu.length == i + 1) ? false : true }]"
                                    @click="switchConfigMenu(menu)">
                                    <!-- <pre>{{configMenus}}</pre> -->
                                    <div class="symbol symbol-40px me-6">
                                        <span class="symbol-label bg-light-primary">
                                            <el-badge v-if="menu.count_paket > 0" :value="checkCountPaket(menu.count_paket)" :max="99" type="danger" >
                                                <span class="svg-icon svg-icon-2x">
                                                    <i class="bi fs-2 text-dark bi-easel2" ></i>
                                                </span>
                                            </el-badge>
                                            <el-badge v-else >
                                                <span class="svg-icon svg-icon-2x">
                                                    <i class="bi fs-2 text-dark bi-easel2" ></i>
                                                </span>
                                            </el-badge>
                                        </span>
                                    </div>
                                    <div class="d-flex flex-column">
                                        <div class="d-flex align-items-top">
                                            <div>
                                                <span class="fs-5">{{ menu.nama }}</span>
                                            </div>
                                        </div>
                                        <span class="fs-8 text-muted text-truncated">{{ menu.deskripsi_timeline.slice(0,100) }}.. <a class="text-hover" :title="menu.deskripsi_timeline ">(show)</a></span>
                                    </div>
                                </div>
                            </template>

                        </div>
                    </div>
                </div>
                
            </div>
            
            <div  class="card flex-column flex-lg-row-fluid flex-lg-row-auto w-100 " style="" >
                <template v-if="activeConfigPage.kode " >
                    <div class="animated card border border-gray-300 min-h-500px overflow-auto" style="background-color: lavender;position: sticky;top: 80px;max-height: 100vh;">
                        <div class="card-header p-5">
                            <div class="card-title fw-bold">
                                {{ activeConfigPage.nama }}
                            </div>
                        </div>
                        <div class="card-body p-5">
                            <div class="d-flex gap-2 overflow-auto">
                                <div class="d-flex align-items-center position-relative w-100 ">
                                    <span class="svg-icon svg-icon-1 position-absolute ms-6">
                                        <i class="bi bi-search fs-2"></i>
                                    </span>
                                    <input type="text" v-model="searchQuery" @keyup.enter="doSearchTimeline()"
                                        class="form-control w-100 ps-15" placeholder="Ketikan nama timeline kemudian tekan enter untuk pencarian" />
                                </div>
                                <div>
                                    <el-tooltip content="Filter Pencarian" placement="top">
                                        <div class="btn btn-icon btn-light-info btn-lg" @click="popupDialogFilter = true">
                                            <i class="bi bi-funnel fs-3"></i>
                                        </div>
                                    </el-tooltip>
                                </div>
                            </div>
                            <div v-loading="loadingTable" style="min-height: 150px;">
                                <div v-if="tableData.length > 0">
                                    <template v-for="(item, i) in tableData" :key="i">
                                        <!-- <pre>{{ item }}</pre> -->
                                        <div v-if='item.label != "direct_procurement"' class="animated card border border-gray-300 my-5">
                                            <div class="card-body p-5">
                                                <div class="row">
                                                    <div class="col-12 col-md-4">
                                                        <div class="mb-5 h-100 w-100 bgi-no-repeat bgi-size-cover bgi-position-x-center bgi-position-y-bottom"
                                                            :style="{ 'background-image': 'url(' + item.cover + ')', 'background-size': 'cover', 'background-repeat': 'no-repeat', 'border-radius': '10px' }">
                                                            &nbsp;
                                                        </div>
                                                    </div>
                                                    <div class="col-12 col-md-8">
                                                        <div class="mb-2 border-bottom pb-5 d-flex justify-content-between">
                                                            <div class="text-uppercase fs-5 fw-semibold">{{ item.nama_paket
                                                            }}</div>
                                                            <div class="badge badge-light-primary badge-sm">
                                                                <span v-if="item.status_timeline == 'WAIT'" class="text-info"> Mendatang </span>
                                                                <span v-if="item.status_timeline == 'OPEN' " > Berlangsung </span>
                                                                <span v-if="item.status_timeline == 'DONE'" class="text-success"> Berakhir </span>
                                                                <span v-if="item.status_timeline == 'ONHOLD'" class="text-primary"> Menunggu</span>
                                                                <span v-if="item.status_timeline == 'FAIL' || item.status_timeline == 'CANCELD'" class="text-danger"> Tidak Lolos </span>
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div><i class='bi bi-cash fs-6 me-2 text-primary'></i>
                                                                <span class="fw-semibold">Nilai Batas Bawah</span> : {{
                                                                    parserColumnValue('numberNoFractionCurrency', item.nilai_batas_bawah) }}
                                                                    
                                                            </div>
                                                            <div><i class='bi bi-hourglass-split fs-6 me-2 text-danger'></i>
                                                                <span class="fw-semibold">Masa Sewa </span> 
                                                                <span>: {{ item.masa_sewa_tahun }} Tahun </span>
                                                                <span> {{ item.masa_sewa_bulan }} Bulan </span>
                                                                <span> {{ item.masa_sewa_hari }} Hari</span>
                                                            </div>
                                                            <div><i class='bi bi-calendar3 fs-6 me-2 text-success'></i>
                                                                <span class="fw-semibold">Jadwal Pelaksanaan</span> : 
                                                                <span>
                                                                    {{ convertTime(item.start_date) }} - {{ convertTime(item.end_date) }}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="card-footer p-4">
                                                <div class="d-flex flex-md-row justify-content-between">
                                                    <div class="text-start">
                                                        <span v-if="item.is_penunjukkan_langsung ==='1' "  class="badge badge-light-danger text-danger fs-7 mt-2">Penunjukan Langsung</span>
                                                    </div>
                                                    <router-link :to="`/paket-reklame/show/${item.guid_paket}`">
                                                        <button class="btn btn-sm btn-primary align-items-center fw-bold" style="float: right;"><i class="bi bi-eye-fill fs-3 me-1"></i>Lihat Detail</button>
                                                    </router-link>
                                                </div>
                                            </div>
                                        </div>
                                    </template>
                                    <div class="px-1">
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
                                            <img v-if="themeMode == 'light'" :src="getAssetPath('media/illustrations/sigma-1/18.png')" class="w-25"
                                            >
                                            <img v-else :src="getAssetPath('media/illustrations/sigma-1/18-dark.png')" class="w-25"
                                            >
                                            <!-- &#128577; -->
                                        </div>
                                        
                                        <div class="no-data-message" style="color: black;">"Oops, paket belum tersedia!" </div>
                                        <div class="no-data-description"  style="color: black;">"Mungkin karena belum ada paket baru atau paket saat ini masih berlangsung."</div>
                                        <div class="no-data-description"  style="color: black;">"Jangan khawatir, coba cek kembali nanti atau hubungi kami untuk informasi lebih lanjut."</div>
                                    </div>
                                </div>
                                
                            </div>

                        </div>
                    </div>
                </template>
            </div>
        </div>

        <div v-else class="center">
            <div class="loading-screen gap-2">
                <h1 class="text-muted">Sedang Memuat</h1>
                <div class="spinner"></div>
                <div class="loading-dots">
                    <div class="dot"></div>
                    <div class="dot"></div>
                    <div class="dot"></div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Pop Up Filter -->
    <el-dialog v-model="popupDialogFilter" title="Filter" class="fw-bolder" top="7vh" width="50%" :close-on-click-modal=true >
      <div class="p-5 border-top border-bottom border-secondary">
        <div>
            <label class="col-3"> Status </label>
            <label class="col-1"> : </label>
            <el-radio-group v-model="statusRadio" class="col-3">
                <el-radio label="WAIT" size="small">Menunggu</el-radio>
                <el-radio label="OPEN" size="small">Berlangsung</el-radio>
                <el-radio label="FAIL" size="small">Tidak Lolos</el-radio>
                <el-radio label="SKIP" size="small">Di Lewati</el-radio>
                <el-radio label="ONHOLD" size="small">Di Tangguhkan</el-radio>
            </el-radio-group>
        </div>
      </div>

        <!-- <pre>{{ formLabel }} </pre> -->
      <template #footer>
        <div class="dialog-footer d-flex flex-lg-row justify-content-between" style="justify-content:right">
          <el-button @click="closeFilter" class="badge badge-light-secondary text-dark" >Close & Reset</el-button>
          <el-button @click="clickFilter" class="badge badge-light-info" >Apply</el-button>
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
    name: 'mitra-package-list',
    components: {
    },
    setup() {
        const route = useRoute();
        const router = useRouter();
        const cfgMenus = ref<any>(router.currentRoute.value.query.cfgMenu)
        const configMenu = ref<any>()
        const activeConfigPage = ref<any>()
        const loadMenuConfig = ref<Boolean>(false)
        const codeTL = ref(cfgMenus.value ? cfgMenus.value : '')
        const tableData = ref<any>([{}])
        const loadingTable = ref<Boolean>(false);
        const dlgFilterVisible = ref<Boolean>(false);
        const formFilter = ref<any>({});
        const data = dataTemplate
        const recordInfo = ref<any>({});

        const currentPage4 = ref(1)
        const pageSize4 = ref(5)
        const background = ref(true)
        const popupDialogFilter = ref(false)
        const statusRadio = ref<any>('0');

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
            "sort_by" : "created_at",
            "sort" : "DESC"
        });
        const searchQuery = ref('');

        onMounted(() => {
            ApiService.post('/config/timeline/dataset', { }).then((resp) => {
                // console.log('timeline',resp.data.data)
                if (resp.status === 200) {
                    configMenu.value = resp.data.data
                    configMenu.value.splice(0,1)
                    // console.log(configMenu.value)
                    if(cfgMenus.value){
                        let data = configMenu.value.find(menu => menu.kode === cfgMenus.value);
                        // console.log(data)
                        if(data){
                            activeConfigPage.value = data
                        }
                        else{   
                            activeConfigPage.value = configMenu.value[0]
                        }
                    }
                    loadMenuConfig.value = true

                    getTableData();
                }
                else {
                    ElNotification({ title: 'Error', message: resp.data.massage, type: 'error', duration: 1500, })
                }
            }).catch((error) => {
                // console.log('Error:', error);
                  Swal.fire({
                    title: "<strong><u>Error Message</u></strong>",
                    icon: "error",
                    html: `
                     <label>`+ error.response.data.message+`</label>
                     <a>`+ error.response.data.message+`</a>
                    `,
                   });
            })
            
        });
        
        // const tableData = ref<any>([
        //     {
        //         id: 1,
        //         nama_paket: "Paket Reklame",
        //         nilai_batas_bawah: 10000000,
        //         masa_sewa: "1 Tahun 2 Bulan 40 Hari",
        //         deskripsi_paket: "Lorem ipsum dolor sit amet consectetur adipiscing elit fusce eu, himenaeos enim ac maecenas ultrices orci mauris gravida posuere, dictumst taciti varius eros volutpat cursus ridiculus primis. Morbi porttitor condimentum at himenaeos leo neque eu, id dis maecenas vel taciti",
        //         status: "Proses",
        //         timeline: "verifikasi-dokumen-kualifikasi",
        //         timeline_start_date: "2024-01-01",
        //         timeline_end_date: "2024-01-01",
        //     },
        //     {
        //         id: 1,
        //         nama_paket: "Paket Reklame",
        //         nilai_batas_bawah: 10000000,
        //         masa_sewa: "1 Tahun 2 Bulan 40 Hari",
        //         deskripsi_paket: "Lorem ipsum dolor sit amet consectetur adipiscing elit fusce eu, himenaeos enim ac maecenas ultrices orci mauris gravida posuere, dictumst taciti varius eros volutpat cursus ridiculus primis. Morbi porttitor condimentum at himenaeos leo neque eu, id dis maecenas vel taciti",
        //         status: "Proses",
        //         timeline: "verifikasi-dokumen-kualifikasi",
        //         timeline_start_date: "2024-01-01",
        //         timeline_end_date: "2024-01-01",
        //     },
        //     {
        //         id: 1,
        //         nama_paket: "Paket Reklame",
        //         nilai_batas_bawah: 10000000,
        //         masa_sewa: "1 Tahun 2 Bulan 40 Hari",
        //         deskripsi_paket: "Lorem ipsum dolor sit amet consectetur adipiscing elit fusce eu, himenaeos enim ac maecenas ultrices orci mauris gravida posuere, dictumst taciti varius eros volutpat cursus ridiculus primis. Morbi porttitor condimentum at himenaeos leo neque eu, id dis maecenas vel taciti",
        //         status: "Proses",
        //         timeline: "verifikasi-dokumen-kualifikasi",
        //         timeline_start_date: "2024-01-01",
        //         timeline_end_date: "2024-01-01",
        //     },
        //     {
        //         id: 1,
        //         nama_paket: "Paket Reklame",
        //         nilai_batas_bawah: 10000000,
        //         masa_sewa: "1 Tahun 2 Bulan 40 Hari",
        //         deskripsi_paket: "Lorem ipsum dolor sit amet consectetur adipiscing elit fusce eu, himenaeos enim ac maecenas ultrices orci mauris gravida posuere, dictumst taciti varius eros volutpat cursus ridiculus primis. Morbi porttitor condimentum at himenaeos leo neque eu, id dis maecenas vel taciti",
        //         status: "Proses",
        //         timeline: "verifikasi-dokumen-kualifikasi",
        //         timeline_start_date: "2024-01-01",
        //         timeline_end_date: "2024-01-01",
        //     }
        // ]);
        const switchConfigMenu = (menu) => {
            router.push({ path: `/my-reklame`, query: { cfgMenu: menu.kode } });
            activeConfigPage.value = menu;
            let datapush = [{}]
            payloads.value.kode = menu.kode
            getTableData();
        }
        const classMenu = (menu) => {
            let cls = '';
            if (menu.kode == route.query.cfgMenu) {
                cls += 'cursor-pointer text-primary rounded bg-hover-light-primary fw-bold'
            }
            return cls;
        }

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
                            // console.log(resp.data.data)
                            tableData.value = resp.data.data,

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


        watch(() => codeTL.value,
            () => {
                getTableData();
            },
            { deep: true } // Enable deep watch
        );

     const handleSizeChange = async(val: number) => {
         getTableData();
     }
 
     const handleCurrentChange = async(val: number) => {
        getTableData();
     }
    const convertTime = (date) => {
      const formattedDate = moment(date).format('DD MMM YYYY');
      return formattedDate
    }
    
    const checkCountPaket = (data) => {
      const item = data > 0 ? data : ''
      return item
    }
 
    const doSearchTimeline = () => {   
        // if(searchQuery.value){
            payloads.value.search = searchQuery.value
            getTableData()
        // }
        // let data = tableData.value.filter(item => item?.nama_paket.toLowerCase().includes(searchQuery.value.toLowerCase()));
    };
    
    const closeFilter = () => {
        popupDialogFilter.value = false
        statusRadio.value = ''
            payloads.value.filter_fields = []

        setTimeout(()=>{
            getTableData()
        },500)
    }

    const clickFilter = () => {
        // if( statusRadio.value === '3'){
        //     payloads.value.filter_fields = [{
        //         "field_name": "b.ref_status",
        //         "operator": "in",
        //         "value": ['3','5']
        //     }]
        // }
        // else{
            payloads.value.filter_fields = [{
                "field_name": "b.ref_status",
                "operator": "=",
                "value": statusRadio.value
            }]
            console.log(payloads.value.filter_fields)
        // }
        getTableData()
        popupDialogFilter.value = false

    }
    
        return {
            codeTL,
            route,
            configMenu,
            payloads,
            switchConfigMenu,
            checkCountPaket,
            activeConfigPage,
            classMenu,
            getAssetPath,
            parserColumnValue,
            loadingTable,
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
            searchQuery,
            doSearchTimeline,
            closeFilter,
            popupDialogFilter,
            statusRadio,
            clickFilter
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