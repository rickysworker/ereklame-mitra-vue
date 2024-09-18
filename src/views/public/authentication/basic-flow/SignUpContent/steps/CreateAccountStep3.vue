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
              clearable size="large" disabled />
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
          <ErrorMessage name="password" class="fv-plugins-message-container invalid-feedback fs-8"></ErrorMessage>
          <div class=" mt-1 fs-8 ">
            <ul>
              <li>
                <div class="d-flex flex-row gap-5">
                  Minimal gunakan 1 karakter special (@$!%*?&#)
                  <i class="fas fa-check-square" :class="specialClass"></i>
                </div>
              </li>
              <li>
                <div class="d-flex flex-row gap-5">
                  Minimal gunakan 1 karakter kapital (Upper Case)
                  <i class="fas fa-check-square" :class="kapitalClass"></i>
                </div>
              </li>
              <li>
                <div class="d-flex flex-row gap-5">
                  Minimal gunakan 1 karakter numerik (0 - 9) 
                  <i class="fas fa-check-square"  :class="numericClass" ></i>
                </div>
              </li>
              <li>
                <div class="d-flex flex-row gap-5">
                  Silahkan gunakan 8 karakter atau lebih
                  <i class="fas fa-check-square" :class="characterClass"></i>
                </div>
              </li>
            </ul>
          </div>
          <!-- <div class=" mt-1 fs-9 text-danger">
            Gunakan 8 atau lebih karakter dengan kombinasi huruf, angka, dan simbol.
          </div> -->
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
import { defineComponent, ref,watch } from "vue";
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
    const specialClass = ref<any>()
    const numericClass = ref<any>()
    const kapitalClass = ref<any>()
    const characterClass = ref<any>()
    watch(
          () => props.formData.password,
          (nD, oD) => {
            let numberCons = /\d/
            let kapitalCons = /[A-Z]/
            let specialCons = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
            if(props.formData.password){
              let checkSpec = specialCons.test(props.formData.password)
              if(checkSpec){
                specialClass.value = 'text-success'
              }
              else{
                specialClass.value = 'text-default'
              }

              let checkNum = numberCons.test(props.formData.password)
              if(checkNum){
                numericClass.value = 'text-success'
              }
              else{
                numericClass.value = 'text-default'
              }

              let checkkap = kapitalCons.test(props.formData.password)
              if(checkkap){
                kapitalClass.value = 'text-success'
              }
              else{
                kapitalClass.value = 'text-default'
              }

              if(props.formData.password.length >= 8){
                characterClass.value = 'text-success'
              }
              else{
                characterClass.value = 'text-default'
              }

            }
          },
          { deep: true } // Enable deep watch
      );
    return {
      specialClass,
      numericClass, 
      kapitalClass, 
      characterClass, 
    };
  }
});
</script>