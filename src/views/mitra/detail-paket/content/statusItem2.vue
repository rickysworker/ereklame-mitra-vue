<template>
    <div v-loading="!loadall"  :class="{ 'loading-margin': !loadall }">
      <!--begin::Timeline item-->
      <div v-if="penyampaianDokumenStatus">
        <div v-if="status && !statusDone" class="flex-warp">
          <el-button color="#1B84FF" :loading="false" @click="getDokumen()">
            <span class="fw-bolder me-2">Ikuti Paket</span
            ><i class="bi bi-bookmark-plus-fill fs-4 text-white"></i>
          </el-button>
        </div>
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Pembukaan Paket &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Paket Telah Di ikuti &nbsp;<i
              class="bi bi-patch-check-fill fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-if="verifDokKualifStatus">
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2"
            >Verifikasi Dokumen berlangsung &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Verifikasi Dokumen &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Verifikasi Dokumen Selesai &nbsp;<i
              class="bi bi-patch-check-fill fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="pengumumanVerifikasiStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Periode Pengumuman &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <!-- <div v-if="status  && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2 "> Pengumuman Sedang Berlangsung
          &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
          </span>
        </div> -->
        <div v-if="(status && statusDone) || (status && !statusDone)">
          <span class="badge badge-light-success fs-7 p-2"
            >Pengumuman Hasil Verifikasi Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="AanWijzingStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Aanwijzing &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2"
            >Informasi Aanwijzing &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Aanwijzing Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="peninjauanKondisiStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Peninjauan Kondisi &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2"
            >Peninjauan Kondisi Berlangsung &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Peninjauan Kondisi Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="jaminanPenawaranStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Pembayaran Uang Jaminan &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2"
            >Tahap Pembayaran Uang Jaminan Berlangsung &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Tahap Pembayaran Uang Jaminan Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-if="verifPembayaranJaminanStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Verifikasi Uang Jaminan &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2"
            >Tahap Verifikasi Uang Jaminan berlangsung &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Tahap Verifikasi Uang Jaminan Selesai &nbsp;<i
              class="bi bi-patch-check-fill fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="pengumumanPenawaranStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Pengumuman Penawaran &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <!-- <div v-if="status  && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2 ">Tahap Pengumuman Penawaran Berlangsung
          &nbsp;<i class="bi bi-info-circle-split fs-8 text-primary"></i>
          </span>
        </div> -->
        <div v-if="(status && statusDone) || (status && !statusDone)">
          <span class="badge badge-light-success fs-7 p-2"
            >Tahap Pengumuman Penawaran Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="pengembalianUangJaminanPenawaranStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Pengembalian Uang Jaminan &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2">
            Tahap Pengembalian Uang Jaminan Berlangsung &nbsp;<i
              class="bi bi-info-circle-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2">
            Tahap Pengembalian Uang Jaminan Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="penawaranStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Dokumen Penawaran &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2"
            >Tahap Dokumen Penawaran Berlangsung &nbsp;<i
              class="bi bi-send-fill fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Tahap Dokumen Penawaran Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-if="verifPenawaranStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Verifikasi Dokumen Penawaran &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2"
            >Tahap Verifikasi Dokumen Penawaran berlangsung &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Tahap Verifikasi Dokumen Penawaran Selesai &nbsp;<i
              class="bi bi-patch-check-fill fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="pengumumanPemenangStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Pengumuman & Penetapan Pemenang &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <!-- <div v-if="status  && !statusDone">
            <span class="badge badge-light-primary fs-7 p-2 ">Pengumuman & Penetapan Pemenang Berlangsung
              &nbsp;<i class="bi bi-send-fill fs-8 text-primary"></i>
            </span>
        </div> -->
        <div v-if="(status && statusDone) || (status && !statusDone)">
          <span class="badge badge-light-success fs-7 p-2"
            >Pengumuman & Penetapan Pemenang Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="pengembalianUangJaminanStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Pengembalian Uang Jaminan &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2">
            Tahap Pengembalian Uang Jaminan Berlangsung &nbsp;<i
              class="bi bi-info-circle-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2">
            Tahap Pengembalian Uang Jaminan Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="pelunasanStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Pembayaran Uang Pelunasan &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2"
            >Tahap Pembayaran Uang Pelunasan Berlangsung &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Tahap Pembayaran Uang Pelunasan Telah Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-if="verifPelunasanStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Tahap Verifikasi Uang Pelunasan &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone">
          <span class="badge badge-light-primary fs-7 p-2"
            >Tahap Verifikasi Uang Pelunasan berlangsung &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Tahap Verifikasi Uang Pelunasan Selesai &nbsp;<i
              class="bi bi-patch-check-fill fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="PKSStatus">
        <div v-if="(!status && !statusDone) || (!status && statusDone)">
          <span class="badge badge-light-info fs-7 p-2"
            >Menunggu Penandatanganan PKS &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-info"
            ></i>
          </span>
        </div>
        <div v-if="status && !statusDone" class="d-flex flex-warp">
          <span class="badge badge-light-primary fs-7 p-2"
            >Penandatanganan PKS berlangsung &nbsp;<i
              class="bi bi-hourglass-split fs-8 text-primary"
            ></i>
          </span>
        </div>
        <div v-if="status && statusDone">
          <span class="badge badge-light-success fs-7 p-2"
            >Penandatanganan PKS Selesai &nbsp;<i
              class="bi bi-envelope fs-8 text-success"
            ></i>
          </span>
        </div>
      </div>
      <div v-else-if="rejectedStatus">
        <span class="badge badge-light-danger fs-7 p-2"
          >Tidak Lolos &nbsp;<i class="bi bi-x-circle-fill fs-8 text-danger"></i>
        </span>
      </div>

      <!-- Modal Penyampaian Dokumen -->
      <el-dialog
        v-model="dialogFormUpload"
        title="Formulir Persyaratan Dokumen"
        class="fw-bolder"
        top="7vh"
        width="80%"
        :close-on-click-modal="false"
      >
        <div class="mb-2">
          <span>Download Formulir : </span>
        </div>
        <div
          class="d-flex flex-row flex-wrap justify-content-between overflow-auto mb-5"
        >
          <div>
            <a
              :href="
                getAssetPath(
                  'media/file/FORMULIR PERSYARATAN ADMINISTRASI PESERTA.docx'
                )
              "
              class="text-primary"
              :loading="false"
              size="large"
              style="text-decoration: underline"
              download
              >Formulir Persyaratan Administrasi &nbsp;<i
                class="bi bi-download fs-4 text-primary"
              ></i>
            </a>
          </div>
          <div>
            <a
              :href="getAssetPath('media/file/SURAT PERNYATAAN PESERTA.docx')"
              class="text-primary"
              :loading="false"
              size="large"
              style="text-decoration: underline"
              >Formulir Pernyataan Peserta &nbsp;<i
                class="bi bi-download fs-4 text-primary"
              ></i>
            </a>
          </div>
        </div>
        <div class="separator border-dark mb-5"></div>
        <div class="mb-2">
          <span>Upload Dokumen : </span>
        </div>
        <div v-loading="!loadDok">
          <template v-for="(item, index) in dokMitra" :key="item.code">
            <Field
              v-model="item.file"
              :name="item.kode"
              v-slot="{ value, field, errorMessage }"
            >
              <UploadSingleFile
                v-bind="field"
                :model-value="value"
                :object="item.file"
                :label="item.label"
                :labelValue="item.kode"
                :urutan="item.urutan"
                :file-acceptable="item.acceptable_format"
                @uploadSingleFile="onFileSelected(index, $event)"
              >
              </UploadSingleFile>
              <p class="text-danger">{{ errorMessage }}</p>
            </Field>
            <div class="separator border-secondary my-2"></div>
          </template>
        </div>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="dialogFormUpload = false">Cancel</el-button>
            <el-button type="primary" @click="submitFormUpload">
              Confirm
            </el-button>
          </div>
        </template>
      </el-dialog>
      <!-- End Modal Penyampaian Dokumen -->
      <!--end::Timeline item-->
    </div>
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, onMounted, watch } from "vue";
import { useForm, Field, Form } from "vee-validate";
import { ElNotification } from "element-plus";
import UploadSingleFile from "@/components/base/UploadSingleFile.vue";
import * as Yup from "yup";
import ApiService from "@/core/services/ApiService";
import { useRouter, useRoute } from "vue-router";
import Swal from "sweetalert2";

