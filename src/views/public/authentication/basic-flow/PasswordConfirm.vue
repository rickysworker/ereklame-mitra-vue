<template>
  <div class="w-100 p-10">
    <VForm ref="refForm" class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework" @submit="onSubmitForgotPassword"
      id="kt_login_password_reset_form" :validation-schema="forgotPassword">
      <div class="text-center mb-10">
        <h1 class="text-gray-900 mb-3">Konfirmasi Password</h1>
        <div class="text-gray-500 fw-semibold fs-4">
          Hallo, <span class="text-info">{{ dataUser?.nama_perusahaan }}</span>. Silahkan melakukan konfirmasi password anda.
        </div>
      </div>
      <div class="row mb-5">
          <div class="d-flex align-items-center form-label mb-3 required">
            Password
          </div>
          <Field v-model="formData.password" name="password" v-slot="{ value, field, errorMessage }">
            <el-input type="password" :model-value="value" v-bind="field" :validate-event="false"
              placeholder="Isikan Password" show-password size="large" />
          </Field>
          <div class="text-muted mt-1">
            Gunakan 8 atau lebih karakter dengan kombinasi huruf, angka, dan simbol.
          </div>
          <ErrorMessage name="password" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
        </div>
        <div class="row mb-5">
          <div class="d-flex align-items-center form-label mb-3 required">
            Konfirmasi Password
          </div>
          <Field v-model="formData.password_confirmation" name="password_confirmation"
            v-slot="{ value, field, errorMessage }">
            <el-input type="password" :model-value="value" v-bind="field" :validate-event="false"
              placeholder="Isikan Password" show-password size="large" />
          </Field>
          <ErrorMessage name="password_confirmation" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
        </div>
      <div class="d-flex flex-wrap justify-content-center gap-4">
        <router-link to="/sign-in" class="btn btn-lg btn-light-primary fw-bold">Cancel</router-link>
        <button type="submit" ref="submitButton" id="kt_password_reset_submit" 
          class="btn btn-lg btn-primary fw-bold me-4">
          <span class="indicator-label"> Kirim </span>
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
import { defineComponent, ref ,onMounted} from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { useAuthStore } from "@/stores/auth";
import * as Yup from "yup";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { ElNotification } from "element-plus";
import ApiService from "@/core/services/ApiService";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "password-confirm",
  components: {
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    const route = useRouter()
    const idMitra = ref<any>(route.currentRoute.value.params.id)
    const tokenMitra = ref<any>(route.currentRoute.value.params.token)
    const dataUser = ref<any>();
    const refForm = ref<HTMLElement | any>();
    const npwp_exist = ref<Boolean>(false)
    const submitButton = ref<HTMLButtonElement | null>(null);
    const submitButtonCheck = ref<HTMLButtonElement | null>(null);
    //Create form validation object
    const forgotPassword = 
      Yup.object().shape({
        // email_credential: Yup.string().email().required("Email Credential Harus Diisi").label("Email Credential"),
        password: Yup.string().required('Password Harus Diisi').min(8,'Password minimal 8 karakter atau lebih')
        .matches(/[A-Z]/, 'Password harus mengandung setidaknya 1 (satu) huruf besar')
        .matches(/[a-z]/, 'Password harus mengandung setidaknya 1 (satu) huruf kecil')
        .matches(/[0-9]/, 'Password harus mengandung setidaknya 1 (satu) numerik')
        .matches(/[@$!%*?&#]/, 'Password harus mengandung setidaknya 1 (satu) karakter special (@$!%*?&#)'),
        password_confirmation: Yup.string().oneOf([Yup.ref('password')], 'Password harus sama').required("Password harus sama"),
        // term_agreement: Yup.boolean().oneOf([true], 'Term & Agreement Harus Diisi').required('Term & Agreement Harus Diisi'),
      })

    const formData = ref<any>({
      id: idMitra.value,
      password:'',
      password_confirmation:''
    })
    const formDataEmail = ref<any>({
      npwp: '1234567812345678',
      email1: '',
      email2: '',
      email3: '',
    });
    
    onMounted(async() => {
      // console.log(route.currentRoute.value)
      dataUser.value = await checkData(idMitra.value)
    })
    //Form submit function
    const onSubmitForgotPassword = async (values: any) => {
        // console.log(formData.value)
      refForm.value.validate().then(async(result) => {
        if (result.valid) {

          values = values as string;

          // eslint-disable-next-line
          submitButton.value!.disabled = true;
          // Activate loading indicator
          submitButton.value?.setAttribute("data-kt-indicator", "on");
          // console.log(formData.value)
          let check = await forgotPasswords(formData.value);
          // console.log(check)

          submitButton.value?.removeAttribute("data-kt-indicator");
          submitButton.value!.disabled = false;
          // eslint-disable-next-line
        }
      }).catch((err) => {
            // console.log(err)
            ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
          });
    };

    const checkData = (id: any) => {
      // console.log(npwp)
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // 907351191036000
          ApiService.post('/auth/mitra/user-information', { id: id }).then((resp) => {
            // console.log(resp.data)
            let resApi = {};
              if (resp.status === 200) {
                if(resp.data.success === false){
                  resApi = {
                    data: {},
                    message: 'Data Tidak Ditemukan'
                  }
                }
                else{
                  resApi = {
                    data: resp.data.data,
                    message: 'Data Ditemukan'
                  };
                }
              } else {
                resApi = {
                  data: {},
                  message: 'Data Tidak Ditemukan'
                }
              }
            resolve(resp.data.data); 
          }).catch((err) => {
            submitButtonCheck.value?.removeAttribute("data-kt-indicator");
            submitButtonCheck.value!.disabled = false;
            // console.log(err.response.data.message)
            Swal.fire({
              text: 'Data Tidak Ditemukan',
              icon: "error",
              buttonsStyling: false,
              confirmButtonText: "Tutup",
              heightAuto: false,
              customClass: {
                confirmButton: "btn fw-semibold btn-light-danger",
              },
            });
          })
        }, 500);
      });
    };
    const forgotPasswords = (data: any) => {
      // console.log(npwp)
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // 907351191036000
          let item = {
            "parameter_id":idMitra.value, // id_mitra
            "token": tokenMitra.value, // token dari url
            "password":data.password,
            "konfirmasi_password":data.password_confirmation
          }
          ApiService.post('auth/mitra/confirm_password', item).then((resp) => {
            // console.log(resp.data)
            let resApi = {};
              if (resp.data.status_code === 200) {

                ElNotification({ title: 'Error', message: resp.data.message, type: 'success', duration: 2500, })
              } 
              else {

                ElNotification({ title: 'Error', message: resp.data.message, type: 'error', duration: 2500, })
                resApi = {
                  data: {},
                  message: 'Data Tidak Berhasil Di Simpan'
                }
              }

              submitButton.value!.disabled = false;
              submitButton.value?.removeAttribute("data-kt-indicator");
              resolve(resp.data.status_code); 
          }).catch((err) => {
            // console.log(err.response.data.message)
            submitButton.value!.disabled = false;
            submitButton.value?.removeAttribute("data-kt-indicator");

            ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
            // console.log(err.response.data.message)
          })
        }, 500);
      });
    };
    return {
      onSubmitForgotPassword,
      npwp_exist,
      forgotPassword,
      dataUser,
      submitButton,
      formDataEmail,
      formData,
      refForm,
      submitButtonCheck,
      checkData
    };
  },
});
</script>
