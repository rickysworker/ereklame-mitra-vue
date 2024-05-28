<template>
  <!--begin::Timeline item-->
  <!-- <div class="timeline-item"> -->
    <!--begin::Timeline line-->
    <div class="timeline-line w-40px"></div>
    <!--end::Timeline line-->

    <!--begin::Timeline icon-->
    <div class="timeline-icon symbol symbol-circle symbol-40px">
      <div class="symbol-label bg-light">
        <span class="svg-icon svg-icon-2 svg-icon-gray-500">
          <inline-svg :src="getAssetPath(iconsdata)" />
        </span>
      </div>
    </div>
    <!--end::Timeline icon-->

    <!--begin::Timeline content-->
    <div class="timeline-content mt-n1">
      <!--begin::Timeline heading-->
      <div class="pe-3 mb-2">
        <!--begin::Title-->
        <div class="fs-5 fw-semobold mb-2">
          {{labeldata}}
        </div>
        <!--end::Title-->

        <!--begin::Description-->
        <div class="d-flex align-items-center mt-1 fs-6">
          <!--begin::Info-->
          <div v-if='statusFinish' class="text-success me-2 fs-7">Selesai
            <i class="bi bi-patch-check-fill text-success"></i>
          </div>
          
          <div v-else-if='!statusFinish && statusProcess' class="text-primary me-2 fs-7">Sedang Berlangsung
            <i class="bi bi-hourglass-split text-primary" ></i>
          </div>
          <div v-else-if='!statusFinish && !statusProcess' class="text-muted me-2 fs-7">Waiting
          </div>
          <!--end::Info-->

          <!--begin::User-->
          <!-- <div class="symbol symbol-circle symbol-25px" data-bs-toggle="tooltip" data-bs-boundary="window"
            data-bs-placement="top" title="Nina Nilson"> 
            <img :src="getAssetPath('media/avatars/300-14.jpg')" alt="img" />
          </div> -->
          <!--end::User-->
        </div>
        <!--begin::Description-->
        <div class="d-flex align-items-center mt-1 fs-6">
          <!--begin::Info-->
          <div class="text-info me-2 fs-7">{{ dateStart }} - {{ dateEnd }}</div>
          <!--end::Info-->
        </div>
        <!--end::Description-->
      </div>
      <!--end::Timeline heading-->

      <!--begin::Timeline details-->
      <div class="overflow-auto">
        <div class="text-info me-2 fs-7"> </div>
      </div>
      <!--end::Timeline details-->
    </div>
    <!--end::Timeline content-->
  <!-- </div> -->
  
  <!--end::Timeline item-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, onMounted, watch } from "vue";

export default defineComponent({
  name: "item-1",
  components: {},
  props: {
        objectValue: String,
        object: { type: Object || null, required: false },
        label:{type:String, required : false},
        status:{type:String, required : false},
        dateStart:{type:String, required : false},
        dateEnd:{type:String, required : false},
        icon:{type:String, required : false}
    },
    emit: ['itemTimeline'],
  setup(props, { emit }) {
    const labeldata = ref<any>(props.label)
    const statusdata = ref<any>(props.status)
    const dateStartdata = ref<any>(props.dateStart)
    const dateEnddata = ref<any>(props.dateEnd)
    const iconsdata = ref<any>(props.icon)
    const statusFinish = ref<Boolean>(false)
    const statusProcess = ref<Boolean>(false)
    
    
  
  onMounted(() => {
        if(statusdata.value){
          if(statusdata.value == 'Done'){
            statusFinish.value = true
            statusProcess.value = false
          }
          else if(statusdata.value == 'Process'){
            statusFinish.value = false
            statusProcess.value = true
          }
          else{
            statusFinish.value = false
            statusProcess.value = false
          }
        }
      })

  watch(
      () => props.label,
      (nD, oD) => {
          if(props.label){
            labeldata.value = props.label
            statusdata.value = props.status
            dateStartdata.value = props.dateStart
            dateEnddata.value = props.dateEnd
          }
      },
      { deep: true } // Enable deep watch
  );

    return {
      getAssetPath,
      labeldata, 
      statusdata, 
      dateStartdata, 
      dateEnddata,
      iconsdata,
      statusFinish,
      statusProcess
    };
  },
});
</script>
