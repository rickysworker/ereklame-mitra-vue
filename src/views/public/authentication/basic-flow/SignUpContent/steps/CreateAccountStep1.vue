<template>
  <div class="current" data-kt-stepper-element="content">
    <div class="w-100">
      <div class="mb-5">
        <h2 class="fw-bold text-gray-900">Informasi Mitra</h2>
        <!-- <div class="text-gray-500 fw-semibold fs-6 mb-0">
          If you need more info, please check out
          <a href="#" class="text-primary fw-bold">Help Page</a>.
        </div> -->
      </div>
      <div class="mb-0">
        <div class="d-flex align-items-center form-label mb-3 required">
          Jenis Penyelenggara
          <i class="fas fa-exclamation-circle ms-2 fs-7" v-tooltip
            title="Silahkan pilih jenis penyelenggara"></i>
        </div>
        <div class="row g-4 mb-10">
          <div class="col-lg-6">
            <Field v-model="formData.jenis_penyelenggara" type="radio" class="btn-check" name="jenis_penyelenggara"
              value="pemilik-reklame" id="kt_create_account_form_jenis_pemilik_reklame" />
            <label class="btn btn-outline btn-outline-dashed btn-outline-default p-6 d-flex align-items-center h-100"
              for="kt_create_account_form_jenis_pemilik_reklame">
              <KTIcon icon-name="briefcase" icon-class="fs-2x me-2" />
              <span class="d-block fw-semibold text-start">
                <span class="text-gray-900 fw-bold d-block fs-7 mb-2">
                  Pemilik Reklame / Produk
                </span>
              </span>
            </label>
          </div>
          <div class="col-lg-6">
            <Field v-model="formData.jenis_penyelenggara" type="radio" class="btn-check" name="jenis_penyelenggara"
              value="biro-reklame" id="kt_create_account_form_jenis_biro_reklame" @click="resetEntitas()" />
            <label class="btn btn-outline btn-outline-dashed btn-outline-default p-6 d-flex align-items-center h-100"
              for="kt_create_account_form_jenis_biro_reklame">
              <KTIcon icon-name="educare" icon-class="fs-2x me-2" />
              <span class="d-block fw-semibold text-start">
                <span class="text-gray-900 fw-bold d-block fs-7 mb-2">Biro Reklame</span>
              </span>
            </label>
          </div>
          <ErrorMessage name="jenis_penyelenggara" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
        </div>
      </div>
      <div v-if="formData.jenis_penyelenggara === 'pemilik-reklame'" class="mb-4">
        <label class="d-flex align-items-center form-label mb-3 required">
          Jenis Entitas
          <i class="fas fa-exclamation-circle ms-2 fs-7" v-tooltip
            title="Silahkan Pilih Jenis Entitas"></i>
        </label>
        <div class="row g-4">
          <div class="col-lg-6">
            <Field v-model="formData.jenis_entitas" type="radio" class="btn-check" name="jenis_entitas" value="personal"
              id="kt_create_account_form_account_type_personal" />
            <label class="btn btn-outline btn-outline-dashed btn-outline-default p-6 d-flex align-items-center"
              for="kt_create_account_form_account_type_personal">
              <KTIcon icon-name="profile-circle" icon-class="fs-2x me-2" />
              <span class="d-block fw-semibold text-start">
                <span class="text-gray-900 fw-bold d-block fs-7 mb-2">
                  Orang Pribadi
                </span>
              </span>
            </label>
          </div>
          <div class="col-lg-6">
            <Field v-model="formData.jenis_entitas" type="radio" class="btn-check" name="jenis_entitas" value="corporate"
              id="kt_create_account_form_account_type_corporate" />
            <label class="btn btn-outline btn-outline-dashed btn-outline-default p-6 d-flex align-items-center"
              for="kt_create_account_form_account_type_corporate">
              <KTIcon icon-name="people" icon-class="fs-2x me-2" />
              <span class="d-block fw-semibold text-start">
                <span class="text-gray-900 fw-bold d-block fs-7 mb-2">Badan Hukum</span>
              </span>
            </label>
          </div>
          <ErrorMessage name="jenis_entitas" class="fv-plugins-message-container invalid-feedback"></ErrorMessage>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
export default defineComponent({
  name: "create-account-step-1",
  components: {
    ErrorMessage,
    Field
  },
  props: {
    formData: { type: Object, required: true }
  },
  setup(props, { emit }) {

  const resetEntitas = () => {
    props.formData.jenis_entitas = null
  }
    return {
      resetEntitas
    };
  }
});
</script>
