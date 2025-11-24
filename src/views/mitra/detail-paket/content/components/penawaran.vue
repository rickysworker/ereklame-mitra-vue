<template>
    <div class="card shadow-sm mb-3">
      <div class="card-body">
        <div class="row g-4 align-items-stretch">
          <!-- KOLOM KIRI: PANEL PENAWARAN TERTINGGI -->
          <div class="col-12 col-lg-6">
            <div class="panel-penawaran h-100 d-flex flex-column justify-content-between p-4 p-lg-5">
              <!-- Label kecil -->
              <div class="text-center mb-3">
                <span class="badge badge-soft-light text-uppercase fw-semibold mb-2">
                  Penawaran Tertinggi
                </span>
                <div class="text-white-80 small">
                  Status penawaran <span class="fw-semibold">saat ini</span>
                </div>
              </div>

              <!-- Nominal utama -->
              <div class="text-center mb-3">
                <div class="text-white display-6 fw-bold lh-1">
                  Rp {{ formatNumber(penawaranTertinggi) }}
                </div>
                <div class="mt-2">
                  <span class="badge badge-anda">
                    [ Anda ]
                  </span>
                </div>
              </div>

              <hr class="border-0 border-top border-light opacity-25 my-4" />

              <!-- Riwayat singkat penawaran -->
              <div class="penawaran-history text-white-80 small">
                <div class="d-flex justify-content-between">
                  <span>Penawaran sebelumnya</span>
                  <span class="opacity-75">Histori</span>
                </div>

                <ul class="list-unstyled mt-2 mb-0">
                  <li class="d-flex justify-content-between">
                    <span>Rp {{ formatNumber(3_018_000) }}</span>
                    <span class="opacity-75">Peserta lain</span>
                  </li>
                  <li class="d-flex justify-content-between">
                    <span>Rp {{ formatNumber(2_938_000) }}</span>
                    <span class="fw-semibold text-success">Anda</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- KOLOM KANAN: FORM INPUT PENAWARAN -->
          <div class="col-12 col-lg-6">
            <div class="card h-100 border rounded-3 border-dashed border-primary">
              <div class="card-body py-4 px-4 px-lg-5 d-flex flex-column justify-content-between">

                <!-- Label + Input -->
                <div>
                  <div class="d-flex align-items-center justify-content-between mb-2">
                    <label class="mb-0 fw-semibold text-dark">
                      Nominal Penawaran
                    </label>
                    <small class="text-muted">
                      Minimal ≥ penawaran tertinggi
                    </small>
                  </div>

                  <div class="input-penawaran mb-2">
                    <!-- prefix Rp di kiri, el-input di kanan -->
                    <div class="d-flex justify-content-between">
                      <span class="input-group-text bg-light fw-semibold border-end-0">
                        Rp
                      </span>
                      <el-input
                          v-model="nominalPenawaran"
                          size="small"
                          :validate-event="false"
                          placeholder="0"
                          clearable
                          :formatter="formatNumber"
                          :parser="parseNumber"
                          @keyup.enter="submitPenawaran"
                          :disabled="disablePenawaran"
                          class="flex-grow-1 border-start-0"
                        />
                          <!-- <el-input v-model="nominalPenawaran" size='flex-grow-1 border-start-0' :validate-event="false" placeholder="Rp . 0," clearable :formatter="formatCurrency" :parser="parseCurrency"
                          @keyup.enter="submitPenawaran" :disabled="disablePenawaran"/> -->
                    </div>
                  </div>

                  <small class="text-muted d-block mt-1">
                    Tekan <strong>Enter</strong> atau klik tombol <strong>Submit</strong> untuk mengirim penawaran.
                  </small>
                </div>

                <!-- Tombol Submit -->
                <div
                  v-if="!showBAPenawaran"
                  class="mt-4 d-flex justify-content-end"
                >
                  <el-button
                    class="bg-primary btn-submit-penawaran"
                    color="#1B84FF"
                    :loading="false"
                    size="small"
                    @click="submitPenawaran"
                  >
                    <span class="fw-bolder me-2">Submit Penawaran</span>
                    <i class="bi bi-send-fill text-white"></i>
                  </el-button>
                </div>

                <!-- (opsional) Info jika sudah tidak bisa mengajukan penawaran -->
                <div
                  v-else
                  class="mt-4 alert alert-info mb-0 py-2 px-3 small"
                >
                  Penawaran sudah ditutup atau Anda sudah mengunggah Berita Acara Penawaran.
                </div>

              </div>
            </div>
          </div>
        </div> <!-- end row -->
      </div>
    </div>
