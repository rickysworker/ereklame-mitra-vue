<template>
  <!--begin::Timeline item-->
  <div v-if="penyampaianDokumenStatus">
    <div v-if="status && !statusDone" class="flex-warp">
      <el-button color="#1B84FF" :loading="false"  @click="dialogFormUpload = true">
        <span class="fw-bolder me-2">Ikuti Paket</span><i class="bi bi-bookmark-plus-fill fs-4 text-white"></i>
      </el-button>
    </div>
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Pembukaan Paket
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Paket Telah Di ikuti
      &nbsp;<i class="bi bi-patch-check-fill fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-if="verifDokKualifStatus">
    <div v-if="status && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 ">Verifikasi Dokumen berlangsung
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Verifikasi Dokumen
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Verifikasi Dokumen Selesai
      &nbsp;<i class="bi bi-patch-check-fill fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="pengumumanVerifikasiStatus" >
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Periode Pengumuman
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status  && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 "> Pengumuman Sedang Berlangsung
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Pengumuman Verifikasi Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="AanWijzingStatus">
    
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Aanwijzing
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status  && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 ">Informasi Aanwijzing
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Aanwijzing Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="peninjauanKondisiStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Peninjauan Kondisi
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status  && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 ">Peninjauan Kondisi Berlangsung
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Peninjauan Kondisi Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="jaminanPenawaranStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Pembayaran Uang Jaminan
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status  && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 ">Tahap Pembayaran Uang Jaminan Berlangsung
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Tahap Pembayaran Uang Jaminan Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-if="verifPembayaranJaminanStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Verifikasi Uang Jaminan
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 ">Tahap Verifikasi Uang Jaminan berlangsung
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Tahap Verifikasi Uang Jaminan Selesai
      &nbsp;<i class="bi bi-patch-check-fill fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="pengumumanPenawaranStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
        <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Pengumuman Penawaran
          &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
        </span>
    </div>
    <div v-if="status  && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 ">Tahap Pengumuman Penawaran Berlangsung
      &nbsp;<i class="bi bi-info-circle-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Tahap Pengumuman Penawaran Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="pengembalianUangJaminanPenawaranStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
        <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Pengembalian Uang Jaminan
          &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
        </span>
    </div>
    <div v-if="status  && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 "> Tahap Pengembalian Uang Jaminan Berlangsung
      &nbsp;<i class="bi bi-info-circle-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 "> Tahap Pengembalian Uang Jaminan Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="penawaranStatus">   
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
        <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Dokumen Penawaran
          &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
        </span>
    </div>
    <div v-if="status  && !statusDone">
        <span class="badge badge-light-primary fs-7 p-2 ">Tahap Dokumen Penawaran Berlangsung
          &nbsp;<i class="bi bi-send-fill fs-8 text-primary"></i>
        </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Tahap Dokumen Penawaran Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-if="verifPenawaranStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Verifikasi Dokumen Penawaran
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 ">Tahap Verifikasi Dokumen Penawaran berlangsung
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Tahap Verifikasi Dokumen Penawaran Selesai
      &nbsp;<i class="bi bi-patch-check-fill fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="pengumumanPemenangStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )"> 
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Pengumuman & Penetapan Pemenang
        &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status  && !statusDone">
        <span class="badge badge-light-primary fs-7 p-2 ">Pengumuman & Penetapan Pemenang Berlangsung
          &nbsp;<i class="bi bi-send-fill fs-8 text-primary"></i>
        </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Pengumuman & Penetapan Pemenang Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="pengembalianUangJaminanStatus" >
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Pengembalian Uang Jaminan
        &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status  && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 "> Tahap Pengembalian Uang Jaminan Berlangsung
      &nbsp;<i class="bi bi-info-circle-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 "> Tahap Pengembalian Uang Jaminan Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="pelunasanStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )"> 
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Pembayaran Uang Pelunasan
        &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status  && !statusDone">
      
      <span class="badge badge-light-primary fs-7 p-2 ">Tahap Pembayaran Uang Pelunasan Berlangsung
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Tahap Pembayaran Uang Pelunasan Telah Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-if="verifPelunasanStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )">
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Tahap Verifikasi Uang Pelunasan
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status && !statusDone">
      <span class="badge badge-light-primary fs-7 p-2 ">Tahap Verifikasi Uang Pelunasan berlangsung
      &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary"></i>
      </span>
    </div>
    <div v-if="status && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Tahap Verifikasi Uang Pelunasan Selesai
      &nbsp;<i class="bi bi-patch-check-fill fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="PKSStatus">
    <div v-if="(!status && !statusDone ) || (!status && statusDone )"> 
      <span class="badge badge-light-info fs-7 p-2 ">Menunggu Penandatanganan PKS
        &nbsp;<i class="bi bi-hourglass-split fs-8 text-info"></i>
      </span>
    </div>
    <div v-if="status  && !statusDone" class="d-flex flex-warp">
      <span class="badge badge-light-primary fs-7 p-2 ">Penandatanganan PKS berlangsung
        &nbsp;<i class="bi bi-hourglass-split fs-8 text-primary "></i>
      </span>
    </div>
    <div v-if="status  && statusDone">
      <span class="badge badge-light-success fs-7 p-2 ">Penandatanganan PKS Selesai
      &nbsp;<i class="bi bi-envelope fs-8 text-success"></i>
      </span>
    </div>
  </div>
  <div v-else-if="rejectedStatus">
      <span class="badge badge-light-danger fs-7 p-2 ">Tidak Lolos
        &nbsp;<i class="bi bi-x-circle-fill fs-8 text-danger"></i>
      </span>
  </div>
  

  <!-- Modal Penyampaian Dokumen -->
  <el-dialog v-model="dialogFormUpload"  title="Formulir Persyaratan Dokumen" class="fw-bolder" top="7vh" width="80%" :close-on-click-modal=false >
      <div class="mb-2">
        <span >Download Formulir : </span>
      </div>
      <div class="d-flex flex-row flex-wrap justify-content-between overflow-auto mb-5">
        <div>
          <a :href="getAssetPath('media/file/FORMULIR PERSYARATAN ADMINISTRASI PESERTA.docx')" class="text-primary" :loading="false" size="large"  style="text-decoration: underline;" download>Formulir Persyaratan Administrasi &nbsp;<i class="bi bi-download fs-4 text-primary"></i>
          </a>  
        </div>
        <div>
          <a :href="getAssetPath('media/file/SURAT PERNYATAAN PESERTA.docx')"  class="text-primary" :loading="false" size="large"  style="text-decoration: underline;">Formulir Pernyataan Peserta &nbsp;<i class="bi bi-download fs-4 text-primary"></i>
          </a>  
          </div>
      </div>
      <div class="separator border-dark mb-5"></div>
      <div class="mb-2">
        <span>Upload Dokumen : </span>
      </div>

      <el-form ref="refFormBiro" :model="formUploadBiro"  v-if="formDataUser.jenis_penyelenggara === 'biro-reklame'" :validation-schema="checkdataBiro">
        <div class="p-5">
          <!-- Biro -->
          <Field v-model="formUploadBiro.uploadPesyaratanAdministrasi" name="uploadPesyaratanAdministrasi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label1" labelValue="persyaratan_administrasi" :file-acceptable="'application/pdf'"  @uploadSingleFile="setFormUploadPernyataan">
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadAktaPendirian" name="uploadAktaPendirian" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label2"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" labelValue="no_akta_pendirian"  @uploadSingleFile="setUploadaktaPendirian">
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadNomorIndukBerusaha" name="uploadNomorIndukBerusaha" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label3"
                :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" labelValue="no_induk_usaha"   @uploadSingleFile="setUploadNIB" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadNomorPokokWajibPajak" name="uploadNomorPokokWajibPajak" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label4"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  labelValue="no_npwp"   @uploadSingleFile="setUploadNPWP" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadIzinPelakuTeknisBangunan" name="uploadIzinPelakuTeknisBangunan" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label5"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" labelValue="IPTB"   @uploadSingleFile="setUploadIPTB" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadSuratIzinUsahaKonstruksi" name="uploadSuratIzinUsahaKonstruksi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label6"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  labelValue="SIUJK"  @uploadSingleFile="setUploadSIUJK">
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadNomorPokokWajibPajakReklameDaerah" name="uploadNomorPokokWajibPajakReklameDaerah" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label7"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" labelValue="NPWPD" @uploadSingleFile="setUploadNPWPD"  >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadRekeningAtasNamaPerusahaan" name="uploadRekeningAtasNamaPerusahaan" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label8"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"   labelValue="rekening_usaha"   @uploadSingleFile="setUploadRekeningPerusahaan">
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadBiro.uploadPernyataanPeserta" name="uploadPernyataanPeserta" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelBiro.label9" labelValue="pernyataan_peserta" :file-acceptable="'application/pdf'"  @uploadSingleFile="setUploadPernyataanPeserta">
                </UploadSingleFile>
          </Field>
        </div>
      </el-form>

      <el-form v-if="formDataUser.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.jenis_entitas === 'personal'">
        <div class="p-5">
          <!-- 'pemilik-reklame - personal' -->
          <Field v-model="formUploadPersonal.uploadPesyaratanAdministrasi" name="uploadPesyaratanAdministrasi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label1"  labelValue="persyaratan_administrasi"  :file-acceptable="'application/pdf'"  @uploadSingleFile="setFormUploadPernyataan">
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadKTP" name="uploadKTP" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label2"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" labelValue="ktp" @uploadSingleFile="setUploadKTP" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadSuratKuasa" name="uploadSuratKuasa" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label3"
                :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  labelValue="surat_kuasa"  @uploadSingleFile="setUploadSuratKuasa" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadIzinPelakuTeknisBangunan" name="uploadIzinPelakuTeknisBangunan" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label4"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"   labelValue="IPTB" @uploadSingleFile="setUploadIPTB"  >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadSuratIzinUsahaKonstruksi" name="uploadSuratIzinUsahaKonstruksi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label5"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  labelValue="SIUJK" @uploadSingleFile="setUploadSIUJK" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadPersonal.uploadPernyataanPeserta" name="uploadPernyataanPeserta" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelPersonal.label6"
                    :file-acceptable="'application/pdf'" labelValue="pernyataan_peserta" @uploadSingleFile="setUploadPernyataanPeserta" >
                </UploadSingleFile>
          </Field>
        </div>
      </el-form>

      <el-form :model="formUploadCorporate"  v-if="formDataUser.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.jenis_entitas === 'corporate'">
        <div class="p-5">
          <!-- 'pemilik-reklame - corporate' -->
          <Field v-model="formUploadCorporate.uploadPesyaratanAdministrasi" name="uploadPesyaratanAdministrasi" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label1" labelValue="persyaratan_administrasi" :file-acceptable="'application/pdf'" @uploadSingleFile="setFormUploadPernyataan"  >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadAktaPendirian" name="uploadAktaPendirian" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label2"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" labelValue="no_akta_pendirian"   @uploadSingleFile="setUploadaktaPendirian">
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadNomorIndukBerusaha" name="uploadNomorIndukBerusaha" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label3"
                :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'" labelValue="no_induk_usaha" @uploadSingleFile="setUploadNIB"  >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadNomorPokokWajibPajak" name="uploadNomorPokokWajibPajak" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label4"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  labelValue="no_npwp" @uploadSingleFile="setUploadNPWP"  >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadKTP" name="uploadKTP" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label5"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  labelValue="ktp" @uploadSingleFile="setUploadKTP" >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadSuratKuasa" name="uploadSuratKuasa" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label6"
                    :file-acceptable="'application/pdf,image/jpg, image/jpeg, image/png,'"  labelValue="surat_kuasa" @uploadSingleFile="setUploadSuratKuasa"   >
                </UploadSingleFile>
          </Field>
          <div class="separator border-secondary my-2"></div>
          <Field v-model="formUploadCorporate.uploadPernyataanPeserta" name="uploadPernyataanPeserta" v-slot="{ value, field, errorMessage }">
                <UploadSingleFile v-bind="field" :model-value="value" :object="value" :label="labelCorporate.label7"
                    :file-acceptable="'application/pdf'" labelValue="pernyataan_peserta"  @uploadSingleFile="setUploadPernyataanPeserta" >
                </UploadSingleFile>
          </Field>
        </div>
      </el-form>
      <!-- <pre>{{ formUploadBiro }} </pre> -->
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormUpload = false">Cancel</el-button>
        <el-button type="primary" @click="submitFormUpload">
          Confirm
        </el-button>
      </div>
    </template>
  </el-dialog>
  <!-- End Modal Penyampaian Dokumen -->
  <!--end::Timeline item-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, onMounted, watch } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { ElNotification } from "element-plus";
