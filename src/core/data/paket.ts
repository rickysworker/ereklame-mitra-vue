import { getAssetPath } from "@/core/helpers/assets";

const rndNumber = () => {
  let number = Math.floor(Math.random() * 85) + 1;
  return number
};

const dataTemplate = [
  // 0 Pendaftaran / Penyampaian Dokumen
  {
      uuid: '0',
      nama_paket: 'Reklame Jalan Sudirman',
      "masa_sewa_tahun": 1, // Number
      "masa_sewa_bulan": 2,// Number
      "masa_sewa_hari": 3,// Number
      deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
      nilai_batas_bawah: 10000000,
      jumlah_objek: 3,
      surat: 'testing.pdf',
      timeline_process: 'penyampaian-dok-persyaratan',
      "file_pengumuman_paket": {'nama_file':'test1.pdf','url':'#'},// Object
      status: 'process',
      carousel_img: [
        {
          path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
        },
        {
          path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
        },
        {
          path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
        },
        {
          path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
        },
      ],
      timeline:[
        {
          "urutan": 1,
          "code": "penyampaian-dok-persyaratan",
          'name': "Penyampaian Dokumen Persyaratan",
          'status': 'Open',
          "fase": "mitra",
          "is_display_mitra": true,
          "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
          "start_date": "2024-06-29",
          "end_date": "2024-07-01",
          'icons':'media/icons/duotune/files/fil013.svg'
        },
        {
          "urutan": 2,
          "code": "verif-dok-persyaratan",
          "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
          'status': '',
          "is_display_mitra": true,
          "fase": "jamc",
          "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
          "start_date": "2024-07-02",
          "end_date": "2024-07-05",
          icons:'media/icons/duotune/communication/com009.svg'
        },
        {
          "urutan": 3,
          "code": "pengumuman-dok-persyaratan",
          "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
          'status': '',
          "is_display_mitra": true,
          "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
          "start_date": "2024-07-05",
          "end_date": "2024-07-07",
          'icons':'media/icons/duotune/general/gen007.svg'
        },
        {
          "urutan": 4,
          "code": "aanwijzing",
          "name": "Aanwijzing",
          'status': '',
          "is_display_mitra": true,
          "fase": "mitra",
          "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
          "start_date": "2024-07-07",
          "end_date": "2024-07-09",
          'icons':'media/icons/duotune/communication/com009.svg'
        },
        {
          "urutan": 5,
          "code": "tinjau-kondisi-existing",
          "name": "Peninjauan Kondisi Eksisting",
          'status': '',
          "is_display_mitra": true,
          "fase": "mitra",
          "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
          "start_date": "2024-07-09",
          "end_date": "2024-07-12",
          'icons':'media/icons/duotune/communication/com009.svg'
        },
        {
          "urutan": 6,
          "code": "pembayaran-jaminan",
          "name": "Pembayaran Uang Jaminan",
          'status': '',
          "is_display_mitra": true,
          "fase": "mitra",
          "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
          "start_date": "2024-07-13",
          "end_date": "2024-07-15",
          'icons':'media/icons/duotune/finance/fin006.svg'
        },
        {
          "urutan": 7,
          "code": "verif-pembayaran-jaminan",
          'status': '',
          "name": "Verifikasi Pembayaran Uang Jaminan",
          "is_display_mitra": true,
          "fase": "jamc",
          "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
          "start_date": "2024-07-16",
          "end_date": "2024-07-18",
          'icons':'media/icons/duotune/communication/com009.svg'
        },
        {
          "urutan": 8,
          "code": "pengumuman-mitra-tahap-penawaran",
          "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
          "is_display_mitra": true,
          'status': '',
          "fase": "jamc",
          "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
          "start_date": "2024-07-19",
          "end_date": "2024-07-21",
          icons:'media/icons/duotune/general/gen007.svg'
        },
        {
          "urutan": 9,
          "code": "pengembalian-jaminan",
          "name": "Pengembalian Uang Jaminan Penawaran",
          'status': '',
          "is_display_mitra": false,
          "fase": "jamc",
          "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
          "start_date": "2024-07-22",
          "end_date": "2024-07-24",
          'icons':'media/icons/duotune/finance/fin006.svg'
        },
        {
          "urutan": 10,
          "code": "submit-dokumen-penawaran",
          "name": "Penyampaian Dokumen Penawaran",
          'status': '',
          "is_display_mitra": true,
          "fase": "mitra",
          "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
          "start_date": "2024-07-25",
          "end_date": "2024-07-27",
          'icons':'media/icons/duotune/communication/com009.svg'
        },
        {
          "urutan": 11,
          "code": "open-dokumen-penawaran",
          "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
          'status': '',
          "is_display_mitra": true,
          "fase": "jamc",
          "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
          "start_date": "2024-07-28",
          "end_date": "2024-08-01",
          'icons':'media/icons/duotune/communication/com009.svg'
        },
        {
          "urutan": 12,
          "code": "penetapan-mitra-pemenang",
          "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
          'status': '',
          "is_display_mitra": true,
          "fase": "jamc",
          "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
          "start_date": "2024-08-02",
          "end_date": "2024-08-04",
          icons:'media/icons/duotune/general/gen007.svg'
        },
        {
          "urutan": 13,
          "code": "pengembalian-jaminan-penawaran",
          "name": "Pengembalian Uang Jaminan",
          'status': '',
          "is_display_mitra": false,
          "fase": "jamc",
          "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
          "start_date": "2024-08-05",
          "end_date": "2024-08-06",
          'icons':'media/icons/duotune/finance/fin006.svg'
        },
        {
          "urutan": 14,
          "code": "pelunasan",
          "name": "Pelunasan Uang Sewa Titik Reklame",
          'status': '',
          "is_display_mitra": true,
          "fase": "mitra",
          "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
          "start_date": "2024-08-06",
          "end_date": "2024-08-08",
          'icons':'media/icons/duotune/finance/fin006.svg'
        },
        {
          "urutan": 15,
          "code": "verif-pembayaran-jaminan",
          "name": "Verifikasi Uang Pelunasan",
          'status': '',
          "is_display_mitra": true,
          "fase": "jamc",
          "desc": "lalala",
          "start_date": "2024-08-09",
          "end_date": "2024-08-12",
          'icons':'media/icons/duotune/communication/com009.svg'
        },
        {
          "urutan": 16,
          "code": "penandatanganan-pks",
          "name": "Penandatanganan PKS",
          'status': '',
          "is_display_mitra": true,
          "fase": "mitra",
          "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
          "start_date": "2024-08-13",
          "end_date": "2024-08-21",
          'icons':'media/icons/duotune/communication/com009.svg'
        }
      ],
  },
  // 1
  {
  uuid: '1',
  nama_paket: 'Reklame Antasari',
    "masa_sewa_tahun": 1, // Number
  "masa_sewa_bulan": 2,// Number
  "masa_sewa_hari": 3,// Number
  deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
  nilai_batas_bawah: 1500000,
  jumlah_objek: 3,
  surat: 'testing.pdf',
  "file_pengumuman_paket": {'nama_file':'test2.pdf','url':'#'},// Object
  timeline_process: 'penyampaian-dok-persyaratan',
  status: 'process',
  carousel_img: [
    {
      path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
    },
    {
      path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
    },
    {
      path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
    },
    {
      path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
    },
  ],
  timeline:[
    {
      "urutan": 1,
      "code": "penyampaian-dok-persyaratan",
      'name': "Penyampaian Dokumen Persyaratan",
      'status': 'Open',
      "fase": "mitra",
      "is_display_mitra": true,
      "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
      "start_date": "2024-06-24",
      "end_date": "2024-07-01",
      'icons':'media/icons/duotune/files/fil013.svg'
    },
    {
      "urutan": 2,
      "code": "verif-dok-persyaratan",
      "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
      'status': '',
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
      "start_date": "2024-07-02",
      "end_date": "2024-07-05",
      icons:'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 3,
      "code": "pengumuman-dok-persyaratan",
      "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
      'status': 'Ope ',
      "is_display_mitra": true,
      "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
      "start_date": "2024-07-05",
      "end_date": "2024-07-07",
      'icons':'media/icons/duotune/general/gen007.svg'
    },
    {
      "urutan": 4,
      "code": "aanwijzing",
      "name": "Aanwijzing",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
      "start_date": "2024-07-07",
      "end_date": "2024-07-09",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 5,
      "code": "tinjau-kondisi-existing",
      "name": "Peninjauan Kondisi Eksisting",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
      "start_date": "2024-07-09",
      "end_date": "2024-07-12",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 6,
      "code": "pembayaran-jaminan",
      "name": "Pembayaran Uang Jaminan",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
      "start_date": "2024-07-13",
      "end_date": "2024-07-15",
      'icons':'media/icons/duotune/finance/fin006.svg'
    },
    {
      "urutan": 7,
      "code": "verif-pembayaran-jaminan",
      'status': '',
      "name": "Verifikasi Pembayaran Uang Jaminan",
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
      "start_date": "2024-07-16",
      "end_date": "2024-07-18",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 8,
      "code": "pengumuman-mitra-tahap-penawaran",
      "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
      "is_display_mitra": true,
      'status': '',
      "fase": "jamc",
      "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
      "start_date": "2024-07-19",
      "end_date": "2024-07-21",
      icons:'media/icons/duotune/general/gen007.svg'
    },
    {
      "urutan": 9,
      "code": "pengembalian-jaminan",
      "name": "Pengembalian Uang Jaminan Penawaran",
      'status': '',
      "is_display_mitra": false,
      "fase": "jamc",
      "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
      "start_date": "2024-07-22",
      "end_date": "2024-07-24",
      'icons':'media/icons/duotune/finance/fin006.svg'
    },
    {
      "urutan": 10,
      "code": "submit-dokumen-penawaran",
      "name": "Penyampaian Dokumen Penawaran",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
      "start_date": "2024-07-25",
      "end_date": "2024-07-27",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 11,
      "code": "open-dokumen-penawaran",
      "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
      'status': '',
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
      "start_date": "2024-07-28",
      "end_date": "2024-08-01",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 12,
      "code": "penetapan-mitra-pemenang",
      "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
      'status': '',
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
      "start_date": "2024-08-02",
      "end_date": "2024-08-04",
      icons:'media/icons/duotune/general/gen007.svg'
    },
    {
      "urutan": 13,
      "code": "pengembalian-jaminan-penawaran",
      "name": "Pengembalian Uang Jaminan",
      'status': '',
      "is_display_mitra": false,
      "fase": "jamc",
      "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
      "start_date": "2024-08-05",
      "end_date": "2024-08-06",
      'icons':'media/icons/duotune/finance/fin006.svg'
    },
    {
      "urutan": 14,
      "code": "pelunasan",
      "name": "Pelunasan Uang Sewa Titik Reklame",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
      "start_date": "2024-08-06",
      "end_date": "2024-08-08",
      'icons':'media/icons/duotune/finance/fin006.svg'
    },
    {
      "urutan": 15,
      "code": "verif-pembayaran-jaminan",
      "name": "Verifikasi Uang Pelunasan",
      'status': '',
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "lalala",
      "start_date": "2024-08-09",
      "end_date": "2024-08-12",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 16,
      "code": "penandatanganan-pks",
      "name": "Penandatanganan PKS",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
      "start_date": "2024-08-13",
      "end_date": "2024-08-21",
      'icons':'media/icons/duotune/communication/com009.svg'
    }
  ]
  },
  // 2  
  {
        uuid: '2',
        nama_paket: 'Reklame Jalan Sunter',
        "masa_sewa_tahun": 1, // Number
        "masa_sewa_bulan": 2,// Number
        "masa_sewa_hari": 3,// Number
        deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
        nilai_batas_bawah: 10000000,
        jumlah_objek: 3,
        surat: 'testing.pdf',
        timeline_process: 'penyampaian-dok-persyaratan',
        "file_pengumuman_paket": {'nama_file':'test1.pdf','url':'#'},// Object
        status: 'process',
        carousel_img: [
          {
            path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
          },
          {
            path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
          },
          {
            path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
          },
          {
            path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
          },
        ],
        timeline:[
          {
            "urutan": 1,
            "code": "penyampaian-dok-persyaratan",
            'name': "Penyampaian Dokumen Persyaratan",
            'status': 'Open',
            "fase": "mitra",
            "is_display_mitra": true,
            "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
            "start_date": "2024-06-29",
            "end_date": "2024-07-0",
            'icons':'media/icons/duotune/files/fil013.svg'
          },
          {
            "urutan": 2,
            "code": "verif-dok-persyaratan",
            "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
            'status': '',
            "is_display_mitra": true,
            "fase": "jamc",
            "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
            "start_date": "2024-07-02",
            "end_date": "2024-07-05",
            icons:'media/icons/duotune/communication/com009.svg'
          },
          {
            "urutan": 3,
            "code": "pengumuman-dok-persyaratan",
            "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
            'status': '',
            "is_display_mitra": true,
            "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
            "start_date": "2024-07-05",
            "end_date": "2024-07-07",
            'icons':'media/icons/duotune/general/gen007.svg'
          },
          {
            "urutan": 4,
            "code": "aanwijzing",
            "name": "Aanwijzing",
            'status': '',
            "is_display_mitra": true,
            "fase": "mitra",
            "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
            "start_date": "2024-07-07",
            "end_date": "2024-07-09",
            'icons':'media/icons/duotune/communication/com009.svg'
          },
          {
            "urutan": 5,
            "code": "tinjau-kondisi-existing",
            "name": "Peninjauan Kondisi Eksisting",
            'status': '',
            "is_display_mitra": true,
            "fase": "mitra",
            "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
            "start_date": "2024-07-09",
            "end_date": "2024-07-12",
            'icons':'media/icons/duotune/communication/com009.svg'
          },
          {
            "urutan": 6,
            "code": "pembayaran-jaminan",
            "name": "Pembayaran Uang Jaminan",
            'status': '',
            "is_display_mitra": true,
            "fase": "mitra",
            "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
            "start_date": "2024-07-13",
            "end_date": "2024-07-15",
            'icons':'media/icons/duotune/finance/fin006.svg'
          },
          {
            "urutan": 7,
            "code": "verif-pembayaran-jaminan",
            'status': '',
            "name": "Verifikasi Pembayaran Uang Jaminan",
            "is_display_mitra": true,
            "fase": "jamc",
            "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
            "start_date": "2024-07-16",
            "end_date": "2024-07-18",
            'icons':'media/icons/duotune/communication/com009.svg'
          },
          {
            "urutan": 8,
            "code": "pengumuman-mitra-tahap-penawaran",
            "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
            "is_display_mitra": true,
            'status': '',
            "fase": "jamc",
            "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
            "start_date": "2024-07-19",
            "end_date": "2024-07-21",
            icons:'media/icons/duotune/general/gen007.svg'
          },
          {
            "urutan": 9,
            "code": "pengembalian-jaminan",
            "name": "Pengembalian Uang Jaminan Penawaran",
            'status': '',
            "is_display_mitra": false,
            "fase": "jamc",
            "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
            "start_date": "2024-07-22",
            "end_date": "2024-07-24",
            'icons':'media/icons/duotune/finance/fin006.svg'
          },
          {
            "urutan": 10,
            "code": "submit-dokumen-penawaran",
            "name": "Penyampaian Dokumen Penawaran",
            'status': '',
            "is_display_mitra": true,
            "fase": "mitra",
            "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
            "start_date": "2024-07-25",
            "end_date": "2024-07-27",
            'icons':'media/icons/duotune/communication/com009.svg'
          },
          {
            "urutan": 11,
            "code": "open-dokumen-penawaran",
            "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
            'status': '',
            "is_display_mitra": true,
            "fase": "jamc",
            "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
            "start_date": "2024-07-28",
            "end_date": "2024-08-01",
            'icons':'media/icons/duotune/communication/com009.svg'
          },
          {
            "urutan": 12,
            "code": "penetapan-mitra-pemenang",
            "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
            'status': '',
            "is_display_mitra": true,
            "fase": "jamc",
            "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
            "start_date": "2024-08-02",
            "end_date": "2024-08-04",
            icons:'media/icons/duotune/general/gen007.svg'
          },
          {
            "urutan": 13,
            "code": "pengembalian-jaminan-penawaran",
            "name": "Pengembalian Uang Jaminan",
            'status': '',
            "is_display_mitra": false,
            "fase": "jamc",
            "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
            "start_date": "2024-08-05",
            "end_date": "2024-08-06",
            'icons':'media/icons/duotune/finance/fin006.svg'
          },
          {
            "urutan": 14,
            "code": "pelunasan",
            "name": "Pelunasan Uang Sewa Titik Reklame",
            'status': '',
            "is_display_mitra": true,
            "fase": "mitra",
            "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
            "start_date": "2024-08-06",
            "end_date": "2024-08-08",
            'icons':'media/icons/duotune/finance/fin006.svg'
          },
          {
            "urutan": 15,
            "code": "verif-pembayaran-jaminan",
            "name": "Verifikasi Uang Pelunasan",
            'status': '',
            "is_display_mitra": true,
            "fase": "jamc",
            "desc": "lalala",
            "start_date": "2024-08-09",
            "end_date": "2024-08-12",
            'icons':'media/icons/duotune/communication/com009.svg'
          },
          {
            "urutan": 16,
            "code": "penandatanganan-pks",
            "name": "Penandatanganan PKS",
            'status': '',
            "is_display_mitra": true,
            "fase": "mitra",
            "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
            "start_date": "2024-08-13",
            "end_date": "2024-08-21",
            'icons':'media/icons/duotune/communication/com009.svg'
          }
        ],
  },  
  // 3
  {
    uuid: '3',
    nama_paket: 'Reklame Kamal',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    surat: 'testing.pdf',
    "file_pengumuman_paket": {'nama_file':'test2.pdf','url':'#'},// Object
    timeline_process: 'penyampaian-dok-persyaratan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Open',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-24",
        "end_date": "2024-07-01",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-07-02",
        "end_date": "2024-07-05",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Ope ',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-07-05",
        "end_date": "2024-07-07",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-07-07",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 4
  {
    uuid: '4',
    nama_paket: 'Reklame Diponogoro',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    surat: 'testing.pdf',
    timeline_process: 'penyampaian-dok-persyaratan',
    "file_pengumuman_paket": {'nama_file':'test3.pdf','url':'#'},// Object
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Open',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-24",
        "end_date": "2024-07-01",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-07-02",
        "end_date": "2024-07-05",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': '',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-07-05",
        "end_date": "2024-07-07",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-07-07",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 5
  {
    uuid: '5',
    nama_paket: 'Reklame JIS',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    surat: 'testing.pdf',
    timeline_process: 'penyampaian-dok-persyaratan',
    "file_pengumuman_paket": {'nama_file':'test3.pdf','url':'#'},// Object
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Open',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-24",
        "end_date": "2024-07-01",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-07-02",
        "end_date": "2024-07-05",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': '',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-07-05",
        "end_date": "2024-07-07",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-07-07",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 6
  {
    uuid: '6',
    nama_paket: 'Reklame JIS',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    surat: 'testing.pdf',
    timeline_process: 'penyampaian-dok-persyaratan',
    "file_pengumuman_paket": {'nama_file':'test3.pdf','url':'#'},// Object
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-24",
        "end_date": "2024-07-01",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-07-02",
        "end_date": "2024-07-05",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': '',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-07-05",
        "end_date": "2024-07-07",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-07-07",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 7 Verifikasi Dokumen
  {
    uuid: '7',
    nama_paket: 'Reklame Jalan Senayan',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'verif-dok-persyaratan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-22",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-25",
        "end_date": "2024-07-04",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': '',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-07-05",
        "end_date": "2024-07-07",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-07-07",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 8
  {
  uuid: '8',
  nama_paket: 'Reklame Jalan Padang',
  "masa_sewa_tahun": 1, // Number
  "masa_sewa_bulan": 2,// Number
  "masa_sewa_hari": 3,// Number
  deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
  nilai_batas_bawah: 1500000,
  jumlah_objek: 3,
  surat: 'testing.pdf',
  timeline_process: 'verif-dok-persyaratan',
  "file_pengumuman_paket": {'nama_file':'test5.pdf','url':'#'},// Object
  status: 'process',
  carousel_img: [
    {
      path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
    },
    {
      path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
    },
    {
      path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
    },
    {
      path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
    },
  ],
  timeline:[
    {
      "urutan": 1,
      "code": "penyampaian-dok-persyaratan",
      'name': "Penyampaian Dokumen Persyaratan",
      'status': 'Done',
      "fase": "mitra",
      "is_display_mitra": true,
      "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
      "start_date": "2024-06-21",
      "end_date": "2024-06-23",
      'icons':'media/icons/duotune/files/fil013.svg'
    },
    {
      "urutan": 2,
      "code": "verif-dok-persyaratan",
      "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
      'status': 'Open',
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
      "start_date": "2024-06-23",
      "end_date": "2024-07-05",
      icons:'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 3,
      "code": "pengumuman-dok-persyaratan",
      "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
      'status': '',
      "is_display_mitra": true,
      "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
      "start_date": "2024-07-05",
      "end_date": "2024-07-07",
      'icons':'media/icons/duotune/general/gen007.svg'
    },
    {
      "urutan": 4,
      "code": "aanwijzing",
      "name": "Aanwijzing",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
      "start_date": "2024-07-07",
      "end_date": "2024-07-09",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 5,
      "code": "tinjau-kondisi-existing",
      "name": "Peninjauan Kondisi Eksisting",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
      "start_date": "2024-07-09",
      "end_date": "2024-07-12",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 6,
      "code": "pembayaran-jaminan",
      "name": "Pembayaran Uang Jaminan",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
      "start_date": "2024-07-13",
      "end_date": "2024-07-15",
      'icons':'media/icons/duotune/finance/fin006.svg'
    },
    {
      "urutan": 7,
      "code": "verif-pembayaran-jaminan",
      'status': '',
      "name": "Verifikasi Pembayaran Uang Jaminan",
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
      "start_date": "2024-07-16",
      "end_date": "2024-07-18",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 8,
      "code": "pengumuman-mitra-tahap-penawaran",
      "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
      "is_display_mitra": true,
      'status': '',
      "fase": "jamc",
      "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
      "start_date": "2024-07-19",
      "end_date": "2024-07-21",
      icons:'media/icons/duotune/general/gen007.svg'
    },
    {
      "urutan": 9,
      "code": "pengembalian-jaminan",
      "name": "Pengembalian Uang Jaminan Penawaran",
      'status': '',
      "is_display_mitra": false,
      "fase": "jamc",
      "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
      "start_date": "2024-07-22",
      "end_date": "2024-07-24",
      'icons':'media/icons/duotune/finance/fin006.svg'
    },
    {
      "urutan": 10,
      "code": "submit-dokumen-penawaran",
      "name": "Penyampaian Dokumen Penawaran",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
      "start_date": "2024-07-25",
      "end_date": "2024-07-27",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 11,
      "code": "open-dokumen-penawaran",
      "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
      'status': '',
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
      "start_date": "2024-07-28",
      "end_date": "2024-08-01",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 12,
      "code": "penetapan-mitra-pemenang",
      "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
      'status': '',
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
      "start_date": "2024-08-02",
      "end_date": "2024-08-04",
      icons:'media/icons/duotune/general/gen007.svg'
    },
    {
      "urutan": 13,
      "code": "pengembalian-jaminan-penawaran",
      "name": "Pengembalian Uang Jaminan",
      'status': '',
      "is_display_mitra": false,
      "fase": "jamc",
      "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
      "start_date": "2024-08-05",
      "end_date": "2024-08-06",
      'icons':'media/icons/duotune/finance/fin006.svg'
    },
    {
      "urutan": 14,
      "code": "pelunasan",
      "name": "Pelunasan Uang Sewa Titik Reklame",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
      "start_date": "2024-08-06",
      "end_date": "2024-08-08",
      'icons':'media/icons/duotune/finance/fin006.svg'
    },
    {
      "urutan": 15,
      "code": "verif-pembayaran-jaminan",
      "name": "Verifikasi Uang Pelunasan",
      'status': '',
      "is_display_mitra": true,
      "fase": "jamc",
      "desc": "lalala",
      "start_date": "2024-08-09",
      "end_date": "2024-08-12",
      'icons':'media/icons/duotune/communication/com009.svg'
    },
    {
      "urutan": 16,
      "code": "penandatanganan-pks",
      "name": "Penandatanganan PKS",
      'status': '',
      "is_display_mitra": true,
      "fase": "mitra",
      "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
      "start_date": "2024-08-13",
      "end_date": "2024-08-21",
      'icons':'media/icons/duotune/communication/com009.svg'
    }
  ]
  },
  // 9
  {
    uuid: '9',
    nama_paket: 'Reklame Jalan Tebet',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    surat: 'testing.pdf',
    timeline_process: 'verif-dok-persyaratan',
    status: 'process',
    "file_pengumuman_paket": {'nama_file':'test6.pdf','url':'#'},// Object
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-14",
        "end_date": "2024-06-19",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-23",
        "end_date": "2024-06-26",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': '',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-07-05",
        "end_date": "2024-07-07",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-07-07",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 10 Pengumuman Hasil Verifikasi
  {
    uuid: '10',
    nama_paket: 'Reklame Jalan Ambarawa',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengumuman-dok-persyaratan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-22",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-25",
        "end_date": "2024-07-04",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Open',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-07-05",
        "end_date": "2024-07-07",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-07-07",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 11 
  {
    uuid: '11',
    nama_paket: 'Reklame Jalan Cendana',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengumuman-dok-persyaratan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-22",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-04",
        "end_date": "2024-06-24",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Open',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-24",
        "end_date": "2024-07-07",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-07-07",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 12 
  {
    uuid: '12',
    nama_paket: 'Reklame Jalan Jeruk Purut',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengumuman-dok-persyaratan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-22",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-04",
        "end_date": "2024-06-24",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-24",
        "end_date": "2024-07-07",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-07-07",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 13 Aanwijzing
  {
    uuid: '13',
    nama_paket: 'Reklame Jalan Angke',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'aanwijzing',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-22",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-04",
        "end_date": "2024-06-24",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-29",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 14 
  {
    uuid: '14',
    nama_paket: 'Reklame Jalan Kasablangka',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'aanwijzing',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-21",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-23",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-25",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 15
  {
    uuid: '15',
    nama_paket: 'Reklame Jalan Mutiara',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'aanwijzing',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-21",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-23",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-25",
        "end_date": "2024-07-09",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-07-09",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 16 Peninjauan Existing
  {
    uuid: '16',
    nama_paket: 'Reklame Jalan Kesaktian',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'tinjau-kondisi-existing',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-24",
        "end_date": "2024-06-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-28",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 17
  {
    uuid: '17',
    nama_paket: 'Reklame Jalan Pedalaman',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'tinjau-kondisi-existing',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-25",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 18
  {
    uuid: '18',
    nama_paket: 'Reklame Jalan Medan Barat',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'tinjau-kondisi-existing',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-25",
        "end_date": "2024-07-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-07-13",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 19 Pembayaran Jaminan
  {
    uuid: '19',
    nama_paket: 'Reklame Jalan Medan Timur',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pembayaran-jaminan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-29",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 20 
  {
    uuid: '20',
    nama_paket: 'Reklame Jalan Medan Utara',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pembayaran-jaminan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-25",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 21
  {
    uuid: '21',
    nama_paket: 'Reklame Jalan Medan Selatan',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pembayaran-jaminan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-25",
        "end_date": "2024-07-15",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': '',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-07-16",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 22 Verifikasi Jaminan
  {
    uuid: '22',
    nama_paket: 'Reklame Jalan Antapani',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'verif-pembayaran-jaminan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Open',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-29",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 23
  {
    uuid: '23',
    nama_paket: 'Reklame Jalan Sabang',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'verif-pembayaran-jaminan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Open',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 24
  {
    uuid: '24',
    nama_paket: 'Reklame Jalan Thamrin',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'verif-pembayaran-jaminan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': '',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 25 Pengumuman Mitra Tahap Penawaran
  {
    uuid: '25',
    nama_paket: 'Reklame Jalan Sudiatmo',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengumuman-mitra-tahap-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-07-18",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Open',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-07-19",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 26
  {
    uuid: '26',
    nama_paket: 'Reklame Jalan Haryanto',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengumuman-mitra-tahap-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Open',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 27
  {
    uuid: '27',
    nama_paket: 'Reklame Jalan Pancoran',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengumuman-mitra-tahap-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 28
  {
    uuid: '28',
    nama_paket: 'Reklame Jalan Pasar Rebo',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengumuman-mitra-tahap-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Fail',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-21",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-07-22",
        "end_date": "2024-07-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 29 Pengembalian Dana Jaminan
  {
    uuid: '29',
    nama_paket: 'Rekalme Jalan Pasar Kamis',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengembalian-jaminan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Fail',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-29",
        "end_date": "2024-07-05",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 30
  {
    uuid: '30',
    nama_paket: 'Rekalme Jalan Pasar Senen',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengembalian-jaminan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Fail',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-07-05",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 31
  {
    uuid: '31',
    nama_paket: 'Rekalme Jalan Pasar Minggu',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengembalian-jaminan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Fail',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-07-05",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-07-25",
        "end_date": "2024-07-27",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 32 Penyampaian Dokumen Penawaran
  {
    uuid: '32',
    nama_paket: 'Reklame Jalan Dewi Sartika',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'submit-dokumen-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-26",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-29",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 33
  {
    uuid: '33',
    nama_paket: 'Reklame Jalan Perintis',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'submit-dokumen-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 34
  {
    uuid: '34',
    nama_paket: 'Reklame Jalan Kemerdekaan',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'submit-dokumen-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-07-28",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 35 Verifikasi Dokumen Penawaran -- open-dokumen-penawaran
  {
    uuid: '35',
    nama_paket: 'Reklame Jalan Keadilan',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'open-dokumen-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-30",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 36 
  {
    uuid: '36',
    nama_paket: 'Reklame Jalan Kemanggisan',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'open-dokumen-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-25",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 37
  {
    uuid: '37',
    nama_paket: 'Reklame Jalan Kejayaan',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'open-dokumen-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-25",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-08-02",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 38 Penetapan Pemenang
  {
    uuid: '38',
    nama_paket: 'Reklame Jalan Susilo',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'penetapan-mitra-pemenang',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-25",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-30",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 39
  {
    uuid: '39',
    nama_paket: 'Reklame Jalan Mangunkusumo',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'penetapan-mitra-pemenang',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-25",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-26",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 40
  {
    uuid: '40',
    nama_paket: 'Reklame Jalan Yos Sudarso',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'penetapan-mitra-pemenang',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-25",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-26",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 41
  {
    uuid: '41',
    nama_paket: 'Reklame Jalan Pahlawan Revolusi',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'penetapan-mitra-pemenang',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-25",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Fail',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-26",
        "end_date": "2024-08-04",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-08-05",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 42 Pengembalian uang jaminan
  {
    uuid: '42',
    nama_paket: 'Reklame Jalan Duren Tiga',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengembalian-jaminan-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-25",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Fail',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-30",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 43
  {
    uuid: '43',
    nama_paket: 'Reklame Jalan Keramat',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengembalian-jaminan-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-25",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Fail',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-26",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 44
  {
    uuid: '44',
    nama_paket: 'Reklame Jalan Sentiong',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pengembalian-jaminan-penawaran',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-07-29",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-25",
        "end_date": "2024-08-01",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Fail',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-26",
        "end_date": "2024-08-06",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-08-06",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": false,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 45 Pelunasan
  {
    uuid: '45',
    nama_paket: 'Reklame Jalan Kawasan Pulogadung',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pelunasan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-24",
        "end_date": "2024-08-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-06-30",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 46 
  {
    uuid: '46',
    nama_paket: 'Reklame Jalan Kawasan PIK',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pelunasan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-24",
        "end_date": "2024-08-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-06-25",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 47
  {
    uuid: '47',
    nama_paket: 'Reklame Jalan Kebon Sirih',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'pelunasan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-24",
        "end_date": "2024-08-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-06-25",
        "end_date": "2024-08-08",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': '',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-08-09",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 48 Verifikasi Uang Pelunasan
  {
    uuid: '48',
    nama_paket: 'Reklame Jalan Kebon Nangka',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'verif-pelunasan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-24",
        "end_date": "2024-08-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-06-30",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 49 
  {
    uuid: '49',
    nama_paket: 'Reklame Jalan Lingkar Dalam',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'verif-pelunasan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-24",
        "end_date": "2024-08-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-06-26",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': '',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 50 
  {
    uuid: '50',
    nama_paket: 'Reklame Jalan Lingkar Luar',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'verif-pelunasan',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-24",
        "end_date": "2024-08-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-06-26",
        "end_date": "2024-08-12",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-08-13",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 51 Penandatanganan PKS
  {
    uuid: '51',
    nama_paket: 'Reklame Jalan Tegal Alur',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'penandatanganan-pks',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': 'Open',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-24",
        "end_date": "2024-08-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': 'Open',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-06-30",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 52
  {
    uuid: '52',
    nama_paket: 'Reklame Jalan Cengkareng',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'penandatanganan-pks',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-24",
        "end_date": "2024-08-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': 'Open',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-06-26",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  // 53
  {
    uuid: '53',
    nama_paket: 'Reklame Jalan Puri Indah',
    "masa_sewa_tahun": 1, // Number
    "masa_sewa_bulan": 2,// Number
    "masa_sewa_hari": 3,// Number
    deskripsi: 'A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod. Lorem ipsum dolor sit amet consectetur adipiscing elit tellus tempor curae, pulvinar hendrerit parturient ornare eu porttitor habitant dictumst. Magnis enim hac tempus per lacinia fusce eget venenatis libero suscipit aliquet blandit, tellus eleifend commodo dictum sollicitudin netus semper mauris natoque facilisis. A laoreet condimentum accumsan litora justo egestas dignissim et sem commodo, volutpat dui pellentesque aliquet arcu euismod sagittis sodales sociosqu, nisl dapibus mollis id porttitor tempus eget cum est. Pretium mollis turpis nulla proin arcu vestibulum facilisis fringilla, curae ac blandit eget gravida volutpat eros penatibus, faucibus natoque semper libero porta luctus taciti.Nullam cras euismod',
    nilai_batas_bawah: 1500000,
    jumlah_objek: 3,
    "file_pengumuman_paket": {'nama_file':'test4.pdf','url':'#'},// Object
    surat: 'testing.pdf',
    timeline_process: 'penandatanganan-pks',
    status: 'process',
    carousel_img: [
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
      {
        path: getAssetPath(`media/stock/900x600/${rndNumber()}.jpg`)
      },
    ],
    timeline:[
      {
        "urutan": 1,
        "code": "penyampaian-dok-persyaratan",
        'name': "Penyampaian Dokumen Persyaratan",
        'status': 'Done',
        "fase": "mitra",
        "is_display_mitra": true,
        "desc": "Tahapan Peserta memilih paket yang akan diikuti dan melakukan unggah Dokumen Persyaratan Administrasi sebagaimana yang dipersyaratkan.",
        "start_date": "2024-06-15",
        "end_date": "2024-06-16",
        'icons':'media/icons/duotune/files/fil013.svg'
      },
      {
        "urutan": 2,
        "code": "verif-dok-persyaratan",
        "name": "Verifikasi Kelengkapan Dokumen Persyaratan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi kelengkapan dan/atau kesesuaian Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Staff Upload BA Verifikasi dam Set Informasi Aanwijzing",
        "start_date": "2024-06-17",
        "end_date": "2024-06-18",
        icons:'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 3,
        "code": "pengumuman-dok-persyaratan",
        "name": "Pengumuman Hasil Verifikasi Dokumen Persyaratan Administrasi",
        'status': 'Done',
        "is_display_mitra": true,
        "desc": "UP JAMC mengumumkan hasil verifikasi Dokumen Persyaratan Administrasi Pemilihan Mitra Sewa Titik Reklame. Pada timeline ini dapat mengubah informasi aanwijzing",
        "start_date": "2024-06-19",
        "end_date": "2024-06-20",
        'icons':'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 4,
        "code": "aanwijzing",
        "name": "Aanwijzing",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Aanwijzing merupakan tahapan penjelasan Petunjuk Teknis Pemilihan Mitra Sewa Titik Reklame. Staff melakukan Upload BA Aanwijzing dan Setup Informasi Peninjauan Existing (Required) sekaligus Upload Rundown Peninjauan Kondisi Existing",
        "start_date": "2024-06-20",
        "end_date": "2024-06-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 5,
        "code": "tinjau-kondisi-existing",
        "name": "Peninjauan Kondisi Eksisting",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peninjauan Kondisi Eksisting dilakukan terhadap JPO dan Flyover. Staff melakukan Upload BA Peninjauan Kondisi Existing. Pada timeline ini masih dapat melakukan perubahan informasi peninjauan kondisi existing",
        "start_date": "2024-06-22",
        "end_date": "2024-06-22",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 6,
        "code": "pembayaran-jaminan",
        "name": "Pembayaran Uang Jaminan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta melakukan pembayaran uang jaminan sebesar 20% dari nilai batas bawah",
        "start_date": "2024-06-23",
        "end_date": "2024-06-23",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 7,
        "code": "verif-pembayaran-jaminan",
        'status': 'Done',
        "name": "Verifikasi Pembayaran Uang Jaminan",
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "UP JAMC melakukan verifikasi Pembayaran Uang Jaminan. Staff melakukan Upload BA Verifikasi Pembayaran Uang Jaminan",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 8,
        "code": "pengumuman-mitra-tahap-penawaran",
        "name": "Pengumuman Mitra Yang Dapat Mengikuti Tahapan Penawaran",
        "is_display_mitra": true,
        'status': 'Done',
        "fase": "jamc",
        "desc": "UP JAMC mengumumkan Mitra Yang Dapat Mengikuti Tahapan Penawaran berdasarkan hasil verifikasi uang pembayaran",
        "start_date": "2024-06-24",
        "end_date": "2024-07-24",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 9,
        "code": "pengembalian-jaminan",
        "name": "Pengembalian Uang Jaminan Penawaran",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sesuai berdasarkan hasil verifikasi. Staff melakukan upload Bukti Pengembalian Uang Jaminan & Tanggal Transaksi Pengembalian di Bank",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 10,
        "code": "submit-dokumen-penawaran",
        "name": "Penyampaian Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Peserta menginput nilai penawaran harga sewa titik reklame",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 11,
        "code": "open-dokumen-penawaran",
        "name": "Pembukaan dan Verifikasi Dokumen Penawaran",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah membuka dokumen Penawaran Harga Sewa Titik Reklame. Staff melakukan upload BA Pembukaan Dokumen, upload SK Kepala Badan Penetapan Pemenang, upload BA Pemilihan",
        "start_date": "2024-06-24",
        "end_date": "2024-08-24",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 12,
        "code": "penetapan-mitra-pemenang",
        "name": "Penetapan dan Pengumuman Mitra Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "Kepala Badan Pengelolaan Aset Daerah menetapkan dan mengumumkan peserta yang dinyatakan sebagai Pemenang Pemilihan Mitra Sewa Titik Reklame",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        icons:'media/icons/duotune/general/gen007.svg'
      },
      {
        "urutan": 13,
        "code": "pengembalian-jaminan-penawaran",
        "name": "Pengembalian Uang Jaminan",
        'status': '',
        "is_display_mitra": false,
        "fase": "jamc",
        "desc": "UP JAMC melakukan pengembalian uang jaminan kepada peserta yang dinyatakan tidak sebagai pemenang",
        "start_date": "2024-06-24",
        "end_date": "2024-06-24",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 14,
        "code": "pelunasan",
        "name": "Pelunasan Uang Sewa Titik Reklame",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "Pemenang melakukan pembayaran uang pelunasan uang sewa titik reklame. Staff melakukan upload Bukti Bayar",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        'icons':'media/icons/duotune/finance/fin006.svg'
      },
      {
        "urutan": 15,
        "code": "verif-pelunasan",
        "name": "Verifikasi Uang Pelunasan",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "jamc",
        "desc": "lalala",
        "start_date": "2024-06-25",
        "end_date": "2024-06-25",
        'icons':'media/icons/duotune/communication/com009.svg'
      },
      {
        "urutan": 16,
        "code": "penandatanganan-pks",
        "name": "Penandatanganan PKS",
        'status': 'Done',
        "is_display_mitra": true,
        "fase": "mitra",
        "desc": "UP JAMC dan Peserta melakukan penandatanganan PKS Sewa Titik Reklame. Staff melakukan Setup Informasi Penandatangan PKS",
        "start_date": "2024-06-26",
        "end_date": "2024-08-21",
        'icons':'media/icons/duotune/communication/com009.svg'
      }
    ]
  },
  
]

export default dataTemplate;
