<template>
  <div class="d-flex gap-2 overflow-auto p-5">
    <el-select
      v-model="searchField"
      placeholder="Cari berdasarkan"
      size="large"
      class="min-w-240px"
      id="searchByCari6"
      style="width: 240px"
    >
      <el-option
        v-for="opt in optionsSearchField"
        :key="opt.value"
        :label="opt.label"
        :value="opt.value"
      />
    </el-select>

    <div class="d-flex align-items-center position-relative w-100">
      <span class="position-absolute ms-6">
        <i class="bi bi-search fs-2"></i>
      </span>
      <input
        v-model="searchQuery"
        type="text"
        class="form-control ps-15 w-100 h-40px"
        placeholder="Tentukan & ketik kata kunci, lalu tekan Enter…"
        @keyup.enter="onEnterSearch"
      />
    </div>
  </div>


  <!-- DAFTAR KARTU -->
  <div class="card-body">
    <div
      v-loading="loading"
      element-loading-text="Sedang Memuat..."
      class="mt-2"
    >
      <div v-if="dataList.length" class="p-5 row g-5 gap-5">
        <div class="row row-cols-1 row-cols-md-4 g-4">
          <article
            v-for="item in dataList"
            :key="item.guid_paket"
            class="col"
          >
            <div class="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">

              <!-- Media -->
              <div class="position-relative card-hover" style="height: 14rem; overflow: hidden;">
                <img
                  :src="item.cover"
                  :alt="item.nama_paket"
                  class="w-100 h-100 object-cover"
                />

                <!-- Lot / Sapras -->
                <span
                  class="position-absolute top-0 start-0 m-2 px-3 py-1 rounded-pill bg-white bg-opacity-90
                        text-primary fw-semibold small shadow-sm"
                >
                  {{ item.name_sapras }}
                </span>

                <!-- Hover overlay -->
                <div class="overlay-layer d-flex align-items-center justify-content-center">
                  <router-link
                    :to="`/paket-reklame/show/${item.guid_paket}`"
                    class="text-decoration-none"
                  >
                    <span class="btn btn-light fw-semibold px-4 py-2 shadow-sm">Detail Paket</span>
                  </router-link>
                </div>
              </div>

              <!-- Body -->
              <div class="card-body p-3">
                <h3 class="fw-bold text-truncate-2 fs-6 mb-2">{{ item.nama_paket }}</h3>
                <div class="d-flex align-items-center justify-content-between text-muted mb-0">
                  <p class="text-muted fw-semibold small text-uppercase mb-2">{{ item.name_jenis_reklame }}</p>
                  <p class="text-muted fw-semibold small text-uppercase mb-2">{{ item.jml_objek }} Objek</p>
                </div>
                <p class="text-primary fw-bold fs-5 mb-1">
                  {{ fmtCurrency(item.nilai_batas_bawah) }}
                </p>

                <div class="d-flex align-items-center justify-content-between text-muted mt-2">
                  <span class="small">
                    {{ statusLabel(item?.peninjauan_kondisi_existing?.start_date) }}
                  </span>
                </div>
                <span class="fw-bold tabular-nums text-success small">
                  {{ moment(item?.peninjauan_kondisi_existing?.start_date).format('DD MMM YYYY') }}
                  -
                  {{ moment(item?.peninjauan_kondisi_existing?.end_date).format('DD MMM YYYY') }}
                </span>
                <div class="d-flex justify-content-end mt-3 gap-2">
                  <button v-if=!item.user_is_minat class="btn btn-danger btn-sm fw-bold" @click="handleMinat(item)">
                    Tertarik 
                    <el-icon  class="elplus-uploader-icon-2 text-white">
                      <QuestionFilled />
                    </el-icon>
                  </button>
                  <span v-if=item.user_is_minat class="d-flex justify-content-between gap-1 badge badge-success btn-sm fw-semibold p-2">
                    Tertarik
                    <el-icon  class="elplus-uploader-icon text-white">
                      <CircleCheckFilled />
                    </el-icon>
                  </span>
                </div>
              </div>

            </div>
          </article>
        </div>
      </div>

      <!-- EMPTY STATE -->
      <div v-else>
        <div
          v-if="themeMode === 'light'"
          class="no-data-container bg-white"
        >
          <div class="no-data-icon">
            <img :src="getAssetPath('media/illustrations/sigma-1/18.png')" class="w-25" />
          </div>
          <div class="no-data-message">“Oops, paket belum tersedia!”</div>
          <div class="no-data-description">
            “Mungkin belum ada paket baru atau paket saat ini masih berlangsung.”
          </div>
          <div class="no-data-description">
            “Coba cek lagi nanti atau hubungi kami untuk informasi lebih lanjut.”
          </div>
        </div>

        <div v-else class="no-data-container">
          <div class="no-data-icon">
            <img :src="getAssetPath('media/illustrations/sigma-1/18-dark.png')" class="w-25" />
          </div>
          <div class="no-data-message text-white">“Oops, paket belum tersedia!”</div>
          <div class="no-data-description text-white">
            “Mungkin belum ada paket baru atau paket saat ini masih berlangsung.”
          </div>
          <div class="no-data-description text-white">
            “Coba cek lagi nanti atau hubungi kami untuk informasi lebih lanjut.”
          </div>
        </div>
      </div>

      <!-- PAGINATION -->
      <div class="col-12 mt-5">
        <div class="d-flex align-items-center gap-4">
          <span class="text-muted">{{ paginationText }}</span>
          <el-pagination
            size="small"
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[8, 16, 24, 32]"
            :background="true"
            layout="sizes, prev, pager, next, jumper"
            :total="totalItems"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted,watch} from 'vue'
