<template>
  <div class="w-100 p-10">
    <VForm ref="refForm" class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework" @submit="onSubmitForgotPassword"
      id="kt_login_password_reset_form" :validation-schema="forgotPassword">
      <div class="text-center mb-10">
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
            <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan NPWP" clearable
                  size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')" @change="handleNPWP"
                  :parser="(value) => value.replace(/\$\s?|\D/g, '')" />
        </Field>
        <!-- <Field class="form-control form-control-solid" type="email" placeholder="" name="email" autocomplete="off" /> -->
        <div class="fv-plugins-message-container">
          <div class="fv-help-block">
            <ErrorMessage name="npwp" />
          </div>
        </div>
      </div>
      <div class="mt-2 mb-10"  v-if="npwp_check">
        <label class="form-label fw-bold text-gray-900 fs-6">Pilih Email</label>
        <div class="mt-2 border border-3" >
            <div class="p-2">
              <Field v-model="formData.email" class="form-check-input" type="radio"
                                    :value="formDataEmail.email1" name="email" id="option1" />&nbsp;
              <label for="option1">{{ formDataEmail.email1 }}</label>
            </div>
            <div class="p-2">
          <Field v-model="formData.email" class="form-check-input" type="radio"
                                    :value="formDataEmail.email2" name="email" id="option2" />&nbsp;
              <label for="option2">{{ formDataEmail.email2 }}</label>
            </div>
            <div class="p-2">
          <Field v-model="formData.email" class="form-check-input" type="radio"
                                    :value="formDataEmail.email3" name="email" id="option3" />&nbsp;
              <label for="option3">{{ formDataEmail.email3 }}</label>
            </div>
            <!-- {{ formData }} -->
        </div>
        <ErrorMessage name="email" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
      </div>
      <div class="d-flex flex-wrap justify-content-center gap-4">
        <router-link to="/sign-in" class="btn btn-lg btn-light-primary fw-bold">Cancel</router-link>
        <button  type="submit" ref="submitButton" id="kt_password_reset_submit" 
          class="btn btn-lg btn-primary fw-bold me-4">
          <span class="indicator-label"> Submit </span>
          <span class="indicator-progress">
            Please wait...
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
import { useAuthStore } from "@/stores/auth";
import * as Yup from "yup";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { ElNotification } from "element-plus";

export default defineComponent({
  name: "password-reset",
  components: {
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    const store = useAuthStore();
    const npwp_check = ref<Boolean>(false);
    const refForm = ref<HTMLElement | any>();
    const submitButton = ref<HTMLButtonElement | null>(null);
    //Create form validation object
    const forgotPassword = Yup.object().shape({
      npwp: Yup.string().required('NPWP harap diisi').nullable(),
      email: Yup.string().required('Email harap dipilih')
    });

    const formData = ref<any>({
      npwp: null,
      email: null,
    })
    const formDataEmail = ref<any>({
      npwp: '1234567812345678',
      email1: 'admin1@demo.com',
      email2: 'admin2@demo.com',
      email3: 'admin3@demo.com',
      password: 'demo',
    });
    //Form submit function
    const onSubmitForgotPassword = async (values: any) => {

      refForm.value.validate().then(async(result) => {
        if (result.valid) {

          values = values as string;

          // eslint-disable-next-line
          submitButton.value!.disabled = true;
          // Activate loading indicator
          submitButton.value?.setAttribute("data-kt-indicator", "on");

          let check = await store.forgotPassword(values);
          console.log(check)
          const error = Object.values(store.errors);
          if (!error) {
            Swal.fire({
              text: "You have successfully logged in!",
              icon: "success",
              buttonsStyling: false,
              confirmButtonText: "Ok, got it!",
              heightAuto: false,
              customClass: {
                confirmButton: "btn fw-semibold btn-light-primary",
              },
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
            });
          }

          submitButton.value?.removeAttribute("data-kt-indicator");
          // eslint-disable-next-line
          submitButton.value!.disabled = false;
        }
      }).catch((err) => {
            console.log(err)
            ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
          });
    };

    const handleNPWP = async (values: any) => {
      if(values == '1'){
        npwp_check.value = true
      }
      else{
        npwp_check.value = false
      }
    }

    return {
      onSubmitForgotPassword,
      forgotPassword,
      submitButton,
      npwp_check,
      handleNPWP,
      formDataEmail,
      formData,
      refForm
    };
  },
});
</script>
