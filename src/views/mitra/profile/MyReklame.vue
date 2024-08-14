<template>
    <!--begin::details View-->
    <div class="card mb-5 mb-xl-10 fade-in" id="kt_profile_details_view">
      <!--begin::Card header-->
      <div class="card-header cursor-pointer">
        <!--begin::Card title-->
        <div class="card-title m-0">
          <h3 class="fw-bold m-0">List Reklame</h3>
        </div>
        <!--end::Card title-->
        <!--begin::Search-->
        <div class="d-flex align-items-center position-relative my-1 float-right">
            <span class="svg-icon svg-icon-1 position-absolute ms-6">
                <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen021.svg')"
                />
            </span>
            <input type="text"
                class="form-control form-control-solid w-250px ps-15"
                placeholder="Search"/>

            <div class="mx-2">
                <select class="form-select form-select-solid select2-hidden-accessible" >
                    <option label="" value="">Filter Status</option>
                    <option label="Approved" value="1">Approved</option>
                    <option label="Pending" value="2">Pending</option>
                    <option label="In Process" value="3">In Process</option>
                    <option label="Rejected" value="4">Rejected</option>
                </select>
            </div>
        </div>
        
        <!--end::Search-->
  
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
              <th class="p-0 pb-3 min-w-175px text-start">NAMA PAKET</th>
              <th class="p-0 pb-3 min-w-100px text-start">DESKRIPSI</th>
              <th class="p-0 pb-3 min-w-100px text-end">JUMLAH OBJECT</th>
              <th class="p-0 pb-3 min-w-100px text-end">WAKTU MULAI</th>
              <th class="p-0 pb-3 min-w-100px text-end">WAKTU SELESAI</th>
              <th class="p-0 pb-3 min-w-175px text-end pe-12">STATUS</th>
              <th class="p-0 pb-3 w-50px text-end">VIEW</th>
            </tr>
          </thead>
          <!--end::Table head-->

          <!--begin::Table body-->
          <tbody>
            <template v-for="(row, i) in table" :key="i">
              <tr>
                <td>
                  <div class="d-flex align-items-center">
                    <div class="symbol symbol-50px me-3">
                      <img :src="row.img" class="" alt="" />
                    </div>

                    <div class="d-flex justify-content-start flex-column">
                      <a
                        href="#"
                        class="text-gray-800 fw-bold text-hover-primary mb-1 fs-6"
                        >{{ row.title }}</a
                      >
                      <span class="text-gray-400 fw-semibold d-block fs-7">{{
                        row.name
                      }}</span>
                    </div>
                  </div>
                </td>

                <td class="text-start pe-0">
                  <span class="text-gray-600 fw-bold fs-6"
                    >{{ row.description }}</span>
                </td>

                <td class="text-end pe-0">
                  <!--begin::Label-->
                  <span class="badge badge-light-success fs-base" >
                    {{ row.countobject }}
                  </span>
                  <!--end::Label-->
                </td>

                <td class="text-end pe-0">
                  <!--begin::Label-->
                  <span class="badge badge-light-success fs-base" >
                    {{ row.startdate }}
                  </span>
                  <!--end::Label-->
                </td>

                <td class="text-end pe-0">
                  <!--begin::Label-->
                  <span class="badge badge-light-danger fs-base" >
                    {{ row.enddate }}
                  </span>
                  <!--end::Label-->
                </td>
                <td class="text-end pe-12">
                  <span
                    :class="`badge py-3 px-4 fs-7 badge-light-${row.status.state}`"
                    >{{ row.status.label }}</span
                  >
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
  import { defineComponent,ref} from "vue";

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
          opacity: 1; 
      }
  }
  </style>
  