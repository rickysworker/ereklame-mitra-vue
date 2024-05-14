<template>
  <div class="w-100 p-10">
    <VForm ref="refVFormData" class="form w-100" id="kt_login_signin_form" novalidate @submit="onSubmitLogin"
      :validation-schema="formDataValSchema">
      <div class="text-center mb-10">
        <h1 class="text-gray-900 mb-3">Masuk</h1>
        <div class="text-gray-500 fw-semibold fs-4">
          Belum memiliki akun?
          <router-link to="/sign-up" class="link-primary fw-bold">
            Daftar Sekarang
          </router-link>
        </div>
      </div>
      <div class="mb-10 bg-light-info p-8 rounded">
        <div class="text-info">
          Gunakan email : <strong>admin@demo.com</strong> dan password :
          <strong>demo</strong> untuk masuk.
        </div>
      </div>
      <div class="fv-row mb-10">
        <label class="form-label fs-6 fw-bold text-gray-900">Email</label>
        <Field tabindex="1" v-model="formData.email" name="email" v-slot="{ value, field, errorMessage }">
          <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan email" clearable
            size="large" />
        </Field>
        <ErrorMessage name="email" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
      </div>
      <div class="fv-row mb-10">
        <div class="d-flex flex-stack mb-2">
          <label class="form-label fw-bold text-gray-900 fs-6 mb-0">Password</label>
          <router-link to="/password-reset" class="link-primary fs-6 fw-bold">
            Lupa Password ?
          </router-link>
        </div>
        <Field tabindex="2" v-model="formData.password" name="password" v-slot="{ value, field, errorMessage }">
          <el-input type="password" :model-value="value" v-bind="field" :validate-event="false"
            placeholder="Isikan Password" show-password size="large" />
        </Field>
        <ErrorMessage name="password" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
      </div>
      <div class="text-center">
        <div class="mb-5">
          <el-button tabindex="3" color="#1B84FF" :loading="loadingOnSubmit" size="large" ref="submitButton"
            id="kt_sign_in_submit_1" class="w-100" @click="onSubmitLogin">
            Masuk
          </el-button>
        </div>
        <div class="text-center text-muted text-uppercase fw-bold mb-5">or</div>
        Kembali ke
        <router-link to="/public/landing" class="link-primary fs-6">
          halaman beranda
        </router-link>
      </div>
    </VForm>
  </div>
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { useAuthStore, type User } from "@/stores/auth";
import { useRouter } from "vue-router";
import Swal from "sweetalert2/dist/sweetalert2.js";
import * as Yup from "yup";
import { ElMessageBox, ElNotification } from 'element-plus';
import ApiService from "@/core/services/ApiService";

export default defineComponent({
  name: "sign-in",
  components: {
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    const store = useAuthStore();
    const router = useRouter();
    const loadingRegister = ref<Boolean>(false);

    /* New */
    const refVFormData = ref<HTMLElement | any>();
    const loadingOnSubmit = ref<Boolean>(false);
    const formData = ref<any>({
      email: 'admin@demo.com',
      password: 'demo'
    });

    const formDataVal = ref<any>({
      email: 'admin@demo.com',
      password: 'demo',
      email_verified: false
    });
    const formDataValSchema = Yup.object().shape({
      email: Yup.string().required('Email Harus Diisi'),
      password: Yup.string().required('Password Harus Diisi'),
    });

    const onSubmitLogin = () => {
      refVFormData.value.validate().then(result => {
        if (result.valid) {
          loadingOnSubmit.value = true;
          store.logout();
          ApiService.post("login", formData.value).then((response) => {
            // if(formDataVal.email_verified){
            //   store.setAuth(response.data);
            //   router.push({ name: "homepage" });
            // }
            // else{
            //   ElMessageBox.confirm(
            //     'Silahkan verifikasi pada email anda atau kirim ulang verifikasi akun anda',
            //     'Email anda belum dilakukan verifikasi',{ confirmButtonText: 'Kirim Ulang', cancelButtonText: 'Tutup', type: 'warning', }
            //   ).then(() => {
            //     loadingRegister.value = true;
            //     // API
            //     setTimeout(() => {

            //       // add function send email
            //       console.log(formData)
            //       loadingRegister.value = false;
            //       ElNotification({ title: 'Success', message: 'Berhasil Membuat Akun', type: 'success', duration: 1500, })
            //       router.push({
            //         name: 'sign-in',
            //       });
            //     }, 3000)

            //   }).catch(() => { })
            // }
            store.setAuth(response.data);
            router.push({ name: "homepage" });
            loadingOnSubmit.value = false;
          }).catch((err) => {
            console.log(formData.value)
            loadingOnSubmit.value = false;
            ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
          });
        }
      });
    };


    /* End New */

    const submitButton = ref<HTMLButtonElement | null>(null);

    //Create form validation object
    const login = Yup.object().shape({
      email: Yup.string().email().required().label("Email"),
      password: Yup.string().min(4).required().label("Password"),
    });

    //Form submit function
    const onSubmitLogin_ = async (values: any) => {
      console.log(values)
      values = values as User;
      // Clear existing errors
      store.logout();

      if (submitButton.value) {
        // // eslint-disable-next-line
        // submitButton.value!.disabled = true;
        // // Activate indicator
        // submitButton.value.setAttribute("data-kt-indicator", "on");
      }

      // Send login request
      await store.login(values);
      const error = Object.values(store.errors);

      if (error.length === 0) {
        Swal.fire({
          text: "You have successfully logged in!",
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semibold btn-light-primary",
          },
        }).then(() => {
          // Go to page after successfully login
          router.push({ name: "dashboard" });
        });
      } else {
        Swal.fire({
          text: error[0] as string,
          icon: "error",
          buttonsStyling: false,
          confirmButtonText: "Try again!",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semibold btn-light-danger",
          },
        }).then(() => {
          store.errors = {};
        });
      }

      // //Deactivate indicator
      // submitButton.value?.removeAttribute("data-kt-indicator");
      // // eslint-disable-next-line
      // submitButton.value!.disabled = false;
    };

    return {
      formDataValSchema,
      formData,
      refVFormData,
      loadingOnSubmit,

      onSubmitLogin,
      login,
      submitButton,
      getAssetPath,
    };
  },
});
</script>
