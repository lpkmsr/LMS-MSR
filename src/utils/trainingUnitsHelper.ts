/**
 * Helper modul unit kompetensi / kurikulum pelatihan LPK MSR INDONESIA
 * Menghasilkan daftar unit kompetensi resmi dan Jam Pelatihan (JP)
 * yang sesuai dengan Jenis Pelatihan yang diikuti oleh peserta.
 */

export interface TrainingUnit {
  no: string;
  code: string;
  title: string;
  jp: number;
  acuan?: string;
  result?: string;
}

// Koleksi data unit kurikulum per jenis pelatihan
const TRAINING_UNITS_DATABASE: Record<string, { categoryKeyword: string[]; totalJp: number; units: TrainingUnit[] }> = {
  digital_marketing: {
    categoryKeyword: ['digital marketing', 'tiktok', 'shopee', 'umkm', 'e-commerce', 'sosial media', 'copywriting'],
    totalJp: 24,
    units: [
      {
        no: '1',
        code: 'M.731000.001.01',
        title: 'Mengidentifikasi Elemen Pemasaran Digital & Riset Pasar Produk UMKM',
        jp: 4,
        acuan: 'SKKNI Digital Marketing',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'M.731000.002.01',
        title: 'Merancang Strategi Konten Kreatif, Media Sosial & Copywriting Menjual',
        jp: 4,
        acuan: 'SKKNI Digital Marketing',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'M.731000.003.01',
        title: 'Mengelola Toko Online di Marketplace & Etalase TikTok Shop',
        jp: 4,
        acuan: 'SKKNI E-Commerce',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'M.731000.004.01',
        title: 'Menjalankan Kampanye Iklan Berbayar Meta Ads & TikTok Ads Berbasis ROAS',
        jp: 4,
        acuan: 'SKKNI Digital Marketing',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'M.731000.005.01',
        title: 'Mengelola Transaksi Penjualan Digital & Integrasi Pembayaran QRIS Merchant',
        jp: 4,
        acuan: 'Standar Fintech UMKM',
        result: 'KOMPETEN'
      },
      {
        no: '6',
        code: 'M.731000.006.01',
        title: 'Menganalisis Metrik Kinerja Penjualan Digital & Retensi Pelanggan',
        jp: 4,
        acuan: 'SKKNI Digital Marketing',
        result: 'KOMPETEN'
      }
    ]
  },

  vokasi_komputer: {
    categoryKeyword: ['canva', 'operator komputer', 'desain grafis', 'perkantoran', 'siap kerja', 'office', 'vokasi-2026-v1'],
    totalJp: 36,
    units: [
      {
        no: '1',
        code: 'J.620100.004.01',
        title: 'Mengoperasikan Piranti Lunak Pengolah Kata Tingkat Mahir (Word Processing)',
        jp: 6,
        acuan: 'SKKNI Operator Komputer',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'J.620100.005.01',
        title: 'Mengoperasikan Lembar Sebar (Spreadsheet) untuk Pengolahan Data Perkantoran',
        jp: 6,
        acuan: 'SKKNI Operator Komputer',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'J.620100.006.01',
        title: 'Mengoperasikan Perangkat Lunak Presentasi & Canva Design Media Promosi',
        jp: 8,
        acuan: 'SKKNI Desain Komunikasi Visual',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'J.620100.009.01',
        title: 'Mengelola Manajemen Berkas Digital, Cloud Storage & Keamanan Data Kantor',
        jp: 6,
        acuan: 'Standar TIK Terapan',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'J.620100.012.01',
        title: 'Membuat Portofolio Karya Grafis Visual Digital Siap Cetak dan Publikasi Web',
        jp: 6,
        acuan: 'SKKNI Desain Grafis',
        result: 'KOMPETEN'
      },
      {
        no: '6',
        code: 'J.620100.015.01',
        title: 'Menerapkan Komunikasi Efektif & Etika Pelayanan Administrasi Modern',
        jp: 4,
        acuan: 'Standar Administrasi Perkantoran',
        result: 'KOMPETEN'
      }
    ]
  },

  spbe_digital_gov: {
    categoryKeyword: ['spbe', 'digital leadership', 'asn', 'pemerintahan', 'government', 'spbe-2026-a1'],
    totalJp: 48,
    units: [
      {
        no: '1',
        code: 'J.62SPB01.001.1',
        title: 'Menganalisis Domain Arsitektur SPBE & Integrasi Layanan Publik Digital',
        jp: 8,
        acuan: 'Perpres No. 95/2018 SPBE',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'J.62SPB01.002.1',
        title: 'Merumuskan Peta Rencana & Rencana Induk Transformasi SPBE Instansi',
        jp: 8,
        acuan: 'PermenPANRB SPBE',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'J.62SPB01.003.1',
        title: 'Menerapkan Manajemen Risiko & Tata Kelola Keamanan Informasi SPBE',
        jp: 8,
        acuan: 'BSSN & Standar SPBE',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'J.62SPB01.004.1',
        title: 'Mengelola Interoperabilitas Data, Satu Data Indonesia & Bagi Pakai Informasi',
        jp: 8,
        acuan: 'Perpres Satu Data No. 39/2019',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'J.62SPB01.005.1',
        title: 'Mengembangkan Budaya Kerja Digital & Kepemimpinan ASN Transformatif',
        jp: 8,
        acuan: 'Standar Kompetensi ASN',
        result: 'KOMPETEN'
      },
      {
        no: '6',
        code: 'J.62SPB01.006.1',
        title: 'Melaksanakan Evaluasi Mandiri Tingkat Kematangan Indeks Kinerja SPBE',
        jp: 8,
        acuan: 'Pedoman Evaluasi KemenPANRB',
        result: 'KOMPETEN'
      }
    ]
  },

  audit_pbj: {
    categoryKeyword: ['audit', 'pengadaan', 'e-audit', 'inspektorat', 'pbj', 'spse', 'audit-2026-a2'],
    totalJp: 32,
    units: [
      {
        no: '1',
        code: 'M.69AUD01.001.1',
        title: 'Memahami Regulasi Pengadaan Barang/Jasa Pemerintah & Titik Rawan Fraud PBJ',
        jp: 6,
        acuan: 'Perpres Pengadaan PBJ',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'M.69AUD01.002.1',
        title: 'Mengoperasikan Sistem SPSE & E-Katalog V5 untuk Penelusuran Rekam Jejak Audit',
        jp: 6,
        acuan: 'LKPP RI',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'M.69AUD01.003.1',
        title: 'Melakukan Analisis Data Forensik, Anomali Penawaran & Deteksi Kolusi Tender',
        jp: 8,
        acuan: 'Standar Audit APIP',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'M.69AUD01.004.1',
        title: 'Menyusun Kertas Kerja Audit (KKA) Pengadaan Berbasis Manajemen Risiko',
        jp: 6,
        acuan: 'Standar Audit BPKP',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'M.69AUD01.005.1',
        title: 'Menyusun Laporan Hasil Audit (LHA) Digital & Rekomendasi Perbaikan Pengadaan',
        jp: 6,
        acuan: 'Standar Laporan APIP',
        result: 'KOMPETEN'
      }
    ]
  },

  master_trainer_tot: {
    categoryKeyword: ['master trainer', 'tot', 'metodologi', 'level 6', 'level 5', 'level 4', 'level 3', 'instruktur', 'bnsp-2026-l6'],
    totalJp: 60,
    units: [
      {
        no: '1',
        code: 'N.78SPS02.001.1',
        title: 'Menentukan Kebutuhan Pelatihan Individu & Organisasi Berbasis Standar Industri',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'N.78SPS02.008.2',
        title: 'Merancang Sesi Pembelajaran Terstruktur & Asesmen Portofolio Digital',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'N.78SPS02.028.1',
        title: 'Memfasilitasi Pembelajaran Aktif, Evaluasi Capaian & Integritas Kelulusan',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'N.78SPS02.014.1',
        title: 'Merencanakan Penyajian Materi Pelatihan & Evaluasi Pembelajaran Vokasi',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'N.78SPS02.016.1',
        title: 'Mengelola Bahan Pelatihan, Media Digital & Sarana Prasarana Diklat',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      },
      {
        no: '6',
        code: 'N.78SPS02.018.1',
        title: 'Menerapkan Prinsip K3 dan Keselamatan Kerja dalam Pelatihan Vokasi',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      },
      {
        no: '7',
        code: 'N.78SPS02.019.1',
        title: 'Melaksanakan Penilaian Hasil Belajar Peserta Secara Obyektif & Transparan',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      },
      {
        no: '8',
        code: 'N.78SPS02.022.1',
        title: 'Mengembangkan Perangkat Penilaian Asesmen Berbasis Portofolio & CBT',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      },
      {
        no: '9',
        code: 'N.78SPS02.025.1',
        title: 'Menyusun Program Pelatihan Kerja Sesuai Standar Kebutuhan Industri',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      },
      {
        no: '10',
        code: 'N.78SPS02.042.1',
        title: 'Mengelola Sistem Penjaminan Mutu Internal Pelatihan Kerja LPK',
        jp: 6,
        acuan: 'SKKNI No. 333/2020',
        result: 'KOMPETEN'
      }
    ]
  },

  bisnis_manajemen: {
    categoryKeyword: ['bisnis', 'manajemen', 'kbli 78425', 'perusahaan swasta', 'kbli-78425'],
    totalJp: 40,
    units: [
      {
        no: '1',
        code: 'M.702090.001.1',
        title: 'Menyusun Perencanaan Strategis Organisasi & Indikator Kinerja (KPI) Karyawan',
        jp: 8,
        acuan: 'SKKNI Manajemen Bisnis',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'M.702090.002.1',
        title: 'Mengelola Efisiensi Operasional Usaha & Manajemen Rantai Pasok',
        jp: 8,
        acuan: 'SKKNI Manajemen Bisnis',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'M.702090.003.1',
        title: 'Menerapkan Tata Kelola Keuangan Usaha, Analisis Cash Flow & Budgeting',
        jp: 8,
        acuan: 'SKKNI Keuangan Perusahaan',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'M.702090.004.1',
        title: 'Mengelola Hubungan Pelanggan (CRM) & Negosiasi Kemitraan Bisnis Strategis',
        jp: 8,
        acuan: 'SKKNI Pemasaran & Negosiasi',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'M.702090.005.1',
        title: 'Mengembangkan Sistem Pengawasan Kinerja & Kepatuhan Legal Usaha',
        jp: 8,
        acuan: 'SKKNI Manajemen Kepatuhan',
        result: 'KOMPETEN'
      }
    ]
  },

  software_eng: {
    categoryKeyword: ['tik', 'software engineering', 'developer', 'pemrograman', 'kbli 78422', 'kbli-78422'],
    totalJp: 48,
    units: [
      {
        no: '1',
        code: 'J.620100.010.01',
        title: 'Merancang Arsitektur Perangkat Lunak & Struktur Database Relasional Modern',
        jp: 8,
        acuan: 'SKKNI Software Development',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'J.620100.011.01',
        title: 'Mengimplementasikan Pemrograman Berorientasi Objek & REST API Backend',
        jp: 10,
        acuan: 'SKKNI Software Development',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'J.620100.012.01',
        title: 'Melaksanakan Pengujian Perangkat Lunak (Unit, Integration & Security Testing)',
        jp: 8,
        acuan: 'SKKNI Software Development',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'J.620100.013.01',
        title: 'Mengelola Version Control Sistem Git & Otomasi Deployment Cloud CI/CD',
        jp: 10,
        acuan: 'SKKNI DevOps & Cloud',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'J.620100.014.01',
        title: 'Menerapkan Standar Keamanan Kode OWASP & Dokumentasi Teknis Sistem',
        jp: 12,
        acuan: 'SKKNI Software Development',
        result: 'KOMPETEN'
      }
    ]
  },

  keamanan_informasi: {
    categoryKeyword: ['keamanan informasi', 'it sec', 'iso 27001', 'csirt', 'cyber security', 'kbli 62021', 'kbli-62021'],
    totalJp: 50,
    units: [
      {
        no: '1',
        code: 'J.620200.001.01',
        title: 'Mengidentifikasi Aset Informasi Kritis & Analisis Ancaman Siber Organisasi',
        jp: 10,
        acuan: 'SKKNI Keamanan Informasi',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'J.620200.002.01',
        title: 'Merancang Kerangka Kerja & Kebijakan Keamanan Berstandar ISO/IEC 27001:2022',
        jp: 10,
        acuan: 'Standar ISO 27001',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'J.620200.003.01',
        title: 'Melaksanakan Penilaian Kerentanan (Vulnerability Assessment) & Mitigasi Risiko',
        jp: 10,
        acuan: 'SKKNI Keamanan Informasi',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'J.620200.004.01',
        title: 'Menyusun Prosedur Tanggap Darurat Insiden Siber & Pembentukan Tim CSIRT',
        jp: 10,
        acuan: 'BSSN & Standar CSIRT',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'J.620200.005.01',
        title: 'Melaksanakan Audit Keamanan Informasi Internal & Laporan Rekomendasi Perbaikan',
        jp: 10,
        acuan: 'SKKNI Audit IT',
        result: 'KOMPETEN'
      }
    ]
  },

  konsultasi_manajemen: {
    categoryKeyword: ['konsultasi manajemen', 'kbli 70209', 'kbli-70209', 'sop', 'tata kelola'],
    totalJp: 40,
    units: [
      {
        no: '1',
        code: 'M.702090.010.1',
        title: 'Analisis Struktur Organisasi & Desain Standar Operasional Prosedur (SOP)',
        jp: 8,
        acuan: 'SKKNI Konsultasi Manajemen',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'M.702090.011.1',
        title: 'Penyusunan Arsitektur Proses Bisnis & Indikator Kinerja Utama (IKU)',
        jp: 8,
        acuan: 'SKKNI Konsultasi Manajemen',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'M.702090.012.1',
        title: 'Perumusan Manajemen Risiko & Business Continuity Plan (BCP)',
        jp: 8,
        acuan: 'Standar Manajemen Risiko',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'M.702090.013.1',
        title: 'Evaluasi Efisiensi Tata Kelola Organisasi & Produktivitas Kinerja Tim',
        jp: 8,
        acuan: 'SKKNI Konsultasi Manajemen',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'M.702090.014.1',
        title: 'Penyusunan Dokumen Rekomendasi Konsultasi Manajemen Terapan & Executive Report',
        jp: 8,
        acuan: 'Standar Mutu LPK MSR',
        result: 'KOMPETEN'
      }
    ]
  },

  barista_kopi: {
    categoryKeyword: ['barista', 'kopi', 'coffee', 'cafe', 'kuliner', 'minuman'],
    totalJp: 36,
    units: [
      {
        no: '1',
        code: 'I.563030.001.01',
        title: 'Mengelola Penyimpanan Bahan Baku Kopi & Kalibrasi Mesin Grinder Profesional',
        jp: 6,
        acuan: 'SKKNI Barista Kemenaker',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'I.563030.002.01',
        title: 'Mengoperasikan Mesin Espresso Komersial & Teknik Ekstraksi Manual Brewing',
        jp: 8,
        acuan: 'SKKNI Barista Kemenaker',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'I.563030.003.01',
        title: 'Teknik Frothing/Steaming Susu & Pembuatan Seni Kopi Latte Art Berkelanjutan',
        jp: 8,
        acuan: 'SKKNI Barista Kemenaker',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'I.563030.004.01',
        title: 'Menerapkan Prinsip Sanitasi, Keamanan Pangan (HACCP) & K3 di Kedai Kopi',
        jp: 6,
        acuan: 'Standar Sanitasi Kuliner',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'I.563030.005.01',
        title: 'Manajemen Pelayanan Konsumen & Perhitungan Harga Pokok Penjualan (HPP) Menu',
        jp: 8,
        acuan: 'Standar Kewirausahaan Vokasi',
        result: 'KOMPETEN'
      }
    ]
  },

  tata_busana: {
    categoryKeyword: ['busana', 'menjahit', 'fashion', 'garmen', 'tekstil', 'pola'],
    totalJp: 36,
    units: [
      {
        no: '1',
        code: 'C.141110.001.01',
        title: 'Mengambil Ukuran Tubuh Pelanggan & Menggambar Pola Busana Dasar Vokasi',
        jp: 8,
        acuan: 'SKKNI Tata Busana',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'C.141110.002.01',
        title: 'Mengoperasikan Mesin Jahit Industri High Speed & Mesin Obras Konveksi',
        jp: 8,
        acuan: 'SKKNI Tata Busana',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'C.141110.003.01',
        title: 'Teknik Memotong Bahan Kain & Penataan Pola Efisien Tanpa Pemborosan',
        jp: 6,
        acuan: 'SKKNI Tata Busana',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'C.141110.004.01',
        title: 'Menjahit Busana Jadi, Pemasangan Ritsleting & Teknik Finishing Kerapian',
        jp: 8,
        acuan: 'SKKNI Tata Busana',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'C.141110.005.01',
        title: 'Pemeriksaan Mutu Busana (Quality Control) & Penetapan Biaya Jasa Jahit',
        jp: 6,
        acuan: 'Standar Mutu Garmen',
        result: 'KOMPETEN'
      }
    ]
  },

  akuntansi_pajak: {
    categoryKeyword: ['akuntansi', 'keuangan', 'pajak', 'spt', 'faktur', 'lapkeu'],
    totalJp: 36,
    units: [
      {
        no: '1',
        code: 'M.692000.001.02',
        title: 'Mengelola Bukti Transaksi Keuangan & Pencatatan Jurnal Akuntansi Berpasangan',
        jp: 6,
        acuan: 'SKKNI Teknisi Akuntansi',
        result: 'KOMPETEN'
      },
      {
        no: '2',
        code: 'M.692000.002.02',
        title: 'Memproses Buku Besar, Neraca Saldo & Penyesuaian Berbasis Spreadsheet',
        jp: 6,
        acuan: 'SKKNI Teknisi Akuntansi',
        result: 'KOMPETEN'
      },
      {
        no: '3',
        code: 'M.692000.003.02',
        title: 'Menyusun Laporan Keuangan Neraca & Laba Rugi Sesuai SAK EMKM Terapan',
        jp: 8,
        acuan: 'Standar Akuntansi Keuangan',
        result: 'KOMPETEN'
      },
      {
        no: '4',
        code: 'M.692000.004.02',
        title: 'Menghitung & Melaporkan Pajak Penghasilan (PPh 21, PPh Final) & PPN Digital',
        jp: 8,
        acuan: 'Direktorat Jenderal Pajak',
        result: 'KOMPETEN'
      },
      {
        no: '5',
        code: 'M.692000.005.02',
        title: 'Mengoperasikan Aplikasi Komputer Akuntansi Terintegrasi & Pengarsipan Fiskal',
        jp: 8,
        acuan: 'SKKNI Teknisi Akuntansi',
        result: 'KOMPETEN'
      }
    ]
  }
};

