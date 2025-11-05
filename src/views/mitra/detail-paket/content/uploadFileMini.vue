<template>
    <div class="d-flex flex-column flex-lg-row gap-5 mb-5 justify-content-between overflow-auto">
            <el-upload class="elplus-file-uploader d-flex flex-row flex-wrap " :http-request="handleUpload" :show-file-list="false"
                :accept="fileAcceptable">
                <img v-if="imgTumbnailUrl" :src="imgTumbnailUrl" @error="setAltImg" class="elthumbail"/>
                <!-- <el-icon v-else class="elplus-uploader-icon">
                <Plus />
                </el-icon> -->

                <el-button v-if="!imgTumbnailUrl" type="default" size="small" class="badge-light-primary">Select File</el-button>
                <template #tip>
                    <div class="mt-3" style="margin-left: 10px;">
                            <el-progress v-if="doingUpload && isSuccess" style="width:150px" :percentage="uploadPercentage"
                            status="success" />
                            <el-progress v-if="doingUpload && !isSuccess" style="width:150px" :percentage="100" status="exception" />
                            <div class="el-upload__tip" v-if="fileName && doingUpload && isSuccess">{{ fileName }}</div>
                    </div>
                </template>
            </el-upload>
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
    name: "base-upload-single-mini",
    components: {
        Plus,
    },
    props: {
        objectValue: String,
        object: { type: Object || null, required: false },
        maxUploadSize: { type: Number, required: false },
        fileAcceptable: {
            type: String,
            required: false,
            default: "image/jpg, image/jpeg, image/png, application/pdf"
        },
        label: { type: String, required: false },
    },
    emit: ['uploadSingleMini'],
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
        
        onMounted(() => {
            // console.log(ext)
            if (ext.value === 'application/pdf') {
                imgTumbnailUrl.value = getAssetPath('media/svg/files/pdf.svg');
            }
            else{
                imgTumbnailUrl.value = ''
            }
        })

        watch(
            () => props.object,
            (nD, oD) => {
                if(props.object){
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
            doingUpload.value = true;
            uploadPercentage.value = 0;
            const reader = new FileReader()

            // console.log(props.object)
            if (uploadFile.file.size > maxUpload.value) {
                isSuccess.value = false;

                imgTumbnailUrl.value = ''
                // doingUpload.value = false
                ElNotification({ title: 'Error', message: "File yang di upload melebihi ketentuan 500 Kb", type: 'error', duration: 2500, })
                return false;
            }
            
            // uploadFile.file,uploadFile
            isSuccess.value = true
            uploadPercentage.value = Math.round((100 * 1) / 1)

            let ext = uploadFile.type;
            emit("uploadSingleMini", uploadFile.file);

            if (uploadFile.file.type === 'application/pdf') {
                imgTumbnailUrl.value = getAssetPath("media/svg/files/pdf.svg");
            }
            else{

                reader.onload = function(e){
                    imgTumbnailUrl.value = e.target?.result
                }
                reader.readAsDataURL(uploadFile.file)
            }
            // console.log(imgTumbnailUrl.value)

            fileName.value = uploadFile.file.name;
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
        };
    },
});
</script>

<style scoped>
.elplus-file-uploader .elthumbail {
    width: 30px;
    height: 30px;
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
    width: 30px;
    height: 30px;
    text-align: center;
}
</style>