export default defineComponent({
  name: "status-Item-2",
  components: {
    UploadSingleFile,
    Field,
    Form,
  },
  props: {
    objectValue: String,
    current_timeline: { type: Object || null, required: true },
    id: { type: String, required: false },
  },
  emit: ["statusItem2s"],
  inheritAttrs: false, // Prevent automatic inheritance of listeners
  setup(props, { emit }) {
    let timelines_process = ref<any>();
    const router = useRouter();
    
    const loadall = ref(false);
    const loadDok = ref(false);
    
    const idPaket = ref<any>(router.currentRoute.value.params.id);

    const formDataUser = ref<any>(
      localStorage.getItem("data_user") !== "undefined"
        ? JSON.parse(localStorage.getItem("data_user") as string)
        : {}
    );
    const dialogFormUpload = ref(false);
    const status = ref<any>();
    const statusDone = ref<any>();
    const penyampaianDokumenStatus = ref(false);
    const verifDokKualifStatus = ref(false);
    const pengumumanVerifikasiStatus = ref(false);
    const AanWijzingStatus = ref(false);
    const peninjauanKondisiStatus = ref(false);
    const jaminanPenawaranStatus = ref(false);
    const verifPembayaranJaminanStatus = ref(false);
    const pengumumanPenawaranStatus = ref(false);
    const pengembalianUangJaminanPenawaranStatus = ref(false);
    const penawaranStatus = ref(false);
    const verifPenawaranStatus = ref(false);
    const pengumumanPemenangStatus = ref(false);
    const pengembalianUangJaminanStatus = ref(false);
    const pelunasanStatus = ref(false);
    const verifPelunasanStatus = ref(false);
    const PKSStatus = ref(false);
    const acceptedStatus = ref(false);
    const rejectedStatus = ref(false);
    const dataNotSuccess = ref(false);
    const checkdataBiro = Yup.object().shape({
      formPernyataanPeserta: Yup.string()
        .nullable()
        .required("Form Pernyataan Peserta Harap di isi"),
      formRekeningAtasNamaPerusahaan: Yup.string()
        .nullable()
        .required("Form Rekening Harap di isi"),
      formSuratIzinUsahaKonstruksi: Yup.string()
        .nullable()
        .required("Form SIUK Harap di isi"),
      formIzinPelakuTeknisBangunan: Yup.string()
        .nullable()
        .required("Form IPTB Harap di isi"),
      formNomorPokokWajibPajak: Yup.string()
        .nullable()
        .required("Form NPWP Harap di isi"),
      formNomorIndukBerusaha: Yup.string()
        .nullable()
        .required("Form NIB Harap di isi"),
      formAktaPendirian: Yup.string()
        .nullable()
        .required("Form Akta Pendirian Harap di isi"),
      formPersyaratanAdminstrasi: Yup.string()
        .nullable()
        .required("Form Persyaratan Administrasi tidak boleh kosong"),
    });

    const schema = Yup.object({
      dokMitra: Yup.array().of(
        Yup.object({
          file: Yup.object({
            url: Yup.string()
              .required("URL file wajib diisi")
              .url("URL tidak valid"),
          }).required("File wajib diunggah"),
        })
      ),
    });
    const checkdataPersonal = Yup.object().shape({
      formPernyataanPeserta: Yup.string()
        .nullable()
        .required("Form Pernyataan Peserta Harap di isi"),
      formSuratIzinUsahaKonstruksi: Yup.string()
        .nullable()
        .required("Form SIUK Harap di isi"),
      formIzinPelakuTeknisBangunan: Yup.string()
        .nullable()
        .required("Form IPTB Harap di isi"),
      formSuratKuasa: Yup.string()
        .nullable()
        .required("Form Surat Kuasa Harap di isi"),
      formKTP: Yup.string()
        .nullable()
        .required("Form KTP / SIM / Paspor Harap di isi"),
      formPersyaratanAdminstrasi: Yup.string()
        .nullable()
        .required("Form Persyaratan Administrasi tidak boleh kosong"),
    });

    const checkdataCorporate = Yup.object().shape({
      formPernyataanPeserta: Yup.string()
        .nullable()
        .required("Form Pernyataan Peserta Harap di isi"),
      formNomorPokokWajibPajak: Yup.string()
        .nullable()
        .required("Form NPWP Harap di isi"),
      formIzinPelakuTeknisBangunan: Yup.string()
        .nullable()
        .required("Form IPTB Harap di isi"),
      formNomorIndukBerusaha: Yup.string()
        .nullable()
        .required("Form NIB Harap di isi"),
      formSuratKuasa: Yup.string()
        .nullable()
        .required("Form Surat Kuasa Harap di isi"),
      formKTP: Yup.string()
        .nullable()
        .required("Form KTP / SIM / Paspor Harap di isi"),
      formAktaPendirian: Yup.string()
        .nullable()
        .required("Form Akta Pendirian Harap di isi"),
      formPersyaratanAdminstrasi: Yup.string()
        .nullable()
        .required("Form Persyaratan Administrasi tidak boleh kosong"),
    });
    const dokMitra = ref<any>();

    const getDokumen = () => {
      dialogFormUpload.value = true;
      const param = {
        jenis_penyelenggara: formDataUser.value.jenis_penyelenggara,
        jenis_entitas: formDataUser.value.jenis_entitas,
      };
      // loadDok.value = true
      ApiService.post("mitra/get-info-file-upload", param)
        .then((response) => {
          // console.log(response)
          dokMitra.value = response.data.data;
          
          loadDok.value = true
        })
        .catch((err) => {
          ElNotification({
            title: "Error",
            message: err.response.data.message,
            type: "error",
            duration: 2500,
          });
        });
    };
    onMounted(() => {});

    const { handleSubmit, errors } = useForm({
      validationSchema: schema,
    });

    const onFileSelected = (index, file) => {
      if (file) {
        dokMitra.value[index].file = {
          url: file,
          file_name: file.name,
        };
      }
    };
    const submitFormUpload = handleSubmit((values) => {
      Swal.fire({
        title: "<strong>Daftar Paket</strong>",
        icon: "info",
        html: `
          Apakah anda yakin melakukan pendaftaran pada paket ini? 
        `,
        // showCloseButton: true,
        showCancelButton: true,
        allowOutsideClick: false,
        focusConfirm: false,
        confirmButtonText: `
          <i class="fa fa-thumbs-up"></i> Yes
        `,
        confirmButtonAriaLabel: "Thumbs up, great!",
        cancelButtonText: `
          <i class="fa fa-times"></i> No
        `,
        cancelButtonAriaLabel: "Thumbs down",
      }).then((result) => {
        if (result.isConfirmed) {
          const data = dokMitra.value.find((x) => x.file === undefined);
          // console.log(data)
          if (data) {
            ElNotification({
              title: "Error",
              message: `Error pada ${data.label}. Silahkan diperhatikan kembali !`,
              type: "error",
              duration: 3000,
            });
          } else {
            const item = dokMitra.value.find((x) => x.file.file_name === null);
            if (item) {
              ElNotification({
                title: "Error",
                message: `Error pada ${item.label}. Silahkan diperhatikan kembali !`,
                type: "error",
                duration: 3000,
              });
            } else {
              ApiService.post("mitra/penyampaian-dokumen/confirm", {
                paket_id: idPaket.value,
              })
                .then((response) => {
                  emit("statusItem", "done");
                  ElNotification({
                    title: "Success",
                    message: "Anda berhasil mendaftar paket ini!",
                    type: "success",
                    duration: 1500,
                  });

                  setTimeout(() => {
                    window.location.reload();
                  }, 500);
                })
                .catch((err) => {
                  ElNotification({
                    title: "Error",
                    message: err.response.data.message,
                    type: "error",
                    duration: 2500,
                  });
                });
            }
          }
        } else if (result.isDenied) {
          Swal.fire("Changes are not saved", "", "info");
        }
      });
    });

    watch(
      () => props.current_timeline,
      (nD, oD) => {
        let data = props.current_timeline ? props.current_timeline : {};
        if (data) {
          status.value = false;
          statusDone.value = false;
          timelines_process.value = data;
          let today = new Date();
          let tanggal_awal = data ? new Date(data.start_date) : null;
          let kode = data.kode_timeline;
          loadall.value = true
          let statusTL = data.status_paket_mitra_timeline;

          statusTL = statusTL === "canceled" ? "FAIL" : statusTL;
          if (statusTL === "WAIT") {
            status.value = false;
          } else {
            status.value = true;
          }
          if (statusTL === "DONE") {
            statusDone.value = true;
          } else {
            statusDone.value = false;
          }
          if (statusTL === "FAIL") {
            penyampaianDokumenStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            verifDokKualifStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = true;
          }
          if (kode === "penyampaian-dok-persyaratan" && statusTL !== "FAIL") {
            penyampaianDokumenStatus.value = true;
            pengumumanVerifikasiStatus.value = false;
            verifDokKualifStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } 
          else if (kode === "verif-dok-persyaratan" && statusTL !== "FAIL") {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = true;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } 
          else if (
            kode === "pengumuman-dok-persyaratan" &&
            statusTL !== "FAIL"
          ) {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = true;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (kode === "aanwijzing" && statusTL !== "FAIL") {
            penyampaianDokumenStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            verifDokKualifStatus.value = false;
            AanWijzingStatus.value = true;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (
            kode === "tinjau-kondisi-existing" &&
            statusTL !== "FAIL"
          ) {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = true;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (kode === "pembayaran-jaminan" && statusTL !== "FAIL") {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = true;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (
            kode === "verif-pembayaran-jaminan" &&
            statusTL !== "FAIL"
          ) {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = true;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (
            kode === "pengumuman-mitra-tahap-penawaran" &&
            statusTL !== "FAIL"
          ) {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = true;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (kode === "pengembalian-jaminan" && statusTL !== "FAIL") {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = true;
            pengembalianUangJaminanStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (
            kode === "submit-dokumen-penawaran" &&
            statusTL !== "FAIL"
          ) {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = true;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (kode === "open-dokumen-penawaran" && statusTL !== "FAIL") {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = true;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (
            kode === "pengembalian-jaminan-penawaran" &&
            statusTL !== "FAIL"
          ) {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = true;
            pelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (
            kode === "penetapan-mitra-pemenang" &&
            statusTL !== "FAIL"
          ) {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = true;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (kode === "pelunasan" && statusTL !== "FAIL") {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pelunasanStatus.value = true;
            verifPelunasanStatus.value = false;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (kode === "verif-pelunasan" && statusTL !== "FAIL") {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = true;
            PKSStatus.value = false;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          } else if (kode === "pembahasan-pks" && statusTL !== "FAIL") {
            penyampaianDokumenStatus.value = false;
            verifDokKualifStatus.value = false;
            pengumumanVerifikasiStatus.value = false;
            AanWijzingStatus.value = false;
            peninjauanKondisiStatus.value = false;
            jaminanPenawaranStatus.value = false;
            verifPembayaranJaminanStatus.value = false;
            pengumumanPenawaranStatus.value = false;
            penawaranStatus.value = false;
            verifPenawaranStatus.value = false;
            pengumumanPemenangStatus.value = false;
            pengembalianUangJaminanPenawaranStatus.value = false;
            pengembalianUangJaminanStatus.value = false;
            pelunasanStatus.value = false;
            verifPelunasanStatus.value = false;
            PKSStatus.value = true;
            acceptedStatus.value = false;
            rejectedStatus.value = false;
          }
          
          loadall.value = true
        }
      },
      { deep: true } // Enable deep watch
    );

    return {
      getAssetPath,
      status,
      formDataUser,
      checkdataBiro,
      checkdataPersonal,
      checkdataCorporate,
      submitFormUpload,

      dialogFormUpload,
      timelines_process,
      penyampaianDokumenStatus,
      verifDokKualifStatus,
      pengumumanVerifikasiStatus,
      AanWijzingStatus,
      peninjauanKondisiStatus,
      jaminanPenawaranStatus,
      pengumumanPenawaranStatus,
      pengembalianUangJaminanPenawaranStatus,
      penawaranStatus,
      verifPenawaranStatus,
      pengumumanPemenangStatus,
      pelunasanStatus,
      verifPelunasanStatus,
      PKSStatus,
      acceptedStatus,
      rejectedStatus,
      statusDone,
      verifPembayaranJaminanStatus,
      pengembalianUangJaminanStatus,
      dokMitra,
      getDokumen,
      onFileSelected,
      loadall,
      loadDok
    };
  },
});
</script>
<style>
.swal2-container {
  z-index: 20000 !important;
}
.loading-margin {
  margin-right: 30px;
}
</style>
