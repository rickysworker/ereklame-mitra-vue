<template>
  <div class="stepper stepper-links d-flex flex-column" id="kt_create_account_stepper" ref="createAccountStepperRef">
    <div class="stepper-nav py-0">
      <div class="stepper-item current" data-kt-stepper-element="nav">
        <h3 class="stepper-title">Tipe Akun</h3>
      </div>
      <div class="stepper-item" data-kt-stepper-element="nav">
        <h3 class="stepper-title">Data Mitra</h3>
      </div>
      <div class="stepper-item" data-kt-stepper-element="nav">
        <h3 class="stepper-title">Akun Credential</h3>
      </div>
    </div>
    <CreateAccountWizardForm :stepper-el="createAccountStepperRef" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import CreateAccountWizardForm from "./CreateAccountWizardForm.vue";


export default defineComponent({
  name: "create-account-stepper",
  components: {
    CreateAccountWizardForm
  },
  setup() {
    const createAccountStepperRef = ref<HTMLElement>();
    const closeHadler = () => {
      return null
    };
    return {
      createAccountStepperRef,
      closeHadler
    }
  }
});
</script>
