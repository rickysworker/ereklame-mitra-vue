<template>

  <!-- TAB KATEGORI -->
  <ul class="nav nav-pills my-3">
    <li class="nav-item">
      <button class="nav-link "
      :class="{ active: activeTab === 'penyampaian_dok_persyaratan' }"
       data-bs-toggle="pill" data-bs-target="#sedangTayang">
        Paket Sedang Tayang
      </button>
    </li>
    <li class="nav-item">
      <button class="nav-link"
      :class="{ active: activeTab === 'tinjau_kondisi_existing' }"
       data-bs-toggle="pill" data-bs-target="#eksisting">
       Peninjauan Kondisi Eksisting
      </button>
    </li>
    <li class="nav-item">
      <button class="nav-link" 
      :class="{ active: activeTab === 'aanwijzing' }"
      data-bs-toggle="pill" data-bs-target="#aanwijzing">
        Aanwijzing
      </button>
    </li>
    <li class="nav-item">
      <button class="nav-link "
      :class="{ active: activeTab === 'coming_soon' }"
       data-bs-toggle="pill" data-bs-target="#coming">
        Paket Segera Tayang
      </button>
    </li>
  </ul>

  <div class="tab-content">
    <div id="sedangTayang" class="tab-pane fade show bg-gradient-sedang-tayang p-3 rounded-4"
    :class="{ active: activeTab === 'penyampaian_dok_persyaratan' }">
     <PaketSedangTayang />
    </div>
    <div id="coming" class="tab-pane fade show bg-gradient-tayang p-3 rounded-4"
    :class="{ active: activeTab === 'coming_soon' }">
     <PaketSegeraTayang />
    </div>
    <div id="eksisting" class="tab-pane fade bg-gradient-peninjauan p-3 rounded-4"
    :class="{ active: activeTab === 'tinjau_kondisi_existing' }">
      <PaketPeninjauan />
    </div>
    <div id="aanwijzing" class="tab-pane fade bg-gradient-aanwijzing p-3 rounded-4"
    :class="{ active: activeTab === 'aanwijzing' }">
      <PaketAnwijzing/>
    </div>
  </div>

</template>

<script lang="ts">
import { defineComponent, ref, onMounted ,computed} from 'vue'
import { ElNotification } from 'element-plus'
import moment from 'moment'

import { getAssetPath } from '@/core/helpers/assets'
import { parserColumnValue } from '@/core/helpers/parser'
import ApiService from '@/core/services/ApiService'
import { themeMode } from '@/core/helpers/config'
import PaketAnwijzing from './content/PaketAnwijzing.vue'
import PaketPeninjauan from './content/PaketPeninjauan.vue'
import PaketSegeraTayang from './content/PaketSegeraTayang.vue'
import { useRoute } from 'vue-router'
import PaketSedangTayang from './content/PaketSedangTayang.vue'

// NOTE: pastikan tiga komponen ini sudah terdaftar global / import lokal
// import CarouselComingSoon from '@/components/...'
// import CarouselEksisting from '@/components/...'
// import CarouselAanwijzing from '@/components/...'

export default defineComponent({
  name: 'PaketReklameList',
  components: {
    PaketAnwijzing,
    PaketPeninjauan,
    PaketSegeraTayang,
    PaketSedangTayang
},
  setup() {

    const route = useRoute()
    // pencarian
    const optionsSearchField = ref([
      { value: 'nama_paket', label: 'Nama Paket' },
      { value: 'deskripsi_paket', label: 'Deskripsi' },
    ])
    const searchField = ref<string>('')  // 'nama_paket' | 'deskripsi_paket'
    const searchQuery = ref<string>('')
    
    const activeTab = computed(() => {
      const param = route.params.payload
      return param
    })
    // paginasi
    const currentPage = ref(1)
    const pageSize = ref(6)
    const totalItems = ref(0)
    const paginationText = ref('')


    return {
      // helpers & config
      getAssetPath,
      parserColumnValue,
      themeMode,
      // search
      optionsSearchField,
      searchField,
      searchQuery,

      // pagination
      currentPage,
      pageSize,
      totalItems,
      paginationText,
      activeTab,

      // ui helpers
    }
  },
})
</script>

<style scoped>
/* util */
.min-w-240px { min-width: 240px; }
.object-cover { object-fit: cover; }

/* empty-state */
.no-data-container {
  margin-top: 50px;
  text-align: center;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,.08);
}
.no-data-icon { font-size: 50px; margin-bottom: 20px; }
.no-data-message { font-size: 24px; }
.no-data-description { font-size: 16px; margin-top: 10px; }

/* contoh gradient (samakan dengan tema kamu) */
.bg-gradient-tayang      { background: linear-gradient(180deg, #4d4f51 0%, #0606bc 100%);}
.bg-gradient-peninjauan  { background: linear-gradient(180deg, #3acbd0 0%, #0606bc 100%); }
.bg-gradient-aanwijzing  { background: linear-gradient(180deg, #bd58f3 0%, #0606bc 100%); }
.bg-gradient-sedang-tayang  { background: linear-gradient(180deg, #c8e4ff 0%, #0606bc 100%); }
</style>