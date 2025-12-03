<template>
  <div v-loading="loadingBidding" class="card shadow-sm mb-3 auction-card">
    <!-- HEADER STATUS -->
    <div class="auction-header d-flex align-items-center justify-content-between px-4 py-4">
      <div class="d-flex align-items-center gap-5">
        <span :class="dataBidding?.can_submit_bid === true ? 'dot-live' : 'dot-closeds'"></span>
        <div class="d-flex flex-column items-center">
          <span class="fw-semibold small"> Halo {{userdata.nama_perusahaan}},</span>
          <span class="fw-semibold small" v-if="dataBidding?.is_scheduled === true">Tahap Penawaran akan segera berlangsung.</span>
          <span class="fw-semibold small" v-if="dataBidding?.can_submit_bid === true" > Penawaran sedang berlangsung, silahkan melakukan penawaran dengan batas dan ketentuan yang telah disepakati.</span>
          <span class="fw-semibold small" v-if="dataBidding?.status === 'CLOSED'" > Penawaran telah ditutup, Mohon untuk menunggu info lebih lanjut.</span>
        </div>
      </div>
      <div class="d-flex align-items-center gap-3 small">
        <span v-if="dataBidding?.has_live_bidding">{{ totalBidder }} Penawar </span>
        <button class="btn btn-outline-light btn-sm px-3" @click="restartBidding()" >
          <i class="bi bi-arrow-clockwise me-1"></i>Muat Ulang
        </button>
      </div>
    </div>

    <div class="card-body">
      <div class="row g-4 align-items-stretch">
        <!-- KOLOM KIRI: LIST PENAWARAN -->
        <div class="col-12 col-lg-8" v-if="dataBidding?.has_live_bidding">
          <div class="panel-penawaran p-5">
            <div class="penawaran-inner  d-flex flex-column">
              <!-- Judul + nilai tertinggi -->
              <div class="fw-semibold text-sky-light fs-3 lh-sm">
                PENAWARAN TERTINGI SAAT INI<br />
              </div>
              <div class="row">
                <div class="text-start mb-3 col-lg-8">
                  <h1 class="mt-2  fw-bold text-light" style="font-size: 40px;">
                    Rp {{ formatNumber(bidHistory?.leaderboard[0]?.bid_amount ?? 0) }}
                  </h1>
                  <div class="fw-semibold text-sky-light fs-7 lh-sm">
                    Diajukan: {{ moment(bidHistory?.leaderboard[0]?.last_bid_at ?? '').format('DD MMM YY, HH:mm:ss') }}<br />
                  </div>
                </div>
                <div class="text-end mb-3 col-lg-4">
                  <div class="fw-semibold text-muted small lh-sm">
                    Waktu Tesisa<br />
                  </div>
                  <div class="text-muted text-hover-danger" style="font-size: 20px;">
                      ⏱ {{dataBidding?.status === 'ACTIVE' ? `${convertSeconds(dataBidding?.seconds_remaining)} Tersisa` : '-'}} 
                  </div>
                  <div class="fw-semibold text-sky-light fs-7 lh-sm">
                    Akhir: {{ dataBidding?.actual_end_at ? moment(dataBidding?.actual_end_at).format('DD MMM YY, HH:mm:ss') :  moment(dataBidding?.scheduled_end_at).format('DD MMM YY, HH:mm:ss')  }}<br />
                  </div>
                </div>
              </div>
              <div class="row mt-2">
                <div class="col-lg-4 ">
                  <span style="color:lightcyan;"> Penawaran Anda</span>
                  <h1 class="mt-2  fw-bold text-success" style="font-size: 20px;">
                    Rp {{ formatNumber(bidHistory?.user_position?.bid_amount ?? 0) }}
                  </h1>
                  <span class="text-muted">Peringkat: <b>#{{ bidHistory?.user_position?.rank ? bidHistory?.user_position?.rank : '-'}}</b></span>
                </div>
                <div class="col-lg-4 ">
                  <span style="color:lightcyan;"> Estimasi Waktu Server</span>
                  <div class="fw-semibold text-white mt-3">{{ moment(bidHistory?.server_time.server_time).format("DD MMM YY, HH:mm:ss") }}</div>
                  <div class="small text-muted text-hover-danger mt-2">
                    Last update, {{ lastUpdate }}
                  </div>
                </div>
                <div class="col-lg-4 ">
                  <span style="color:lightcyan;"> Penawaran Sebelumnya</span>
                    <div class="small text-white cursor-pointer text-hover-success" style="font-size: 20px;" @click="showHistorybidding">
                    Rp {{ formatNumber(bidHistory?.second_last_bid?.bid_amount ?? 0) ?? '0' }}</div>

                </div>
              </div>
            </div>
          </div>
          <div class="panel-penawaran p-2 mt-5">
            <div class="penawaran-inner card-body py-3 px-4">
              <div class="fw-semibold text-sky-light fs-3 lh-sm ">
                RIWAYAT PENAWARAN PAKET<br />
              </div>
              <div v-if="bidHistory?.leaderboard.length === 0" class="badge badge-light-danger text-danger mt-5">
               <span>Belum Ada Penawaran Paket</span>
              </div>
              <div class="flex-grow-1">
                <ul class="list-unstyled mb-0 bid-list">
                  <li
                    v-for="bid in bidHistory?.leaderboard"
                    :key="bid.id"
                    class="d-flex justify-content-between align-items-center p-2"
                    :class=" bid.is_you ? 'bid-active' : 'text-white' "
                  >
                  <span class="fw-semibold small">#{{ bid.rank }}</span>
                    <div class="text-start">
                      <span>Rp {{ formatNumber(bid.bid_amount) }}</span>
                      <span v-if="bid.is_you">&nbsp;</span>
                      <span v-if="bid.is_you" class="fw-semibold">[Anda]</span>
                    </div>
                    <span class=" small">{{ moment(bid.last_bid_at).format('DD MMM YY, HH:mm:ss') }}</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>

        <!-- KOLOM KANAN: INFO + FORM -->
        <div class="col-12 col-lg-4">
          <div class="h-100 d-flex flex-column gap-3">

            <!-- INFO LELANG -->
            <div class="card border-0 info-card">
              <div class="card-body py-3 px-4">
                <div class="row g-3">
                  <div class="col-12 col-md-6">
                    <div class="small text-muted">Mulai Penawaran</div>
                    <div class="fw-semibold">{{ dataBidding?.actual_start_at ? moment(dataBidding?.actual_start_at).format('DD MMM YY, HH:mm:ss') : moment(dataBidding?.scheduled_start_at).format('DD MMM YY, HH:mm:ss')  }}</div>
                  </div>
                  <div class="col-12 col-md-6" style="border-left: 2px dotted #1B84FF;">
                    <div class="small text-muted">Batas Akhir Penawaran</div>
                    <div class="fw-semibold">{{ dataBidding?.actual_end_at ? moment(dataBidding?.actual_end_at).format('DD MMM YY, HH:mm:ss') :  moment(dataBidding?.scheduled_end_at).format('DD MMM YY, HH:mm:ss')  }}</div>
                  </div>

                </div>
              </div>
            </div>

            <!-- FORM PENAWARAN -->
            <div class="card border-0 form-card flex-grow-1" v-if="dataBidding?.has_live_bidding">
              <div class="px-4 fw-semibold mt-2">Minimal Penawaran</div>
              <div class="card-body py-2 px-4 d-flex flex-column justify-content-between gap-5">

                <!-- Minimal penawaran -->
                <div class="mb-3">
                  <div class="d-flex justify-content-center">
                    <div class="input-group input-group-sm input-minimal ">
                      <span class="input-group-text">Rp</span>
                      <input
                        type="text"
                        class="form-control text-end"
                        :value="formatNumber(minimalPenawaran)"
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <!-- Input penawaran + tombol +/- -->
                <div >
                  <div class="d-flex justify-content-center align-items-center">
                    <!-- Input group: Rp + el-input + caret -->
                    <div class="input-group input-group-sm w-auto bid-input">
                      <!-- Prefix Rp -->
                      <span class="input-group-text fw-semibold bg-light border-end-0">
                        Rp.
                      </span>

                    </div>

                      <!-- Dropdown Select -->
                      <div class="form-control p-0">
                        <el-select
                          v-model="stepNominal"
                          placeholder="Pilih nominal"
                          size=""
                          class=" text-end"
                          style="--el-border-color: transparent;"
                          :disabled="!dataBidding.can_submit_bid"
                        >
                          <el-option
                            v-for="item in opsiPenawaran"
                            :key="item"
                            class="small"
                            :label="formatNumber(item)"
                            :value="item"
                          />

                          <!-- caret icon di dalam input -->
                          <template #suffix>
                            <i class="bi bi-caret-down-fill small text-muted"></i>
                          </template>
                        </el-select>
                      </div>
                    <!-- tombol + -->
                    
                  </div>
                  <div class="d-flex justify-content-between mt-2 gap-5">

                    <div class="text-center small text-muted fst-italic mt-1">
                      *Kelipatan Ratusan Ribuan
                    </div>
                    <div class="d-flex gap-1">
                      <button
                        type="button"
                        class="btn btn-sm btn-success  d-flex align-item-center justify-content-center"
                        :disabled="!dataBidding.can_submit_bid"
                        @click="increaseBid"
                      >
                        <i class="bi bi-plus fs-5"></i>
                      </button>

                      <!-- tombol - -->
                      <button
                        type="button"
                        class="btn btn-sm btn-danger  d-flex align-item-center justify-content-center"
                        :disabled="!dataBidding.can_submit_bid"
                        @click="decreaseBid"
                      >
                        <i class="bi bi-dash fs-5"></i>
                      </button>
                  </div>
                  </div>
                </div>
              </div>
              <div class="px-4 fw-semibold">Total Penawaran Anda</div>
              <div class="card-body py-2 px-4 d-flex flex-column justify-content-between gap-2">
                <div class="">
                  <div class="d-flex justify-content-center">
                    <div class="input-group input-group-sm input-minimal w-100">
                      <span class="input-group-text">Rp</span>
                      <input
                        type="text"
                        class="form-control text-end"
                        :value="formatNumber(nominalPenawaran)"
                        disabled
                      />
                    </div>
                  </div>
                </div>
                <!-- Tombol submit -->
                <div class=" text-center">
                  <button
                    v-if="dataBidding.status === 'ACTIVE'"
                    type="button"
                    class="btn btn-primary btn-xl small rounded-pill shadow-sm"
                    @click="submitPenawaran"
                    :disabled="!dataBidding.can_submit_bid"
                  >
                    <i class="bi bi-send-fill small"></i>
                    <span class="small">
                      Kirim Penawaran
                    </span>
                  </button>
                  
                  <div v-else-if="dataBidding.status === 'SCHEDULED'" class="alert alert-primary mb-0 py-2 px-3 small text-center">
                    Penawaran belum dimulai dan telah dijadwalkan atau silahkan menghubungi admin untuk informasi lebih lanjut.
                  </div>
                  <div v-else class="alert alert-info mb-0 py-2 px-3 small text-center">
                    Penawaran sudah ditutup atau silahkan menghubungi admin untuk informasi lebih lanjut.
                  </div>
                </div>
              </div>
              
            </div>

          </div>
        </div>

      </div>
    </div>

    <!-- Modal Riwayat Bid -->
    <BidHistoryModal
      v-model="showBidHistory"
      :bids="dataBidding?.guid_bidding_session ?? ''"
    />
  </div>
