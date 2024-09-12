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
                  <a v-if="row.url" :href=row.url class="badge badge-light-primary fw-bold fs-6" > {{ row.file_name }}</a>
                  <a v-else class="badge badge-light-warning text-danger fw-bold fs-6">Dokumen tidak ditemukan</a>
                </td>

                <td class="text-end">
                  <el-button class='bg-secondary my-1' color="#1B84FF" :loading="false" @click="popUpDialogCekDokumen = true, uploadLabel = row.value, truncatedWordsDoc(row)" size="small" style="float: right;">
                    <a class="svg-icon svg-icon-5 svg-icon-gray-700 " >
                      <inline-svg
                        :src="
                          getAssetPath('media/icons/duotune/arrows/arr001.svg')
                        "
                      />
                    </a>
                  </el-button>
                </td>

              </tr>
            </template>

                <!-- Pop Up cek Dokumen -->
                <el-dialog v-model="popUpDialogCekDokumen" title="Upload Dokumen" class="fw-bolder" top="20vh" width="80%" :close-on-click-modal=false  >
                    <div class="p-5 border-top border-bottom border-secondary">
                      <div class="d-flex flex-column flex-lg-row gap-5 mb-5 justify-content-between overflow-auto">
                        <div class="flex-column flex-lg-row-auto w-100 w-lg-500px">
                            <div class="mb-2">
                                <label class="fs-3 fw-bolder">
                                  <a class="svg-icon svg-icon-5 svg-icon-success " >
                                    <inline-svg
                                      :src="
                                        getAssetPath('media/icons/duotune/arrows/arr016.svg')
                                      "
                                    />
                                  </a> &nbsp;{{ nameLabel }}
                                </label>
                            </div>
                        </div>
                        <div  class="flex-column flex-lg-row-auto w-100 w-lg-400px">
                            <el-upload v-loading="loadingUpload" class="elplus-file-uploader d-flex flex-row flex-wrap " :http-request="handleUpload" :show-file-list="false"
                                :accept="fileAcceptable">
                                <img v-if="imgTumbnailUrl" :src="imgTumbnailUrl" @error="setAltImg" class="elthumbail"/>
                                <el-icon v-else class="elplus-uploader-icon">
                                <Plus />
                                </el-icon>
                                <template #tip>
                                    <div class="mt-3" style="margin-left: 10px;">
                                            <el-progress v-if="doingUpload && isSuccess" style="width:183px" :percentage="uploadPercentage"
                                            status="success" />
                                            <el-progress v-if="doingUpload && !isSuccess" style="width:183px" :percentage="100" status="exception" />
                                        <div class="el-upload__tip" v-if="fileName">{{ fileName }}</div>
                                    </div>
                                </template>
                            </el-upload>
                        </div>
                    </div>
                        <div class="overflow-auto" style="margin-right: 10px;">
                            <i class=" text-muted" style="font-size: xx-small;">Tipe file yang diijinkan : {{ requiredUpload }} dengan ukuran kurang dari :
                            {{ maxUploadHuman }} </i>
                        </div>
                    </div>

                      <!-- <pre>{{ formLabel }} </pre> -->
                    <template #footer>
                      <div class="dialog-footer d-flex flex-lg-row" style="justify-content:right">
                        <el-button @click="popUpDialogCekDokumen = false" >Close</el-button>
                      </div>
                    </template>
                  </el-dialog>
                <!-- end Popup -->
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
  import type { UploadProps, UploadUserFile, UploadFile } from 'element-plus'
  import { Plus } from '@element-plus/icons-vue'

  export default defineComponent({
    name: "my Reklame",
    components: {

      Plus,
    },
    props: {
        className: { type: String, required: false },
        fileAcceptable: {
            type: String,
            required: false,
            default: "image/jpg, image/jpeg, image/png, application/pdf"
        },
    },
    setup() {
        const formLabel = ref<any>()
        const loading = ref(false)
        const popUpDialogCekDokumen = ref(false)
        
        const maxUpload = ref<any>(1024000);
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
        const i = Math.floor(Math.log(maxUpload.value) / Math.log(k))
        const maxUploadHuman = `${parseFloat((maxUpload.value / Math.pow(k, i)).toFixed(0))} ${sizes[i]}`;
        
        const loadingUpload = ref(false)
        const uploadPercentage = ref(0);
        const isSuccess = ref(true);
        const doingUpload = ref(false);
        const imgTumbnailUrl = ref<any>();
        const fileName = ref();
        const uploadLabel = ref();
        const nameLabel = ref();
        const requiredUpload = ref();
        
        
        const userdata =  localStorage.getItem("data_user") !== 'undefined'
        ? JSON.parse((localStorage.getItem("data_user") as string))
        : {};
        
        const truncatedWordsDoc = (val) => {
          const length = val.label.length ? val.label.length : 0
          const data = val.label.substring(2,length)
          // console.log(data)
          nameLabel.value = data
          requiredUpload.value = val.required
          // return data
          // return val;
        }
        
        onMounted(() => {
          loading.value = true
            if(userdata){
              if(userdata.jenis_penyelenggara === 'biro-reklame'){
                formLabel.value = [
                  {label: '1. Form Persyaratan Administrasi',value:'persyaratan_administrasi',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '2. Akta Pendirian',value:'no_akta_pendirian',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '3. Nomor Induk Berusaha (NIB)',value:'no_induk_usaha',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '4. Nomor Pokok Wajib Pajak (NPWP)',value:'no_npwp',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '5. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',value:'IPTB',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '6. Surat Izin Usaha Jasa Konstruksi (SIUJK)',value:'SIUJK',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '7. Nomor Pokok Wajib Pajak Reklame Daerah (NPWPD)',value:'NPWPD',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '8. Rekening Atas Nama Perusahaan',value:'rekening_usaha',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '9. Surat Pernyataan Peserta',value:'pernyataan_peserta',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                ]
              }
              else if (userdata.jenis_penyelenggara === 'pemilik-reklame' && userdata.jenis_entitas === 'corporate'){
                formLabel.value = [
                  {label: '1. Form Persyaratan Administrasi',value:'persyaratan_administrasi',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '2. Akta Pendirian',value:'no_akta_pendirian',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '3. Nomor Induk Berusaha (NIB)',value:'no_induk_usaha',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '4. Nomor Pokok Wajib Pajak (NPWP)',value:'no_npwp',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '5. Identitas diri Direksi (KTP/SIM/PASPOR) / yang dikuasakan',value:'ktp',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '6. Surat kuasa jika dikuasakan',value:'surat_kuasa',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '7. Surat Pernyataan Peserta',value:'pernyataan_peserta',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                ]
              }
              else if (userdata.jenis_penyelenggara === 'pemilik-reklame' && userdata.jenis_entitas === 'personal'){
                formLabel.value = [
                  {label: '1. Form Persyaratan Administrasi',value:'persyaratan_administrasi',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '2. KTP/SIM/PASPOR atau yang dikuasakan',value:'ktp',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '3. Surat kuasa pengurusan - jika dikuasakan',value:'surat_kuasa',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '4. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',value:'IPTB',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '5. Surat Izin Usaha Jasa Konstruksi (SIUJK)',value:'SIUJK',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                  {label: '6. Surat Pernyataan Peserta',value:'pernyataan_peserta',upload:{},required:'image/jpg, image/jpeg, image/png, application/pdf'},
                ]
              }
              setTimeout(() => {
                ApiService.post("mitra/penyampaian-dokumen/dataset", {})
                  .then((response) => {
                    if(response.data.status_code == 200){
                      const file = response.data?.data
                      for(let data of file ){
                        let item = formLabel.value.find(({ value }) => value === data.label);
                        let index = formLabel.value.findIndex(({ value }) => value === data.label);
                        if(item){
                          formLabel.value[index].url = data.file.url 
                          formLabel.value[index].file_name = data.file.file_name 
                        }
                      }
                      loading.value = false
                    }
                    else{
                      loading.value = false
                      // return 'test'
                    }
                  }).catch((err) => {
                      loading.value = false
                  });
                  // console.log(formUploadPersonal)
                }
              ,500)
            }

        })

        const search = ref<string>("");


        const handleUpload: UploadProps['onSuccess'] = (uploadFile,label) => {
          console.log(uploadFile)
            // doingUpload.value = true;
            uploadPercentage.value = 0;
            const reader = new FileReader()
            loadingUpload.value = true
            isSuccess.value = false

            // console.log(uploadFile.file.size , maxUpload.value)
            if (uploadFile.file.size < maxUpload.value) {
                const dataUpload = {label: uploadLabel.value,file:uploadFile.file}
                const dataID = {}
                ApiService.postFormData("mitra/penyampaian-dokumen/upload",  dataID, dataUpload)
                    .then((response) => {
                        doingUpload.value = true;
                        if(response.data?.status_code === 200){
                            ElNotification({ title: 'Success', message: 'File berhasil disimpan', type: 'success', duration: 1500, })
                            if (uploadFile.file.type === 'application/pdf') {
                                imgTumbnailUrl.value = getAssetPath("media/svg/files/pdf.svg");
                            }
                            else{
                                reader.onload = function(e){
                                    imgTumbnailUrl.value = e.target?.result
                                }
                                reader.readAsDataURL(uploadFile.file)
                            }
                            isSuccess.value = true

                            fileName.value = uploadFile.file.name;
                            loadingUpload.value = false
                            setTimeout(() => {
                              window.location.reload()
                            },500)

                            // emit("uploadSingleFile", uploadFile.file);
                        }
                        else{
                            imgTumbnailUrl.value=''
                            isSuccess.value = false
                            ElNotification({ title: 'Fail', message: 'File tidak berhasil di upload', type: 'error', duration: 2500, })
                            loadingUpload.value = false
                        }
                    }).catch((err) => {

                        doingUpload.value = true;
                        isSuccess.value = false
                        ElNotification({ title: 'Error Time Out', message: 'File tidak berhasil di upload', type: 'error', duration: 2500, })
                        loadingUpload.value = false

                        imgTumbnailUrl.value=''
                });
            }
            else{
                doingUpload.value = true;
                isSuccess.value = false
                ElNotification({ title: 'Fail', message: 'File melebihi ukuran upload', type: 'error', duration: 2500, })
                loadingUpload.value = false

                imgTumbnailUrl.value=''
            }
            
        }
        
        const setAltImg = (event) => {
            event.target.src = getAssetPath('media/svg/files/blank-image.svg');
        }
      return {
        loading,
        formLabel,
        popUpDialogCekDokumen,
        maxUploadHuman,
        loadingUpload,
        uploadPercentage,
        doingUpload,
        isSuccess,
        fileName,
        imgTumbnailUrl,
        uploadLabel,
        nameLabel,
        requiredUpload,
        getAssetPath,
        handleUpload,
        truncatedWordsDoc,
        setAltImg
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
  
.el-button {
  display: flex;
  align-items: center;
  justify-content: center;
}
  </style>

<style scoped>
.elplus-file-uploader .elthumbail {
    width: 50px;
    height: 50px;
    display: block;
}
</style>

<style>
.elplus-file-uploader .el-upload {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.elplus-file-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.el-icon.elplus-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 50px;
    height: 50px;
    text-align: center;
}
.el-progress-bar__outer {
    background-color: green;
}
</style>
  