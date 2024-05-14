<template>
  <div class="w-100 p-10">
    <VForm class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
      id="kt_verified_email">
      <div class="card">
        <div class="mb-10 bg-light-info p-8 rounded">
        <div class="text-info">
          Selamat akun email : <strong>admin@demo.com</strong> telah berhasil diverivikasi.
        </div><br>
        <div class="d-flex flex-wrap justify-content-center gap-4">
          <router-link to="/sign-in" class="btn btn-lg btn-light-primary fw-bold">Sign In</router-link>
        </div>
       </div>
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

export default defineComponent({
  name: "verifikasi-email",
  components: {
    VForm,
  },
  setup() {
    const store = useAuthStore();

    return {
    };
  },
});
</script>
