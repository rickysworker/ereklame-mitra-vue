<template>
    <div class="animated mb-5">
        <div class="d-flex flex-column flex-xl-row gap-2">
            <div class="flex-column flex-lg-row-auto w-100 w-xl-350px">
                <div class="card border border-gray-300">
                    <div class="card-body p-0">
                        <div class="mx-2 my-4 pt-2 position-relative z-index-1">
                            <template v-for="(menu, i) in configMenu" :key="i">
                                <div class="d-flex mb-2 p-2 align-items-top cursor-pointer bg-hover-light-primary"
                                    :class="[classMenu(menu), { 'border-bottom': (configMenu.length == i + 1) ? false : true }]"
                                    @click="switchConfigMenu(menu)">
                                    <div class="symbol symbol-40px me-6">
                                        <span class="symbol-label bg-light-primary">
                                            <el-badge :value="menu.jumlah" :max="99" type="danger"
                                                :hidden="(menu.jumlah == 0)">
                                                <span class="svg-icon svg-icon-2x">
                                                    <i class="bi fs-2 text-dark" :class="menu.bIcon"></i>
                                                </span>
                                            </el-badge>
                                        </span>
                                    </div>
                                    <div class="d-flex flex-column">
                                        <div class="d-flex align-items-top">
                                            <div>
                                                <span class="fs-5">{{ menu.title }}</span>
                                            </div>
                                        </div>
                                        <span class="fs-8 text-muted">{{ menu.desc }}</span>
                                    </div>
                                </div>
                            </template>

                        </div>
                    </div>
                </div>
                
            </div>
            <div class="d-flex flex-column flex-xl-row-fluid ">
                <template v-if="activeConfigPage.id ">
                    <div class="animated card border border-gray-300 min-h-500px">
                        <div class="card-header p-5">
                            <div class="card-title fw-bold">
                                {{ activeConfigPage.title }}
                            </div>
                        </div>
                        <div class="card-body p-5">
                            <div class="d-flex gap-2 overflow-auto">
                                <div class="d-flex align-items-center position-relative w-100">
                                    <span class="svg-icon svg-icon-1 position-absolute ms-6">
                                        <i class="bi bi-search fs-2"></i>
                                    </span>
                                    <input type="text"
                                        class="form-control form-control-lg form-control-solid min-w-100px w-100 ps-15"
                                        placeholder="Ketikan kata kunci pencarian, kemudian tekan 'enter' ..." />
                                </div>
                                <div>
                                    <el-tooltip content="Filter Pencarian" placement="top">
                                        <div class="btn btn-icon btn-light-info btn-lg">
                                            <i class="bi bi-funnel fs-3"></i>
                                        </div>
                                    </el-tooltip>
                                </div>
                            </div>
                            <div v-loading="loadingTable" style="min-height: 150px;">
                                <template v-for="(item, i) in tableData" :key="i">
                                    <div>
                                        <div class="animated card border border-gray-300 my-5">
                                            <div class="card-body p-5">
                                                <div class="row">
                                                    <div class="col-12 col-md-4">
                                                        <div class="mb-5 h-100 w-100 bgi-no-repeat bgi-size-cover bgi-position-x-center bgi-position-y-bottom"
                                                            :style="{ 'background-image': 'url(' + item.carousel_img?.[0].path + ')', 'background-size': 'cover', 'background-repeat': 'no-repeat', 'border-radius': '10px' }">
                                                            &nbsp;
                                                        </div>
                                                    </div>
                                                    <div class="col-12 col-md-8">
                                                        <div class="mb-2 border-bottom pb-5 d-flex justify-content-between">
                                                            <div class="text-uppercase fs-5 fw-semibold">{{ item.nama_paket
                                                            }}</div>
                                                            <div class="badge badge-light-primary badge-sm">
                                                                <span v-for="(data, index) in item.timeline" :key="data">
                                                                    <span v-if="data.code === item.timeline_process">
                                                                        <span v-if="data.status == 'Open' && new Date(data.start_date) >= new Date()" class="text-info"> Mendatang </span>
                                                                        <span v-if="data.status == 'Open' && new Date(data.start_date) <= new Date()" > Berlangsung </span>
                                                                        <span v-if="data.status == 'Done'" class="text-success"> Berakhir </span>
                                                                        <span v-if="data.status == 'Fail'" class="text-danger"> Tidak Lolos </span>
                                                                    </span>
                                                                </span>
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
                                                                <span v-for="(data, index) in item.timeline" :key="data">
                                                                    <span v-if="data.code === item.timeline_process">
                                                                        {{ data.start_date }} - {{ data.end_date }}
                                                                    </span>
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="card-footer p-4">
                                                <router-link :to="`/paket-reklame/show/${item.uuid}`">
                                                    <button class="btn btn-sm btn-primary align-items-center fw-bold" style="float: right;"><i class="bi bi-eye-fill fs-3 me-1"></i>Lihat Detail</button>
                                                </router-link>
                                            </div>
                                        </div>
                                    </div>
                                </template>
                                <div v-if="tableData.length > 0" class="px-1">
                                    <el-pagination :page-sizes="[5, 10, 50, 100, 200, 500]" :small="false"
                                        layout="total, prev, pager, next, sizes" :total="400" />
                                </div>
                            </div>

                        </div>
                    </div>
                </template>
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


