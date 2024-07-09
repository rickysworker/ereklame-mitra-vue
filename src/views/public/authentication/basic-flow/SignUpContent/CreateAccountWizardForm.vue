<template>
  <VForm ref="refVFormData" class="mx-auto mw-600px w-100 pt-15 pb-10" novalidate id="kt_create_account_form"
    @submit="handleStep" :validation-schema="formDataValSchema">
    <CreateAccountStep1 :form-data="formData"></CreateAccountStep1>
    <CreateAccountStep2 :form-data="formData"></CreateAccountStep2>
    <CreateAccountStep3 :form-data="formData"></CreateAccountStep3>
    <div class="d-flex flex-stack pt-15">
      <div class="mr-2">
        <el-button color="#e9f3ff" :loading="loadingRegister" size="large" data-kt-stepper-action="previous"
          @click="previousStep" class="text-primary">
          <i class="bi bi-arrow-left fs-3 me-2 ms-0 text-primary"></i>
          Kembali
        </el-button>
      </div>
      <div>
        <el-button v-if="currentStepIndex === totalSteps - 1 && isOpenSubmit === true" color="#1B84FF" :loading="loadingRegister" size="large"
          data-kt-stepper-action="submit" @click="doRegister">
          Submit
          <i class="bi bi-check-lg fs-3 ms-2 me-0 text-white"></i>
        </el-button>
        <el-button v-else color="#1B84FF" :loading="loadingRegister" size="large" @click="handleStep">
          Selanjutnya
          <i class="bi bi-arrow-right fs-3 ms-2 me-0 text-white"></i>
        </el-button>
      </div>
    </div>

    <!-- Pop up -->
    <div v-if="isOpen" class="popup-overlay">
      <div class="popup-content">
        <div class="card-header text-center mb-5">
          <h2> KETENTUAN ONLINE REGISTRASI VENDOR EREKLAME</h2>
          <p style="border-bottom: inset"></p>
        </div><br>
        <!-- Close button -->
        <!-- <span @click="closePopup" class="close-button">&times;</span> -->
        
        <!-- Popup content -->
        <div class="popup-scroll">
          <h2 style="border-bottom: double">I. KETENTUAN UMUM</h2>
          
          <p class="m-3">1. Sistem Online Procurement adalah perangkat lunak aplikasi yang bertujuan memfasilitasi Vendor agar dapat melakukan transaksi pengadaan barang dan jasa melalui media internet.</p>
          <p class="m-3">2. Vendor wajib tunduk pada persyaratan yang tertera dalam ketentuan ini serta kebijakan lain yang ditetapkan oleh PT. Anggada Duta Wisesa sebagai pengelola situs https://vendor.pengadaan.com perusahaan yang melakukan proses pengadaan melalui Pengadaan.com.</p>
          <p class="m-3">3. Transaksi melalui Sistem Online Procurement hanya boleh dilakukan/diikuti oleh vendor yang sudah terdaftar dan teraktivasi untuk bisa mengikuti transaksi secara elektronik.</p><br>


          <h2 style="border-bottom: double">II. PERSYARATAN KEANGGOTAAN E-PROCUREMENT <a href="https://pengadaan.com">Pengadaan.com</a></h2>
          
          <p class="m-3">1. Vendor harus berbentuk badan usaha atau perseorangan dan dianggap mampu melakukan perbuatan hukum.</p>
          <p class="m-3">2. Untuk mendapatkan akun dalam Sistem Online Procurement, calon Vendor terlebih dahulu harus melakukan registrasi online dengan data yang benar dan akurat, sesuai dengan keadaan yang sebenarnya.</p>
          <p class="m-3">3. Calon Vendor dapat melakukan transaksi melalui Sistem Online Procurement, apabila telah menerima konfirmasi aktivasi keanggotaannya dari Sistem Online Procurement.</p>
          <p class="m-3">4. Satu badan usaha hanya bisa memiliki satu akun yang sesuai dengan email serta NPWP dari badan usaha tersebut.</p>
          <p class="m-3">5. Vendor wajib memperbaharui data perusahaannya jika tidak sesuai lagi dengan keadaan yang sebenarnya atau jika tidak sesuai dengan ketentuan ini.</p>
          <p class="m-3">6. Akun dalam Sistem Online Procurement akan berakhir apabila:
            <p class="m-3"> a. Vendor mengundurkan diri dengan cara mengirimkan email atau surat kepada PT. Anggada Duta Wisesa sebagai pengelola situshttps://vendor.pengadaan.com dan mendapatkan email atau surat konfirmasi atas pengunduran dirinya.
            </p>
            <p class="m-3">b. Melanggar ketentuan yang telah ditetapkan oleh PT. Anggada Duta Wisesa sebagai pengelola situs https://vendor.pengadaan.com dan mendapatkan email atau surat konfirmasi atas pengunduran dirinya.
            </p>
            <p class="m-3">c. PT. Anggada Duta Wisesa sebagai pengelola situshttps://vendor.pengadaan.com berhak menutup akun dan mengirimkan email atau surat konfirmasi atas penutupan akun.</p>
          </p>
          <p class="m-3">7. Vendor setuju bahwa transaksi melalui Sistem Online Procurement tidak boleh menyalahi peraturan perundangan maupun etika bisnis yang berlaku di Indonesia.</p>
          <p class="m-3">8. Vendor tunduk pada semua peraturan yang berlaku di Indonesia yang berhubungan dengan, tetapi tidak terbatas pada, penggunaan jaringan yang terhubung pada jasa dan transmisi data teknis, baik di wilayah Indonesia maupun ke luar dari wilayah Indonesia melalui Sistem Online Procurement yang sesuai Undang-Undang Republik Indonesia Nomor 11, Tahun 2008, Tentang Informasi dan Transaksi Elektronik (UU ITE).</p>
          <p class="m-3">9. Vendor menyadari bahwa usaha apapun untuk dapat menembus sistem komputer dengan tujuan memanipulasi Sistem Online Procurement merupakan tindakan melanggar hukum.</p>
          <p class="m-3">10. PT. Anggada Duta Wisesa sebagai pengelola situs https://vendor.pengadaan.comberhak memutuskan perjanjian dengan Vendor secara sepihak apabila Vendor dianggap tidak dapat menaati ketentuan yang ada.</p><br>

          <h2 style="border-bottom: double">III. TANGGUNG JAWAB PENYEDIA BARANG DAN JASA</h2>
          <p class="m-3">1. Vendor bertanggung jawab atas penjagaan kerahasiaan password‐nya dan bertanggung jawab atas transaksi dan kegiatan lain yang menggunakan akun miliknya.</p>
          <p class="m-3">2. Vendor setuju untuk segera memberitahukan kepada PT. Anggada Duta Wisesa sebagai pengelola situs https://vendor.pengadaan.com apabila mengetahui adanya penyalahgunaan akun miliknya oleh pihak lain yang tidak berhak dan/atau jika ada gangguan keamanan atas akun miliknya itu.</p><br>

          <h2 style="border-bottom: double">IV. PERUBAHAN KETENTUAN</h2>
          <p class="m-3">1. PT. Anggada Duta Wisesa sebagai pengelola situs 
            <a href="https://vendor.pengadaan.com "> https://vendor.pengadaan.com </a> dapat memperbaiki, menambah, atau mengurangi ketentuan ini setiap saat, dengan atau tanpa pemberitahuan sebelumnya. Setiap Vendor terikat dan tunduk kepada ketentuan yang telah diperbaiki/ditambah/dikurangi.</p>
        </div>
        <div class="row mb-0" style="border-top:inset">
          <div class="d-flex align-items-center form-label mb-3 mt-5">
            <div class="form-check form-check-custom form-check-solid">
              <Field v-model="formData.term_agreement" name="term_agreement" v-slot="{ value, field, errorMessage }">
                <el-switch v-model="formData.term_agreement" style="--el-switch-on-color: var(--bs-primary);"
                  :active-value='true' :inactive-value='false' size="large" @change="changeAggrement" />
              </Field>
              <!-- <Field class="form-check-input" type="checkbox" name="toc" value="1" /> -->
              <span class="form-check-label fw-semibold text-gray-700 fs-6">
                Saya menyetujui
                <a class="ms-1 link-primary">Prasyarat dan kondisi</a>.
              </span>
            </div>
          </div>
          <ErrorMessage name="term_agreement" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
        </div>
        <div style="float:right">
          <el-button v-if="currentStepIndex === totalSteps - 1 && isOpenSubmit == true" color="#1B84FF" :loading="loadingRegister" size="large"
            data-kt-stepper-action="submit" @click="closePopup">
            Selesai
            <i class="bi bi-check-lg fs-3 ms-2 me-0 text-white"></i>
          </el-button>
        </div>
      </div>
    </div>
  </VForm>
