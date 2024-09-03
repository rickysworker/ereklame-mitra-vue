<template>
    <div class="d-flex flex-column flex-lg-row gap-5 mb-5 justify-content-between overflow-auto">
        <div class="flex-column flex-lg-row-auto w-100 w-lg-500px">
            <div class="mb-2">
                <label class="fw-bolder">{{ label }}</label>
            </div>
            <div class="overflow-auto" style="margin-right: 10px;">
                <i class=" text-muted" style="font-size: xx-small;">Tipe file yang diijinkan : {{ fileAcceptable }} dengan ukuran kurang dari :
                {{ maxUploadHuman }} </i>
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
   
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, onMounted, watch } from "vue";
import type { UploadProps, UploadUserFile, UploadFile } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import ApiService from "@/core/services/ApiService";
import { ElNotification } from 'element-plus';

export default defineComponent({
    name: "base-upload-single-file",
    components: {
        Plus,
    },
    props: {
        objectValue: String,
        object: { type: Object || null, required: false },
        labelValue: { type: String || null, required: false },
        maxUploadSize: { type: Number, required: false },
        fileAcceptable: {
            type: String,
            required: false,
            default: "image/jpg, image/jpeg, image/png, application/pdf"
        },
        label: { type: String, required: false },
    },
    emit: ['uploadSingleFile'],
    setup(props, { emit }) {
        // console.log(props.object)
        const fileName = ref();
        const ext = ref<any>();
        const maxUpload = ref<any>(1024000);
        const label = ref(props.label)
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
        const i = Math.floor(Math.log(maxUpload.value) / Math.log(k))
        const maxUploadHuman = `${parseFloat((maxUpload.value / Math.pow(k, i)).toFixed(0))} ${sizes[i]}`;
        const doingUpload = ref(false);
        const isSuccess = ref(true);
        const imgTumbnailUrl = ref<any>();
        const uploadPercentage = ref(0);
        const loadingUpload = ref(false)
        
        onMounted(() => {
            loadingUpload.value = true
            // if(props.labelValue != 'persyaratan_administrasi' && props.labelValue != 'pernyataan_peserta' ){
                ApiService.post("mitra/penyampaian-dokumen/dataset",  {label:props.labelValue})
                .then((response) => {
                    if(response.data?.status_code === 200){
                        const file = response.data?.data?.file
                        const fileExt = file.url.substring(file.url.lastIndexOf(".")+1)
                        if (fileExt === 'pdf') {
                            imgTumbnailUrl.value = getAssetPath('media/svg/files/pdf.svg');
                            fileName.value = file.file_name
                        }
                        else{
                            imgTumbnailUrl.value = file.url
                            // console.log(imgTumbnailUrl.value)
                            fileName.value = file.file_name
                        }
                        emit("uploadSingleFile", file.url);
                    }
                    else{
                        imgTumbnailUrl.value = ''
                    }
                    loadingUpload.value = false
                }).catch((err) => {
                    // console.log(err)
                    imgTumbnailUrl.value = ''
                    loadingUpload.value = false
                })
            // }
            // else{
            //     imgTumbnailUrl.value = ''
            //     loadingUpload.value = false
            // }
        })

        watch(
            () => props.object,
            (nD, oD) => {
                if(props.object){
                    // console.log(props.labelValue)
                    fileName.value = nD?.name!
                    if(fileName.value){
                    }
                    else{
                        doingUpload.value = false
                        imgTumbnailUrl.value = ''
                    }
                }
            },
            { deep: true } // Enable deep watch
        );

        const handleUpload: UploadProps['onSuccess'] = (uploadFile) => {
            // doingUpload.value = true;
            uploadPercentage.value = 0;
            const reader = new FileReader()
            loadingUpload.value = true
            isSuccess.value = false

            // console.log(uploadFile.file.size , maxUpload.value)
            if (uploadFile.file.size < maxUpload.value) {
                const dataUpload = {label: props.labelValue,file:uploadFile.file}
                const dataID = {}
                ApiService.postFormData("mitra/penyampaian-dokumen/upload",  dataID, dataUpload)
                    .then((response) => {
                        doingUpload.value = true;
                        if(response.data?.status_code === 200){
                            ElNotification({ title: 'Success', message: 'File berhasil disimpan', type: 'success', duration: 1500, })
                            
                            // uploadFile.file,uploadFile
                            // emit("update:model-value", uploadFile.file);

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

                            emit("uploadSingleFile", uploadFile.file);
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
            fileName,
            doingUpload,
            maxUploadHuman,
            isSuccess,
            uploadPercentage,
            imgTumbnailUrl,
            label,
            setAltImg,
            getAssetPath,
            handleUpload,
            loadingUpload
        };
    },
});
</script>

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
