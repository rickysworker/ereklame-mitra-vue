<template >

  <div v-loading="!loadall" style="min-height: 20px;" >
  <!--begin::Timeline item-->
      <div v-if="penyampaianDokumenStatus">
        <div class="overflow-auto">
          <div v-if="!status && !statusDone " class="notice d-flex bg-light-info rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-danger me-4">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/arrows/arr011.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>, 
                </h6>
                <label class="text-dark ">
                  Paket ini belum dapat di ikuti, silakan menunggu hingga pemilihan paket yang dilakukan pada tanggal 
                  <span class="text-info fw-bold pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <label class="text-dark">Pemilihan paket sudah dapat dilakukan, silakan ikuti paket dan unggah dokumen persyaratan administrasi.
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <label class="text-dark "> Paket ini telah berhasil di ikuti, mohon menunggu verifikasi pada periode selanjutnya.
                </label>
              </div>
              <el-button class='bg-primary my-1' color="#1B84FF" :loading="false" @click="popUpDialogCekDokumen = true" size="small" style="float: right;">
                <span class="fw-bolder me-2">Cek Dokumen</span><i class="bi bi-file-check-fill fs-4 text-white"></i>
              </el-button>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="verifDokKualifStatus" >
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-secondary rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg :src="getAssetPath('media/icons/duotune/general/gen007.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark  ">Silakan menunggu proses verifikasi dokumen yang akan berlangsung pada periode : 
                  <span class="text-info  pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }}</span>
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold fc-red">
                 Halo <span class="text-decoration-underline "> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark text-primary">Silakan menunggu hingga proses verifikasi dokumen selesai.
                </label>
              </div>

            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap ">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <label class="text-dark "> Tahap verifikasi dokumen kualifikasi telah selesai, Mohon menunggu tahap pengumuman verifikasi.
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="pengumumanVerifikasiStatus" >
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-secondary rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg :src="getAssetPath('media/icons/duotune/general/gen007.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark  ">Mohon menunggu periode pengumuman hasil verifikasi akan diumumkan pada tanggal : 
                  <span class="text-info  pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                </label>
              </div>
            </div>
          </div>
          <!-- <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark "> Tahap pengumuman hasil verifikasi sedang berlangsung, Silakan menunggu hingga proses selesai.
                </label>
              </div>
            </div>
          </div> -->
          <div v-if="status && statusDone || status && !statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div v-loading="loadingAanwijzing" class="d-flex flex-column flex-md-row flex-wrap flex-md-nowrap align-items-start">
              <div v-if="infoAanwijzing?.content != ''" class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                <div>Selamat Anda lolos dalam tahap verifikasi dan dapat melanjutkan ke tahap Aanwijzing.</div>
                
                <div class="card-body border rounded border-warning mb-5 mt-2" style="background-color: white;">
                  <div  v-html="infoAanwijzing?.content" ></div>
                </div>
              </div>
              <div v-else class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                <p>Selamat Anda lolos dalam tahap verifikasi dan dapat melanjutkan ke tahap Aanwijzing namun informasi Aanwijzing belum dapat di tampilkan, silahkan menunggu kembali.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="AanWijzingStatus">
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-info rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/arrows/arr011.svg')"
              />
            </span>
            <div v-loading="loadingAanwijzing" class="d-flex flex-column flex-md-row flex-wrap flex-md-nowrap align-items-start">
              <div v-if="infoAanwijzing?.content != ''" class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                <div>Selamat Anda lolos dalam tahap verifikasi dan dapat melanjutkan ke tahap Aanwijzing.</div>
                
                <div class="card-body border rounded border-warning mb-5 mt-2" style="background-color: white;">
                  <div v-html="infoAanwijzing?.content">
                  </div>
                </div>
                <span>Kegiatan ini akan segera berlangsung, dan mohon menunggu.</span>
              </div>
              <div v-else class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                <p>Kami sampaikan bahwa informasi Aanwijzing belum dapat di tampilkan, silahkan menunggu kembali.</p>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div v-loading="loadingAanwijzing" class="d-flex flex-column flex-md-row flex-wrap flex-md-nowrap align-items-start">
              <div v-if="infoAanwijzing?.content != ''" class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                
                <div class="card-body border rounded border-warning mb-5 mt-2" style="background-color: white;">
                  <div v-html="infoAanwijzing?.content">
                  </div>
                </div>
              </div>
              <div v-else class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                <p>Kami sampaikan bahwa informasi Aanwijzing belum dapat di tampilkan, silahkan menunggu kembali.</p>
              </div>
            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div v-loading="loadingKondisiExisting" class="d-flex flex-column flex-md-row flex-wrap flex-md-nowrap align-items-start">
              <div v-if="infoKondisiExisting?.content != ''" class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                <div>Selamat Anda dapat mengikuti tahap Peninjauan Kondisi Existing.</div>
                <div class="card-body border rounded border-warning mb-5 mt-2" style="background-color: white;">
                  <div v-html="infoKondisiExisting?.content"></div>
                </div>
                <div>
                  <label>Berikut rundown peninjauan kondisi existing : <a :href='infoKondisiExisting?.file_url' class="badge badge-light-primary">{{ infoKondisiExisting?.filename }}</a></label>
                </div>
              </div>
              <div v-else class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                  <p>Kami sampaikan bahwa informasi Peninjauan Kondisi Existing belum dapat di tampilkan, silahkan menunggu kembali.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="peninjauanKondisiStatus"> 
        <div class="overflow-auto">
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div v-loading="loadingKondisiExisting" class="d-flex flex-column flex-md-row flex-wrap flex-md-nowrap align-items-start">
              <div v-if="infoKondisiExisting?.content != ''" class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                
                <div class="card-body border rounded border-warning mb-5 mt-2" style="background-color: white;">
                  <div v-html="infoKondisiExisting?.content"></div>{{ infoKondisiExisting }}
                </div>
                <div>
                  <label>Berikut rundown peninjauan kondisi existing : <a :href='infoKondisiExisting?.file_url' class="badge badge-light-primary" target="_blank">{{ infoKondisiExisting?.filename }} </a></label>
                </div>
              </div>
              <div v-else class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                  <p>Kami sampaikan bahwa informasi Peninjauan Kondisi Existing belum dapat di tampilkan, silahkan menunggu kembali.</p>
              </div>
            </div>
          </div>
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-info rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/arrows/arr011.svg')"
              />
            </span>
            <div v-loading="loadingKondisiExisting" class="d-flex flex-column flex-md-row flex-wrap flex-md-nowrap align-items-start">
              <div v-if="infoKondisiExisting?.content != ''" class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                
                <div class="card-body border rounded border-warning mb-5 mt-2" style="background-color: white;">
                  <div v-html="infoKondisiExisting?.content"></div>
                </div>
                <div>
                  <label>Berikut rundown peninjauan kondisi existing : <a :href='infoKondisiExisting?.file_url' class="badge badge-light-primary">{{ infoKondisiExisting?.filename }} </a></label>
                </div>
                <span>Kegiatan ini akan segera berlangsung, dan mohon menunggu.</span>
              </div>
              <div v-else class="mb-3 mb-md-0 fw-semibold text-wrap w-100">
                <h5 class="text-dark fw-bold mb-3 mt-3">Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,</h5>
                  <p>Kami sampaikan bahwa informasi Peninjauan Kondisi Existing belum dapat di tampilkan, silahkan menunggu kembali.</p>
              </div>
            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark ">Peninjauan kondisi eksisting telah selesai, mohon menunggu tahap selanjutnya.</label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="jaminanPenawaranStatus">
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-info rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/arrows/arr011.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark ">Tahap pembayaran uang jaminan akan di lakukan pada periode : 
                  <span class="text-info  pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold mb-3 mt-3">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <!-- <p> Tahap pembayaran uang jaminan sedang berlangsung silakan isi form dibawah ini.</p> -->
                <div class="card mb-3">
                  <div class="card-body py-3 px-5 border rounded border-dashed border-primary">
                    <VForm ref="refFormJaminan" :model="formUploadJaminan" :validation-schema="checkdataJaminan">
                      <div class="row col-12 col-lg-12">
                        <div class="col-6 col-lg-6">
                            <label class=" text-dark">Nominal Batas Bawah </label>
                        </div>
                        <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                        <div class="col-5 col-lg-5">
                          <span class=" text-info text-decoration-underline"> {{nilaiBatasBawah}} </span>
                        </div>
                      </div>
                      <div class="row col-12 col-lg-12 mt-2">
                        <div class="col-6 col-lg-6">
                            <label class=" text-dark">Nominal Jaminan (20%) &nbsp;</label>
                        </div>
                        <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                        <div class="col-5 col-lg-5">
                          <span class=" text-info text-decoration-underline"> {{nilaiBatasBawah_number}} </span>
                          <!-- <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Email" clearable size="large" disabled/> -->
                        </div>
                      </div>
                      <div class="separator my-2 border-secondary"></div>
                      <div class="row col-12 col-lg-12">
                        <div class="col-6 col-lg-6">
                          <label class=" text-dark">Upload STS Jaminan</label>
                          <ul>
                            <li class="fs-9 text-muted">
                              Download Template STS ( <a v-loading='loadTemplateSTS' class="badge badge-light" type="button"
                              @click="getSTS('jaminan')">template_sts.pdf</a>)
                            </li>
                            <li class="fs-9 text-muted">
                              Max File Size ( 500 KB )
                            </li>
                            <li class="fs-9 text-muted">
                              File Extension  (
                              <span class="badge badge-light">.pdf</span>)
                            </li>
                          </ul>
                        </div>
                        <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                        <div class="col-5 col-lg-5">
                          <Field v-model="formUploadJaminan.upload_sts"  name="upload_sts" v-slot="{ value, field, errorMessage }">
                            <uploadFileMini :model-value="value" :object="value" 
                              v-bind="field" :file-acceptable="'application/pdf'" @uploadSingleMini="setUploadSTS">
                            </uploadFileMini>
                          </Field>
                        </div>
                      </div>
                      <div class="row col-12 col-lg-12">
                        <div class="col-6 col-lg-6">
                          <label class=" text-dark">Upload Bukti Bayar </label> 
                          <ul>
                            <li class="fs-9 text-muted">
                              Max File Size ( 500 KB )
                            </li>
                            <li class="fs-9 text-muted">
                              File Extension (
                              <span class="badge badge-light">.jpg</span> |
                              <span class="badge badge-light">.jpeg</span> |
                              <span class="badge badge-light">.png</span> )
                            </li>
                          </ul>
                        </div>
                        <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                        <div class="col-5 col-lg-5">
                          <Field v-model="formUploadJaminan.upload_bukti_jaminan" name="upload_bukti_jaminan" v-slot="{ value, field, errorMessage }">
                            <uploadFileMini v-bind="field" :model-value="value" :object="value" :file-acceptable="'image/jpg, image/jpeg, image/png'" @uploadSingleMini="setUploadBuktiJaminan" >
                            </uploadFileMini>
                          </Field>
                        </div>
                      </div>
                      <div class="row col-12 col-lg-12">
                        <div class="col-6 col-lg-6">
                            <label class=" text-dark">Tanggal Bukti Bayar</label>
                        </div>
                        <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                        <div class="col-5 col-lg-5">
                          <Field v-model="formUploadJaminan.tanggal_bayar" name="tanggal_bayar" v-slot="{ value, field, errorMessage }">
                            <el-date-picker
                              v-bind="field"
                              :model-value="value"
                              type="date"
                              value-format="YYYY-MM-DD"
                              placeholder="Pick a date"
                              size="small" 
                              :disabled-date="disabledDate"
                              class="w-50"
                            />
                          </Field>
                          <ErrorMessage name="tanggal_bayar" class="fv-plugins-message-container invalid-feedback" style="font-size: 11px"></ErrorMessage>
                        </div>
                      </div>
                    </VForm>
                    <!-- <div class="d-flex flex-column flex-md-row justify-content-between"> -->
                      <!-- <el-button class='bg-primary my-1' color="#1B84FF" :loading="false" size="small" style="">
                        <span class="fw-bolder me-2">Download STS</span>
                        <i class="bi bi-cloud-download-fill fs-4 text-white"></i>
                      </el-button> -->
                      <el-button class='bg-primary my-1 mt-5' color="#1B84FF" :loading="false" size="small"   @click="submitJaminan" style="float:right">
                        <span class="fw-bolder me-2">Submit Jaminan</span>
                        <i class="bi bi-cloud-upload-fill fs-4 text-white"></i>
                      </el-button>
                    <!-- </div> -->
                    <!-- <pre>
                    {{ formUploadJaminan }}
                    </pre> -->
                  </div>
                </div>
                <label class="text-dark ">Silakan upload bukti pembayaran uang jaminan sesuai dengan Surat Tanda Setoran (STS) pada periode
                  <span class="text-info text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }}</span>.
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap gap-5">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>, 
                </h6>
                <label class="text-dark">Tahap pembayaran uang jaminan telah selesai dan mohon menunggu tahap selanjutnya.</label>
              </div>
              <el-button class='bg-primary my-1' color="#1B84FF"  @click="getDataJaminan" size="small" style="float: right;" :loading="loadingPembayaranJaminan">
                <span class="fw-bolder me-2">Lihat Dokumen</span><i class="bi bi-file-eye-fill fs-4 text-white"></i>
              </el-button>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="verifPembayaranJaminanStatus" >
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-secondary rounded border-secondary border w-100 flex-shrink-0 p-2">
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg :src="getAssetPath('media/icons/duotune/general/gen007.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <p>Silakan menunggu proses verifikasi pembayaran jaminan yang akan berlangsung pada periode : 
                  <span class="text-info pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                </p>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                 Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <p p>Tahap verifikasi pembayaran uang jaminan anda sedang dilakukan, silakan menunggu hingga proses verifikasi selesai.
                </p>
              </div>

            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <p > Tahap verifikasi pembayaran uang jaminan telah selesai dan mohon menunggu pengumuman hasil verifikasi pembayaran jaminan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="pengumumanPenawaranStatus">
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-info rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/arrows/arr011.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                 Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <p >Mohon menunggu tahap pengumuman mitra yang dapat mengikuti tahap penawaran yang akan berlangsung, silakan menunggu hingga periode pengumuman selesai.
                </p>
              </div>
            </div>
          </div>
          <!-- <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                 Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <p >Mohon menunggu pengumuman mitra tahap penawaran yang sedang berlangsung karena dan dilakukan penyeleksian mitra sampai periode :
                <span class="text-info text-decoration-underline">{{ convertTime(timelines_process.start_date) }} - {{ convertTime(timelines_process.end_date) }} </span>.
                </p>
              </div>
            </div>
          </div> -->
          <div v-if="status && statusDone || status && !statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                 Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <p>
                 <span class="fw-bold">Selamat!</span> anda dinyatakan lolos dan dapat mengikuti tahap Penawaran, mohon menunggu tahap selanjutnya.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="pengembalianUangJaminanPenawaranStatus" >
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-secondary rounded border-secondary border w-100 flex-shrink-0 p-2">
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg :src="getAssetPath('media/icons/duotune/general/gen007.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <p >Tahap pengembalian uang jaminan penawaran segera berlangsung, mohon untuk menunggu tahap pengembalian uang jaminan penawaran yang akan berlangsung pada periode : 
                  <span class="text-info fw-bold pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                </p>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                 Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark my-3">Tahap pengembalian uang jaminan penawaran sedang berlansung.Silakan cek data anda dibawah ini.
                </label>
                <div class="card mb-3">
                  <div class="card-body py-3 px-5 border rounded border-dashed border-muted">
                    <div class="row col-12 col-lg-12">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Nominal Batas Bawah </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <span class=" text-info text-decoration-underline"> {{nilaiBatasBawah}} </span>
                      </div>
                    </div>
                    <div class="row col-12 col-lg-12 mt-1">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Download Bukti Pengembalian </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <a href="">Bukti Pengembalian Jaminan.pdf</a>
                      </div>
                    </div>
                    <!-- <div class="row col-12 col-lg-12 mt-1">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Download Peserta PMSTR yang dapat Mengikuti Penawaran </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <a href="">SK Pengembalian.pdf</a>
                      </div>
                    </div> -->
                  </div>
                </div>
                <p>Mohon menunggu atau menghubungi Admin bila bukti bayar belum dapat di download sampai periode selesai.
                </p>
              </div>

            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <p>Tahap pengembalian uang jaminan penawaran telah selesai.</p>
                <div class="card mb-3">
                  <div class="card-body py-3 px-5 border rounded border-dashed border-muted">
                    <div class="row col-12 col-lg-12">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Nominal Batas Bawah </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <span class=" text-info text-decoration-underline"> {{nilaiBatasBawah}} </span>
                      </div>
                    </div>
                    <div class="row col-12 col-lg-12 mt-1">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Download Bukti Pengembalian </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <a href="">Bukti Pengembalian Jaminan.pdf</a>
                      </div>
                    </div>
                    <div class="row col-12 col-lg-12 mt-1">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Download Peserta PMSTR yang dapat Mengikuti Penawaran </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <a href="">SK Pengembalian.pdf</a>
                      </div>
                    </div>
                  </div>
                </div>
                <p >Terima kasih telah mengikuti paket ini, sampai jumpa di paket lainya.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="penawaranStatus">
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-info rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/arrows/arr011.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <p> Tahap penyampaian dokumen penawaran segera berlangsung, silakan menunggu tahap penyampaian dokumen penawaran yang akan dilakukan pada periode : 
                  <span class="text-info fw-bold pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                </p>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold ">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <p>Tahap Dokumen Penawaran sedang berlangsung, silakan memasukan nominal penawaran yang akan anda tawarkan.</p>
                <div class="card mb-3">
                  <div class="card-body py-3 px-5 border rounded border-dashed border-primary w-100">
                  <div class="d-flex flex-column  flex-lg-row gap-5">
                    <label class="text-dark">Nominal Penawaran : &nbsp;</label>
                    <div class="mb-5 col-md-6" >
                      <el-input v-model="nominalPenawaran" size='small' :validate-event="false" placeholder="Rp . 0," clearable :formatter="formatCurrency" :parser="parseCurrency" @keyup.enter="submitPenawaran" :disabled="disablePenawaran"/>
                    </div>
                    <div v-if='!showBAPenawaran' class="mb-3 text-center" style="margin-left: 20px;">
                      <el-button class='bg-primary' color="#1B84FF" :loading="false" size="small"   @click="submitPenawaran" >
                        <span class="fw-bolder me-2">Submit</span><i class="bi bi-send-fill text-white"></i>
                      </el-button>
                    </div>
                  </div>
                </div>
                </div>
                <div v-if='showBAPenawaran' class="d-flex flex-column w-100 flex-lg-row ">
                  <label class="text-dark">Download Penawaran yang anda ajukan : &nbsp;</label>
                  <a href="#"> Dokumen penawaran.pdf </a>
                </div>
              </div>
            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>, 
                </h6>
                <label class="text-dark">Tahap penawaran telah selesai, silakan download penawaran yang anda ajukan : </label>
                <a href="https://docs.google.com/document/d/196GAimZsv7exoZdgOwI0Zl-rNPMZYJvB/edit" class="badge badge-light-primary" target="_blank"> Dokumen_penawaran.pdf </a>. 
                <label class="">Mohon menunggu tahap selanjutnya. </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="verifPenawaranStatus" >
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-secondary rounded border-secondary border w-100 flex-shrink-0 p-2">
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg :src="getAssetPath('media/icons/duotune/general/gen007.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>, 
                </h6>
                <label class="text-dark ">Silakan menunggu proses verifikasi dokumen penawaran yang akan berlangsung pada periode : 
                  <span class="text-info pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                 Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark">Tahap verifikasi dokumen penawaran anda sedang dilakukan terhadap nominal penawaran harga sewa titik reklame yang telah diinput.
                </label>
              </div>

            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>, 
                </h6>
                <label class="text-dark">Tahap verifikasi dokumen penawaran anda telah selesai, mohon menunggu pengumuman tahap selanjutnya.
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="pengumumanPemenangStatus">
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-info rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/arrows/arr011.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <label class="text-dark ">Pengumuman pemenang penawaran akan di informasikan pada periode : 
                  <span class="text-info  pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && statusDone || status && !statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div v-if="statusTimeline !== 'ONHOLD'" class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <label class="text-dark">Selamat, Anda dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame
Pengumuman Pemenang Pemilihan Mitra Sewa Titik Reklame sudah dapat diunduh.</label><br>
                <label class="text-dark ">SK Kepala BPAD : </label>
                <a :href=dataSKPenetapan?.file_penetapan_pemenang?.url class="badge badge-light-primary" target="blank" download>{{dataSKPenetapan?.file_penetapan_pemenang.file_name}}</a>, 
                <label class="text-dark mt-2">Mohon menunggu tahap selanjutnya.</label>
              </div>
              <div v-else class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <label class="text-dark">Kami informasikan bahwa Anda merupakan peserta dengan nilai penawaran tertinggi kedua pada Pemilihan Mitra Sewa Titik Reklame. Sebagaimana Kepkaban No. 52/2024 bahwa apabila Peserta dengan nilai penawaran tertinggi pertama tidak melunasi kewajiban pembayaran pelunasan sewa titik reklame sesuai dengan jangka waktu yang telah ditentukan maka Saudara akan ditetapkan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame.</label><br>
                
                <label class="text-dark"> Mohon untuk menunggu informasi selanjutnya dan tetap memantau sistem *e-Reklame*, </label><br>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="pengembalianUangJaminanStatus" >
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-secondary rounded border-secondary border w-100 flex-shrink-0 p-2">
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg :src="getAssetPath('media/icons/duotune/general/gen007.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>, 
                </h6>
                <label class="text-dark ">Mohon untuk menunggu tahap pengembalian uang jaminan yang akan berlangsung pada periode : 
                  <span class="text-info fw-bold pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                 Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark my-3">Silakan cek data anda dibawah ini.
                </label>
                <div class="card mb-3">
                  <div class="card-body py-3 px-5 border rounded border-dashed border-muted">
                    <div class="row col-12 col-lg-12">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Nominal Batas Bawah </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <span class=" text-info text-decoration-underline"> {{nilaiBatasBawah}} </span>
                      </div>
                    </div>
                    <div class="row col-12 col-lg-12 mt-1">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Download Bukti Pengembalian </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <a href="">Bukti Pengembalian Jaminan.pdf</a>
                      </div>
                    </div>
                    <!-- <div class="row col-12 col-lg-12 mt-1">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Berita Acara hasil pemilihan Mitra Sewa Titik Reklame :</label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <a href="">SK Pengembalian.pdf</a>
                      </div>
                    </div> -->
                  </div>
                </div>
                <label class="text-dark ">Mohon menunggu atau menghubungi Admin bila bukti bayar belum dapat di download sampai periode selesai.
                </label>
              </div>

            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>, 
                </h6>
                <div class="card mb-3">
                  <div class="card-body py-3 px-5 border rounded border-dashed border-muted">
                    <div class="row col-12 col-lg-12">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Nominal Batas Bawah </label>
                      </div>
                      <p>Tahap pengembalian uang jaminan telah selesai.</p>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <span class=" text-info text-decoration-underline"> {{nilaiBatasBawah}} </span>
                      </div>
                    </div>
                    <div class="row col-12 col-lg-12 mt-1">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Download Bukti Pengembalian </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <a href="">Bukti Pengembalian Jaminan.pdf</a>
                      </div>
                    </div>
                    <!-- <div class="row col-12 col-lg-12 mt-1">
                      <div class="col-6 col-lg-6">
                          <label class=" text-dark">Berita Acara hasil pemilihan Mitra Sewa Titik Reklame : </label>
                      </div>
                      <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <a href="">SK Pengembalian.pdf</a>
                      </div>
                    </div> -->
                  </div>
                </div>
                <label class="text-dark">Terima kasih telah mengikuti paket ini, sampai jumpa di paket lainya.
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="pelunasanStatus">
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-info rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/arrows/arr011.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>, 
                </h6>
                <label class="text-dark">Tahap pelunasan akan di lakukan pada periode : 
                  <span v-if="timelines_process.start_date" class="text-info pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                  <span v-else class="text-danger">Mohon menunggu periode di tetapkan</span>
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>, 
                </h6>
                <p>Tahap pembayaran uang pelunasan sedang berlangsung, silakan upload bukti pembayaran pelunasan sewa titik reklame sesuai dengan Surat Tanda Setoran (STS).</p>
                <div class="card mb-3">
                  <div class="card-body py-3 px-5 border rounded border-dashed border-primary">
                    <div class="row col-12 col-lg-12">
                      <div class="col-6 col-lg-6">
                        <label class="text-dark">Nilai Penawaran &nbsp;</label>
                      </div>
                      <div class="col-1 col-md-1"><span class="" style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <span class="fw-bolder text-info text-decoration-underline"> {{ parserColumnValue('numberNoFractionCurrency', infoPenawaran?.nominal_penawaran)}}</span>
                      </div>
                    </div>
                    <div class="row col-12 col-lg-12">
                      <div class="col-6 col-lg-6">
                          <label class="text-dark">Nilai Jaminan (20%)</label>
                      </div>
                      <div class="col-1 col-md-1"><span class="" style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <span class="fw-bolder text-info text-decoration-underline"> {{ parserColumnValue('numberNoFractionCurrency', infoPenawaran?.nominal_jaminan)}} </span>
                        
                      </div>
                    </div>
                    <div class="row col-12 col-lg-12">
                      <div class="col-6 col-lg-6">
                          <label class="text-dark">Nilai Pelunasan </label>
                      </div>
                      <div class="col-1 col-md-1"><span class="" style="float:right">:</span></div>
                      <div class="col-5 col-lg-5">
                        <span class="fw-bolder text-info text-decoration-underline">  {{ parserColumnValue('numberNoFractionCurrency', numberPelunasan)}} </span>
                        <!-- <span class="fw-bolder text-info text-decoration-underline"> {{nilaiBatasBawah_number}} </span> -->
                        
                      </div>
                    </div>
                    <div class="separator my-2 border-secondary"></div>
                    <VForm ref="refFormPelunasan" :model="formUploadPelunasan" :validation-schema="checkDataPelunasan">
                      
                      <div class="row col-12 col-lg-12">
                        <div class="col-6 col-lg-6">
                          <label class=" text-dark">Upload STS</label>
                          <ul>
                            <li class="fs-9 text-muted">
                              Download Template STS ( <a class="badge badge-light" type="button"
                              @click="getSTS('pelunasan')">template_sts.pdf</a>)
                            </li>
                            <li class="fs-9 text-muted">
                              File Extension  (
                              <span class="badge badge-light">.pdf</span>)
                            </li>
                            <li class="fs-9 text-muted">
                              Max File Size ( 500 KB )
                            </li>
                            <li class="fs-9 text-muted">
                              Aspect Ratio ( 1 : 1 )
                            </li>
                          </ul>
                        </div>
                        <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                        <div class="col-5 col-lg-5">
                          <Field v-model="formUploadPelunasan.upload_sts"  name="upload_sts" v-slot="{ value, field, errorMessage }">
                            <uploadFileMini :model-value="value" :object="value" 
                              v-bind="field" :file-acceptable="'application/pdf'" @uploadSingleMini="setUploadSTSPelunasan">
                            </uploadFileMini>
                          </Field>
                        </div>
                      </div>
                      <div class="row col-12 col-lg-12 mt-4">
                        <div class="col-6 col-lg-6">
                          <label class=" text-dark">Upload Bukti Bayar </label> 
                          <ul>
                            <li class="fs-9 text-muted">
                              Max File Size ( 500 KB )
                            </li>
                            <li class="fs-9 text-muted">
                              File Extension (
                              <span class="badge badge-light">.jpg</span> |
                              <span class="badge badge-light">.jpeg</span> |
                              <span class="badge badge-light">.png</span> )
                            </li>
                            <li class="fs-9 text-muted">
                              Aspect Ratio ( 1 : 1 )
                            </li>
                          </ul>
                        </div>
                        <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                        <div class="col-5 col-lg-5">
                          <Field v-model="formUploadPelunasan.uploadBuktiPelunasan" name="uploadBuktiPelunasan" v-slot="{ value, field, errorMessage }">
                            <uploadFileMini v-bind="field" :model-value="value" :object="value" :file-acceptable="'image/jpg, image/jpeg, image/png'" @uploadSingleMini="setUploadBuktiPelunasan" >
                            </uploadFileMini>
                          </Field>
                        </div>
                      </div>
                      <div class="row col-12 col-lg-12">
                        <div class="col-6 col-lg-6">
                            <label class=" text-dark">Tanggal Bukti Bayar</label>
                        </div>
                        <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                        <div class="col-5 col-lg-5">
                          <Field v-model="formUploadPelunasan.tanggal_bayar" name="tanggal_bayar" v-slot="{ value, field, errorMessage }">
                            <el-date-picker
                              v-bind="field"
                              :model-value="value"
                              type="date"
                              placeholder="Pick a date"
                              size="small" 
                              class="w-50"
                              :disabled-date="disabledDate"
                            />
                          </Field>
                          <ErrorMessage name="tanggal_bayar" class="fv-plugins-message-container invalid-feedback" style="font-size: 11px"></ErrorMessage>
                        </div>
                      </div>
                    </VForm>
                      <el-button class='bg-primary my-1' color="#1B84FF" :loading="false" size="small"   @click="submitPelunasan" style="float:right">
                        <span class="fw-bolder me-2">Submit</span>
                        <i class="bi bi-cloud-upload-fill fs-4 text-white"></i>
                      </el-button>
                  </div>
                </div>
                <label class="text-dark ">Silakan upload bukti pembayaran pelunasan sesuai dengan Surat Tanda Setoran (STS) pada periode
                  <span class="text-info text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }}</span>.
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap gap-5">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>, 
                </h6>
                <label class="text-dark ">Tahap pembayaran uang pelunasan telah selesai, mohon menunggu tahap selanjutnya.</label>
              </div>
              <el-button class='bg-primary my-1' color="#1B84FF" :loading="false" @click="getDataPelunasan" size="small" style="float: right;">
                <span class="fw-bolder me-2">Lihat Dokumen</span><i class="bi bi-file-eye-fill fs-4 text-white"></i>
              </el-button>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="verifPelunasanStatus" >
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-secondary rounded border-secondary border w-100 flex-shrink-0 p-2">
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg :src="getAssetPath('media/icons/duotune/general/gen007.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>, 
                </h6>
                <label class="text-dark ">Tahap akan berlangsung pada periode : 
                  <span v-if="timelines_process.start_date" class="text-info pe-7 text-decoration-underline">{{ convertTime(timelines_process.start_date) }}  - {{ convertTime(timelines_process.end_date) }} </span>
                  <span v-else class="text-danger">Mohon menunggu periode di tetapkan</span>
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                 Halo <span class="text-decoration-underline"> {{dataUser.nama_perusahaan}} </span>,
                </h6>
                <label class="text-dark">Silakan menunggu hingga proses verifikasi selesai.
                </label>
              </div>

            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>, 
                </h6>
                <label class="text-dark">Tahap verifikasi pembayaran uang pelunasan anda telah selesai, mohon menunggu tahap penandatanganan PKS.
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="PKSStatus">
        <div class="overflow-auto">
          <div v-if="(!status && !statusDone ) || (!status && statusDone )" class="notice d-flex bg-light-info rounded border-secondary border w-100 flex-shrink-0 p-2"  >
            <span class="svg-icon svg-icon-2tx svg-icon-info me-4">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/arrows/arr011.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                   Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <label class="text-dark ">Penandatanganan PKS akan dilaksanakan pada periode : 
                  <span v-if="timelines_process.start_date" class="text-info pe-7 text-decoration-underline">{{ convertTime(timelines_process?.start_date) }}  - {{ convertTime(timelines_process?.end_date) }} </span>
                  <span v-else class="text-danger">Mohon menunggu periode di tetapkan</span>
                </label>
              </div>
            </div>
          </div>
          <div v-if="status && !statusDone" class="notice d-flex bg-light-primary rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-primary me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/coding/cod002.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <p >Periode pembahasan PKS sedang berlangsung.
                </p>
                <!-- <div class="card mb-3">
                  <div class="card-body py-3 px-4 border rounded border-dashed border-primary">
                    <div class="row mb-2">
                      <dd class="col-3 col-md-3">File PKS</dd>
                      <dd class="col-1"><span style="float:right">:</span></dd>
                      <dd class="col-8 col-md-8">Test.pdf</dd>
                    </div>
                    <div class="row mb-2">
                      <dd class="col-3 col-md-3">Nomor PKS</dd>
                      <dd class="col-1"><span style="float:right">:</span></dd>
                      <dd class="col-8 col-md-8">001/21/NSN/2024</dd>
                    </div>
                    <div class="row mb-2">
                      <dd class="col-3 col-md-3">Tanggal PKS</dd>
                      <dd class="col-1"><span style="float:right">:</span></dd>
                      <dd class="col-8 col-md-8">24 Nov 2024</dd>
                    </div>
                  </div>
                </div> -->
                <p>Bagi bapak/ibu calon mitra yang ingin mengikuti kegiatan ini, diharapkan hadir sesuai dengan waktu dan lokasi yang telah ditentukan. </p>
              </div>
            </div>
          </div>
          <div v-if="status && statusDone" class="notice d-flex bg-light-success rounded border-secondary border w-100 flex-shrink-0 p-2" >
            <span class="svg-icon svg-icon-2tx svg-icon-success me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen003.svg')"
              />
            </span>
            <div class="d-flex flex-stack flex-grow-1 flex-wrap flex-md-nowrap ">
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                <h6 class="text-dark fw-bold">
                  Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6>
                <p> Tahap pembahasan PKS telah selesai, berikut detail pembahasan pks yang telah dilaksanakan:</p>
                <div class="card mb-3">
                  <div class="card-body py-3 px-4 border rounded border-dashed border-primary">
                    <div class="row mb-2">
                      <dd class="col-3 col-md-3">File PKS</dd>
                      <dd class="col-1"><span style="float:right">:</span></dd>
                      <dd class="col-8 col-md-8"><a :href=PKSData?.file_pks?.url target="_blank">{{PKSData?.file_pks?.file_name}}</a></dd>
                    </div>
                    <div class="row mb-2">
                      <dd class="col-3 col-md-3">Nomor PKS</dd>
                      <dd class="col-1"><span style="float:right">:</span></dd>
                      <dd class="col-8 col-md-8">{{PKSData?.nomor_pks}}</dd>
                    </div>
                    <div class="row mb-2">
                      <dd class="col-3 col-md-3">Tanggal PKS</dd>
                      <dd class="col-1"><span style="float:right">:</span></dd>
                      <dd class="col-8 col-md-8">{{convertTime(PKSData?.tanggal_pks)}}</dd>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else-if="rejectedStatus">
        <div class="overflow-auto">
          <div  class="notice d-flex bg-light-danger rounded border-secondary border w-100 flex-shrink-0 p-2">
            
            <span class="svg-icon svg-icon-2tx svg-icon-danger me-4  ">
              <inline-svg
                :src="getAssetPath('media/icons/duotune/general/gen007.svg')"
              />
            </span>
              <div class="mb-3 mb-md-0 fw-semobold text-wrap">
                
                <h6 class="text-dark fw-bold">
                   Halo <span class="text-decoration-underline">{{ dataUser.nama_perusahaan }}</span>,
                </h6><br>
                <label class="text-dark ">
                  Mohon maaf, saat ini anda belum dapat bergabung didalam paket.
                </label>
                <label class="text-dark "> Anda berhenti pada tahap <span class="text-decoration-underline">{{ current_timeline?.name }}</span>.
                </label><br>
                <label> Silahkan mengikuti paket lain nya dan jangan pantang menyerah, dan kami ucapkan :</label><br><br>

                <label>Dari Irian banyak cenderawasih</label><br>
                <label>Roti mengembang diberi ragi</label><br>
                <label class="fw-bolder">Cukup sekian terima kasih</label><br>
                <label class="fw-bolder">Semoga esok berjumpa lagi. <span class="fas fa-smile text-primary"></span></label><br>

                <!-- <label>
                   Silakan download file berita acara : <a href='#' class='badge badge-light-primary' download>berita_acara.pdf</a>. Terima kasih.</label> -->
              </div>
          </div>
        </div>
      </div>
      <!--end::Timeline item-->

      <!-- Pop Up cek Dokumen -->
      <el-dialog v-model="popUpDialogCekDokumen" title="Dokumen Penyampaian" class="fw-bolder" top="7vh" width="80%" :close-on-click-modal=false >
        <div class="p-5 border-top border-bottom border-secondary">
          <div v-for="(item, i) in formLabel" class="d-flex flex-column flex-lg-row">
            <div class="my-5">
              <span class="fw-bolder" > {{ i + 1 }}.</span>
            </div>
            <div class="my-5 w-100 w-lg-500px">
                <span class="fw-bolder " > {{ item.title }} </span>
            </div>
            <div class="my-5">
              <span class="fw-bolder" > : </span>
            </div>
            <div v-loading='loadingDocument' class="my-5">
              <a v-if="item.file.file_name" :href="item.file.url" download> &nbsp; {{ truncatedWordsDoc(item.file.file_name) }} </a>
              <a v-else class="badge badge-light-warning text-danger fw-bold fs-6">Dokumen tidak ditemukan</a>
              <!-- <pre>{{ formLabel }}</pre> -->
            </div>
          </div>
        </div>

          <!-- <pre>{{ formLabel }} </pre> -->
        <template #footer>
          <div class="dialog-footer d-flex flex-lg-row" style="justify-content:right">
            <el-button @click="popUpDialogCekDokumen = false" >Close</el-button>
          </div>
        </template>
      </el-dialog>
      <!-- end Popup -->

      <!-- Pop Up cek Data Pembayaran Jaminan -->
      <el-dialog v-model="popUpDialogPembayaranJaminan" title="Data Pembayaran Uang Jaminan" class="fw-bolder" top="5vh" width="50%" :close-on-click-modal=false >
          <div class="p-5 border-top border-bottom border-secondary">
            <div class="card">
              <div class="card-body py-3 px-5 border rounded border-dashed border-primary">
                <div class="row col-12 col-lg-12">
                  <div class="col-6 col-lg-6">
                      <label class=" text-dark">Nominal Batas Bawah </label>
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <span class=" text-info text-decoration-underline"> {{nilaiBatasBawah}} </span>
                  </div>
                </div>
                <div class="row col-12 col-lg-12 mt-2">
                  <div class="col-6 col-lg-6">
                      <label class=" text-dark">Nominal Jaminan (20%) &nbsp;</label>
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <span class=" text-info text-decoration-underline"> {{nilaiBatasBawah_number}} </span>
                    <!-- <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Email" clearable size="large" disabled/> -->
                  </div>
                </div>
                <div class="separator my-2 border-secondary"></div>
                <div class="row col-12 col-lg-12 mb-2">
                  <div class="col-6 col-lg-6">
                    <label class=" text-dark">File STS Jaminan</label>
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <a :href='dataPembayaranJaminan?.file_sts_jaminan?.url' class="fs-7" target="blank">{{dataPembayaranJaminan.file_sts_jaminan?.file_name}}</a>
                  </div>
                </div>
                <div class="row col-12 col-lg-12 mb-2">
                  <div class="col-6 col-lg-6">
                    <label class=" text-dark">File Bukti Jaminan </label> 
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <a :href='dataPembayaranJaminan?.file_bukti_jaminan?.url' class="fs-7" target="blank">{{dataPembayaranJaminan.file_bukti_jaminan?.file_name}}</a>
                  </div>
                </div>
                <div class="row col-12 col-lg-12">
                  <div class="col-6 col-lg-6">
                      <label class=" text-dark">Tanggal Bukti Bayar</label>
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <span class="fs-7">{{convertTime(dataPembayaranJaminan.tanggal_bayar)}}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

            <!-- <pre>{{ formLabel }} </pre> -->
          <template #footer>
            <div class="dialog-footer d-flex flex-lg-row" style="justify-content:right">
              <el-button @click="popUpDialogPembayaranJaminan = false" >Close</el-button>
            </div>
          </template>
        </el-dialog>
      <!-- end Popup -->

      
      <!-- Pop Up cek Data Pembayaran Uang Pelunasan -->
      <el-dialog v-model="popUpDialogPembayaranPelunasan" title="Data Pembayaran Uang Pelunasan" class="fw-bolder" top="5vh" width="50%" :close-on-click-modal=false >
          <div class="p-5 border-top border-bottom border-secondary">
            <div class="card">
              <div class="card-body py-3 px-5 border rounded border-dashed border-primary">
                <div class="row col-12 col-lg-12">
                  <div class="col-6 col-lg-6">
                      <label class=" text-dark">Nilai Penawaran </label>
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <span class=" text-info text-decoration-underline"> {{ parserColumnValue('numberNoFractionCurrency', infoPelunasan?.nominal_penawaran)}}</span>
                  </div>
                </div>
                <div class="row col-12 col-lg-12 mt-2">
                  <div class="col-6 col-lg-6">
                      <label class=" text-dark">Nilai Jaminan (20%) &nbsp;</label>
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <span class=" text-info text-decoration-underline"> {{ parserColumnValue('numberNoFractionCurrency', infoPelunasan?.nominal_jaminan)}} </span>
                    <!-- <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Email" clearable size="large" disabled/> -->
                  </div>
                </div>
                <div class="row col-12 col-lg-12 mt-2">
                  <div class="col-6 col-lg-6">
                      <label class=" text-dark">Nilai Pelunasan &nbsp;</label>
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <span class=" text-info text-decoration-underline">{{ parserColumnValue('numberNoFractionCurrency', infoPelunasan?.nominal_pelunasan)}} </span>
                    <!-- <el-input :model-value="value" v-bind="field" :validate-event="false" placeholder="Isikan Email" clearable size="large" disabled/> -->
                  </div>
                </div>
                <div class="separator my-2 border-secondary"></div>
                <div class="row col-12 col-lg-12 mb-2">
                  <div class="col-6 col-lg-6">
                    <label class=" text-dark">File STS Pelunasan</label>
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <a :href='infoPelunasan?.file_sts_pelunasan' class="fs-7" target="blank">Lihat Dokumen STS Pelunasan</a>
                  </div>
                </div>
                <div class="row col-12 col-lg-12 mb-2">
                  <div class="col-6 col-lg-6">
                    <label class=" text-dark">Bukti Bayar Pelunasan </label> 
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <a :href='infoPelunasan?.file_bukti_pelunasan' class="fs-7" target="blank">Lihat Bukti Pelunasan</a>
                  </div>
                </div>
                <div class="row col-12 col-lg-12">
                  <div class="col-6 col-lg-6">
                      <label class=" text-dark">Tanggal Pelunasan</label>
                  </div>
                  <div class="col-1 col-lg-1"><span style="float:right">:</span></div>
                  <div class="col-5 col-lg-5">
                    <span class="fs-7">{{convertTime(infoPelunasan.tanggal_bayar_pelunasan)}}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

            <!-- <pre>{{ formLabel }} </pre> -->
          <template #footer>
            <div class="dialog-footer d-flex flex-lg-row" style="justify-content:right">
              <el-button @click="popUpDialogPembayaranPelunasan = false" >Close</el-button>
            </div>
          </template>
      </el-dialog>

      <penawaran>

      </penawaran>
  </div>
  <!-- end Popup -->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, ref, onMounted, watch } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { parserColumnValue } from "@/core/helpers/parser";
