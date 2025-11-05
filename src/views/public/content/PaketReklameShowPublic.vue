<template>
  <div class="d-flex flex-column flex-lg-row gap-5 mb-5">
    <div
      v-loading="loading"
      class="flex-column flex-lg-row-auto w-100 w-lg-500px"
    >
      <div class="card" style="height: 50vh">
        <el-carousel class="h-100" height="50vh" :interval="5000">
          <el-carousel-item
            v-for="(item, index) in dataShown.data_cover"
            :key="index"
          >
            <!-- {{ item?.url }} -->
            <div
              class="h-100 w-100 bgi-no-repeat bgi-size-cover bgi-position-center"
              :style="{ backgroundImage: `url(${item?.url})` }"
              style="object-fit: cover"
            >
              <div
                class="hover-scale p-5"
                style="position: fixed; top: 0; right: 0"
              ></div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
    </div>
    <div v-loading="loading" class="d-flex flex-column flex-lg-row-fluid">
      <div class="card" style="height: 50vh">
        <div
          class="d-flex flex-column flex-md-row justify-content-between align-items-center p-5 gap-4 border-bottom"
        >
          <div class="fs-1 fw-bolder">
            {{ dataShown.nama_paket }}
          </div>
          <div class="card-toolbar">
            <el-button
              color="#1B84FF"
              :loading="false"
              size="large"
              @click="goToSignIn()"
            >
              <span class="fw-bolder me-2">Daftar Sekarang</span
              ><i class="bi bi-bookmark fs-4 text-white"></i>
            </el-button>
          </div>
        </div>
        <div class="card-body py-5">
          <div
            class="fs-7 fs-md-4 d-flex flex-column flex-md-row flex-wrap justify-content-between gap-2"
          >
            <!-- <div v-for="(value, name) in dataShown.details" :key="name">
              <i :class="`bi ${value.icon} fs-3 me-2 text-${value.color}`"></i>{{ name }} : <span class="fw-bold">{{ value.text }}</span>
            </div> -->
            <div class="col col-12 col-md-12">
              <div class="col-8 col-md-8">
                <div class="col-12 col-md-12">
                  <i class="bi bi-cash fs-3 me-2 text-primary"></i>
                  Nilai Batas Bawah :
                  <span class="fw-bold">{{ nilaiBatasBawah }}</span>
                </div>
                <div class="col-12 col-md-12">
                  <i class="bi bi-hourglass-split fs-3 me-2 text-danger"></i>
                  Masa Sewa :
                  <span class="fw-bold"
                    >{{ dataShown.masa_sewa_tahun }} Tahun
                    {{ dataShown.masa_sewa_hari }} Hari</span
                  >
                </div>
              </div>
              <div class="col-4 col-md-4">
                <div class="col-12 col-md-12">
                  <i class="bi bi-projector-fill fs-3 me-2 text-info"></i>
                  Jumlah Object :
                  <span class="fw-bold">{{ dataShown.total_objek }}</span>
                </div>
              </div>

              <div class="col-12 col-md-12">
                <i class="bi bi-cloud-download-fill fs-3 me-2 text-primary"></i>
                Surat Pengumuman Paket :
                <a
                  :href="dataShown.file_pengumuman_paket?.url"
                  target="_blank"
                  class="fw-bold"
                  >{{ dataShown.file_pengumuman_paket?.file_name }}</a
                >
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
          <div class="fs-7 fs-md-6" v-html="dataShown.deskripsi > 100 ? dataShown.deskripsi.substring(0, 100) + '...' : dataShown.deskripsi"></div>
        </div>
      </div>
    </div>
  </div>
  <div class="card mb-5">
    <div v-loading="loadingObject" class="card-body">
      <div class="fw-bolder fs-6 fs-md-3 text-success mb-4">
        Daftar Objek Reklame
      </div>
      <el-table
        :data="dataObject"
        header-cell-class-name="bg-light-primary fs-6 text-uppercase"
        style="width: 100%"
        size="large"
        scrollbar-always-on
      >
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
                    <el-avatar :src="scope.row.foto_url" />
                    <!-- <pre>{{scope.row.file_foto_objek}}</pre> -->
                  </template>
                  <template #default>
                    <div
                      class="demo-rich-conent"
                      style="display: flex; gap: 16px; flex-direction: column"
                    >
                      <el-avatar
                        :size="300"
                        :src="scope.row.foto_url"
                        style="margin-bottom: 8px; margin-left: 25px"
                      />
                    </div>
                  </template>
                </el-popover>
              </div>
              <div class="d-flex justify-content-start flex-column">
                <a
                  href="#"
                  class="text-gray-800 fw-bold text-hover-primary mb-1 fs-5"
                  >{{ scope.row.nama_objek }}</a
                >
                <a
                  class="text-info cursor-pointer text-hover-primary"
                  :href="`http://maps.google.com?q=${scope.row.lat},${scope.row.lon}`"
                  target="_blank"
                  >Lihat Map</a
                >
                <!-- <a :href='scope.row.file_foto_objek.url' target="_blank" >Download Image</a> -->
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="jenis_sarpras" label="Jenis Reklame" width="150">
          <template #default="scope">
            <div class="d-flex justify-content-start flex-column">
              <span>{{ scope.row.nama_jenis_sarpras }}</span>
              <span>{{ scope.row.nama_jenis_reklame }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="jumlah_slot" label="Jumlah Slot" width="180" />
        <el-table-column prop="spesifikasi_teknis" label="Spesifikasi" />
      </el-table>

      <div class="col-12 mt-5">
        <div class="d-flex align-items-center position-relative w-100 gap-4">
          <span>{{ textpagination }}</span>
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
  <div class="card">
    <div v-loading="loadingObject" class="card-body">
      <div class="fw-bolder fs-6 fs-md-3 text-success mb-4">
        Sebaran Objek Reklame
      </div>
      <GoogleMap
        ref="mapRef"
        api-key="AIzaSyARtCME4w3a-tCO65Ic-4HPY2lEy-LBVnY"
        :center="checkCenterMap"
        :zoom="11"
        style="width: 100%; height: 500px"
        map-id="3edbd4be83b51a8cad3150dc"
        :libraries="['marker']"
      />

      <!-- <GoogleMap api-key="AIzaSyARtCME4w3a-tCO65Ic-4HPY2lEy-LBVnY" style="width: 100%; height: 500px" :center="checkCenterMap"
        :zoom="13">
        <MarkerCluster>
          <Marker v-for="(item, i) in dataObject" :key="i" :options="{ position: { lat: parseFloat(item.lat), lng:parseFloat(item.lon)} }">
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
      </GoogleMap> -->
    </div>
  </div>
</template>
        
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, onMounted, computed, watch } from "vue";
import { v4 as uuidv4 } from "uuid";
import { parserColumnValue } from "@/core/helpers/parser";

