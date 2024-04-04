<template>
  <LandingHeader />
  <section>
    <div class="mb-10 mb-lg-20 z-index-2">
      <div class="container">
        <div class="text-center mb-17">
          <h3 class="fs-2hx text-gray-900 mt-10 mt-lg-5 mb-10" id="how-it-works" data-kt-scroll-offset="{default: 100, lg: 150}">How It
            Work
            ?
          </h3>
          <div class="fs-5 text-muted fw-bold">Save thousands to millions of bucks by using single tool
            <br />for different amazing and great useful admin
          </div>
        </div>
        <div class="row w-100 gy-10 mb-md-20">
          <div class="col-md-4 px-5">
            <div class="text-center mb-10 mb-md-0">
              <img :src="getAssetPath('media/illustrations/sketchy-1/2.png')" class="mh-125px mb-9" alt="" />
              <div class="d-flex flex-center mb-5">
                <span class="badge badge-circle badge-light-success fw-bold p-5 me-3 fs-3">1</span>
                <div class="fs-5 fs-lg-3 fw-bold">Daftar Akun</div>
              </div>
              <div class="fw-semibold fs-6 fs-lg-4 text-muted">Save thousands to millions of bucks
                <br />by using single tool for different
                <br />amazing and great
              </div>
            </div>
          </div>
          <div class="col-md-4 px-5">
            <div class="text-center mb-10 mb-md-0">
              <img :src="getAssetPath('media/illustrations/sketchy-1/8.png')" class="mh-125px mb-9" alt="" />
              <div class="d-flex flex-center mb-5">
                <span class="badge badge-circle badge-light-success fw-bold p-5 me-3 fs-3">2</span>
                <div class="fs-5 fs-lg-3 fw-bold">Cari Paket Lelang</div>
              </div>
              <div class="fw-semibold fs-6 fs-lg-4 text-muted">Save thousands to millions of bucks
                <br />by using single tool for different
                <br />amazing and great
              </div>
            </div>
          </div>
          <div class="col-md-4 px-5">
            <div class="text-center mb-10 mb-md-0">
              <img :src="getAssetPath('media/illustrations/sketchy-1/12.png')" class="mh-125px mb-9" alt="" />
              <div class="d-flex flex-center mb-5">
                <span class="badge badge-circle badge-light-success fw-bold p-5 me-3 fs-3">3</span>
                <div class="fs-5 fs-lg-3 fw-bold">Ikuti Lelang</div>
              </div>
              <div class="fw-semibold fs-6 fs-lg-4 text-muted">Save thousands to millions of bucks
                <br />by using single tool for different
                <br />amazing and great
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section>
    <div class="mb-lg-15 position-relative z-index-2">
      <div class="container">
        <div class="card bg-light-secondary" style="filter: drop-shadow(0px 0px 40px rgba(68, 81, 96, 0.08))">
          <div class="card-body p-lg-20">
            <div class="text-center mb-5 mb-lg-10">
              <h3 class="fs-2hx mb-5" id="portfolio" data-kt-scroll-offset="{default: 100, lg: 250}">Lelang
                Berlangsung</h3>
            </div>
            <div class="row g-4">
              <template v-for="(item) in 5" :key="item">
                <div class="col-12 col-md-4">
                  <div class="card card-rounded-top overlay overflow-hidden">
                    <div class="card-body p-0">
                      <div class="overlay-wrapper">
                        <img :src="getAssetPath(`media/stock/600x400/img-${item}.jpg`)" alt="" class="w-100 rounded" />
                      </div>
                      <div class="overlay-layer bg-dark bg-opacity-25">
                        <a href="#" class="btn btn-light-primary btn-shadow">Lihat Detail Paket</a>
                      </div>
                    </div>
                    <div class="d-flex flex-column gap-2 p-5">
                      <div>
                        <span class="fs-5 fw-bolder">Paket Lelang {{ item }}</span>
                      </div>
                      <div>
                        Jl. Lorem ipsum dolor sit amet consectetur
                      </div>
                      <div class="fs-8 text-truncate" style="max-width: 350px;">
                        Taciti curabitur sociis interdum sapien morbi magnis et posuere pulvinar, hac ornare nibh nisi
                        eget donec sociosqu rutrum egestas
                      </div>
                    </div>
                  </div>

                </div>
              </template>
            </div>


          </div>
        </div>
      </div>
    </div>
  </section>
</template>
  
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent } from "vue";
import LandingHeader from "@/layouts/public-layout/components/header/LandingHeader.vue";

export default defineComponent({
  name: "public-landing",
  components: {
    LandingHeader
  },
  setup() {
    return {
      getAssetPath,
    };
  },
});
</script>
  