import * as Yup from "yup";
import Swal from "sweetalert2";
import axios from "axios";
import { ElNotification } from "element-plus";
import { useRouter, useRoute } from 'vue-router';

import ApiService from "@/core/services/ApiService";
import moment from "moment";
import penawaran from "./components/penawaran.vue";
import UploadFileMini from "./uploadFileMini.vue";

export default defineComponent({
  name: "status-Item",
  components: {
    UploadFileMini,
    Field,
    VForm,
    penawaran,
    ErrorMessage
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
    const popUpDialogCekDokumen = ref(false)
    const popUpDialogPembayaranJaminan = ref(false)
    const popUpDialogPembayaranPelunasan = ref(false)
    const loadall = ref(false)
    let timelines_process = ref<any>()
    const id = ref<any>(props.id)
    const refFormJaminan = ref<any>()
    const refFormPelunasan = ref<any>()
    const status = ref<any>()
    const statusDone = ref<any>()
    const nominalPenawaran = ref<any>()
    const nilaiBatasBawah = ref<any>(0)
    const nilaiBatasBawah_number = ref<any>(0)
    const penyampaianDokumenStatus = ref(false)
    const MulaiPaket = ref(false)
    const verifikasiStatus = ref(false)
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
    
    
    const userdata =  ref<any>(window.localStorage.getItem("data_user") !== 'undefined'
      ? JSON.parse((window.localStorage.getItem("data_user") as string))
    : {})
      
    const loadTemplateSTS = ref(false)
    const loadPKSData = ref(false)
    const PKSData = ref<any>()
    const PKSStatus = ref(false)
    const acceptedStatus = ref(false)
    const rejectedStatus = ref(false)
    const dataUser =  ref<any>(localStorage.getItem("data_user") !== 'undefined'
      ? JSON.parse((localStorage.getItem("data_user") as string))
      : {})
    const timeline_configs = ref<any>(props.timeline_config)
    const showBAPenawaran = ref(false)
    const loadingDocument = ref(true)
    const loadingAanwijzing = ref(true)
    const loadingKondisiExisting = ref(true)
    const loadingPembayaranJaminan = ref(false)
    const infoAanwijzing = ref<any>()
    const infoKondisiExisting = ref<any>()
    const infoPenawaran = ref<any>()
    const infoPelunasan = ref<any>()
    const numberPelunasan = ref<any>()
    const dataPembayaranJaminan = ref<any>()
    const dataSKPenetapan = ref<any>()
    const disablePenawaran = ref(false)
    const formLabel = ref<any>()
    const statusTimeline = ref<any>('')
    const urlSTS = ref<any>(`https://jakaset.jakarta.go.id/reklame-api/st/api/mitra`)

    const checkDataPenawaran = Yup.object().shape({
      nominalPenaran: Yup.string().nullable().required('Nominal Penawaran Harap di isi'),
    });

      const formatCurrency = (value) => {
        if (!value) return '';
        const numericValue = parseFloat(value.replace(/[^\d]/g, ''));
        return numericValue.toLocaleString('id-ID', {
          style: 'currency',
          currency: 'IDR',
          minimumFractionDigits: 0
        });
      };

    const checkdataJaminan = Yup.object().shape({
      tanggal_bayar: Yup.string().required('Tanggal bayar harap di isi'),
      fileBuktiJaminan: Yup.mixed().required('Silakan upload bukti bayar'),
      fileSTS: Yup.mixed().required('Silakan upload STS Jaminan'),
    });

    const submitPenawaran = () => {
      if(nominalPenawaran.value){
      const numericString = nominalPenawaran.value.replace(/[^\d]/g, '');
      const numericNominalPenawaran = parseInt(numericString, 10)
      const numericbatasbawah = parseInt(nilaiBatasBawah.value.replace(/[^\d]/g, ''));
        // console.log(numericString,nilaiBatasBawah.value)
      if(numericNominalPenawaran >= numericbatasbawah){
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
              ApiService.post('/mitra/dokumen-penawaran/submit',  {data:{guid_paket:id.value,nominal_penawaran:numericString}} ).then((resp) => {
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
    
    const submitJaminan = () => {
      checkdataJaminan.validate(formUploadJaminan.value).then((result) => {
        if (result) {
          Swal.fire({
              title: 'Perhatian',
              text: `Apakah anda yakin dengan data yang anda ajukan ?` ,
              icon: 'warning',
              showCancelButton: true,
              confirmButtonText: 'Ya, saya yakin!',
              cancelButtonText: 'Tidak, saya tidak yakin'
          }).then((result) => {
            if (result.isConfirmed) {
              let jaminan = props.batas_bawah_number ? props.batas_bawah_number * 20 / 100 : 0
              let files = {
                upload_bukti_jaminan:formUploadJaminan.value.fileBuktiJaminan,
                upload_sts:formUploadJaminan.value.fileSTS,
              }
              let data = {
                  "guid_paket": id.value,
                  "nominal_jaminan": jaminan,
                  "tanggal_bayar":formUploadJaminan.value.tanggal_bayar,
                }
              // console.log(files)
              ApiService.postFormData("mitra/pembayaran-jaminan/submit", data, files)
                  .then((response) => {
                      // formUploadJaminan.value = response.data.data;
                      // router.push({
                      //     path: `paket-reklame/show/${response.data.data.id}/`,
                      // })
                      Swal.fire(
                        'Sukses',
                        'Data yang anda ajukan telah disimpan.',
                        'success'
                      );
                      ElNotification({ title: 'Success', message: response.data.message, type: 'success', duration: 1500, })

                      setTimeout(() => {
                        window.location.reload()
                      }, 500);
                  }).catch((err) => {
                    console.log(err)
                      ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
              });
            }
            else{
              Swal.fire(
                'Batal',
                'Data yang anda ajukan dibatalkan.',
                'error'
              );
            }
          })
        } 
        else {
          ElNotification({ title: 'Error', message: 'Gagal, Silakan check kembali kelengkapan dokumen upload atau tanggal bayar', type: 'error', duration: 2500, })
        }
      }).catch((err) => {
          // console.log(err)
        ElNotification({ title: 'Error', message: err, type: 'error', duration: 2500, })
      });
    }
    
    const parseCurrency = (value) => {
      if (!value) return '';
      return value.replace(/[^\d]/g, '');
    };
    
    const getInitiateJaminan = () => ({
      id : props.id,
      upload_bukti_jaminan : null,
      tanggal_bayar : '',
      upload_sts:null,
      fileBuktiJaminan:null,
      fileSTS:null,
    });
    const formUploadJaminan = ref(getInitiateJaminan())
    
    const setUploadBuktiJaminan = (data) =>{
      // console.log(data)
      // formUploadJaminan.value.upload_bukti_jaminan = data
      formUploadJaminan.value.fileBuktiJaminan = data
    }
    
    const setUploadSTS = (data) =>{
      formUploadJaminan.value.fileSTS = data
      // console.log(formUploadJaminan.value.fileSTS)
    }
    const getInitPelunasan = () => ({
      id : props.id,
      uploadBuktiPelunasan : null,
      tanggal_bayar : '',
      upload_sts:null,
      fileBuktiPelunasan:null,
      fileSTS:null,
    });
    const formUploadPelunasan = ref(getInitPelunasan())
    
    const checkDataPelunasan = Yup.object().shape({
      tanggal_bayar: Yup.string().required('Tanggal bayar harap di isi'),
      fileBuktiPelunasan: Yup.mixed().required('Silakan upload bukti bayar'),
      fileSTS: Yup.mixed().required('Silakan upload STS Jaminan'),
    });

    const setUploadBuktiPelunasan = (data) =>{
      // console.log(data)
      formUploadPelunasan.value.fileBuktiPelunasan = data
    }
    
    const setUploadSTSPelunasan = (data) =>{
      formUploadPelunasan.value.fileSTS = data
    }


    onMounted(() => {
    
    })

    watch(
        () => props.current_timeline,
        (nD, oD) => {
          if(props.current_timeline){
            nilaiBatasBawah.value = parserColumnValue('numberNoFractionCurrency', props.batas_bawah)
            let numberbatasbawah = props.batas_bawah_number ? props.batas_bawah_number * 20 / 100 : 0
            nilaiBatasBawah_number.value =parserColumnValue('numberNoFractionCurrency', numberbatasbawah) 
            let data = props.current_timeline ? props.current_timeline : {}
            
              status.value = false
              statusDone.value = false
              timelines_process.value = data
              let today = new Date()
              let kode = data.kode_timeline
              let statusTL = data.status_paket_mitra_timeline
              statusTL = statusTL === 'canceled' ? 'FAIL' : statusTL
              statusTimeline.value = statusTL
              let start_date = data ? new Date(data.start_date) : null
              // console.log(status.value,statusDone.value)
              penyampaianDokumenStatus.value = true
              loadall.value = true
              if (statusTL === 'WAIT') {
                status.value = false;
              } 
              else if(kode) {
                  status.value = true;
              }
              if(statusTL === 'DONE'){
                statusDone.value = true
              }
              if(statusTL === 'FAIL' ){
                rejectedStatus.value = true
                penyampaianDokumenStatus.value = false
                verifDokKualifStatus.value = false
                pengumumanVerifikasiStatus.value = false
                AanWijzingStatus.value = false
                peninjauanKondisiStatus.value = false
                jaminanPenawaranStatus.value = false
                pengumumanPenawaranStatus.value = false
                penawaranStatus.value = false
                verifPenawaranStatus.value = false
                pengumumanPemenangStatus.value = false
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
              }
              if(kode === 'penyampaian-dok-persyaratan' && statusTL !== 'FAIL' ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'verif-dok-persyaratan' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'pengumuman-dok-persyaratan' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
                getAanwijzingInfo()
              }
              else if(kode === 'aanwijzing' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
                getAanwijzingInfo()
                getKondisiExisting()
              }
              else if(kode === 'tinjau-kondisi-existing' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
                getKondisiExisting()
              }
              else if(kode === 'pembayaran-jaminan' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'verif-pembayaran-jaminan' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'pengumuman-mitra-tahap-penawaran' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'pengembalian-jaminan' && statusTL !== 'FAIL'  ){
                penyampaianDokumenStatus.value = false
                verifDokKualifStatus.value = false
                pengumumanVerifikasiStatus.value = false
                AanWijzingStatus.value = false
                peninjauanKondisiStatus.value = false
                jaminanPenawaranStatus.value = false
                verifPembayaranJaminanStatus.value = false
                pengumumanPenawaranStatus.value = false
                pengembalianUangJaminanPenawaranStatus.value = true
                penawaranStatus.value = false
                verifPenawaranStatus.value = false
                pengumumanPemenangStatus.value = false
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'submit-dokumen-penawaran' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'open-dokumen-penawaran' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'penetapan-mitra-pemenang' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
                getSKPenetapan()
              }
              else if(kode === 'pengembalian-jaminan-penawaran' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =true
                pelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'pelunasan' && statusTL !== 'FAIL' ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = true
                verifPelunasanStatus.value = false
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
                getDataPenawaran()
              }
              else if(kode === 'verif-pelunasan' && statusTL !== 'FAIL' ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = true
                PKSStatus.value = false
                acceptedStatus.value = false
                rejectedStatus.value = false
              }
              else if(kode === 'pembahasan-pks' && statusTL !== 'FAIL'  ){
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
                pengembalianUangJaminanStatus.value =false
                pelunasanStatus.value = false
                verifPelunasanStatus.value = false
                PKSStatus.value = true
                acceptedStatus.value = false
                rejectedStatus.value = false
                getPembahasanPKS()
              }
            
            // if(dataUser.value.jenis_penyelenggara === 'biro-reklame'){
            //   formLabel.value = [
            //     {label: '1. Form Pernyataan Administrasi',value:'persyaratan_administrasi'},
            //     {label: '2. Akta Pendirian', value:'no_akta_pendirian'},
            //     {label: '3. Nomor Induk Berusaha (NIB)', value:'no_induk_usaha'},
            //     {label: '4. Nomor Pokok Wajib Pajak (NPWP)', value:'no_npwp'},
            //     {label: '5. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B', value:'IPTB'},
            //     {label: '6. Surat Izin Usaha Jasa Konstruksi (SIUJK)', value:'SIUJK'},
            //     {label: '7. Nomor Pokok Wajib Pajak Reklame Daerah (NPWPD)', value:'NPWPD'},
            //     {label: '8. Rekening Atas Nama Perusahaan', value:'rekening_usaha'},
            //     {label: '9. Surat Pernyataan Peserta', value:'pernyataan_peserta'},
            // ]
            // }
            // else if (dataUser.value.jenis_penyelenggara === 'pemilik-reklame' && dataUser.value.jenis_entitas === 'corporate'){
            //   formLabel.value = [
            //     {label: '1. Form Pernyataan Administrasi',value:'persyaratan_administrasi'},
            //     {label: '2. Akta Pendirian',value:'no_akta_pendirian'},
            //     {label: '3. Nomor Induk Berusaha (NIB)',value:'no_induk_usaha'},
            //     {label: '4. Nomor Pokok Wajib Pajak (NPWP)',value:'no_npwp'},
            //     {label: '5. Identitas diri Direksi (KTP/SIM/PASPOR) / yang dikuasakan',value:'ktp'},
            //     {label: '6. Surat kuasa jika dikuasakan',value:'surat_kuasa'},
            //     {label: '7. Surat Pernyataan Peserta',value:'pernyataan_peserta'},
            //   ]
            // }
            // else if (dataUser.value.jenis_penyelenggara === 'pemilik-reklame' && dataUser.value.jenis_entitas === 'personal'){
            //   formLabel.value = [
            //     {label: '1. Form Pernyataan Administrasi',value:'persyaratan_administrasi'},
            //     {label: '2. KTP/SIM/PASPOR atau yang dikuasakan',value:'ktp'},
            //     {label: '3. Surat kuasa pengurusan - jika dikuasakan',value:'surat_kuasa'},
            //     {label: '4. Izin Pelaku Teknis Bangunan (IPTB) - Minimal gol. B',value:'IPTB'},
            //     {label: '5. Surat Izin Usaha Jasa Konstruksi (SIUJK)',value:'SIUJK'},
            //     {label: '6. Surat Pernyataan Peserta',value:'pernyataan_peserta'},
            // ]
            // }
            loadingDocument.value = true
            setTimeout(() => {
                  ApiService.post("mitra/penyampaian-dokumen/dataset", {guid_paket:props.id})
                    .then((response) => {
                      if(response.data.status_code == 200){
                        const file = response.data?.data
                        formLabel.value = file
                        // for(let data of file ){
                        //   let item = formLabel.value.find(({ value }) => value === data.label);
                        //   let index = formLabel.value.findIndex(({ value }) => value === data.label);
                        //   if(item){
                        //     formLabel.value[index].url = data.file.url 
                        //     formLabel.value[index].file_name = data.file.file_name 
                        //   }
                        // }
                        loadingDocument.value = false
                      }
                      else{
                        loadingDocument.value = false
                        // return 'test'
                      }
                    }).catch((err) => {
                      loadingDocument.value = false
                    });
                    // console.log(formUploadPersonal)
                  }
            ,500)
            
            loadall.value = true
          }
        }
    );

    const disabledDate = (time: Date) => {
        return time.getTime() > Date.now()
    }
    const convertTime = (date) => {
      const formattedDate = moment(date).format('DD MMM YYYY');
       return formattedDate
    }
    
    const getDataJaminan = () => {
      loadingPembayaranJaminan.value = true
      setTimeout(() => {
          ApiService.post('/mitra/pembayaran-jaminan/get-data',  {guid_paket:id.value} ).then((resp) => {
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
                else{;
                  popUpDialogPembayaranJaminan.value = true
                  dataPembayaranJaminan.value = resp.data.data
                  resApi = {
                    data: resp.data.data,
                    message: 'Data Ditemukan',
                    status : resp.status
                  };  
                  // console.log(resApi)
                }
              } else {
                resApi = {
                  data: {},
                  message: 'Data Tidak Ditemukan',
                  status : 404
                }
              }
              loadingPembayaranJaminan.value = false
          }).catch((err) => {
            loadingPembayaranJaminan.value = false
          })
        }, 500);
    }

    const getDataPenawaran = () =>{
      ApiService.post('mitra/pelunasan/get-data',  {guid_paket:id.value} ).then((resp) => {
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
                  infoPenawaran.value = resp.data.data
                  numberPelunasan.value = parseFloat(infoPenawaran.value.nominal_penawaran) - parseFloat(infoPenawaran.value.nominal_jaminan)

                }
              } else {
                resApi = {
                  data: {},
                  message: 'Data Tidak Ditemukan',
                  status : 404
                }
              }
              // loadingAanwijzing.value = false
          }).catch((err) => {
            // loadingAanwijzing.value = false
          })
    }

    const getDataPelunasan = () =>{
      ApiService.post('mitra/pelunasan/get-data',  {guid_paket:id.value} ).then((resp) => {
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
                  popUpDialogPembayaranPelunasan.value = true
                  infoPelunasan.value = resp.data.data

                }
              } else {
                resApi = {
                  data: {},
                  message: 'Data Tidak Ditemukan',
                  status : 404
                }
              }
              // loadingAanwijzing.value = false
          }).catch((err) => {
            // loadingAanwijzing.value = false
          })
    }

    const getSKPenetapan = () =>{
      ApiService.post('mitra/pelunasan/get-sk-penetapan',  {guid_paket:id.value} ).then((resp) => {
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
                  dataSKPenetapan.value = resp.data.data
                }
              } else {
                resApi = {
                  data: {},
                  message: 'Data Tidak Ditemukan',
                  status : 404
                }
              }
              // loadingAanwijzing.value = false
          }).catch((err) => {
            // loadingAanwijzing.value = false
          })
    }
    const submitPelunasan = () => {
      checkDataPelunasan.validate(formUploadPelunasan.value).then((result) => {
        if (result) {
          Swal.fire({
              title: 'Perhatian',
              text: `Apakah anda yakin dengan data yang anda ajukan ?` ,
              icon: 'warning',
              showCancelButton: true,
              confirmButtonText: 'Ya, saya yakin!',
              cancelButtonText: 'Tidak, saya tidak yakin'
          }).then((result) => {
            if (result.isConfirmed) {
              let files = {
                upload_bukti_bayar:formUploadPelunasan.value.fileBuktiPelunasan,
                upload_sts:formUploadPelunasan.value.fileSTS,
              }

              let data = {
                  "guid_paket": id.value,
                  "nominal_penawaran": infoPenawaran.value.nominal_penawaran,
                  "nominal_jaminan": infoPenawaran.value.nominal_jaminan,
                  "nominal_pelunasan": numberPelunasan.value,
                  "tanggal_bayar":formUploadPelunasan.value.tanggal_bayar,
                }
              ApiService.postFormData("mitra/pelunasan/submit", data, files)
                  .then((response) => {
                    
                      Swal.fire(
                        'Sukses',
                        'Data pelunasan anda telah disimpan.',
                        'success'
                      );

                      ElNotification({ title: 'Success', message: response.data.message, type: 'success', duration: 1500, })
                      
                      setTimeout(() => {
                        window.location.reload()
                      }, 500);
                  }).catch((err) => {
                    console.log(err)
                      ElNotification({ title: 'Error', message: err.response.data.message, type: 'error', duration: 2500, })
              });
            }
            else{
              Swal.fire(
                'Batal',
                'Data yang anda ajukan dibatalkan.',
                'error'
              );
            }
          })
        } 
        else {
          ElNotification({ title: 'Error', message: 'Gagal, Silakan check kembali kelengkapan dokumen upload atau tanggal bayar', type: 'error', duration: 2500, })
        }
      }).catch((err) => {
          // console.log(err)
        ElNotification({ title: 'Error', message: err, type: 'error', duration: 2500, })
      });
    }
    const getAanwijzingInfo = async()=>{
      setTimeout(() => {
          ApiService.post('/paket-aanwijzing/info',  {guid_paket:id.value} ).then((resp) => {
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
                  infoAanwijzing.value = resp.data.data
                  resApi = {
                    data: resp.data.data,
                    message: 'Data Ditemukan',
                    status : resp.status
                  };  
                  console.log(resApi)
                }
              } else {
                resApi = {
                  data: {},
                  message: 'Data Tidak Ditemukan',
                  status : 404
                }
              }
              loadingAanwijzing.value = false
          }).catch((err) => {
            loadingAanwijzing.value = false
          })
        }, 500);
    }
    
    const getKondisiExisting = async()=>{
      setTimeout(() => {
          ApiService.post('/paket-kondisi-existing/info',  {guid_paket:id.value} ).then((resp) => {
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
                  infoKondisiExisting.value = resp.data.data
                  resApi = {
                    data: resp.data.data,
                    message: 'Data Ditemukan',
                    status : resp.status
                  };  
                  // console.log(resApi)
                }
              } else {
                resApi = {
                  data: {},
                  message: 'Data Tidak Ditemukan',
                  status : 404
                }
              }
              loadingKondisiExisting.value = false
          }).catch((err) => {
            loadingKondisiExisting.value = false
          })
        }, 500);
    }
    const truncatedWordsDoc = (val) => {
       const data = val.split('.').pop();
       let wordslength = val.split('.').slice(0, -1).join('.')
       if ( wordslength.length > 15) {
         return wordslength.substring(0, 15) + (wordslength.length > 15 ? '...' : '') + data;
       }
       return val;
    }
    const  getSTS= (val) => {
      loadTemplateSTS.value = true
      const params = `getSTSfile?guid_paket=${props.id}&guid_mitra=${userdata.value.id}&type=${val}`
      // console.log(val)
      ApiService.get(urlSTS.value , params ).then((resp) => {
        // console.log(resp)
        if(resp.data.data){
          window.open(resp.data.data.url, '_blank');
        }
        else{
          
          ElNotification({ title: 'Error', message: 'Template STS tidak bisa di download!', type: 'error', duration: 2500, })
        }
        loadTemplateSTS.value = false
      }).catch(err => {
      console.error("🔥 AXIOS ERROR:", err.message);
      console.error("📌 DETAILS:", err);
    });
    } 

    const  getPembahasanPKS= () => {
      loadPKSData.value = true
      // console.log(val)
      ApiService.post('/mitra/pembahasan-pks/get-data' , {guid_paket:id.value}).then((resp) => {
        // console.log(resp)
        if(resp.data.data){
          PKSData.value = resp.data.data
        }
        loadPKSData.value = false
      })
    }
    
    return {
      getAssetPath,
      popUpDialogPembayaranJaminan,
      popUpDialogPembayaranPelunasan,
      status,
      statusDone,
      timelines_process,
      penyampaianDokumenStatus ,
      MulaiPaket ,
      verifikasiStatus ,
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
      pengembalianUangJaminanStatus,
      nominalPenawaran ,
      pelunasanStatus ,
      verifPelunasanStatus,
      PKSStatus ,
      acceptedStatus ,
      rejectedStatus ,
      nilaiBatasBawah,
      nilaiBatasBawah_number,
      formUploadJaminan,
      checkdataJaminan,
      refFormJaminan,
      refFormPelunasan,
      dataUser,
      verifPembayaranJaminanStatus,
      timeline_configs,
      showBAPenawaran,
      disablePenawaran,
      formLabel ,
      popUpDialogCekDokumen,
      loadingAanwijzing,
      loadingPembayaranJaminan,
      dataPembayaranJaminan,
      submitPenawaran,
      getInitiateJaminan,
      parserColumnValue,
      formatCurrency,
      parseCurrency,
      setUploadBuktiJaminan,
      setUploadSTS,
      submitJaminan,
      submitPelunasan,
      getDataJaminan,
      checkDataPelunasan,
      formUploadPelunasan,
      loadingKondisiExisting,
      setUploadBuktiPelunasan,
      setUploadSTSPelunasan,
      convertTime,
      loadingDocument,
      truncatedWordsDoc,
      getAanwijzingInfo,
      infoAanwijzing,
      infoKondisiExisting,
      disabledDate,
      infoPenawaran,
      numberPelunasan,
      infoPelunasan,
      getDataPelunasan,
      dataSKPenetapan,
      urlSTS,
      getSTS,
      getPembahasanPKS,
      loadPKSData,
      PKSData,
      loadTemplateSTS,
      statusTimeline,
      loadall
    };
  },
});
</script>
<style scoped>

.el-button {
  display: flex;
  align-items: center;
  justify-content: center;
}

.dt,
.dd {
  display: flex;
  align-items: center;
}

@media (max-width: 576px) {
  .dt {
    justify-content: flex-start;
    text-align: left;
  }
  
  .dd {
    justify-content: flex-start;
    text-align: left;
  }
}
</style>