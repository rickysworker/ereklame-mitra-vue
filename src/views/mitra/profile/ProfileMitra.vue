<template>
    <!--begin::Navbar-->
    <div class="card mb-5 mb-xl-10">
      <div class="card-body pt-9 pb-0">
        <!--begin::Details-->
        <div class="d-flex flex-wrap flex-sm-nowrap mb-3">
  
          <!--begin::Info-->
          <div class="flex-grow-1">
            <!--begin::Title-->
            <div class="d-flex justify-content-between align-items-start flex-wrap mb-2">
              <!--begin::User-->
              
              <div class="d-flex flex-column">
                <!--begin::Name-->
                <div class="d-flex align-items-center mb-5">
                  <a  class="text-gray-800 text-hover-primary fs-2 fw-bold me-1" >{{userdata.nama_perusahaan}}</a>
                  <a >
                    <span class="svg-icon svg-icon-1 svg-icon-primary">
                      <inline-svg :src="getAssetPath('media/icons/duotune/general/gen026.svg')"/>
                    </span>
                  </a>
                </div>
                <!--end::Name-->
  
                <!--begin::Info-->
                <div class="d-flex flex-wrap fw-semobold fs-6 mb-4 pe-2">
                  <a  class="d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2">
                    <span class="svg-icon svg-icon-4 me-1">
                      <inline-svg :src="getAssetPath('/media/icons/duotune/communication/com006.svg')"/>
                    </span>
                    {{userdata.jenis_penyelenggara}} - {{userdata.jenis_entitas}}
                  </a>
                  <a  class="d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2">
                    <span class="svg-icon svg-icon-4 me-1">
                      <inline-svg :src="getAssetPath('/media/icons/duotune/general/gen024.svg')"/>
                    </span>NPWP : 
                    {{userdata.npwp_perusahaan}}
                  </a>
                </div>
                <div class="d-flex flex-wrap fw-semobold fs-6 mb-4 pe-2">
                  <a  class="d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2" >
                    <span class="svg-icon svg-icon-4 me-1">
                      <inline-svg :src="getAssetPath('media/icons/duotune/general/gen018.svg')"/>
                    </span>
                    {{userdata.alamat_perusahaan.jalan_perusahaan}}, 
                    {{userdata.alamat_perusahaan.kelurahan_perusahaan}},
                    {{userdata.alamat_perusahaan.kecamatan_perusahaan}},
                    {{userdata.alamat_perusahaan.kota_perusahaan}},
                    {{userdata.alamat_perusahaan.provinsi_perusahaan}}
                  </a>
                </div>
                <div class="d-flex flex-wrap fw-semobold fs-6 mb-4 pe-2">
                  <a  class="d-flex align-items-center text-gray-400 text-hover-primary mb-2">
                    <span class="svg-icon svg-icon-4 me-1">
                      <inline-svg :src="getAssetPath('/media/icons/duotune/communication/com011.svg')"/>
                    </span>
                    {{userdata.email_perusahaan}}
                  </a>
                  <a  class="d-flex align-items-center text-gray-400 text-hover-primary mb-2">
                    <span class="svg-icon svg-icon-4 me-1">
                      <inline-svg :src="getAssetPath('/media/icons/duotune/electronics/elc002.svg')"/>
                    </span>
                    {{userdata.telepon_perusahaan}}
                  </a>
                </div>
                <!--end::Info-->
              </div>
              <!--end::User-->
  
              <!--begin::Actions-->
              <div class="d-flex my-4">
                <!--begin::Menu-->
                <div class="me-0">
                  <button
                    class="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
                    data-kt-menu-trigger="click"
                    data-kt-menu-placement="bottom-end"
                    data-kt-menu-flip="top-end"
                  >
                    <i class="bi bi-three-dots fs-3"></i>
                  </button>
                  <Dropdown5></Dropdown5>
                </div>
                <!--end::Menu-->
              </div>
              <!--end::Actions-->
            </div>
            <!--end::Title-->
            <div class="separator my-4"></div>
            <!--begin::Stats-->
            <div class="d-flex flex-wrap flex-stack">
              <!--begin::Wrapper-->
              <div class="d-flex flex-column flex-grow-1 pe-8">
                <!--begin::Stats-->
                <div class="d-flex flex-wrap">

                  <!--begin::Stat-->
                  <!-- {{ dataDash }} -->
                  <div class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3" 
                  style="background-color:rgb(241, 239, 232)" >
                    <!--begin::Number-->
                    <div class="d-flex align-items-center">
                      <span class="svg-icon svg-icon-3 svg-icon-primary me-2">
                        <inline-svg :src=" getAssetPath('media/icons/duotune/arrows/arr058.svg')"/>
                      </span>
                      <div
                        class="fs-2 fw-bold"
                        data-kt-countup="true"
                        :data-kt-countup-value="dataDash?.mengikuti_lelang"
                      >
                        {{ dataDash?.mengikuti_lelang }}
                      </div>
                    </div>
                    <!--end::Number-->
  
                    <!--begin::Label-->
                    <div class="fw-semobold fs-6">Mengikuti Lelang</div>
                    <!--end::Label-->
                  </div>
                  <!--end::Stat-->

                  <!--begin::Stat-->
                  <div class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3" 
                  style="background-color:rgb(241, 239, 232)">
                    <!--begin::Number-->
                    <div class="d-flex align-items-center">
                      <span class="svg-icon svg-icon-primary me-2">
                        <inline-svg
                          :src="
                            getAssetPath('media/icons/duotune/general/gen020.svg')
                          "
                        />
                      </span>
                      <div
                        class="fs-2 fw-bold"
                        data-kt-countup="true"
                        :data-kt-countup-value="dataDash?.menang_lelang"
                      >
                        {{ dataDash?.menang_lelang }}
                      </div>
                    </div>
                    <!--end::Number-->
  
                    <!--begin::Label-->
                    <div class="fw-semobold fs-6 ">Menang Lelang</div>
                    <!--end::Label-->
                  </div>
                  <!--end::Stat-->
  
                  <!--begin::Stat-->
                  <div class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3" 
                  style="background-color:rgb(241, 239, 232)">
                    <!--begin::Number-->
                    <div class="d-flex align-items-center">
                      <span class="svg-icon svg-icon-3 svg-icon-primary me-2">
                        <inline-svg :src="getAssetPath('media/icons/duotune/general/gen040.svg')"
                        />
                      </span>
                      <div
                        class="fs-2 fw-bold"
                        data-kt-countup="true"
                        :data-kt-countup-value="dataDash?.kalah_lelang"
                      >
                        {{dataDash?.kalah_lelang}}
                      </div>
                    </div>
                    <!--end::Number-->
  
                    <!--begin::Label-->
                    <div class="fw-semobold fs-6 ">Kalah Lelang</div>
                    <!--end::Label-->
                  </div>
                  <!--end::Stat-->


                   <!--begin::Stat-->
                   <div class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3" 
                  style="background-color:rgb(241, 239, 232)">
                    <!--begin::Number-->
                    <div class="d-flex align-items-center">
                      <span class="svg-icon svg-icon-primary me-2">
                        <inline-svg
                          :src="
                            getAssetPath('media/icons/duotune/general/gen032.svg')
                          "
                        />
                      </span>
                      <div
                        class="fs-2 fw-bold"
                        data-kt-countup="true"
                        :data-kt-countup-value="dataDash?.lelang_berlangsung"
                      >
                        {{ dataDash?.lelang_berlangsung }}
                      </div>
                    </div>
                    <!--end::Number-->
  
                    <!--begin::Label-->
                    <div class="fw-semobold fs-6 ">Lelang Berlangsung</div>
                    <!--end::Label-->
                  </div>
                  <!--end::Stat-->
                  <!--begin::Stat-->
                  <div class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3" 
                  style="background-color:rgb(241, 239, 232)">
                    <!--begin::Number-->
                    <div class="d-flex align-items-center">
                      <span class="svg-icon svg-icon-3 svg-icon-primary me-2">
                        <inline-svg :src="getAssetPath('media/icons/duotune/general/gen032.svg')"
                        />
                      </span>
                      <div
                        class="fs-2 fw-bold "
                        data-kt-countup="true"
                        :data-kt-countup-value="dataDash?.success_rate"
                        data-kt-countup-prefix="%"
                      >
                        {{dataDash?.success_rate}} %
                      </div>
                    </div>
                    <!--end::Number-->
  
                    <!--begin::Label-->
                    <div class="fw-semobold fs-6 ">Success Rate</div>
                    <!--end::Label-->
                  </div>
                  <!--end::Stat-->

                </div>
                <!--end::Stats-->
              </div>
              <!--end::Wrapper-->
            </div>
            <div class="separator my-2"></div>
            <!--end::Stats-->
          </div>
          <!--end::Info-->
        </div>
        <!--end::Details-->
  
        <!--begin::Navs-->
        <div class="d-flex overflow-auto h-55px">
          <ul class="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold flex-nowrap">
            <!--begin::Nav item-->
            <li class="nav-item">
              <router-link to="/profile-mitra/myReklame" class="nav-link text-active-primary me-6" active-class="active" >
                Reklame Saya
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/profile-mitra/myDokumen" class="nav-link text-active-primary me-6" active-class="active" >
                Dokumen Saya
              </router-link>
            </li>
            <!--end::Nav item-->
          </ul>
        </div>
        <!--begin::Navs-->
      </div>
    </div>
    <!--end::Navbar-->
    <router-view></router-view>
  </template>
  
<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent,onMounted,ref} from "vue";
import Dropdown5 from "@/components/dropdown/Dropdown5.vue";
import ApiService from "@/core/services/ApiService";

export default defineComponent({
  name: "profile-mitra",
  components: {
    Dropdown5,
  },
  setup() {
    
    const userdata =  localStorage.getItem("data_user")
      ? JSON.parse((localStorage.getItem("data_user") as string))
      : "";
    const dataDash = ref()
    // const dataDashDet =  computed(() => dataDash?.value ?? {})

    onMounted(() => {
      getData()
    })
    const getData = () => {
        const param = {
          jenis_penyelenggara:userdata.jenis_penyelenggara,
          jenis_entitas:userdata.jenis_entitas
        }
        ApiService.post("dashboard-mitra/summary",{})
            .then((response) => {
              // console.log(response)
              dataDash.value = response.data.data.summary
            }).catch((err) => {
                // ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
        });
      }

    return {
      getAssetPath,
      userdata,
      dataDash
    };
  },
});
</script>
