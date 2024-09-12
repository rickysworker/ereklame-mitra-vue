<template>
  <div class="card w-100 p-10">
    <VForm ref="refForm" class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework" @submit="onSubmitForgotPassword"
      id="kt_login_password_reset_form" :validation-schema="forgotPassword" >
      <div class="text-center mb-10">
        <div v-if="themeMode == 'light'" style="background-color: white;">
            <div class="no-data-icon">
                <img :src="getAssetPath('media/illustrations/sigma-1/20.png')" class="w-150px"
                >
            </div>
        </div>
        <div v-else >
            <div class="no-data-icon">
                <img :src="getAssetPath('media/illustrations/sigma-1/20-dark.png')" class="w-150px"
                >
            </div>
        </div>
        <h1 class="text-gray-900 mb-3">Lupa Password ?</h1>
        <div class="text-gray-500 fw-semibold fs-4">
          Masukkan NPWP anda untuk melakukan reset password.
        </div>
      </div>
      <div class="fv-row mb-10">
        <label class="form-label fw-bold text-gray-900 fs-6">NPWP</label>
        <Field name="npwp" v-model="formData.npwp" v-slot="{ value, field, errorMessage }">
          <!-- <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan NPWP" clearable  @change="handleNPWP"
            size="large" /> -->
            <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan NPWP" size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')" 
                  :parser="(value) => value.replace(/\$\s?|\D/g, '')" :disabled="isDisabled" />
        </Field>
        <!-- <Field class="form-control form-control-solid" type="email" placeholder="" name="email" autocomplete="off" /> -->
        <div class="fv-plugins-message-container">
          <div class="fv-help-block">
            <ErrorMessage name="npwp" />
          </div>
        </div>
      </div>
      <div class="mt-2 mb-10 animated"  v-if="npwp_exist">
        <label class="form-label fw-bold text-gray-900 fs-6">Pilih Email</label>
        <div class="mt-2 border border-3" >
            <div class="p-2" >
              <Field v-model="formData.email" class="form-check-input" type="radio"
                                    value="email_perusahaan" name="email1" id="option1" />&nbsp;
              <label for="option1">{{ formDataEmail.email1 }}</label>
            </div>
            <!-- <pre>{{ userdata }}</pre> -->
            <div class="p-2" v-if="userdata.jenis_entitas !== 'personal'">
              <Field v-model="formData.email" class="form-check-input" type="radio"
                                        value="email_pimpinan" name="email2" id="option2" />&nbsp;
                  <label for="option2">{{ formDataEmail.email2 }}</label>
            </div>
            <div class="p-2" v-if="userdata.jenis_entitas !== 'personal'">
              <Field v-model="formData.email" class="form-check-input" type="radio"
                                        value="email_pj" name="email3" id="option3" />&nbsp;
                  <label for="option3">{{ formDataEmail.email3 }}</label>
            </div>
        </div>
        <ErrorMessage name="email" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
      </div>
      <div class="d-flex flex-wrap justify-content-center gap-4">
        <router-link to="/profile-mitra" class="btn btn-lg btn-light-primary fw-bold">Cancel</router-link>
        <button v-if="npwp_exist" type="submit" ref="submitButton" id="kt_password_reset_submit" 
          class="btn btn-lg btn-primary fw-bold me-4">
          <span class="indicator-label"> Kirim </span>
          <span class="indicator-progress">
            Mohon Tunggu...
            <span class="spinner-border spinner-border-sm align-middle ms-2"></span>
          </span>
        </button>
        <button v-else type="button" ref="submitButtonCheck" id="btn_check_npwp" 
          class="btn btn-lg btn-primary fw-bold me-4" @click="handleNPWP">
          <span class="indicator-label"> Selanjutnya </span>
          <span class="indicator-progress">
            Mohon Tunggu...
            <span class="spinner-border spinner-border-sm align-middle ms-2"></span>
          </span>
        </button>
      </div>
    </VForm>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { ElNotification } from "element-plus";
import { useAuthStore } from "@/stores/auth";
import ApiService from "@/core/services/ApiService";
import router from "@/router/router";
import { themeMode } from "@/core/helpers/config";
  import { getAssetPath } from "@/core/helpers/assets";


