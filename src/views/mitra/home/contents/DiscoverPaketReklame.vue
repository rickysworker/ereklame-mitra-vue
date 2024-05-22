<template>
    <div class="d-flex flex-column flex-md-row justify-content-between mt-10 gap-2">
      <div class="flex-column flex-lg-row-auto fs-3x fw-bold w-100 w-lg-500px" style="font-family:'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;">
        Pilihan Paket Reklame
      </div>
      <div class="flex-column flex-lg-row-auto w-100 w-lg-200px">
        <span class="text-gray-700 fs-5" style="float:right;margin-top: 20px;">135 paket reklame tersedia</span>
      </div>
    </div>
      <div class="separator mb-2" style="border: groove;"></div>
      <!-- <div class="my-5 d-flex flex-column flex-md-row justify-content-between align-items-center gap-4">
        <div>
        </div>
        <div class="d-flex flex-column flex-md-row gap-2">
          <div>
            <el-button color="#1B84FF" size="large" @click="showFilter">
              <i class="bi bi-funnel-fill fs-5 text-white"></i>
            </el-button>
          </div>
          <div>
            <Field v-model="dataSearch.nama_paket" name="nama_paket" class="col-7" v-slot="{ value, field, errorMessage }">
              <el-tooltip class="box-item" effect="light" content="Urutakan Berdasarkan" placement="top">
                  <el-select :model-value="value" v-bind="field" placeholder="Select" size="large" style="width: 240px">
                    <el-option v-for="item in optSortTime" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
              </el-tooltip>
            </Field>
          </div>
        </div>
      </div> -->

      <div v-if='showFilterConst' class="my-5 d-flex flex-column flex-md-row justify-content-between align-items-center gap-4 animated" id="divFilter">
        <div class="card col-12">
          <div class="card-body">
            <div class="row">
              <dt class="col-6">
                <label class="col-5">Nama Paket</label>
                <Field v-model="dataSearch.nama_paket" name="nama_paket" class="col-7" v-slot="{ value, field, errorMessage }">
                  <el-input  :model-value="value" v-bind="field" class="col-7" clearable />
                </Field>
              </dt>
              <dt class="col-6">
                <label class="col-5">Deskripsi</label>
                <Field v-model="dataSearch.deskripsi" name="deskripsi" class="col-7" v-slot="{ value, field, errorMessage }">
                  <el-input  :model-value="value" v-bind="field" class="col-7" clearable />
                </Field>
              </dt>
              <dt class="col-6 mt-5 slider-demo-block">
                <label class="col-5">Nilai Batas Bawah</label>
                <Field v-model="dataSearch.nilai_batas_bawah" name="batas_bawah" class="col-7" v-slot="{ value, field, errorMessage }">
                  <el-input :model-value="value" v-bind="field" validate-event="false" placeholder="Isikan Batas Bawah" clearable
                          size="large" :formatter="(value) => parserColumnValue('numberNoFractionCurrency', `${value}`.replace(/\$\s?|\D/g, ''))"
                          :parser="(value) => parserColumnValue('numberNoFractionCurrency', value.replace(/\$\s?|\D/g, ''))"/>
                </Field>
              </dt>
              <dt class="col-6 mt-5 slider-demo-block">
                <label class="col-5">Nilai Batas Atas</label>
                <Field v-model="dataSearch.nilai_batas_atas" name="batas_atas" class="col-7" v-slot="{ value, field, errorMessage }">
                  <el-input :model-value="value" v-bind="field" validate-event="false" placeholder="Isikan Batas Atas" clearable
                          size="large" :formatter="(value) => parserColumnValue('numberNoFractionCurrency', `${value}`.replace(/\$\s?|\D/g, ''))"
                          :parser="(value) => parserColumnValue('numberNoFractionCurrency', value.replace(/\$\s?|\D/g, ''))" />
                </Field>
              </dt>
            </div>
            <!-- {{ dataSearch }} -->
            <div class="separator mt-5"></div>
            <div class="col-12 mt-5">
            <el-button color="#1B84FF" size="large" style="float: right;">
              <i class="bi bi-search fs-5 text-white"></i> &nbsp; Search
            </el-button>
            </div>
          </div>
        </div>
      </div>
      <div v-loading="false" class="pt-5 row g-5 ">
        <template v-for="(item, index) in dataList.data" :key="item">
          <div class="col-12 col-md-4">
            <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up">
              <div class="p-0 overlay overflow-hidden">
                <div class="overlay-wrapper">
                  <img :src="getAssetPath(`media/stock/600x400/img-${rndNumber()}.jpg`)" alt="" class="w-100 rounded" />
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
                <div class="text-truncate mb-5">
                  <span class="fs-4 fs-lg-2 fw-bolder">{{ item.nama_paket }}</span>
                </div>
                <div class="fs-5">
                  {{ item.deskripsi }}
                </div>
              </div>
              <div class="d-flex justify-content-end px-5">
                <div class="d-flex">
                  <i class="bi bi-stopwatch-fill fs-3 me-2 text-danger"></i>Ends in :
                </div>
              </div>
              <div class="card-footer p-5 d-flex flex-column gap-2">
                <div class="fs-6 d-flex flex-column flex-md-row flex-wrap justify-content-between gap-4">
                  <div>
                    <i class="bi bi-cash fs-3 me-2 text-primary"></i>Nilai Batas Bawah : <span class="fw-bold">{{
                      parserColumnValue('numberNoFractionCurrency', item.nilai_batas_bawah) }}</span>
                  </div>
                  <div>
                    <i class="bi bi-hourglass-split fs-3 me-2 text-danger"></i>Masa Sewa : <span class="fw-bold">{{
                      item.masa_sewa }}</span>
                  </div>
                  <div>
                    <i class="bi bi-whatsapp fs-3 me-2 text-success"></i>PIC : <span class="fw-bold">{{ item.pic
                    }}</span>
                  </div>
                  <div>
                    <i class="bi bi-projector-fill fs-3 me-2 text-info"></i>Jumlah Objek : <span class="fw-bold">{{
                      item.jumlah_objek }}</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </template>
        <div class="mt-10 text-center">
          <el-button tabindex="3" color="#e9f3ff" :loading="false" size="large" @click="goToReklameList()" id="kt_sign_in_submit_1">
            Tampilkan lebih banyak
          </el-button>
        </div>
      </div>
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { parserColumnValue } from "@/core/helpers/parser";
import { v4 as uuidv4 } from "uuid";
import { Search as SearchIcon } from '@element-plus/icons-vue';
import router from "@/router/router";

