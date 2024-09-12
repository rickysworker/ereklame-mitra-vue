<template>
  <div data-kt-stepper-element="content">
    <div class="w-100">
      <div class="mb-5">
        <h2 class="fw-bold text-gray-900">Informasi Mitra</h2>
        <!-- <div class="text-gray-500 fw-semibold fs-6 mb-0">
          If you need more info, please check out
          <a href="#" class="text-primary fw-bold">Help Page</a>.
        </div> -->
      </div>
      <!-- <pre>{{ formData }}</pre> -->
      <div v-if="formData.jenis_entitas != 'personal'" class="d-flex flex-column gap-5 accordion" id="form_mitra">
        <div id="form_npwp_1" class="card shadow-sm accordion-item">
          <div >
              <div
                style="content: ''; position: absolute; display: block; top: 10px; left: 0px; width: 6px; height: 50px; background-color: var(--bs-primary); border-top-right-radius: 10px; border-bottom-right-radius: 10px; z-index: 99;">
              </div>
            <div class="accordion-header">
              <div class="card-title text-muted ">
                  <button class="accordion-button fs-4 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#form_npwp_body_1" aria-expanded="true" aria-controls="form_npwp_1" >
                  Perusahaan
                </button>
              </div>
            </div>
          </div>
          <div id="form_npwp_body_1" class="accordion-collapse collapse show" ref='stepcollapse1' aria-labelledby="form_npwp_1" data-bs-parent="#form_mitra">
            <div class="card-body accordion-body" >
              <div class="row mb-5">
                <div class="d-flex align-items-center form-label mb-3 required">
                  NPWP
                  <i class="fas fa-exclamation-circle ms-2 fs-7" v-tooltip
                    title="Silahkan isi NPWP Perusahaan"></i>
                </div>
                <Field v-model="formData.npwp_perusahaan" name="npwp_perusahaan" v-slot="{ value, field, errorMessage }">
                  <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan NPWP" clearable
                    size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')"
                    :parser="(value) => value.replace(/\$\s?|\D/g, '')" @change="onChangeNpwp1" />
                </Field>
                <ErrorMessage name="npwp_perusahaan" class="fv-plugins-message-container invalid-feedback "></ErrorMessage>
              </div>
              <template v-if="displayInfoNpwp1">
                <div ref="info-npwp-1" v-loading="loadingNpwp1" class="row mb-5 px-3">
                  <div class="rounded bg-light-primary p-5 fs-7 text-muted min-h-50px">
                    <div v-if="infoDataNpwp1.hasOwnProperty('data') && Object.keys(infoDataNpwp1.data).length !== 0">
                      <div class="fs-4 fw-bold">{{ infoDataNpwp1.data.nama }}</div>
                      <div>{{ infoDataNpwp1.data.alamat }}</div>
                      <div>
                        {{ infoDataNpwp1.data.kota }}
                        {{ (infoDataNpwp1.data.kecamatan) ? ' | ' + infoDataNpwp1.data.kecamatan : '' }}
                        {{ (infoDataNpwp1.data.kelurahan) ? ' | ' + infoDataNpwp1.data.kelurahan : '' }}
                      </div>
                    </div>
                    <div v-else-if="infoDataNpwp1.hasOwnProperty('data') && Object.keys(infoDataNpwp1.data).length == 0">
                      <div class="fs-7 fw-semobold text-danger text-center">{{ infoDataNpwp1.message }}</div>
                    </div>
                  </div>

                </div>
              </template>
              <div class="row my-5">
                <div class="col-12 col-md-6">
                  <div class="d-flex align-items-center form-label mb-3 required">
                    Email
                  </div>
                  <Field v-model="formData.email_perusahaan" name="email_perusahaan"
                    v-slot="{ value, field, errorMessage }">
                    <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Email"
                      clearable size="large" />
                  </Field>
                  <ErrorMessage name="email_perusahaan" class="fv-plugins-message-container invalid-feedback">
                  </ErrorMessage>
                </div>
                <div class="col-12 col-md-6">
                  <div class="d-flex align-items-center form-label mb-3 required">
                    Telepon
                  </div>
                  <Field v-model="formData.telepon_perusahaan" name="telepon_perusahaan"
                    v-slot="{ value, field, errorMessage }">
                    <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Telepon"
                      clearable size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')"
                      :parser="(value) => value.replace(/\$\s?|\D/g, '')" />
                  </Field>
                  <ErrorMessage name="telepon_perusahaan" class="fv-plugins-message-container invalid-feedback">
                  </ErrorMessage>
                </div>
              </div>
            </div>

          </div>
        </div>
        <div id="form_npwp_2" class="card shadow-sm accordion-item">
          <div
            style="content: ''; position: absolute; display: block; top: 10px; left: 0px; width: 6px; height: 50px; background-color: var(--bs-primary); border-top-right-radius: 10px; border-bottom-right-radius: 10px; z-index: 99;">
          </div>
          <div class="accordion-header">
            <div class="card-title text-muted">
              <button class="accordion-button fs-4 fw-semibold" ref="btnStepColapse1" type="button" data-bs-toggle="collapse" data-bs-target="#form_npwp_body_2" aria-expanded="true" aria-controls="form_npwp_2">
                Pimpinan Perusahaan
                </button>
              </div>
          </div>
          <div id="form_npwp_body_2" class="accordion-collapse collapse" aria-labelledby="form_npwp_2" data-bs-parent="#form_mitra">
            <div class="card-body accordion-body">
              <div class="row mb-5">
                <div class="d-flex align-items-center form-label mb-3 required">
                  NPWP
                  <i class="fas fa-exclamation-circle ms-2 fs-7" v-tooltip
                    title="Silahkan isi NPWP Pimpinan Perusahaan"></i>
                </div>
                <Field v-model="formData.npwp_pimpinan" name="npwp_pimpinan"
                  v-slot="{ value, field, errorMessage }">
                  <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan NPWP" clearable
                    size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')"
                    :parser="(value) => value.replace(/\$\s?|\D/g, '')" @change="onChangeNpwp2" />
                </Field>
                <ErrorMessage name="npwp_pimpinan" class="fv-plugins-message-container invalid-feedback">
                </ErrorMessage>
              </div>
              <template v-if="displayInfoNpwp2">
                <div ref="info-npwp-1" v-loading="loadingNpwp2" class="row mb-5 px-3">
                  <div class="rounded bg-light-primary p-5 fs-7 text-muted min-h-50px">
                    <div v-if="infoDataNpwp2.hasOwnProperty('data') && Object.keys(infoDataNpwp2.data).length !== 0">
                      <div class="fs-4 fw-bold">{{ infoDataNpwp2.data.nama }}</div>
                      <div>{{ infoDataNpwp2.data.alamat }}</div>
                      <div>
                        {{ infoDataNpwp2.data.kota }}
                        {{ (infoDataNpwp2.data.kecamatan) ? ' | ' + infoDataNpwp2.data.kecamatan : '' }}
                        {{ (infoDataNpwp2.data.kelurahan) ? ' | ' + infoDataNpwp2.data.kelurahan : '' }}
                      </div>
                    </div>
                    <div v-else-if="infoDataNpwp2.hasOwnProperty('data') && Object.keys(infoDataNpwp2.data).length == 0">
                      <div class="fs-7 fw-semobold text-danger text-center">{{ infoDataNpwp2.message }}</div>
                    </div>
                  </div>
                </div>
              </template>
              <div class="row my-5">
                <div class="col-12 col-md-6">
                  <div class="d-flex align-items-center form-label mb-3 required">
                    Email
                  </div>
                  <Field v-model="formData.email_pimpinan" name="email_pimpinan"
                    v-slot="{ value, field, errorMessage }">
                    <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Email"
                      clearable size="large" />
                  </Field>
                  <ErrorMessage name="email_pimpinan" class="fv-plugins-message-container invalid-feedback">
                  </ErrorMessage>
                </div>
                <div class="col-12 col-md-6">
                  <div class="d-flex align-items-center form-label mb-3 required">
                    Telepon
                  </div>
                  <Field v-model="formData.telepon_pimpinan" name="telepon_pimpinan"
                    v-slot="{ value, field, errorMessage }">
                    <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Telepon"
                      clearable size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')"
                      :parser="(value) => value.replace(/\$\s?|\D/g, '')" />
                  </Field>
                  <ErrorMessage name="telepon_pimpinan" class="fv-plugins-message-container invalid-feedback">
                  </ErrorMessage>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="form_npwp_3" class="card shadow-sm accordion-item">
          <div
            style="content: ''; position: absolute; display: block; top: 10px; left: 0px; width: 6px; height: 50px; background-color: var(--bs-primary); border-top-right-radius: 10px; border-bottom-right-radius: 10px; z-index: 99;">
          </div>
          <div class="accordion-header">
            <div class="card-title text-muted">
                <button class="accordion-button fs-4 fw-semibold " type="button" data-bs-toggle="collapse" data-bs-target="#form_npwp_body_3" aria-expanded="true" aria-controls="form_npwp_3">
                  Penanggung Jawab Perusahaan
                </button>
            </div>
          </div>

          <div id="form_npwp_body_3" class="accordion-collapse collapse" aria-labelledby="form_npwp_3" data-bs-parent="#form_mitra">
            <div class="card-body accordion-body">
              <div class="row mb-5">
                <div class="d-flex align-items-center form-label mb-3 required">
                  NPWP
                  <i class="fas fa-exclamation-circle ms-2 fs-7" v-tooltip
                    title="Silahkan isi NPWP Penanggung Jawab Perusahaan"></i>
                </div>
                <Field v-model="formData.npwp_pj" name="npwp_pj"
                  v-slot="{ value, field, errorMessage }">
                  <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan NPWP" clearable
                    size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')"
                    :parser="(value) => value.replace(/\$\s?|\D/g, '')" @change="onChangeNpwp3" />
                </Field>
                <ErrorMessage name="npwp_pj" class="fv-plugins-message-container invalid-feedback">
                </ErrorMessage>
              </div>
              <template v-if="displayInfoNpwp3">
                <div ref="info-npwp-1" v-loading="loadingNpwp3" class="row mb-5 px-3">
                  <div class="rounded bg-light-primary p-5 fs-7 text-muted min-h-50px">
                    <div v-if="infoDataNpwp3.hasOwnProperty('data') && Object.keys(infoDataNpwp3.data).length !== 0">
                      <div class="fs-4 fw-bold">{{ infoDataNpwp3.data.nama }}</div>
                      <div>{{ infoDataNpwp3.data.alamat }}</div>
                      <div>
                        {{ infoDataNpwp3.data.kota }}
                        {{ (infoDataNpwp3.data.kecamatan) ? ' | ' + infoDataNpwp3.data.kecamatan : '' }}
                        {{ (infoDataNpwp3.data.kelurahan) ? ' | ' + infoDataNpwp3.data.kelurahan : '' }}
                      </div>
                    </div>
                    <div v-else-if="infoDataNpwp3.hasOwnProperty('data') && Object.keys(infoDataNpwp3.data).length == 0">
                      <div class="fs-7 fw-semobold text-danger text-center">{{ infoDataNpwp3.message }}</div>
                    </div>
                  </div>
                </div>
              </template>
              <div class="row my-5">
                <div class="col-12 col-md-6">
                  <div class="d-flex align-items-center form-label mb-3 required">
                    Email
                  </div>
                  <Field v-model="formData.email_pj" name="email_pj"
                    v-slot="{ value, field, errorMessage }">
                    <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Email"
                      clearable size="large" />
                  </Field>
                  <ErrorMessage name="email_pj" class="fv-plugins-message-container invalid-feedback">
                  </ErrorMessage>
                </div>
                <div class="col-12 col-md-6">
                  <div class="d-flex align-items-center form-label mb-3 required">
                    Telepon
                  </div>
                  <Field v-model="formData.telepon_pj" name="telepon_pj"
                    v-slot="{ value, field, errorMessage }">
                    <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Telepon"
                      clearable size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')"
                      :parser="(value) => value.replace(/\$\s?|\D/g, '')" />
                  </Field>
                  <ErrorMessage name="telepon_pj" class="fv-plugins-message-container invalid-feedback">
                  </ErrorMessage>
                </div>
                <div class="col-12 col-md-6 mt-3">
                  <div class="d-flex align-items-center form-label mb-3 required">
                    Jabatan
                  </div>
                  <Field v-model="formData.jabatan_pj" name="jabatan_pj"
                    v-slot="{ value, field, errorMessage }">
                    <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Jabatan " clearable size="large" />
                  </Field>
                  <ErrorMessage name="jabatan_pj" class="fv-plugins-message-container invalid-feedback">
                  </ErrorMessage>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="d-flex flex-column gap-5 accordion" id="form_mitra">
        <div id="form_npwp_1" class="card shadow-sm accordion-item">
          <div >
              <div
                style="content: ''; position: absolute; display: block; top: 10px; left: 0px; width: 6px; height: 50px; background-color: var(--bs-primary); border-top-right-radius: 10px; border-bottom-right-radius: 10px; z-index: 99;">
              </div>
            <div class="accordion-header">
              <div class="card-title text-muted ">
                  <button class="accordion-button fs-4 fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#form_npwp_body_1" aria-expanded="true" aria-controls="form_npwp_1" >
                  Perorangan
                </button>
              </div>
            </div>
          </div>
          <div id="form_npwp_body_1" class="accordion-collapse collapse show" ref='stepcollapse1' aria-labelledby="form_npwp_1" data-bs-parent="#form_mitra">
            <div class="card-body accordion-body" >
              <div class="row mb-5">
                <div class="d-flex align-items-center form-label mb-3 required">
                  NPWP
                  <i class="fas fa-exclamation-circle ms-2 fs-7" v-tooltip
                    title="Silahkan isi NPWP Perusahaan"></i>
                </div>
                <Field v-model="formData.npwp_perusahaan" name="npwp_perusahaan" v-slot="{ value, field, errorMessage }">
                  <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan NPWP" clearable
                    size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')"
                    :parser="(value) => value.replace(/\$\s?|\D/g, '')" @change="onChangeNpwp1" />
                </Field>
                <ErrorMessage name="npwp_perusahaan" class="fv-plugins-message-container invalid-feedback "></ErrorMessage>
              </div>
              <template v-if="displayInfoNpwp1">
                <div ref="info-npwp-1" v-loading="loadingNpwp1" class="row mb-5 px-3">
                  <div class="rounded bg-light-primary p-5 fs-7 text-muted min-h-50px">
                    <div v-if="infoDataNpwp1.hasOwnProperty('data') && Object.keys(infoDataNpwp1.data).length !== 0">
                      <div class="fs-4 fw-bold">{{ infoDataNpwp1.data.nama }}</div>
                      <div>{{ infoDataNpwp1.data.alamat }}</div>
                      <div>
                        {{ infoDataNpwp1.data.kota }}
                        {{ (infoDataNpwp1.data.kecamatan) ? ' | ' + infoDataNpwp1.data.kecamatan : '' }}
                        {{ (infoDataNpwp1.data.kelurahan) ? ' | ' + infoDataNpwp1.data.kelurahan : '' }}
                      </div>
                    </div>
                    <div v-else-if="infoDataNpwp1.hasOwnProperty('data') && Object.keys(infoDataNpwp1.data).length == 0">
                      <div class="fs-7 fw-semobold text-danger text-center">{{ infoDataNpwp1.message }}</div>
                    </div>
                  </div>

                </div>
              </template>
              <div class="row my-5">
                <div class="col-12 col-md-6">
                  <div class="d-flex align-items-center form-label mb-3 required">
                    Email
                  </div>
                  <Field v-model="formData.email_perusahaan" name="email_perusahaan"
                    v-slot="{ value, field, errorMessage }">
                    <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Email"
                      clearable size="large" />
                  </Field>
                  <ErrorMessage name="email_perusahaan" class="fv-plugins-message-container invalid-feedback">
                  </ErrorMessage>
                </div>
                <div class="col-12 col-md-6">
                  <div class="d-flex align-items-center form-label mb-3 required">
                    Telepon
                  </div>
                  <Field v-model="formData.telepon_perusahaan" name="telepon_perusahaan"
                    v-slot="{ value, field, errorMessage }">
                    <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Telepon"
                      clearable size="large" :formatter="(value) => `${value}`.replace(/\$\s?|\D/g, '')"
                      :parser="(value) => value.replace(/\$\s?|\D/g, '')" />
                  </Field>
                  <ErrorMessage name="telepon_perusahaan" class="fv-plugins-message-container invalid-feedback">
                  </ErrorMessage>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import ApiService from "@/core/services/ApiService";
