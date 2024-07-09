<template>
  <div class="footer">
    <div class="landing-dark-bg pt-10">
      <div class="container">
        <div class="row py-5 py-lg-10">
          <div class="col-lg-6 pe-lg-16 mb-10 mb-lg-0">
            <div class="rounded landing-dark-border p-9 mb-10 fw-normal text-gray-700">
              <h2 class="text-white mb-5 text-uppercase">JAMC - BPAD DKI Jakarta</h2>
              <div class="d-flex flex-row align-items-top gap-2 mb-4">
                <i class="bi bi-geo-alt-fill fs-2 mt-1"></i>
                <div class="text-white">
                  Gedung Dinas Teknis
                  Jl. Abdul Muis No. 66 (Lt. 4)
                  <br />
                  Tanah Abang - Jakarta Pusat
                  <br />
                  Kodepos 10160
                </div>
              </div>
              <div class="text-white d-flex flex-row align-items-top gap-2 mb-4">
                <i class="bi bi-telephone-fill fs-2"></i>
                <div>
                  (021) 3865745 - (021) 3865745
                </div>
              </div>
              <div class="text-white d-flex flex-row align-items-top gap-2 mb-4 flex-wrap">
                <i class="bi bi-envelope-at-fill fs-2 mt-1"></i>
                <div>
                  <div>
                    bpad@jakarta.go.id
                  </div>
                  <div>
                    dki.manajemenaset@gmail.com
                  </div>
                  <div>
                    humas.jamc@jakarta.go.id
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6 ps-lg-16 mt-lg-10">
            <div class="d-flex justify-content-center">
              <div class="d-flex fw-semibold flex-column me-20">
                <h4 class="fw-bold text-white mb-6">Selengkapnya</h4>
                <a href="https://keenthemes.com/faqs" class="text-white opacity-50 text-hover-primary fs-5 mb-6">FAQ</a>
                <a href="https://preview.keenthemes.com/html/metronic/docs"
                  class="text-white opacity-50 text-hover-primary fs-5 mb-6">Dokumentasi</a>
                <a href="https://devs.keenthemes.com/" class="text-white opacity-50 text-hover-primary fs-5 mb-6">Support
                  Forum</a>
                <a href="https://keenthemes.com/blog" class="text-white opacity-50 text-hover-primary fs-5">Blog</a>
              </div>
              <div class="d-flex fw-semibold flex-column ms-lg-20">
                <h4 class="fw-bold text-white mb-6">Terhubung dengan Kami</h4>
                <a href="https://www.facebook.com/keenthemes" class="mb-6">
                  <img :src="getAssetPath('media/svg/brand-logos/facebook-4.svg')" class="h-20px me-2" alt="" />
                  <span class="text-white opacity-50 text-hover-primary fs-5 mb-6">Facebook</span>
                </a>
                <a href="https://twitter.com/keenthemes" class="mb-6">
                  <img :src="getAssetPath('media/svg/brand-logos/twitter.svg')" class="h-20px me-2" alt="" />
                  <span class="text-white opacity-50 text-hover-primary fs-5 mb-6">Twitter</span>
                </a>
                <a href="https://www.instagram.com/keenthemes" class="mb-6">
                  <img :src="getAssetPath('media/svg/brand-logos/instagram-2-1.svg')" class="h-20px me-2" alt="" />
                  <span class="text-white opacity-50 text-hover-primary fs-5 mb-6">Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="landing-dark-separator"></div>
      <div class="container">
        <div class="d-flex flex-column flex-md-row flex-stack py-7 py-lg-10">
          <div class="d-flex align-items-center order-2 order-md-1">
            <!-- <div>
              <img alt="Logo" :src="getAssetPath('media/landing/jakarta-kolaborasi.png')"
                class="logo-default h-25px h-lg-30px" />
            </div> -->
            <span class="mx-5 fs-6 fw-semibold text-gray-600 pt-1" href="https://keenthemes.com">&copy; 2024 Badan
              Pengelolaan Aset Daerah DKI Jakarta</span>
          </div>
          <ul class="menu menu-gray-600 menu-hover-primary fw-semibold fs-6 fs-md-5 order-1 mb-5 mb-md-0">
            <li class="menu-item">
              <a href="/" target="_blank" class="menu-link px-2">Term & Condition</a>
            </li>
            <li class="menu-item mx-5">
              <a href="/" target="_blank" class="menu-link px-2">Privacy Policy</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
  
<script lang="ts">
import { defineComponent } from "vue";
import { getAssetPath } from "@/core/helpers/assets";

export default defineComponent({
  name: "theme-footer",
  components: {},
  setup() {
    return {
      getAssetPath,
    };
  },
});
</script>