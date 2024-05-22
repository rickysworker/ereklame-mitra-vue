<template>
  <div class="d-flex flex-column flex-lg-row gap-5 mb-5">
    <div class="flex-column flex-lg-row-auto w-100 w-lg-500px">
      <div class="card" style="height: 50vh;">
        <el-carousel class="h-100" height="50vh" :interval='5000'>
          <el-carousel-item v-for="(item, index) in dataShown.carousel_img" :key="index">
            <div class="h-100 w-100 bgi-no-repeat bgi-size-cover bgi-position-x-center bgi-position-y-bottom"
              :style="{ backgroundImage: `url(${item.path})` }">
              <div class="hover-scale p-5" style="position: fixed; top:0; right: 0;">
                <i class="bi bi-arrows-fullscreen text-white"></i>
              </div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
    </div>
    <div class="d-flex flex-column flex-lg-row-fluid ">
      <div class="card" style="height: 50vh;">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center p-5 gap-4 border-bottom">
          <div class="fs-1 fw-bolder">
            {{ dataShown.nama_paket }}
          </div>
          <div class="card-toolbar">
            <el-button color="#1B84FF" :loading="false" size="large" @click="goToSignIn()">
              <span class="fw-bolder me-2">Daftar Sekarang</span><i class="bi bi-bookmark fs-4 text-white"></i>
            </el-button>
          </div>
        </div>
        <div class="card-body py-5">
          <div class="fs-7 fs-md-4 d-flex flex-column flex-md-row flex-wrap justify-content-between gap-2">
            <!-- <div v-for="(value, name) in dataShown.details" :key="name">
              <i :class="`bi ${value.icon} fs-3 me-2 text-${value.color}`"></i>{{ name }} : <span class="fw-bold">{{ value.text }}</span>
            </div> -->
            <div class="row col-12 col-md-12">
              <div class="col-8 col-md-8" >
                  <div class="col-12 col-md-12">
                  <i class='bi bi-cash fs-3 me-2 text-primary'></i>
                    Nilai Batas Bawah : 
                  <span class="fw-bold">{{ nilaiBatasBawah }}</span>
                </div>
                <div class="col-12 col-md-12">
                  <i class='bi bi-hourglass-split fs-3 me-2 text-danger'></i>
                    Masa Sewa : 
                  <span class="fw-bold">0 Tahun 20 Hari</span>
                </div>
              </div>
              <div class="col-4 col-md-4" >
                <div class="col-12 col-md-12">
                  <i class='bi bi-projector-fill fs-3 me-2 text-info'></i>
                    Jumlah Object : 
                  <span class="fw-bold">10</span>
                </div>
                <div class="col-12 col-md-12">
                  <i class='bi bi-whatsapp fs-3 me-2 text-success'></i>
                    PIC : 
                  <span class="fw-bold">Rinda</span>
                </div>
              </div>

              <div class="col-12 col-md-12">
                  <i class='bi bi-cloud-download-fill fs-3 me-2 text-primary'></i>
                    Surat Pengumuman Paket : 
                  <a href='#' target="_blank" class="fw-bold">TestingFile.pdf</a>
                </div>
            </div>
          </div>
          <!-- <div class="fs-7 fs-md-4 d-flex flex-column flex-md-row flex-wrap justify-content-between gap-2 "><a></a>
              <a href="#" class="bi-cloud-download-fill mt-5 float-right">&nbsp;<span>Surat Pengumuman Paket</span></a>
          </div> -->
        </div>

        <div class="separator border-secondary my-2"></div>
        <div class="card-body pt-4 overflow-auto">
          <div class="fs-6 fs-md-3 text-success fw-bolder mb-4">Deskripsi</div>
          <p class="fs-7 fs-md-6">{{ dataShown.deskripsi }}</p>
        </div>
        <div class="card-footer p-4 d-flex justify-content-end">
          <el-button color="#0305095e" :loading="false" size="large" @click="goToBack()">
            <span class="fw-bolder me-2">Kembali</span><i class="bi bi-arrow-left-circle-fill fs-4 text-white"></i>
          </el-button>
        </div>
      </div>
    </div>
  </div>
  <div class="card mb-5">
    <div class="card-body">
      <div class="fw-bolder fs-6 fs-md-3 text-success mb-4">Daftar Objek Reklame</div>
      <el-table :data="tableData" header-cell-class-name="bg-light-primary fs-6 text-uppercase" style="width: 100%" 
        size="large" scrollbar-always-on>
        <el-table-column prop="lokasi" label="Lokasi" width="350">
          <template #default="scope">
            <div class="d-flex align-items-center">
              <div class="symbol symbol-50px me-3">
                <el-popover
                  placement="right"
                  :width="400"
                  popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 20px; "
                >
                  <template #reference>
                    <el-avatar :src="scope.row.img" />
                  </template>
                  <template #default>
                    <div
                      class="demo-rich-conent"
                      style="display: flex; gap: 16px; flex-direction: column"
                    >
                      <el-avatar
                        :size="300"
                        :src="scope.row.img"
                        style="margin-bottom: 8px;margin-left:25px"
                      />
                    </div>
                  </template>
                </el-popover>
              </div>
              <div class="d-flex justify-content-start flex-column">
                <a
                  href="#"
                  class="text-gray-800 fw-bold text-hover-primary mb-1 fs-6"
                  >{{ scope.row.lokasi }}</a
                >
                <a class="text-info cursor-pointer text-hover-primary"
                  :href="`http://maps.google.com?q=${scope.row.maps.lat},${scope.row.maps.lng}`" target="_blank">Lihat
                  Map</a>
                <a :href='scope.row.img' target="_blank" >Download Image</a>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="jenis_sarpras" label="Jenis Sarpras" width="180" />
        <el-table-column prop="jenis_reklame" label="Jenis Reklame" width="180" />
        <el-table-column prop="jumlah_titik" label="Jumlah Titik" width="180" />
        <el-table-column prop="dimensi" label="Dimensi" />
      </el-table>
    </div>
  </div>
  <div class="card">
    <div class="card-body">
      <div class="fw-bolder fs-6 fs-md-3 text-success mb-4">Sebaran Objek Reklame</div>
      <GoogleMap api-key="AIzaSyDUU8IPDFerF_UYu_7Dk1M6G31DObHvTM4" style="width: 100%; height: 500px" :center="center"
        :zoom="20">
        <MarkerCluster>
          <Marker v-for="(item, i) in tableData" :key="i" :options="{ position: item.maps }">
            <InfoWindow>
              <div id="content">
                <div id="siteNotice"></div>
                <h1 id="firstHeading" class="ps-2 fs-4">Objek {{ i + 1 }}</h1>
                <div class="separator border-secondary my-2"></div>
                <div id="bodyContent" class="ps-2 pe-5 pb-5">
                  <div class="d-flex flex-column gap-2">
                    <div>Lokasi : {{ item.lokasi }} </div>
                    <div>Jenis Sarpras : {{ item.jenis_sarpras }} </div>
                    <div>Jenis Reklame : {{ item.jenis_reklame }} </div>
                    <div>Jumlah Titik : {{ item.jumlah_titik }} </div>
                    <div>Dimensi : {{ item.dimensi }} </div>
                  </div>
                </div>
              </div>
            </InfoWindow>
          </Marker>
        </MarkerCluster>
      </GoogleMap>
    </div>
  </div>