import {
  GoogleMap,
  Marker,
  MarkerCluster,
  CustomMarker,
  InfoWindow,
} from "vue3-google-map";
import router from "@/router/router";
import { useRouter } from "vue-router";
import ApiService from "@/core/services/ApiService";
import Swal from "sweetalert2";

export default defineComponent({
  name: "mitra-detail-paket-reklame-public",
  components: {
    GoogleMap,
    Marker,
    MarkerCluster,
    CustomMarker,
    InfoWindow,
  },
  setup() {
    const rndNumber = () => {
      let number = Math.floor(Math.random() * 85) + 1;
      return number;
    };
    const mapRef = ref<InstanceType<typeof GoogleMap> | null>(null);

    // Center of the map
    const loading = ref(true);
    const loadingObject = ref(true);
    const textpagination = ref();

    const currentPage4 = ref(1);
    const pageSize4 = ref(5);
    const background = ref(true);
    const totalPagination = ref<number>(0);

    const router = useRouter();
    const idPaket = ref<any>(router.currentRoute.value.params.id);
    const dataShown = ref<any>([]);
    const searchDataObject = ref<any>({
      search: null,
      filter_fields: [
        {
          field_name: "paket_id",
          operator: "=",
          value: router.currentRoute.value.params.id,
        },
      ],
      sort_by: "id",
      sort: "ASC",
      page: 1,
      item_per_page: 5,
    });

    const dataObject = ref<any>([]);

    const tableData = [
      {
        img: getAssetPath("media/stock/600x600/img-11.jpg"),
        lokasi: "Jalan Margonda Jakarta Barat",
        maps: { lat: -6.199643, lng: 106.765885 },
        jenis_sarpras: "Pilar",
        jenis_reklame: "Baliho",
        jumlah_titik: "4",
        dimensi: "10m x 5m",
        foto: "No. 189, Grove St, Los Angeles",
      },
      {
        img: getAssetPath("media/stock/600x600/img-22.jpg"),
        lokasi: "Jalan Monas No 87",
        maps: { lat: -6.199743, lng: 106.765885 },
        jenis_sarpras: "JPO",
        jenis_reklame: "LED Screen",
        jumlah_titik: "1",
        dimensi: "10m x 5m",
        foto: "No. 189, Grove St, Los Angeles",
      },
      {
        img: getAssetPath("media/stock/600x600/img-33.jpg"),
        lokasi: "Jalan Abdul Muis No 66 Jakarta Pusat",
        maps: { lat: -6.199843, lng: 106.765885 },
        jenis_sarpras: "Pilar",
        jenis_reklame: "LED Screen",
        jumlah_titik: "4",
        dimensi: "10m x 5m",
        foto: "No. 189, Grove St, Los Angeles",
      },
    ];

    /* Maps */

    const nilaiBatasBawah = ref<any>(
      parserColumnValue("numberNoFractionCurrency", 10000)
    );

    onMounted(async () => {
      const load = await loadDataList();
      const loadObject = await loadDataObject();
    });

    // watch(
    // () => mapRef.value?.map,
    // (map) => {
    //   loadMap(map)
    // })

    const loadMap = async (map) => {
      const AdvancedMarkerElement = (google.maps as any).marker
        ?.AdvancedMarkerElement;

      // console.log('test',dataObject.value)
      if (!map || !AdvancedMarkerElement) return;

      const markers: any[] = [];

      // setTimeout(() => {console.log('test',mapRef.value.map)},3000)
      const getmap = await dataObject.value.forEach((item, i) => {
        const position = {
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
        };

        const marker = new AdvancedMarkerElement({
          map,
          position,
          title: `Objek ${i + 1}`,
        });

        const infoWindow = new google.maps.InfoWindow({
          content: `
                <div id="content">
                  <div id="siteNotice"></div>
                  <h1 id="firstHeading" class="ps-2 fs-4">Objek ${i + 1}</h1>
                  <div class="separator border-secondary my-2"></div>
                  <div id="bodyContent" class="ps-2 pe-5 pb-5">
                    <div class="d-flex flex-column gap-2">
                      <div>Lokasi :${item.alamat} </div>
                      <div>Jenis Sarpras : ${item.nama_jenis_sarpras}</div>
                      <div>Jenis Reklame : ${item.nama_jenis_reklame}</div>
                      <div>Jumlah Titik : ${item.jumlah_slot}</div>
                      <div>Spesifikasi : ${item.spesifikasi_teknis}</div>
                    </div>
                  </div>
                </div>
              `,
        });
        marker.addEventListener("click", () => {
          // console.log('marker diklik:', marker);
          infoWindow.open(map, marker);
        });
        markers.push(marker);
        // console.log(marker)
      });
      // console.log(markers)
    };

    const loadDataList = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post("/paket/show", { id: idPaket.value })
            .then((resp) => {
              // console.log(resp.data)
              let resApi = {};
              if (resp.status === 200) {
                if (resp.data.success === false) {
                  resApi = {
                    data: {},
                    message: "Data Tidak Ditemukan",
                    status: resp.status,
                  };
                } else {
                  dataShown.value = resp.data.data;
                  resApi = {
                    data: resp.data.data,
                    message: "Data Ditemukan",
                    status: resp.status,
                  };
                }
              } else {
                resApi = {
                  data: {},
                  message: "Data Tidak Ditemukan",
                  status: 404,
                };
              }

              loading.value = false;
              resolve(resApi);
            })
            .catch((err) => {});
        }, 500);
      });
    };

    const loadDataObject = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post("/paket-objek/list", searchDataObject.value)
            .then((resp) => {
              // console.log('bmd',resp.data)
              let resApi = {};
              if (resp.status === 200) {
                if (resp.data.success === false) {
                  resApi = {
                    data: {},
                    message: "Data Tidak Ditemukan",
                    status: resp.status,
                  };
                } else {
                  textpagination.value =
                    "Menampilkan " +
                    resp.data.record_information.record_shown +
                    " dari " +
                    resp.data.record_information.record_total +
                    " total data";
                  totalPagination.value =
                    resp.data.record_information.record_total;
                  dataObject.value = resp.data.data;
                  resApi = {
                    data: resp.data.data,
                    message: "Data Ditemukan",
                    status: resp.status,
                  };
                  loadMap(mapRef.value?.map);
                }
              } else {
                resApi = {
                  data: {},
                  message: "Data Tidak Ditemukan",
                  status: 404,
                };
              }
              // console.log(dataObject.value)
              loadingObject.value = false;
              resolve(resApi);
            })
            .catch((err) => {});
        }, 500);
      });
    };
    const goToSignIn = () => {
      // console.log('test')
      router.push({ path: "/sign-in" });
    };
    const goToBack = () => {
      // console.log('test')
      window.history.back();
    };

    const checkCenterMap = computed(() => {
      // console.log(dataObject.value.lat)
      if (dataObject.value) {
        return {
          lat: parseFloat(dataObject.value.lat) || -6.2,
          lng: parseFloat(dataObject.value.lon) || 106.816666,
        };
      } else {
        return {
          lat: -6.2,
          lng: 106.816666,
        };
      }
    });

    const handleSizeChange = async (val: number) => {
      // console.log(`${val} items per page`)
      loadingObject.value = true;
      // console.log(`current page: ${val}`)
      searchDataObject.value.item_per_page = val;
      const load = await loadDataObject();
      if (load) {
        dataObject.value = load;
        loadingObject.value = false;
      }
    };

    const handleCurrentChange = async (val: number) => {
      loadingObject.value = true;
      // console.log(`current page: ${val}`)
      searchDataObject.value.page = val;
      const load = await loadDataObject();
      if (load) {
        dataObject.value = load;
        loadingObject.value = false;
      }
    };

    return {
      getAssetPath,
      parserColumnValue,
      mapRef,
      dataShown,
      dataObject,
      loading,
      tableData,
      loadingObject,
      goToSignIn,
      nilaiBatasBawah,
      goToBack,
      checkCenterMap,
      textpagination,
      currentPage4,
      pageSize4,
      background,
      totalPagination,
      handleCurrentChange,
      handleSizeChange,
    };
  },
});
</script>