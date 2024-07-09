<template>
  <div class="card ">
    <div class="card-body card-rounded bgi-no-repeat bgi-position-x-end bgi-size-cover" :style=" { 'background-color':'#c1e1ec', 'background-image': 'url('+  getAssetPath(`media/svg/misc/taieri.svg`) + ')', 'background-size': 'auto 100%'}">
      <div class="my-5 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <div class="fs-2x fw-bold" style="font-family:'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;">
              135 Paket Reklame Tersedia
            </div>
            <div class=" d-flex flex-md-row gap-2 " >
                <el-button color="#1B84FF" size="large" @click="showFilter">
                  <i class="bi bi-funnel-fill fs-5 text-white"></i>
                </el-button>
                <Field v-model="dataSearch.sort" name="sort" class="col-7" v-slot="{ value, field, errorMessage }">
                  <el-tooltip class="box-item" effect="light" content="Urutakan Berdasarkan" placement="top">
                      <el-select :model-value="value" v-bind="field" placeholder="Select" size="large" style="width: 240px;background-color: white; font-weight: bold;" class="rounded">
                        <el-option v-for="item in optSortTime" :key="item.value" :label="item.label" :value="item.value" />
                      </el-select>
                  </el-tooltip>
                </Field>
            </div>
      </div>
        
      <div class="separator mb-2" style="border: groove;"></div>
      
      <div v-if='showFilterConst' class="my-5 d-flex flex-column flex-md-row justify-content-between align-items-center gap-4 animated" id="divFilter">
        <div class="card col-12">
          <div class="card-body">
            <div class="row">
              <dt class="col-6">
                <label class="col-5">Nama Paket</label>
                <Field v-model="dataSearch.nama_paket" name="nama_paket" class="col-7" v-slot="{ value, field, errorMessage }">
                  <el-input  :model-value="value" v-bind="field" class="col-7" placeholder="Isikan Nama Paket" clearable  />
                </Field>
              </dt>
              <dt class="col-6">
                <label class="col-5">Deskripsi</label>
                <Field v-model="dataSearch.deskripsi" name="deskripsi" class="col-7" v-slot="{ value, field, errorMessage }">
                  <el-input  :model-value="value" v-bind="field" class="col-7" placeholder="Isikan Deskripsi" clearable  />
                </Field>
              </dt>
              <dt class="col-6 mt-5 slider-demo-block">
                <label class="col-5">Nilai Batas Bawah</label>
                <Field v-model="dataSearch.nilai_batas_bawah" name="batas_bawah" class="col-7" v-slot="{ value, field, errorMessage }">
                  <el-input :model-value="value" v-bind="field" validate-event="false" placeholder="Isikan Batas Bawah" clearable size="large" :formatter="(value) => parserColumnValue('numberNoFractionCurrency', `${value}`.replace(/\$\s?|\D/g, ''))"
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
            <div class="col-12 mt-5">
            <el-button color="#1B84FF" size="large" style="float: right;">
              <i class="bi bi-search fs-5 text-white"></i> &nbsp; Search
            </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-loading="false" class="pt-5 row g-5 mt-2 animated ">
    <template v-for="(item, index) in dataList.data" :key="item">
      <div class="col-12 col-md-4">
          <div class="card card-rounded-top shadow-sm h-100 hover-elevate-up">
            <div class="p-0 overlay overflow-hidden">
              <div class="overlay-wrapper">
                <img :src="getAssetPath(`media/stock/600x400/img-${rndNumber()}.jpg`)" alt="" class="w-100 rounded" />
              </div>
              <div class="overlay-layer bg-dark bg-opacity-25 align-items-center justify-content-center">
                <div class="d-flex flex-grow-1 flex-center py-5">
                  <router-link :to="`/public/paket-reklame/show/${item.id}`">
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
                {{ item.start_date }} - {{ item.end_date }}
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

    <div class="mt-10 text-center">
      <div class="col-12 mt-10">
            <el-pagination
            v-model:current-page="currentPage4"
            v-model:page-size="pageSize4"
            :page-sizes="[6, 12, 18, 24]"
            :background="background"
            layout="total, sizes, prev, pager, next, jumper"
            :total="144"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            />
        </div>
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

