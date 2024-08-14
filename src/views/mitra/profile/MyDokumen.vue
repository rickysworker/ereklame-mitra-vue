<template>
    <!--begin::details View-->
    <div class="card mb-5 mb-xl-10 fade-in" id="kt_profile_details_view">
      <!--begin::Card header-->
      <div class="card-header cursor-pointer">
        <!--begin::Card title-->
        <div class="card-title m-0">
          <h3 class="fw-bold m-0">List Dokumen</h3>
        </div>
        <!--end::Card title-->
      </div>
      <!--begin::Card header-->
  
      <!--begin::Card body-->
      <div class="card-body p-9">
        <!--begin::Table container-->
      <div class="table-responsive">
        <!--begin::Table-->
        <table class="table table-row-dashed align-middle gs-0 gy-3 my-0">
          <!--begin::Table head-->
          <thead>
            <tr class="fs-7 fw-bold text-gray-400 border-bottom-0">
              <th class="p-0 pb-3 min-w-100px text-start">No. Jenis Dokumen</th>
              <th class="p-0 pb-3 min-w-175px text-start">Nama Dokumen</th>
              <th class="p-0 pb-3 w-50px text-end">Action</th>
            </tr>
          </thead>
          <!--end::Table head-->

          <!--begin::Table body-->
          <tbody>
            <template v-for="(row, i) in formLabel" :key="i">
              <tr>
                <td>
                  <div class="d-flex align-items-center">

                    <div class="d-flex justify-content-start flex-column">
                      <a
                        class="text-gray-800 text-hover-primary mb-1 fs-6"
                        >{{ row }}</a
                      >
                    </div>
                  </div>
                </td>

                <td class="text-start pe-0">
                  <a href='' class="badge badge-light-primary fw-bold fs-6"
                    download>Dokumen_{{ i }}.pdf</a>
                </td>

                <td class="text-end">
                  <a
                    h="#"
                    class="btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-30px h-30px"
                  >
                    <span class="svg-icon svg-icon-5 svg-icon-gray-700">
                      <inline-svg
                        :src="
                          getAssetPath('media/icons/duotune/arrows/arr001.svg')
                        "
                      />
                    </span>
                  </a>
                </td>

              </tr>
            </template>
          </tbody>
          <!--end::Table body-->
        </table>
      </div>
      <div class="col-12 mt-10">
        <el-pagination
        v-model:current-page="currentPage4"
        v-model:page-size="pageSize4"
        :page-sizes="[10, 20, 30, 40]"
        :background="background"
        layout="total, sizes, prev, pager, next, jumper"
        :total="100"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        />
    </div>
      <!--end::Table-->
      </div>
      <!--end::Card body-->
    </div>
    <!--end::details View-->
  
  </template>
  
  <script lang="ts">
  import { getAssetPath } from "@/core/helpers/assets";
  import { defineComponent,onMounted,ref} from "vue";

  export default defineComponent({
    name: "my Reklame",
    components: {

    },
    props: {
        className: { type: String, required: false },
    },
    setup() {
        const currentPage4 = ref(4)
        const pageSize4 = ref(10)
        const background = ref(true)
        const formLabel = ref<any>()
        const table = [
      {
        img: getAssetPath("media/stock/600x600/img-49.jpg"),
        title: "Mivy App",
        name: "Jane Cooper",
        description: "Testing Reklame 01",
        countobject: "10",
        price: "32,400",
        statistics: "9.2",
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        icon: true,
        chartColor: "success",
        status: {
          label: "In Process",
          state: "primary",
        },
      },
      {
        img: getAssetPath("media/stock/600x600/img-40.jpg"),
        title: "Avionica",
        name: "Esther Howard",
        description: "Testing Reklame 02",
        countobject: "20",
        price: "256,910",
        statistics: "0.4",
        icon: false,
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        chartColor: "danger",
        status: {
          label: "On Hold",
          state: "warning",
        },
      },
      {
        img: getAssetPath("media/stock/600x600/img-39.jpg"),
        title: "Charto CRM",
        name: "Jenny Wilson",
        description: "Testing Reklame 03",
        countobject: "5",
        price: "8,220",
        statistics: "9.2",
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        icon: true,
        chartColor: "success",
        status: {
          label: "In Process",
          state: "primary",
        },
      },
      {
        img: getAssetPath("media/stock/600x600/img-47.jpg"),
        title: "Tower Hill",
        name: "Cody Fisher",
        description: "Testing Reklame 04",
        countobject: "12",
        price: "74,000",
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        statistics: "9.2",
        icon: true,
        chartColor: "success",
        status: {
          label: "Completed",
          state: "success",
        },
      },
      {
        img: getAssetPath("media/stock/600x600/img-48.jpg"),
        title: "9 Degree",
        name: "Savannah Nguyen",
        countobject: "13",
        description: "Testing Reklame 05",
        price: "183,300",
        statistics: "0.4",
        enddate: "2024-05-01 09:02:01",
        startdate: "2024-04-01 10:02:01",
        icon: false,
        chartColor: "danger",
        status: {
          label: "In Process",
          state: "primary",
        },
      },
        ];


        const userdata =  localStorage.getItem("data_user") !== 'undefined'
        ? JSON.parse((localStorage.getItem("data_user") as string))
        : {};
        
        
        onMounted(() => {
            if(userdata){
              if(userdata.jenis_penyelenggara === 'biro-reklame'){
                formLabel.value = {
                  label1: '1. Form Pernyataan Administrasi',
                  label2: '2. Akta Pendirian',
                  label3: '3. Nomor Induk Berusaha (NIB)',
                  label4: '4. Nomor Pokok Wajib Pajak (NPWP)',
                  label5: '5. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',
                  label6: '6. Surat Izin Usaha Jasa Konstruksi (SIUJK)',
                  label7: '7. Nomor Pokok Wajib Pajak Reklame Daerah (NPWPD)',
                  label8: '8. Rekening Atas Nama Perusahaan',
                  label9: '9. Surat Pernyataan Peserta',
                }
              }
              else if (userdata.jenis_penyelenggara === 'pemilik-reklame' && userdata.jenis_entitas === 'corporate'){
                formLabel.value = {
                  label1: '1. Form Pernyataan Administrasi',
                  label2: '2. Akta Pendirian',
                  label3: '3. Nomor Induk Berusaha (NIB)',
                  label4: '4. Nomor Pokok Wajib Pajak (NPWP)',
                  label5: '5. Identitas diri Direksi (KTP/SIM/PASPOR) / yang dikuasakan',
                  label6: '6. Surat kuasa jika dikuasakan',
                  label7: '7. Surat Pernyataan Peserta',
                }
              }
              else if (userdata.jenis_penyelenggara === 'pemilik-reklame' && userdata.jenis_entitas === 'personal'){
                formLabel.value = {
                  label1: '1. Form Pernyataan Administrasi',
                  label2: '2. KTP/SIM/PASPOR atau yang dikuasakan',
                  label3: '3. Surat kuasa pengurusan - jika dikuasakan',
                  label4: '4. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',
                  label5: '5. Surat Izin Usaha Jasa Konstruksi (SIUJK)',
                  label6: '6. Surat Pernyataan Peserta',
                }
              }
            }
        })

        const handleSizeChange = (val: number) => {
            console.log(`${val} items per page`)
        }
        const handleCurrentChange = (val: number) => {
            console.log(`current page: ${val}`)
        }

        const search = ref<string>("");
        const searchItems = () => {
          // table.value.splice(0, table.value.length, ...initCustomers.value);
          // if (search.value !== "") {
          //     let results: Array<ICustomer> = [];
          //     for (let j = 0; j < table.value.length; j++) {
          //     if (searchingFunc(tableData.value[j], search.value)) {
          //         results.push(tableData.value[j]);
          //     }
          //     }
          //     tableData.value.splice(0, tableData.value.length, ...results);
          // }
        };

      return {
        table,
        currentPage4,
        pageSize4,
        background,
        formLabel,
        handleSizeChange,
        handleCurrentChange,
        getAssetPath,
      };
    },
  });
  </script>
  <style>

  .fade-in {
      opacity: 0; /* Mulai dengan transparan */
      animation: fadeIn 2s forwards; /* Durasi animasi 2 detik */
  }

  @keyframes fadeIn {
      to {
          opacity: 1; /* Akhirnya menjadi terlihat sepenuhnya */
      }
  }
  </style>
  