import Swal from "sweetalert2";
export default defineComponent({
  name: "create-account-step-2",
  components: {
    ErrorMessage,
    Field
  },
  props: {
    formData: { type: Object, required: true }
  },
  setup(props, { emit }) {
    /* NPWP 1 */
    const loadingNpwp1 = ref(false);
    const displayInfoNpwp1 = ref<Boolean>(false);
    const infoDataNpwp1 = ref<any>({});
    const form_npwp_body_1 = ref(null)
    const form_npwp_body_2 = ref(null)
    const form_npwp_body_3 = ref(null)
    
    const onChangeNpwp1 = async (value: any) => {
      infoDataNpwp1.value = {};
      if (value) {
        displayInfoNpwp1.value = true;
        loadingNpwp1.value = true;
        if( value.length >= 15 && value.length <= 16 ){
          infoDataNpwp1.value = await checkNpwp(value);
          if(infoDataNpwp1.value != 400){
            props.formData.email_perusahaan = infoDataNpwp1.value?.data?.email;
            props.formData.telepon_perusahaan = infoDataNpwp1.value?.data?.telp;
            props.formData.nama_perusahaan = infoDataNpwp1.value?.data?.nama
            props.formData.alamat_perusahaan = {
              jalan : infoDataNpwp1.value?.data?.alamat,
              kelurahan : infoDataNpwp1.value?.data?.kelurahan,
              kecamatan : infoDataNpwp1.value?.data?.kecamatan,
              kabkot : infoDataNpwp1.value?.data?.kabkot,
              provinsi : infoDataNpwp1.value?.data?.provinsi
            }
          }
          else{
            infoDataNpwp1.value = {
                data: {},
                message: 'Data NPWP tidak di temukan'
            }
            // props.formData.npwp_perusahaan = 'not-found'
            displayInfoNpwp1.value = false;
          }
          // console.log(infoDataNpwp1)
          loadingNpwp1.value = false;
        }
        else{
          displayInfoNpwp1.value = false;
          infoDataNpwp1.value = {
                data: {},
                message: 'Data NPWP harus 15 atau 16 digit'
              }
          loadingNpwp1.value = false;
        }
      } else {
        displayInfoNpwp1.value = false;
      };
    };
    /* NPWP 2 */
    const loadingNpwp2 = ref(false);
    const displayInfoNpwp2 = ref<Boolean>(false);
    const infoDataNpwp2 = ref<any>({});
    const onChangeNpwp2 = async (value: any) => {
      infoDataNpwp2.value = {};
      if (value) {
        displayInfoNpwp2.value = true;
        loadingNpwp2.value = true;
        if( value.length >= 15 && value.length <= 16 ){
          infoDataNpwp2.value = await checkNpwp(value);

          if(infoDataNpwp2.value != 400){
            props.formData.email_pimpinan = infoDataNpwp2.value.data.email;
            props.formData.telepon_pimpinan = infoDataNpwp2.value.data.telp;
            props.formData.nama_pimpinan = infoDataNpwp2.value.data.nama
            props.formData.alamat_pimpinan = {
              jalan : infoDataNpwp2.value.data.alamat,
              kelurahan : infoDataNpwp2.value.data.kelurahan,
              kecamatan : infoDataNpwp2.value.data.kecamatan,
              kabkot : infoDataNpwp2.value.data.kabkot,
              provinsi : infoDataNpwp2.value.data.provinsi
            }
          }
          else{
            infoDataNpwp2.value = {
              data: {},
              message: 'Data NPWP tidak di temukan'
            }
            // props.formData.npwp_pimpinan = 'not-found-pimpinan'
            displayInfoNpwp2.value = false;
          }
          loadingNpwp2.value = false;
        }
        else{
          
          infoDataNpwp2.value = {
              data: {},
              message: 'Data NPWP harus 15 atau 16 digit'
          }
          displayInfoNpwp2.value = false;
          loadingNpwp2.value = false;
        }
      } else {
        displayInfoNpwp2.value = false;
      };
    };
    /* NPWP 3 */
    const loadingNpwp3 = ref(false);
    const displayInfoNpwp3 = ref<Boolean>(false);
    const infoDataNpwp3 = ref<any>({});
    const onChangeNpwp3 = async (value: any) => {
      infoDataNpwp3.value = {};
      if (value) {
        displayInfoNpwp3.value = true;
        loadingNpwp3.value = true;
        if( value.length >= 15 && value.length <= 16 ){ 
          infoDataNpwp3.value = await checkNpwp(value);
          if( infoDataNpwp3.value != 400){
            props.formData.email_pj = infoDataNpwp3.value.data?.email;
            props.formData.telepon_pj = infoDataNpwp3.value.data?.telp;
            props.formData.nama_pj = infoDataNpwp3.value.data?.nama
            props.formData.alamat_pj = {
              jalan : infoDataNpwp3.value.data?.alamat,
              kelurahan : infoDataNpwp3.value.data?.kelurahan,
              kecamatan : infoDataNpwp3.value.data?.kecamatan,
              kabkot : infoDataNpwp3.value.data?.kabkot,
              provinsi : infoDataNpwp3.value.data?.provinsi
            }
          }
          else{
            infoDataNpwp3.value = {
              data: {},
              message: 'Data NPWP tidak di temukan'
            }
            // props.formData.npwp_pj = 'not-found-pj'
            displayInfoNpwp3.value = false
          }
          loadingNpwp3.value = false;
        }
        // safasf
        else{
          infoDataNpwp3.value = {
              data: {},
              message: 'Data NPWP harus 15 atau 16 digit'
          }
          loadingNpwp3.value = false;
          displayInfoNpwp3.value = false
        }
      } else {
        displayInfoNpwp3.value = false;
      };
    };
    const dummDataNpwp = [
      {
        npwp: '12345',
        nama: 'PT Banjkorp Aplikasi Sejahtera',
        email: 'info@banjkorp.com',
        telepon: '085640937357',
        alamat: 'Jalan Gombel Lama No 105 RT02/RW05 Semarang',
        kota: 'Semarang',
        kecamatan: 'Banyumanik',
        kelurahan: 'Tinjomoyo',
      },
      {
        npwp: '54321',
        nama: 'Aldy Hernawan',
        email: 'aldy@banjkorp.com',
        telepon: '08768889199109',
        alamat: 'Jalan Gombel Lama No 105 RT02/RW05 Semarang',
        kota: 'Semarang',
        kecamatan: 'Banyumanik',
        kelurahan: 'Tinjomoyo',
      },
      {
        npwp: '98765',
        nama: 'Bambang',
        email: 'pj@banjkorp.com',
        telepon: '0854678888112',
        alamat: 'Jalan Gombel Lama No 105 RT02/RW05 Semarang',
        kota: 'Semarang',
        kecamatan: 'Banyumanik',
        kelurahan: 'Tinjomoyo',
      },
    ];
    const checkNpwp = (npwp: any) => {
      // console.log(npwp)
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // 907351191036000
          ApiService.post('/referensi/get-npwp', { npwp: npwp }).then((resp) => {
            // console.log(resp.data)
            let resApi = {};
              if (resp.status === 200) {
                if(resp.data.success === false){
                  resApi = {
                    data: {},
                    message: 'Data NPWP Tidak Ditemukan'
                  }
                }
                else{
                  resApi = {
                    data: resp.data.data,
                    message: 'Data NPWP Ditemukan'
                  };
                }
              } else {
                resApi = {
                  data: {},
                  message: 'Data NPWP Tidak Ditemukan'
                }
              }
            resolve(resApi); // Resolve the promise after 2000ms
          }).catch((error) => {
                  resolve(400);
                  // Swal.fire({
                  //   title: "<strong><u>Error Message</u></strong>",
                  //   icon: "error",
                  //   html: `
                  //    <label>`+ error.response.data.message+`</label>
                  //   `,
                  //  });
                });
        }, 500);
      });
    };
    return {
      onChangeNpwp1,
      loadingNpwp1,
      displayInfoNpwp1,
      infoDataNpwp1,
      form_npwp_body_1,

      onChangeNpwp2,
      loadingNpwp2,
      displayInfoNpwp2,
      infoDataNpwp2,
      form_npwp_body_2,

      onChangeNpwp3,
      loadingNpwp3,
      displayInfoNpwp3,
      infoDataNpwp3,
      form_npwp_body_3
    };
  }
});
</script>