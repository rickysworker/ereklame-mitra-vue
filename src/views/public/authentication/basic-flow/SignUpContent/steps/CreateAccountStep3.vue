<template>
  <!--begin::Step 3-->
  <div data-kt-stepper-element="content">
    <div class="w-100">
      <div class="mb-5">
        <h2 class="fw-bold text-gray-900">Credential Akun</h2>
      </div>
      <div>
        <div class="row mb-5">
          <div class="d-flex align-items-center form-label mb-3">
            Username
            <!-- <i class="fas fa-exclamation-circle ms-2 fs-7" v-tooltip
              title="Silahkan lengkapi email sebagai "></i> -->
          </div>
          <Field v-model="formData.npwp_perusahaan" name="npwp_perusahaan" v-slot="{ value, field, errorMessage }">
            <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Email"
              clearable size="large" disabled/>
          </Field>
          <!-- <ErrorMessage name="email_credential" class="fv-plugins-message-container invalid-feedback"></ErrorMessage> -->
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
        <div  v-if="formData.term_agreement === true"  class="row mb-0" >
              <span class="text-muted ">
                Saya telah menyetujui
                <a class="ms-1 link-primary">Prasyarat dan kondisi</a>.
              </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
export default defineComponent({
  name: "create-account-step-3",
  components: {
    ErrorMessage,
    Field
  },
  props: {
    formData: { type: Object, required: true }
  },
  setup(props, { emit }) {

    return {
    };
  }
});
</script>