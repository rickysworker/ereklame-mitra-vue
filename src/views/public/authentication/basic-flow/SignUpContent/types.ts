interface IStep1 {
  jenis_penyelenggara: string | null;
  jenis_entitas: string | null;
}

interface IStep2 {
  npwp_perusahaan: string | null;
  email_perusahaan: string | null;
  telepon_perusahaan: string | null;
  nama_perusahaan: string | null;
  alamat_perusahaan: Object | null;
  
  npwp_pimpinan_perusahaan: string | null;
  email_pimpinan_perusahaan: string | null;
  telepon_pimpinan_perusahaan: string | null;
  nama_pimpinan_perusahaan: string | null;
  alamat_pimpinan_perusahaan: Object | null;
  
  npwp_pj_perusahaan: string | null;
  email_pj_perusahaan: string | null;
  telepon_pj_perusahaan: string | null;
  jabatan_pj_perusahaan: string | null;
  nama_pj_perusahaan: string | null;
  alamat_pj_perusahaan: Object | null;
}

interface IStep3 {
  password: string | null;
  password_confirmation: string | null;
  term_agreement: boolean | null;
}

interface ICreateAccount extends IStep1, IStep2, IStep3 { }

export type { IStep1, IStep2, IStep3, ICreateAccount };