import { ElNotification } from 'element-plus'
import moment from 'moment'
import { CircleCheckFilled, Plus, QuestionFilled } from '@element-plus/icons-vue'

import { getAssetPath } from '@/core/helpers/assets'
import { parserColumnValue } from '@/core/helpers/parser'
import ApiService from '@/core/services/ApiService'
import { themeMode } from '@/core/helpers/config'

// NOTE: pastikan tiga komponen ini sudah terdaftar global / import lokal
// import CarouselComingSoon from '@/components/...'
// import CarouselEksisting from '@/components/...'
// import CarouselAanwijzing from '@/components/...'

export default defineComponent({
  name: 'PaketReklameList',
  components: {
    CircleCheckFilled,
    QuestionFilled
  },
  setup() {
    // ===========================
    // STATE
    // ===========================
    const loading = ref(true)

    // pencarian
    const optionsSearchField = ref([
      { value: 'nama_paket', label: 'Nama Paket' },
      { value: 'deskripsi_paket', label: 'Deskripsi' },
    ])
    const searchField = ref<string>('')  // 'nama_paket' | 'deskripsi_paket'
    const searchQuery = ref<string>('')

    // paginasi
    const currentPage = ref(1)
    const pageSize = ref(8)
    const totalItems = ref(0)
    const paginationText = ref('')

    // data
    const dataList = ref<any[]>([])

    // payload request
    const payload = ref<any>({
      search: null,
      search_by: '',
      item_per_page: pageSize.value,
      page: currentPage.value,
      filter_fields: [
        { field_name: 'ref_status', operator: '=', value: 2 }, // published / coming soon
      ],
      sort_by: 'created_at',
      sort: 'DESC',
      search_or: {
        "lokasi": {
          "rayon": [],
          "kecamatan": [],
          "kelurahan": []
        },
        "open_timeline": ["tinjau_kondisi_existing"]
      }

    })

    // ===========================
    // METHODS: API
    // ===========================
    const fetchList = async () => {
      loading.value = true
      // payload.value.item_per_page = pageSize.value
      // payload.value.page = currentPage.value
      try {
        const resp = await ApiService.post('/paket-reklame/list-published', payload.value)
        if (resp.status === 200 && resp.data) {
          dataList.value = resp.data.data ?? []
          const info = resp.data.record_information ?? {}
          totalItems.value = Number(info.record_total ?? dataList.value.length)
          paginationText.value = `Menampilkan ${resp.data.message} total data`
        } else {
          dataList.value = []
          totalItems.value = 0
          paginationText.value = ''
        }
      } catch (err) {
        dataList.value = []
        totalItems.value = 0
        paginationText.value = ''
        // console.error(err)
      } finally {
        loading.value = false
      }
    }

    // ===========================
    // HANDLERS
    // ===========================
    const onEnterSearch = async () => {
      if (!searchField.value) {
        ElNotification({
          title: 'Attention',
          message: 'Silakan pilih “Cari berdasarkan” terlebih dahulu.',
          type: 'warning',
          duration: 1500,
        })
        return
      }
      payload.value.search = searchQuery.value || null
      payload.value.search_by = searchField.value
      currentPage.value = 1
      await fetchList()
    }

    watch([currentPage, pageSize], async ([newPage, newSize]) => {
      payload.value.page = newPage
      payload.value.item_per_page = newSize
      console.log(newPage,newSize)
      if(newPage !== 1){

        await fetchList()
      }
      else{
        if(currentPage.value === newPage){
          await fetchList()
        }
      }
    })


    // ===========================
    // HELPERS (UI)
    // ===========================
    const fmtDate = (d: string | Date) => moment(d).format('DD MMM YYYY')

    const coverSrc = (url?: string) =>
      url || getAssetPath('media/landing/Image_not_available.png')

    const truncateDoc = (name?: string) => {
      if (!name) return ''
      return name.length > 15 ? `${name.slice(0, 15)}…` : name
    }

    // ===========================
    // INIT
    // ===========================
    
    onMounted(async() => { 
        await fetchList()
      }
    )

    async function handleMinat(item) {
      const data = {
        guid_paket: item.guid_paket,
      }

      try {
        const resp = await ApiService.post('/mitra/minat-paket/submit', data)
        console.log(resp)

        if (resp.status === 200) {
          ElNotification({
            title: 'Selesai',
            message: resp.data.message ?? 'Berhasil disimpan',
            type: 'success',
            duration: 1500,
          })

          // 🔥 Update langsung UI (hide button)
          item.user_is_minat = true

        } else {
          ElNotification({
            title: 'Gagal',
            message: resp.data.message ?? 'Gagal memproses permintaan',
            type: 'error',
            duration: 1500,
          })
        }

      } catch (error:any) {
        // console.error(error)

        ElNotification({
          title: 'Error',
          message: error?.response?.data?.message || 'Terjadi kesalahan, silahkan coba lagi',
          type: 'error',
          duration: 1500,
        })

      } finally {
        // Jika butuh loading spinner, bisa ditaruh di sini
      }
    }
  /* Label status */
    function statusLabel(item: any) {
      const now = new Date()
      return new Date(item.start_date) > now ? 'Akan dimulai' : 'Sedang berlangsung'
    }
    
    function fmtCurrency(n: number) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
      }).format(n)
    }
    return {
      // helpers & config
      getAssetPath,
      parserColumnValue,
      themeMode,
      statusLabel,
      fmtCurrency,
      // state
      loading,
      dataList,

      // search
      optionsSearchField,
      searchField,
      searchQuery,
      onEnterSearch,
      handleMinat,

      // pagination
      currentPage,
      pageSize,
      totalItems,
      paginationText,
      moment,
      // ui helpers
      fmtDate,
      coverSrc,
      truncateDoc,
    }
  },
})
</script>

