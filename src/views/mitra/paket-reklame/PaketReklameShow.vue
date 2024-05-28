<template>
  <div class="d-flex flex-column flex-lg-row gap-5 mb-5">
    <div class="flex-column flex-lg-row-auto w-100 w-lg-500px" style="">
      <div class="card" style="height: 60vh;border-radius: 10px;">
        <el-carousel class="h-100" height="60vh" :interval='5000' >
          <el-carousel-item v-for="(item, index) in dataShown.carousel_img" :key="index">
            <div class="h-100 w-100 bgi-no-repeat bgi-size-cover bgi-position-x-center bgi-position-y-bottom"
              :style="{ backgroundImage: `url(${item.path})` }">
              <div class="hover-scale p-5" style="position: fixed; top:0; right: 0; ">
                <i class="bi bi-arrows-fullscreen text-white"></i>
              </div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
    </div>
    <div class="d-flex flex-column flex-lg-row-fluid ">
      <div class="card" style="height: 60vh;">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-center p-5 gap-4 border-bottom">
          <div class="fs-1 fw-bolder">
            {{ dataShown.nama_paket }}
          </div>
          <div class="card-toolbar">
            <el-button color="#1B84FF" :loading="false" size="large" @click="dialogFormUpload = true">
              <span class="fw-bolder me-2">Ikuti Paket</span><i class="bi bi-bookmark-plus-fill fs-4 text-white"></i>
            </el-button>
          </div>
        </div>
        <div class="card-body py-5">
          <div class="fs-7 fs-md-4 d-flex flex-column flex-md-row flex-wrap justify-content-between gap-2">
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
                  <span class="fw-bold">3</span>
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
                  <a href='#' class="fw-bold">TestingFile.pdf</a>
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
        <div class="card-footer d-flex flex-column flex-lg-row ">
          
          <div class="d-flex flex-column flex-lg-row gap-5 w-100 w-lg-600px mb-3">
            <span class=" fw-bolder text-primary mt-3 text-decoration-underline"> Sedang Menunggu Hasil Verifikasi 
            <i class="bi bi-hourglass-split text-primary" ></i></span>
          </div>
          <div class="d-flex flex-column flex-lg-row gap-5 ">

            <el-button color="#0305095e" :loading="false" size="large" @click="goToBack()">
            <span class="fw-bolder me-2">Kembali</span><i class="bi bi-arrow-left-circle-fill fs-4 text-white"></i>
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="d-flex d-flex flex-column flex-lg-row gap-5 mb-5">
    <div class="flex-column flex-lg-row-auto w-100 w-lg-750px">
      <!-- <div class="card mb-5">
        <div class="card-header ">
          <div class="fw-bolder fs-6 fs-md-3 text-success text-decoration-underline" style="place-content: center;">Timeline</div>
          
        </div>
        <div class="card-body ">
          <el-steps :active="1" finish-status="finish">      
            <el-step description="Penyampaian Dokumen" :icon="CircleCheck"/>
            <el-step description="Pengumuman Hasil Verifikasi" :icon="CircleCheck" />
            <el-step description="AanWijzing" :icon="CircleCheck"/>
            <el-step description="Peninjauan Kondisi Exisiting" :icon="CircleCheck"/>
            <el-step description="Jaminan Penawaran" :icon="CircleCheck"/>
            <el-step description="Pengumuman Mitra Tahap Penawaran" :icon="CircleCheck"/>
            <el-step description="Penawaran" :icon="CircleCheck"/>
            <el-step description="Pengumuman Pemenang" :icon="CircleCheck"/>
            <el-step description="Pelunasan" :icon="CircleCheck"/>
            <el-step description="PKS" :icon="CircleCheck"/>
          </el-steps>
        </div>
      </div> -->
      <div class="card mb-5">
        <div class="card-header ">
          <div class="fw-bolder fs-6 fs-md-3 text-success " style="place-content: center;">Daftar Objek Reklame</div>
        </div>
        <div class="card-body">
          <el-table :data="tableData" header-cell-class-name="bg-light-primary fs-6 text-uppercase" style="width: 100%"
            size="large" scrollbar-always-on>
            <el-table-column prop="lokasi" label="Lokasi" width="350">
              <template #default="scope">
                <div class="d-flex align-items-center">
                  <div class="symbol symbol-50px me-3">
                    <el-popover
                      placement="right"
                      :width="400"
                      popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 20px;"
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
        <div class="card-header ">
          <div class="fw-bolder fs-6 fs-md-3 text-success " style="place-content: center;">Sebaran Objek Reklame</div>
        </div>
        <div class="card-body">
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
    </div>
    <div class="d-flex flex-column flex-lg-row-fluid ">
      <div class="card">
        <div class="card-header ">
          <div class="fw-bolder fs-6 fs-md-3 text-success text-decoration-underline" style="place-content: center;">Timeline</div>
        </div>
        <div class="card-body">
        <!--begin::Tab Content-->
        <div class="tab-content">
          <!--begin::Tab panel-->
          <div id="kt_activity_today" class="card-body p-0 tab-pane fade show active" role="tabpanel"
            aria-labelledby="kt_activity_today_tab">
            <!--begin::Timeline-->
            <div class="timeline" >
               <div class="timeline-item" v-for="item in timelines">
                  <KTActivityItem1 :label="item.label" :status="item.status" :dateStart="item.tanggal_awal" :dateEnd="item.tanggal_akhir" :icon='item.icons'></KTActivityItem1>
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
  </div>

  <el-dialog v-model="dialogFormUpload" title="Form Pendaftaran Paket" class="fw-bolder" top="7vh" width="80%" :close-on-click-modal=false>
    
      <div class="mb-2">
        <span >Download Formulir : </span>
      </div>
      <div class="d-flex flex-row flex-wrap justify-content-between overflow-auto mb-5">
        <div>
          <a  href="#" class="text-primary" :loading="false" size="large"  style="text-decoration: underline;">Formulir Pernyataan Administrasi &nbsp;<i class="bi bi-download fs-4 text-primary"></i>
          </a>  
        </div>
        <div>
          <a  href="#" class="text-primary" :loading="false" size="large"  style="text-decoration: underline;">Formulir Pernyataan Peserta &nbsp;<i class="bi bi-download fs-4 text-primary"></i>
          </a>  
          </div>
      </div>
      <div class="separator border-dark mb-5"></div>
      <div class="mb-2">
        <span>Upload Dokumen : </span>
      </div>

      <el-form ref="refFormBiro" :model="formUploadBiro"  v-if="formDataUser.jenis_penyelenggara === 'biro-reklame'" :validation-schema="checkdataBiro">
        <div class="p-5">
          <!-- Biro -->
          <Field v-model="formUploadBiro.uploadPernyataanAdministrasi" name="uploadPernyataanAdministrasi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label1"
                    :file-acceptable="'application/pdf'" @uploadSingleFile="setFormUploadPernyataan" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadAktaPendirian" name="uploadAktaPendirian" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label2"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" @uploadSingleFile="setUploadaktaPendirian" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadNomorIndukBerusaha" name="uploadNomorIndukBerusaha" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label3"
                :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadNIB" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadNomorPokokWajibPajak" name="uploadNomorPokokWajibPajak" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label4"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadNPWP" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadIzinPelakuTeknisBangunan" name="uploadIzinPelakuTeknisBangunan" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label5"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadIPTB" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadSuratIzinUsahaKonstruksi" name="uploadSuratIzinUsahaKonstruksi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label6"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadSIUJK" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadNomorPokokWajibPajakReklameDaerah" name="uploadNomorPokokWajibPajakReklameDaerah" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label7"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" @uploadSingleFile="setUploadNPWPD" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadRekeningAtasNamaPerusahaan" name="uploadRekeningAtasNamaPerusahaan" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label8"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadRekeningPerusahaan" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadPernyataanPeserta" name="uploadPernyataanPeserta" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label9"
                    :file-acceptable="'application/pdf'" @uploadSingleFile="setUploadPernyataanPeserta" >
                </UploadSingleFile>
          </Field>
        </div>
      </el-form>

      <el-form v-if="formDataUser.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.jenis_entitas === 'personal'">
        <div class="p-5">
          <!-- 'pemilik-reklame - personal' -->
          <Field v-model="formUploadPersonal.uploadPernyataanAdministrasi" name="uploadPernyataanAdministrasi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label1"
                    :file-acceptable="'application/pdf'" @uploadSingleFile="setFormUploadPernyataan" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadKTP" name="uploadKTP" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label2"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" @uploadSingleFile="setUploadKTP" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadSuratKuasa" name="uploadSuratKuasa" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label3"
                :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadSuratKuasa" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadIzinPelakuTeknisBangunan" name="uploadIzinPelakuTeknisBangunan" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label4"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadIPTB" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadSuratIzinUsahaKonstruksi" name="uploadSuratIzinUsahaKonstruksi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label5"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadSIUJK" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadPernyataanPeserta" name="uploadPernyataanPeserta" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label6"
                    :file-acceptable="'application/pdf'" @uploadSingleFile="setUploadPernyataanPeserta" >
                </UploadSingleFile>
          </Field>
        </div>
      </el-form>

      <el-form :model="formUploadCorporate"  v-if="formDataUser.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.jenis_entitas === 'corporate'">
        <div class="p-5">
          <!-- 'pemilik-reklame - corporate' -->
          <Field v-model="formUploadCorporate.uploadPernyataanAdministrasi" name="uploadPernyataanAdministrasi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label1"
                    :file-acceptable="'application/pdf'" @uploadSingleFile="setFormUploadPernyataan" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadAktaPendirian" name="uploadAktaPendirian" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label2"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" @uploadSingleFile="setUploadaktaPendirian" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadNomorIndukBerusaha" name="uploadNomorIndukBerusaha" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label3"
                :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadNIB" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadNomorPokokWajibPajak" name="uploadNomorPokokWajibPajak" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label4"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadNPWP" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadKTP" name="uploadKTP" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label5"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadKTP" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadSuratKuasa" name="uploadSuratKuasa" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label6"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  @uploadSingleFile="setUploadSuratKuasa" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadPernyataanPeserta" name="uploadPernyataanPeserta" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label7"
                    :file-acceptable="'application/pdf'" @uploadSingleFile="setUploadPernyataanPeserta" >
                </UploadSingleFile>
          </Field>
        </div>
      </el-form>
      <!-- <pre>{{ formUploadBiro }} </pre> -->
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormUpload = false">Cancel</el-button>
        <el-button type="primary" @click="submitFormUpload">
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>
        
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref ,reactive } from "vue";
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
  },

  setup() {

    const refFormBiro = ref<HTMLElement | any>();
    const rndNumber = () => {
      let number = Math.floor(Math.random() * 85) + 1;
      return number
    };
    const timelines = ref([
      {
        label:'Penyampaian Dokumen',
        status:'Done',
        tanggal_awal:'05 Mei 2024',
        tanggal_akhir:'05 Juni 2024',
        icons:'media/icons/duotune/files/fil013.svg'
      },
      {
        label:'Pengumuman Hasil Verifikasi',
        status:'Process',
        tanggal_awal:'06 Juni 2024',
        tanggal_akhir:'10 Juni 2024',
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        label:'AanWijzing',
        status:'',
        tanggal_awal:'10 Juni 2024',
        tanggal_akhir:'14 Juni 2024',
        icons:'media/icons/duotune/communication/com007.svg'
      },
      {
        label:'Peninjauan Kondisi Exisiting',
        status:'',
        tanggal_awal:'10 Juni 2024',
        tanggal_akhir:'14 Juni 2024',
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        label:'Jaminan Penawaran',
        status:'',
        tanggal_awal:'15 Juni 2024',
        tanggal_akhir:'17 Juni 2024',
        icons:'media/icons/duotune/general/gen003.svg'
      },
      {
        label:'Pengumuman Mitra Tahap Penawaran',
        status:'',
        tanggal_awal:'18 Juni 2024',
        tanggal_akhir:'19 Juni 2024',
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        label:'Penawaran',
        status:'',
        tanggal_awal:'20 Juni 2024',
        tanggal_akhir:'21 Juni 2024',
        icons:'media/icons/duotune/general/gen005.svg'
      },
      {
        label:'Pengumuman Pemenang',
        status:'',
        tanggal_awal:'22 Juni 2024',
        tanggal_akhir:'23 Juni 2024',
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        label:'Pelunasan',
        status:'',
        tanggal_awal:'24 Juni 2024',
        tanggal_akhir:'25 Juni 2024',
        icons:'media/icons/duotune/finance/fin008.svg'
      },
      {
        label:'PKS',
        status:'',
        tanggal_awal:'26 Juni 2024',
        tanggal_akhir:'27 Juni 2024',
        icons:'media/icons/duotune/files/fil025.svg'
      },
    ])
    const checkdataBiro = Yup.object().shape({
      formPernyataanPeserta: Yup.string().nullable().required('Form Pernyataan Peserta Harap di isi'),
      formRekeningAtasNamaPerusahaan: Yup.string().nullable().required('Form Rekening Harap di isi'),
      formNomorPokokWajibPajakReklameDaerah: Yup.string().nullable().required('Form NPWPRD Harap di isi'),
      formSuratIzinUsahaKonstruksi: Yup.string().nullable().required('Form SIUK Harap di isi'),
      formIzinPelakuTeknisBangunan: Yup.string().nullable().required('Form IPTB Harap di isi'),
      formNomorPokokWajibPajak: Yup.string().nullable().required('Form NPWP Harap di isi'),
      formNomorIndukBerusaha: Yup.string().nullable().required('Form NIB Harap di isi'),
      formAktaPendirian: Yup.string().nullable().required('Form Akta Pendirian Harap di isi'),
      formPernyataanAdminsistrasi: Yup.string().nullable().required('Form Pernyataan Administrasi tidak boleh kosong'),
    });

    const checkdataPersonal = Yup.object().shape({
      formPernyataanPeserta: Yup.string().nullable().required('Form Pernyataan Peserta Harap di isi'),
      formSuratIzinUsahaKonstruksi: Yup.string().nullable().required('Form SIUK Harap di isi'),
      formIzinPelakuTeknisBangunan: Yup.string().nullable().required('Form IPTB Harap di isi'),
      formSuratKuasa: Yup.string().nullable().required('Form Surat Kuasa Harap di isi'),
      formKTP: Yup.string().nullable().required('Form KTP / SIM / Paspor Harap di isi'),
      formPernyataanAdminsistrasi: Yup.string().nullable().required("Form Pernyataan Administrasi tidak boleh kosong"),
    });

    const checkdataCorporate = Yup.object().shape({

      formPernyataanPeserta: Yup.string().nullable().required('Form Pernyataan Peserta Harap di isi'),
      formNomorPokokWajibPajak: Yup.string().nullable().required('Form NPWP Harap di isi'),
      formNomorIndukBerusaha: Yup.string().nullable().required('Form NIB Harap di isi'),
      formSuratKuasa: Yup.string().nullable().required('Form Surat Kuasa Harap di isi'),
      formKTP: Yup.string().nullable().required('Form KTP / SIM / Paspor Harap di isi'),
      formAktaPendirian: Yup.string().nullable().required('Form Akta Pendirian Harap di isi'),
      formPernyataanAdminsistrasi: Yup.string().nullable().required('Form Pernyataan Administrasi tidak boleh kosong'),
    });


    const dialogFormUpload = ref(false)
    const formLabelWidth = '140px'
    const dataShown = ref<any>({
      uuid: uuidv4(),
      nama_paket: 'Reklame Jalan Sudirman',
      masa_sewa: '0 Tahun 90 Hari',
      deskripsi: `A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare  eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod`,
      nilai_batas_bawah: 1500000,
      jumlah_objek: 23,
      surat: 'testing',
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
        'Nilai Batas Bawah': { text: parserColumnValue('numberNoFractionCurrency', 10000), icon: 'bi-cash', color: 'primary' },
        'Masa Sewa': { text: '0 Tahun 20 Hari', icon: 'bi-hourglass-split', color: 'danger' },
        'PIC': { text: 'Nyoman', icon: 'bi-whatsapp', color: 'success' },
        'Jumlah Objek': { text: 90, icon: 'bi-projector-fill', color: 'info' },
        'Surat Pengumuman Paket': { text: 'TestingFile.pdf', icon: 'bi-cloud-download-fill', color: 'primary' },
      }
    });
    const nilaiBatasBawah = ref<any>(parserColumnValue('numberNoFractionCurrency', 10000))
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

    const formDataUser = ref<ICreateAccount>({
      jenis_penyelenggara: 'pemilik-reklame',
      jenis_entitas: 'corporate',
      npwp_perusahaan: null,
      email_perusahaan: null,
      telepon_perusahaan: null,
      npwp_pimpinan_perusahaan: null,
      email_pimpinan_perusahaan: null,
      telepon_pimpinan_perusahaan: null,
      npwp_pj_perusahaan: null,
      email_pj_perusahaan: null,
      telepon_pj_perusahaan: null,
      jabatan_pj_perusahaan: null,
      email_credential: null,
      password: null,
      password_confirmation: null,
      term_agreement: null,
    });

    /* Maps */
    const center = tableData[0].maps;
    
    const downloadItem = ({img,lokasi}) => {
      axios.get(img, { responseType: 'blob' })
      .then(response => {
        console.log(response)
        const blob = new Blob([response.data], { type: 'application/pdf' })
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = lokasi
        link.click()
        URL.revokeObjectURL(link.href)
      }).catch(console.error)
    };
    
    const markerOnClick = (objek) => {
      console.log(objek)
    };

    const goToBack = () => {
      // console.log('test')
      window.history.back();
    };

    const submitFormUpload = () => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        
        checkdataBiro.validate(formUploadBiro.value).then(async(result) => {
          // console.log(result)
          if (result) {
            const data = {
              dataupload: {
                formPernyataanAdminsistrasi:formUploadBiro.value.formPernyataanAdminsistrasi,
                formAktaPendirian:formUploadBiro.value.formAktaPendirian,
                formNomorIndukBerusaha: formUploadBiro.value.formNomorIndukBerusaha,
                formNomorPokokWajibPajak: formUploadBiro.value.formNomorPokokWajibPajak,
                formIzinPelakuTeknisBangunan: formUploadBiro.value.formIzinPelakuTeknisBangunan,
                formSuratIzinUsahaKonstruksi: formUploadBiro.value.formSuratIzinUsahaKonstruksi,
                formNomorPokokWajibPajakReklameDaerah: formUploadBiro.value.formNomorPokokWajibPajakReklameDaerah,
                formRekeningAtasNamaPerusahaan: formUploadBiro.value.formRekeningAtasNamaPerusahaan,
                formPernyataanPeserta:formUploadBiro.value.formPernyataanPeserta,
              }
            }
            console.log(data)
            resetformUploadBiro()
            ElNotification({ title: 'Sukses', message: 'Sukses upload dan mengikuti paket', type: 'success', duration: 2500, })
            dialogFormUpload.value = false
          } else {
              ElNotification({ title: 'Error', message: 'Gagal upload dan mengikuti paket', type: 'error', duration: 2500, })
          }
        }).catch((err) => {
          // console.log(err)
          ElNotification({ title: 'Error', message: err, type: 'error', duration: 2500, })
        });
        // // checkdataBiro
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        // console.log(formUploadPersonal)

        checkdataPersonal.validate(formUploadPersonal.value).then(async(result) => {
          // console.log(result)
          if (result) {
            const data = {
              dataupload: {
                formPernyataanAdminsistrasi:formUploadPersonal.value.formPernyataanAdminsistrasi,
                formKTP: formUploadPersonal.value.formKTP,
                formSuratKuasa: formUploadPersonal.value.formSuratKuasa,
                formIzinPelakuTeknisBangunan: formUploadPersonal.value.formIzinPelakuTeknisBangunan,
                formSuratIzinUsahaKonstruksi: formUploadPersonal.value.formSuratIzinUsahaKonstruksi,
                formPernyataanPeserta:formUploadPersonal.value.formPernyataanPeserta,
              }
            }
            console.log(data)
            resetformUploadPersonal()
            ElNotification({ title: 'Sukses', message: 'Sukses upload dan mengikuti paket', type: 'success', duration: 2500, })
            dialogFormUpload.value = false
          } else {
            ElNotification({ title: 'Error', message: 'Gagal upload dan mengikuti paket', type: 'error', duration: 2500, })
          }
        }).catch((err) => {
          // console.log(err)
          ElNotification({ title: 'Error', message: err, type: 'error', duration: 2500, })
        });
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        checkdataCorporate.validate(formUploadCorporate.value).then(async(result) => {
          // console.log(result)
          if (result) {
            const data = {
              dataupload: {
                formPernyataanAdminsistrasi:formUploadCorporate.value.formPernyataanAdminsistrasi,
                formAktaPendirian: formUploadCorporate.value.formAktaPendirian,
                formNomorIndukBerusaha: formUploadCorporate.value.formNomorIndukBerusaha,
                formNomorPokokWajibPajak: formUploadCorporate.value.formNomorPokokWajibPajak,
                formKTP: formUploadCorporate.value.formKTP,
                formSuratKuasa: formUploadCorporate.value.formSuratKuasa,
                formPernyataanPeserta:formUploadCorporate.value.formPernyataanPeserta,
              }
            }
            console.log(data)
            resetformUploadCorporate()
            ElNotification({ title: 'Sukses', message: 'Sukses upload dan mengikuti paket', type: 'success', duration: 2500, })
            dialogFormUpload.value = false
          } else {
            ElNotification({ title: 'Error', message: 'Gagal upload dan mengikuti paket', type: 'error', duration: 2500, })
          }
        }).catch((err) => {
          // console.log(err)
          ElNotification({ title: 'Error', message: err, type: 'error', duration: 2500, })
        });
      }
    };
    
    const labelBiro = ref<any>({
      label1: '1. Form Pernyataan Administrasi',
      label2: '2. Akta Pendirian',
      label3: '3. Nomor Induk Berusaha (NIB)',
      label4: '4. Nomor Pokok Wajib Pajak (NPWP)',
      label5: '5. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',
      label6: '6. Surat Izin Usaha Jasa Konstruksi (SIUJK)',
      label7: '7. Nomor Pokok Wajib Pajak Reklame Daerah (NPWPD)',
      label8: '8. Rekening Atas Nama Perusahaan',
      label9: '9. Surat Pernyataan Peserta',
    })
    const getIntiateBiro = () => ({
      uploadPernyataanAdministrasi: {},
      uploadAktaPendirian: {},
      uploadNomorIndukBerusaha: {},
      uploadNomorPokokWajibPajak: {},
      uploadIzinPelakuTeknisBangunan: {},
      uploadSuratIzinUsahaKonstruksi: {},
      uploadNomorPokokWajibPajakReklameDaerah: {},
      uploadRekeningAtasNamaPerusahaan: {},
      uploadPernyataanPeserta:{},
      formPernyataanAdminsistrasi:'',
      formAktaPendirian:'',
      formNomorIndukBerusaha: '',
      formNomorPokokWajibPajak: '',
      formIzinPelakuTeknisBangunan: '',
      formSuratIzinUsahaKonstruksi: '',
      formNomorPokokWajibPajakReklameDaerah: '',
      formRekeningAtasNamaPerusahaan: '',
      formPernyataanPeserta:'',
    });
    const formUploadBiro = ref(getIntiateBiro())

    const resetformUploadBiro = () => {
      formUploadBiro.value = getIntiateBiro()
      // console.log(formUploadPersonal)
    }

    const setFormUploadPernyataan = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formPernyataanAdminsistrasi = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formPernyataanAdminsistrasi = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formPernyataanAdminsistrasi = data
      }
    };
    const setUploadaktaPendirian = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formAktaPendirian = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formAktaPendirian = data
      }
    };
    const setUploadNIB = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formNomorIndukBerusaha = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formNomorIndukBerusaha = data
      }
    };
    const setUploadNPWP= (data) => {
        // console.log(formDataUser.value.jenis_entitas)
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formNomorPokokWajibPajak = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formNomorPokokWajibPajak = data
      }
    };
    const setUploadIPTB= (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formIzinPelakuTeknisBangunan = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formIzinPelakuTeknisBangunan = data
      }
    };
    const setUploadSIUJK = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formSuratIzinUsahaKonstruksi = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formSuratIzinUsahaKonstruksi = data
      }
    };
    const setUploadNPWPD = (data) => {
      formUploadBiro.value.formNomorPokokWajibPajakReklameDaerah = data
    };
    const setUploadRekeningPerusahaan = (data) => {
      formUploadBiro.value.formRekeningAtasNamaPerusahaan = data
    };
    const setUploadPernyataanPeserta = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formPernyataanPeserta = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formPernyataanPeserta = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formPernyataanPeserta = data
      }
    };
    
    const labelPersonal = ref<any>({
      label1: '1. Form Pernyataan Administrasi',
      label2: '2. KTP/SIM/PASPOR atau yang dikuasakan',
      label3: '3. Surat kuasa pengurusan - jika dikuasakan',
      label4: '4. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',
      label5: '5. Surat Izin Usaha Jasa Konstruksi (SIUJK)',
      label6: '6. Surat Pernyataan Peserta',
    })

    const getIntiatePersonal = () => ({
      uploadPernyataanAdministrasi: {},
      uploadKTP: {},
      uploadSuratKuasa: {},
      uploadIzinPelakuTeknisBangunan: {},
      uploadSuratIzinUsahaKonstruksi: {},
      uploadPernyataanPeserta:{},
      formPernyataanAdminsistrasi:'',
      formKTP: '',
      formSuratKuasa: '',
      formIzinPelakuTeknisBangunan: '',
      formSuratIzinUsahaKonstruksi: '',
      formPernyataanPeserta:'',
    });
    const formUploadPersonal = ref(getIntiatePersonal())

    const resetformUploadPersonal = () => {
      formUploadPersonal.value = getIntiatePersonal()
      // console.log(formUploadPersonal)
    }

    const setUploadKTP = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formKTP = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formKTP = data
      }
    };
    const setUploadSuratKuasa = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formSuratKuasa = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formSuratKuasa = data
      }
    };
      
    const labelCorporate = ref<any>({
      label1: '1. Form Pernyataan Administrasi',
      label2: '2. Akta Pendirian',
      label3: '3. Nomor Induk Berusaha (NIB)',
      label4: '4. Nomor Pokok Wajib Pajak (NPWP)',
      label5: '5. Identitas diri Direksi (KTP/SIM/PASPOR) / yang dikuasakan',
      label6: '6. Surat kuasa jika dikuasakan',
      label7: '7. Surat Pernyataan Peserta',
    })

    const getIntiateCorporate = () => ({
      uploadPernyataanAdministrasi: {},
      uploadAktaPendirian: {},
      uploadNomorIndukBerusaha: {},
      uploadNomorPokokWajibPajak: {},
      uploadKTP: {},
      uploadSuratKuasa: {},
      uploadPernyataanPeserta:{},
      formPernyataanAdminsistrasi:'',
      formAktaPendirian: '',
      formNomorIndukBerusaha: '',
      formNomorPokokWajibPajak: '',
      formKTP: '',
      formSuratKuasa: '',
      formPernyataanPeserta:'',
    });
    const formUploadCorporate = ref(getIntiateCorporate())

    const resetformUploadCorporate = () => {
      formUploadCorporate.value = getIntiateCorporate()
      // console.log(formUploadPersonal)
    }

    return {
      getAssetPath,
      parserColumnValue,
      dataShown,
      tableData,
      center,
      nilaiBatasBawah,
      markerOnClick,
      downloadItem,
      goToBack,
      dialogFormUpload,
      formLabelWidth,
      formDataUser,
      formUploadBiro,
      labelBiro,
      setFormUploadPernyataan,
      setUploadaktaPendirian,
      setUploadNIB,
      setUploadNPWP,
      setUploadPernyataanPeserta,
      setUploadIPTB,
      setUploadSIUJK,
      setUploadNPWPD,
      setUploadRekeningPerusahaan,
      formUploadPersonal,
      labelPersonal,
      submitFormUpload,
      setUploadKTP,
      setUploadSuratKuasa,
      labelCorporate,
      formUploadCorporate,
      refFormBiro,
      checkdataBiro,
      resetformUploadBiro,
      checkdataPersonal,
      resetformUploadPersonal,
      checkdataCorporate,
      resetformUploadCorporate,
      CircleCheck,
      timelines
    };
  },
});
</script>