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
        <div v-if="currentStepIndex === totalSteps - 1 && isOpenSubmit === true">
          <el-button color="#1B84FF" :loading="loadingRegister" size="large"
            data-kt-stepper-action="submit" @click="doRegister">
            Submit
            <i class="bi bi-check-lg fs-3 ms-2 me-0 text-white"></i>
          </el-button>
        </div>
        <div v-else>
          <el-button v-loading="loadingRegister" color="#1B84FF" :loading="loadingRegister" size="large" @click="handleStep">
            Selanjutnya
            <i class="bi bi-arrow-right fs-3 ms-2 me-0 text-white"></i>
          </el-button>
        </div>
      </div>
    </div>

    <!-- Pop up -->
    <div v-if="isOpen" class="popup-overlay" width="50%" >
      <div class="popup-content">
        <div class="card-header text-center">
          <h2 > SYARAT & KETENTUAN</h2>
          <p style="border-bottom: inset"></p>
        </div><br>
        <!-- Close button -->
        <!-- <span @click="closePopup" class="close-button">&times;</span> -->
        
        <!-- Popup content -->
        <div class="popup-scroll">

          <p style="border-bottom: inset">Dengan mengakses dan menggunakan website <a href="http://localhost:8081/ereklame-mitra/development/ereklame-mitra/st/#/">eReklame.go.id</a>, Pengguna secara tidak langsung telah setuju untuk mematuhi ketentuan layanan berikut. Untuk mempelajari lebih lanjut, silakan baca syarat dan ketentuan berikut ini.</p><br>
          <h2 style="border-bottom: double">I. UMUM</h2>
          
          <p class="m-3">Selamat datang di layanan yang dioperasikan oleh Unit Pengelola Jakarta Asset Management Centre BPAD DKI Jakarta. Pengguna diberikan akses ke situs website untuk dapat menggunakan layanan yang ditawarkan. Akses penggunaan layanan diatur oleh ketentuan layanan. Persyaratan layanan berlaku baik pengguna yang mendaftarkan akun dengan layanan e-Reklame atau pengguna yang tidak terdaftar. Pengguna setuju bahwa dengan mendaftar, mengakses, dan menggunakan layanan e-Reklame, anda telah menandatangani perjanjian secara hukum terkait penggunaan anda. Pengguna mengakui telah membaca, memahami, dan setuju untuk terikat dengan ketentuan layanan ini.</p><br>


          <h2 style="border-bottom: double">II. REGISTRASI </h2>
          
          <p class="m-3">Pengguna setuju dalam menggunakan situs e-Reklame Pengguna harus terdaftar sebagai anggota dengan memberikan informasi yang sebenar-benarnya. Pengguna harus berumur minimal 18 tahun dan mengerti tanggung jawab dalam penggunaan fasilitas website e-Reklame. Dengan melakukan pendaftaran maka Pengguna setuju dengan ketentuan yang telah diatur di dalamnya.</p><br>

          <h2 style="border-bottom: double">III. AKUN</h2>
          <p class="m-3">Pengguna bertanggung jawab dalam menjaga kerahasiaan akun Pengguna, kata sandi dan penggunaan akun baik dengan persetujuan maupun tanpa persetujuan Pengguna. Pengguna menyetujui persyaratan layanan atas nama penggunaan akun Pengguna, dan bertanggung jawab atas semua aktivitas yang terjadi di bawah akun Pengguna. Apabila terjadi penyalahgunaan akun, Pengguna wajib segera melaporkan kepada Unit Pengelola Jakarta Asset Management Centre BPAD DKI Jakarta.</p><br>

          <h2 style="border-bottom: double">IV. LAYANAN</h2>
          <p class="m-3">Pengguna difasilitasi untuk dapat melakukan penyelenggaraan reklame di atas aset milik Pemprov DKI Jakarta, maka Pengguna bertanggung jawab atas setiap transaksi dan kerja sama yang dilakukan. Pengguna bertanggung jawab untuk setiap pesan, ulasan, teks, foto, video, grafik, kode, atau konten lainnya dengan mengirimkan, mempublikasikan tampilan atau link untuk di situs atau dikirim ke pengguna lain e-Reklame. Pengguna setuju untuk tidak memasang, mengirimkan atau melink ke konten atau material yang melanggar, termasuk tanpa batasan hak cipta, merek dagang, rahasia dagang, paten, publisitas, privasi atau hak atas kekayaan intelektual pihak ketiga, peraturan pemerintah, atau yang melanggar Undang-undang atau hukum setempat. Pengguna juga setuju untuk tidak memasang, mengirimkan atau melink ke konten yang memfitnah, cabul, pornografi, tidak senonoh, melecehkan, mengancam, kasar, inflamasi, atau penipuan atau yang menyesatkan. Tanpa mengabaikan ketentuan di atas, Pengguna akan selalu mematuhi ketentuan yang telah diatur.</p><br>

          <h2 style="border-bottom: double">V. MODIFIKASI LAYANAN</h2>
          <p class="m-3">e-Reklame dapat mengubah salah satu ketentuan dari Ketentuan Layanan ini dengan memposting ketentuan yang diubah, serta menghentikan layanan dan menghapus data Pengguna secara sementara atau permanen tanpa pemberitahuan terlebih dahulu, dan e-Reklame tidak mempunyai kewajiban apapun kepada Pengguna terhadap perlakuan tersebut.</p><br>

          <h2 style="border-bottom: double">VI. HAK CIPTA DAN LISENSI</h2>
          <p class="m-3">Semua hak cipta dan bahan copyright di situs ini termasuk video, desain, teks, hasil pencarian, grafik, gambar, file suara dan file lainnya, dan pemilihan serta pengaturan dan penyusunan informasi mutlak milik Unit Pengelola Jakarta Asset Management Centre BPAD DKI Jakarta atau pemberi lisensinya, dan dilindungi oleh undang-undang hak cipta internasional. Pengguna diberikan kebebasan/lisensi terbatas untuk mengakses situs ini, menggunakan Layanan dan mencetak bahan untuk penggunaan pribadi, non-komersial, dan informasi saja. Kami berhak, tanpa pemberitahuan dan kebijakan kami, untuk mengakhiri lisensi Pengguna dan atau memblokir atau mencegah akses penggunaan situs.</p><br>

          <h2 style="border-bottom: double">VII. HUKUM</h2>
          <p class="m-3">Pengguna menyetujui ketentuan dan konflik yang timbul karena mengakses atau menggunakan layanan situs web e-Reklame, akan diatur oleh hukum yang berlaku. Dengan menggunakan dan mendaftarkan diri pada situs web e-Reklame, Pengguna setuju dan terikat dengan hukum yang berlaku pada website e-Reklame. Pelanggaran dalam menggunakan situs ini yang dapat mengakibatkan kerusakan dan/atau pelanggaran kriminal, maka kami akan melanjutkan kasusnya sesuai dengan aturan undang-undang yang berlaku di Negara Republik Indonesia.</p><br>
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
            Lanjutkan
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
      npwp_pimpinan: null,
      email_pimpinan: null,
      telepon_pimpinan: null,
      nama_pimpinan:null,
      alamat_pimpinan:null,
      npwp_pj: null,
      email_pj: null,
      telepon_pj: null,
      jabatan_pj: null,
      nama_pj:null,
      alamat_pj:null,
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
        npwp_perusahaan: Yup.string().required("NPWP Perusahaan Harus Diisi").notOneOf([Yup.ref('npwp_pimpinan'),Yup.ref('npwp_pj')], 'NPWP Tidak Boleh sama')
        .test('exists', 'Data tidak ditemukan', async value => {
            // console.log(value)
          if (!value) return false; // Skip validation if value is empty or null

          try {
            const response = await ApiService.post('/referensi/get-npwp', { npwp: value }).then((resp) => {
              if (resp.status === 200) {
                if(resp.data.success === false){
                  return false
                }
                else{
                  return true
                }
              } 
              else {
                return false
              }
            
            // resolve(resApi); // Resolve the promise after 2000ms
            }).catch((error) => {
                  return false
            });
            // console.log(response)
            return response
            // Assume the API returns { exists: true } or { exists: false }
          } catch (error) {
            console.error('API call error:', error);
            return false; // Validation fails if there is an error
          }
        }),
        telepon_perusahaan: Yup.string().required("Telepon Perusahaan Harus Diisi"),

        npwp_pimpinan: Yup.string().when("jenis_entitas", {
            is: (val) => {
              return val !== "personal";
            },
            then: (s) => s.required("NPWP Pimpinan Perusahaan Harus Diisi").notOneOf([Yup.ref('npwp_perusahaan'),Yup.ref('npwp_pj')], 'NPWP Tidak Boleh sama').test('exists', 'Data tidak ditemukan', async value => {
            // console.log(value)
                if (!value) return false; // Skip validation if value is empty or null

                try {
                  const response = await ApiService.post('/referensi/get-npwp', { npwp: value }).then((resp) => {
                    if (resp.status === 200) {
                      if(resp.data.success === false){
                        return false
                      }
                      else{
                        return true
                      }
                    } else {
                      return false
                    }
                  }).catch((error) => {
                        return false
                  });
                  return response
                  // Assume the API returns { exists: true } or { exists: false }
                } catch (error) {
                  console.error('API call error:', error);
                  return false; // Validation fails if there is an error
                }
              })
          }),
        email_pimpinan: Yup.string().email().when("jenis_entitas", {
            is: (val) => {
              return val !== "personal";
            },
            then: (s) => s.required("Email Pimpinan Perusahaan Harus Diisi").label("Email Pimpinan Perusahaan")
        }),
        telepon_pimpinan: Yup.string().when("jenis_entitas", {
            is: (val) => {
              return val !== "personal";
            },
            then: (s) => s.required("Telepon Pimpinan Perusahaan Harus Diisi")
        }),

        npwp_pj: Yup.string().when("jenis_entitas", {
            is: (val) => {
              return val !== "personal";
            },
            then: (s) => s.required("NPWP Penanggung Jawab Perusahaan Harus Diisi").notOneOf([Yup.ref('npwp_perusahaan'),Yup.ref('npwp_pimpinan')], 'NPWP Tidak Boleh sama').test('exists', 'Data tidak ditemukan', async value => {
            // console.log(value)
              if (!value) return false; // Skip validation if value is empty or null

              try {
                const response = await ApiService.post('/referensi/get-npwp', { npwp: value }).then((resp) => {
                  if (resp.status === 200) {
                    if(resp.data.success === false){
                      return false
                    }
                    else{
                      return true
                    }
                  } else {
                    return false
                  }
                }).catch((error) => {
                      return false
                });
                return response
                // Assume the API returns { exists: true } or { exists: false }
              } catch (error) {
                console.error('API call error:', error);
                return false; // Validation fails if there is an error
              }
            })
          }),
        email_pj: Yup.string().email().when("jenis_entitas", {
            is: (val) => {
              return val !== "personal";
            },
            then: (s) => s.required("Email Penanggung Jawab Perusahaan Harus Diisi").label("Email Penanggung Jawab Perusahaan")
        }),

        telepon_pj: Yup.string().when("jenis_entitas", {
            is: (val) => {
              return val !== "personal";
            },
            then: (s) => s.required("Telepon Penanggung Jawab Perusahaan Harus Diisi")
        }),
        jabatan_pj: Yup.string().when("jenis_entitas", {
            is: (val) => {
              return val !== "personal";
            },
            then: (s) => s.required("Jabatan Penanggung Jawab Perusahaan Harus Diisi")
        }),
      }),
      Yup.object().shape({
        // email_credential: Yup.string().email().required("Email Credential Harus Diisi").label("Email Credential"),
        password: Yup.string().required('Password Harus Diisi').min(8,'Password minimal 8 karakter atau lebih')
        .matches(/[A-Z]/, 'Password harus mengandung setidaknya 1 (satu) huruf besar')
        .matches(/[a-z]/, 'Password harus mengandung setidaknya 1 (satu) huruf kecil')
        .matches(/[0-9]/, 'Password harus mengandung setidaknya 1 (satu) numerik')
        .matches(/[@$!%*?&#]/, 'Password harus mengandung setidaknya 1 (satu) karakter special (@$!%*?&#)'),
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
            else if(result.errors.npwp_pimpinan || result.errors.email_pimpinan || result.errors.telepon_pimpinan ){
              const targetDiv = document.getElementById('form_npwp_body_2');
              if(targetDiv){
                targetDiv.className = 'show'
              }
              // stepcollapse1.value.classList.toggle('show');
            }
            else if(result.errors.npwp_pj || result.errors.email_pj || result.errors.telepon_pj || result.errors.jabatan_pj ){
              const targetDiv = document.getElementById('form_npwp_body_3');
              if(targetDiv){
                targetDiv.className = 'show'
              }
              // stepcollapse1.value.classList.toggle('show');
            }
            ElNotification({ title: 'Error', message: 'Silakan dilengkapi kembali form input anda', type: 'error', duration: 1500, })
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
            console.log(formData.value)
            return new Promise((resolve, reject) => {
                // 907351191036000
                // 860948454517000 ALDY HERNAWAN
                // 940874100045000 NUGRAHA RAMADHAN PUTRA
              setTimeout(() => {
                ApiService.post('/auth/mitra/register', { data: formData.value }).then((resp) => {
                  // console.log('resp',resp)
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
                        'Silakan periksa kembali data anda.',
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
                      router.push({
                        name: 'sign-in',
                      });
                    }
                  } 
                  else {
                    resApi = {
                      data: {},
                      status : resp.data.success,
                      message: 'Data tidak dapat di simpan'
                    }
                    ElNotification({ title: 'Error', message: resp.data.massage, type: 'error', duration: 1500, })
                  }
                  resolve(resApi); // Resolve the promise after 2000ms
                }).catch((error) => {
                  // Handle the error here
                  console.log('Error:', error);
                  reject(error);
                  Swal.fire({
                    title: "<strong><u>Error Message</u></strong>",
                    icon: "error",
                    html: `
                    //  <label>`+ error.response.data.message+`</label>
                     <a>`+ error.response.data.message+`</a>
                    `,
                   });
                });
              }, 500);
            });
            // Perform the confirmed action here, such as form submission
          } else if (result.dismiss === Swal.DismissReason.cancel) {
            Swal.fire(
              'Batal',
              'Silakan periksa kembali data anda.',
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
  width: 70%; /* Adjust size as needed */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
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