</template>

<script lang="ts">
import { defineComponent, computed, nextTick, onMounted, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { StepperComponent } from "@/assets/ts/components";

import { useForm } from "vee-validate";
import Swal from "sweetalert2/dist/sweetalert2.js";
import type {
  IStep1,
  IStep2,
  IStep3,
  ICreateAccount,
} from "./types";
import CreateAccountStep1 from "./steps/CreateAccountStep1.vue";
import CreateAccountStep2 from "./steps/CreateAccountStep2.vue";
import CreateAccountStep3 from "./steps/CreateAccountStep3.vue";
import { ElNotification, ElMessageBox } from 'element-plus';
import { useRouter } from "vue-router";
import ApiService from "@/core/services/ApiService";
// import form_npwp_body_1  from './steps/CreateAccountStep2.vue';

export default defineComponent({
  name: "create-account-wizard-form",
  components: {
    VForm,
    CreateAccountStep1,
    CreateAccountStep2,
    CreateAccountStep3,
    StepperComponent,
    Field,
    ErrorMessage
  },
  props: {
    stepperEl: HTMLElement,
  },
  setup(props) {
    const router = useRouter();

    const currentStepIndex = ref(0);
    const stepperObj = ref<StepperComponent | null>(null);
    const refVFormData = ref<any>();
    const isOpen = ref<Boolean>(false);
    const isOpenSubmit = ref<Boolean>(false);
    const formData = ref<ICreateAccount>({
      jenis_penyelenggara: null,
      jenis_entitas: null,
      npwp_perusahaan: null,
      email_perusahaan: null,
      telepon_perusahaan: null,
      nama_perusahaan:null,
      alamat_perusahaan:null,
      npwp_pimpinan_perusahaan: null,
      email_pimpinan_perusahaan: null,
      telepon_pimpinan_perusahaan: null,
      nama_pimpinan_perusahaan:null,
      alamat_pimpinan_perusahaan:null,
      npwp_pj_perusahaan: null,
      email_pj_perusahaan: null,
      telepon_pj_perusahaan: null,
      jabatan_pj_perusahaan: null,
      nama_pj_perusahaan:null,
      alamat_pj_perusahaan:null,
      password: null,
      password_confirmation: null,
      term_agreement: null,
    });
    const closePopup = () => {
      isOpen.value = false;
    };
    const createAccountSchema = [
      Yup.object().shape({
        jenis_penyelenggara: Yup.string().required("Jenis Penyelenggara Harus Dipilih"),
        jenis_entitas: Yup.string().when('jenis_penyelenggara', {
          is: 'pemilik-reklame',
          then: (formDataValSchema) => formDataValSchema.required("Jenis Entitas Harus Dipilih"),
        }),
      }),
      Yup.object().shape({
        email_perusahaan: Yup.string().email().required("Email Perusahaan Harus Diisi").label("Email Perusahaan"),
        npwp_perusahaan: Yup.string().required("NPWP Perusahaan Harus Diisi"),
        telepon_perusahaan: Yup.string().required("Telepon Perusahaan Harus Diisi"),

        npwp_pimpinan_perusahaan: Yup.string().required("NPWP Pimpinan Perusahaan Harus Diisi"),
        email_pimpinan_perusahaan: Yup.string().email().required("Email Pimpinan Perusahaan Harus Diisi").label("Email Pimpinan Perusahaan"),
        telepon_pimpinan_perusahaan: Yup.string().required("Telepon Pimpinan Perusahaan Harus Diisi"),

        npwp_pj_perusahaan: Yup.string().required("NPWP Penanggung Jawab Perusahaan Harus Diisi"),
        email_pj_perusahaan: Yup.string().email().required("Email Penanggung Jawab Perusahaan Harus Diisi").label("Email Penanggung Jawab Perusahaan"),
        telepon_pj_perusahaan: Yup.string().required("Telepon Penanggung Jawab Perusahaan Harus Diisi"),
        jabatan_pj_perusahaan : Yup.string().required("Jabatan Penanggung Jawab Perusahaan Harus Diisi"),
      }),
      Yup.object().shape({
        // email_credential: Yup.string().email().required("Email Credential Harus Diisi").label("Email Credential"),
        password: Yup.string().required('Password Harus Diisi'),
        password_confirmation: Yup.string().oneOf([Yup.ref('password')], 'Password harus sama').required("Password harus sama"),
        // term_agreement: Yup.boolean().oneOf([true], 'Term & Agreement Harus Diisi').required('Term & Agreement Harus Diisi'),
      }),

    ];

    const formDataValSchema = computed(() => {
      return createAccountSchema[currentStepIndex.value];
    });
    onMounted(() => {
      stepperObj.value?.goFirst();
      currentStepIndex.value = 0;
      nextTick(() => {
        if (props.stepperEl) {
          stepperObj.value = StepperComponent.createInsance(props.stepperEl);
        }
      });
    });
    const changeAggrement = () =>{
        if(formData.value.term_agreement){
          isOpenSubmit.value = true
        }
        else{
          isOpenSubmit.value = false
        }
    }
    const handleStep = () => {
      refVFormData.value.validate().then(result => {
        // console.log(result)
        if (result.valid) {
          currentStepIndex.value++;
          if (!stepperObj.value) {
            return;
          }
          if(currentStepIndex.value == 2){
            isOpen.value = true
          }
          stepperObj.value.goNext();
        }
        else{
          if(currentStepIndex.value === 1){
            if(result.errors.npwp_perusahaan || result.errors.email_perusahaan || result.errors.telepon_perusahaan ){
              const targetDiv = document.getElementById('form_npwp_body_1');
              if(targetDiv){
                targetDiv.className = 'show'
              }
              // stepcollapse1.value.classList.toggle('show');
            }
            else if(result.errors.npwp_pimpinan_perusahaan || result.errors.email_pimpinan_perusahaan || result.errors.telepon_pimpinan_perusahaan ){
              const targetDiv = document.getElementById('form_npwp_body_2');
              if(targetDiv){
                targetDiv.className = 'show'
              }
              // stepcollapse1.value.classList.toggle('show');
            }
            else if(result.errors.npwp_pj_perusahaan || result.errors.email_pj_perusahaan || result.errors.telepon_pj_perusahaan || result.errors.jabatan_pj_perusahaan ){
              const targetDiv = document.getElementById('form_npwp_body_3');
              if(targetDiv){
                targetDiv.className = 'show'
              }
              // stepcollapse1.value.classList.toggle('show');
            }
            ElNotification({ title: 'Error', message: 'Silahkan dilengkapi kembali form input anda', type: 'error', duration: 1500, })
          }
        }
      })
    };
    const previousStep = () => {
      currentStepIndex.value--;
      if (!stepperObj.value) {
        return;
      }
      stepperObj.value.goPrev();
    };

    const totalSteps = computed(() => {
      if (stepperObj.value) {
        return stepperObj.value.totalStepsNumber;
      } else {
        return 1;
      }
    });

    const loadingRegister = ref<Boolean>(false);
    const doRegister = () => {
      refVFormData.value.validate().then(result => {
          // console.log(result)
        if (result.valid) {
          Swal.fire({
          title: 'Perhatian',
          text: `Apakah anda yakin dengan data yang telah diinput?` ,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Ya, saya yakin!',
          cancelButtonText: 'Tidak, saya tidak yakin'
        }).then((result) => {
          if (result.isConfirmed) {
            return new Promise((resolve, reject) => {
              setTimeout(() => {
                // 907351191036000
                console.log(formData.value)
                ApiService.post('/referensi/get-npwp', { data: formData.value }).then((resp) => {
                  console.log(resp.data)
                  loadingRegister.value = true;
                  let resApi = {};
                  if (resp.status === 200) {
                    if(resp.data.success === false){
                      resApi = {
                        data: {},
                        status : resp.data.success,
                        message: 'Data tidak dapat di simpan'
                      }
                      Swal.fire(
                        'Batal',
                        'Silahkan periksa kembali data anda.',
                        'error'
                      );
                    }
                    else{
                      resApi = {
                        data: resp.data.data,
                        status : resp.data.success,
                        message: 'Data berhasil simpan'
                      };

                      Swal.fire(
                        'Submitted!',
                        `Data anda telah berhasil disimpan`,
                        'success'
                      );
                    }
                  } else {
                    resApi = {
                      data: {},
                      status : resp.data.success,
                      message: 'Data tidak dapat di simpan'
                    }
                    Swal.fire(
                      'Batal',
                      'Silahkan periksa kembali data anda.',
                      'error'
                    );
                  }
                  resolve(resApi); // Resolve the promise after 2000ms
                })
              }, 500);
            });
            // Perform the confirmed action here, such as form submission
          } else if (result.dismiss === Swal.DismissReason.cancel) {
            Swal.fire(
              'Batal',
              'Silahkan periksa kembali data anda.',
              'error'
            );
          }
        });
          // ElMessageBox.confirm(
          //   'Sudah yakin dengan data yang diinput?',
          //   'Konfirmasi', { confirmButtonText: 'Ok', cancelButtonText: 'Batal', type: 'warning', }
          // ).then(() => {
          //   loadingRegister.value = true;
          //   // API
          //   setTimeout(() => {
          //     stepperObj.value?.goFirst();
          //     currentStepIndex.value = 0;
          //     refVFormData.value.resetForm();

          //     //////
          //     loadingRegister.value = false;
          //     ElNotification({ title: 'Success', message: 'Berhasil Membuat Akun', type: 'success', duration: 1500, })
          //     router.push({
          //       name: 'sign-in',
          //     });
          //   }, 3000)

          // }).catch(() => { })
        }
      })
    };

    return {
      refVFormData,
      handleStep,
      previousStep,
      doRegister,
      currentStepIndex,
      totalSteps,
      formData,
      isOpenSubmit,
      isOpen,
      closePopup,changeAggrement,
      formDataValSchema,
      loadingRegister,
    };
  }
});


</script>

<style scoped>
/* Styles for the popup */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); /* semi-transparent black background */
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 100px;
}

.popup-content {
  background-color: white;
  padding: 20px;
  border-radius: 5px;
}
.popup-scroll {
  max-height: 60vh; /* Set max height for scrolling */
  overflow-y: auto; /* Enable vertical scrolling */
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
}
</style>