export default defineComponent({
  name: "PaketReklameListPublic",
  components: {
    ErrorMessage,
    Field,
  },
  setup(props, { emit }) {
    
    /* Sort & Filter Components */
    const sortFilterValue = ref<any>({
      sort_by_time: 'newest'
    });
    const currentPage4 = ref(1)
    const pageSize4 = ref(6)
    const background = ref(true)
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
          "id":'1', // String
          "nama_paket": 'Reklame Jalan Sudirman', // String
          "paket_desc": 'Justo pulvinar cubilia ac hac curabitur pellentesque nunc lobortis class accumsan, ridiculus phasellus massa pretium a suscipit ultrices tincidunt euismod habitant, sed platea sollicitudin sem tristique dis', // String
          "nilai_batas_bawah": 2500000000, // Number
          "masa_sewa_tahun": 1, // Number
          "masa_sewa_bulan": 2,// Number
          "masa_sewa_hari": 3,// Number
          "jumlah_objek": 3,// Number
          "file_pengumuman_paket": {'nama_file':'test1.pdf','url':'#'},// Object
          "data_cover": [],// Array
          "status_paket": 'open' ,// String
          "start_date": "2024-05-01", //StartDate Timeline Penyampaian Dokumen
          "end_date": "2024-06-01" //EndDate Timeline Penyampaian Dokumen
        },
        {
          "id":'2', // String
          "nama_paket": 'Reklame Gatot Subroto', // String
          "paket_desc": 'Lorem ipsum dolor sit amet consectetur adipiscing elit, laoreet faucibus vitae ultricies eget morbi eleifend quam, sapien platea lacus', // String
          "nilai_batas_bawah": 3500000000, // Number
          "masa_sewa_tahun": 2, // Number
          "masa_sewa_bulan": 1,// Number
          "masa_sewa_hari": 20,// Number
          "jumlah_objek": 3,// Number
          "file_pengumuman_paket": {'nama_file':'test2.pdf','url':'#'},// Object
          "data_cover": [],// Array
          "status_paket": 'open' ,// String
          "start_date": "2024-05-01", //StartDate Timeline Penyampaian Dokumen
          "end_date": "2024-06-01" //EndDate Timeline Penyampaian Dokumen
        },
        {
          "id":'3', // String
          "nama_paket": 'Reklame Sarinah', // String
          "paket_desc": 'Justo pulvinar cubilia ac hac curabitur pellentesque nunc lobortis class accumsan, ridiculus phasellus massa pretium a suscipit ultrices tincidunt euismod habitant, sed platea sollicitudin sem tristique dis', // String
          "nilai_batas_bawah": 1500000000, // Number
          "masa_sewa_tahun": 1, // Number
          "masa_sewa_bulan": 5,// Number
          "masa_sewa_hari": 1,// Number
          "jumlah_objek": 3,// Number
          "file_pengumuman_paket": {'nama_file':'test3.pdf','url':'#'},// Object
          "data_cover": [],// Array
          "status_paket": 'open' ,// String
          "start_date": "2024-05-01", //StartDate Timeline Penyampaian Dokumen
          "end_date": "2024-06-01" //EndDate Timeline Penyampaian Dokumen
        },
        {
          "id":'4', // String
          "nama_paket": 'Reklame Kemakmuran', // String
          "paket_desc": 'Justo pulvinar cubilia ac hac curabitur pellentesque nunc lobortis class accumsan, ridiculus phasellus massa pretium a suscipit ultrices tincidunt euismod habitant, sed platea sollicitudin sem tristique dis', // String
          "nilai_batas_bawah": 1500000000, // Number
          "masa_sewa_tahun": 1, // Number
          "masa_sewa_bulan": 5,// Number
          "masa_sewa_hari": 1,// Number
          "jumlah_objek": 3,// Number
          "file_pengumuman_paket": {'nama_file':'test3.pdf','url':'#'},// Object
          "data_cover": [],// Array
          "status_paket": 'open' ,// String
          "start_date": "2024-05-01", //StartDate Timeline Penyampaian Dokumen
          "end_date": "2024-06-01" //EndDate Timeline Penyampaian Dokumen
        },
        {
          "id":'5', // String
          "nama_paket": 'Reklame Kebenaran', // String
          "paket_desc": 'Justo pulvinar cubilia ac hac curabitur pellentesque nunc lobortis class accumsan, ridiculus phasellus massa pretium a suscipit ultrices tincidunt euismod habitant, sed platea sollicitudin sem tristique dis', // String
          "nilai_batas_bawah": 1500000000, // Number
          "masa_sewa_tahun": 1, // Number
          "masa_sewa_bulan": 5,// Number
          "masa_sewa_hari": 1,// Number
          "jumlah_objek": 3,// Number
          "file_pengumuman_paket": {'nama_file':'test3.pdf','url':'#'},// Object
          "data_cover": [],// Array
          "status_paket": 'open' ,// String
          "start_date": "2024-05-01", //StartDate Timeline Penyampaian Dokumen
          "end_date": "2024-06-01" //EndDate Timeline Penyampaian Dokumen
        },
        {
          "id":'6', // String
          "nama_paket": 'Reklame Keadilan', // String
          "paket_desc": 'Justo pulvinar cubilia ac hac curabitur pellentesque nunc lobortis class accumsan, ridiculus phasellus massa pretium a suscipit ultrices tincidunt euismod habitant, sed platea sollicitudin sem tristique dis', // String
          "nilai_batas_bawah": 1500000000, // Number
          "masa_sewa_tahun": 1, // Number
          "masa_sewa_bulan": 5,// Number
          "masa_sewa_hari": 1,// Number
          "jumlah_objek": 3,// Number
          "file_pengumuman_paket": {'nama_file':'test3.pdf','url':'#'},// Object
          "data_cover": [],// Array
          "status_paket": 'open' ,// String
          "start_date": "2024-05-01", //StartDate Timeline Penyampaian Dokumen
          "end_date": "2024-06-01" //EndDate Timeline Penyampaian Dokumen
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

    const rndNumber = () => Math.floor(Math.random() * 80) + 1;
    const limitbatas = ref<any>(parserColumnValue('numberNoFractionCurrency', 1000000000))
    const showFilter = () => {
      if(showFilterConst.value === false){
        showFilterConst.value = true 
      }else{
        showFilterConst.value = false 
      }
    };

    const handleSizeChange = (val: number) => {
            console.log(`${val} items per page`)
        }
    const handleCurrentChange = (val: number) => {
        console.log(`current page: ${val}`)
    }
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
      currentPage4,
      pageSize4,
      background,
      handleSizeChange,
      handleCurrentChange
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
