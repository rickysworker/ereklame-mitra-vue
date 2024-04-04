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
        <el-button v-if="currentStepIndex === totalSteps - 1" color="#1B84FF" :loading="loadingRegister" size="large"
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

export default defineComponent({
  name: "create-account-wizard-form",
  components: {
    VForm,
    CreateAccountStep1,
    CreateAccountStep2,
    CreateAccountStep3,
    StepperComponent
  },
  props: {
    stepperEl: HTMLElement,
  },
  setup(props) {
    const router = useRouter();

    const currentStepIndex = ref(0);
    const stepperObj = ref<StepperComponent | null>(null);
    const refVFormData = ref<any>();
    const formData = ref<ICreateAccount>({
      jenis_penyelenggara: null,
      jenis_entitas: null,
      npwp_perusahaan: null,
      email_perusahaan: null,
      telepon_perusahaan: null,
      npwp_pimpinan_perusahaan: null,
      email_pimpinan_perusahaan: null,
      telepon_pimpinan_perusahaan: null,
      npwp_pj_perusahaan: null,
      email_pj_perusahaan: null,
      telepon_pj_perusahaan: null,
      username: null,
      password: null,
      password_confirmation: null,
      term_agreement: null,
    });
    const createAccountSchema = [
      Yup.object().shape({
        jenis_penyelenggara: Yup.string().required("Jenis Penyelenggara Harus Dipilih"),
        jenis_entitas: Yup.string().when('jenis_penyelenggara', {
          is: 'pemilik-reklame',
          then: (formDataValSchema) => formDataValSchema.required("Jenis Entitas Harus Dipilih"),
        }),
      }),
      Yup.object().shape({
        npwp_perusahaan: Yup.string().required("NPWP Perusahaan Harus Dipilih"),
        email_perusahaan: Yup.string().email().required("Email Perusahaan Harus Dipilih").label("Email Perusahaan"),
        telepon_perusahaan: Yup.string().required("Telepon Perusahaan Harus Dipilih"),

        npwp_pimpinan_perusahaan: Yup.string().required("NPWP Pimpinan Perusahaan Harus Dipilih"),
        email_pimpinan_perusahaan: Yup.string().email().required("Email Pimpinan Perusahaan Harus Dipilih").label("Email Pimpinan Perusahaan"),
        telepon_pimpinan_perusahaan: Yup.string().required("Telepon Pimpinan Perusahaan Harus Dipilih"),

        npwp_pj_perusahaan: Yup.string().required("NPWP Penanggung Jawab Perusahaan Harus Dipilih"),
        email_pj_perusahaan: Yup.string().email().required("Email Penanggung Jawab Perusahaan Harus Dipilih").label("Email Penanggung Jawab Perusahaan"),
        telepon_pj_perusahaan: Yup.string().required("Telepon Penanggung Jawab Perusahaan Harus Dipilih"),
      }),
      Yup.object().shape({
        username: Yup.string().required('Username Harus Diisi'),
        password: Yup.string().required('Password Harus Diisi'),
        password_confirmation: Yup.string().oneOf([Yup.ref('password')], 'Password harus sama').required("Password harus sama"),
        term_agreement: Yup.boolean().oneOf([true], 'Term & Agreement Harus Diisi').required('Term & Agreement Harus Diisi'),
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

    const handleStep = () => {
      refVFormData.value.validate().then(result => {
        if (result.valid) {
          currentStepIndex.value++;
          if (!stepperObj.value) {
            return;
          }
          stepperObj.value.goNext();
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
        if (result.valid) {
          ElMessageBox.confirm(
            'Sudah yakin dengan data yang diinput?',
            'Konfirmasi', { confirmButtonText: 'Ok', cancelButtonText: 'Batal', type: 'warning', }
          ).then(() => {
            loadingRegister.value = true;
            // API
            setTimeout(() => {
              stepperObj.value?.goFirst();
              currentStepIndex.value = 0;
              refVFormData.value.resetForm();

              //////
              loadingRegister.value = false;
              ElNotification({ title: 'Success', message: 'Berhasil Membuat Akun', type: 'success', duration: 1500, })
              router.push({
                name: 'sign-in',
              });
            }, 3000)

          }).catch(() => { })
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
      formDataValSchema,
      loadingRegister,
    };
  }
});


</script>