<style scoped>
/* util */
.min-w-240px { min-width: 240px; }
.object-cover { object-fit: cover; }


.card-hover {
    position: relative;
    overflow: hidden;
    border-radius: .75rem;
    }

    /* overlay default: tersembunyi */
    .card-hover .overlay-layer {
    position: absolute;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.55);
    opacity: 0;
    display: flex;
    visibility: hidden;
    transition: all 0.35s ease;
    backdrop-filter: blur(3px);
    }

    /* saat hover gambar */
    .card-hover:hover .overlay-layer {
    opacity: 1;
    visibility: visible;
    }

    .card-hover img {
    transition: transform 0.6s ease;
    }

    /* efek zoom kecil pada gambar */
    .card-hover:hover img {
    transform: scale(1.08);
    }

    /* tombol di dalam overlay */
    .card-hover .btn-light {
    background-color: #f8fafc;
    color: #1e293b;
    border: none;
    transition: all 0.25s ease;
    }

    .card-hover .btn-light:hover {
    background-color: #0d6efd;
    color: #548dff;
    transform: translateY(-2px);
    }

/* empty-state */
.no-data-container {
  margin-top: 10px;
  text-align: center;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,.08);
}
.no-data-icon { font-size: 50px; margin-bottom: 20px; }
.no-data-message { font-size: 24px; }
.no-data-description { font-size: 16px; margin-top: 10px; }

/* contoh gradient (samakan dengan tema kamu) */
</style>