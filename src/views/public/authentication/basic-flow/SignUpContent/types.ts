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
  
  npwp_pimpinan: string | null;
  email_pimpinan: string | null;
  telepon_pimpinan: string | null;
  nama_pimpinan: string | null;
  alamat_pimpinan: Object | null;
  
  npwp_pj: string | null;
  email_pj: string | null;
  telepon_pj: string | null;
  jabatan_pj: string | null;
  nama_pj: string | null;
  alamat_pj: Object | null;
}

interface IStep3 {
  password: string | null;
  password_confirmation: string | null;
  term_agreement: boolean | null;
}

interface ICreateAccount extends IStep1, IStep2, IStep3 { }

export type { IStep1, IStep2, IStep3, ICreateAccount };