export default defineComponent({
    name: 'mitra-package-list',
    components: {
    },
    setup() {
        const route = useRoute();
        const router = useRouter();
        const cfgMenus = ref<any>(router.currentRoute.value.query.cfgMenu)
        const configMenu = [
            {
                id: "verif-dok-kualif",
                bIcon: "bi-easel2",
                title: "Verifikasi Dokumen Kualifikasi",
                desc: "JAMC melakukan verifikasi dokumen setiap mitra yang mengikuti paket reklame, apakah sesuai atau tidak sesuai. ",
                jumlah: 2,
            },
            {
                id: "pengumuman-hasil-kualif",
                bIcon: "bi-easel2",
                title: "Pengumuman Hasil Verifikasi",
                desc: "JAMC mengumumkan hasil verifikasi dokumen persyaratan administrasi",
                jumlah: 3,
            },
            {
                id: "aanwijzing",
                bIcon: "bi-easel2",
                title: "Aanwijzing",
                desc: "JAMC dan Mitra melakukan tahap Anwijzing secara online",
                jumlah: 3,
            },
            {
                id: "tinjau-kondisi-existing",
                bIcon: "bi-easel2",
                title: "Peninjauan Kondisi Existing",
                desc: "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Peninjauan dilakukan oleh JAMC dan Mitra",
                jumlah: 3,
            },
            {
                id: "pembayaran-jaminan",
                bIcon: "bi-easel2",
                title: "Pembayaran Uang Jaminan",
                desc: "Mitra melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
                jumlah: 3,
            },
            {
                id: "verif-pembayaran-jaminan",
                bIcon: "bi-easel2",
                title: "Verifikasi Pembayaran Uang Jaminan",
                desc: "JAMC melakukan verifikasi jaminan setiap mitra",
                jumlah: 3,
            },
            {
                id: "pengumuman-mitra-tahap-penawaran",
                bIcon: "bi-easel2",
                title: "Pengumuman Mitra Tahap Penawaran",
                desc: "JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
                jumlah: 4,
            },
            {
                id: "pengembalian-uang-jaminan-penawaran",
                bIcon: "bi-easel2",
                title: "Pengembalian Uang Jaminan Penawaran",
                desc: "JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi",
                jumlah: 3,
            },
            
            {
                id: "submit-dokumen-penawaran",
                bIcon: "bi-easel2",
                title: "Penyampaian Dokumen Penawaran",
                desc: "Mitra menginput nilai penawaran harga sewa titik reklame dan menyampaikan dokumen penawaran",
                jumlah: 3,
            },
            {
                id: "open-dokumen-penawaran",
                bIcon: "bi-easel2",
                title: "Verifikasi Dokumen Penawaran",
                desc: "JAMC melakukan verifikasi dokumen penawaran harga sewa titik reklame",
                jumlah: 3,
            },
            
            {
                id: "penetapan-mitra-pemenang",
                bIcon: "bi-easel2",
                title: "Penetapan Mitra Pemenang",
                desc: "Proses verifikasi oleh kasatpel, kepala JAMC, dan Kepala BPAD untuk menetapkan mitra pemenang",
                jumlah: 4,
            },
            {
                id: "pengembalian-uang-jaminan",
                bIcon: "bi-easel2",
                title: "Pengembalian Uang Jaminan",
                desc: "JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi.",
                jumlah: 3,
            },
            {
                id: "pelunasan",
                bIcon: "bi-easel2",
                title: "Pembayaran Uang Pelunasan",
                desc: "Mitra melakukan pembayaran uang pelunasan uang sewa titik reklame dan melakukan upload Bukti Bayar",
                jumlah: 3,
            },
            
            {
                id: "verif-pelunasan",
                bIcon: "bi-easel2",
                title: "Verifikasi Uang Pelunasan",
                desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit velit varius rhoncus",
                jumlah: 3,
            },
            {
                id: "penandatanganan-pks",
                bIcon: "bi-easel2",
                title: "Penandatanganan PKS",
                desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit velit varius rhoncus",
                jumlah: 3,
            },
        ];
        const activeConfigPage = ref<any>(configMenu[0])

        onMounted(() => {
            let datapush = [{}]
            let data = router.currentRoute.value.query.cfgMenu
            // console.log(router.currentRoute.value)
            if(!data){
                for(let item of dataTemplate){
                    if(item.timeline_process === 'verif-dok-kualif'){
                        for(let data of item.timeline){
                            if(data.code === 'verif-dok-kualif'  
                            // && ( new Date() <= new Date(data.end_date) )
                            ){
                                datapush.push(item)
                            }
                        }
                    }
                }
                switchConfigMenu(configMenu[0])
            }
            else{
                for(let item of configMenu){
                    if(item.id === data){
                        switchConfigMenu(item)
                    }
                }
                for(let item of dataTemplate){
                    if(item.timeline_process === data){
                        for(let data2 of item.timeline){
                            if(data2.code === data  
                            // && ( new Date() <= new Date(data2.end_date) )
                            ){
                                datapush.push(item)
                            }
                        }
                    }
                }
            }
            
            // console.log(data)
            datapush.splice(0,1)
            // console.log(datapush)
            tableData.value = datapush
            
        });
        
        const tableData = ref<any>([{}])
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
            router.push({ path: `/my-reklame`, query: { cfgMenu: menu.id } });
            activeConfigPage.value = menu;
            let datapush = [{}]
            for(let item of dataTemplate){
                if(menu.id === item.timeline_process){
                    for(let data of item.timeline){
                        if(data.code === menu.id  
                        // && ( new Date() <= new Date(data.end_date) )
                        ){
                            datapush.push(item)
                        }
                    }
                }
            }
            datapush.splice(0,1)
            // console.log(datapush)
            tableData.value = datapush
            // Then Get Data Base Menu
            getTableData();
        }
        const classMenu = (menu) => {
            let cls = '';
            if (menu.id == route.query.cfgMenu) {
                cls += 'cursor-pointer text-primary rounded bg-hover-light-primary fw-bold'
            }
            return cls;
        }

        /* Get Data */
        const loadingTable = ref<Boolean>(false);
        const dlgFilterVisible = ref<Boolean>(false);
        const formFilter = ref<any>({});
        const data = dataTemplate
        const recordInfo = ref<any>({});
        const payloads = ref<any>({
            search: null,
            filter_fields: [],
            sort_by: 'label',
            sort: 'ASC',
            page: 1,
            item_per_page: 10
        });
        const getTableData = (params: any = null) => {
            // tableData.value = [];
            payloads.value = { ...payloads.value, ...params };
            loadingTable.value = true;

            setTimeout(() => {
                loadingTable.value = false;
            }, 500);
        };

        onMounted(() => {
            getTableData();
        })


      
        return {
            route,
            configMenu,
            switchConfigMenu,
            activeConfigPage,
            classMenu,
            getAssetPath,
            parserColumnValue,
            loadingTable,
            tableData
        }
    }
})
</script>