</template>

<script lang="ts">
  import { defineComponent ,ref,computed,onMounted,onBeforeUnmount} from 'vue';
  import * as Yup from "yup";
  import Swal from "sweetalert2";
  import ApiService from "@/core/services/ApiService";
  import { useRouter } from "vue-router";
  import { ElNotification } from "element-plus";

  import BidHistoryModal from './bidding_history.vue'
  import moment from "moment";


  export default defineComponent({
    name: "status-Item",
    components: {
      BidHistoryModal
    },
    props: {
        objectValue: String,
        current_timeline: { type: Object || null, required: false },
        batas_bawah_number: { type: Number, required: false },
        batas_bawah: { type: String, required: false },
        id: { type: String || null, required: false },
        timeline_config:{ type: Object, required: false },
      },
    emits: ['statusItem'],
    inheritAttrs: false, // Prevent automatic inheritance of listeners
    setup(props,{ emit }) {

      const currentValue = ref(props.batas_bawah_number)
      const lastUpdate = ref<string>('') 

      const showBidHistory = ref(false)

      const userdata =  ref<any>(window.localStorage.getItem("data_user") !== 'undefined'
        ? JSON.parse((window.localStorage.getItem("data_user") as string))
      : {})
      
      const loadTemplateSTS = ref(false)

      const route = useRouter();
      const idPaket = ref<any>(route.currentRoute.value.params.id);
      const getInitiateJaminan = () => ({
        id : props.id,
        upload_bukti_jaminan : null,
        tanggal_bayar : '',
        upload_sts:null,
        fileBuktiJaminan:null,
        fileSTS:null,
      });
      const formUploadJaminan = ref(getInitiateJaminan())
      
      const showBAPenawaran = ref(false)
      const loadingBidding = ref(false)
      const disablePenawaran = ref(false)
      const penawaranTertinggi = computed(() => {
          return currentValue.value
        })
          
      const nominalPenawaran = ref<any>(0)

      const submitPenawaran = () => {

        // loadingBidding.value = true
        if(nominalPenawaran.value){
          const numericString = nominalPenawaran.value.replace(/[^\d]/g, '');
          // console.log(numericString,minimalPenawaran.value)
          if(numericString > minimalPenawaran.value){
              // console.log(numericNominalPenawaran,numericbatasbawah)
              Swal.fire({
                title: 'Perhatian',
                text: `Apakah anda yakin dengan penawaran yang anda ajukan sebesar Rp. ${formatNumber(nominalPenawaran.value)} ?` ,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Ya, saya yakin!',
                cancelButtonText: 'Tidak, saya tidak yakin'
              }).then((result) => {
                if (result.isConfirmed) {
                  // setTimeout(() => {
                  ApiService.post(`/mitra/live-bidding/${idPaket.value}/bid`,  {bid_amount:Number(numericString)} ).then((resp) => {
                    // console.log('test',resp.data)
                    let resApi = {};
                      if (resp.status === 201) {
                        if(resp.data.success === false){
                          resApi = {
                            data: {},
                            message: 'Data Tidak Ditemukan',
                            status : resp.status
                          }
                        }
                        else{
                          resApi = {
                            data: resp.data.data,
                            message: 'Data Ditemukan',
                            status : resp.status
                          };  
                          
                          Swal.fire(
                            'Submitted!',
                            `Nominal yang anda ajukan Rp. ${formatNumber(nominalPenawaran.value)} telah disubmit`,
                            'success'
                          );
                          // showBAPenawaran.value = true
                          // disablePenawaran.value = true
                          // console.log(resApi)
                          
                        }
                      } else {
                        resApi = {
                          data: {},
                          message: 'Data Tidak Ditemukan',
                          status : 404
                        }
                        console.log(resp)
                      }
                  }).catch((err) => {
                        Swal.fire(
                          'Batal',
                          `${err.response.data.message}`,
                          'error'
                        );
                  })
                // }, 500);
                  // Perform the confirmed action here, such as form submission
                } else if (result.dismiss === Swal.DismissReason.cancel) {
                  Swal.fire(
                    'Batal',
                    'Nominal yang anda ajukan dibatalkan.',
                    'error'
                  );
                }
              });
            }
            else{
              Swal.fire({
                title: "Perhatian!",
                html: `
                    <span class="fs-4"> Nilai penawaran tidak boleh kurang atau sama dari <b>Minimal Penawaran!</b></span>
                  `,
                icon: "warning",
              });
            }
        }
        else{
          Swal.fire({
            title: "Perhatian!",
            html: `
                <span class="fs-4"> Silakan masukan  <b>nominal penawaran</b></span>
              `,
            icon: "warning",
          });
        }
      }
    
      function formatNumber(n) {
        return new Intl.NumberFormat('id-ID', {
          maximumFractionDigits: 0
        }).format(Number(n || 0))
      }
      function parseNumber(n) {
        return String(n).replace(/\./g, '');
      }
      const bidHistory = ref()

      const totalBidder = computed(() => bidHistory.value?.total_participants ?? 0)  // atau ambil dari props/API

      const infoLelang = ref({
        mulai: '18 Nov 25, 10:00 WIB',
        batas: '18 Nov 25, 11:00 WIB',
        sisaWaktu: '00:59:23 tersisa',
        peringkat: '#6',
        penawaranSebelumnya: 220100000,
        penawaranSaatini: 250000000,
        waktuServer: '18 Nov 25, 10:05 WIB',
        lastUpdate: '10:05',
      })

      const stepNominal = ref(100000)
      const minimalPenawaran = computed(() => {
        return Number(penawaranTertinggi.value ?? 0)
      })
      const dataBidding = ref()
      const getLiveBiding = async () => {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            ApiService.post(`/mitra/live-bidding/${idPaket.value}/session-info`, {} ).then((resp) => {
              // console.log(resp.data)
              let resApi = {};
                if (resp.status === 200) {
                  if(resp.data.success === false){
                    resApi = {
                      data: {},
                      message: 'Data Tidak Ditemukan',
                      status : resp.status
                    }
                  }
                  else{
                    dataBidding.value = resp.data.data
                    getLiveMonitoringBidding()
                    resApi = {
                      data: resp.data.data,
                      message: 'Data Ditemukan',
                      status : resp.status
                    };
                  }
                } else {
                  resApi = {
                    data: {},
                    message: 'Data Tidak Ditemukan',
                    status : 404
                  }
                }
              // loadingBidding.value =false
              resolve(resp.data.data); 
            }).catch((err) => {
              
            })
          }, 500);
        });
      }
      function restartBidding() {
        getLiveBiding()
      }
      const getLiveMonitoringBidding = async () => {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            // loadingBidding.value = true
            ApiService.post(`/mitra/live-bidding/session/${dataBidding.value.guid_bidding_session}/data?limit=5`, {} ).then((resp) => {
              // console.log(resp.data)
              let resApi = {};
                if (resp.status === 200) {
                  if(resp.data.success === false){
                    resApi = {
                      data: {},
                      message: 'Data Tidak Ditemukan',
                      status : resp.status
                    }
                  }
                  else{
                    bidHistory.value = resp.data.data
                    bidHistory.value?.leaderboard.length > 0 ? currentValue.value = bidHistory.value?.leaderboard[0].bid_amount : props.batas_bawah_number
                    // console.log(currentValue.value)
                    lastUpdate.value = moment().format('DD MMM YY, HH:mm:ss')
                    resApi = {
                      data: resp.data.data,
                      message: 'Data Ditemukan',
                      status : resp.status
                    };
                  }
                } else {
                  resApi = {
                    data: {},
                    message: 'Data Tidak Ditemukan',
                    status : 404
                  }
                }
              // loadingBidding.value =false
              resolve(resp.data.data); 
            }).catch((err) => {
              
            })
          }, 500);
        });
      }
      function convertSeconds(sec: number) {
        const s = Math.max(0, Math.floor(sec));
        const days = Math.floor(s / 86400);
        const hours = Math.floor((s % 86400) / 3600);
        const minutes = Math.floor((s % 3600) / 60);
        const seconds = s % 60;  
        const hh = String(hours).padStart(2, '0')
        const mm = String(minutes).padStart(2, '0')
        const ss = String(seconds).padStart(2, '0')
        return `${days} hari ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;

      }
      let timer: number | null = null

      onMounted(() => {
        loadingBidding.value = true
        restartBidding()
        timer = setInterval(() => {
          if(dataBidding.value.can_submit_bid){
            restartBidding()
          }
          loadingBidding.value = false
        }, 3000)

      })
      onBeforeUnmount(() => {
        if (timer) clearInterval(timer)
      })
      function increaseBid() {
        const current = Number(nominalPenawaran.value < minimalPenawaran.value ? minimalPenawaran.value : nominalPenawaran.value || 0)
        nominalPenawaran.value = String(current + stepNominal.value)
        // console.log(nominalPenawaran.value)
      }

      function decreaseBid() {
        const current = Number(nominalPenawaran.value < minimalPenawaran.value ? minimalPenawaran.value : nominalPenawaran.value || 0)
        const next = Math.max(minimalPenawaran.value, current - stepNominal.value)
        nominalPenawaran.value = String(next)
      }
      function showHistorybidding() {
        showBidHistory.value = true
      }
      

      // contoh daftar nominal
      const opsiPenawaran = ref([
        100000,
        500000,
        1000000,
        5000000,
        10000000,
        50000000,
        100000000,
      ]);
      
      return {
        formatNumber,
        parseNumber,
        submitPenawaran,
        restartBidding,
        convertSeconds,
        loadingBidding,
        moment,
        lastUpdate,
        showBidHistory,
        dataBidding,
        nominalPenawaran,
        penawaranTertinggi,
        formUploadJaminan,
        loadTemplateSTS,
        currentValue,
        showBAPenawaran,
        userdata,
        disablePenawaran,
        bidHistory,
        totalBidder,
        infoLelang,
        minimalPenawaran,
        stepNominal,
        opsiPenawaran,
        showHistorybidding,
        increaseBid,
        decreaseBid,
      }
    }
  })

</script>
<style scoped>
  .auction-card {
    border-radius: 1rem;
    overflow: hidden;
  }

  /* header atas */
  .auction-header {
    background: linear-gradient(90deg, #e0f2ff, #c7d2fe);
    border-bottom: 1px solid rgba(148, 163, 184, 0.35);
  }

  .dot-live {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    background:#ff3729;
    box-shadow: 0 0 0 4px rgba(248, 113, 113, 0.4);
  }
  .dot-closeds {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    background: #04ff50;
    box-shadow: 0 0 0 4px rgba(99, 230, 219, 0.4);
  }

  /* panel kiri */
.panel-penawaran {
  background: linear-gradient(135deg, #1f2937, #0f172a); /* abu-abu gelap ke navy */
  border-radius: 1rem;
  position: relative;
  overflow: hidden;
}

/* efek garis halus di belakang */
.panel-penawaran::before {
  content: "";
  position: absolute;
  inset: -40%;
  background: radial-gradient(circle at top, rgba(59, 130, 246, 0.3), transparent 60%);
  opacity: 0.6;
  pointer-events: none;
}

/* biar konten tidak ketiban ::before */
.panel-penawaran > * {
  position: relative;
  z-index: 1;
}
  .bid-list li {
    border-top: 1px solid rgba(148, 163, 184, 0.25);
  }

  .bid-list li:first-child {
    border-top: none;
  }

  .bid-active {
    color: #11ff59;
    background-color: #0e51a9;
    border-radius: 0.5rem;
  }

  /* kartu info & form di kanan */
  .info-card,
  .form-card {
    border-radius: 0.8rem;
    background: #f9fafb;
  }

  .input-minimal .input-group-text,
  .input-penawaran .input-group-text {
    background-color: #eef2ff;
    border-color: #c7d2fe;
  }

  .input-minimal input,
  .input-penawaran .el-input__wrapper {
    border-color: #c7d2fe;
  }

  .min-input {
    min-width: 200px;
  }

  /* btn besar */
  .btn-primary.btn-lg {
    background: #2563eb;
    border-color: #2563eb;
  }

  .btn-primary.btn-lg:hover {
    background: #1d4ed8;
    border-color: #1d4ed8;
  }
  .text-sky-light{
    color: #79d4ff;
  }
  
</style>