<template>
  <!--begin::Timeline item-->
  <!-- <div class="timeline-item"> -->
    <!--begin::Timeline line-->
    <div class="timeline-line w-20px"></div>
    <!--end::Timeline line-->

    <!--begin::Timeline icon-->
    
    <div class="timeline-icon symbol symbol-circle symbol-20px me-4">
      <div class='symbol-label' :class="colorStatus">
          <span class="pulse-ring"></span>
      </div>
    </div>
    <!--end::Timeline icon-->

    <!--begin::Timeline content-->
    <div class="timeline-content  mt-n4" :class="labelActive">
      <!--begin::Timeline heading-->
      <div class="pe-3 mb-2" >
        <!--begin::Title-->
        <div class=" mb-2" >

          <div class="cursor-pointer" :class="[labelHoverTL]"  @click="goToDetail()">
            <span class="active">{{labeldata}}</span>
            <i class="bi bi-chevron-right ms-1 fs-8 text-primary"></i> &nbsp;
              <div v-if='statusFinish && statusProcess && !statusReject' class="badge badge-light-success fw-bolder mb-2">Berakhir &nbsp;
                <i class="bi bi-patch-check-fill text-success"></i>
              </div>
              
              <div v-else-if='!statusFinish && statusProcess && !statusReject' class="badge badge-light-primary fw-bolder mb-2">Sedang Berlangsung &nbsp;
                <i class="bi bi-hourglass-split text-primary" ></i>
              </div>
              <div v-else-if='(!statusFinish && !statusProcess && !statusReject) || (!statusProcess && statusFinish && !statusReject )' class="badge badge-light-secondary text-muted fw-bolder me-2 fs-7 mb-2">Mendatang ...
              </div>
              <div v-else-if='!statusFinish && statusProcess && statusReject' class="badge badge-light-danger text-danger fw-bolder me-2 fs-7 mb-2">Tidak Lolos &nbsp;<i class="bi bi-x-circle-fill text-danger " ></i>
              </div>
          </div>
        </div>
        <!--end::Title-->

        <!--begin::Description-->
        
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
import ApiService from "@/core/services/ApiService";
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
        icon:{type:String, required : false},
        dataset: { type: Object || null, required: false },
        current_timeline: { type: Object || null, required: false },
    },
  emits: ['itemTimeline'],
  setup(props, { emit }) {
    const labeldata = ref<any>(props.label)
    const statusdata = ref<any>(props.status)
    const dateStartdata = ref<any>(props.dateStart)
    const dateEnddata = ref<any>(props.dateEnd)
    const colorStatus = ref<any>()
    const iconsdata = ref<any>(props.icon)
    const statusFinish = ref<Boolean>(false)
    const statusProcess = ref<Boolean>(false)
    const statusReject = ref<Boolean>(false)
    const current_tl = ref<any>(props.current_timeline)
    const datasets = ref<any>(props.dataset)
    const labelHoverTL = ref<any>()
    const labelActive = ref<any>()
    
    
    const goToDetail = () => {
      labelActive.value = ''
      if(statusdata.value ){
        
        let tanggal_awal = dateStartdata.value ? new Date(dateStartdata.value) : new Date()
        let today = new Date()
        // if(statusdata.value != 'wait'){
          // console.log(tanggal_awal < today)
        if (tanggal_awal < today) {
          labelActive.value = 'bg-light-warning p-3 fw-bolder'
        }
        // }
        // labelActive.value = 'fw-bolder'
        emit("itemTimeline", datasets.value);
      }
      // router.push('/reklame-list')
    };
  
  onMounted(() => {
    
          let tanggal_awal = dateStartdata.value ? new Date(dateStartdata.value) : null
          let today = new Date()
          labelHoverTL.value = ''
              // labelActive.value = 'bg-light-warning p-3 fw-bolder'
          if (tanggal_awal && tanggal_awal > today) {
            
            // console.log(statusdata.value)
            statusProcess.value = false
            colorStatus.value = 'bg-secondary'
          } 
          else {
            // console.log(statusdata.value)
            if(statusdata.value === 'done'){
              labelActive.value = 'bg-light-warning p-3 fw-bolder'
              statusFinish.value = true
              colorStatus.value = 'bg-success'
              labelHoverTL.value = 'text-hover-success'
              statusProcess.value = true
            }
            else if(statusdata.value === 'open'){
              labelActive.value = 'bg-light-warning p-3 fw-bolder'
              statusFinish.value = false
              colorStatus.value = 'bg-primary'
              // labelActive.value = 'fw-bolder'
              labelHoverTL.value = 'text-hover-primary'
              statusProcess.value = true
            }
            else if(statusdata.value === 'fail'){
              labelActive.value = 'bg-light-warning p-3 fw-bolder'
              statusReject.value = true
              statusFinish.value = false
              colorStatus.value = 'bg-danger'
              labelHoverTL.value = 'text-hover-danger'
            }
            else {
              labelActive.value = 'bg-light-warning p-3 fw-bolder'
              statusFinish.value = false
              colorStatus.value = 'bg-primary'
              // labelActive.value = 'fw-bolder'
              labelHoverTL.value = 'text-hover-primary'
              statusProcess.value = true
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

  const convertTime = (date) => {
      const year = new Date(date).getFullYear();
      const month = ('0' + (new Date(date).getMonth() + 1)).slice(-2); 
      const day = ('0' + new Date(date).getDate()).slice(-2);

      const formattedDate = `${year}-${month}-${day}`;
      return formattedDate
    }

    return {
      getAssetPath,
      labeldata, 
      statusdata, 
      dateStartdata, 
      dateEnddata,
      iconsdata,
      statusFinish,
      statusProcess,
      statusReject,
      colorStatus,
      datasets,
      labelActive,
      labelHoverTL,
      goToDetail
    };
  },
});
</script>

<style>

</style>