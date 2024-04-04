<template>
  <!--begin::Step 3-->
  <div data-kt-stepper-element="content">
    <div class="w-100">
      <div class="mb-5">
        <h2 class="fw-bold text-gray-900">Credential Akun</h2>
        <div class="text-gray-500 fw-semibold fs-6 mb-0">
          If you need more info, please check out
          <a href="#" class="text-primary fw-bold">Help Page</a>.
        </div>
      </div>
      <div>
        <div class="row mb-5">
          <div class="d-flex align-items-center form-label mb-3 required">
            Username
            <i class="fas fa-exclamation-circle ms-2 fs-7" v-tooltip
              title="Provide your team size to help us setup your billing"></i>
          </div>
          <Field v-model="formData.username" name="username" v-slot="{ value, field, errorMessage }">
            <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Username" clearable
              size="large" />
          </Field>
          <ErrorMessage name="username" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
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
        <div class="row mb-0">
          <div class="d-flex align-items-center form-label mb-3">
            <div class="form-check form-check-custom form-check-solid">
              <Field v-model="formData.term_agreement" name="term_agreement" v-slot="{ value, field, errorMessage }">
                <el-switch v-model="formData.term_agreement" style="--el-switch-on-color: var(--bs-primary);"
                  :active-value='true' :inactive-value='false' size="large" />
              </Field>
              <!-- <Field class="form-check-input" type="checkbox" name="toc" value="1" /> -->
              <span class="form-check-label fw-semibold text-gray-700 fs-6">
                Saya menyetujui
                <a href="#" class="ms-1 link-primary">Prasyarat dan kondisi</a>.
              </span>
            </div>
          </div>
          <ErrorMessage name="term_agreement" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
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