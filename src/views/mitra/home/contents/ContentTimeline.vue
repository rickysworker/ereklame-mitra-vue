<template>
    <div class="col-12 col-md-4">
        <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up">
          <div class="p-0 overlay overflow-hidden">
            <div class="overlay-wrapper">
              <img :src="item.carousel_img[0].path" alt="" class="w-100 rounded" />
            </div>
            <div class="overlay-layer bg-dark bg-opacity-25 align-items-center justify-content-center">
              <div class="d-flex flex-grow-1 flex-center py-5">
                <router-link :to="`/paket-reklame/show/${item.uuid}`">
                  <span class="btn btn-light-primary btn-shadow ms-2">Detail Paket</span>
                </router-link>
              </div>
            </div>
          </div>
          <div class="card-body p-5 d-flex flex-column">
            <div clas s="text-truncate mb-5">
              <span class="fs-4 fs-lg-2 fw-bolder">{{ item.nama_paket }}</span>
            </div>
            <div class="fs-5">
              {{ item.paket_desc }}
            </div>
          </div>
          <div class="d-flex justify-content-end px-5">
            <div class="d-flex badge badge-light-warning text-dark">
              <i class="bi bi-stopwatch-fill fs-3 me-2 text-danger"></i>Periode : 
                {{  starts }} - {{ ends }}
            </div>
          </div>
          <div class="card-footer p-5 d-flex flex-column gap-2">
            <div class="fs-6 d-flex flex-column flex-md-row flex-wrap justify-content-between gap-4">
              <dd class="row col-12 col-lg-12">
                <label class="col-7 col-md-7 fs-7 w-lg-200px"><i class='bi bi-cash text-primary'></i>&nbsp; Nilai Batas Bawah</label>
                <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                <span class="col-4 col-md-4 fs-7 badge badge-light-primary fw-bold">{{
                    parserColumnValue('numberNoFractionCurrency', item.nilai_batas_bawah) }}
                </span>
              </dd>
              <dd class="row col-12 col-lg-12">
                <label class="col-6 col-md-6 fs-7 w-lg-200px ">
                <i class=' bi bi-hourglass-split text-danger'></i>  &nbsp;Masa Sewa</label>
                <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                <span class="col-4 col-md-4 fs-7 badge badge-light-danger fw-bold" >{{item.masa_sewa_tahun }} Tahun {{item.masa_sewa_bulan }} Bulan {{item.masa_sewa_hari }} Hari</span>
              </dd>
              <dd class="row col-12 col-lg-12">
                <label class="col-md-7 col-7 fs-7 w-lg-200px">
                <i class='bi bi-projector-fill text-info fs-7'></i> &nbsp;Jumlah Objek</label>
                <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                <span class="col-md-4 col-4 fs-7 badge badge-light-info fw-bold">{{ item.jumlah_objek }} </span>
              </dd>
              <dd class="row col-12 col-lg-12">
                <label class="col-md-7 col-7 fs-7 w-lg-200px "> 
                <i class='bi bi-projector-fill text-primary fs-7'></i> &nbsp;Surat Pengumuman Paket</label>
                <span class="col-1 col-md-1 fs-7" style="text-align: right;">:</span>
                <a :href=item.file_pengumuman_paket.url class="col-4 col-md-4 badge badge-light-primary fw-bold fs-7" :download=item.file_pengumuman_paket.nama_file>{{item.file_pengumuman_paket.nama_file }} &nbsp;</a>
              </dd>
            </div>
          </div>
        </div>
      </div>
</template>


<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, onMounted, watch } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { parserColumnValue } from "@/core/helpers/parser";


export default defineComponent({
  name: "PaketReklameList",
  components: {
    ErrorMessage,
    Field,
  },
  props: {
        objectValue: String,
        item: { type: Object || {}, required: false },
  },
  emit: ['statusItem'],

  setup(props, { emit }) {

    const item = ref<any>(props.item)
    const starts = ref<any>()
    const ends = ref<any>();

    onMounted(() => {
        let data = props.item ? props.item : {}
        if(data?.timeline){
            for(let x of data?.timeline){
                if(x.code === 'submit-dok-kualif'){
                    // console.log('test',x.start_date )
                    starts.value = x.start_date
                    ends.value = x.end_date
                }
            }
        }
    })

    watch(
    () => props.item,
    (nD, oD) => {
      let data = props.item ? props.item : {}
        if(data?.timeline){
            for(let x of data?.timeline){
                if(x.code === 'submit-dok-kualif'){
                    // console.log('test',x.start_date )
                    starts.value = x.start_date
                    ends.value = x.end_date
                }
            }
        }
    },
    { deep: true } // Enable deep watch

    );
    return {
        getAssetPath,
        parserColumnValue,
        item,
        starts,
        ends
    }
  }
})
</script>