export default defineComponent({
  name: "DiscoverPaketReklame",
  components: {
    ErrorMessage,
    Field,
  },
  setup(props, { emit }) {
    
    /* Sort & Filter Components */
    const sortFilterValue = ref<any>({
      sort_by_time: 'newest'
    });
    const section = ref(null);
    const optSortTime = ref([
      { label: 'Terbaru', value: 'newest' },
      { label: 'Telama', value: 'oldest' },
      { label: 'Akan Berakhir', value: 'ending-soon' },
      { label: 'Batas Bawah: Tinggi ke Rendah', value: 'price-limit:htl' },
      { label: 'Batas Bawah: Rendah ke Tinggi', value: 'price-limit:lth' },
    ]);
    const showFilterConst = ref<Boolean>(false)
    const dataSearch = ref<any>({
      nama_paket : '',
      deskripsi : '',
      nilai_batas_bawah : '',
      nilai_batas_atas: '',
      sort:'newest'
    })
    const dataList = ref<any>({
      data: [
        {
          uuid: uuidv4(),
          nama_paket: 'Reklame Jalan Sudirman',
          masa_sewa: '0 Tahun 90 Hari',
          deskripsi: 'Justo pulvinar cubilia ac hac curabitur pellentesque nunc lobortis class accumsan, ridiculus phasellus massa pretium a suscipit ultrices tincidunt euismod habitant, sed platea sollicitudin sem tristique dis',
          nilai_batas_bawah: 1500000,
          jumlah_objek: 23,
          pic: "Nyoman Darma",
        },
        {
          uuid: uuidv4(),
          nama_paket: 'Paket Reklame Gatot Subroto',
          masa_sewa: '2 Tahun 20 Hari',
          deskripsi: 'Lorem ipsum dolor sit amet consectetur adipiscing elit, laoreet faucibus vitae ultricies eget morbi eleifend quam, sapien platea lacus',
          nilai_batas_bawah: 35000000,
          jumlah_objek: 45,
          pic: "Aldy Hernawan",
        },
        {
          uuid: uuidv4(),
          nama_paket: 'Reklame Sarinah',
          masa_sewa: '1 Tahun 5 Hari',
          deskripsi: 'Lorem ipsum dolor sit amet consectetur adipiscing elit, laoreet faucibus vitae ultricies eget morbi eleifend quam, sapien platea lacus',
          nilai_batas_bawah: 235400,
          jumlah_objek: 21,
          pic: "Rizki Asmanu",
        },
      ],
      meta: {
        record_shown: 10,
        record_total: 100,
        item_per_page: 10,
        page: 1,
        page_total: 10
      }
    });
    const goToReklameList = () => {
      router.push('/reklame-list')
    };
    const rndNumber = () => Math.floor(Math.random() * 80) + 1;
    const limitbatas = ref<any>(parserColumnValue('numberNoFractionCurrency', 1000000000))
    const showFilter = () => {
      if(showFilterConst.value === false){
        showFilterConst.value = true 
      }else{
        showFilterConst.value = false 
      }
    };

    return {
      getAssetPath,
      parserColumnValue,
      rndNumber,
      sortFilterValue,
      optSortTime,
      dataList,
      dataSearch,
      showFilter,
      limitbatas,
      showFilterConst,
      goToReklameList
      // SearchIcon
    };
  }
});

</script>

<style>

section {
  height: 100vh;
}

.tag {
  opacity: 0;
  transform: translate(0, 10vh);
  transition: all 1s;
}

.tag.visible {
  opacity: 1;
  transform: translate(0, 0);
}

.moveSection { 
  animation: fadeIn 5s;
  -webkit-animation: fadeIn 5s;
  -moz-animation: fadeIn 5s;
  -o-animation: fadeIn 5s;
  -ms-animation: fadeIn 5s; }


@keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@-moz-keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@-webkit-keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@-o-keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@-ms-keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
.slider-demo-block {
  display: flex;
  align-items: center;
}
.slider-demo-block .el-slider {
  margin-top: 0;
  margin-left: 12px;
}
.slider-demo-block .demonstration {
  font-size: 14px;
  /* color: var(--el-text-color-secondary); */
  line-height: 44px;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 0;
}
.slider-demo-block .demonstration + .el-slider {
  flex: 0 0 80%;
}
</style>