export default defineComponent({
  name: "password-reset-mitra",
  components: {
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    // const store = useAuthStore();

    const userdata =  ref<any>(localStorage.getItem("data_user")
      ? JSON.parse((localStorage.getItem("data_user") as string))
      : "")
    // console.log(userdata)
    const npwp_check = ref<Boolean>(false);
    const dataUser = ref<any>();
    const refForm = ref<HTMLElement | any>();
    const npwp_exist = ref<Boolean>(false)
    const isDisabled = ref(false); 
    const submitButton = ref<HTMLButtonElement | null>(null);
    const submitButtonCheck = ref<HTMLButtonElement | null>(null);
    //Create form validation object
    const forgotPassword = Yup.object().shape({
      npwp: Yup.string().required('NPWP harap diisi').nullable(),
      // email: Yup.string().required('Email harap dipilih')
    });

    const formData = ref<any>({
      npwp: userdata.value.npwp_perusahaan ? userdata.value.npwp_perusahaan :'',
      email: null,
    })
    const formDataEmail = ref<any>({
      npwp: userdata.value.npwp_perusahaan ? userdata.value.npwp_perusahaan :'',
      email1: '',
      email2: '',
      email3: '',
    });
    //Form submit function
    const onSubmitForgotPassword = async (values: any) => {
        // console.log(formData.value)
      Swal.fire({
      title: "<strong>Reset Password</strong>",
      icon: "info",
      html: `
        Apakah anda yakin melakukan reset password? 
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
      cancelButtonAriaLabel: "Thumbs down"
    }).then((result) => {
      if (result.isConfirmed) {
        refForm.value.validate().then(async(result) => {
          if (result.valid) {

            values = values as string;

            // eslint-disable-next-line
            submitButton.value!.disabled = true;
            // Activate loading indicator
            submitButton.value?.setAttribute("data-kt-indicator", "on");
            // console.log(formData.value)
            ApiService.post("auth/mitra/forgot_password", formData.value)
            .then(() => {
              Swal.fire({
                text: "Anda berhasil mengirim email ke " + formData.value.email,
                icon: "success",
                buttonsStyling: false,
                confirmButtonText: "Ok, got it!",
                heightAuto: false,
                customClass: {
                  confirmButton: "btn fw-semibold btn-light-primary",
                },
              });
              submitButton.value?.removeAttribute("data-kt-indicator");
              // eslint-disable-next-line
              submitButton.value!.disabled = false;
              router.push('/profile-mitra')
              // setTimeout(() => {window.location.reload()},500)
            })
            .catch(({ response }) => {
              Swal.fire({
                text: 'Koneksi Error',
                icon: "error",
                buttonsStyling: false,
                confirmButtonText: "Coba Lagi!",
                heightAuto: false,
                customClass: {
                  confirmButton: "btn fw-semibold btn-light-danger",
                },
              });

              submitButton.value?.removeAttribute("data-kt-indicator");
              // eslint-disable-next-line
              submitButton.value!.disabled = false;
            });
          }
        }).catch((err) => {
              // console.log(err)
              ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
        });
      }
    })
        
    };

    const handleNPWP = async (values: any) => {
      refForm.value.validate().then(async(result) => {
        if(result.valid){
          
          submitButtonCheck.value!.disabled = true;
          // Activate loading indicator
          submitButtonCheck.value?.setAttribute("data-kt-indicator", "on");

          let itemUser 
          itemUser = userdata.value
          if( itemUser){ 
            npwp_exist.value = true
            submitButtonCheck.value?.removeAttribute("data-kt-indicator");
            // eslint-disable-next-line
            submitButtonCheck.value!.disabled = false;
            isDisabled.value = true
            // console.log(userdata.value)
            if(itemUser.jenis_entitas === 'personal'){
              formDataEmail.value.email1 = itemUser.email_perusahaan
            }
            else{
              formDataEmail.value.email1 = itemUser.email_perusahaan
              formDataEmail.value.email2 = itemUser.email_pimpinan
              formDataEmail.value.email3 = itemUser.email_pj

            }
          }
          else{
            submitButtonCheck.value?.removeAttribute("data-kt-indicator");
            // eslint-disable-next-line
            submitButtonCheck.value!.disabled = false;
            npwp_exist.value = false
          }
        }
        else{
          npwp_exist.value = false
        }
      })
    }

    // const checkNpwp = (npwp: any) => {
    //   // console.log(npwp)
    //   return new Promise((resolve, reject) => {
    //     setTimeout(() => {
    //       // 907351191036000
    //       ApiService.post('/mitra/get-email', { npwp: npwp }).then((resp) => {
    //         // console.log(resp.data)
    //         let resApi = {};
    //           if (resp.status === 200) {
    //             if(resp.data.success === false){
    //               resApi = {
    //                 data: {},
    //                 message: 'Data NPWP Tidak Ditemukan'
    //               }
    //             }
    //             else{
    //               resApi = {
    //                 data: resp.data.data,
    //                 message: 'Data NPWP Ditemukan'
    //               };
    //             }
    //           } else {
    //             resApi = {
    //               data: {},
    //               message: 'Data NPWP Tidak Ditemukan'
    //             }
    //           }
    //         // resolve(resp.data.data); 
    //       }).catch((err) => {
    //         submitButtonCheck.value?.removeAttribute("data-kt-indicator");
    //         submitButtonCheck.value!.disabled = false;
    //         // console.log(err.response.data.message)
    //         Swal.fire({
    //           text: 'Data tidak di temukan',
    //           icon: "error",
    //           buttonsStyling: false,
    //           confirmButtonText: "Tutup",
    //           heightAuto: false,
    //           customClass: {
    //             confirmButton: "btn fw-semibold btn-light-danger",
    //           },
    //         });
    //       })
    //     }, 500);
    //   });
    // };

    return {
      onSubmitForgotPassword,
      npwp_exist,
      forgotPassword,
      submitButton,
      npwp_check,
      handleNPWP,
      formDataEmail,
      formData,
      isDisabled,
      refForm,
      submitButtonCheck,
      userdata,
      getAssetPath,
      themeMode,
    };
  },
});
</script>
