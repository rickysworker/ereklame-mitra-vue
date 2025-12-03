<template>
  <div ref="scroll_target">
    <!-- <pre>{{ currentTlData }}</pre> -->
    <div
      :class="['header', { 'header--sticky': isSticky }]"
      :hidden="hideSticky"
    >
      <div class="d-flex flex-row justify-content-between">
        <div class="flex-warp">
          <h1 v-if="themeMode === 'light'">{{ dataShown.nama_paket }}</h1>
          <h1 v-else style="color: black">{{ dataShown.nama_paket }}</h1>
        </div>
        <div class="flex-warp">
          <StatusItem2
            :current_timeline="currentTlData"
            :id="idPaket"
            @statusItem2s="getStatusItemDaftar"
          />
        </div>
      </div>
    </div>
    <div class="card d-flex flex-column flex-lg-row mb-5">
      <!-- Header -->
      <div v-loading="loading" class="d-flex flex-column flex-lg-row-fluid">
        <div class="card">
          <div
            class="card d-flex flex-column flex-md-row justify-content-between align-items-center px-5 mt-5 mb-5 gap-4"
          >
            <div class="fs-1 fw-bolder animated">
              <i class="fas fa-tag fs-1 text-primary"></i>
              {{ dataShown.nama_paket }}
            </div>
            <div class="card-toolbar">
              <StatusItem2
                :current_timeline="currentTlData"
                :id="idPaket"
                @statusItem2s="getStatusItemDaftar"
              />
            </div>
          </div>
          <el-tabs
            v-model="activeName"
            class="demo-tabs px-5 animated"
            @tab-click="handleClick"
          >
            <el-tab-pane
              label="Informasi Paket"
              name="first"
              style="padding: 0px !important"
            >
              <div class="row col-12">
                <div class="container col-6 mt-5">
                  <dd class="row">
                    <label class="col-8 fs-6 w-lg-200px"
                      >Nilai Batas Bawah</label
                    >
                    <span class="col-1 fs-6" style="text-align: right">:</span>
                    <span class="col-4 fs-6 badge badge-light-primary fw-bold"
                      >{{ nilaiBatasBawah }} &nbsp;
                      <i class="bi bi-cash text-primary fs-6"></i
                    ></span>
                  </dd>
                  <dd class="row">
                    <label class="col-8 fs-6 w-lg-200px">Masa Sewa</label>
                    <span class="col-1 fs-6" style="text-align: right">:</span>
                    <span class="col-4 fs-6 badge badge-light-danger fw-bold"
                      >{{ dataShown.masa_sewa_tahun }} Tahun
                      {{ dataShown.masa_sewa_hari }} Hari &nbsp;
                      <i class="fs-6 bi bi-hourglass-split text-danger"></i
                    ></span>
                  </dd>
                  <dd class="row">
                    <label class="col-8 fs-6 w-lg-200px">Jumlah Objek</label>
                    <span class="col-1 fs-6" style="text-align: right">:</span>
                    <span class="col-4 fs-6 badge badge-light-info fw-bold"
                      >{{ dataShown.total_objek }} &nbsp;
                      <i class="bi bi-projector-fill text-info fs-6"></i
                    ></span>
                  </dd>
                  <dd class="row">
                    <label class="col-8 fs-6 w-lg-200px"
                      >Surat Pengumuman Paket</label
                    >
                    <span class="col-1 fs-6" style="text-align: right">:</span>
                    <a
                      :href="dataShown.file_pengumuman_paket?.url"
                      class="col-4 badge badge-light-primary fw-bold fs-6"
                      target="_blank"
                      >{{
                        truncatedWordsDoc(
                          dataShown.file_pengumuman_paket?.file_name
                        )
                      }}
                      &nbsp;
                      <i class="bi bi-projector-fill text-primary fs-6"></i
                    ></a>
                  </dd>
                </div>
                <div class="container text-center col-5">
                  <el-carousel :interval="4000" height="150px" type="card">
                    <el-carousel-item
                      v-for="(item, index) in dataShown.data_cover"
                      :key="index"
                      style="height: 150px; border-radius: 10px"
                    >
                      <ImageViewer
                        :image-src="
                          item.foto ||
                          getAssetPath(`media/cms-base/no-image.png`)
                        "
                      />
                    </el-carousel-item>
                  </el-carousel>
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="Deskripsi" name="second">
              <div
                class="container fs-6 overflow-auto text-muted my-2 mx-2 p-2"
              >
                <div class="fs-7 fs-md-6" v-html="dataShown.deskripsi"></div>
                <!-- <p class="fs-6 fs-md-6">{{ dataShown.deskripsi_paket }}</p> -->
              </div>
            </el-tab-pane>
            <el-tab-pane
              v-if="loadRevisi"
              name="third"
              style="color: red !important"
            >
              <template #label>
                <span style="color: red">
                  <span>Revisi</span>
                </span>
              </template>
              <div class="p-5 mb-5">
                <el-table
                  :data="exFileRevisi"
                  stripe
                  style="width: 100%"
                  border
                  :header-cell-style="setHeaderStyle()"
                >
                  <el-table-column prop="index" label="No" width="80">
                    <template #default="scope">
                      <div class="text-center">{{ scope.$index + 1 }}</div>
                    </template>
                  </el-table-column>

                  <el-table-column prop="index" label="Point">
                    <template #default="scope">
                      <ul class="bid-list">
                        <li v-if="scope.row.is_rev_deskripsi === '1'">
                          <span class="dot"></span>
                          <span class="text">
                            <strong>Deskripsi - Direvisi</strong>
                          </span>
                        </li>

                        <li v-if="scope.row.is_rev_masa_sewa === '1'">
                          <span class="dot"></span>
                          <span class="text">
                            <strong>Masa Sewa - Direvisi</strong> 
                          </span>
                        </li>

                        <li v-if="scope.row.is_rev_nilai_batas === '1'">
                          <span class="dot"></span>
                          <span class="text">
                            <strong>Nilai Batas - Direvisi</strong> 
                          </span>
                        </li>

                        <li v-if="scope.row.is_rev_timeline === '1'">
                          <span class="dot"></span>
                          <span class="text">
                            <strong>Timeline - Direvisi</strong> 
                          </span>
                        </li>

                        <!-- fallback kalau tidak ada revisi di semua flag -->
                       
                      </ul>
                    </template>
                  </el-table-column>

                  <el-table-column
                    prop="file_revisi.file_name"
                    label="File Name"
                    min-width="200"
                  >
                    <template #default="scope">
                      <a
                        :href="scope.row.file_revisi.url"
                        download
                        target="_blank"
                        class="file-link"
                      >
                        {{ scope.row.file_revisi.file_name }}
                      </a>
                    </template>
                  </el-table-column>

                  <el-table-column
                    prop="deskripsi_revisi"
                    label="Keterangan"
                    min-width="220"
                  />
                </el-table>
              </div>
            </el-tab-pane>
          </el-tabs>
          <div class="separator my-2"></div>
          <div class="card w-100 p-5">
            <h2 class="mb-5">
              <span class="fas fa-tag fs-1 text-primary"></span> Pengumuman
            </h2>
            <StatusItem
              :current_timeline="currentTlData"
              :batas_bawah="nilaiBatasBawah"
              :batas_bawah_number="nilaiBatasBawah_number"
              :id="idPaket"
              :formUser="formDataUser"
            />
          </div>
        </div>
      </div>
      <!-- End Header -->
    </div>
    <div v-loading="loading" class="card mb-5 animated">
      <div class="timeline">
        <div class="row col-lg-12 mt-3">
          <div class="col-md-6 mt-3 px-10">
            <h2 class="">
              <span class="fas fa-tag fs-1 text-primary"></span> Timeline
              Berlangsung
            </h2>
          </div>
          <div class="col-md-6 mt-3 px-5">
            <button
              class="btn badge badge-primary"
              style="float: right; border: 0"
              @click="drawerVisible = true"
            >
              Lihat Seluruh Timeline &nbsp;
              <i class="fas fa-eye text-white"></i>
            </button>
          </div>
        </div>
      </div>
      <div class="px-7 py-4">
        <div
          v-if="dataShown.is_penunjukkan_langsung === '1'"
          class="ribbon ribbon-end ribbon-clip"
        >
          <div class="ribbon-label fs-7 text-dark" style="margin-top: 10px">
            <i class="bi bi-fire fs-3 me-2 text-danger"></i>
            <label class="fw-bolder">Penunjukan Langsung</label>
            <span class="ribbon-inner bg-light-warning"></span>
          </div>
        </div>
        <div
          class="py-4 border"
          :style="{
            'background-image':
              'url(' + getAssetPath('media/bgp-1-test.jpg') + ')',
            'background-size': 'cover',
            'background-position': 'center',
            'background-repeat': 'no-repeat',
            'object-fit': 'cover',
            'border-radius': '10px',
            width: '100%' /* Ensure it covers the full width */,
            height: '100%',
          }"
        >
          <div
            class="d-flex flex-column flex-lg-row justify-content-between w-100"
          >
            <img
              :src="getAssetPath('media/illustrations/sigma-1/17.png')"
              class="align-self-center"
              style="height: 140px"
            />

            <div class="align-content-center" style="text-align: center">
              <span class="fs-3 fw-bolder hover-text">
                {{ currentTlData?.nama_timeline }} </span
              ><br /><br />

              <span class="badge badge-light-primary fs-6 px-9 mb-5"
                >{{ convertTime(currentTlData?.start_date) }} -
                {{ convertTime(currentTlData?.end_date) }}</span
              ><br />

              <span class="fs-7 fw-bolder text-white">
                "{{ currentTlData.deskripsi }}"</span
              ><br /><br />
            </div>
            <img
              :src="getAssetPath('media/illustrations/sigma-1/10.png')"
              class="align-self-center"
              style="height: 140px"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="d-flex d-flex flex-column flex-lg-row gap-5 mb-5 animated">
      <div v-loading="loadingObject" class="flex-column flex-lg-row-auto w-100">
        <el-tabs
          v-model="activeNameObjek"
          type="card"
          class="demo-tabs p-4 card"
          @tab-click="handleClick"
        >
          <el-tab-pane label="Object Reklame" name="first">
            <div class="card mb-5">
              <div class="card-body">
                <el-table
                  :data="dataObject"
                  header-cell-class-name="bg-light-primary fs-6 text-uppercase"
                  style="width: 100%"
                  size="large"
                  scrollbar-always-on
                >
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
                              <el-avatar
                                :src="scope.row.foto_url"
                                style="border-radius: 0%"
                              />
                            </template>
                            <template #default>
                              <div
                                class="demo-rich-conent"
                                style="
                                  display: flex;
                                  gap: 16px;
                                  flex-direction: column;
                                "
                              >
                                <el-avatar
                                  :size="300"
                                  :src="scope.row.foto_url"
                                  style="
                                    margin-bottom: 8px;
                                    margin-left: 25px;
                                    border-radius: 0%;
                                  "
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
                          <a
                            class="text-info cursor-pointer text-hover-primary"
                            :href="`http://maps.google.com?q=${parseFloat(
                              scope.row.lat
                            )},${parseFloat(scope.row.lon)}`"
                            target="_blank"
                            >Lihat Map</a
                          >
                          <a :href="scope.row.foto_url" download target="_blank"
                            >Download Image</a
                          >
                        </div>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="jenis_sarpras"
                    label="Jenis Reklame"
                    width="150"
                  >
                    <template #default="scope">
                      <div class="d-flex justify-content-start flex-column">
                        <span>{{ scope.row.nama_jenis_sarpras }}</span>
                        <span>{{ scope.row.nama_jenis_reklame }}</span>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="jumlah_slot"
                    label="Total Spot"
                    width="80"
                  />
                  <el-table-column
                    prop="spesifikasi_teknis"
                    label="Spesifikasi"
                  />
                </el-table>

                <div class="col-12 mt-5">
                  <div
                    class="d-flex align-items-center position-relative w-100 gap-4"
                  >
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
          </el-tab-pane>
          <el-tab-pane label="Sebaran" name="second">
            <div class="card">
              <div class="card-body">
                <GoogleMap
                  api-key="AIzaSyARtCME4w3a-tCO65Ic-4HPY2lEy-LBVnY"
                  style="width: 100%; height: 500px"
                  :center="checkCenterMap"
                  :zoom="20"
                >
                  <MarkerCluster>
                    <Marker
                      v-for="(item, i) in dataObject.data"
                      :key="i"
                      :options="{
                        position: {
                          lat: parseFloat(item.latitude),
                          lng: parseFloat(item.longitude),
                        },
                      }"
                    >
                      <InfoWindow>
                        <div id="content">
                          <div id="siteNotice"></div>
                          <h1 id="firstHeading" class="ps-2 fs-4">
                            Objek {{ i + 1 }}
                          </h1>
                          <div class="separator border-secondary my-2"></div>
                          <div id="bodyContent" class="ps-2 pe-5 pb-5">
                            <div class="d-flex flex-column gap-2">
                              <div>Lokasi : {{ item.alamat }}</div>
                              <div>
                                Jenis Sarpras : {{ item.nama_jenis_sarpras }}
                              </div>
                              <div>
                                Jenis Reklame : {{ item.nama_jenis_reklame }}
                              </div>
                              <div>Jumlah Titik : {{ item.jumlah_slot }}</div>
                              <div>
                                Spesifikasi : {{ item.spesifikasi_teknis }}
                              </div>
                            </div>
                          </div>
                        </div>
                      </InfoWindow>
                    </Marker>
                  </MarkerCluster>
                </GoogleMap>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>

    <template v-if="idPaket">
      <TimelineDrawer
        :paket-data="dataShown"
        :visible="Boolean(drawerVisible)"
        :timeline="timelineStore"
        @drawer-close="drawerVisible = false"
        @current-tl="getCurrentTL"
        :current-set="currentTlData"
      />
    </template>
    <div v-loading="loading" class="card">
      <paketRekomendReklame :id="idPaket"> </paketRekomendReklame>
    </div>
  </div>
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, computed, onMounted, watch } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { v4 as uuidv4 } from "uuid";
import * as Yup from "yup";

import { CircleCheck } from "@element-plus/icons-vue";
import { parserColumnValue } from "@/core/helpers/parser";
import UploadSingleFile from "@/components/base/UploadSingleFile.vue";
import ImageViewer from "@/components/additional/ImageViewer.vue";
import {
  GoogleMap,
  Marker,
  MarkerCluster,
  CustomMarker,
  InfoWindow,
} from "vue3-google-map";
import axios from "axios";
import type { ICreateAccount } from "@/views/public/authentication/basic-flow/SignUpContent/types";
import { ElNotification } from "element-plus";
import Swal from "sweetalert2";
import KTActivityItem1 from "@/components/activity-timeline-items/Item1.vue";
import StatusItem from "@/views/mitra/detail-paket/content/statusItem.vue";
import StatusItem2 from "@/views/mitra/detail-paket/content/statusItem2.vue";
import TimelineDrawer from "@/views/mitra/detail-paket/content/TimelineDrawer.vue";
import paketRekomendReklame from "@/views/mitra/detail-paket/content/paketRekomend.vue";
import { useRouter } from "vue-router";
import type { TabsPaneContext } from "element-plus";
import dataTemplate from "@/core/data/paket";
import ApiService from "@/core/services/ApiService";

import moment from "moment";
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
    TimelineDrawer,
    ImageViewer,
  },

  setup() {
    const rndNumber = () => {
      let number = Math.floor(Math.random() * 85) + 1;
      return number;
    };
    const textpagination = ref();

    const currentPage4 = ref(1);
    const pageSize4 = ref(5);
    const background = ref(true);
    const totalPagination = ref<number>(0);

    const isSticky = ref(false);
    const hideSticky = ref(true);
    const activeName = ref("first");
    const activeNameObjek = ref("first");

    const drawerVisible = ref<Boolean>(false);
    const loading = ref(true);
    const loadingObject = ref(true);
    const loadRevisi = ref(false);
    const route = useRouter();
    const idPaket = ref<any>(route.currentRoute.value.params.id);
    const currentTlData = ref<any>({});

    const dialogFormUpload = ref(false);
    const formLabelWidth = "140px";
    const penyampaianDokumenStatus = ref(false);
    const MulaiPaket = ref(false);
    const verifikasiStatus = ref(false);
    const detailVerifikasiStatus = ref(false);
    const pengumumanVerifikasiStatus = ref(false);
    const AanWijzingStatus = ref(false);
    const peninjauanKondisiStatus = ref(false);
    const jaminanPenawaranStatus = ref(false);
    const pengumumanPenawaranStatus = ref(false);
    const penawaranStatus = ref(false);
    const pengumumanPemenangStatus = ref(false);
    const pelunasanStatus = ref(false);
    const PKSStatus = ref(false);
    const acceptedStatus = ref(false);
    const rejectedStatus = ref(false);
    const scroll_target = ref();
    const dataStore = dataTemplate;
    const timelineStore = ref<any>([]);
    const dataShown = ref<any>({});

    const revs = ref<any>({});

    const searchDataObject = ref<any>({
      search: null,
      filter_fields: [
        {
          field_name: "paket_id",
          operator: "=",
          value: route.currentRoute.value.params.id,
        },
      ],
      sort_by: "id",
      sort: "ASC",
      page: 1,
      item_per_page: 5,
    });

    const dataObject = ref<any>([]);
    const handleClick = (tab: TabsPaneContext, event: Event) => {
      // console.log(tab, event)
    };

    const formDataUser = ref<any>(
      localStorage.getItem("data_user") !== "undefined"
        ? JSON.parse(localStorage.getItem("data_user") as string)
        : {}
    );
    const nilaiBatasBawah = ref<any>("0");
    const nilaiBatasBawah_number = ref<any>(0);
    const exFileRevisi = ref({});

    onMounted(async () => {
      if (idPaket.value) {
        const load = await loadDataList();
        const loadObject = await loadDataObject();
        let tl = await loadDataTimeLine();

        // revisi ga kepake/belum di komponen ini
        const revs = await loadRevisiLog();
      }
    });

    watch(
      () => revs.value,
      (nD, oD) => {
        if (revs.value) {
          if (revs.value.datas.length > 0) {
            loadRevisi.value = true;
          } else {
            loadRevisi.value = false;
          }
        } else {
          loadRevisi.value = false;
        }
      },
      { deep: true } // Enable deep watch
    );
    watch(
      () => timelineStore.value,
      (nD, oD) => {
        if (timelineStore.value.data) {
          timelineStore.value = timelineStore.value.data;
          // console.log(timelineStore.value)
          // console.log(current_tl.value.code)
        }
      },
      { deep: true } // Enable deep watch
    );
    const loadDataList = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post("/paket/show-paket-mitra", {
            guid_paket: idPaket.value,
          })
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
                  let dataShowns = resp.data.data;
                  // console.log(dataShown)
                  nilaiBatasBawah_number.value = parseFloat(
                    dataShowns.nilai_batas_bawah
                  );
                  nilaiBatasBawah.value = parserColumnValue(
                    "numberNoFractionCurrency",
                    dataShowns.nilai_batas_bawah
                  );
                  resApi = {
                    data: resp.data.data,
                    message: "Data Ditemukan",
                    status: resp.status,
                  };

                  dataShown.value = resp.data.data;
                }
              } else {
                resApi = {
                  data: {},
                  message: "Data Tidak Ditemukan",
                  status: 404,
                };
                ElNotification({
                  title: "Error",
                  message: resp.data.message,
                  type: "error",
                  duration: 2500,
                });

                route.push("reklame-list");
              }
              loading.value = false;
              // console.log(dataShown.value)
              // let item = dataShown.value?.current_timeline[0]
              window.addEventListener("scroll", handleScroll);
              resolve(resp.data.data);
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
                  (dataObject.value = resp.data.data),
                    // console.log(dataObject.value)
                    (textpagination.value =
                      "Menampilkan " +
                      resp.data.record_information.record_shown +
                      " dari " +
                      resp.data.record_information.record_total +
                      " total data");
                  totalPagination.value =
                    resp.data.record_information.record_total;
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
              loadingObject.value = false;
              resolve(resApi);
            })
            .catch((err) => {});
        }, 500);
      });
    };

    const loadDataTimeLine = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post("/paket-reklame/list-timeline", {
            paket_id: idPaket.value,
          })
            .then((resp) => {
              // console.log('test',resp.data)
              let resApi = {};
              if (resp.status === 200) {
                if (resp.data.success === false) {
                  resApi = {
                    data: {},
                    message: "Data Tidak Ditemukan",
                    status: resp.status,
                  };
                } else {
                  currentTlData.value = resp.data.current_timeline;
                  resApi = {
                    data: resp.data.data,
                    message: "Data Ditemukan",
                    status: resp.status,
                  };
                  timelineStore.value = resp.data.data;
                }
              } else {
                resApi = {
                  data: {},
                  message: "Data Tidak Ditemukan",
                  status: 404,
                };
              }
              loading.value = false;
              // console.log(currentTlData.value)
              resolve(resApi);
            })
            .catch((err) => {
              ElNotification({
                title: "Error",
                message: err.response.data.message,
                type: "error",
                duration: 2500,
              });

              route.push("/reklame-list");
            });
        }, 500);
      });
    };

    const loadRevisiLog = async () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          ApiService.post("/paket-revisi/list", {
            search: null,
            search_by: "",
            item_per_page: 3,
            page: 1,
            filter_fields: [
              {
                field_name: "guid_paket",
                operator: "=",
                value: idPaket.value,
              },
            ],
            sort_by: "created_at",
            sort: "ASC",
          })
            .then((resp) => {
              // console.log('test',resp.data)
              let resApi = {};
              if (resp.status === 200) {
                if (resp.data.success === false) {
                  resApi = {
                    datas: {},
                    message: "Data Tidak Ditemukan",
                    status: 404,
                  };
                } else {
                  revs.value = {
                    datas: resp.data.data,
                    message: "Data Ditemukan",
                    status: resp.status,
                  };
                  resApi = {
                    datas: resp.data.data,
                    message: "Data Ditemukan",
                    status: resp.status,
                  };
                  exFileRevisi.value = resp.data.data;
                  // console.log(currentTlData.value)
                }
              } else {
                resApi = {
                  datas: {},
                  message: "Data Tidak Ditemukan",
                  status: 404,
                };
              }
              resolve(resApi);
            })
            .catch((err) => {
              // console.log(err)
            });
        }, 500);
      });
    };

    const tableData = [
      {
        img: getAssetPath("media/stock/600x600/img-40.jpg"),
        lokasi: "Jalan Margonda Jakarta Barat",
        maps: { lat: -6.199643, lng: 106.765885 },
        jenis_sarpras: "Pilar",
        jenis_reklame: "Baliho",
        jumlah_titik: "4",
        dimensi: "10m x 5m",
        foto: "No. 189, Grove St, Los Angeles",
      },
      {
        img: getAssetPath("media/stock/600x600/img-20.jpg"),
        lokasi: "Jalan Monas No 87",
        maps: { lat: -6.199743, lng: 106.765885 },
        jenis_sarpras: "JPO",
        jenis_reklame: "LED Screen",
        jumlah_titik: "1",
        dimensi: "10m x 5m",
        foto: "No. 189, Grove St, Los Angeles",
      },
      {
        img: getAssetPath("media/stock/600x600/img-25.jpg"),
        lokasi: "Jalan Abdul Muis No 66 Jakarta Pusat",
        maps: { lat: -6.199843, lng: 106.765885 },
        jenis_sarpras: "Pilar",
        jenis_reklame: "LED Screen",
        jumlah_titik: "4",
        dimensi: "10m x 5m",
        foto: "No. 189, Grove St, Los Angeles",
      },
    ];

    const handleScroll = () => {
      let w = window.innerWidth;
      if (w > 991) {
        if (window.scrollY > 95 && window.screen.width > 800) {
          isSticky.value = window.scrollY > 95; // Adjust this value as needed
          hideSticky.value = false;
        } else {
          isSticky.value = false; // Adjust this value as needed
          hideSticky.value = true;
        }
      }
    };

    const setDataTLonclick = (data) => {
      // console.log(data)
      if (data.status_mitra_timeline != "wait") {
        scroll_target.value.scrollIntoView({ behavior: "smooth" });
        currentTlData.value = data;
      }
      // console.log(currentTlData.value)
      // console.log(currentTlData.value)
    };

    const convertTime = (date) => {
      const formattedDate = moment(date).format("DD MMM YYYY");
      if (date) {
        return formattedDate;
      }
    };

    const checkCenterMap = computed(() => {
      if (dataObject.value.data) {
        return {
          lat: parseFloat(dataObject.value.data[0].latitude) || 0,
          lng: parseFloat(dataObject.value.data[0].longitude) || 0,
        };
      } else {
        return {
          lat: 0,
          lng: 0,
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

    // const dataRecomendChange = async(data) => {
    //   console.log(data)
    //   // console.log(currentTlData.value)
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
    //     currentTlData.value = item
    //     window.addEventListener('scroll', handleScroll)
    //   }
    //   if(loadObject){
    //     dataObject.value = loadObject
    //     console.log(dataObject.value)
    //     loadingObject.value = false
    //   }
    //   // console.log(currentTlData.value)
    // };

    const truncatedWordsDoc = (val) => {
      const words = val ? val : "";
      if (words.length > 15) {
        return words.substring(0, 15) + (words.length > 15 ? "..." : "");
      }
      return val;
    };

    const setHeaderStyle = () => {
      return {
        backgroundColor: "#0077B5", // Ganti dengan warna yang diinginkan
        color: "#fff", // Warna teks
        fontWeight: "bold", // Untuk membuat teks tebal
        textAlign: "center", // Teks di tengah
      };
    };

    const getStatusItemDaftar = (item) => {
      // console.log(item)
      currentTlData.value.status_paket_mitra_timeline = "FAIL";
    };
    const getCurrentTL = (item) => {
      currentTlData.value = item;
      // console.log(item)
    };
    return {
      getAssetPath,
      parserColumnValue,
      handleSizeChange,
      handleCurrentChange,
      getCurrentTL,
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
      currentTlData,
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
      loadRevisiLog,
      setHeaderStyle,
      activeNameObjek,
      drawerVisible,
      getStatusItemDaftar,
      // dataRecomendChange
    };
  },
});
</script>

<style scoped>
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
.carousel-item {
  color: #475669;
  opacity: 0.75;
  margin: 0;
  text-align: center;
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

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
.demo-tabs > .el-tabs__content {
  background-color: #99a9bf;
  padding: 32px;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}
.hover-text {
  color: wheat;
  font-size: 16px;
  text-decoration: none;
  transition: all 0.3s ease; /* New text color when hovering */
}

.hover-text:hover {
  color: white;
  font-size: 18px; /* Increase font size on hover */
  letter-spacing: 2px; /* Add spacing between letters */
}
.btn:hover {
  background-color: #0056b3; /* Darker shade of blue */
  color: white; /* Change text color on hover */
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1); /* Add shadow on hover */
  transition: all 0.3s ease; /* Smooth transition for hover effect */
}
.bid-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* item list */
.bid-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.8rem;
  color: #111827;
  background: #f9fafb;
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  transition: 0.15s ease-in-out;
}

.bid-list li:hover {
  background: #eef2ff;
}

/* dot indicator */
.dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  margin-top: 4px;
  background: #2563eb; /* accent */
  flex-shrink: 0;
}

/* teks */
.text strong {
  font-weight: 600;
  color: #1d4ed8;
}

/* empty state */
.empty-state {
  justify-content: flex-start;
  background: #fdf2f2;
  border-style: dashed;
  border-color: #fecaca;
  color: #b91c1c;
}

.empty-icon {
  font-size: 0.9rem;
  margin-top: 1px;
}

/* link file */
.file-link {
  font-size: 0.82rem;
  color: #2563eb;
  text-decoration: none;
  word-break: break-all;
}

.file-link:hover {
  text-decoration: underline;
}

/* center nomor kolom No */
.text-center {
  text-align: center;
}
</style>
