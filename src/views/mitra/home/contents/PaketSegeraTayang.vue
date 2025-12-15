<template>
    <div v-if="dataList.length > 0" class="position-relative rounded-4 p-3 mt-10 p-md-4 bg-gradient-tayang">
        <div class="d-flex flex-wrap align-items-center gap-2 gap-md-3 mb-3">
            <h2 class="text-white-80 fs-5 fw-semibold mb-0 me-auto">
                Paket Reklame Segera Tayang
            </h2>

            <!-- Tombol Lihat Semua -->
            <button
                type="button"
                class="btn btn-sm text-white btn-outline-light btn-hover-glow px-3"
                @click="$emit('lihat-semua','coming_soon')"
            >
                Lihat Semua
            </button>

            <!-- Pager -->
            <div class="d-flex align-items-center gap-2">
                <button
                type="button"
                class="btn btn-sm btn-light"
                :disabled="currentPage <= 1 || loading"
                @click="prevPage"
                aria-label="Halaman sebelumnya"
                >
                ‹
                </button>

                <span class="small text-white text-opacity-75">
                Hal {{ currentPage }} / {{ totalPages }}
                </span>

                <button
                type="button"
                class="btn btn-sm btn-light"
                :disabled="currentPage >= totalPages || loading"
                @click="nextPage"
                aria-label="Halaman berikutnya"
                >
                ›
                </button>
            </div>
            </div>
  
      <div class="separator mb-4" style="border: groove;"></div>
  
      <!-- Carousel Track -->
      <div ref="track" class="overflow-auto no-scrollbar">
        <div v-if="loading" class="d-flex gap-3 pe-2" style="min-width:max-content">
          <div v-for="i in 5" :key="i" class="bg-white bg-opacity-50 rounded-4 shadow-sm placeholder-glow"
               style="width: 20rem; height: 20rem;">
            <span class="placeholder col-12 h-100 d-block rounded-4"></span>
          </div>
        </div>
  
        <div v-else-if="!dataList.length" class="p-3 p-md-4 text-white-80">
          Tidak ada paket yang akan dimulai.
        </div>
  
        <div v-else class="d-flex gap-3 pe-2" style="min-width:max-content">
          <article v-for="item in dataList" :key="item.guid_paket"
                   class="card shadow-sm border-0 rounded-4 overflow-hidden"
                   style="width: 20rem;">
            <div class="position-relative card-hover" style="height: 14rem; overflow:hidden;">
                <!-- Gambar -->
                <img
                    :src="item.cover"
                    :alt="item.nama_paket"
                    class="w-100 h-100 object-cover rounded-top-4"
                >

                <!-- Badge Lot -->
                  <span
                      class="position-absolute top-0 start-0 m-2 px-3 py-1 rounded-pill bg-white bg-opacity-90
                          text-primary fw-semibold small shadow-sm">
                      {{ item.name_sapras }}
                  </span>

                <!-- Overlay muncul saat hover -->
                <div class="overlay-layer d-flex align-items-center justify-content-center">
                    <router-link :to="`/paket-reklame/show/${item.guid_paket}`" class="text-decoration-none">
                    <span class="btn btn-light fw-semibold px-4 py-2 shadow-sm">
                        Detail Paket
                    </span>
                    </router-link>
                </div>
            </div>
            <div class="p-4">
              <h3 class="fw-bold text-truncate-2 fs-6 mb-2">{{ item.nama_paket }}</h3>

              <p class="text-primary fw-bold fs-5 mb-2">{{ fmtCurrency(item.nilai_batas_bawah) }}</p>
              <div class="d-flex align-items-center justify-content-between text-muted mb-0">
                <p class="text-muted fw-semibold small text-uppercase mb-2">{{ item.name_jenis_reklame }}</p>
                <p class="text-muted fw-semibold small text-uppercase mb-2">{{ item.jml_objek }} Objek</p>
              </div>

              <div class="d-flex align-items-center justify-content-between text-muted ">
                <span class="small">{{ statusLabel(item.peninjauan_kondisi_existing) }}</span>
                <span class="fw-bold tabular-nums text-success">
                  {{ moment(item.peninjauan_kondisi_existing.start_date).format('DD MMM YYYY') }}
                </span>
              </div>
              <div class="d-flex justify-content-end mt-3 gap-2">
                <!-- <button v-if=!item.user_is_minat class="btn btn-danger btn-sm fw-bold" @click="handleMinat(item)">
                  Tertarik 
                  <el-icon  class="elplus-uploader-icon-2">
                    <QuestionFilled />
                  </el-icon>
                </button> -->
                <span class="d-flex justify-content-between gap-1 badge badge-danger btn-sm fw-semibold p-2">
                  Coming Soon
                  <el-icon  class="elplus-uploader-icon">
                    <AlarmClock />
                  </el-icon>
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import ApiService from '@/core/services/ApiService'
  import moment from 'moment'
  import { AlarmClock, CircleCheckFilled, Clock, Plus, QuestionFilled } from '@element-plus/icons-vue'
  import { ElNotification } from 'element-plus'
  
  type Card = {
    guid_paket: string
    cover: string
    name_sapras: string
    nama_paket: string
    name_jenis_reklame: string
    user_is_minat:Boolean
    jml_objek:string
    nilai_batas_bawah: number
    peninjauan_kondisi_existing: { start_date: Date }
  }
  
  const emit = defineEmits(["lihat-semua","data-length"])
  const loading = ref(true)
  const dataList = ref<Card[]>([])
  const currentPage = ref(1)
  const perPage = ref(5)
  const totalItems = ref(0)
  const totalPages = ref(1)
  
  const sendData = ref({
    search: null,
    search_by: '',
    item_per_page: perPage.value,
    page: currentPage.value,
    filter_fields: [{ field_name: 'ref_status', operator: '=', value: 2 }],
    sort_by: 'created_at',
    sort: 'DESC',
    search_or: {
      "lokasi": {
        "rayon": [],
        "kecamatan": [],
        "kelurahan": []
      },
      "open_timeline": ["coming_soon"]
    }

  })
  
  const normalizeRecord = (r: any): Card => ({
    guid_paket: r.guid_paket,
    cover: r.cover || r.thumbnail || '/images/placeholder.jpg',
    name_sapras: r.name_sapras,
    nama_paket: r.nama_paket,
    jml_objek:r.jml_objek,
    user_is_minat:r.user_is_minat,
    name_jenis_reklame: r.name_jenis_reklame,
    nilai_batas_bawah: Number(r.nilai_batas_bawah || 0),
    peninjauan_kondisi_existing: r.peninjauan_kondisi_existing
  })
  
  /* Load data berdasarkan halaman */
  async function loadDataList(page: number) {
    loading.value = true
    sendData.value.page = page
    try {
      const resp = await ApiService.post('/paket-reklame/list-published', sendData.value)
      if (resp.status === 200 && resp.data?.data) {
        dataList.value = resp.data.data.map((r: any) => normalizeRecord(r))
        const info = resp.data.record_information ?? {}
        totalItems.value = info.record_total
        const per = info.item_per_page ?? perPage.value
        totalPages.value = Math.max(1, Math.ceil(totalItems.value / per))
        currentPage.value = info.current_page ?? page
        emit('data-length',dataList.value.length)
      } else {
        dataList.value = []
      }
    } catch {
      dataList.value = []
    } finally {
      loading.value = false
    }
  }
  
  /* Pagination handler */
  function nextPage() {
    if (currentPage.value < totalPages.value) {
      loadDataList(currentPage.value + 1)
    }
  }
  function prevPage() {
    if (currentPage.value > 1) {
      loadDataList(currentPage.value - 1)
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
  
  onMounted(() => loadDataList(1))
  </script>
  
  <style scoped>
    .bg-gradient-slate {
        background: linear-gradient(180deg, #334155 0%, #475569 100%);
    }
    .text-white-80 { color: rgba(255,255,255,.85); }
    .hover-text-white:hover { color: #fff; }
    .object-cover { object-fit: cover; }
    .text-truncate-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
    .btn-outline-light:hover {
        color: #ffffff;
        background-color: #277acd;
        border-color: #f8f9fa;
        transition: all 0.25s ease;
    }
    button.btn-hover-glow {
    transition: all 0.25s ease;
    }

    button.btn-hover-glow:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 255, 255, 0.25);
    background-color: rgba(255, 255, 255, 0.9);
    color: #0f172a !important;
    }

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

    .bg-gradient-tayang {
      background: linear-gradient(180deg, #4d4f51 0%, #0606bc 100%);
    }
    .badge-aanwijzing {
      background-color: #dbeafe;
      color: #1e3a8a;
    }
    .el-icon.elplus-uploader-icon {
    font-size: 20px;
    color: #ffffff;
    text-align: center;
}
    .el-icon.elplus-uploader-icon-2 {
    font-size: 20px;
    color: #ffffff;
    text-align: center;
}
  </style>