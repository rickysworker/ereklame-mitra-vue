<template>
  <!--begin::Menu-->
  <div
    class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-800 menu-state-bg-light-primary fw-semobold py-4 w-250px fs-6"
    data-kt-menu="true"
  >
    <!--begin::Menu item-->
    <div class="menu-item px-5">
      <div class="menu-content text-muted pb-2 px-5 fs-7 text-uppercase">
        Account Settings
      </div>
    </div>
    <!--end::Menu item-->

    <!--begin::Menu item-->
    <!-- <div class="menu-item px-5">
      <a  class="menu-link px-5"> Edit Profile</a>
    </div> -->
    <!--end::Menu item-->
    <!--begin::Menu item-->
    <div class="menu-item px-5">

      <router-link to="/mitra-profile/password-reset" class="link-primary fs-6">
        <a class="menu-link px-5" > Reset Password </a>
      </router-link>
    </div>
    <!--end::Menu item-->
  </div>
  <!--end::Menu-->
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "dropdown-5",
  components: {},
});
</script>