/**
 * Mendapatkan daftar unit kompetensi & Jam Pelatihan (JP)
 * secara dinamis berdasarkan jenis/judul program pelatihan yang diikuti.
 * Memastikan transkrip unit tepat 100% selaras dengan jenis pelatihan peserta.
 */
export const getUnitsForTraining = (trainingTitle?: string): TrainingUnit[] => {
  if (!trainingTitle || trainingTitle.trim() === '') {
    return TRAINING_UNITS_DATABASE.master_trainer_tot.units;
  }

  const query = trainingTitle.toLowerCase();

  // Cari kategori dengan keyword terpanjang / paling spesifik yang cocok
  let bestMatch: { key: string; keywordLength: number } | null = null;

  for (const key of Object.keys(TRAINING_UNITS_DATABASE)) {
    const item = TRAINING_UNITS_DATABASE[key];
    for (const keyword of item.categoryKeyword) {
      const lowerKw = keyword.toLowerCase();
      if (query.includes(lowerKw)) {
        if (!bestMatch || lowerKw.length > bestMatch.keywordLength) {
          bestMatch = { key, keywordLength: lowerKw.length };
        }
      }
    }
  }

  if (bestMatch) {
    return TRAINING_UNITS_DATABASE[bestMatch.key].units;
  }

  // Fallback: Default Master Trainer & Metodologi Pelatihan Kerja (TOT)
  return TRAINING_UNITS_DATABASE.master_trainer_tot.units;
};

/**
 * Menghitung Total Jam Pelatihan (JP) dari daftar unit
 */
export const getTotalJpForTraining = (units: TrainingUnit[]): number => {
  return units.reduce((acc, curr) => acc + (curr.jp || 0), 0);
};

// Untuk kompatibilitas ke belakang (backward compatibility)
export const DEFAULT_SKKNI_UNITS = TRAINING_UNITS_DATABASE.master_trainer_tot.units;