import UploadSingleFile from "@/components/base/UploadSingleFile.vue";
import * as Yup from "yup";
import ApiService from "@/core/services/ApiService";
import { useRouter, useRoute } from 'vue-router';
import Swal from "sweetalert2";

export default defineComponent({
  name: "status Item",
  components: {
    UploadSingleFile,
    Field
  },
  props: {
        objectValue: String,
        current_timeline: { type: Object || null, required: false },
        formUser :  { type: Object || null, required: false },
        id :  { type: String , required: false }
    },
    emit: ['statusItem'],
  setup(props, { emit }) {
    let timelines_process = ref<any>()
    const router = useRouter();
    const idPaket = ref<any>(router.currentRoute.value.params.id)
    const formDataUser = ref<any>(props.formUser)
    const dialogFormUpload = ref(false)
    const status = ref<any>()
    const statusDone = ref<any>()
    const penyampaianDokumenStatus = ref(false)
    const verifDokKualifStatus = ref(false)
    const pengumumanVerifikasiStatus = ref(false)
    const AanWijzingStatus = ref(false)
    const peninjauanKondisiStatus = ref(false)
    const jaminanPenawaranStatus = ref(false)
    const verifPembayaranJaminanStatus = ref(false)
    const pengumumanPenawaranStatus = ref(false)
    const pengembalianUangJaminanPenawaranStatus = ref(false)
    const penawaranStatus = ref(false)
    const verifPenawaranStatus = ref(false)
    const pengumumanPemenangStatus = ref(false)
    const pengembalianUangJaminanStatus = ref(false)
    const pelunasanStatus = ref(false)
    const verifPelunasanStatus = ref(false)
    const PKSStatus = ref(false)
    const acceptedStatus = ref(false)
    const rejectedStatus = ref(false)
    const dataNotSuccess = ref(false)
    const checkdataBiro = Yup.object().shape({
      formPernyataanPeserta: Yup.string().nullable().required('Form Pernyataan Peserta Harap di isi'),
      formRekeningAtasNamaPerusahaan: Yup.string().nullable().required('Form Rekening Harap di isi'),
      formNomorPokokWajibPajakReklameDaerah: Yup.string().nullable().required('Form NPWPRD Harap di isi'),
      formSuratIzinUsahaKonstruksi: Yup.string().nullable().required('Form SIUK Harap di isi'),
      formIzinPelakuTeknisBangunan: Yup.string().nullable().required('Form IPTB Harap di isi'),
      formNomorPokokWajibPajak: Yup.string().nullable().required('Form NPWP Harap di isi'),
      formNomorIndukBerusaha: Yup.string().nullable().required('Form NIB Harap di isi'),
      formAktaPendirian: Yup.string().nullable().required('Form Akta Pendirian Harap di isi'),
      formPersyaratanAdminstrasi: Yup.string().nullable().required('Form Persyaratan Administrasi tidak boleh kosong'),
    });

    const checkdataPersonal = Yup.object().shape({
      formPernyataanPeserta: Yup.string().nullable().required('Form Pernyataan Peserta Harap di isi'),
      formSuratIzinUsahaKonstruksi: Yup.string().nullable().required('Form SIUK Harap di isi'),
      formIzinPelakuTeknisBangunan: Yup.string().nullable().required('Form IPTB Harap di isi'),
      formSuratKuasa: Yup.string().nullable().required('Form Surat Kuasa Harap di isi'),
      formKTP: Yup.string().nullable().required('Form KTP / SIM / Paspor Harap di isi'),
      formPersyaratanAdminstrasi: Yup.string().nullable().required("Form Persyaratan Administrasi tidak boleh kosong"),
    });

    const checkdataCorporate = Yup.object().shape({

      formPernyataanPeserta: Yup.string().nullable().required('Form Pernyataan Peserta Harap di isi'),
      formNomorPokokWajibPajak: Yup.string().nullable().required('Form NPWP Harap di isi'),
      formNomorIndukBerusaha: Yup.string().nullable().required('Form NIB Harap di isi'),
      formSuratKuasa: Yup.string().nullable().required('Form Surat Kuasa Harap di isi'),
      formKTP: Yup.string().nullable().required('Form KTP / SIM / Paspor Harap di isi'),
      formAktaPendirian: Yup.string().nullable().required('Form Akta Pendirian Harap di isi'),
      formPersyaratanAdminstrasi: Yup.string().nullable().required('Form Persyaratan Administrasi tidak boleh kosong'),
    });

    onMounted(() => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        // formUploadBiro.value.formPersyaratanAdminstrasi = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        // formUploadPersonal.value.formPersyaratanAdminstrasi = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        // formUploadCorporate.value.formPersyaratanAdminstrasi = data
      }
      
    })

    const labelBiro = ref<any>({
      label1: '1. Form Persyaratan Administrasi',
      label2: '2. Akta Pendirian',
      label3: '3. Nomor Induk Berusaha (NIB)',
      label4: '4. Nomor Pokok Wajib Pajak (NPWP)',
      label5: '5. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',
      label6: '6. Surat Izin Usaha Jasa Konstruksi (SIUJK)',
      label7: '7. Nomor Pokok Wajib Pajak Reklame Daerah (NPWPD)',
      label8: '8. Rekening Atas Nama Perusahaan',
      label9: '9. Surat Pernyataan Peserta',
    })
    const getIntiateBiro = () => ({
      uploadPesyaratanAdministrasi: {},
      uploadAktaPendirian: {},
      uploadNomorIndukBerusaha: {},
      uploadNomorPokokWajibPajak: {},
      uploadIzinPelakuTeknisBangunan: {},
      uploadSuratIzinUsahaKonstruksi: {},
      uploadNomorPokokWajibPajakReklameDaerah: {},
      uploadRekeningAtasNamaPerusahaan: {},
      uploadPernyataanPeserta:{},
      formPersyaratanAdminstrasi:'',
      formAktaPendirian:'',
      formNomorIndukBerusaha: '',
      formNomorPokokWajibPajak: '',
      formIzinPelakuTeknisBangunan: '',
      formSuratIzinUsahaKonstruksi: '',
      formNomorPokokWajibPajakReklameDaerah: '',
      formRekeningAtasNamaPerusahaan: '',
      formPernyataanPeserta:'',
    });
    const formUploadBiro = ref(getIntiateBiro())

    const labelPersonal = ref<any>({
      label1: '1. Form Persyaratan Administrasi',
      label2: '2. KTP/SIM/PASPOR atau yang dikuasakan',
      label3: '3. Surat kuasa pengurusan - jika dikuasakan',
      label4: '4. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',
      label5: '5. Surat Izin Usaha Jasa Konstruksi (SIUJK)',
      label6: '6. Surat Pernyataan Peserta',
    })

    const getIntiatePersonal = () => ({
      uploadPesyaratanAdministrasi: {},
      uploadKTP: {},
      uploadSuratKuasa: {},
      uploadIzinPelakuTeknisBangunan: {},
      uploadSuratIzinUsahaKonstruksi: {},
      uploadPernyataanPeserta:{},
      formPersyaratanAdminstrasi:'',
      formKTP: '',
      formSuratKuasa: '',
      formIzinPelakuTeknisBangunan: '',
      formSuratIzinUsahaKonstruksi: '',
      formPernyataanPeserta:'',
    });
    const formUploadPersonal = ref(getIntiatePersonal())

    const resetformUploadPersonal = () => {
      formUploadPersonal.value = getIntiatePersonal()
      // console.log(formUploadPersonal)
    }
    const resetformUploadBiro = () => {
      formUploadBiro.value = getIntiateBiro()
      // console.log(formUploadPersonal)
    }


    const setFormUploadPernyataan = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formPersyaratanAdminstrasi = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formPersyaratanAdminstrasi = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formPersyaratanAdminstrasi = data
      }
      
      // console.log(formUploadPersonal.value)
    };
    const setUploadaktaPendirian = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formAktaPendirian = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formAktaPendirian = data
      }
    };
    const setUploadNIB = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formNomorIndukBerusaha = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formNomorIndukBerusaha = data
      }
    };
    const setUploadNPWP= (data) => {
        // console.log(formDataUser.value.jenis_entitas)
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formNomorPokokWajibPajak = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formNomorPokokWajibPajak = data
      }
    };
    const setUploadIPTB= (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formIzinPelakuTeknisBangunan = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formIzinPelakuTeknisBangunan = data
      }
    };
    const setUploadSIUJK = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formSuratIzinUsahaKonstruksi = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formSuratIzinUsahaKonstruksi = data
      }
    };
    const setUploadNPWPD = (data) => {
      formUploadBiro.value.formNomorPokokWajibPajakReklameDaerah = data
    };
    const setUploadRekeningPerusahaan = (data) => {
      formUploadBiro.value.formRekeningAtasNamaPerusahaan = data
    };
    const setUploadPernyataanPeserta = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
        formUploadBiro.value.formPernyataanPeserta = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formPernyataanPeserta = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formPernyataanPeserta = data
      }
    };

    const setUploadKTP = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formKTP = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formKTP = data
      }
    };
    const setUploadSuratKuasa = (data) => {
      if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){
        formUploadPersonal.value.formSuratKuasa = data
      }
      else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
        formUploadCorporate.value.formSuratKuasa = data
      }
    };
    const labelCorporate = ref<any>({
      label1: '1. Form Persyaratan Administrasi',
      label2: '2. Akta Pendirian',
      label3: '3. Nomor Induk Berusaha (NIB)',
      label4: '4. Nomor Pokok Wajib Pajak (NPWP)',
      label5: '5. Identitas diri Direksi (KTP/SIM/PASPOR) / yang dikuasakan',
      label6: '6. Surat kuasa jika dikuasakan',
      label7: '7. Surat Pernyataan Peserta',
    })

    const getIntiateCorporate = () => ({
      uploadPesyaratanAdministrasi: {},
      uploadAktaPendirian: {},
      uploadNomorIndukBerusaha: {},
      uploadNomorPokokWajibPajak: {},
      uploadKTP: {},
      uploadSuratKuasa: {},
      uploadPernyataanPeserta:{},
      formPersyaratanAdminstrasi:'',
      formAktaPendirian: '',
      formNomorIndukBerusaha: '',
      formNomorPokokWajibPajak: '',
      formKTP: '',
      formSuratKuasa: '',
      formPernyataanPeserta:'',
    });
    const formUploadCorporate = ref(getIntiateCorporate())

    const resetformUploadCorporate = () => {
      formUploadCorporate.value = getIntiateCorporate()
      // console.log(formUploadPersonal)
    }

    const submitFormUpload = () => {  
      Swal.fire({
        title: "<strong>Daftar Paket</strong>",
        icon: "info",
        html: `
          Apakah anda yakin melakukan pendaftaran pada paket ini? 
        `,
        // showCloseButton: true,
        showCancelButton: true,
        allowOutsideClick: false,
        focusConfirm: false,
        confirmButtonText: `
          <i class="fa fa-thumbs-up"></i> Yes
        `,
        confirmButtonAriaLabel: "Thumbs up, great!",
        cancelButtonText: `
          <i class="fa fa-times"></i> No
        `,
        cancelButtonAriaLabel: "Thumbs down"
      }).then((result) => {
        if (result.isConfirmed) {
          if(formDataUser.value.jenis_penyelenggara === 'biro-reklame'){
            
            checkdataBiro.validate(formUploadBiro.value).then(async(result) => {
              // console.log(result)
              if (result) {
                const files = {
                    formPersyaratanAdminstrasi:formUploadBiro.value.formPersyaratanAdminstrasi,
                    formAktaPendirian:formUploadBiro.value.formAktaPendirian,
                    formNomorIndukBerusaha: formUploadBiro.value.formNomorIndukBerusaha,
                    formNomorPokokWajibPajak: formUploadBiro.value.formNomorPokokWajibPajak,
                    formIzinPelakuTeknisBangunan: formUploadBiro.value.formIzinPelakuTeknisBangunan,
                    formSuratIzinUsahaKonstruksi: formUploadBiro.value.formSuratIzinUsahaKonstruksi,
                    formNomorPokokWajibPajakReklameDaerah: formUploadBiro.value.formNomorPokokWajibPajakReklameDaerah,
                    formRekeningAtasNamaPerusahaan: formUploadBiro.value.formRekeningAtasNamaPerusahaan,
                    formPernyataanPeserta:formUploadBiro.value.formPernyataanPeserta,
                }
                const dataID = ref<any>({id:props.id,jenis_penyelenggara:formDataUser.value.jenis_penyelenggara})
                ApiService.post("mitra/penyampaian-dokumen/confirm", {paket_id:idPaket.value})
                    .then((response) => {
                      ElNotification({ title: 'Success', message: 'Anda berhasil mendaftar paket ini!', type: 'success', duration: 1500, })
                      setTimeout(() => {
                        dataID.value = response.data.data;
                        window.location.reload()
                      },2500);  
                        // router.push({
                        //     path: `paket-reklame/show/${response.data.data.id}/`,
                        // })
                    }).catch((err) => {
                        ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
                });
                resetformUploadBiro()
                // ElNotification({ title: 'Sukses', message: 'Sukses upload dan mengikuti paket', type: 'success', duration: 2500, })
                dialogFormUpload.value = false
              } else {
                  ElNotification({ title: 'Error', message: 'Gagal mengikuti paket', type: 'error', duration: 2500, })
              }
            }).catch((err) => {
              // console.log(err)
              ElNotification({ title: 'Error', message: err, type: 'error', duration: 2500, })
            });
            // // checkdataBiro
          }
          else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'personal'){

            checkdataPersonal.validate(formUploadPersonal.value).then(async(result) => {
              if (result) {
                const files = {
                    formPersyaratanAdminstrasi:formUploadPersonal.value.formPersyaratanAdminstrasi,
                    formKTP: formUploadPersonal.value.formKTP,
                    formSuratKuasa: formUploadPersonal.value.formSuratKuasa,
                    formIzinPelakuTeknisBangunan: formUploadPersonal.value.formIzinPelakuTeknisBangunan,
                    formSuratIzinUsahaKonstruksi: formUploadPersonal.value.formSuratIzinUsahaKonstruksi,
                    formPernyataanPeserta:formUploadPersonal.value.formPernyataanPeserta,
                }
                
                const dataID = ref<any>({id:props.id,jenis_penyelenggara:formDataUser.value.jenis_penyelenggara,jenis_entitas:formDataUser.value.jenis_entitas})
                ApiService.post("mitra/penyampaian-dokumen/confirm", {paket_id:idPaket.value})
                    .then((response) => {
                      ElNotification({ title: 'Success', message: 'Anda berhasil mendaftar paket ini!', type: 'success', duration: 1500, })
                      
                      setTimeout(() => {
                        dataID.value = response.data.data;
                        window.location.reload()
                      },2500);  
                        // router.push({
                        //     path: `paket-reklame/show/${response.data.data.id}/`,
                        // })
                    }).catch((err) => {
                        ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
                });
                resetformUploadPersonal()
                // ElNotification({ title: 'Sukses', message: 'Sukses upload dan mengikuti paket', type: 'success', duration: 2500, })
                dialogFormUpload.value = false
              } else {
                console.log(result)
                ElNotification({ title: 'Error', message: 'Gagal mengikuti paket', type: 'error', duration: 2500, })
              }
            }).catch((err) => {
              ElNotification({ title: 'Error', message: err, type: 'error', duration: 2500, })
            });
          }
          else if(formDataUser.value.jenis_penyelenggara === 'pemilik-reklame' && formDataUser.value.jenis_entitas === 'corporate'){
            checkdataCorporate.validate(formUploadCorporate.value).then(async(result) => {
              // console.log(result)
              if (result) {
                const files = {
                    formPersyaratanAdminstrasi:formUploadCorporate.value.formPersyaratanAdminstrasi,
                    formAktaPendirian: formUploadCorporate.value.formAktaPendirian,
                    formNomorIndukBerusaha: formUploadCorporate.value.formNomorIndukBerusaha,
                    formNomorPokokWajibPajak: formUploadCorporate.value.formNomorPokokWajibPajak,
                    formKTP: formUploadCorporate.value.formKTP,
                    formSuratKuasa: formUploadCorporate.value.formSuratKuasa,
                    formPernyataanPeserta:formUploadCorporate.value.formPernyataanPeserta,
                }
                
                const dataID = ref<any>({id:props.id,jenis_penyelenggara:formDataUser.value.jenis_penyelenggara,jenis_entitas:formDataUser.value.jenis_entitas})
                ApiService.post("mitra/penyampaian-dokumen/confirm", {paket_id:idPaket.value})
                    .then((response) => {
                      ElNotification({ title: 'Success', message: 'Anda berhasil mendaftar paket ini!', type: 'success', duration: 1500, })
                      
                      setTimeout(() => {
                        dataID.value = response.data.data;
                        window.location.reload()
                      },2500);  
                        // router.push({
                        //     path: `paket-reklame/show/${response.data.data.id}/`,
                        // })
                    }).catch((err) => {
                        ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
                });
                resetformUploadCorporate()
                // ElNotification({ title: 'Sukses', message: 'Sukses upload dan mengikuti paket', type: 'success', duration: 2500, })
                dialogFormUpload.value = false
              } else {
                ElNotification({ title: 'Error', message: 'Gagal mengikuti paket', type: 'error', duration: 2500, })
              }
            }).catch((err) => {
              // console.log(err)
              ElNotification({ title: 'Error', message: err, type: 'error', duration: 2500, })
            });
          }
        } else if (result.isDenied) {
          Swal.fire('Changes are not saved', '', 'info')
        }
      })

    };


  watch(
      () => props.current_timeline,
      (nD, oD) => {
        let data = props.current_timeline ? props.current_timeline : {}
        formDataUser.value = props.formUser ? props.formUser : {}
        if(data){
          status.value = false
          statusDone.value = false
          timelines_process.value = data
          let today = new Date()
          let tanggal_awal = data ? new Date(data.start_date) : null
          let kode = data.code ? data.code : data.kode ? data.kode : ''
          
          let statusTL = data.label_status ? data.label_status : data.status_mitra_timeline ? data.status_mitra_timeline : ''
          if (statusTL === 'wait') {
              status.value = false;
          } 
          else {
              status.value = true;
          }
          if (statusTL === 'done') {
              statusDone.value = true;
          } 
          else {
              statusDone.value = false;
          }
          if(statusTL === 'fail'){
            penyampaianDokumenStatus.value = false
            pengumumanVerifikasiStatus.value = false
            verifDokKualifStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = true
          }
          if(kode === 'penyampaian-dok-persyaratan' && statusTL !== 'fail'){
              penyampaianDokumenStatus.value = true
              pengumumanVerifikasiStatus.value = false
              verifDokKualifStatus.value = false
              AanWijzingStatus.value = false
              peninjauanKondisiStatus.value = false
              jaminanPenawaranStatus.value = false
              verifPembayaranJaminanStatus.value = false
              pengumumanPenawaranStatus.value = false
              penawaranStatus.value = false
              verifPenawaranStatus.value = false
              pengumumanPemenangStatus.value = false
              pengembalianUangJaminanPenawaranStatus.value = false
              pengembalianUangJaminanStatus.value = false
              pelunasanStatus.value = false
              PKSStatus.value = false
              acceptedStatus.value = false
              rejectedStatus.value = false
          }
          else if(kode === 'verif-dok-persyaratan' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = true
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'pengumuman-dok-persyaratan' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = true
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'aanwijzing' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            pengumumanVerifikasiStatus.value = false
            verifDokKualifStatus.value = false
            AanWijzingStatus.value = true
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'tinjau-kondisi-existing' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = true
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'pembayaran-jaminan' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = true
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'verif-pembayaran-jaminan' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = true
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'pengumuman-mitra-tahap-penawaran' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = true
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'pengembalian-jaminan' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = true
            pengembalianUangJaminanStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'submit-dokumen-penawaran' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = true
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'open-dokumen-penawaran' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = true
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'pengembalian-jaminan-penawaran' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value =true
            pelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'penetapan-mitra-pemenang' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = true
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'pelunasan' && statusTL !== 'fail'){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pelunasanStatus.value = true
            verifPelunasanStatus.value = false
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'verif-pembayaran-pelunasan' && statusTL !== 'fail'){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = true
            PKSStatus.value = false
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
          else if(kode === 'penandatanganan-pks' && statusTL !== 'fail' ){
            penyampaianDokumenStatus.value = false
            verifDokKualifStatus.value = false
            pengumumanVerifikasiStatus.value = false
            AanWijzingStatus.value = false
            peninjauanKondisiStatus.value = false
            jaminanPenawaranStatus.value = false
            verifPembayaranJaminanStatus.value = false
            pengumumanPenawaranStatus.value = false
            penawaranStatus.value = false
            verifPenawaranStatus.value = false
            pengumumanPemenangStatus.value = false
            pengembalianUangJaminanPenawaranStatus.value = false
            pengembalianUangJaminanStatus.value = false
            pelunasanStatus.value = false
            verifPelunasanStatus.value = false
            PKSStatus.value = true
            acceptedStatus.value = false
            rejectedStatus.value = false
          }
        }
      },
      { deep: true } // Enable deep watch
  );

    return {
      getAssetPath,
      status,
      labelBiro,
      labelPersonal,
      labelCorporate,
      formUploadBiro,
      formUploadCorporate,
      formUploadPersonal,
      formDataUser,
      checkdataBiro,
      checkdataPersonal,
      checkdataCorporate,
      
      resetformUploadBiro,
      resetformUploadPersonal,
      resetformUploadCorporate,
      submitFormUpload,
      
      dialogFormUpload,
      timelines_process,
      penyampaianDokumenStatus ,
      verifDokKualifStatus ,
      pengumumanVerifikasiStatus ,
      AanWijzingStatus ,
      peninjauanKondisiStatus ,
      jaminanPenawaranStatus ,
      pengumumanPenawaranStatus ,
      pengembalianUangJaminanPenawaranStatus,
      penawaranStatus ,
      verifPenawaranStatus,
      pengumumanPemenangStatus ,
      pelunasanStatus ,
      verifPelunasanStatus,
      PKSStatus ,
      acceptedStatus ,
      rejectedStatus ,
      statusDone,
      verifPembayaranJaminanStatus,
      pengembalianUangJaminanStatus,
      
      setFormUploadPernyataan,
      setUploadaktaPendirian,
      setUploadNIB,
      setUploadNPWP,
      setUploadPernyataanPeserta,
      setUploadIPTB,
      setUploadSIUJK,
      setUploadNPWPD,
      setUploadRekeningPerusahaan,

      setUploadKTP,
      setUploadSuratKuasa,
      
    };
  },
});
</script>
<style>
.swal2-container {
  z-index: 20000 !important;
}
</style>