</template>


<script lang="ts">
  import { defineComponent ,ref,computed} from 'vue';
  import * as Yup from "yup";
  import Swal from "sweetalert2";
  import ApiService from "@/core/services/ApiService";
  import { ElNotification } from "element-plus";


  export default defineComponent({
    name: "status-Item",
    components: {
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

      const currentValue = ref()
      const userdata =  ref<any>(window.localStorage.getItem("data_user") !== 'undefined'
        ? JSON.parse((window.localStorage.getItem("data_user") as string))
      : {})
      
      const loadTemplateSTS = ref(false)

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
      const disablePenawaran = ref(false)
      const nilaiBatasBawah = ref<any>(0)
      const penawaranTertinggi = computed(() => {
          return currentValue.value
        })
          
      const nominalPenawaran = ref<any>(0)

      const submitPenawaran = () => {
        if(nominalPenawaran.value){
          const numericString = nominalPenawaran.value.replace(/[^\d]/g, '');
          console.log(numericString,nilaiBatasBawah.value)
          if(numericString >= nilaiBatasBawah.value){
              // console.log(numericNominalPenawaran,numericbatasbawah)
              Swal.fire({
                title: 'Perhatian',
                text: `Apakah anda yakin dengan penawaran yang anda ajukan sebesar ${nominalPenawaran.value} ?` ,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Ya, saya yakin!',
                cancelButtonText: 'Tidak, saya tidak yakin'
              }).then((result) => {
                if (result.isConfirmed) {
                  setTimeout(() => {
                  ApiService.post('/mitra/dokumen-penawaran/submit',  {data:{guid_paket:props.id,nominal_penawaran:numericString}} ).then((resp) => {
                    // console.log('test',resp.data)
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
                          resApi = {
                            data: resp.data.data,
                            message: 'Data Ditemukan',
                            status : resp.status
                          };  
                          Swal.fire(
                            'Submitted!',
                            `Nominal yang anda ajukan ${nominalPenawaran.value.toLocaleString('id-ID')} telah disubmit`,
                            'success'
                          );
                          showBAPenawaran.value = true
                          disablePenawaran.value = true
                          // console.log(resApi)
                          
                          setTimeout(() => {
                              window.location.reload()
                            }, 500);
                        }
                      } else {
                        resApi = {
                          data: {},
                          message: 'Data Tidak Ditemukan',
                          status : 404
                        }
                      }
                  }).catch((err) => {
                  })
                }, 500);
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
                    <span class="fs-4"> Nilai penawaran tidak boleh kurang dari <b>Nilai Batas Bawah!</b></span>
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
      
      return {
        formatNumber,
        parseNumber,
        submitPenawaran,
        nominalPenawaran,
        penawaranTertinggi,
        formUploadJaminan,
        loadTemplateSTS,
        currentValue,
        showBAPenawaran,
        disablePenawaran
      }
    }
  })

</script>
<style scoped>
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

.text-white-80 {
  color: rgba(255, 255, 255, 0.85);
}

/* badge halus di panel kiri */
.badge-soft-light {
  background-color: rgba(248, 250, 252, 0.15);
  color: #e5e7eb;
  border-radius: 999px;
  padding: 0.22rem 0.7rem;
  letter-spacing: 0.06em;
}

/* badge [Anda] */
.badge-anda {
  background-color: rgba(16, 185, 129, 0.12);
  color: #6ee7b7;
  border-radius: 999px;
  padding: 0.15rem 0.7rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

/* list penawaran */
.penawaran-history ul li + li {
  margin-top: 0.15rem;
}

/* tombol submit */
.btn-submit-penawaran {
  border-radius: 999px;
  padding-inline: 1.25rem;
}

.btn-submit-penawaran:hover {
  filter: brightness(1.05);
}

/* sedikit tweak input Rp group */
.input-penawaran .input-group-text {
  border-radius: 0.5rem 0 0 0.5rem;
}

.input-penawaran .el-input__wrapper {
  border-radius: 0 0.5rem 0.5rem 0;
}

/* supaya input group rapih di dalam card-body */
.input-penawaran .input-group {
  max-width: 260px;
}
</style>