</template>
        
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref } from "vue";
import { v4 as uuidv4 } from "uuid";
import { parserColumnValue } from "@/core/helpers/parser";

import { GoogleMap, Marker, MarkerCluster, CustomMarker, InfoWindow } from 'vue3-google-map'
import router from "@/router/router";

export default defineComponent({
  name: "mitra-detail-paket-reklame-public",
  components: {
    GoogleMap,
    Marker,
    MarkerCluster,
    CustomMarker,
    InfoWindow
  },
  setup() {
    const rndNumber = () => {
      let number = Math.floor(Math.random() * 85) + 1;
      return number
    };

    const dataShown = ref<any>({
      uuid: uuidv4(),
      nama_paket: 'Reklame Jalan Sudirman',
      masa_sewa: '0 Tahun 90 Hari',
      deskripsi: `A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare  eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod`,
      nilai_batas_bawah: 1500000,
      jumlah_objek: 23,
      pic: "Nyoman Darma",
      carousel_img: [
        {
          path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
        },
        {
          path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
        },
        {
          path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
        },
        {
          path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
        },
      ],
      details: {
        'Nilai Batas Bawah': { text: parserColumnValue('numberNoFractionCurrency', 1000), icon: 'bi-cash', color: 'primary' },
        'Masa Sewa': { text: '0 Tahun 20 Hari', icon: 'bi-hourglass-split', color: 'danger' },
        'PIC': { text: 'Nyoman', icon: 'bi-whatsapp', color: 'success' },
        'Jumlah Objek': { text: 90, icon: 'bi-projector-fill', color: 'info' },
      }
    });

    const tableData = [
      {
        img: getAssetPath("media/stock/600x600/img-11.jpg"),
        lokasi: 'Jalan Margonda Jakarta Barat',
        maps: { lat: -6.199643, lng: 106.765885 },
        jenis_sarpras: 'Pilar',
        jenis_reklame: 'Baliho',
        jumlah_titik: '4',
        dimensi: '10m x 5m',
        foto: 'No. 189, Grove St, Los Angeles',
      },
      {
        img: getAssetPath("media/stock/600x600/img-22.jpg"),
        lokasi: 'Jalan Monas No 87',
        maps: { lat: -6.199743, lng: 106.765885 },
        jenis_sarpras: 'JPO',
        jenis_reklame: 'LED Screen',
        jumlah_titik: '1',
        dimensi: '10m x 5m',
        foto: 'No. 189, Grove St, Los Angeles',
      },
      {
        img: getAssetPath("media/stock/600x600/img-33.jpg"),
        lokasi: 'Jalan Abdul Muis No 66 Jakarta Pusat',
        maps: { lat: -6.199843, lng: 106.765885 },
        jenis_sarpras: 'Pilar',
        jenis_reklame: 'LED Screen',
        jumlah_titik: '4',
        dimensi: '10m x 5m',
        foto: 'No. 189, Grove St, Los Angeles',
      },
    ];

    /* Maps */
    const center = tableData[0].maps;
    
    const nilaiBatasBawah = ref<any>(parserColumnValue('numberNoFractionCurrency', 10000))
    const goToSignIn = () => {
      // console.log('test')
      router.push({ path: '/sign-in' })
    };
    const goToBack = () => {
      // console.log('test')
      window.history.back();
    };


    return {
      getAssetPath,
      parserColumnValue,
      dataShown,
      tableData,
      center,
      goToSignIn,
      nilaiBatasBawah,
      goToBack
    };
  },
});
</script>