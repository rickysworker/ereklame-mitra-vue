<template>
    <!--begin::details View-->
    <div class="card mb-5 mb-xl-10 fade-in" id="kt_profile_details_view">
      <!--begin::Card header-->
      <div class="card-header cursor-pointer">
        <!--begin::Card title-->
        <div class="card-title m-0">
          <h3 class="fw-bold m-0">List Dokumen</h3>
        </div>
        <!--end::Card title-->
      </div>
      <!--begin::Card header-->
  
      <!--begin::Card body-->
      <div class="card-body p-9">
        <!--begin::Table container-->
      <div class="table-responsive">
        <!--begin::Table-->
        <table class="table table-row-dashed align-middle gs-0 gy-3 my-0">
          <!--begin::Table head-->
          <thead>
            <tr class="fs-7 fw-bold text-gray-400 border-bottom-0">
              <th class="p-0 pb-3 min-w-100px text-start">No. Jenis Dokumen</th>
              <th class="p-0 pb-3 min-w-175px text-start">Nama Dokumen</th>
              <th class="p-0 pb-3 w-50px text-end">Action</th>
            </tr>
          </thead>
          <!--end::Table head-->

          <!--begin::Table body-->
          <tbody>
            <template v-for="(row, i) in formLabel" :key="i">
              <tr>
                <td>
                  <div class="d-flex align-items-center">

                    <div class="d-flex justify-content-start flex-column">
                      <a
                        class="text-gray-800 text-hover-primary mb-1 fs-6"
                        >{{ row.label }}</a
                      >
                    </div>
                  </div>
                </td>

                <td class="text-start pe-0" v-loading="loading">
                  <a :href=row?.url class="badge badge-light-primary fw-bold fs-6" :class="
                  cekdata(row.value,i)"> {{ row.file_name }}</a>
                </td>

                <td class="text-end">
                  <a
                    h="#"
                    class="btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-30px h-30px"
                  >
                    <span class="svg-icon svg-icon-5 svg-icon-gray-700">
                      <inline-svg
                        :src="
                          getAssetPath('media/icons/duotune/arrows/arr001.svg')
                        "
                      />
                    </span>
                  </a>
                </td>

              </tr>
            </template>
          </tbody>
          <!--end::Table body-->
        </table>
      </div>
      <!--end::Table-->
      </div>
      <!--end::Card body-->
    </div>
    <!--end::details View-->
  
  </template>
  
  <script lang="ts">
  import { getAssetPath } from "@/core/helpers/assets";
import ApiService from "@/core/services/ApiService";
import { ElNotification } from "element-plus";
  import { defineComponent,onMounted,ref} from "vue";

  export default defineComponent({
    name: "my Reklame",
    components: {

    },
    props: {
        className: { type: String, required: false },
    },
    setup() {
        const formLabel = ref<any>()
        const loading = ref(false)
        const userdata =  localStorage.getItem("data_user") !== 'undefined'
        ? JSON.parse((localStorage.getItem("data_user") as string))
        : {};
        
        
        onMounted(() => {
          loading.value = true
            if(userdata){
              if(userdata.jenis_penyelenggara === 'biro-reklame'){
                formLabel.value = [
                  {label: '1. Form Persyaratan Administrasi',value:'persyaratan_administrasi'},
                  {label: '2. Akta Pendirian',value:'no_akta_pendirian'},
                  {label: '3. Nomor Induk Berusaha (NIB)',value:'no_induk_usaha'},
                  {label: '4. Nomor Pokok Wajib Pajak (NPWP)',value:'no_npwp'},
                  {label: '5. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',value:'IPTB'},
                  {label: '6. Surat Izin Usaha Jasa Konstruksi (SIUJK)',value:'SIUJK'},
                  {label: '7. Nomor Pokok Wajib Pajak Reklame Daerah (NPWPD)',value:'NPWPD'},
                  {label: '8. Rekening Atas Nama Perusahaan',value:'rekening_usaha'},
                  {label: '9. Surat Pernyataan Peserta',value:'pernyataan_peserta'},
                ]
              }
              else if (userdata.jenis_penyelenggara === 'pemilik-reklame' && userdata.jenis_entitas === 'corporate'){
                formLabel.value = [
                  {label: '1. Form Persyaratan Administrasi',value:'persyaratan_administrasi'},
                  {label: '2. Akta Pendirian',value:'no_akta_pendirian'},
                  {label: '3. Nomor Induk Berusaha (NIB)',value:'no_induk_usaha'},
                  {label: '4. Nomor Pokok Wajib Pajak (NPWP)',value:'no_npwp'},
                  {label: '5. Identitas diri Direksi (KTP/SIM/PASPOR) / yang dikuasakan',value:'ktp'},
                  {label: '6. Surat kuasa jika dikuasakan',value:'surat_kuasa'},
                  {label: '7. Surat Pernyataan Peserta',value:'pernyataan_peserta'},
                ]
              }
              else if (userdata.jenis_penyelenggara === 'pemilik-reklame' && userdata.jenis_entitas === 'personal'){
                formLabel.value = [
                  {label: '1. Form Persyaratan Administrasi',value:'persyaratan_administrasi'},
                  {label: '2. KTP/SIM/PASPOR atau yang dikuasakan',value:'ktp'},
                  {label: '3. Surat kuasa pengurusan - jika dikuasakan',value:'surat_kuasa'},
                  {label: '4. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',value:'IPTB'},
                  {label: '5. Surat Izin Usaha Jasa Konstruksi (SIUJK)',value:'SIUJK'},
                  {label: '6. Surat Pernyataan Peserta',value:'pernyataan_peserta'},
                ]
              }
            }

        })

        const search = ref<string>("");

        const cekdata = async (data,i) => {
          let datas 
          datas = await getDokumen(data)
          // console.log(datas.file_name)
          formLabel.value[i].url = datas.url 
          formLabel.value[i].file_name = datas.file_name 
          loading.value = false
          // return false
        }
        
        const getDokumen = async (data) => {
          // loading.value= true
          return new Promise((resolve, reject) => {
            setTimeout(() => {
             ApiService.post("mitra/penyampaian-dokumen/dataset", {label:data})
                        .then((response) => {
                            // console.log(response.data.data)
                          if(response.data.status_code == 200){
                            const file = response.data?.data?.file
                            resolve(file)
                          }
                          else{
                            resolve({file_name:'No Data'})
                            // return 'test'
                          }
                        }).catch((err) => {
                            resolve({file_name:'No Data'})
                            // return 'test'
              });
              // console.log(formUploadPersonal)
            }
            ,500)
          })
        }

      return {
        loading,
        formLabel,
        getAssetPath,
        cekdata
      };
    },
  });
  </script>
  <style>

  .fade-in {
      opacity: 0; /* Mulai dengan transparan */
      animation: fadeIn 2s forwards; /* Durasi animasi 2 detik */
  }

  @keyframes fadeIn {
      to {
          opacity: 1; /* Akhirnya menjadi terlihat sepenuhnya */
      }
  }
  </style>
  