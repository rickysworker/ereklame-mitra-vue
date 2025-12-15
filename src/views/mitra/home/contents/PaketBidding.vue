<template>
  <div v-if="dataList.length > 0" class="position-relative rounded-4 p-3 mt-10 p-md-4 bg-gradient-biding">
      <div class="d-flex flex-wrap align-items-center gap-2 gap-md-3 mb-3">
          <h2 class="text-black fs-5 fw-semibold mb-0 me-auto">
              Paket Bidding Berlangsung
          </h2>

          <!-- Tombol Lihat Semua -->
          <button
              type="button"
              class="btn btn-sm text-white btn-outline-light btn-hover-glow "
              @click="gotoReklameBidding()"
          >
              Lihat Semua
          </button>
          <button
              type="button"
              class="btn btn-sm text-white btn-outline-light btn-hover-glow "
              @click="MuatUlang()"
          >
              Muat Ulang 🔄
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
              <!-- Overlay muncul saat hover -->
              <div class="overlay-layer d-flex align-items-center justify-content-center">
                  <router-link :to="`/paket-reklame/show/${item.guid_paket}`" class="text-decoration-none">
                  <span class="btn btn-light fw-semibold px-4 py-2 shadow-sm">
                      Detail Paket
                  </span>
                  </router-link>
              </div>
                <span
                    class="position-absolute top-0 start-0 m-2 px-3 py-1 rounded-pill bg-white
                        text-primary fw-semibold small shadow-sm">
                    {{ item.name_sapras }}
                </span>
                <span
                    class="position-absolute bottom-0 end-0 m-2 px-3 py-1 rounded-pill bg-light-danger
                        text-danger text-hover-danger fw-semibold small shadow-sm">
                    Tersisa ⏱ {{ formatCountdown(Number(item?.bidding_session?.seconds_remaining)) }} 
                </span>

          </div>
          <div class="p-4">
            <h3 class="fw-bold text-truncate-2 fs-6 mb-2">{{ item.nama_paket }}</h3>
            
            <div class="d-flex align-items-center justify-content-between">
              <p class="text-primary fw-bold fs-5 mb-2">🔥 {{ fmtCurrency(Number(item.bidding_session?.highest_bid)) }}</p>
              <p class="small fs-9 mb-2"> 🎯 {{ item.bidding_session?.total_bidders }} x bid</p>
            </div>
            <div class="d-flex align-items-center justify-content-between text-muted mb-0">
              <p class="text-muted fw-semibold small text-uppercase mb-2">{{ item.name_jenis_reklame }}</p>
              <p class="text-muted fw-semibold small text-uppercase mb-2">{{ item.jml_objek }} Objek</p>
            </div>

            <div class="d-flex align-items-center justify-content-between text-muted ">
              <span class="small">{{ statusLabel(item.penyerahan_dokumen_persyaratan) }}</span>
              <!-- <span class="fw-bold tabular-nums text-success">
                {{ moment(item.penyerahan_dokumen_persyaratan.start_date).format('DD MMM YYYY') }}
              </span> -->
            </div>
            <span class="fw-bold tabular-nums text-success">
                {{ moment(item.bidding_session.actual_start_at).format('DD MMM YYYY') }} -
                {{ moment(item.bidding_session.actual_end_at ? item.bidding_session.actual_end_at :item.bidding_session.scheduled_end_at).format('DD MMM YYYY') }}
              </span>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted,onBeforeUnmount } from 'vue'
import ApiService from '@/core/services/ApiService'
import moment from 'moment'
import { CircleCheckFilled, Plus, QuestionFilled } from '@element-plus/icons-vue'
import { ElNotification } from 'element-plus'
import router from '@/router/router'

type Card = {
  guid_paket: string
  cover: string
  name_sapras: string
  nama_paket: string
  name_jenis_reklame: string
  user_is_minat:Boolean,
  jml_objek:string
  nilai_batas_bawah: number
  bidding_session:{
    seconds_remaining:Number,
    highest_bid:Number,
    total_bidders:Number,
    actual_start_at:Date,
    actual_end_at:Date,
    scheduled_end_at:Date}
  penyerahan_dokumen_persyaratan: { start_date: Date,end_date:Date }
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
    "open_timeline": ["penyampaian_dok_persyaratan"]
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
  bidding_session: r.bidding_session,
  nilai_batas_bawah: Number(r.nilai_batas_bawah || 0),
  penyerahan_dokumen_persyaratan: r.penyerahan_dokumen_persyaratan
})

/* Load data berdasarkan halaman */
async function loadDataList(page: number) {
  loading.value = true
  sendData.value.page = page
  try {
    const resp = await ApiService.post('mitra/live-bidding/list-paket-active-bidding', sendData.value)
    if (resp.status === 200 && resp.data?.data) {
      dataList.value = resp.data.data.map((r: any) => normalizeRecord(r))
      const info = resp.data.record_information ?? {}
      totalItems.value = info.record_total
      const per = info.item_per_page ?? perPage.value
      totalPages.value = Math.max(1, Math.ceil(totalItems.value / per))
      currentPage.value = info.current_page ?? page
        emit('data-length',dataList.value.length)
      startCountdown()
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
function gotoReklameBidding() {
  router.push('/my-reklame?cfgMenu=submit-dokumen-penawaran')
}

function MuatUlang() {
  loadDataList(1)
}

const clientSeconds = ref(0)

const formatCountdown = (rawSeconds: number | undefined | null) => {
  let seconds = Number(rawSeconds ?? 0)

  if (Number.isNaN(seconds) || seconds < 0) seconds = 0

  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  const hh = String(hours).padStart(2, "0")
  const mm = String(minutes).padStart(2, "0")
  const ss = String(secs).padStart(2, "0")

  if (days > 0) {
    return `${days} hari ${hh}:${mm}:${ss}`
  }

  return `${hh}:${mm}:${ss}`
}

const timerId = ref<number | null>(null)

const startCountdown = () => {
  // stop timer lama kalau ada
  if (timerId.value) {
    clearInterval(timerId.value)
    timerId.value = null
  }

  if (!dataList.value.length) return

  timerId.value = window.setInterval(() => {
    let stillRunning = false

    dataList.value.forEach((card) => {
      const raw = Number(card.bidding_session?.seconds_remaining ?? 0)

      if (raw > 0) {
        // kurangi 1 detik per item
        card.bidding_session.seconds_remaining = (raw - 1) as any
        stillRunning = true
      }
    })

    // kalau semua sudah 0, matikan timer
    if (!stillRunning && timerId.value) {
      clearInterval(timerId.value)
      timerId.value = null
    }
  }, 1000)
}

onMounted(() => loadDataList(1))


onBeforeUnmount(() => {
  if (timerId.value) clearInterval(timerId.value)
})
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

  .bg-gradient-biding {
    background: linear-gradient(180deg, #16e4aa 0%, #16ed3a 100%);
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