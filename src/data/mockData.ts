import {
  User,
  Role,
  Instruktur,
  Peserta,
  Kategori,
  Kelas,
  Jadwal,
  Materi,
  VideoMateri,
  Quiz,
  Sertifikat,
  Pembayaran,
  Invoice,
  KehadiranRecord,
  ProgressPeserta,
  NilaiPeserta,
  SystemSetting,
  Testimoni,
  AsesmenJadwal,
  VerifikasiPortofolio,
  PenilaianAsesmen,
  BeritaAcaraAsesmen,
  SkemaSertifikasi,
  TUKRecord,
  PenugasanAsesor,
  FormulirBNSP,
  BankSoalBNSP,
  LogbookAsesor,
  AuditLog
} from '../types';

export const initialSystemSettings: SystemSetting = {
  appName: 'LPK MSR INDONESIA',
  organizationName: 'LPK MSR INDONESIA',
  ownerName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
  masterTrainerNip: '198504122010011005',
  email: 'ms.rohendi@gmail.com',
  phone: '081-214-700-501',
  address: 'Jl. Prabu Geusan Ulun No. 128, Regol, Kec. Sumedang Selatan, Kab. Sumedang, Jawa Barat 45311',
  bnspAccreditation: 'MET.000.003829 / 74312 2424 4 0231225',
  bnspRegisterNo: '74312 2424 4 0231225',
  spbeIntegrationUrl: 'https://e-office.sumedangkab.go.id/api/msr-integration',
  enableGpsVerification: true,
  enableAutoCertificate: true,
  // Kop Surat Lembaga Resmi
  kopSuratTitle: 'LEMBAGA PELATIHAN KERJA MANDIRI SUKSES REPUTASI',
  kopSuratSubtitle: 'LPK MSR INDONESIA — PUSAT PENGEMBANGAN KOMPETENSI VOKASI & SPBE',
  kopSuratAddress: 'Jl. Prabu Geusan Ulun No. 128, Kel. Regol, Kec. Sumedang Selatan, Kab. Sumedang, Jawa Barat 45311',
  kopSuratContact: 'Telp/WA: 081-214-700-501 | Email: ms.rohendi@gmail.com / info@lpkmsr.co.id',
  kopSuratWebsite: 'https://msr-learning.id',
  kopSuratDocRegNo: 'MSR-BNSP/SERT/2026/001',
  kopSuratPostCode: '45311',
  // Google Drive Otomatis
  autoUploadCertToDrive: true,
  driveCertificatesFolderName: 'LPK MSR INDONESIA - E-Sertifikat Terverifikasi',
  driveCertificatesFolderId: '',
  // WhatsApp Notification Service
  enableWhatsAppNotification: true,
  whatsAppProvider: 'fonnte',
  autoNotifyOnCertIssued: true,
  autoNotifyOnAssessmentScheduled: true,
  twilioAccountSid: '',
  twilioAuthToken: '',
  twilioFromNumber: 'whatsapp:+14155238886',
  gatewayApiToken: 'FONNTE_DEMO_LPK_MSR_TOKEN_2026',
  gatewayEndpointUrl: 'https://api.fonnte.com/send',
  gatewayDeviceKey: 'device-msr-indonesia-01'
};

export const initialRoles: Role[] = [
  { id: 'R1', name: 'Administrator System LMS', code: 'admin', description: 'Akses penuh seluruh modul Master Data, Transaksi, Keuangan & Sistem', permissionsCount: 42, userCount: 3 },
  { id: 'R2', name: 'Manajer Pelatihan', code: 'manajer_pelatihan', description: 'Pengelola kelas, penentu jadwal & instruktur, monitoring & evaluasi laporan', permissionsCount: 32, userCount: 4 },
  { id: 'R3', name: 'Master Trainer (BNSP L6)', code: 'instruktur', description: 'Pengelola kurikulum, modul 14 UK BNSP, Bank Soal CBT & koreksi tugas', permissionsCount: 28, userCount: 8 },
  { id: 'R4', name: 'Asesor / Penguji BNSP', code: 'asesor', description: 'Verifikasi portofolio, asesmen praktik, wawancara, TTD Berita Acara & Sertifikat', permissionsCount: 24, userCount: 6 },
  { id: 'R5', name: 'Peserta ASN Pemkab', code: 'peserta', description: 'Akses materi SPBE, presensi GPS, CBT quiz, transkrip JP & e-sertifikat', permissionsCount: 12, userCount: 250 },
  { id: 'R6', name: 'Peserta Umum / UMKM', code: 'peserta_umum', description: 'Pelatihan Vokasi, Digital Marketing UMKM, Sertifikat Keterampilan & Bimbingan Usaha', permissionsCount: 10, userCount: 480 },
  { id: 'R7', name: 'Executive Dashboard & ROTI', code: 'executive', description: 'Monitoring dashboard, laporan akuntabilitas JP, & kalkulator ROTI', permissionsCount: 15, userCount: 5 },
  { id: 'R8', name: 'Divisi Monitoring & Evaluasi Diklat', code: 'divisi_monev', description: 'Audit mutu kurikulum SKKNI, verifikasi & validasi modul ajar digital, evaluasi instrumen CBT, dan kepatuhan standar mutu diklat', permissionsCount: 30, userCount: 2 },
  { id: 'R9', name: 'Divisi Keuangan LPK MSR', code: 'divisi_keuangan', description: 'Realisasi anggaran SP2D APBD Pemkab, rekonsiliasi kas bank BJB/Mandiri, penagihan faktur e-Katalog, serta penandatanganan kuitansi lunas resmi ber-TTE', permissionsCount: 26, userCount: 2 }
];

export const initialUsers: User[] = [
  {
    id: 'U1',
    name: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    email: 'ms.rohendi@gmail.com',
    phone: '081-214-700-501',
    nip: '198504122010011005',
    userCategory: 'Instruktur / Trainer',
    role: 'instruktur',
    skpd: 'LPK MSR / Master Trainer BNSP Level 6',
    status: 'Aktif',
    createdAt: '2026-01-10'
  },
  {
    id: 'U2',
    name: 'Budi Santoso (UMKM Kopi Sumedang)',
    email: 'budi.umkm@gmail.com',
    phone: '081298765432',
    nik: '3211011508920003',
    userCategory: 'UMKM / Wirausaha',
    role: 'peserta_umum',
    skpd: 'UMKM Kopi Manglayang Sumedang Selatan',
    status: 'Aktif',
    createdAt: '2026-02-12'
  },
  {
    id: 'U3',
    name: 'Ani Suryani (Alumni SMK / Jobseeker)',
    email: 'ani.suryani@gmail.com',
    phone: '085712345678',
    nik: '3211022004010005',
    userCategory: 'Pencari Kerja',
    role: 'peserta_umum',
    skpd: 'Masyarakat Umum / Pencari Kerja Kec. Tanjungsari',
    status: 'Aktif',
    createdAt: '2026-02-14'
  },
  {
    id: 'U4',
    name: 'Drs. Ahmad Hidayat',
    email: 'ahmad.hidayat@sumedangkab.go.id',
    phone: '081398765432',
    nip: '197805152005011002',
    userCategory: 'ASN / PNS',
    role: 'peserta',
    skpd: 'Diskominfo Kabupaten Sumedang',
    status: 'Aktif',
    createdAt: '2026-02-01'
  },
  {
    id: 'U5',
    name: 'Rina Kartika, S.E., Ak.',
    email: 'rina.kartika@sumedangkab.go.id',
    phone: '081122334455',
    nip: '198809202012022001',
    userCategory: 'ASN / PNS',
    role: 'peserta',
    skpd: 'Inspektorat Kabupaten Sumedang',
    status: 'Aktif',
    createdAt: '2026-02-05'
  },
  {
    id: 'U6',
    name: 'Admin Sistem LPK MSR',
    email: 'admin@msr-learning.id',
    phone: '081299887766',
    userCategory: 'Admin',
    role: 'admin',
    skpd: 'LPK MSR Headquarter',
    status: 'Aktif',
    createdAt: '2026-01-01'
  },
  {
    id: 'U7',
    name: 'Siti Aminah, S.Pd., M.M.',
    email: 'siti.aminah@lpkmsr.co.id',
    phone: '081234567890',
    userCategory: 'Admin',
    role: 'manajer_pelatihan',
    skpd: 'Divisi Operasional & Mutu Diklat LPK MSR',
    status: 'Aktif',
    createdAt: '2026-01-05'
  },
  {
    id: 'U8',
    name: 'Hendra Gunawan, S.Kom, M.T. (Asesor)',
    email: 'hendra.asesor@bnsp.go.id',
    phone: '081377889900',
    bnspRegisterNo: 'MET.000.003829',
    userCategory: 'Asesor / Penguji',
    role: 'asesor',
    skpd: 'LSP P1 / Asesor Metodologi BNSP',
    status: 'Aktif',
    createdAt: '2026-01-08'
  },
  {
    id: 'U9',
    name: 'Dr. H. Herman Suryatman, M.Si. (Executive)',
    email: 'herman.suryatman@sumedangkab.go.id',
    phone: '081199887766',
    nip: '197011031996031002',
    userCategory: 'ASN / PNS',
    role: 'executive',
    skpd: 'Sekretariat Daerah / Dewan Pembina SPBE',
    status: 'Aktif',
    createdAt: '2026-01-02'
  },
  {
    id: 'U10',
    name: 'Fajar Pratama, S.Pd., M.Ed.',
    email: 'monev@lpkmsr.co.id',
    phone: '0812-2244-6688',
    nip: '198706152011011003',
    userCategory: 'Divisi Monitoring & Evaluasi Diklat',
    role: 'divisi_monev',
    skpd: 'Divisi Penjaminan Mutu & Monitoring Evaluasi LPK MSR',
    status: 'Aktif',
    createdAt: '2026-01-15'
  },
  {
    id: 'U11',
    name: 'Bambang Trianto, S.Kom.',
    email: 'admin.lms@lpkmsr.co.id',
    phone: '0812-3355-7799',
    nip: '199003252014021001',
    userCategory: 'Administrator LPK MSR',
    role: 'admin',
    skpd: 'Divisi Tata Kelola IT & Administrator LPK MSR',
    status: 'Aktif',
    createdAt: '2026-01-02'
  },
  {
    id: 'U12',
    name: 'Dewi Anggraeni, S.E., M.Ak.',
    email: 'keuangan@lpkmsr.co.id',
    phone: '0812-4466-8800',
    nip: '198911142013012002',
    userCategory: 'Divisi Keuangan LPK MSR',
    role: 'divisi_keuangan',
    skpd: 'Divisi Keuangan, Akuntansi & SP2D e-Katalog LPK MSR',
    status: 'Aktif',
    createdAt: '2026-01-05'
  }
];

export const initialInstruktur: Instruktur[] = [
  {
    id: 'INS-01',
    name: 'Muhamad Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    title: 'Owner & Lead Master Trainer, Asesor BNSP',
    nip: '198504122010011005',
    expertise: ['SPBE & Digital Leadership', 'Metodologi (Training of Trainer) BNSP', 'Manajemen Risiko BNSP (Level 1-5)', 'IT Audit & ROTI Training'],
    certification: 'BNSP Master Trainer Level 6 / Reg. MET.000.003829 / 74312 2424 4 0231225',
    phone: '081-214-700-501',
    email: 'ms.rohendi@gmail.com',
    rating: 4.98,
    totalClasses: 52,
    status: 'Aktif'
  },
  {
    id: 'INS-02',
    name: 'Maya Suhayaati Kurniasih, S.E., M.M.',
    title: 'Master Trainer Bisnis & Manajemen Swasta (KBLI 78425)',
    expertise: ['Pelatihan Kerja Bisnis & Manajemen Swasta', 'Manajemen SDM & Operasional', 'Manajemen Risiko BNSP'],
    certification: 'Certified Master Trainer BNSP & Certified Risk Manager',
    phone: '0812-3344-5566',
    email: 'maya.suhayaati@msr-learning.id',
    rating: 4.92,
    totalClasses: 28,
    status: 'Aktif'
  },
  {
    id: 'INS-03',
    name: 'Ahmad Yusuf Pameta, S.Kom., M.T.',
    title: 'Lead Specialist Pelatihan Kerja TIK Swasta (KBLI 78422)',
    expertise: ['Pelatihan Kerja TIK Swasta', 'Software Engineering & Cloud', 'Sistem Informasi & Database'],
    certification: 'Certified IT Specialist BNSP & Google Cloud Certified',
    phone: '0813-4455-6677',
    email: 'ahmad.yusuf@msr-learning.id',
    rating: 4.90,
    totalClasses: 31,
    status: 'Aktif'
  },
  {
    id: 'INS-04',
    name: 'Chandra Pratama, S.T., M.Kom., CISA',
    title: 'Specialist IT Audit & Keamanan Informasi (KBLI 62021)',
    expertise: ['Konsultasi Keamanan Informasi & IT Audit', 'ISO 27001 ISMS', 'Cyber Security & Risk Assessment'],
    certification: 'Certified IT Auditor BNSP & CISA (ISACA)',
    phone: '0815-5566-7788',
    email: 'chandra.pratama@msr-learning.id',
    rating: 4.95,
    totalClasses: 24,
    status: 'Aktif'
  },
  {
    id: 'INS-05',
    name: 'Tendi Trian Muhamad, S.E., M.A.B.',
    title: 'Specialist Konsultasi Manajemen Organisasi (KBLI 70209)',
    expertise: ['Aktivitas Konsultasi Manajemen Lainnya', 'Arsitektur Proses Bisnis', 'Strategi Kinerja & Tata Kelola'],
    certification: 'Certified Management Consultant BNSP',
    phone: '0817-6677-8899',
    email: 'tendi.trian@msr-learning.id',
    rating: 4.89,
    totalClasses: 19,
    status: 'Aktif'
  },
  {
    id: 'INS-06',
    name: 'Yoga Ramdhani, S.Pd., M.M.',
    title: 'Master Trainer Metodologi Pelatihan BNSP (Level 3 & 4)',
    expertise: ['Certified Methodology Trainer Level 4', 'Certified Methodology Asisten Trainer Level 3', 'TNA & Rencana Pembelajaran'],
    certification: 'BNSP Trainer Level 4 & Certified Master Assessor',
    phone: '0819-7788-9900',
    email: 'yoga.ramdhani@msr-learning.id',
    rating: 4.91,
    totalClasses: 26,
    status: 'Aktif'
  },
  {
    id: 'INS-07',
    name: 'Indri Agustian Fitriani, S.Ak., M.M.',
    title: 'Specialist Manajemen Risiko & Keuangan Bisnis',
    expertise: ['Certified Manajemen Risiko BNSP (Level 1-5)', 'Audit Internal & Risk Governance', 'Manajemen Keuangan Swasta'],
    certification: 'Certified Risk Professional BNSP & Certified Accountant',
    phone: '0821-8899-0011',
    email: 'indri.agustian@msr-learning.id',
    rating: 4.93,
    totalClasses: 22,
    status: 'Aktif'
  }
];

export const initialPeserta: Peserta[] = [
  {
    id: 'PST-01',
    name: 'Budi Santoso (UMKM Kopi Manglayang)',
    nik: '3211011508920003',
    email: 'budi.umkm@gmail.com',
    phone: '081322334455',
    skpd: 'UMKM Kopi Manglayang - Kec. Sumedang Selatan',
    jabatan: 'Pemilik UMKM / Wirausaha Kuliner',
    kategoriPeserta: 'UMKM / Wirausaha',
    kecamatan: 'Sumedang Selatan',
    totalJP: 36,
    completedCourses: 1,
    activeCourses: 1,
    status: 'Aktif'
  },
  {
    id: 'PST-02',
    name: 'Ani Suryani (Desain & Digital)',
    nik: '3211022004010005',
    email: 'ani.suryani@gmail.com',
    phone: '085721998877',
    skpd: 'Pencari Kerja / Alumni SMK Tanjungsari',
    jabatan: 'Pencari Kerja / Designer Freelance',
    kategoriPeserta: 'Pencari Kerja',
    kecamatan: 'Tanjungsari',
    totalJP: 48,
    completedCourses: 2,
    activeCourses: 1,
    status: 'Aktif'
  },
  {
    id: 'PST-03',
    name: 'Muhamad Sanusi Rohendi',
    nip: '198504122010011005',
    email: 'ms.rohendi@gmail.com',
    phone: '081214700501',
    skpd: 'BKPSDM Kabupaten Sumedang',
    jabatan: 'Analis Pengembangan Kompetensi',
    kategoriPeserta: 'ASN / PNS',
    kecamatan: 'Sumedang Selatan',
    totalJP: 124,
    completedCourses: 4,
    activeCourses: 2,
    status: 'Aktif'
  },
  {
    id: 'PST-04',
    name: 'Drs. Ahmad Hidayat',
    nip: '197805152005011002',
    email: 'ahmad.hidayat@sumedangkab.go.id',
    phone: '081299887766',
    skpd: 'Diskominfo Kabupaten Sumedang',
    jabatan: 'Kabid Layanan E-Government',
    kategoriPeserta: 'ASN / PNS',
    kecamatan: 'Sumedang Utara',
    totalJP: 96,
    completedCourses: 3,
    activeCourses: 1,
    status: 'Aktif'
  },
  {
    id: 'PST-05',
    name: 'Rina Kartika, S.E., Ak.',
    nip: '198809202012022001',
    email: 'rina.kartika@sumedangkab.go.id',
    skpd: 'Inspektorat Kabupaten Sumedang',
    jabatan: 'Auditor Ahli Pertama',
    kategoriPeserta: 'ASN / PNS',
    kecamatan: 'Ganeas',
    totalJP: 80,
    completedCourses: 2,
    activeCourses: 1,
    status: 'Aktif'
  }
];

export const initialKategori: Kategori[] = [
  {
    id: 'KAT-01',
    code: 'UMKM',
    name: 'Digital Marketing & E-Commerce UMKM',
    description: 'Strategi promosi TikTok Shop, Shopee, Instagram Ads, & Kasir QRIS untuk UMKM',
    iconName: 'shopping-cart',
    courseCount: 12,
    color: 'from-amber-500 to-orange-600',
    sasaranPeserta: 'Peserta Umum / UMKM',
    sasaranPesertaList: ['Peserta Umum / UMKM', 'Mahasiswa / Siswa'],
    jenisPelatihan: 'Kewirausahaan & Digital Marketing UMKM',
    kbliRef: 'KBLI 78425'
  },
  {
    id: 'KAT-02',
    code: 'VOKASI',
    name: 'Keterampilan Vokasi & Siap Kerja',
    description: 'Pelatihan Microsoft Office, Desain Grafis Canva, & Administrasi Perkantoran Modern',
    iconName: 'briefcase',
    courseCount: 10,
    color: 'from-emerald-600 to-teal-800',
    sasaranPeserta: 'Mahasiswa / Siswa',
    sasaranPesertaList: ['Mahasiswa / Siswa', 'Peserta Umum / UMKM'],
    jenisPelatihan: 'Vokasi & Keterampilan Praktis',
    kbliRef: 'KBLI 78425'
  },
  {
    id: 'KAT-03',
    code: 'SPBE',
    name: 'SPBE & Digital Government (ASN)',
    description: 'Transformasi digital layanan publik, e-Office, dan arsitektur SPBE Pemkab Sumedang',
    iconName: 'laptop',
    courseCount: 8,
    color: 'from-blue-600 to-indigo-800',
    sasaranPeserta: 'Pelatihan ASN',
    sasaranPesertaList: ['Pelatihan ASN'],
    jenisPelatihan: 'Tata Kelola SPBE & Digital Governance',
    kbliRef: 'KBLI 62021'
  },
  {
    id: 'KAT-04',
    code: 'AUDIT',
    name: 'Inspektorat & E-Audit',
    description: 'Teknik pemeriksaan keuangan, audit e-Katalog, & pengawasan internal',
    iconName: 'shield-check',
    courseCount: 6,
    color: 'from-emerald-700 to-green-900',
    sasaranPeserta: 'Pelatihan ASN',
    sasaranPesertaList: ['Pelatihan ASN'],
    jenisPelatihan: 'Tata Kelola SPBE & Digital Governance',
    kbliRef: 'KBLI 70209'
  },
  {
    id: 'KAT-05',
    code: 'BNSP',
    name: 'Metodologi (Training of Trainer) BNSP',
    description: 'Sertifikasi kompetensi Metodologi (Training of Trainer) BNSP Terakreditasi',
    iconName: 'award',
    courseCount: 4,
    color: 'from-purple-600 to-indigo-900',
    sasaranPeserta: 'Pelatihan ASN',
    sasaranPesertaList: ['Pelatihan ASN', 'Peserta Umum / UMKM', 'Mahasiswa / Siswa'],
    jenisPelatihan: 'Sertifikasi Profesi BNSP',
    kbliRef: 'KBLI 85500'
  },
  {
    id: 'KAT-06',
    code: '78425',
    name: 'Pelatihan Kerja Bisnis dan Manajemen Swasta (KBLI 78425)',
    description: 'Pelatihan manajemen operasional, keuangan, SDM, kepemimpinan bisnis, & tata kelola kewirausahaan swasta',
    iconName: 'briefcase',
    courseCount: 6,
    color: 'from-amber-600 to-orange-800',
    sasaranPeserta: 'Peserta Umum / UMKM',
    sasaranPesertaList: ['Peserta Umum / UMKM', 'Mahasiswa / Siswa'],
    jenisPelatihan: 'Vokasi & Keterampilan Praktis',
    kbliRef: 'KBLI 78425'
  },
  {
    id: 'KAT-07',
    code: '78422',
    name: 'Pelatihan Kerja Teknologi Informasi dan Komunikasi Swasta (KBLI 78422)',
    description: 'Pelatihan pemrograman, administrasi jaringan, aplikasi perkantoran digital, & keahlian TIK swasta',
    iconName: 'laptop',
    courseCount: 8,
    color: 'from-blue-600 to-cyan-800',
    sasaranPeserta: 'Mahasiswa / Siswa',
    sasaranPesertaList: ['Mahasiswa / Siswa', 'Peserta Umum / UMKM'],
    jenisPelatihan: 'Teknologi Informasi & Multimedia',
    kbliRef: 'KBLI 78422'
  },
  {
    id: 'KAT-08',
    code: '62021',
    name: 'Aktivitas Konsultasi Keamanan Informasi / IT Audit (KBLI 62021)',
    description: 'Konsultasi keamanan informasi, audit sistem TI, asesmen risiko siber, & penerapannya sesuai ISO 27001',
    iconName: 'shield-check',
    courseCount: 5,
    color: 'from-emerald-600 to-green-900',
    sasaranPeserta: 'Pelatihan ASN',
    sasaranPesertaList: ['Pelatihan ASN', 'Peserta Umum / UMKM'],
    jenisPelatihan: 'Tata Kelola SPBE & Digital Governance',
    kbliRef: 'KBLI 62021'
  },
  {
    id: 'KAT-09',
    code: '70209',
    name: 'Aktivitas Konsultasi Manajemen Lainnya (KBLI 70209)',
    description: 'Konsultasi arsitektur proses bisnis, efisiensi manajemen organisasi, strategi kinerja, & tata kelola perusahaan',
    iconName: 'award',
    courseCount: 4,
    color: 'from-purple-600 to-indigo-900',
    sasaranPeserta: 'Pelatihan ASN',
    sasaranPesertaList: ['Pelatihan ASN', 'Peserta Umum / UMKM'],
    jenisPelatihan: 'Vokasi & Keterampilan Praktis',
    kbliRef: 'KBLI 70209'
  },
  {
    id: 'KAT-10',
    code: '85500',
    name: 'Kegiatan Penunjang Pendidikan (KBLI 85500)',
    description: 'Usaha pemberian saran dan bantuan operasional pada dunia pendidikan, seperti jasa konsultasi pendidikan, jasa penyuluhan dan bimbingan pendidikan, jasa evaluasi uji pendidikan, jasa uji pendidikan dan organisasi program pertukaran pelajar.',
    iconName: 'award',
    courseCount: 5,
    color: 'from-amber-600 to-yellow-900',
    sasaranPeserta: 'Mahasiswa / Siswa',
    sasaranPesertaList: ['Mahasiswa / Siswa', 'Pelatihan ASN', 'Peserta Umum / UMKM'],
    jenisPelatihan: 'Kegiatan Penunjang Pendidikan & Riset',
    kbliRef: 'KBLI 85500'
  },
  {
    id: 'KAT-11',
    code: '78300',
    name: 'Penyediaan Sumber Daya Manusia dan Manajemen Fungsi Sumber Daya Manusia (KBLI 78300)',
    description: 'Penyediaan sumber daya manusia dan manajemen fungsi sumber daya manusia, penempatan tenaga kerja terampil, evaluasi produktivitas, & outsourcing profesional',
    iconName: 'briefcase',
    courseCount: 4,
    color: 'from-indigo-600 to-blue-900',
    sasaranPeserta: 'Peserta Umum / UMKM',
    sasaranPesertaList: ['Peserta Umum / UMKM', 'Pelatihan ASN'],
    jenisPelatihan: 'Vokasi & Keterampilan Praktis',
    kbliRef: 'KBLI 78300'
  },
  {
    id: 'KAT-12',
    code: '62090',
    name: 'Aktivitas Teknologi Informasi Dan Jasa Komputer Lainnya (KBLI 62090)',
    description: 'Instalasi sistem komputer terpadu, pemulihan data (disaster recovery), integrasi aplikasi perangkat lunak bisnis, & jasa teknis komputasi',
    iconName: 'laptop',
    courseCount: 4,
    color: 'from-cyan-600 to-teal-900',
    sasaranPeserta: 'Mahasiswa / Siswa',
    sasaranPesertaList: ['Mahasiswa / Siswa', 'Peserta Umum / UMKM'],
    jenisPelatihan: 'Teknologi Informasi & Multimedia',
    kbliRef: 'KBLI 62090'
  },
  {
    id: 'KAT-13',
    code: '47612',
    name: 'Perdagangan Eceran Hasil Pencetakan Dan Penerbitan (KBLI 47612)',
    description: 'Perdagangan eceran dan distribusi buku kerja pelatihan, modul cetak kejuruan, literatur vokasi, media ajar bersertifikasi, & publikasi edukatif',
    iconName: 'briefcase',
    courseCount: 6,
    color: 'from-rose-600 to-pink-900',
    sasaranPeserta: 'Peserta Umum / UMKM',
    sasaranPesertaList: ['Peserta Umum / UMKM', 'Mahasiswa / Siswa'],
    jenisPelatihan: 'Kegiatan Penunjang Pendidikan & Riset',
    kbliRef: 'KBLI 47612'
  },
  {
    id: 'KAT-14',
    code: '72109',
    name: 'Penelitian Dan Pengembangan Ilmu Pengetahuan Alam dan Teknologi Rekayasa Lainnya (KBLI 72109)',
    description: 'Penelitian dan pengembangan ilmu pengetahuan alam dan teknologi rekayasa lainnya, studi kelayakan rekayasa terapan, riset andragogi vokasi, & evaluasi inovasi teknologi',
    iconName: 'award',
    courseCount: 3,
    color: 'from-emerald-600 to-teal-900',
    sasaranPeserta: 'Mahasiswa / Siswa',
    sasaranPesertaList: ['Mahasiswa / Siswa', 'Pelatihan ASN'],
    jenisPelatihan: 'Kegiatan Penunjang Pendidikan & Riset',
    kbliRef: 'KBLI 72109'
  }
];

export const initialKelas: Kelas[] = [
  {
    id: 'KLS-100',
    code: 'UMKM-2026-M1',
    title: 'Strategi Digital Marketing & E-Commerce TikTok Shop & Shopee untuk UMKM',
    kategoriId: 'KAT-01',
    kategoriName: 'Digital Marketing & E-Commerce UMKM',
    instrukturId: 'INS-01',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    batch: 'Batch Umum UMKM - Angkatan I',
    type: 'Online',
    quota: 100,
    enrolled: 84,
    jpTotal: 24,
    startDate: '2026-08-05',
    endDate: '2026-08-12',
    status: 'Berjalan',
    price: 350000,
    enrolledUserIds: ['U2', 'PST-01'],
    enrolledEmails: ['budi.umkm@gmail.com']
  },
  {
    id: 'KLS-100B',
    code: 'VOKASI-2026-V1',
    title: 'Pelatihan Praktis Desain Grafis Canva & Operator Komputer Perkantoran',
    kategoriId: 'KAT-02',
    kategoriName: 'Keterampilan Vokasi & Siap Kerja',
    instrukturId: 'INS-06',
    instrukturName: 'Yoga Ramdhani, S.Pd., M.M.',
    batch: 'Vokasi Siap Kerja - Angkatan II',
    type: 'Blended',
    quota: 50,
    enrolled: 42,
    jpTotal: 36,
    startDate: '2026-08-10',
    endDate: '2026-08-20',
    status: 'Pendaftaran',
    price: 450000,
    enrolledUserIds: ['U3', 'PST-02'],
    enrolledEmails: ['ani.suryani@gmail.com']
  },
  {
    id: 'KLS-101',
    code: 'SPBE-2026-A1',
    title: 'Sistem Pemerintahan Berbasis Elektronik (SPBE) & Digital Leadership',
    kategoriId: 'KAT-03',
    kategoriName: 'SPBE & Digital Government (ASN)',
    instrukturId: 'INS-01',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    batch: 'Angkatan I - ASN 2026',
    type: 'Blended',
    quota: 40,
    enrolled: 36,
    jpTotal: 48,
    startDate: '2026-08-01',
    endDate: '2026-08-15',
    status: 'Berjalan',
    price: 3500000,
    enrolledUserIds: ['U4', 'PST-04', 'U1', 'PST-03'],
    enrolledEmails: ['ahmad.hidayat@sumedangkab.go.id', 'ms.rohendi@gmail.com']
  },
  {
    id: 'KLS-102',
    code: 'AUDIT-2026-A2',
    title: 'Audit Pengadaan Barang/Jasa Berbasis Digital (E-Audit)',
    kategoriId: 'KAT-04',
    kategoriName: 'Inspektorat & E-Audit',
    instrukturId: 'INS-04',
    instrukturName: 'Chandra Pratama, S.T., M.Kom., CISA',
    batch: 'Angkatan II - 2026',
    type: 'Online',
    quota: 30,
    enrolled: 28,
    jpTotal: 32,
    startDate: '2026-08-10',
    endDate: '2026-08-20',
    status: 'Pendaftaran',
    price: 2800000,
    enrolledUserIds: ['U5', 'PST-05'],
    enrolledEmails: ['rina.kartika@sumedangkab.go.id']
  },
  {
    id: 'KLS-103',
    code: 'BNSP-2026-L6',
    title: 'Certified Master Trainer BNSP (Level 6)',
    kategoriId: 'KAT-05',
    kategoriName: 'Metodologi (Training of Trainer) BNSP',
    instrukturId: 'INS-01',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    batch: 'Eksklusif Batch 2026',
    type: 'Blended',
    quota: 20,
    enrolled: 20,
    jpTotal: 60,
    startDate: '2026-07-15',
    endDate: '2026-07-30',
    status: 'Selesai',
    price: 6500000,
    enrolledUserIds: ['U1', 'PST-03', 'U4', 'PST-04'],
    enrolledEmails: ['ms.rohendi@gmail.com', 'ahmad.hidayat@sumedangkab.go.id']
  },
  {
    id: 'KLS-104',
    code: 'KBLI-78425-BM1',
    title: 'Pelatihan Kerja Bisnis & Manajemen Perusahaan Swasta (KBLI 78425)',
    kategoriId: 'KAT-06',
    kategoriName: 'Pelatihan Kerja Bisnis dan Manajemen Swasta (KBLI 78425)',
    instrukturId: 'INS-02',
    instrukturName: 'Maya Suhayaati Kurniasih, S.E., M.M.',
    batch: 'Batch Bisnis & Manajemen 2026',
    type: 'Blended',
    quota: 35,
    enrolled: 24,
    jpTotal: 40,
    startDate: '2026-06-15',
    endDate: '2026-07-20',
    status: 'Selesai',
    price: 1850000,
    enrolledUserIds: ['U2', 'PST-01'],
    enrolledEmails: ['budi.umkm@gmail.com']
  },
  {
    id: 'KLS-105',
    code: 'KBLI-78422-TIK1',
    title: 'Pelatihan Kerja TIK & Software Engineering Swasta (KBLI 78422)',
    kategoriId: 'KAT-07',
    kategoriName: 'Pelatihan Kerja TIK Swasta (KBLI 78422)',
    instrukturId: 'INS-03',
    instrukturName: 'Ahmad Yusuf Pameta, S.Kom., M.T.',
    batch: 'Angkatan TIK & Developer 2026',
    type: 'Online',
    quota: 50,
    enrolled: 41,
    jpTotal: 48,
    startDate: '2026-08-12',
    endDate: '2026-08-28',
    status: 'Pendaftaran',
    price: 2100000,
    enrolledUserIds: ['U3', 'PST-02'],
    enrolledEmails: ['ani.suryani@gmail.com']
  },
  {
    id: 'KLS-106',
    code: 'KBLI-62021-ITSEC',
    title: 'Konsultasi & Audit Keamanan Informasi / IT Audit ISO 27001 (KBLI 62021)',
    kategoriId: 'KAT-08',
    kategoriName: 'Aktivitas Konsultasi Keamanan Informasi / IT Audit (KBLI 62021)',
    instrukturId: 'INS-04',
    instrukturName: 'Chandra Pratama, S.T., M.Kom., CISA',
    batch: 'Sertifikasi Auditor & CSIRT 2026',
    type: 'Blended',
    quota: 25,
    enrolled: 18,
    jpTotal: 50,
    startDate: '2026-08-18',
    endDate: '2026-08-30',
    status: 'Pendaftaran',
    price: 4500000,
    enrolledUserIds: ['U4', 'PST-04'],
    enrolledEmails: ['ahmad.hidayat@sumedangkab.go.id']
  },
  {
    id: 'KLS-107',
    code: 'KBLI-70209-MAN1',
    title: 'Aktivitas Konsultasi Manajemen Organisasi & Tata Kelola Bisnis (KBLI 70209)',
    kategoriId: 'KAT-09',
    kategoriName: 'Aktivitas Konsultasi Manajemen Lainnya (KBLI 70209)',
    instrukturId: 'INS-05',
    instrukturName: 'Tendi Trian Muhamad, S.E., M.A.B.',
    batch: 'Konsultan Manajemen Batch I',
    type: 'Offline',
    quota: 20,
    enrolled: 15,
    jpTotal: 36,
    startDate: '2026-08-20',
    endDate: '2026-08-28',
    status: 'Pendaftaran',
    price: 3800000
  },
  {
    id: 'KLS-108',
    code: 'BNSP-2026-IS-L5',
    title: 'Certified Senior Trainer BNSP (Level 5) - 17 Unit SKKNI',
    kategoriId: 'KAT-05',
    kategoriName: 'Metodologi Pelatihan Kerja Level 5 Certified Senior Trainer',
    instrukturId: 'INS-01',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    batch: 'Batch Certified Senior Trainer 2026',
    type: 'Blended',
    quota: 30,
    enrolled: 25,
    jpTotal: 68,
    startDate: '2026-08-22',
    endDate: '2026-09-10',
    status: 'Pendaftaran',
    price: 5200000
  },
  {
    id: 'KLS-109',
    code: 'BNSP-2026-CT-L4',
    title: 'Certified Trainer BNSP (Level 4) - 14 Unit SKKNI',
    kategoriId: 'KAT-05',
    kategoriName: 'Metodologi Pelatihan Kerja Level 4 Trainer',
    instrukturId: 'INS-01',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    batch: 'Batch Trainer Level 4 2026',
    type: 'Blended',
    quota: 35,
    enrolled: 28,
    jpTotal: 56,
    startDate: '2026-08-25',
    endDate: '2026-09-08',
    status: 'Pendaftaran',
    price: 4500000
  },
  {
    id: 'KLS-110',
    code: 'BNSP-2026-AST-L3',
    title: 'Certified Asisten Trainer BNSP (Level 3) - 9 Unit SKKNI',
    kategoriId: 'KAT-05',
    kategoriName: 'Metodologi Pelatihan Kerja Level 3 Asisten Trainer',
    instrukturId: 'INS-01',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    batch: 'Batch Asisten Trainer Level 3 2026',
    type: 'Blended',
    quota: 40,
    enrolled: 32,
    jpTotal: 40,
    startDate: '2026-08-28',
    endDate: '2026-09-12',
    status: 'Pendaftaran',
    price: 3500000
  },
  {
    id: 'KLS-111',
    code: 'KBLI-85500-PEN1',
    title: 'Konsultasi & Penyelenggaraan Evaluasi Uji Pendidikan Vokasi (KBLI 85500)',
    kategoriId: 'KAT-10',
    kategoriName: 'Kegiatan Penunjang Pendidikan (KBLI 85500)',
    instrukturId: 'INS-01',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    batch: 'Batch Asesmen Pendidikan 2026',
    type: 'Blended',
    quota: 25,
    enrolled: 18,
    jpTotal: 32,
    startDate: '2026-09-01',
    endDate: '2026-09-15',
    status: 'Pendaftaran',
    price: 3800000
  },
  {
    id: 'KLS-112',
    code: 'KBLI-78300-SDM1',
    title: 'Manajemen Fungsi SDM & Asesmen Talenta Kerja Terpadu (KBLI 78300)',
    kategoriId: 'KAT-11',
    kategoriName: 'Penyediaan Sumber Daya Manusia dan Manajemen Fungsi SDM (KBLI 78300)',
    instrukturId: 'INS-05',
    instrukturName: 'Tendi Trian Muhamad, S.E., M.A.B.',
    batch: 'Batch Manajemen SDM 2026',
    type: 'Blended',
    quota: 30,
    enrolled: 22,
    jpTotal: 36,
    startDate: '2026-09-05',
    endDate: '2026-09-20',
    status: 'Pendaftaran',
    price: 4200000
  },
  {
    id: 'KLS-113',
    code: 'KBLI-62090-TIK2',
    title: 'Integrasi Sistem Komputer & Disaster Recovery Planning (KBLI 62090)',
    kategoriId: 'KAT-12',
    kategoriName: 'Aktivitas Teknologi Informasi Dan Jasa Komputer Lainnya (KBLI 62090)',
    instrukturId: 'INS-03',
    instrukturName: 'Garry Mochamad Ramdlan, S.Kom.',
    batch: 'Batch IT Infrastructure 2026',
    type: 'Online',
    quota: 30,
    enrolled: 26,
    jpTotal: 32,
    startDate: '2026-09-08',
    endDate: '2026-09-22',
    status: 'Pendaftaran',
    price: 3900000
  },
  {
    id: 'KLS-114',
    code: 'KBLI-47612-PUB1',
    title: 'Manajemen Penerbitan & Distribusi Modul Pembelajaran Vokasi (KBLI 47612)',
    kategoriId: 'KAT-13',
    kategoriName: 'Perdagangan Eceran Hasil Pencetakan Dan Penerbitan (KBLI 47612)',
    instrukturId: 'INS-01',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    batch: 'Batch Penerbitan Vokasi 2026',
    type: 'Offline',
    quota: 20,
    enrolled: 15,
    jpTotal: 24,
    startDate: '2026-09-10',
    endDate: '2026-09-24',
    status: 'Pendaftaran',
    price: 2800000
  },
  {
    id: 'KLS-115',
    code: 'KBLI-72109-RND1',
    title: 'Metodologi Penelitian Rekayasa & Riset Andragogi Terapan (KBLI 72109)',
    kategoriId: 'KAT-14',
    kategoriName: 'Penelitian Dan Pengembangan IPTEK dan Rekayasa Lainnya (KBLI 72109)',
    instrukturId: 'INS-01',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    batch: 'Batch Riset Andragogi 2026',
    type: 'Blended',
    quota: 20,
    enrolled: 14,
    jpTotal: 40,
    startDate: '2026-09-12',
    endDate: '2026-09-28',
    status: 'Pendaftaran',
    price: 4500000
  }
];

export const initialJadwal: Jadwal[] = [
  {
    id: 'JDW-01',
    kelasId: 'KLS-100',
    kelasTitle: 'Strategi Digital Marketing & E-Commerce TikTok Shop & Shopee untuk UMKM',
    topic: 'Workshop Live: Set Up Toko TikTok Shop, Optimasi Live Shopping & Integrasi QRIS',
    date: '2026-08-08',
    timeStart: '13:00',
    timeEnd: '16:00',
    type: 'Online (Zoom)',
    location: 'Studio Digital LPK MSR Live Streaming (Meeting ID: 812 4920 1192)',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    status: 'Selesai'
  },
  {
    id: 'JDW-02',
    kelasId: 'KLS-100B',
    kelasTitle: 'Pelatihan Praktis Desain Grafis Canva & Operator Komputer Perkantoran',
    topic: 'Praktikum Studio: Pembuatan Aset Visual Canva Pro & Integrasi Mail Merge Dokumen Word',
    date: '2026-08-11',
    timeStart: '08:30',
    timeEnd: '12:00',
    type: 'Blended',
    location: 'Lab Komputer Vokasi Gedung LPK MSR & Zoom Meeting ID: 824 1029 4821',
    instrukturName: 'Yoga Ramdhani, S.Pd., M.M.',
    status: 'Selesai'
  },
  {
    id: 'JDW-03',
    kelasId: 'KLS-101',
    kelasTitle: 'Sistem Pemerintahan Berbasis Elektronik (SPBE) & Digital Leadership',
    topic: 'Modul Sesi 1: Arsitektur SPBE Nasional, Perpres 95/2018 & Integrasi TTE BSrE',
    date: '2026-08-02',
    timeStart: '08:30',
    timeEnd: '12:00',
    type: 'Online (Zoom)',
    location: 'Zoom Meeting ID: 884 9201 1029 (Ruang Diklat Virtual ASN)',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    status: 'Selesai'
  },
  {
    id: 'JDW-04',
    kelasId: 'KLS-102',
    kelasTitle: 'Audit Pengadaan Barang/Jasa Berbasis Digital (E-Audit)',
    topic: 'Sesi Forensik Digital: Audit SPSE Inaproc, Log Timestamp & Pengujian Benford Law',
    date: '2026-08-12',
    timeStart: '09:00',
    timeEnd: '15:00',
    type: 'Blended',
    location: 'Ruang Audit Forensik LPK MSR & Virtual Lab E-Audit',
    instrukturName: 'Chandra Pratama, S.T., M.Kom., CISA',
    status: 'Berlangsung'
  },
  {
    id: 'JDW-05',
    kelasId: 'KLS-103',
    kelasTitle: 'Certified Master Trainer BNSP (Level 6)',
    topic: 'Simulasi Micro-Teaching: Bedah 14 Unit Standar SKKNI No. 333/2020 & Uji Praktik Asesor',
    date: '2026-07-20',
    timeStart: '08:00',
    timeEnd: '16:00',
    type: 'Blended',
    location: 'TUK Mandiri LPK MSR Sumedang & Simulasi Asesmen Hybrid',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    status: 'Berlangsung'
  },
  {
    id: 'JDW-06',
    kelasId: 'KLS-104',
    kelasTitle: 'Pelatihan Kerja Bisnis & Manajemen Perusahaan Swasta (KBLI 78425)',
    topic: 'Workshop Manajemen: Perancangan SOP Baku Berstandar ISO 9001 & Matriks RACI',
    date: '2026-08-16',
    timeStart: '09:00',
    timeEnd: '12:30',
    type: 'Online (Zoom)',
    location: 'Zoom Meeting ID: 835 1920 3810 (Kelas Manajemen Bisnis Swasta)',
    instrukturName: 'Maya Suhayaati Kurniasih, S.E., M.M.',
    status: 'Berlangsung'
  },
  {
    id: 'JDW-07',
    kelasId: 'KLS-105',
    kelasTitle: 'Pelatihan Kerja TIK & Software Engineering Swasta (KBLI 78422)',
    topic: 'Hands-on Lab: Arsitektur RESTful API, Autentikasi JWT & Mitigasi OWASP Top 10',
    date: '2026-08-15',
    timeStart: '13:00',
    timeEnd: '17:00',
    type: 'Online (Zoom)',
    location: 'Virtual Terminal & Cloud IDE Server LPK MSR (Meeting ID: 849 2019 1102)',
    instrukturName: 'Ahmad Yusuf Pameta, S.Kom., M.T.',
    status: 'Berlangsung'
  },
  {
    id: 'JDW-08',
    kelasId: 'KLS-106',
    kelasTitle: 'Konsultasi & Audit Keamanan Informasi / IT Audit ISO 27001 (KBLI 62021)',
    topic: 'Simulasi Audit: Risk Assessment ISO 27001:2022 & Prosedur Penanganan Insiden CSIRT',
    date: '2026-08-20',
    timeStart: '08:30',
    timeEnd: '15:30',
    type: 'Blended',
    location: 'Security Operations Center (SOC) LPK MSR & Zoom Meeting ID: 852 9011 2049',
    instrukturName: 'Chandra Pratama, S.T., M.Kom., CISA',
    status: 'Mendatang'
  },
  {
    id: 'JDW-09',
    kelasId: 'KLS-107',
    kelasTitle: 'Aktivitas Konsultasi Manajemen Organisasi & Tata Kelola Bisnis (KBLI 70209)',
    topic: 'Sesi Konsultasi: Analisis Beban Kerja (ABK) FTE & Restrukturisasi Organisasi Korporasi',
    date: '2026-08-22',
    timeStart: '09:00',
    timeEnd: '14:00',
    type: 'Offline (Aplikasi MSR)',
    location: 'Ruang Sidang Eksekutif Gedung LPK MSR Sumedang',
    instrukturName: 'Tendi Trian Muhamad, S.E., M.A.B.',
    status: 'Mendatang'
  },
  {
    id: 'JDW-10',
    kelasId: 'KLS-108',
    kelasTitle: 'Certified Senior Trainer BNSP (Level 5) - 17 Unit SKKNI',
    topic: 'Pendalaman 17 Unit SKKNI: Perancangan Kurikulum Vokasi & Fasilitasi Blended Learning',
    date: '2026-08-24',
    timeStart: '08:00',
    timeEnd: '16:00',
    type: 'Blended',
    location: 'TUK Mandiri LPK MSR Sumedang & Ruang Asesmen Daring',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    status: 'Mendatang'
  },
  {
    id: 'JDW-11',
    kelasId: 'KLS-109',
    kelasTitle: 'Certified Trainer BNSP (Level 4) - 14 Unit SKKNI',
    topic: 'Workshop RPP: Penyusunan Rencana Pelaksanaan Pelatihan (Lesson Plan) & Teknik Andragogi',
    date: '2026-08-26',
    timeStart: '08:30',
    timeEnd: '15:30',
    type: 'Blended',
    location: 'Aula Pelatihan LPK MSR & Virtual Classroom Trainer',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    status: 'Mendatang'
  },
  {
    id: 'JDW-12',
    kelasId: 'KLS-110',
    kelasTitle: 'Certified Asisten Trainer BNSP (Level 3) - 9 Unit SKKNI',
    topic: 'Simulasi Praktik: Pengelolaan Bahan Ajar, Media Presentasi & Penerapan 5R di TUK',
    date: '2026-08-29',
    timeStart: '09:00',
    timeEnd: '14:30',
    type: 'Blended',
    location: 'Ruang Praktikum Vokasi LPK MSR Sumedang',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    status: 'Mendatang'
  },
  {
    id: 'JDW-13',
    kelasId: 'KLS-111',
    kelasTitle: 'Konsultasi & Penyelenggaraan Evaluasi Uji Pendidikan Vokasi (KBLI 85500)',
    topic: 'Verifikasi TUK: Validasi Perangkat Asesmen MUK & Tata Kelola Uji Kompetensi Siswa SMK',
    date: '2026-09-02',
    timeStart: '08:30',
    timeEnd: '15:00',
    type: 'Blended',
    location: 'Tempat Uji Kompetensi (TUK) Sewaktu Mitra SMK & LPK MSR',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    status: 'Mendatang'
  },
  {
    id: 'JDW-14',
    kelasId: 'KLS-112',
    kelasTitle: 'Manajemen Fungsi SDM & Asesmen Talenta Kerja Terpadu (KBLI 78300)',
    topic: 'Sesi Strategis: Pemetaan 9-Box Talent Grid & Penyusunan Succession Planning BUMD',
    date: '2026-09-06',
    timeStart: '09:00',
    timeEnd: '15:00',
    type: 'Blended',
    location: 'Executive Assessment Room LPK MSR & Virtual Talent Lab',
    instrukturName: 'Tendi Trian Muhamad, S.E., M.A.B.',
    status: 'Mendatang'
  },
  {
    id: 'JDW-15',
    kelasId: 'KLS-113',
    kelasTitle: 'Integrasi Sistem Komputer & Disaster Recovery Planning (KBLI 62090)',
    topic: 'Simulasi IT Lab: Penetapan RTO/RPO, Cloud Failover Otomatis & Aturan Backup 3-2-1',
    date: '2026-09-09',
    timeStart: '13:00',
    timeEnd: '17:00',
    type: 'Online (Zoom)',
    location: 'Disaster Recovery Lab LPK MSR & Cloud Infrastructure Gateway',
    instrukturName: 'Garry Mochamad Ramdlan, S.Kom.',
    status: 'Mendatang'
  },
  {
    id: 'JDW-16',
    kelasId: 'KLS-114',
    kelasTitle: 'Manajemen Penerbitan & Distribusi Modul Pembelajaran Vokasi (KBLI 47612)',
    topic: 'Workshop Editorial: Standar Penulisan Buku Ajar Vokasi Ber-ISBN & Hak Cipta HKI',
    date: '2026-09-12',
    timeStart: '09:00',
    timeEnd: '14:30',
    type: 'Offline (Aplikasi MSR)',
    location: 'Studio Penerbitan & Percetakan Modul LPK MSR Indonesia',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    status: 'Mendatang'
  },
  {
    id: 'JDW-17',
    kelasId: 'KLS-115',
    kelasTitle: 'Metodologi Penelitian Rekayasa & Riset Andragogi Terapan (KBLI 72109)',
    topic: 'Sesi Metodologi: Desain Kuasi Eksperimen Pembelajaran Orang Dewasa & Uji Statistik SPSS',
    date: '2026-09-15',
    timeStart: '09:00',
    timeEnd: '15:30',
    type: 'Blended',
    location: 'Pusat Riset Andragogi Terapan LPK MSR & Virtual Research Hub',
    instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    status: 'Mendatang'
  }
];

export const initialMateri: Materi[] = [
  {
    id: 'MAT-01',
    kelasId: 'KLS-101',
    kelasTitle: 'Sistem Pemerintahan Berbasis Elektronik (SPBE) & Digital Leadership',
    codeUnit: 'N.78SPS02.008.2',
    title: 'Modul Ajar 1: Pedoman Penerapan Arsitektur SPBE Pemkab Sumedang.pdf',
    description: 'Panduan teknis penyusunan peta rencana SPBE, tata kelola data terpadu, dan integrasi e-Office daerah.',
    fileType: 'pdf',
    fileSize: '4.2 MB',
    uploadedAt: '2026-07-28',
    isDigitalModule: true,
    videoId: 'VID-01',
    videoTitle: 'Video Pembelajaran: Konsep Dasar dan Filosofi SPBE Terintegrasi & Perpres 95/2018',
    videoDuration: '24:15',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
    completed: true,
    verificationStatus: 'Terverifikasi',
    verifiedBy: 'Fajar Pratama, S.Pd., M.Ed. (Divisi Monitoring & Evaluasi Diklat)',
    verifiedAt: '2026-01-20',
    verificationNotes: 'Telah diaudit dan memenuhi Standar Mutu SKKNI 14 Unit, KBLI Vokasi & Kebutuhan SPBE Pemkab.',
    monevScore: 98,
    monevChecklist: {
      skkniConformity: true,
      learningRubricComplete: true,
      cbtAssessmentValid: true,
      digitalFormattingStandard: true
    },
    chapters: [
      {
        id: 'CH-1',
        title: 'Bab 1: Dasar Hukum, Domain, & Urgensi Perpres 95/2018',
        jp: 4,
        competenceIndicator: 'Mampu menjelaskan domain SPBE: Tata Kelola, Layanan Publik, Manajemen Risiko, & Infrastruktur Terintegrasi',
        content: `### 1. Landasan Teori & Kerangka Konsep Mendalam
Peraturan Presiden Nomor 95 Tahun 2018 tentang Sistem Pemerintahan Berbasis Elektronik (SPBE) menetapkan pergeseran fundamental dari sistem birokrasi terfragmentasi ("silo system") menuju arsitektur enterprise terpadu pemerintah pusat dan daerah. 
Tiga pilar strategis SPBE mencakup:
1. Tata Kelola Terpadu: Kebijakan internal, kelembagaan TIK, strategi arsitektur, dan peta rencana induk SPBE.
2. Layanan Publik Berkualitas: Layanan administrasi pemerintahan (G2G/G2E) dan layanan publik digital masyarakat (G2C/G2B) berbasis satu portal.
3. Keterpaduan & Interoperabilitas: Penggunaan Satu Data Indonesia (SDI), Service-Oriented Architecture (SOA), dan standardisasi API nasional.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Audit Kondisi Eksisting): Inventarisasi seluruh aplikasi, server, database, dan jaringan internal perangkat daerah.
2. Langkah 2 (Pemetaan Domain Arsitektur): Petakan proses bisnis manual ke dalam 6 domain SPBE (Proses Bisnis, Data & Informasi, Layanan, Aplikasi, Infrastruktur, dan Keamanan).
3. Langkah 3 (Penyusunan Roadmap Interoperabilitas): Rancang alur pertukaran data antar OPD menggunakan Secure Web Services / REST API tanpa input ulang manual.
4. Langkah 4 (Evaluasi Berkala KemenPAN-RB): Lakukan self-assessment indeks kematangan (skala 1-5) pada 47 indikator evaluasi SPBE.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Pemkab Sumedang (Transformasi Digital Daerah):
Sebelum penerapan SPBE terintegrasi, setiap dinas memiliki aplikasi sendiri (Dinas Kesehatan, Dinas Sosial, Disdukcapil) yang tidak saling terhubung, sehingga warga harus mengulang verifikasi fotokopi KTP berulang kali saat mengajukan bantuan sosial penanganan stunting.
Tindakan Nyata:
Tim Digital Leadership Pemkab Sumedang merancang Arsitektur Data Terpadu "e-Simpati" (Sistem Informasi Pencegahan Stunting) dan mengintegrasikan data kependudukan SIAK Disdukcapil dengan data penimbangan posyandu Dinkes secara real-time.
Hasil Terukur:
Indeks SPBE Pemkab melonjak dari 2.80 (Cukup) menjadi 4.14 (Sangat Baik - Tertinggi Nasional). Angka prevalensi stunting terpantau akurat by-name by-address, dan pengadaan server terpisah di 26 OPD dihentikan, menghemat APBD hingga Rp 3,4 Miliar per tahun.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas Peta Rencana SPBE 5 Tahun yang disahkan Surat Keputusan Bupati/Kepala Lembaga.
* Dokumen Arsitektur Proses Bisnis Lintas Instansi (Format BPMN 2.0).
* Laporan Audit Keamanan Sistem Informasi dan Sertifikat Layanan TTE BSrE.

### 5. Titik Kritis Asesor & Tips Keberhasilan
⚠️ Titik Kritis Asesor: Asesi sering gagal membuktikan interoperabilitas dan hanya menunjukkan aplikasi yang berjalan terpisah (silo). Pastikan portofolio Anda menyertakan dokumentasi API payload dan bukti pertukaran data otomatis antar sistem.`
      },
      {
        id: 'CH-2',
        title: 'Bab 2: Arsitektur Proses Bisnis & Integrasi E-Office TTE BSrE',
        jp: 6,
        competenceIndicator: 'Mampu merancang alur naskah dinas digital terverifikasi TTE BSrE dan audit trail anti-tamper',
        content: `### 1. Landasan Teori & Kerangka Konsep Mendalam
Aplikasi E-Office perkantoran modern menghapuskan ketergantungan pada tanda tangan basah dan arsip kertas fisik (paperless). Transformasi ini berlandaskan UU ITE No. 11/2008 jo UU No. 1/2024 dan Perka BSSN No. 10/2020.
Sertifikat Elektronik yang diterbitkan oleh Balai Sertifikasi Elektronik (BSrE BSSN) menggunakan kriptografi asimetris kunci publik (RSA-2048 / ECC) dan algoritma hashing SHA-256 yang menjamin:
- Integritas data (Anti-tamper: dokumen tidak dapat diubah setelah ditandatangani).
- Nir-sangkal (Non-repudiation: penandatangan tidak dapat menyangkal persetujuannya).
- Validitas hukum penuh di hadapan pengadilan.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Pembuatan Draf Naskah Dinas pada template standar tata naskah dinas digital.
2. Langkah 2: Alur Paraf Berjenjang (Hierarchical Verification) dari staf, kepala seksi, hingga kepala dinas secara sekuensial pada dashboard.
3. Langkah 3: Penandatanganan Akhir menggunakan modul TTE BSrE (memasukkan Passphrase OTP 6 digit).
4. Langkah 4: Penempelan QR Code Verifikasi dan stempel digital dinas otomatis pada file PDF/A.
5. Langkah 5: Distribusi instan ke instansi tujuan melalui jalur disposisi digital terenkripsi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Implementasi di Badan Kepegawaian Daerah (BKD):
Dahulu penerbitan Surat Keputusan (SK) Kenaikan Pangkat untuk 1.200 ASN memakan waktu 21 hari kerja karena dokumen fisik harus ditandatangani manual lembar demi lembar oleh Sekretaris Daerah, sering kali terselip atau rusak saat pengantaran kurir.
Tindakan Nyata:
Diimplementasikan sistem E-Office terintegrasi BSrE dengan fitur batch digital signing. Sekda dapat memeriksa lampiran berkas digital dan menandatangani 1.200 SK secara massal hanya dalam waktu 6 menit menggunakan otentikasi biometrik dan passphrase BSrE.
Hasil Terukur:
Waktu penerbitan dipangkas dari 21 hari menjadi 1 hari kerja. Pemborosan kertas berkurang 98%, dan biaya pengiriman kurir fisik sebesar Rp 85 juta per semester berhasil dieleminasi sepenuhnya.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Diagram Alir Tata Naskah Dinas Elektronik (TNDE) resmi instansi.
* Sampel Berkas PDF Naskah Dinas berstempel QR Code TTE yang valid saat diverifikasi di portal verifikator.bsre.bssn.go.id.
* Log Audit Trail sistem persuratan yang mencatat tanggal, jam, IP address, dan identitas parafrasa/penandatangan.

### 5. Titik Kritis Asesor & Tips Keberhasilan
⚠️ Titik Kritis Asesor: Pastikan dokumen PDF hasil tanda tangan elektronik berstatus "Signature Valid, Document Has Not Been Modified Since Signature Was Applied" saat dibuka pada Adobe Acrobat Reader.`
      },
      {
        id: 'CH-3',
        title: 'Bab 3: Evaluasi Biaya & ROTI Jack Phillips Pada Program SPBE',
        jp: 8,
        competenceIndicator: 'Mampu mengisolasi dampak pelatihan dari faktor eksternal dan menghitung Return on Training Investment (ROTI Level 6)',
        content: `### 1. Landasan Teori & Kerangka Konsep Mendalam
Metodologi Jack Phillips mengembangkan model Kirkpatrick menjadi 6 level komprehensif, dengan Level 6 sebagai puncak evaluasi ekonomi: Return on Training Investment (ROTI).
Tantangan terbesar dalam evaluasi SPBE adalah membuktikan bahwa penghematan biaya atau peningkatan kinerja benar-benar dihasilkan oleh program pelatihan aparatur, bukan semata karena pembelian komputer baru atau dorongan regulasi eksternal.
Oleh karena itu, diperlukan teknik Isolasi Dampak Pelatihan (Isolation of Effects) menggunakan faktor isolasi terbobot (Isolation Factor %) dan estimasi keyakinan (Confidence Level %).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Kumpulkan data biaya total pelatihan (biaya langsung: honor trainer, konsumsi, TUK; dan biaya tidak langsung: kompensasi jam kerja peserta).
2. Langkah 2: Identifikasi manfaat finansial tahunan (misal penghematan kertas, pengurangan sewa server cloud swasta, eliminasi denda keterlambatan).
3. Langkah 3: Terapkan metode isolasi dampak (misal kelompok kontrol atau panel ahli) untuk menentukan Isolation Factor (IF).
4. Langkah 4: Hitung Net Benefit = (Total Penghematan Tahunan x IF x Tingkat Keyakinan) - Total Biaya Pelatihan.
5. Langkah 5: Hitung Rasio ROTI (%) = (Net Benefit / Total Biaya Pelatihan) x 100%.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Evaluasi Pelatihan Programmer SPBE 30 ASN:
Dinas Kominfo menggelar pelatihan intensif 30 ASN programmer internal dengan total biaya investasi Rp 120.000.000.
Sebelum pelatihan, pembuatan 4 aplikasi layanan publik daerah harus disubkontrakkan ke software house swasta seharga Rp 480.000.000. Setelah pelatihan, ke-4 aplikasi tersebut berhasil dikembangkan mandiri oleh tim ASN internal dengan kualitas setara.
Kalkulasi Nyata:
- Penghematan Kotor = Rp 480.000.000
- Faktor Isolasi (berdasarkan evaluasi panel ahli manajemen): 70% (30% sisanya dipengaruhi template open-source KemenPAN-RB).
- Tingkat Keyakinan (Confidence Factor): 85%
- Manfaat Bersih Terisolasi = Rp 480.000.000 x 70% x 85% = Rp 285.600.000.
- Net Financial Benefit = Rp 285.600.000 - Rp 120.000.000 = Rp 165.600.000.
- ROTI = (Rp 165.600.000 / Rp 120.000.000) x 100% = +138%.
Hasil Terukur:
Pimpinan daerah menyetujui penambahan anggaran pelatihan internal pada APBD tahun berikutnya karena terbukti memberikan return investasi 138% dalam tahun pertama.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Lembar Rincian Anggaran Biaya (RAB) Pelatihan lengkap bukti kuitansi.
* Kuisioner Evaluasi Dampak Pasca Pelatihan (Bulan ke-3 dan ke-6) yang diisi oleh atasan langsung asesi.
* Laporan Komprehensif ROTI Level 6 yang ditandatangani Master Trainer dan Pejabat Pembina Kepegawaian.

### 5. Titik Kritis Asesor & Tips Keberhasilan
⚠️ Titik Kritis Asesor: Jangan mencantumkan 100% penghematan sebagai akibat pelatihan tanpa perhitungan faktor isolasi. Asesor BNSP Level 6 akan menguji argumen Anda mengenai faktor eksternal yang memengaruhi hasil kerja peserta.`
      }
    ]
  },
  {
    id: 'MAT-02',
    kelasId: 'KLS-100',
    kelasTitle: 'Strategi Digital Marketing & E-Commerce TikTok Shop & Shopee untuk UMKM',
    codeUnit: 'M.702000.001.01',
    title: 'Buku Panduan Praktis: Menguasai TikTok Shop & Promosi Berbayar untuk UMKM.pdf',
    description: 'Modul langkah demi langkah mendaftarkan Merchant TikTok Shop, riset produk winning, live shopping, dan integrasi pembayaran QRIS.',
    fileType: 'pdf',
    fileSize: '6.8 MB',
    uploadedAt: '2026-08-01',
    isDigitalModule: true,
    videoId: 'VID-02',
    videoTitle: 'Tutorial Studio: Setting Up Toko Online, Katalog Produk & Kasir QRIS',
    videoDuration: '18:40',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
    completed: true,
    chapters: [
      {
        id: 'CH-1',
        title: 'Langkah 1: Verifikasi Identitas NIB & Rekening Toko Resmi',
        jp: 4,
        competenceIndicator: 'Kelengkapan dokumen legalitas usaha UMKM, pembukaan seller center, dan otentikasi merchant',
        content: `### 1. Landasan Teori & Kerangka Konsep Mendalam
Dalam ekosistem e-commerce modern, kredibilitas toko menjadi penentu utama konversi penjualan. Penjual yang memiliki Nomor Induk Berusaha (NIB) berbasis Online Single Submission (OSS) mendapatkan status "Official / Trusted Merchant", yang membuka akses ke fitur iklan berbayar (TikTok Ads / Meta Ads) dan proteksi pembayaran escrow.
Pendaftaran NIB untuk Usaha Mikro dan Kecil (UMK) berkategori risiko rendah kini gratis, instan, dan terintegrasi dengan Nomor Pokok Wajib Pajak (NPWP) serta izin edar PIRT/Halal.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Akses portal oss.go.id, pilih kategori UMK Perseorangan, masukkan NIK KTP dan nomor WhatsApp aktif.
2. Langkah 2: Tentukan Klasifikasi Baku Lapangan Usaha Indonesia (KBLI) yang sesuai (misal KBLI 47612, 10799, atau 47711).
3. Langkah 3: Unduh dokumen NIB ber-barcode resmi dalam format PDF.
4. Langkah 4: Daftarkan akun Seller Center TikTok Shop / Shopee Partner menggunakan nama badan usaha yang tertera di NIB.
5. Langkah 5: Unggah foto buku tabungan rekening bank atas nama pemilik/usaha dan tunggu verifikasi (maksimal 24 jam).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: "Kopi Luhur Manglayang" (UMKM Binaan LPK MSR di Sumedang):
Pak Asep memproduksi kopi bubuk arabika berkualitas tinggi, namun selama 2 tahun hanya berjualan via status WhatsApp dengan omzet stagnan Rp 3 juta per bulan karena calon pembeli luar kota ragu bertransaksi transfer langsung ke rekening pribadi tanpa jaminan toko resmi.
Tindakan Nyata:
Melalui pendampingan LPK MSR, Pak Asep mengurus NIB OSS KBLI 10761 (Industri Pengolahan Kopi) dan membuka akun Toko Resmi di TikTok Shop & Shopee.
Hasil Terukur:
Toko mendapatkan badge "Toko Terverifikasi", memungkinkan pembeli memanfaatkan gratis ongkir dan promo diskon platform. Dalam waktu 30 hari pasca verifikasi, penjualan meroket ke 820 pesanan dari berbagai kota di Indonesia dengan omzet melonjak menjadi Rp 38.500.000 per bulan.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Sertifikat NIB OSS resmi dengan QR Code Kementerian Investasi/BKPM.
* Tangkapan layar dashboard Seller Center berstatus "Approved & Active".
* Rekening koran bank yang terhubung dengan sistem payout platform e-commerce.

### 5. Titik Kritis Asesor & Tips Keberhasilan
⚠️ Titik Kritis Asesor: Pastikan nama pada rekening bank penarikan dana cocok 100% dengan nama identitas pada KTP di dokumen NIB untuk menghindari pembekuan saldo penjualan oleh platform.`
      },
      {
        id: 'CH-2',
        title: 'Langkah 2: Formula Copywriting Video Pendek (Hook 3 Detik)',
        jp: 6,
        competenceIndicator: 'Kemampuan merancang script video pendek 15-30 detik dengan retensi tinggi (AIDA Formula)',
        content: `### 1. Landasan Teori & Kerangka Konsep Mendalam
Algoritma video pendek (TikTok, Instagram Reels, YouTube Shorts) mengevaluasi performa video berdasarkan 2 metrik utama: Completion Rate (rasio tonton tuntas) dan Watch Time di 3 detik pertama.
Jika penonton swipe-up sebelum detik ke-3, algoritma mengklasifikasikan video sebagai konten berkualitas rendah dan menghentikan distribusinya ke For You Page (FYP).
Formula baku video edukasi-jual:
1. Hook (0-3 Detik): Masalah mendesak, visual mengejutkan, atau pertanyaan kontroversial.
2. Story / Solution (4-15 Detik): Demonstrasi produk memecahkan masalah tanpa terkesan hard-selling.
3. Offer & CTA (16-30 Detik): Alasan membeli sekarang (diskon terbatas, gratis ongkir) dan instruksi klik keranjang kuning.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Riset Pain Points): Kumpulkan 10 keluhan terbanyak calon pembeli dari kolom komentar kompetitor.
2. Langkah 2 (Penyusunan Script 3 Babak): Tulis naskah Hook, Isi Demonstrasi, dan Call-to-Action maksimal 70 kata.
3. Langkah 3 (Produksi Visual): Ambil gambar close-up produk dengan pencahayaan terang (ring light / sinar matahari pagi) dan audio jernih mic wireless.
4. Langkah 4 (Editing Dinamis): Tambahkan subtitle otomatis beranimasi, backsound trending tempo 110-125 BPM, dan potongan gambar setiap 2 detik.
5. Langkah 5 (Publishing & Tagging): Pilih thumbnail menarik dan sematkan 3-5 hashtag relevan (#KulinerLokal #UMKMJuara #RekomendasiSnack).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: "Keripik Singkong Renyah Bu Rina":
Bu Rina sebelumnya mengunggah video berdurasi 60 detik dengan intro: "Halo teman-teman, perkenalkan saya Bu Rina dari Sumedang menjual keripik singkong...", video hanya ditonton 45 orang dan nol penjualan karena penonton bosan sebelum melihat produk.
Tindakan Nyata:
Script diubah total menggunakan Hook Kontroversial 3 Detik:
- Detik 0-3: "Tolong jangan beli keripik ini kalau gigi kamu sensitif!" (Visual close-up suara kriuk renyah membelah keripik).
- Detik 4-12: "Karena sekali kunyah bumbu cabai rawit aslinya nempel terus dan renyahnya ga bikin pegal rahang, digoreng pakai minyak kelapa murni tanpa pengawet."
- Detik 13-18: "Khusus hari ini beli 2 gratis 1 plus gratis ongkir seluruh Jawa, klik keranjang kuning di bawah sekarang!"
Hasil Terukur:
Video tembus 285.000 tayangan (FYP) dalam 48 jam. Keranjang kuning menghasilkan 610 pesanan dengan omzet seketika Rp 18.300.000 dan Bu Rina kehabisan stok dalam 3 hari.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Storyboard dan naskah copywriting bertandatangan pemilik produk.
* Tautan video aktif dengan statistik analitik (retensi tontonan detik ke-3 di atas 60%).
* Rekapitulasi konversi pesanan dari keranjang belanja online.

### 5. Titik Kritis Asesor & Tips Keberhasilan
⚠️ Titik Kritis Asesor: Hindari klaim berlebihan yang melanggar kebijakan iklan (misal "Paling ampuh menyembuhkan segala penyakit"). Gunakan kalimat manfaat spesifik dan bukti visual nyata.`
      },
      {
        id: 'CH-3',
        title: 'Langkah 3: Integrasi QRIS & Rekap Transaksi Real-Time',
        jp: 6,
        competenceIndicator: 'Implementasi pembayaran digital QRIS dinamis/statis dan rekonsiliasi kas harian otomatis',
        content: `### 1. Landasan Teori & Kerangka Konsep Mendalam
Quick Response Code Indonesian Standard (QRIS) yang diinisiasi oleh Bank Indonesia dan ASPI memungkinkan satu kode QR tunggal menerima pembayaran dari seluruh dompet digital (GoPay, OVO, Dana, ShopeePay, LinkAja) serta seluruh aplikasi Mobile Banking (BCA, BRI, Mandiri, BNI, BSI).
Penerapan QRIS bagi UMKM mengeliminasi 3 risiko utama kas manual:
1. Risiko uang palsu dan uang lusuh kembalian.
2. Risiko kehilangan uang tunai akibat kelalaian atau pencurian di laci kasir.
3. Selisih pembukuan kas fisik dengan catatan penjualan harian.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Registrasi merchant QRIS melalui mitra Payment Gateway / Perbankan berizin Bank Indonesia.
2. Langkah 2: Unduh master QRIS cetak untuk display meja kasir (Statis) dan integrasikan API QRIS pada aplikasi POS/LMS (Dinamis).
3. Langkah 3: Berikan edukasi ke kasir untuk memastikan notifikasi "Pembayaran Berhasil" muncul di smartphone toko sebelum menyerahkan barang ke pembeli.
4. Langkah 4: Lakukan rekonsiliasi Settlement harian (dana masuk H+1 ke rekening tabungan terdaftar).
5. Langkah 5: Ekspor data mutasi transaksi digital ke format CSV/Excel untuk pelaporan keuangan usaha.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Gerai Kuliner "Tahu Bungkeng Sumedang":
Setiap akhir pekan, antrean pembeli wisatawan sangat panjang. Kasir sering kewalahan mencari uang kembalian pecahan Rp 2.000 dan Rp 5.000, menyebabkan waktu pelayanan rata-rata 3,5 menit per pelanggan dan antrean mengular hingga ke trotoar jalan.
Tindakan Nyata:
Gerai memasang stand QRIS Dinamis LPK MSR di kasir dan kasir kedua khusus transaksi non-tunai. Pembeli cukup memindai QRIS dan saldo langsung terverifikasi dengan audio speaker pintar: "Pembayaran Rp 45.000 Sukses Diterima!".
Hasil Terukur:
Waktu transaksi terpangkas dari 3,5 menit menjadi 20 detik per pembeli. Antrean berkurang 70%, kapasitas transaksi per jam meningkat 3 kali lipat, dan catatan penjualan harian terekap 100% otomatis tanpa selisih kas fisik satu rupiah pun.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Sertifikat Merchant QRIS resmi yang memuat National Merchant ID (NMID).
* Foto fisik standee QRIS berlogo resmi GPN dan Bank Indonesia di lokasi usaha.
* Laporan mutasi settlement transaksi digital bulanan yang cocok dengan buku kas utama.

### 5. Titik Kritis Asesor & Tips Keberhasilan
⚠️ Titik Kritis Asesor: Pastikan biaya transaksi MDR (Merchant Discount Rate) untuk UMK (0% s/d 0.3%) dipahami dan tidak dibebankan secara ilegal sebagai biaya tambahan kepada pembeli.`
      }
    ]
  },
  {
    id: 'MAT-03',
    kelasId: 'KLS-103',
    kelasTitle: 'Certified Master Trainer BNSP (Level 6)',
    codeUnit: 'SKKNI 333-2020',
    title: 'Buku Kerja Lengkap 14 Unit SKKNI Master Trainer Level 6.pdf',
    description: 'Panduan teknis dan formulir asesmen 14 Unit SKKNI Metodologi Pelatihan Kerja Level 6 Master Trainer.',
    fileType: 'pdf',
    fileSize: '8.4 MB',
    uploadedAt: '2026-07-10',
    isDigitalModule: true,
    videoId: 'VID-03',
    videoTitle: 'Simulasi Micro-Teaching: 14 Unit Standar SKKNI No. 333/2020 Level 6 Master Trainer',
    videoDuration: '32:10',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
    completed: true,
    chapters: [
      {
        id: 'MT-CH-1',
        title: 'Unit 1 (N.78SPS02.009.2): Menentukan Kebutuhan Pelatihan Mikro',
        jp: 4,
        competenceIndicator: 'Mampu menganalisis gap kompetensi organisasi/unit kerja dan menyusun dokumen Training Needs Assessment (TNA) Mikro',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Penentuan Kebutuhan Pelatihan Mikro (Micro TNA) merupakan proses investigasi sistematis untuk mengidentifikasi kesenjangan (gap) antara standar kinerja jabatan saat ini dengan standar unjuk kerja yang dipersyaratkan oleh organisasi atau unit kerja spesifik. Sesuai SKKNI No. 333 Tahun 2020, TNA Mikro berfokus pada level divisi, departemen, atau jabatan kerja individual, bukan sekadar agregasi keinginan karyawan melainkan analisis kebutuhan bisnis riil.
Formula Kesenjangan Kinerja:
Gap Kinerja = Standar Kompetensi Kerja (Standard Performance) - Kinerja Aktual di Lapangan (Actual Performance).
Jika akar masalah berasal dari defisit pengetahuan (knowledge), keterampilan (skill), atau sikap kerja (attitude), maka intervensi pelatihan adalah solusi yang valid. Sebaliknya jika defisit disebabkan alat rusak atau gaji rendah, pelatihan bukanlah intervensinya.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Konsultasi Pemangku Kepentingan): Lakukan wawancara mendalam dengan Kepala Divisi/HRD untuk mengidentifikasi Key Performance Indicators (KPI) yang belum tercapai.
2. Langkah 2 (Pengumpulan Data Kesenjangan): Sebarkan kuesioner asesmen mandiri, audit hasil kerja, dan telaah catatan kecacatan/keluhan pelanggan selama 6 bulan terakhir.
3. Langkah 3 (Analisis Gap Kompetensi): Petakan hasil temuan ke dalam Matriks Kompetensi (Kompeten vs Belum Kompeten per Elemen SKKNI).
4. Langkah 4 (Prioritas Intervensi): Gunakan diagram urgensi Eisenhower atau Cost-Benefit Matrix untuk menetapkan topik pelatihan prioritas.
5. Langkah 5 (Penyusunan Dokumen Rekomendasi TNA Mikro): Rumuskan sasaran pembelajaran terukur (SMART) dan alokasi jam pelatihan yang dibutuhkan.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: PT Manufaktur Komponen Presisi (Bandung - Sumedang):
Tingkat penolakan (defect rate) pada lini perakitan komponen mesin mencapai 8.4% (jauh di atas batas toleransi perusahaan yaitu 1.5%), menyebabkan kerugian material sebesar Rp 145 juta per kuartal.
Tindakan Nyata Master Trainer LPK MSR:
1. Melakukan observasi unjuk kerja 25 operator lini perakitan menggunakan checklist standar SKKNI Pengoperasian Mesin Presisi.
2. Ditemukan bahwa 18 operator belum menguasai teknik kalibrasi mikrometer digital sebelum pergantian shift dan membaca cetak biru (blueprint) toleransi ISO.
3. Disusun rekomendasi program "Pelatihan Mikro Kalibrasi Cepat & Pembacaan Toleransi Geometris" selama 16 Jam Pelatihan (JP) dengan metode 80% praktik bengkel.
Hasil Terukur:
Setelah pelatihan dilaksanakan, tingkat defect rate turun drastis menjadi 0.8% dalam 30 hari. Perusahaan menghemat biaya kerugian material sebesar Rp 131 juta per kuartal dan target pengiriman tepat waktu (OTD) mencapai 99.2%.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Laporan Hasil Analisis Kebutuhan Pelatihan Mikro (TNA Report) bertandatangan Pimpinan Unit Kerja.
* Matriks Kesenjangan Kompetensi (Skill Gap Matrix) 20 karyawan sasaran.
* Rekapitulasi instrumen wawancara TNA dan kuesioner observasi lapangan.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan Anda dapat membedakan dengan tegas antara "Training Need" (masalah kompetensi) dan "Non-Training Need" (masalah fasilitas atau motivasi kerja). Asesor akan menanyakan: 'Mengapa Anda yakin masalah ini bisa diselesaikan dengan pelatihan?' Tunjukkan bukti matriks gap skill!`
      },
      {
        id: 'MT-CH-2',
        title: 'Unit 2 (Nomor 78SPS02.013.1): Menyusun Rencana Bisnis',
        jp: 4,
        competenceIndicator: 'Mampu menyusun Business Plan LPK mencakup analisis pasar, proyeksi cash flow, dan Break Even Point (BEP)',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Lembaga Pelatihan Kerja (LPK) yang berkelanjutan wajib dikelola dengan prinsip kewirausahaan pendidikan yang sehat. Unit kompetensi ini membekali Master Trainer kemampuan merumuskan rencana bisnis strategis (Business Plan) berdurasi 1-3 tahun yang memadukan misi andragogi vokasi dengan kelayakan finansial.
Komponen Inti Rencana Bisnis LPK:
1. Value Proposition Canvas: Diferensiasi kurikulum berbasis SKKNI No. 333/2020 dan akreditasi resmi BNSP.
2. Analisis Pasar (Market Sizing): Menghitung TAM (Total Addressable Market), SAM (Serviceable Available Market), dan SOM (Serviceable Obtainable Market) peserta vokasi.
3. Proyeksi Keuangan: Menghitung Capital Expenditure (CapEx), Operational Expenditure (OpEx), Unit Cost per Siswa, Break-Even Point (BEP), dan Payback Period.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Analisis Lingkungan Bisnis): Gunakan analisis SWOT (Strengths, Weaknesses, Opportunities, Threats) dan PESTEL pada ekosistem vokasi daerah.
2. Langkah 2 (Perumusan Bauran Program): Tetapkan portfolio program unggulan (misal: Skema Master Trainer Level 6, Digital Marketing UMKM, SPBE ASN).
3. Langkah 3 (Perhitungan Struktur Biaya): Hitung fixed cost (sewa gedung, depresiasi server, gaji instruktur inti) dan variable cost (ATK, konsumsi, sertifikat BNSP, transport asesi).
4. Langkah 4 (Kalkulasi BEP & ROI Proyeksi): Tentukan volume peserta minimal per batch agar operasional mencapai titik impas.
5. Langkah 5 (Mitigasi Risiko Bisnis): Susun rencana darurat (contingency plan) terhadap fluktuasi ekonomi dan perubahan regulasi perizinan.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pendirian Unit Layanan Sertifikasi Digital LPK MSR Sumedang:
LPK MSR berencana membuka program baru: "Sertifikasi Metodologi Pelatihan Kerja BNSP Level 6 & Level 5" dengan target asesi dari ASN Pemda dan praktisi corporate trainer.
Tindakan Nyata Master Trainer:
1. Menyusun dokumen Business Plan 30 halaman dengan proyeksi 4 batch per tahun (@ 20 peserta = 80 peserta/tahun).
2. Perhitungan Finansial:
   - CapEx: Rp 65.000.000 (Pengadaan perangkat CBT, smart projector, server lokal).
   - Biaya Variabel per Peserta: Rp 2.200.000 (Honor asesor BNSP, ATK, MUK, konsumsi, sertifikat).
   - Biaya Tetap Tahunan: Rp 80.000.000.
   - Harga Pelatihan per Peserta: Rp 5.500.000.
   - Margin Kontribusi = Rp 5.500.000 - Rp 2.200.000 = Rp 3.300.000 per peserta.
   - BEP (Peserta) = Biaya Tetap / Margin Kontribusi = Rp 80.000.000 / Rp 3.300.000 = 24.2 ≈ 25 peserta/tahun.
Hasil Terukur:
Pada akhir tahun pertama, program melatih 92 peserta (melebihi target BEP 25 peserta), menghasilkan pendapatan kotor Rp 506.000.000 dengan laba bersih operasional Rp 223.600.000 serta Payback Period tercapai dalam 7.5 bulan.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Executive Summary dan Rencana Bisnis LPK resmi yang disahkan Dewan Pengurus.
* Lembar Spreadsheet Proyeksi Arus Kas (Cash Flow) 3 tahun dan perhitungan titik impas (BEP).
* Analisis Kelayakan Pasar (Market Survey Report) calon peserta pelatihan institusional.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan memeriksa rumus BEP dan asumsi penetapan harga jual pelatihan. Pastikan komponen honor asesor penguji eksternal dan biaya blanko sertifikasi BNSP dimasukkan ke dalam variable cost, bukan fixed cost!`
      },
      {
        id: 'MT-CH-3',
        title: 'Unit 3 (N.78SPS02.014.2): Merencanakan Strategi Pemasaran Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu merumuskan bauran pemasaran (7P Marketing Mix) dan strategi digital marketing funneling terpadu',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pemasaran jasa pelatihan kerja memiliki karakteristik khusus (Intangibility, Inseparability, Perishability, dan Variability). Oleh karena itu, strategi pemasaran vokasi harus mengadopsi kerangka kerja 7P: Product (Kurikulum SKKNI terakreditasi), Price (Skema pembiayaan kompetitif), Place (LMS modern & TUK representatif), Promotion (Omnichannel content funneling), People (Master Trainer bersertifikasi BNSP), Process (Registrasi seamless hingga kelulusan), dan Physical Evidence (Portofolio alumni & lisensi resmi).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Segmentasi, Targeting, Positioning): Segmentasikan target ke dalam B2G (Badan Kepegawaian Pemda), B2B (HRD Perusahaan Manufaktur/Jasa), dan B2C (Alumni vokasi, wirausaha mandiri).
2. Langkah 2 (Penyusunan Unique Selling Proposition / USP): Tonjolkan nilai tambah (contoh: Kelulusan bersertifikat BNSP, akses LMS seumur hidup, bimbingan AI Mentoring).
3. Langkah 3 (Perancangan Saluran Pemasaran Digital & Konvensional): Integrasikan Google Ads, Meta Ads, TikTok Edukasi, katalog brosur PDF resmi, dan audiensi kedinasan.
4. Langkah 4 (Penyusunan Timeline & Anggaran Promosi): Alokasikan budget promosi (ideal 8-12% dari target omzet) dengan target Customer Acquisition Cost (CAC) terukur.
5. Langkah 5 (Metrik Evaluasi Kampanye): Tetapkan metrik konversi (Lead Generation -> Registrasi -> Pembayaran Pembekalan -> Uji Kompetensi).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Peluncuran Program Pelatihan "Arsitektur SPBE & Manajemen Risiko ASN":
Pada awal tahun anggaran, banyak dinas pemerintah yang bingung memenuhi standar indeks kematangan SPBE KemenPAN-RB namun belum mengetahui ada pelatihan teknis bersertifikasi.
Tindakan Nyata Master Trainer:
1. Mengembangkan kampanye B2G terpadu dengan webinar gratis bertajuk "Strategi Dongkrak Indeks SPBE dari 2.5 ke 4.0 Tanpa Boros APBD" yang dihadiri 180 pejabat TIK daerah.
2. Mengirimkan proposal penawaran resmi berlampiran SK Akreditasi LPK dan silabus teknis ke 45 Bappeda dan Diskominfo di Jawa Barat.
3. Membuka early-bird corporate package untuk pendaftaran minimal 5 peserta per instansi.
Hasil Terukur:
Terkumpul 68 peserta terdaftar dari 12 instansi pemda dalam waktu 3 pekan, menghasilkan perolehan nilai kontrak pelatihan sebesar Rp 374.000.000 dengan biaya marketing hanya Rp 18.500.000 (Return on Ad Spend / ROAS sebesar 20.2x).

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Rencana Strategis Pemasaran Pelatihan Kerja tahunan.
* Matriks Bauran Pemasaran (7P) dan Customer Persona target peserta.
* Bukti materi promosi: Landing page URL, brosur kurikulum bersertifikasi, dan laporan analitik iklan digital.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Jangan hanya menampilkan brosur visual! Asesor menuntut bukti strategi analitis: segmentasi pasar yang jelas, penetapan KPI pemasaran (Conversion Rate & CAC), serta mekanisme evaluasi efektivitas saluran distribusi.`
      },
      {
        id: 'MT-CH-4',
        title: 'Unit 4 (Nomor 78SPS02.016.1): Platform e-Learning Merancang',
        jp: 5,
        competenceIndicator: 'Mampu merancang arsitektur sistem informasi pembelajaran daring (LMS) berbasis SCORM/xAPI dengan fitur presensi biometrik & CBT',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Merancang platform e-Learning bukan sekadar memilih aplikasi perangkat lunak, melainkan merancang ekosistem pembelajaran digital yang adaptif terhadap teori belajar orang dewasa (Andragogi). Platform e-Learning modern untuk pelatihan vokasi wajib memenuhi prinsip ketertelusuran (Traceability), integritas asesmen (Anti-cheat), kemudahan akses (Mobile-friendly), dan interoperabilitas data (standar SCORM 1.2 / xAPI).
Fitur Wajib LMS Pelatihan Vokasi BNSP:
1. Autentikasi Peserta: Verifikasi presensi dengan GPS Geofencing radius TUK dan swafoto wajah anti-titip absen.
2. Modul Digital Interaktif: Dukungan teks terstruktur, video tutorial, kuis formatif di akhir bab, dan AI Mentoring kontekstual.
3. Mesin Evaluasi CBT (Computer-Based Test): Bank soal acak (randomized questions), timer otomatis, dan pembatasan tab browser (anti-switch).
4. E-Sertifikat Terverifikasi: QR Code berbasis hash SHA-256 yang langsung terhubung ke database kelulusan LPK.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Analisis Kebutuhan Pengguna): Identifikasi kebutuhan 4 role utama sistem (Administrator, Instruktur/Trainer, Peserta/Asesi, dan Asesor Eksternal).
2. Langkah 2 (Perancangan Arsitektur Informasi & UX Flow): Rancang navigasi modul, breadcrumb, dashboard progres kemajuan belajar (%), dan sistem notifikasi tugas.
3. Langkah 3 (Perumusan Fitur Interaktivitas): Sediakan forum diskusi asinkron, tombol tanya AI Mentor, dan fitur unggah portofolio dengan validasi tipe file (.pdf, .jpg).
4. Langkah 4 (Protokol Keamanan & Integritas Data): Terapkan enkripsi SSL/TLS, pembatasan ukuran file (max 10MB per berkas), dan log audit trail aktivitas login.
5. Langkah 5 (Uji Kelayakan Sistem): Lakukan User Acceptance Test (UAT) pada perangkat desktop dan smartphone dengan koneksi jaringan terbatas (3G/4G).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Digitalisasi Sistem Pembelajaran di LPK Manajemen Sukses Reputasi (MSR):
Sebelum implementasi platform LMS terintegrasi, materi dikirim lewat grup WhatsApp dan tugas dikumpulkan lewat email, menyebabkan 35% tugas asesi tercecer dan data kehadiran peserta pelatihan daring tidak dapat dipertanggungjawabkan saat audit akreditasi.
Tindakan Nyata Master Trainer:
Merancang Blueprint Arsitektur LMS "Portal Sukses Reputasi" berbasis web modern (React + Express + Tailwind) yang memuat modul reader digital, fitur presensi foto selfie GPS, modul kuis CBT acak, dan tombol AI Mentoring otomatis.
Hasil Terukur:
Tingkat penyelesaian modul digital oleh peserta meningkat dari 62% menjadi 96.4%. Seluruh catatan presensi, nilai kuis, dan bukti portofolio tersimpan rapi dalam database terpusat, memangkas waktu persiapan berkas audit surveilans akreditasi dari 5 hari kerja menjadi hanya 15 menit.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Blueprint Spesifikasi Kebutuhan Sistem (Software Requirement Specification - SRS) LMS.
* Diagram Alir Pengguna (User Flow) dan wireframe antarmuka modul digital ajar.
* Laporan Berita Acara Uji Coba Penerimaan Sistem (UAT Document) yang ditandatangani trainer dan administrator.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan Anda menjelaskan bagaimana platform menjamin keaslian pengerjaan tugas oleh peserta. Tekankan pada fitur verifikasi identitas, riwayat perubahan (versioning), dan catatan log aktivitas digital peserta.`
      },
      {
        id: 'MT-CH-5',
        title: 'Unit 5 (N.78SPS02.027.2): Menyebutkan Jejaring Kerja sama Kemitraan Antar Lembaga/Perusahaan',
        jp: 4,
        competenceIndicator: 'Mampu memetakan pemangku kepentingan strategis dan menyusun draf Nota Kesepahaman (MoU) serta Perjanjian Kerja Sama (PKS)',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pelatihan vokasi yang bermutu tinggi ditentukan oleh derajat "Link and Match" antara kompetensi yang diajarkan di lembaga pelatihan dengan kebutuhan nyata Dunia Usaha dan Dunia Industri (DUDI) serta institusi pengguna kerja (Pemerintah/BUMN).
Membangun jejaring kerja sama kemitraan (Partnership Networking) bertujuan memastikan:
1. Kurikulum dan sarana praktik selalu mutakhir sesuai perkembangan teknologi industri terkini.
2. Ketersediaan Tempat Uji Kompetensi (TUK) Tempat Kerja dan fasilitas magang kerja nyata bagi peserta.
3. Penyerapan lulusan (OJT & Placement) secara terencana dengan tingkat keberterimaan tinggi.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Pemetaan Mitra Potensial): Susun database industri, asosiasi profesi (misal KADIN, HIPMI, APINDO), dan instansi pemerintah daerah dalam radius kerja LPK.
2. Langkah 2 (Penjajakan Awal & Need Alignment): Lakukan audiensi untuk menyelaraskan kebutuhan SDM mitra industri dengan program vokasi LPK.
3. Langkah 3 (Perumusan Klausul Hak & Kewajiban): Rancang draf Nota Kesepahaman (MoU) dan Perjanjian Kerja Sama (PKS) teknis yang saling menguntungkan (Win-Win).
4. Langkah 4 (Penandatanganan & Legalisasi): Selenggarakan seremoni penandatanganan dokumen kemitraan yang disaksikan pimpinan kedua belah pihak.
5. Langkah 5 (Monitoring & Evaluasi Kemitraan): Lakukan evaluasi berkala per semester terhadap realisasi kuota pemagangan dan penyerapan tenaga kerja.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Kemitraan Strategis LPK MSR dengan 15 UMKM Sentra Industri dan Disnaker Sumedang:
Banyak lulusan pelatihan digital marketing yang belum memiliki portofolio produk riil untuk diuji, sementara puluhan UMKM lokal kesulitan memasarkan produk khas Sumedang secara daring.
Tindakan Nyata Master Trainer:
1. Menginisiasi Forum Kemitraan Tripartit (LPK - Asosiasi UMKM - Disnaker).
2. Menyusun PKS Kemitraan Praktik Kerja: setiap peserta pelatihan ditugaskan mendampingi 1 UMKM binaan selama 1 bulan sebagai portofolio riil kelulusan.
3. UMKM menyediakan sampel produk dan akses katalog, sedangkan LPK memberikan layanan optimasi toko online dan pembuatan konten video secara gratis.
Hasil Terukur:
Terjalin kerja sama resmi dengan 24 UMKM produsen lokal. Sebanyak 100% peserta pelatihan memiliki portofolio transaksi riil saat uji kompetensi BNSP, dan 14 peserta langsung direkrut sebagai staf digital marketing tetap oleh UMKM mitra pasca pelatihan.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas Nota Kesepahaman (MoU) dan Surat Perjanjian Kerja Sama (PKS) resmi bertanda tangan basah/digital bermeterai.
* Daftar Pemetaan Pemangku Kepentingan (Stakeholder Mapping Matrix).
* Laporan Realisasi Kemitraan dan Berita Acara Penerimaan Magang/Penempatan Lulusan.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor BNSP akan memeriksa apakah dokumen kerja sama memuat klausul teknis operasional yang jelas (durasi, pembiayaan, indikator keberhasilan, dan penyelesaian sengketa), bukan sekadar MoU seremonial tanpa tindak lanjut nyata.`
      },
      {
        id: 'MT-CH-6',
        title: 'Unit 6 (Nomor 78SPS02.030.1): Mem fasilitasi e-Learning',
        jp: 4,
        competenceIndicator: 'Mampu memandu proses andragogi digital secara sinkron (video conference) dan asinkron (LMS forum & feedback)',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Memfasilitasi e-Learning adalah seni andragogi mengarahkan pembelajaran mandiri orang dewasa dalam ruang digital tanpa menghilangkan sentuhan kemanusiaan (Human Touch). Fasilitator e-learning berperan sebagai arsitek interaksi (Interaction Architect), kurator konten, dan motivator belajar.
Tiga Jenis Interaksi Wajib dalam e-Learning Vokasi:
1. Peserta dengan Konten (Learner-Content): Memastikan modul digital ajar interaktif, kaya infografis, dan mudah dipahami.
2. Peserta dengan Fasilitator (Learner-Instructor): Diskusi interaktif, bimbingan AI Mentor, sesi bedah kasus mingguan, dan umpan balik tugas < 24 jam.
3. Peserta dengan Peserta (Learner-Learner): Peer review, diskusi kelompok ruang terpisah (breakout rooms), dan tugas kolaborasi kelompok.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Orientasi Teknis LMS): Berikan video tutorial cara login, navigasi materi, dan unggah penugasan sebelum kelas dimulai.
2. Langkah 2 (Fasilitasi Sinkron Dinamis): Buka sesi webinar dengan ice breaking interaktif, gunakan polling cepat tiap 15 menit, dan batasi ceramah maksimal 20 menit per segmen.
3. Langkah 3 (Moderasi Diskusi Asinkron): Picu forum diskusi dengan studi kasus pemantik yang kontroversial dan berikan respons apresiatif terhadap pendapat peserta.
4. Langkah 4 (Pemberian Umpan Balik Kualitatif): Periksa penugasan di LMS dan berikan komentar korektif spesifik (bukan sekadar 'Bagus' atau 'Lulus').
5. Langkah 5 (Pemantauan Dashboard Analitik): Cek peserta yang belum mengakses materi lebih dari 48 jam dan kirimkan reminder personal via WhatsApp.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelatihan Blended Learning Skema Master Trainer BNSP (Peserta Lintas Provinsi):
Sebanyak 25 peserta dari Aceh hingga Papua mengikuti pelatihan daring. Pada minggu pertama, hanya 40% peserta yang aktif merespons di forum diskusi LMS dan tingkat kepatuhan unggah tugas tepat waktu hanya 52%.
Tindakan Nyata Master Trainer LPK MSR:
1. Menerapkan teknik "Micro-Debate" di forum diskusi LMS: membagi peserta menjadi kelompok pro dan kontra terhadap studi kasus efektivitas evaluasi ROTI.
2. Mengintegrasikan Asisten AI Mentoring di setiap bab modul digital, memungkinkan peserta bertanya kapan saja saat menemui kebuntuan teknis.
3. Memberikan umpan balik suara (voice note feedback) berdurasi 1 menit pada setiap portofolio yang diunggah peserta.
Hasil Terukur:
Aktivitas diskusi di LMS melonjak 340%, tingkat pengumpulan tugas tepat waktu mencapai 98%, dan seluruh 25 peserta dinyatakan Lulus Kompeten (K) pada uji sertifikasi BNSP dengan apresiasi khusus dari tim asesor atas kerapian portofolio digital.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Rekaman video simulasi fasilitasi sesi webinar sinkron (durasi 15-30 menit) lengkap dengan interaksi tanya jawab.
* Tangkapan layar thread forum diskusi LMS yang memperlihatkan peran aktif fasilitator dalam memandu diskusi.
* Bukti log pemberian umpan balik korektif (feedback form) pada sistem penilaian tugas LMS.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan mengamati apakah Anda mampu menghidupkan kelas virtual yang pasif. Jangan biarkan layar hening! Kuasai teknik bertanya terbuka (Open-ended Questions) dan pemanfaatan fitur interaktif LMS.`
      },
      {
        id: 'MT-CH-7',
        title: 'Unit 7 (Nomor 78SPS02.033.1): Melakukan Negosiasi dengan Mitra Lembaga Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu merencanakan strategi negosiasi, menetapkan BATNA, dan mencapai kesepakatan win-win dengan mitra institusional',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Negosiasi dalam ekosistem pelatihan kerja adalah proses perundingan strategis antara pengelola LPK dengan pimpinan institusi mitra (Dinas, BUMN, Swasta, atau Lembaga Sertifikasi Profesi) untuk menyepakati ruang lingkup, skema pembiayaan, standar kompetensi, dan pembagian tanggung jawab operasional.
Prinsip Negosiasi Harvard (Principled Negotiation):
1. Pisahkan orang dari masalah (Separate the people from the problem).
2. Fokus pada kepentingan riil, bukan posisi kaku (Focus on interests, not positions).
3. Ciptakan berbagai alternatif yang saling menguntungkan (Invent options for mutual gain).
4. Gunakan kriteria objektif berstandar SKKNI & regulasi resmi pemerintah.
5. Kenali BATNA (Best Alternative to a Negotiated Agreement) sebelum duduk di meja perundingan.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Persiapan Data & Riset Mitra): Siapkan profil LPK, sertifikat akreditasi, portofolio kelulusan alumni, dan batasan harga dasar (reservation price).
2. Langkah 2 (Pembukaan & Membangun Rapport): Buka pertemuan dengan menyelaraskan visi bersama untuk meningkatkan daya saing SDM daerah.
3. Langkah 3 (Eksplorasi Kepentingan & Penawaran Awal): Dengarkan batasan anggaran mitra, ajukan opsi paket fleksibel (misal sistem blended learning untuk memangkas biaya akomodasi).
4. Langkah 4 (Manajemen Keberatan & Kompromi): Tangani keberatan harga dengan menawarkan nilai tambah (free pendampingan asesmen atau akses LMS 1 tahun).
5. Langkah 5 (Penutupan & Konfirmasi Tertulis): Buat notula kesepakatan (Minutes of Meeting) dan tuangkan dalam draf kontrak kerja sama resmi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Negosiasi Pelatihan Digitalisasi 100 ASN dengan BKPSDM:
BKPSDM memiliki pagu anggaran terbatas Rp 2.500.000 per orang untuk pelatihan tatap muka penuh di hotel bintang 4 selama 5 hari (biaya standar normal LPK adalah Rp 4.200.000 per orang). Jika ditolak, peluang kerja sama hilang; jika diterima mentah-mentah, LPK merugi operasional.
Tindakan Nyata Master Trainer:
1. Menerapkan opsi "Blended Learning Package": 3 hari pembelajaran mandiri via LMS interaktif LPK MSR, dan 2 hari workshop intensif serta uji sertifikasi di Aula Pemda (tanpa sewa hotel komersial).
2. Mengganti biaya makan prasmanan hotel dengan catering lokal yang didanai langsung oleh dinas terkait.
Hasil Terukur:
Tercapai kesepakatan kontrak pelatihan 100 ASN senilai Rp 250.000.000. LPK mempertahankan margin keuntungan bersih sebesar 34%, BKPSDM menghemat 40% anggaran perjalanan dinas, dan seluruh peserta mendapatkan sertifikasi resmi BNSP.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Rencana Strategi Negosiasi (Negotiation Plan Document) lengkap analisis BATNA.
* Notula Hasil Negosiasi (Minutes of Meeting) yang ditandatangani kedua pihak.
* Surat Kontrak Perjanjian Kerja Sama (SPK / PKS) hasil final negosiasi.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menanyakan: 'Apa yang Anda lakukan jika pihak mitra meminta diskon harga yang membuat program merugi?' Jawaban yang benar bukan langsung setuju atau membatalkan, melainkan menyesuaikan ruang lingkup layanan (scope of work) agar tetap feasible.`
      },
      {
        id: 'MT-CH-8',
        title: 'Unit 8 (N.78SPS02.059.2): Memasarkan Program Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu mengeksekusi kampanye pemasaran langsung, mengelola lead nurturing, dan memproses registrasi hingga konversi peserta',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Memasarkan program pelatihan kerja merupakan fase eksekusi taktis dari strategi pemasaran yang telah disusun. Master Trainer bertanggung jawab memimpin tim promosi dalam mengomunikasikan manfaat program, menumbuhkan keyakinan calon peserta (Trust), mengelola saluran komunikasi (CRM), dan mengawal proses registrasi hingga transaksi pembayaran berhasil terverifikasi.
Tahapan Funnel Penjualan Vokasi:
Awareness (Iklan edukasi/konten video) -> Interest (Unduh silabus/hadir webinar) -> Decision (Konsultasi kurikulum dengan trainer) -> Action (Pendaftaran & pelunasan biaya).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Penyusunan Materi Kampanye): Buat sales letter profesional, flyer digital beresolusi tinggi, dan video testimoni alumni yang kredibel.
2. Langkah 2 (Penyebaran Multi-Channel): Publikasikan jadwal pelatihan di situs resmi LPK, media sosial, grup komunitas profesi, dan penawaran email resmi ke instansi.
3. Langkah 3 (Pelayanan Konsultasi Cepat): Respon pertanyaan calon peserta via WhatsApp Business dalam waktu kurang dari 5 menit menggunakan SOP jawaban ramah dan informatif.
4. Langkah 4 (Pengelolaan Data Prospek): Catat seluruh kontak calon peserta ke dalam database prospek (CRM) dan lakukan follow-up berkala.
5. Langkah 5 (Konfirmasi Pembayaran & Onboarding): Terbitkan kuitansi pembayaran resmi, buatkan akun LMS otomatis, dan masukkan peserta ke grup bimbingan resmi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pemasaran Program "Certified Senior Trainer BNSP Level 5" Batch 4:
Dua minggu menjelang batas waktu penutupan, kuota kelas baru terisi 7 dari target minimal 16 peserta agar kelas dapat berjalan sesuai anggaran.
Tindakan Nyata Master Trainer:
1. Menyelenggarakan sesi live sharing LinkedIn & Zoom 1 jam bertajuk "Bedah Portofolio Lolos Asesmen Senior Trainer BNSP Sekali Uji".
2. Menawarkan insentif "Early Commitment Voucher" senilai Rp 500.000 bagi pendaftar yang menyelesaikan administrasi dalam waktu 48 jam pasca webinar.
3. Tim CS melakukan follow-up personal kepada 42 peserta webinar yang mengunduh silabus pelatihan.
Hasil Terukur:
Terjadi penambahan 12 pendaftar baru dalam 3 hari. Kelas ditutup dengan total 19 peserta (melebihi target awal), menghasilkan total penerimaan kotor Rp 90.250.000 dengan Conversion Rate sebesar 28.5% dari total peserta webinar.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Kalender Pemasaran dan Rekapitulasi Eksekusi Promosi Bulanan.
* Sampel materi iklan aktif (Tangkapan layar postingan medsos berbayar, broadcast WhatsApp, dan sales letter proposal).
* Laporan Database Prospek (Leads Report) beserta analisis rasio konversi pendaftaran.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan materi promosi Anda mematuhi etika periklanan pendidikan: tidak menjanjikan kelulusan otomatis tanpa uji kompetensi, dan secara transparan mencantumkan syarat pra-pembekalan yang diwajibkan BNSP.`
      },
      {
        id: 'MT-CH-9',
        title: 'Unit 9 (Nomor 78SPS01.001.1): Membuat Peta Kompetensi',
        jp: 5,
        competenceIndicator: 'Mampu menyusun analisis fungsional pekerjaan dari tujuan utama hingga unit kompetensi kerja terstruktur',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Peta Kompetensi (Competency Map) adalah representasi visual hierarkis dari seluruh fungsi kerja yang diperlukan untuk mencapai tujuan utama (Key Purpose) suatu bidang kejuruan atau sektor industri. Penyusunan peta kompetensi menggunakan metode Analisis Fungsional (Functional Analysis), bergerak dari tujuan umum menuju fungsi-fungsi yang semakin spesifik hingga diperoleh Unit-Unit Kompetensi yang berdiri sendiri.
Hierarki Analisis Fungsional SKKNI:
1. Tujuan Utama (Key Purpose): Pernyataan misi utama sektor/pekerjaan.
2. Fungsi Kunci (Key Functions): Bidang-bidang aktivitas utama yang harus dilakukan.
3. Fungsi Utama (Major Functions): Penjabaran lebih rinci dari fungsi kunci.
4. Fungsi Dasar (Basic Functions): Aktivitas spesifik yang langsung diterjemahkan menjadi Judul Unit Kompetensi.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Penetapan Batasan Sektor): Tentukan lingkup kejuruan (misal: Sektor Metodologi Pelatihan Kerja Vokasi atau Pemasaran Digital UMKM).
2. Langkah 2 (Perumusan Tujuan Utama): Tuliskan satu kalimat deklaratif yang merangkum kontribusi utama profesi tersebut.
3. Langkah 3 (Identifikasi Fungsi Kunci & Utama): Bentuk Focus Group Discussion (FGD) bersama praktisi industri dan pakar akademisi untuk membedah rantai proses kerja.
4. Langkah 4 (Penjabaran Fungsi Dasar): Uraikan fungsi dasar menjadi deskripsi tugas yang mandiri, tidak tumpang tindih, dan berorientasi hasil kerja.
5. Langkah 5 (Validasi Matriks Peta Kompetensi): Lakukan konvensi atau verifikasi pakar untuk memastikan tidak ada fungsi kerja penting yang terlewat.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Penyusunan Peta Kompetensi "Pengelola Ekosistem E-Commerce UMKM Daerah":
Dinas Koperasi dan UMKM membutuhkan standar acuan kompetensi kerja yang jelas bagi pendamping bisnis UMKM di tingkat kecamatan yang selama ini bekerja tanpa pedoman baku.
Tindakan Nyata Master Trainer LPK MSR:
1. Memimpin tim perumus peta kompetensi bersama 8 pakar e-commerce dan asosiasi pengusaha lokal.
2. Menetapkan Tujuan Utama: "Mewujudkan transformasi digital usaha mikro dan kecil yang mandiri, berdaya saing, dan berkelanjutan di pasar nasional."
3. Memetakan 4 Fungsi Kunci:
   - Fungsi Kunci A: Pengelolaan Legalitas & Standarisasi Produk Usaha.
   - Fungsi Kunci B: Produksi Konten Kreatif & Copywriting Digital.
   - Fungsi Kunci C: Pengelolaan Toko Online & Layanan Pelanggan E-Commerce.
   - Fungsi Kunci D: Tata Kelola Keuangan Digital & Integrasi Pembayaran QRIS.
4. Menurunkan menjadi 12 Unit Kompetensi spesifik.
Hasil Terukur:
Peta kompetensi disahkan secara resmi oleh Kepala Dinas Tenaga Kerja dan Transmigrasi, dijadikan dasar kurikulum pelatihan bagi 250 pendamping UMKM, dan diadopsi menjadi rujukan skema sertifikasi kompetensi kerja daerah.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Bagan Peta Kompetensi Lengkap (Hierarchical Competency Map Chart).
* Berita Acara Rapat FGD Perumusan Peta Kompetensi dan Daftar Hadir Narasumber Pakar Industri.
* Matriks Penjabaran Fungsi Kunci ke Fungsi Dasar beserta usulan kode unit kerja.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menguji logika hubungan sebab-akibat antar level hierarki. Pastikan bahwa jika seluruh Fungsi Dasar tercapai, maka Fungsi Utama di atasnya pasti terpenuhi secara otomatis!`
      },
      {
        id: 'MT-CH-10',
        title: 'Unit 10 (Nomor 78SPS01.003.1): Merumuskan Standar Kompetensi',
        jp: 5,
        competenceIndicator: 'Mampu menyusun draf dokumen SKKNI lengkap: Kode/Judul Unit, Deskripsi Unit, Elemen Kompetensi, KUK Kalimat Pasif, dan Batasan Variabel',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Merumuskan Standar Kompetensi Kerja Nasional Indonesia (SKKNI) adalah kompetensi tingkat tertinggi seorang Master Trainer dalam menstandarkan pekerjaan menjadi dokumen rujukan nasional sesuai Peraturan Menteri Ketenagakerjaan No. 2 Tahun 2016 jo Perpres No. 8 Tahun 2012.
Struktur Baku Unit Kompetensi SKKNI:
1. Kode Unit: Format baku (contoh: N.78SPS02.009.2).
2. Judul Unit: Menggunakan kata kerja aktif transitif (contoh: 'Menentukan Kebutuhan Pelatihan Mikro').
3. Deskripsi Unit: Ruang lingkup pengetahuan, keterampilan, dan sikap kerja yang diwadahi.
4. Elemen Kompetensi: Langkah proses kerja logis dari awal hingga akhir (2-5 elemen per unit).
5. Kriteria Unjuk Kerja (KUK): Pernyataan capaian kerja terukur menggunakan kalimat pasif operasional (kata kerja pasif: 'diidentifikasi', 'disusun', 'dievaluasi').
6. Batasan Variabel & Panduan Penilaian: Konteks peralatan, regulasi, dan aspek kritis penilaian.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Identifikasi Acuan Kerja): Telaah regulasi sektor industri, SOP operasional mutakhir, dan tren teknologi yang berlaku.
2. Langkah 2 (Perumusan Elemen Kerja Sekuensial): Bagi proses kerja unit menjadi urutan logis: Persiapan -> Pelaksanaan -> Evaluasi/Pelaporan.
3. Langkah 3 (Penulisan Kriteria Unjuk Kerja / KUK): Tulis KUK dengan kaidah: [Objek Kerja] + [Kata Kerja Pasif Terukur] + [Kriteria/Standar Kualitas]. Hindari kata kerja abstrak seperti 'memahami' atau 'mengetahui'!
4. Langkah 4 (Penyusunan Batasan Variabel): Rincikan peralatan, bahan habis pakai, lingkungan kerja, dan norma hukum terkait.
5. Langkah 5 (Penetapan Aspek Kritis): Tentukan 1-2 indikator penentu utama di mana jika asesi gagal pada aspek ini, maka otomatis dinilai Belum Kompeten (BK).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Perumusan Standar Kompetensi "Pengelolaan Toko Daring Berbasis Live Streaming Shopping":
Industri penjualan daring membutuhkan standar kompetensi baru bagi profesi "Live Streamer Host" yang selama ini tidak memiliki ukuran baku kualitas siaran dan etika berbicara.
Tindakan Nyata Master Trainer:
1. Merumuskan 1 Unit Kompetensi baru: "Melaksanakan Penjualan Produk Melalui Siaran Langsung (Live Streaming Shopping)".
2. Merumuskan Elemen 1: Menyiapkan Peralatan dan Lingkungan Siaran Langsung.
   - KUK 1.1: Perangkat kamera dan mikrofon audio diperiksa fungsinya sesuai spesifikasi teknis.
   - KUK 1.2: Pencahayaan (lighting) studio diatur dengan intensitas minimum 500 lux tanpa bayangan mengganggu.
   - KUK 1.3: Sampel produk fisik disusun pada area jangkauan tangan host sesuai urutan tayang.
3. Merumuskan Aspek Kritis: Ketepatan dalam mendemonstrasikan fitur unggulan produk dan kepatuhan terhadap regulasi perlindungan konsumen UU No. 8/1999.
Hasil Terukur:
Draf unit kompetensi ini berhasil lolos verifikasi komite standar Kementerian Ketenagakerjaan dan disahkan sebagai bagian dari standar kurikulum kejuruan bisnis digital nasional.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas Draf Lengkap Unit Standar Kompetensi (Format Format Permenaker 2/2016).
* Berita Acara Konsensus Perumusan Standar Kompetensi bersama Komite Skema.
* Matriks Keselarasan antara Elemen Kompetensi, KUK, dan Dimensi Kompetensi (Task Skills, Contingency Management Skills, dll).

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Kesalahan fatal yang paling sering diuji asesor adalah penulisan KUK menggunakan kalimat aktif ('Instruktur memeriksa alat'). INGAT! KUK WAJIB ditulis dalam kalimat pasif operasional ('Alat diperiksa sesuai spesifikasi') agar dapat diobservasi secara objektif oleh penguji!`
      },
      {
        id: 'MT-CH-11',
        title: 'Unit 11 (N.78SPS02.008.2): Menentukan Kebutuhan Pelatihan Makro',
        jp: 5,
        competenceIndicator: 'Mampu menganalisis data ketenagakerjaan makro, arah kebijakan RPJMD/RPJMN, dan menyusun peta kebutuhan vokasi daerah',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Penentuan Kebutuhan Pelatihan Makro (Macro TNA) menganalisis kebutuhan peningkatan kompetensi SDM pada skala luas: tingkat kabupaten/kota, provinsi, nasional, atau suatu klaster sektor industri strategis.
Macro TNA menghubungkan 3 variabel makro:
1. Demografi & Ketenagakerjaan: Angka Partisipasi Angkatan Kerja (TPAK), Tingkat Pengangguran Terbuka (TPT), dan profil pendidikan tenaga kerja lokal (Data BPS).
2. Arah Kebijakan Pembangunan: Rencana Pembangunan Jangka Menengah Daerah (RPJMD), Kawasan Ekonomi Khusus (KEK), dan mega proyek investasi industri daerah.
3. Pergeseran Teknologi (Industrial Shift): Kebutuhan kompetensi baru akibat otomasi, digitalisasi, dan ekonomi hijau (Green Skills).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Pengumpulan Data Sekunder Makro): Himpun data BPS, Laporan Ketenagakerjaan Disnaker, dan dokumen RPJMD 5 tahunan.
2. Langkah 2 (Survei Proyeksi Kebutuhan Industri / Employer Survey): Sebarkan instrumen survei ke 50+ perusahaan di kawasan industri untuk memetakan proyeksi serapan kerja 3 tahun ke depan.
3. Langkah 3 (Analisis Supply vs Demand SDM Vokasi): Bandingkan jumlah lulusan SMK/Politeknik/LPK dengan proyeksi lowongan kerja yang tersedia.
4. Langkah 4 (Identifikasi Critical Skills Shortage): Tentukan bidang-bidang keahlian yang mengalami kelangkaan pasokan tenaga kerja terampil.
5. Langkah 5 (Penyusunan Rencana Induk Pengembangan Pelatihan Vokasi Makro): Rumuskan rekomendasi kuota pelatihan daerah yang didanai APBD/APBN.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Penyusunan Macro TNA Ketenagakerjaan Kabupaten Sumedang:
Pemerintah Daerah menghadapi lonjakan investasi industri baru seiring dibukanya Tol Cisumdawu dan Kawasan Metropolitan Rebana, namun angka pengangguran terbuka lulusan SMK masih berada di angka 8.2% karena ketidakcocokan kualifikasi kejuruan.
Tindakan Nyata Master Trainer LPK MSR:
1. Memimpin riset Macro TNA bersama Bappeda dan Disnakertrans, menganalisis 120 perusahaan manufaktur dan logistik di koridor Jatinangor - Tomo.
2. Ditemukan kesenjangan makro: industri membutuhkan 3.200 tenaga kerja bersertifikat otomasi logistik, pergudangan digital, dan operator mesin CNC presisi, sedangkan 80% LPK lokal hanya melatih menjahit manual dan komputer perkantoran dasar.
3. Mengajukan cetak biru (Blueprint) Realokasi Program Vokasi Daerah kepada Bupati dan DPRD.
Hasil Terukur:
DPRD menyetujui restrukturisasi anggaran pelatihan APBD senilai Rp 4.8 Miliar untuk membuka 8 kejuruan baru berbasis industri 4.0. Dalam 18 bulan, tingkat serapan kerja alumni pelatihan vokasi daerah melonjak dari 41% menjadi 87.5%, menurunkan TPT daerah sebesar 1.8 poin persentase.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Laporan Komprehensif Analisis Kebutuhan Pelatihan Makro (Macro TNA Study) Daerah/Sektor.
* Matriks Keseimbangan Pasokan & Permintaan Tenaga Kerja (Labor Market Supply-Demand Matrix).
* Naskah Kebijakan (Policy Brief) Rekomendasi Pelatihan Vokasi yang diserahkan ke Dinas Ketenagakerjaan.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Bedakan dengan tegas antara TNA Makro dan Mikro! Asesor akan menguji sumber data Anda: TNA Makro wajib berlandaskan data statistik makro (BPS, Sakernas, RPJMD) dan proyeksi tren industri lintas institusi, bukan sekadar keluhan satu perusahaan.`
      },
      {
        id: 'MT-CH-12',
        title: 'Unit 12 (Nomor 78SPS02.023.1): Berbicara Program Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu mempresentasikan program pelatihan secara persuasif, berbobot, dan meyakinkan di hadapan audiens eksekutif / pengambil keputusan',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Seorang Master Trainer tidak hanya mengajar di ruang kelas, tetapi juga menjadi juru bicara dan advokat utama program pengembangan SDM di hadapan jajaran eksekutif (Direksi, Kepala Dinas, Bupati, atau Pimpinan Lembaga). Berbicara program pelatihan menuntut penguasaan komunikasi strategis, retorika andragogi, dan teknik presentasi eksekutif yang menghubungkan investasi pelatihan dengan pencapaian sasaran strategis organisasi.
Struktur Presentasi Eksekutif yang Efektif (The Pitch Framework):
1. The Hook (10% waktu): Tampilkan fakta krisis atau peluang besar yang dihadapi organisasi.
2. The Problem & Gap (20% waktu): Paparkan bukti data kesenjangan kompetensi yang menyebabkan kerugian atau inefisiensi.
3. The Training Solution (40% waktu): Sajikan metodologi kurikulum SKKNI terakreditasi, skema pembekalan, dan TUK terlisensi.
4. The Business Impact & ROI (20% waktu): Proyeksikan peningkatan produktivitas dan estimasi Return on Training Investment.
5. The Call to Action (10% waktu): Rumuskan langkah konkret persetujuan kerja sama dan jadwal pelaksanaan batch perdana.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Audiens Profiling): Kenali latar belakang audiens (apakah pejabat birokrasi, pimpinan korporat berorientasi profit, atau asosiasi pekerja).
2. Langkah 2 (Penyusunan Slide Presentasi Minimalis): Batasi teks slide (maksimal 6 baris per slide), gunakan visualisasi data infografis berkualitas tinggi, dan hindari slide penuh tulisan kecil.
3. Langkah 3 (Teknik Vokal & Bahasa Tubuh): Gunakan intonasi suara tegas berwibawa, kontak mata merata ke seluruh ruangan, dan postur terbuka tanpa menyilangkan tangan.
4. Langkah 4 (Penanganan Sesi Tanya Jawab Kritis): Terapkan teknik "Listen - Acknowledge - Answer - Confirm" saat menjawab pertanyaan bernada skeptis.
5. Langkah 5 (Closing Persuasif): Akhiri presentasi dengan kutipan kuat dan penyerahan naskah ringkasan eksekutif (Executive Summary).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Presentasi Program di Hadapan Sekretaris Daerah & Kepala OPD:
Master Trainer LPK MSR diberi waktu 15 menit dalam Rapat Koordinasi Pimpinan Daerah untuk meyakinkan Pemda mendanai sertifikasi kompetensi digital bagi 150 pejabat eselon III & IV.
Tindakan Nyata Master Trainer:
1. Membuka presentasi bukan dengan teori, melainkan dengan data audit: "Bapak Sekda, hasil evaluasi KemenPAN-RB menunjukkan indeks SPBE kita tertahan di nilai 2.8 bukan karena kurang anggaran server, melainkan karena 72% pejabat pengelola program belum tersertifikasi dalam tata kelola data terpadu."
2. Menampilkan slide komparasi visual sebelum dan sesudah pelatihan di instansi percontohan.
3. Menyajikan kalkulasi penghematan anggaran belanja konsultan swasta hingga Rp 1.2 Miliar jika ASN memiliki kompetensi mandiri.
Hasil Terukur:
Sekretaris Daerah langsung memberikan instruksi kepada Kepala Bappeda dan BKD pada saat rapat berlangsung untuk menyetujui alokasi anggaran penuh sebesar Rp 450.000.000 untuk 5 batch sertifikasi ASN.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Rekaman video penampilan presentasi program pelatihan kerja (durasi 10-15 menit).
* Berkas Slide Presentasi (Format PDF/PPT) profesional dengan visualisasi data teruji.
* Lembar Rencana Penyajian Presentasi (Presentation Script & Cue Cards) lengkap alokasi waktu per segmen.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menguji kemampuan Anda dalam mengelola waktu dan bahasa tubuh saat presentasi. Hindari membaca teks slide kata demi kata! Pandanglah audiens, kendalikan tempo bicara, dan kuasai materi hingga ke detail teknis.`
      },
      {
        id: 'MT-CH-13',
        title: 'Unit 13 (N.78SPS02.084.2): Mengevaluasi Implementasi Suatu Program Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menyusun instrumen dan menganalisis evaluasi pelatihan Level 1 (Reaksi), Level 2 (Belajar), dan Level 3 (Perilaku Kerja) Kirkpatrick',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Evaluasi implementasi program pelatihan kerja adalah proses ilmiah untuk mengukur sejauh mana proses pelatihan berjalan sesuai rencana dan menghasilkan perubahan perilaku nyata di tempat kerja. Model Donald Kirkpatrick yang diperluas menjadi standar emas evaluasi pelatihan vokasi:
1. Level 1 - Reaksi (Reaction): Mengukur kepuasan peserta terhadap kualitas instruktur, relevansi modul ajar, fasilitas TUK, dan konsumsi.
2. Level 2 - Pembelajaran (Learning): Mengukur peningkatan pengetahuan (Pre-Test vs Post-Test) dan demonstrasi keterampilan pada lembar observasi praktik.
3. Level 3 - Perilaku Kerja (Behavior): Mengukur transfer kompetensi ke lingkungan kerja nyata setelah 3-6 bulan pasca pelatihan melalui observasi atasan dan rekan kerja.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Penyusunan Instrumen Evaluasi L1 & L2): Rancang kuesioner skala Likert (1-5) untuk kepuasan dan susun paket soal pre-test / post-test dengan tingkat kesulitan setara.
2. Langkah 2 (Pengambilan Data Harian): Kumpulkan evaluasi reaksi di hari terakhir pelatihan secara digital melalui form daring anonim agar peserta bebas menyampaikan kritik jujur.
3. Langkah 3 (Analisis Peningkatan Nilai / Normalized Gain): Hitung rata-rata nilai Pre-Test dan Post-Test menggunakan rumus N-Gain Score untuk mengukur efektivitas transfer ilmu.
4. Langkah 4 (Pelaksanaan Evaluasi Dampak Perilaku L3): Kirimkan kuesioner evaluasi perilaku kepada atasan langsung asesi pada bulan ke-3 pasca pelatihan.
5. Langkah 5 (Penyusunan Laporan Komprehensif): Susun dokumen evaluasi berisi temuan, gap analisis, dan rekomendasi tindakan perbaikan (Continuous Improvement).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Evaluasi Pelatihan Digital Marketing UMKM (40 Peserta):
LPK MSR mengevaluasi program pelatihan kewirausahaan digital setelah selesai diselenggarakan.
Tindakan Nyata Master Trainer:
1. Level 1: Rata-rata kepuasan peserta mencapai 4.74 dari skala 5.0 (Sangat Memuaskan). Materi paling disukai adalah praktik live shopping.
2. Level 2: Rata-rata nilai Pre-Test adalah 46.2 dan nilai Post-Test melonjak menjadi 88.5 (N-Gain = 0.78 - Kategori Tinggi).
3. Level 3 (Audit Lapangan 90 Hari Pasca Pelatihan): Sebanyak 34 dari 40 peserta (85%) aktif membuka toko daring di TikTok Shop dan Shopee, serta 28 peserta rutin melakukan siaran langsung minimal 3 kali seminggu.
Hasil Terukur:
Data evaluasi membuktikan pelatihan tidak hanya meningkatkan pemahaman di kelas, namun sukses mengubah perilaku bisnis harian UMKM, menghasilkan rata-rata kenaikan omzet peserta sebesar 185% dalam 3 bulan.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Instrumen Kuesioner Evaluasi Reaksi (Level 1) dan Lembar Tabulasi Hasil.
* Berkas Analisis Komparasi Nilai Pre-Test & Post-Test (Level 2) lengkap grafik N-Gain.
* Laporan Survei Evaluasi Perilaku Kerja Lapangan (Level 3) bertandatangan atasan langsung/mitra.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Banyak asesi hanya mengumpulkan evaluasi Level 1 (lembar senyum kepuasan). Di Level 6 Master Trainer, Anda WAJIB menyajikan bukti instrumen evaluasi Level 2 (pengukuran belajar) dan rancangan survei Level 3 (perilaku kerja)!`
      },
      {
        id: 'MT-CH-14',
        title: 'Unit 14 (N.78SPS02.086.2): Mengevaluasi Biaya Suatu Program Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menghitung Fully-Loaded Training Cost, mengisolasi dampak pelatihan, dan menghitung Return on Training Investment (ROTI) Jack Phillips Level 6',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Evaluasi Biaya Program Pelatihan Kerja (Evaluation of Training Costs & ROTI) merupakan mahkota dari seluruh siklus andragogi vokasi Master Trainer BNSP Level 6. Berdasarkan metodologi Dr. Jack Phillips, evaluasi ekonomi pelatihan mentransformasikan manfaat kualitatif menjadi nilai moneter (Monetary Value) dan membandingkannya secara matematis dengan seluruh biaya investasi yang dikeluarkan.
Rumus Fundamental ROTI Level 6:
1. Net Program Benefits = Total Monetary Benefits (setelah dikalikan Faktor Isolasi) - Total Fully-Loaded Costs.
2. ROTI (%) = (Net Program Benefits / Total Fully-Loaded Costs) x 100%.
3. Benefit-Cost Ratio (BCR) = Total Monetary Benefits / Total Fully-Loaded Costs.
Prinsip Isolasi Dampak (Isolation of Effects): Wajib mengalikan hasil keuntungan dengan Isolation Factor (IF %) dan Confidence Level (CL %) untuk memastikan hanya dampak murni pelatihan yang dihitung.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Identifikasi Seluruh Biaya / Fully-Loaded Cost): Himpun biaya langsung (honor instruktur, ATK, modul, sewa ruang/LMS, konsumsi, sertifikat BNSP) dan biaya tidak langsung (gaji peserta selama mengikuti pelatihan).
2. Langkah 2 (Monetisasi Manfaat Pelatihan): Hitung nilai rupiah dari penurunan cacat produksi, penghematan waktu kerja lembur, atau peningkatan omzet penjualan.
3. Langkah 3 (Terapkan Metode Isolasi Dampak): Gunakan panel ahli (Expert Estimation) atau kelompok pembanding (Control Group) untuk menentukan persentase kontribusi murni pelatihan.
4. Langkah 4 (Kalkulasi Matematis ROTI): Masukkan angka ke formula Jack Phillips untuk mendapatkan persentase imbal hasil investasi.
5. Langkah 5 (Penyusunan Executive Briefing Document): Sajikan laporan finansial ringkas dan rekomendasi keberlanjutan program kepada Direktur Keuangan / Sekda.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Evaluasi ROTI Program Pelatihan 20 Asisten Trainer di Industri Tekstil Vokasi:
Manajemen perusahaan menginvestasikan dana sebesar Rp 80.000.000 untuk melatih 20 kepala regu pabrik menjadi Certified Trainer Level 4.
Kalkulasi Biaya & Manfaat Finansial Riil:
1. Total Biaya Pelatihan (Fully-Loaded Cost) = Rp 80.000.000.
2. Penghematan Tahunan yang Dihasilkan:
   - Penurunan kesalahan potong kain menghemat bahan: Rp 160.000.000 / tahun.
   - Penurunan jam kerja lembur akibat pengerjaan ulang: Rp 90.000.000 / tahun.
   - Total Manfaat Moneter Kotor = Rp 250.000.000.
3. Isolasi Dampak Pelatihan:
   - Panel manajer operasional menetapkan Faktor Isolasi Pelatihan = 75% (25% sisanya dipengaruhi mesin baru).
   - Tingkat Keyakinan (Confidence Level) = 80%.
   - Manfaat Bersih Terisolasi = Rp 250.000.000 x 75% x 80% = Rp 150.000.000.
4. Perhitungan ROTI:
   - Net Benefit = Rp 150.000.000 - Rp 80.000.000 = Rp 70.000.000.
   - ROTI = (Rp 70.000.000 / Rp 80.000.000) x 100% = +87.5%.
   - Benefit-Cost Ratio (BCR) = Rp 150.000.000 / Rp 80.000.000 = 1.88 : 1.
Hasil Terukur:
Setiap Rp 1 yang diinvestasikan dalam program pelatihan ini menghasilkan keuntungan bersih Rp 0.875 (total pengembalian Rp 1.88). Manajemen langsung menyetujui program sertifikasi lanjutan untuk seluruh 80 kepala regu di pabrik cabang lainnya.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Lembar Rincian Biaya Penuh Pelatihan (Fully Loaded Cost Worksheet) lengkap dengan bukti pengeluaran akuntansi.
* Lembar Kerja Konversi Nilai Finansial (Data Conversion Worksheet) dan bukti data operasional pabrik/perusahaan.
* Laporan Hasil Analisis ROTI Level 6 Jack Phillips yang memuat lembar wawancara faktor isolasi dan estimasi keyakinan.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor Level 6 akan menguji dengan keras: 'Apakah Anda memasukkan gaji peserta saat pelatihan ke dalam biaya?' Jika Anda hanya menghitung biaya konsumsi dan honor trainer tanpa memperhitungkan opportunity cost / gaji peserta, perhitungan biaya Anda dianggap tidak valid menurut standar Jack Phillips!`
      }
    ]
  },
  {
    id: 'MAT-04',
    kelasId: 'KLS-108',
    kelasTitle: 'Certified Senior Trainer BNSP (Level 5) - 17 Unit SKKNI',
    codeUnit: 'SKKNI 333-2020 L5',
    title: 'Buku Kerja Lengkap 17 Unit SKKNI Certified Senior Trainer Level 5.pdf',
    description: 'Panduan teknis, bukti portofolio, dan instrumen asesmen lengkap 17 Unit SKKNI Skema Certified Senior Trainer BNSP Level 5.',
    fileType: 'pdf',
    fileSize: '9.8 MB',
    uploadedAt: '2026-08-05',
    isDigitalModule: true,
    videoId: 'VID-10',
    videoTitle: 'Video Pembelajaran: Perancangan Program Pelatihan Kerja & Metodologi Senior Trainer',
    videoDuration: '30:45',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop&q=80',
    completed: true,
    chapters: [
      {
        id: 'IS-CH-1',
        title: 'Unit 1 (N.78SPS02.010.2): Menentukan Kebutuhan Pelatihan Individu',
        jp: 4,
        competenceIndicator: 'Mampu menganalisis profil kompetensi personal, mengidentifikasi kesenjangan skill individu asesi, dan merumuskan sasaran belajar mandiri (Individual Learning Plan)',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Penentuan Kebutuhan Pelatihan Individu (Individual TNA) berfokus pada asesi secara personal. Setiap peserta pelatihan orang dewasa (andragogi) memiliki riwayat pengalaman kerja (prior learning), gaya belajar, dan ritme penyerapan yang berbeda-beda.
Pendekatan Recognition of Prior Learning (RPL):
Sebelum menyusun rencana belajar personal, Senior Trainer mengidentifikasi bukti pengalaman kerja lampau asesi (portofolio sertifikat, sampel produk, job description). Gap kompetensi dihitung per Elemen & KUK:
Gap Individu = KUK Standar SKKNI - Bukti Kompetensi yang Telah Dimiliki (Portofolio VAT-M).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Asesmen Mandiri / Self-Assessment): Berikan formulir APL-02 kepada calon peserta untuk menilai keyakinan kompetensinya (K/BK).
2. Langkah 2 (Wawancara Eksplorasi Portofolio): Klarifikasi bukti fisik yang dilampirkan peserta untuk memastikan keaslian (Authenticity) dan keterbaruan (Currency < 3 tahun).
3. Langkah 3 (Pemetaan Area Lemah): Identifikasi KUK spesifik di mana peserta belum memiliki bukti valid atau belum percaya diri.
4. Langkah 4 (Penyusunan Individual Learning Plan / ILP): Rancang target sesi khusus, latihan mandiri di LMS, dan modul pengayaan yang disesuaikan.
5. Langkah 5 (Persetujuan Kontrak Belajar): Sepakati target capaian dan jadwal evaluasi berkala bersama peserta secara tertulis.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Bimbingan Portofolio Asesi Dra. Endang Herawati, M.Si.:
Ibu Endang memiliki pengalaman 12 tahun mengajar di lembaga diklat ASN, namun belum pernah menyusun dokumen RPP berbasis 4 langkah instruksional SKKNI dan belum menguasai pembuatan media kuis daring interaktif.
Tindakan Nyata Senior Trainer:
1. Melakukan audit berkas portofolio: Bukti surat tugas dan materi paparan dinas dinyatakan valid untuk KUK komunikasi dan penguasaan materi teknis.
2. Dibuatkan Individual Learning Plan berfokus pada 2 gap utama: (a) Penyusunan draf RPP 14 sesi berbasis KUK Permenaker, dan (b) Praktik pembuatan kuis formatif di platform LMS.
3. Diberikan bimbingan privat 2 sesi @ 90 menit dengan template kerja terstruktur.
Hasil Terukur:
Dalam 4 hari, Ibu Endang berhasil menuntaskan seluruh 17 berkas portofolio mandiri dengan kualitas sangat rapi, dan dinyatakan Kompeten (K) secara meyakinkan oleh Asesor BNSP tanpa catatan perbaikan.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Formulir Asesmen Kebutuhan Pelatihan Individu (Individual TNA Form).
* Rencana Pembelajaran Individual (Individual Learning Plan - ILP) yang disahkan Senior Trainer.
* Rekapitulasi hasil asesmen mandiri (Self-Assessment Checklist) asesi.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan memeriksa apakah rencana belajar benar-benar dipersonalisasi! Jangan menyerahkan satu dokumen seragam untuk seluruh peserta kelas. Tunjukkan catatan gap personal yang unik untuk setiap asesi.`
      },
      {
        id: 'IS-CH-2',
        title: 'Unit 2 (Nomor 78SPS02.015.1): Merancang Strategi Pembelajaran',
        jp: 4,
        competenceIndicator: 'Mampu merumuskan pendekatan andragogi, alur pembelajaran sekuensial, dan proporsi jam teori-praktik terintegrasi',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Merancang Strategi Pembelajaran vokasi adalah seni mengorkestrasi seluruh sumber daya instruksional (waktu, media, instruktur, lingkungan kelas/bengkel) agar proses belajar mengalir logis dari yang sederhana menuju yang kompleks (Simple to Complex), dan dari yang konkret menuju yang abstrak.
Komponen Strategi Pembelajaran SKKNI:
1. Tahap Pendahuluan (Opening): Membangun kesiapan mental, apersepsi keterkaitan materi, dan motivasi kerja (10-15% waktu).
2. Tahap Penyajian (Presentation): Demonstrasi instruktur dan penjelasan konsep kunci (25-30% waktu).
3. Tahap Aplikasi (Application / Hands-on): Latihan terbimbing dan mandiri peserta di bengkel/LMS (45-55% waktu).
4. Tahap Evaluasi & Penguatan (Evaluation & Closure): Kuis formatif, feedback korektif, dan ringkasan (10-15% waktu).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Analisis Karakteristik Materi): Klasifikasikan materi ke dalam ranah Kognitif (Pengetahuan), Psikomotorik (Keterampilan), atau Afektif (Sikap Kerja).
2. Langkah 2 (Penentuan Rasio Teori vs Praktik): Terapkan rasio baku vokasi: minimal 70% praktik dan maksimal 30% teori.
3. Langkah 3 (Pemilihan Model Pembelajaran): Terapkan Project-Based Learning (PjBL), Problem-Based Learning (PBL), atau Four-Step Instruction Method.
4. Langkah 4 (Pengalokasian Waktu & Media): Petakan media peraga, modul digital, dan lembar kerja (Jobsheet) ke dalam tiap jam pelajaran (JP).
5. Langkah 5 (Dokumentasi Dokumen Strategi Pembelajaran): Susun dokumen formal yang diverifikasi oleh Koordinator Kurikulum LPK.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelatihan Desain Grafis & Pembuatan Modul Digital (20 Guru Vokasi):
Guru-guru vokasi sering mengeluhkan siswa cepat mengantuk saat diajarkan materi teori desain selama 2 jam berturut-turut di depan proyektor.
Tindakan Nyata Senior Trainer:
Mengubah strategi ceramah pasif menjadi model "Micro-Demonstration & Real-Project Sprint":
- 10 menit: Trainer mendemonstrasikan 1 trik tipografi dan layout majalah di layar utama.
- 20 menit: Seluruh guru langsung mempraktikkan trik tersebut pada laptop masing-masing untuk membuat 1 halaman modul ajar sekolahnya.
- 10 menit: Galeri walk & peer critique pada layar proyektor kelas.
Hasil Terukur:
Tingkat retensi pemahaman meningkat drastis. Seluruh 20 guru berhasil menyelesaikan 1 modul digital siap terbit 12 halaman dalam 3 hari pelatihan, dan 100% siswa di sekolah mereka melaporkan materi menjadi 4 kali lebih menarik.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Strategi Pembelajaran Resmi (Learning Strategy Plan) bertandatangan Pimpinan LPK.
* Matriks Keselarasan Tujuan Belajar, Model Instruksional, dan Alokasi Jam Pembelajaran.
* Lembar Review Keterlaksanaan Strategi Pembelajaran di ruang kelas/bengkel.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan rasio praktik minimal 70%! Asesor BNSP akan langsung menggugurkan portofolio strategi jika porsi teori melebihi porsi aktivitas praktik peserta.`
      },
      {
        id: 'IS-CH-3',
        title: 'Unit 3 (N.78SPS02.017.2): Merancang Pembelajaran yang Inovatif untuk Suatu Program Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu mengintegrasikan gamifikasi, simulasi kasus berbasis AI, dan teknologi interaktif dalam kurikulum pelatihan',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pembelajaran inovatif dalam pelatihan kerja menolak kebosanan metode konvensional (ceramah satu arah). Senior Trainer dituntut memanfaatkan inovasi pedagogi modern, seperti:
1. Gamifikasi (Gamification): Pemanfaatan papan skor, lencana (badges), dan kuis tantangan real-time (Kahoot/Quizizz) untuk memicu kompetisi positif.
2. AI-Assisted Mentoring: Integrasi asisten AI cerdas pada modul reader untuk memberikan asistensi belajar 24/7 dan simulasi tanya jawab asesor.
3. Simulasi Interaktif & Virtual Lab: Latihan skenario darurat atau negosiasi bisnis tanpa risiko kerugian material di dunia nyata.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Identifikasi Titik Jenuh Konvensional): Analisis topik mana yang paling sering membuat peserta bosan atau kesulitan memahami.
2. Langkah 2 (Pemilihan Elemen Inovasi yang Relevan): Pilih teknologi atau metode kreatif yang secara langsung menyelesaikan kendala tersebut.
3. Langkah 3 (Perancangan Skenario Gamifikasi & Simulasi): Rancang alur permainan peran (Roleplay), aturan main, dan sistem penghargaan (reward system).
4. Langkah 4 (Integrasi Tool Digital): Sematkan fitur interaktif (misal: tombol AI Mentor per bab, kuis live interaktif) ke dalam modul digital LMS.
5. Langkah 5 (Uji Coba & Refleksi Dampak): Ukur keterlibatan peserta (Engagement Rate) dan peningkatan nilai belajar pasca penerapan inovasi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelatihan Manajemen Risiko BNSP (Skema CRMO/CGRA):
Materi identifikasi risiko dan matriks probabilitas-dampak sering dianggap kering, teoritis, dan membosankan oleh para manajer senior.
Tindakan Nyata Senior Trainer:
Merancang inovasi pembelajaran "The Risk War Room Simulation":
Peserta dibagi menjadi 4 tim Direksi Bank yang menghadapi krisis simulasi kebocoran data siber secara mendadak. Setiap tim diberi waktu 25 menit untuk mengambil keputusan mitigasi risiko darurat, sementara AI Bot mensimulasikan reaksi pasar saham dan media massa secara langsung di layar besar.
Hasil Terukur:
Keterlibatan kelas mencapai 100%, suasana sangat dinamis dan berenergi tinggi. Pemahaman peserta terhadap penanganan krisis melonjak dari 55% menjadi 94% pada post-test kasus, dan metodologi ini dinobatkan sebagai Inovasi Pembelajaran Terbaik di forum asosiasi trainer nasional.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Rancangan Pembelajaran Inovatif (Innovative Learning Design Blueprint).
* Skenario Panduan Permainan / Simulasi Kasus (Roleplay & Game Guidelines).
* Dokumentasi foto/video pelaksanaan aktivitas pembelajaran inovatif beserta kuesioner respon peserta.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Inovasi bukan sekadar 'pakai aplikasi canggih'! Asesor akan bertanya: 'Apa nilai tambah andragogi dari inovasi ini dibandingkan metode biasa?' Anda wajib membuktikan bahwa inovasi tersebut mempercepat asesi mencapai kompetensi KUK.`
      },
      {
        id: 'IS-CH-4',
        title: 'Unit 4 (Nomor 78SPS02.018.1): Merancang Konten e-Learning',
        jp: 4,
        competenceIndicator: 'Mampu menyusun Storyboard multimedia, bite-sized learning modules, dan infografis interaktif untuk LMS',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Merancang konten e-Learning menuntut pemahaman prinsip Cognitive Load Theory (Sweller) dan Multimedia Learning (Mayer). Materi digital tidak boleh sekadar memindahkan buku teks PDF tebal ke layar laptop. Konten wajib dipecah menjadi unit-unit mikro pembelajaran (Micro-learning / Bite-sized) berdurasi 3-7 menit yang mudah dicerna peserta di sela kesibukan kerja.
Komponen Baku Storyboard Modul e-Learning:
- Slide ID & Judul Unit.
- Teks Narasi Audio (Voice Over Script).
- Elemen Visual On-Screen (Infografis, animasi gerak, tangkapan layar perangkat lunak).
- Elemen Interaktivitas (Tombol klik untuk buka penjelasan, pop-up kuis cek pemahaman).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Pemetaan Unit ke Micro-Modules): Pecah 1 unit kompetensi menjadi 3-5 topik mikro yang mandiri.
2. Langkah 2 (Penyusunan Naskah Storyboard): Tuliskan narasi audio dan deskripsi visual secara berdampingan pada lembar storyboard dua kolom.
3. Langkah 3 (Produksi Aset Visual & Grafis): Desain ikon visual, infografis alur SOP, dan bagan hierarki dengan palet warna kontras dan profesional.
4. Langkah 4 (Penyusunan Kuis Formatif Interaktif): Sisipkan 2-3 pertanyaan pemahaman di akhir setiap modul mikro untuk memverifikasi kelulusan bab.
5. Langkah 5 (Packaging & Upload LMS): Pastikan modul diformat responsif (Mobile & Desktop) dan dipasang pada reader interaktif sistem portal LPK.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Digitalisasi Modul "Standar K3 di Bengkel Otomotif":
Sebelumnya modul K3 berupa dokumen PDF 85 halaman tanpa gambar, sehingga 78% siswa hanya mengunduh file tanpa pernah membaca tuntas.
Tindakan Nyata Senior Trainer:
Mengubah dokumen teks menjadi 6 modul mikro interaktif di LMS Portal Sukses Reputasi:
- Disertai infografis 3D letak tabung APAR dan jalur evakuasi bengkel.
- Animasi interaktif cara pemakaian APD helm dan kacamata las.
- Kuis interaktif visual "Temukan 5 Potensi Bahaya pada Gambar Bengkel Ini" yang wajib dijawab benar sebelum tombol bab berikutnya terbuka.
Hasil Terukur:
Tingkat penyelesaian modul digital oleh siswa meningkat menjadi 97.2%. Skor rata-rata keselamatan kerja saat praktik langsung di bengkel naik dari 68 menjadi 94, dengan angka kecelakaan nihil (Zero Accident) selama 1 tahun penuh.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Storyboard e-Learning Lengkap (format dua kolom narasi visual).
* Sampel Aset Konten Multimedia (Infografis resolusi tinggi, modul PDF interaktif terstruktur, atau tautan modul daring).
* Instrumen Kuis Formatif Digital beserta kunci jawaban dan rubrik penilaian.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan memeriksa kelengkapan Storyboard! Pastikan lembar storyboard Anda memuat instruksi teknis yang jelas bagi programmer/animator multimedia, bukan hanya ringkasan materi.`
      },
      {
        id: 'IS-CH-5',
        title: 'Unit 5 (Nomor 78SPS02.023.1): Berbicara Program Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu mempresentasikan program pelatihan secara meyakinkan di depan publik dan pimpinan institusi',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Keahlian berbicara di depan publik (Public Speaking & Advocacy) adalah senjata utama Senior Trainer untuk meyakinkan calon peserta, pimpinan lembaga, dan mitra kerja. Kemampuan ini mencakup artikulasi vokal, penguasaan panggung, serta struktur penyampaian pesan yang sistematis menggunakan teknik AIDA (Attention, Interest, Desire, Action).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Kenali audiens dan tetapkan tujuan komunikasi spesifik.
2. Langkah 2: Susun naskah pembicaraan dengan struktur: Pembuka memikat -> Inti materi terstruktur -> Penutup berdampak.
3. Langkah 3: Lakukan latihan olah vokal, tempo pernapasan diafragma, dan artikulasi kata.
4. Langkah 4: Bangun kontak mata merata dan gunakan gerakan tangan terbuka yang natural.
5. Langkah 5: Tangani sesi tanya jawab dengan percaya diri dan sikap profesional.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Sosialisasi Skema Sertifikasi Level 5 ke 40 Instruktur BLK:
Senior Trainer menyampaikan sosialisasi skema 17 Unit SKKNI No. 333/2020. Dengan pembukaan kisah nyata alumni yang berhasil naik jenjang karier dan demonstrasi modul digital ajar, 38 dari 40 instruktur langsung mendaftarkan diri pada batch pembekalan perdana.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Rekaman video presentasi berbicara program pelatihan (durasi 10-15 menit).
* Naskah pidato/presentasi (Cue Cards) dan lembar slide materi pendukung.
* Lembar evaluasi unjuk kerja berbicara dari rekan sejawat atau atasan.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Perhatikan bahasa tubuh dan kontak mata! Jangan terpaku membaca catatan atau menghadap layar proyektor saat berbicara.`
      },
      {
        id: 'IS-CH-6',
        title: 'Unit 6 (Nomor 78SPS02.030.1): Mem fasilitasi e-Learning',
        jp: 4,
        competenceIndicator: 'Mampu memandu proses andragogi digital dan ruang kelas virtual secara interaktif',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Memfasilitasi pembelajaran daring menuntut kemampuan mengelola ruang belajar maya (Virtual Classroom) agar peserta tetap fokus, termotivasi, dan aktif berkolaborasi meskipun terpisah jarak fisik.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Periksa kesiapan audio, kamera, koneksi internet, dan ruang kelas virtual 15 menit sebelum sesi dimulai.
2. Langkah 2: Buka kelas dengan orientasi sasaran belajar dan aturan etika kelas virtual (Netiquette).
3. Langkah 3: Gunakan fitur interaktif: polling cepat, whiteboard kolaboratif, dan pembagian ruang diskusi (Breakout Rooms).
4. Langkah 4: Berikan apresiasi terhadap setiap peserta yang merespons atau bertanya.
5. Langkah 5: Tutup kelas dengan rangkuman poin kunci dan instruksi penugasan di LMS.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Bimbingan Daring Portofolio Skema Certified Senior Trainer:
Fasilitator memandu 15 calon asesi membedah KUK Unit 11 RPP melalui sesi Zoom interaktif. Dengan memanfaatkan fitur share screen dan annotasi bersama pada template RPP, seluruh peserta mampu memperbaiki draf RPP-nya dalam waktu 90 menit.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Log rekaman sesi web seminar dan tangkapan layar antarmuka interaktif kelas.
* Tangkapan layar thread forum diskusi LMS yang aktif dengan balasan fasilitator.
* Laporan kehadiran peserta dan rekapitulasi keaktifan kelas virtual.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Tunjukkan bukti interaksi dua arah! Asesor ingin melihat bagaimana Anda mengatasi peserta yang pasif di ruang kelas daring.`
      },
      {
        id: 'IS-CH-7',
        title: 'Unit 7 (Nomor 78SPS02.035.1): Penerapan K3 di Lembaga Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu mengidentifikasi potensi bahaya kerja, memastikan kepatuhan APD, dan menjalankan SOP tanggap darurat di TUK',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Penerapan Keselamatan dan Kesehatan Kerja (K3) di Lembaga Pelatihan Kerja berlandaskan UU No. 1 Tahun 1970 dan PP No. 50 Tahun 2012 tentang Sistem Manajemen K3 (SMK3). Senior Trainer bertanggung jawab penuh terhadap keselamatan fisik asesi di ruang teori, laboratorium komputer, dan bengkel praktik.
Hierarki Pengendalian Risiko K3 (Hierarchy of Controls):
1. Eliminasi (Menghilangkan sumber bahaya).
2. Substitusi (Mengganti alat/bahan berbahaya dengan yang lebih aman).
3. Rekayasa Teknis (Engineering Controls: memasang pelindung mesin/ventilasi).
4. Pengendalian Administratif (SOP K3, rambu peringatan, pembatasan jam kerja).
5. Alat Pelindung Diri / APD (Helm, kacamata safety, masker, sarung tangan, sepatu safety).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Inspeksi Pra-Pelatihan / Safety Walk): Periksa kondisi kabel listrik, ketersediaan tabung APAR bertekanan normal, dan kebersihan lantai dari tumpahan minyak/air.
2. Langkah 2 (Safety Induction / Safety Talk): Luangkan waktu 5 menit di awal setiap sesi pelatihan untuk menjelaskan lokasi pintu darurat, titik kumpul (assembly point), dan letak kotak P3K.
3. Langkah 3 (Pemeriksaan Kepatuhan APD): Larang peserta memulai praktik jika belum mengenakan APD standar lengkap.
4. Langkah 4 (Pengawasan Selama Praktik): Hentikan aktivitas praktik seketika (Stop Work Authority) jika terlihat tindakan tidak aman (Unsafe Action) atau kondisi tidak aman (Unsafe Condition).
5. Langkah 5 (Tata Graha 5R/5S Pasca Praktik): Wajibkan peserta membersihkan area kerja (Ringkas, Rapi, Resik, Rawat, Rajin) sebelum meninggalkan bengkel.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelaksanaan Uji Praktik di Laboratorium Komputer & Bengkel Elektronika LPK MSR:
Saat sesi micro-teaching praktikum instalasi jaringan, ditemukan kabel ekstensi daya yang terkelupas isolatornya tergeletak di jalur lalu lalang peserta, berpotensi menimbulkan bahaya tersengat listrik (electrical hazard).
Tindakan Nyata Senior Trainer:
1. Memerintahkan penghentian sementara dan mematikan aliran listrik dari panel sekring MCB.
2. Mengganti kabel rusak dengan kabel standar industri (berpelindung fleksibel) dan memasang cable protector (duck tape lantai) agar tidak tersandung.
3. Mencatat temuan pada Formulir Hazard Report K3 dan memperbarui SOP pemeriksaan harian laboratorium.
Hasil Terukur:
Ruang kelas dan laboratorium TUK LPK MSR berhasil mempertahankan rekor Nihil Kecelakaan Kerja (Zero Accident) selama 3 tahun berturut-turut, serta mendapatkan predikat A pada Audit Kepatuhan K3 Disnakertrans.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Identifikasi Bahaya, Penilaian Risiko, dan Pengendaliannya (IBPPR / HIRADC) lingkungan pelatihan.
* Formulir Checklist Inspeksi Keselamatan Kerja Harian di ruang kelas/laboratorium.
* Dokumentasi Denah Jalur Evakuasi dan Bukti Briefing Safety Talk sebelum praktik.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menanyakan: 'Apa tindakan pertama Anda jika melihat peserta praktik tidak mengenakan kacamata pelindung?' Jawaban tegas: Hentikan aktivitas seketika dan tegur secara edukatif sesuai SOP K3!`
      },
      {
        id: 'IS-CH-8',
        title: 'Unit 8 (Nomor 78SPS02.038.1): Mengelola Pemenuhan Persyaratan Bahasa, Literasi, dan Berhitung dalam Proses Pembelajaran',
        jp: 4,
        competenceIndicator: 'Mampu mengidentifikasi kesenjangan literasi teknis/bahasa asing dan mengintegrasikan bimbingan numerasi kontekstual pada tugas praktikum',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Banyak peserta pelatihan vokasi yang memiliki kecerdasan kinestetik tinggi namun mengalami kendala dalam Bahasa, Literasi, dan Numerasi (Language, Literacy, and Numeracy - LLN). Sebagai contoh, kesulitan memahami buku manual berbahasa Inggris, istilah teknis asing (misal: 'bandwidth', 'baud rate', 'tolerance limits'), atau kebingungan melakukan kalkulasi persentase dan desimal saat praktik.
Prinsip Integrasi LLN:
LLN diajarkan bukan sebagai mata pelajaran terpisah yang membebani, melainkan diintegrasikan secara organik (embedded) ke dalam konteks pekerjaan praktikum nyata.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Asesmen Diagnostik Awal LLN): Selenggarakan tes singkat 10 soal untuk memetakan pemahaman kosakata teknis dasar dan kalkulasi pecahan/persen.
2. Langkah 2 (Penyusunan Glosarium Istilah Teknis): Buat lembar glosarium kosakata industri yang dilengkapi padanan bahasa Indonesia dan ilustrasi visual.
3. Langkah 3 (Pemberian Alat Bantu Visual & Kalkulator): Sediakan tabel konversi satuan ukuran dan lembar contekan rumus (cheat-sheet) di meja praktikum.
4. Langkah 4 (Pendampingan Sebaya / Peer Tutoring): Pasangkan peserta yang mahir numerasi dengan peserta yang membutuhkan bimbingan kalkulasi.
5. Langkah 5 (Evaluasi Kemajuan): Pantau peningkatan akurasi pembacaan alat ukur dan penulisan laporan teknis asesi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelatihan Akuntansi Digital UMKM (30 Pelaku Usaha Mikro):
Sebanyak 18 ibu-ibu pelaku UMKM kuliner mengaku takut belajar aplikasi pembukuan digital karena merasa 'lemah matematika' dan bingung dengan istilah 'Debit/Kredit' dan 'Depresiasi Aset'.
Tindakan Nyata Senior Trainer:
1. Menyusun buku panduan saku bergambar yang menerjemahkan istilah akuntansi ke bahasa sehari-hari pasar: 'Debit = Uang Masuk', 'Kredit = Uang Keluar', 'Depresiasi = Penyusutan Nilai Gerobak/Wajan'.
2. Mengintegrasikan rumus otomatis pada modul digital LMS: peserta cukup memasukkan harga beli dan umur ekonomis alat, sistem langsung menghitung penyusutan bulanan.
Hasil Terukur:
Kecemasan peserta terhadap angka hilang sepenuhnya. Seluruh 30 peserta berhasil menyusun Laporan Laba Rugi dan Neraca Keuangan perdana usaha mereka secara mandiri dalam waktu 6 jam pelatihan.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Hasil Asesmen Diagnostik Awal Kebutuhan LLN peserta.
* Dokumen Glosarium Istilah Teknis dan Lembar Bantuan Kalkulasi Terintegrasi pada modul ajar.
* Bukti lembar kerja peserta yang menunjukkan perbaikan pemahaman numerasi/istilah teknis.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menguji: 'Bagaimana Anda memastikan peserta yang kesulitan membaca manual berbahasa Inggris tetap dapat mengoperasikan alat dengan aman?' Tunjukkan lembar SOP visual ber-diagram!`
      },
      {
        id: 'IS-CH-9',
        title: 'Unit 9 (N.78SPS02.009.2): Menentukan Kebutuhan Pelatihan Mikro',
        jp: 4,
        competenceIndicator: 'Mampu menganalisis kesenjangan kompetensi unit kerja dan menyusun usulan program pelatihan terukur',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Menentukan Kebutuhan Pelatihan Mikro pada tingkat Senior Trainer berfokus pada analisis kebutuhan fungsional divisi atau kelompok kerja tertentu di perusahaan rekanan atau unit pelatihan daerah.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Kumpulkan data kinerja divisi melalui telaah KPI dan wawancara supervisor.
2. Langkah 2: Lakukan perbandingan standar unjuk kerja jabatan dengan realisasi capaian tim.
3. Langkah 3: Petakan jenis gap (pengetahuan prosedur, keterampilan teknis, atau motivasi kerja).
4. Langkah 4: Rumuskan usulan intervensi pelatihan mikro beserta rancangan durasi JP dan sasaran hasil.
5. Langkah 5: Paparkan proposal TNA kepada manajemen unit kerja untuk disetujui.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Analisis Gap Petugas Layanan Samsat Digital:
Senior Trainer memetakan 20 petugas customer service yang sering menerima komplain antrean lambat. Ditemukan gap keterampilan pengetikan data identitas secara cepat. Dirancang program micro-training "Akurasi Input Data 10 Jari & Verifikasi Dokumen Instan" selama 12 JP yang memangkas waktu layanan per warga dari 7 menit menjadi 2.5 menit.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Laporan TNA Mikro Unit Kerja resmi.
* Rekapitulasi instrumen wawancara supervisor dan matriks gap kompetensi tim.
* Surat Rekomendasi Program Pelatihan yang disahkan pimpinan instansi.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan rekomendasi pelatihan Anda terhubung langsung dengan solusi masalah operasional di unit kerja tersebut!`
      },
      {
        id: 'IS-CH-10',
        title: 'Unit 10 (Nomor 78SPS02.012.2): Menyusun Program Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu merumuskan kurikulum berbasis SKKNI, silabus pembelajaran, kualifikasi instruktur, dan sarana prasarana pelatihan',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Penyusunan Program Pelatihan Kerja (Kurikulum & Silabus) merupakan cetak biru resmi yang menentukan legalitas dan akreditasi suatu pelatihan kerja di LPK sesuai Permenaker No. 2 Tahun 2016. Program pelatihan berbasis kompetensi (PBK) berorientasi pada pencapaian KUK standar nasional, bukan sekadar penyelesaian buku paket.
Komponen Wajib Dokumen Program Pelatihan Kerja:
1. Informasi Umum: Nama Program, Kode Program, Jenjang Kualifikasi KKNI, Persyaratan Peserta, Durasi Total JP.
2. Kurikulum: Daftar Unit Kompetensi (Kelompok Unit Inti, Unit Umum, dan Unit Pilihan) beserta rincian JP Teori dan Praktik.
3. Silabus Pelatihan: Penjabaran setiap unit menjadi Elemen, KUK, Indikator Unjuk Kerja (IUK), Materi Pelatihan, Metode, Waktu, dan Media.
4. Spesifikasi Sarana dan Prasarana TUK: Rasio mesin/komputer terhadap jumlah peserta (ideal 1:1).
5. Persyaratan Instruktur: Pendidikan formal minimal, sertifikat kompetensi metodologi BNSP, dan pengalaman teknis kejuruan.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Analisis SKKNI Acuan): Unduh SKKNI mutakhir yang telah disahkan Menaker dan pelajari seluruh unit kompetensi terkait.
2. Langkah 2 (Penentuan Kelompok Unit & Alokasi JP): Tetapkan jam pelatihan (1 JP = 45 menit) dengan proporsi minimal 70% praktik.
3. Langkah 3 (Perumusan Indikator Unjuk Kerja / IUK): Rumuskan IUK dalam 3 aspek: Kognitif (Pengetahuan), Psikomotorik (Keterampilan), dan Afektif (Sikap Kerja).
4. Langkah 4 (Penyusunan Daftar Sarana/Peralatan): Susun spesifikasi teknis peralatan minimal yang wajib ada di bengkel TUK.
5. Langkah 5 (Verifikasi & Pengesahan Dokumen): Ajukan dokumen program pelatihan ke Direktur LPK untuk disahkan secara legal.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Penyusunan Program Pelatihan "Certified Senior Trainer BNSP Level 5" (Durasi 60 JP):
Senior Trainer menyusun dokumen program pelatihan 17 Unit SKKNI No. 333/2020 untuk pengajuan akreditasi LPK ke KA-LPK (Komite Akreditasi Lembaga Pelatihan Kerja).
Tindakan Nyata:
Menyusun silabus lengkap dengan rincian:
- Teori: 18 JP (30%).
- Praktik: 42 JP (70%), mencakup praktik micro-teaching, penyusunan RPP mandiri, dan simulasi asesmen.
- Sarana TUK: Ruang smart classroom, koneksi fiber optik 100 Mbps, akun LMS aktif, smart TV 65 inci, dan perlengkapan simulasi K3.
Hasil Terukur:
Dokumen program pelatihan dinyatakan memenuhi syarat tanpa catatan revisi (Zero Non-Conformity) oleh tim asesor KA-LPK, menghasilkan diterbitkannya Sertifikat Akreditasi Resmi LPK dengan nilai A (Unggul).

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Lengkap Program Pelatihan Kerja (Format Standar Kemnaker) bertandatangan Pimpinan LPK.
* Berkas Matriks Silabus Pembelajaran Berbasis Kompetensi (PBK) untuk seluruh unit skema.
* Daftar Peralatan dan Bahan Pelatihan Kerja beserta rasio ketersediaan per peserta.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Periksa konsistensi rumus JP! Total JP pada Silabus harus sama persis dengan total JP pada Kurikulum dan Cover Program. Inkonsistensi angka JP adalah kesalahan paling fatal yang sering ditemukan asesor.`
      },
      {
        id: 'IS-CH-11',
        title: 'Unit 11 (N.78SPS02.019.2): Merencanakan Penyajian Materi Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menyusun Lesson Plan (Rencana Pelaksanaan Pembelajaran - RPP) berbasis 4 langkah instruksional dan alat bantu ajar interaktif',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Rencana Pelaksanaan Pembelajaran (RPP / Lesson Plan) adalah panduan operasional sesi per sesi seorang trainer di ruang kelas. Lesson plan yang baik ibarat partitur musik bagi seorang konduktor orkestra: mengatur alokasi menit demi menit secara presisi, urutan aktivitas, dan interaksi peserta.
Struktur Baku 4 Langkah Instruksional (The 4-Step Method):
1. Pendahuluan (Preparation / 10-15% waktu): Mengucap salam, presensi, safety talk K3, apersepsi, dan menyampaikan tujuan belajar.
2. Penyajian (Presentation / 25-30% waktu): Trainer mendemonstrasikan keterampilan kerja langkah demi langkah sambil menjelaskan alasan di balik setiap langkah.
3. Aplikasi (Application / 45-50% waktu): Peserta mempraktikkan keterampilan kerja secara mandiri di bawah observasi trainer.
4. Evaluasi (Evaluation / 10% waktu): Pemberian kuis formatif/lembar cek unjuk kerja, rangkuman, dan pemberitahuan sesi berikutnya.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Identifikasi Kode & Judul Unit): Cantumkan identitas unit SKKNI dan judul materi spesifik sesi tersebut.
2. Langkah 2 (Perumusan Tujuan Instruksional Khusus - TIK): Rumuskan tujuan dengan format ABCD (Audience, Behavior, Condition, Degree).
   Contoh: "Setelah mengikuti sesi ini, peserta (A) mampu mengoperasikan mikrometer sekrup (B) di bengkel kerja (C) dengan ketelitian 0.01 mm sesuai SOP (D)."
3. Langkah 3 (Penyusunan Rincian Waktu Sesi): Bagi total waktu 45 menit (1 JP) ke dalam alokasi menit yang ketat pada 4 langkah instruksional.
4. Langkah 4 (Penetapan Alat Bantu Mengajar / Media): Rincikan slide proyektor, papan tulis, sampel benda kerja fisik, dan Jobsheet.
5. Langkah 5 (Penyusunan Soal Evaluasi Sesi): Siapkan 2-3 pertanyaan uji pemahaman lisan atau tertulis di akhir sesi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelaksanaan Uji Micro-Teaching Asesi BNSP:
Seorang asesi Senior Trainer tampil di hadapan 2 Asesor BNSP untuk mempraktikkan pengajaran 20 menit pada topik "Teknik Pengemasan Vakum Produk Olahan Pangan UMKM".
Tindakan Nyata Asesi:
Mengikuti RPP presisi:
- Menit 0-3 (Pendahuluan): Menjelaskan bahaya bakteri anaerob jika kemasan bocor (Hook), menyampaikan tujuan, dan instruksi K3 mesin pemanas.
- Menit 4-9 (Penyajian): Mendemonstrasikan pengaturan suhu heater 160°C dan waktu hisap vakum 15 detik pada mesin fisik.
- Menit 10-16 (Aplikasi): Menunjuk seorang peserta simulasi untuk melakukan pengemasan vakum sendiri sambil dikoreksi posisinya.
- Menit 17-20 (Evaluasi): Memberikan kuis lisan cepat, memeriksa hasil las kemasan, dan menutup kelas tepat pada menit ke-20:00.
Hasil Terukur:
Asesor BNSP memberikan nilai A+ pada lembar observasi unjuk kerja karena manajemen waktu sempurna, alur 4 langkah instruksional sangat jelas, dan asesi dinyatakan Kompeten seketika.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas RPP / Lesson Plan Lengkap (Format Resmi SKKNI No. 333/2020) berdurasi 1-2 sesi.
* Lembar Alat Bantu Mengajar (Media Presentation Slides & Jobsheet Peserta).
* Lembar Evaluasi formatif sesi beserta rubrik penskoran unjuk kerja.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Waktu adalah aspek kritis! Saat micro-teaching, jika waktu Anda habis sebelum tahap Aplikasi atau Evaluasi, Anda berisiko dinilai Belum Kompeten. Latihlah timer di jam tangan Anda agar pas selesai di menit ke-20!`
      },
      {
        id: 'IS-CH-12',
        title: 'Unit 12 (N.78SPS02.020.2): Menyusun Modul Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menyusun 3 pilar modul pelatihan vokasi: Buku Informasi (Teori), Buku Kerja (Jobsheet), dan Buku Penilaian (Rubrik Asesmen)',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Modul Pelatihan Kerja berbasis SKKNI terdiri dari 3 buku yang saling terintegrasi (Tiga Serangkai Modul Vokasi):
1. Buku Informasi (Information Book): Memuat seluruh teori keilmuan, konsep dasar, regulasi, dan referensi pengetahuan yang dibutuhkan untuk mencapai KUK.
2. Buku Kerja (Work Book / Jobsheet): Berisi tugas praktik mandiri, lembar instruksi kerja langkah demi langkah, dan lembar kerja peserta.
3. Buku Penilaian (Assessment Book): Memuat instrumen uji tertulis, panduan observasi praktik, kunci jawaban, dan rubrik penilaian kompetensi (K / BK).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Penyusunan Kerangka Buku Informasi): Strukturkan bab sesuai urutan Elemen Kompetensi pada unit SKKNI.
2. Langkah 2 (Penulisan Materi Berbobot & Bergambar): Sajikan teks yang lugas dengan visual diagram, SOP foto nyata, dan hindari plagiasi materi dari internet.
3. Langkah 3 (Perumusan Lembar Kerja Praktik / Buku Kerja): Rancang instruksi tugas yang menuntut unjuk kerja fisik nyata, sertakan standar waktu pengerjaan dan toleransi kesalahan.
4. Langkah 4 (Penyusunan Instrumen Penilaian / Buku Penilaian): Buat soal pilihan ganda, essay studi kasus, dan daftar cek observasi demonstrasi (Checklist MUK).
5. Langkah 5 (Uji Keterbacaan & Pengesahan Modul): Minta rekan trainer menelaah keterbacaan modul sebelum dicetak atau diterbitkan di e-reader LMS.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Penerbitan Modul Ajar Digital LPK MSR:
Senior Trainer menyusun Modul Ajar "Digital Marketing & E-Commerce UMKM (KBLI 47612)" yang diterbitkan resmi oleh unit penerbitan LPK.
Tindakan Nyata:
- Buku Informasi (45 halaman): Menjelaskan algoritma TikTok Shop, integrasi QRIS, dan formula copywriting Hook 3 detik.
- Buku Kerja (25 halaman): Lembar tugas mandiri mendaftar NIB di OSS, merancang video script 30 detik, dan mencetak QRIS merchant.
- Buku Penilaian (15 halaman): Berisi 30 soal CBT online, rubrik penilaian kualitas video, dan lembar cek portofolio penjualan.
Hasil Terukur:
Modul ini digunakan oleh 180 peserta di 3 angkatan pelatihan, dengan tingkat kepuasan materi mencapai 94.6% dan diadopsi menjadi bahan rujukan pelatihan kewirausahaan di tingkat kabupaten.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Bundel Lengkap Modul Pelatihan Kerja: Buku Informasi, Buku Kerja, dan Buku Penilaian yang disahkan LPK.
* Surat Pernyataan Keaslian Karya Tulis Modul (Bebas Plagiasi).
* Berita Acara Review Ahli Materi (Subject Matter Expert) terhadap substansi modul.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan keterkaitan antara Buku Informasi, Buku Kerja, dan Buku Penilaian! Tugas di Buku Kerja dan soal di Buku Penilaian HARUS bersumber langsung dari materi yang tertulis di Buku Informasi.`
      },
      {
        id: 'IS-CH-13',
        title: 'Unit 13 (N.78SPS02.028.2): Melaksanakan Pelatihan Tatap Muka (Face To Face)',
        jp: 4,
        competenceIndicator: 'Mampu mendemonstrasikan keterampilan kerja nyata, mengelola dinamika kelas luring, dan memberikan umpan balik korektif langsung',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pelatihan tatap muka (Face-to-Face Instruction) adalah panggung utama Senior Trainer dalam mendemonstrasikan keahlian psikomotorik secara presisi. Instruktur tidak hanya berbicara, melainkan menjadi panutan kerja (Role Model) dalam teknik pengerjaan, kedisiplinan APD, dan etika profesional.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Penataan Ruang Kelas & Ergonomi): Atur formasi meja (U-Shape atau Island) agar seluruh peserta memiliki pandangan bebas ke meja peraga instruktur.
2. Langkah 2 (Demonstrasi Instruktur / Show & Tell): Praktikkan keterampilan kerja dengan kecepatan normal, kemudian ulangi dengan kecepatan lambat sambil menyoroti aspek kritis keselamatan.
3. Langkah 3 (Latihan Terbimbing Peserta / Guided Practice): Dampingi peserta saat pertama kali mencoba dan koreksi kesalahan gerakan seketika (Immediate Correction).
4. Langkah 4 (Latihan Mandiri / Independent Practice): Berikan kesempatan peserta berlatih sendiri untuk membangun kecepatan dan rasa percaya diri.
5. Langkah 5 (Pemberian Umpan Balik Positif): Apresiasi keberhasilan peserta dan tunjukkan area yang masih perlu disempurnakan.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelatihan Praktik Pembukuan Pajak Usaha Vokasi:
Peserta sering keliru saat menghitung PPh Final 0.5% UMK pada pembukuan bulanan.
Tindakan Nyata Senior Trainer:
Trainer mendemonstrasikan langsung cara input data penjualan ke spreadsheet di layar sentuh interaktif, lalu meminta 3 peserta maju bergantian mempraktikkan koreksi data yang salah.
Hasil Terukur:
Seluruh 24 peserta kelas tatap muka berhasil menyelesaikan latihan rekonsiliasi pajak tanpa kesalahan kalkulasi dalam batas waktu 45 menit.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Rekaman video pelaksanaan micro-teaching tatap muka luring (durasi 15-20 menit).
* Daftar Hadir Peserta Kelas Tatap Muka resmi.
* Lembar Observasi Kinerja Instruktur yang dinilai oleh Asesor atau Instruktur Master.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Perhatikan posisi berdiri Anda saat demonstrasi! Jangan sampai tubuh Anda menghalangi pandangan peserta ke arah alat kerja atau papan tulis.`
      },
      {
        id: 'IS-CH-14',
        title: 'Unit 14 (N.78SPS02.029.2): Melaksanakan Pelatihan Jarak Jauh (Distance Learning)',
        jp: 4,
        competenceIndicator: 'Mampu memandu telekonferensi interaktif, mengelola breakout rooms, dan memantau tugas mandiri pada platform LMS',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pelatihan Jarak Jauh (Distance Learning / PJJ) vokasi memadukan pembelajaran daring sinkron (Zoom/Google Meet) dengan pembelajaran asinkron mandiri (LMS Portal Sukses Reputasi). Tantangan terbesar PJJ adalah menjaga agar peserta tidak mengalami keletihan layar (Zoom Fatigue) dan tetap aktif berpartisipasi.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Siapkan tautan telekonferensi terenkripsi dan kirimkan agenda kegiatan H-1 ke grup peserta.
2. Langkah 2: Buka ruang tunggu (Waiting Room) 15 menit lebih awal dan lakukan pengecekan mikrofon peserta.
3. Langkah 3: Batasi pemaparan teori maksimal 20 menit, diselingi interaksi polling digital atau diskusi kelompok ruang terpisah (Breakout Rooms).
4. Langkah 4: Berikan penugasan mandiri asinkron di LMS dengan batas waktu pengumpulan (deadline) yang jelas.
5. Langkah 5: Dokumentasikan rekaman video sesi untuk peserta yang mengalami kendala sinyal internet.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: PJJ Sertifikasi Pengadaan Barang Jasa Pemerintah:
Pelatihan daring diikuti oleh 45 ASN dari 8 kabupaten/kota yang berbeda.
Tindakan Nyata Senior Trainer:
Membagi kelas ke dalam 9 breakout rooms untuk membedah studi kasus penanganan sanggahan tender secara kolaboratif menggunakan Google Docs bersama, lalu tiap kelompok mempresentasikan solusinya selama 3 menit.
Hasil Terukur:
Tingkat retensi kehadiran peserta daring stabil di angka 98% selama 5 hari pelatihan penuh, dan tingkat kelulusan ujian kompetensi nasional mencapai 92%.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas Rekaman Video Sesi PJJ (format MP4 atau link cloud storage).
* Tangkapan layar aktivitas breakout rooms dan absensi daring peserta.
* Laporan evaluasi keterlibatan peserta pelatihan jarak jauh.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan mengecek bukti interaksi digital! Tunjukkan bahwa Anda menguasai fitur-fitur platform PJJ (Breakout Room, Share Screen dengan audio sistem, Whiteboard digital).`
      },
      {
        id: 'IS-CH-15',
        title: 'Unit 15 (Nomor 78SPS02.075.1): Menilai Kemajuan Kompetensi Peserta Pelatihan Secara Individu',
        jp: 4,
        competenceIndicator: 'Mampu melaksanakan asesmen formatif, observasi unjuk kerja, dan mendokumentasikan progres kompetensi per peserta',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Menilai kemajuan kompetensi peserta secara individu adalah proses asesmen formatif berkelanjutan untuk memastikan tidak ada peserta yang tertinggal dalam proses belajar. Berbeda dari asesmen sumatif akhir, asesmen formatif bertujuan memberikan umpan balik perbaikan segera (Feedback for Learning).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Siapkan Lembar Ceklist Observasi Unjuk Kerja Individu berbasis Elemen & KUK SKKNI.
2. Langkah 2: Amati peserta saat mengerjakan tugas praktik mandiri tanpa menginterupsi alur kerjanya.
3. Langkah 3: Beri tanda centang (K / BK) pada kolom kriteria unjuk kerja yang diamati secara objektif.
4. Langkah 4: Lakukan dialog feedback privat berdurasi 3 menit untuk mendiskusikan bagian yang perlu ditingkatkan.
5. Langkah 5: Catat progres capaian ke dalam Buku Kendali Progres Pelatihan LPK.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pemantauan Progres Praktik Perakitan Rangkaian Otomasi:
Seorang peserta, Ahmad Fauzi, kesulitan dalam menyambungkan kabel relay pengendali motor listrik.
Tindakan Nyata Senior Trainer:
Melakukan asesmen formatif personal, mengidentifikasi bahwa Fauzi belum memahami kode warna kabel standar industri. Trainer memberikan asistensi bimbingan tambahan 15 menit dan Jobsheet pengayaan. Pada observasi kedua 1 jam kemudian, Fauzi berhasil merakit rangkaian dengan sempurna.
Hasil Terukur:
Fauzi berhasil mencapai status Kompeten pada unit tersebut dan lulus ujian sertifikasi resmi bersama seluruh rekan sekelasnya.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Lembar Observasi Penilaian Kemajuan Kompetensi Peserta (Individual Progress Checklist).
* Catatan Rekam Jejak Belajar (Learning Log / Buku Kendali) peserta bimbingan.
* Berkas Umpan Balik Tertulis Asesmen Formatif yang ditandatangani trainer dan peserta.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan bukti penilaian mencakup 3 ranah: pengetahuan, keterampilan, dan sikap kerja. Jangan hanya menilai hasil akhir produk fisik, tetapi amati juga proses cara kerja dan kepatuhan K3 peserta!`
      },
      {
        id: 'IS-CH-16',
        title: 'Unit 16 (Nomor 78SPS02.081.1): Melakukan Kaji Ulang Strategi Pembelajaran',
        jp: 4,
        competenceIndicator: 'Mampu merefleksikan efektivitas pengajaran, menganalisis umpan balik peserta, dan merumuskan rekomendasi penyempurnaan strategi andragogi',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Kaji ulang strategi pembelajaran adalah mekanisme refleksi kritis (Reflective Practice) seorang pendidik profesional terhadap kinerjanya sendiri. Trainer yang unggul tidak pernah puas dengan cara mengajar yang lama, melainkan terus mengevaluasi kesesuaian alokasi waktu, efektivitas media ajar, dan kepuasan peserta untuk siklus pelatihan berikutnya (Continuous Quality Improvement).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Kumpulkan instrumen evaluasi kepuasan peserta (Level 1) dan lembar hasil belajar (Level 2).
2. Langkah 2: Rekapitulasi poin-poin materi yang paling banyak peserta mengalami kegagalan atau kesulitan.
3. Langkah 3: Identifikasi kelemahan strategi: apakah penjelasan terlalu cepat, Jobsheet membingungkan, atau alat praktik kurang memadai.
4. Langkah 4: Rancang perbaikan strategi pembelajaran (contoh: menambah jam praktik, menyederhanakan Jobsheet, mengganti video materi).
5. Langkah 5: Tuangkan hasil kaji ulang ke dalam Laporan Kaji Ulang Strategi Pembelajaran resmi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Kaji Ulang Pelatihan Modul E-Office TTE BSrE:
Pada batch 1, sebanyak 40% peserta gagal menyelesaikan latihan tanda tangan digital dalam waktu yang dialokasikan (45 menit) karena petunjuk pada manual PDF terlalu panjang dan berbelit-belit.
Tindakan Nyata Senior Trainer:
Melakukan kaji ulang strategi:
- Mengganti teks manual panjang dengan 1 lembar infografis Quick-Start 5 Langkah.
- Menambahkan sesi demo langsung di awal sesi sebelum peserta membuka aplikasi.
Hasil Terukur:
Pada batch 2, tingkat keberhasilan penyelesaian tugas tanda tangan digital meningkat menjadi 96%, dan waktu rata-rata penyelesaian terpangkas dari 55 menit menjadi hanya 22 menit per peserta.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Laporan Kaji Ulang Strategi Pembelajaran (Review of Learning Strategy Report).
* Berkas Matriks Komparasi Rencana vs Realisasi Pelaksanaan Pelatihan.
* Rekomendasi Pembaruan Dokumen Strategi Pembelajaran untuk angkatan berikutnya.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menanyakan: 'Apa bukti konkret bahwa Anda telah memperbaiki strategi mengajar Anda?' Tunjukkan perbandingan RPP lama vs RPP baru hasil revisi kaji ulang!`
      },
      {
        id: 'IS-CH-17',
        title: 'Unit 17 (Nomor 78SPS02.082.2): Melakukan Tindakan Korektif Pelaksanaan Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu mengidentifikasi ketidaksesuaian standar pelatihan, menginvestigasi akar masalah (Root Cause Analysis), dan mengeksekusi Corrective Action Plan',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Tindakan Korektif (Corrective Action) dalam sistem manajemen mutu pelatihan kerja (ISO 21001 / Standar Akreditasi Kemnaker) adalah tindakan terencana untuk menghilangkan akar penyebab ketidaksesuaian (Non-Conformity) yang ditemukan selama pelaksanaan pelatihan agar masalah serupa tidak terulang kembali di masa depan.
Siklus PDCA Tindakan Korektif:
Plan (Identifikasi ketidaksesuaian & analisis akar masalah dengan 5-Why / Fishbone) -> Do (Eksekusi tindakan korektif cepat) -> Check (Verifikasi efektivitas hasil perbaikan) -> Act (Standarisasi SOP baru).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Pencatatan Ketidaksesuaian): Catat kejadian penyimpangan pada Formulir Laporan Ketidaksesuaian (Corrective Action Request - CAR).
2. Langkah 2 (Analisis Akar Penyebab / Root Cause Analysis): Gunakan metode 5-Why untuk menemukan akar masalah sejati (bukan sekadar gejala permukaan).
3. Langkah 3 (Perumusan Rencana Tindakan Korektif): Tentukan tindakan perbaikan spesifik, penanggung jawab (Person In Charge - PIC), dan batas waktu penyelesaian.
4. Langkah 4 (Eksekusi Tindakan Perbaikan): Laksanakan perbaikan fasilitas, revisi modul, atau kalibrasi ulang alat kerja.
5. Langkah 5 (Verifikasi Efektivitas): Lakukan audit ulang setelah 14 hari kerja untuk memastikan ketidaksesuaian telah tertangani secara tuntas (Closed Status).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Kasus Kerusakan Mesin Server Ujian CBT Saat Evaluasi Berlangsung:
Saat pelaksanaan ujian CBT untuk 30 asesi, koneksi server lokal terputus mendadak akibat lonjakan beban koneksi, menyebabkan 12 peserta kehilangan data jawaban yang belum tersimpan.
Tindakan Nyata Senior Trainer:
1. Menerbitkan CAR No. CAR-2026-08 terkait kegagalan infrastruktur server CBT.
2. Analisis 5-Why: Ditemukan bahwa sistem cache server belum diaktifkan dan fitur auto-save lokal browser belum disetel otomatis per detik.
3. Tindakan Korektif:
   - Mengaktifkan fitur LocalStorage Auto-Save pada aplikasi portal CBT (data jawaban tersimpan di memori browser peserta meskipun koneksi internet terputus).
   - Menambah memori server dan menyiapkan koneksi cadangan 4G failover otomatis.
Hasil Terukur:
Pada sesi ujian susulan dan batch-batch berikutnya, sistem CBT berjalan 100% stabil tanpa kehilangan data satu detik pun. Status CAR dinyatakan CLOSED oleh Pimpinan LPK.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas Formulir Laporan Tindakan Korektif (Corrective Action Request / CAR Form) resmi.
* Diagram Analisis Akar Masalah (Diagram Tulang Ikan / Fishbone atau Lembar 5-Why Analysis).
* Berita Acara Verifikasi Penutupan Temuan Ketidaksesuaian (Close-Out Report) yang ditandatangani Auditor Mutu Internal.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menguji: 'Apa perbedaan Tindakan Perbaikan Cepat (Correction) dan Tindakan Pencegahan/Korektif (Corrective Action)?' Jawaban tepat: Correction memperbaiki akibat sesaat (misal membersihkan lantai licin), sedangkan Corrective Action menghilangkan akar penyebabnya (memperbaiki pipa bocor agar lantai tidak licin lagi)!`
      }
    ]
  },
  {
    id: 'MAT-05',
    kelasId: 'KLS-109',
    kelasTitle: 'Certified Trainer BNSP (Level 4) - 14 Unit SKKNI',
    codeUnit: 'SKKNI 333-2020 L4',
    title: 'Buku Kerja Lengkap 14 Unit SKKNI Certified Trainer Level 4.pdf',
    description: 'Panduan teknis, bukti portofolio, dan instrumen asesmen lengkap 14 Unit SKKNI Skema Certified Trainer BNSP Level 4.',
    fileType: 'pdf',
    fileSize: '8.9 MB',
    uploadedAt: '2026-08-08',
    isDigitalModule: true,
    videoId: 'VID-11',
    videoTitle: 'Video Pembelajaran: Penyusunan RPP (Lesson Plan) & Teknik Pengelolaan Kelas Andragogi',
    videoDuration: '27:30',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=600&auto=format&fit=crop&q=80',
    completed: true,
    chapters: [
      {
        id: 'CT-CH-1',
        title: 'Unit 1 (Nomor 78SPS02.012.2): Menyusun Program Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menyusun kurikulum berbasis SKKNI, silabus, dan proporsi JP pelatihan vokasi',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Menyusun Program Pelatihan Kerja bagi Trainer Level 4 adalah kemampuan menerjemahkan standar kompetensi kerja nasional menjadi rangkaian rencana pembelajaran operasional yang terukur dan aplikatif di Tempat Uji Kompetensi (TUK).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Kaji unit-unit SKKNI yang menjadi target skema pelatihan.
2. Langkah 2: Susun struktur kurikulum dengan pembagian JP Teori (maksimal 30%) dan JP Praktik (minimal 70%).
3. Langkah 3: Rinci setiap unit menjadi silabus yang memuat Elemen, KUK, materi pokok, dan metode pembelajaran.
4. Langkah 4: Tentukan spesifikasi sarana, peralatan, dan bahan yang harus disediakan.
5. Langkah 5: Dokumentasikan program pelatihan ke dalam format baku Kemnaker.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Penyusunan Program Pelatihan Desain Grafis Komersial (40 JP):
Trainer merancang silabus 40 JP dengan alokasi 10 JP teori prinsip visual dan 30 JP praktik langsung pembuatan materi promosi UMKM di lab komputer. Seluruh 20 peserta berhasil menghasilkan 5 aset visual siap pakai di akhir pelatihan.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Program Pelatihan Kerja resmi yang disahkan pimpinan LPK.
* Matriks Kurikulum dan Silabus Pembelajaran Berbasis Kompetensi.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan penulisan IUK (Indikator Unjuk Kerja) mencakup aspek pengetahuan, keterampilan, dan sikap kerja!`
      },
      {
        id: 'CT-CH-2',
        title: 'Unit 2 (N.78SPS02.019.2): Merencanakan Penyajian Materi Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menyusun Lesson Plan (RPP) berbasis 4 langkah instruksional dan media peraga',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Lesson Plan (RPP) memandu trainer melaksanakan sesi pelatihan dengan presisi waktu melalui 4 langkah instruksional: Pendahuluan, Penyajian, Aplikasi, dan Evaluasi.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Rumuskan Tujuan Instruksional Khusus (TIK) format ABCD.
2. Langkah 2: Rancang tahapan Pendahuluan (salam, K3, motivasi, tujuan).
3. Langkah 3: Rancang tahapan Penyajian (demonstrasi instruktur langkah demi langkah).
4. Langkah 4: Rancang tahapan Aplikasi (praktik mandiri peserta).
5. Langkah 5: Rancang tahapan Evaluasi (kuis/observasi unjuk kerja dan feedback).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil RPP 20 Menit Pembuatan Sambungan Kabel Listrik:
Trainer menyusun RPP 20 menit: 3 menit pendahuluan & K3, 7 menit demonstrasi pengupasan dan penyambungan kabel, 7 menit praktik peserta, dan 3 menit evaluasi kekuatan sambungan kabel. Sesi berjalan tepat waktu dan seluruh asesi kompeten.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas RPP / Lesson Plan resmi bertandatangan trainer.
* Lembar Media Presentasi dan Jobsheet Praktikum.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Jangan abaikan aspek K3 pada lembar RPP! Asesor BNSP selalu memeriksa apakah peringatan bahaya kerja dicantumkan pada langkah pendahuluan.`
      },
      {
        id: 'CT-CH-3',
        title: 'Unit 3 (Nomor 78SPS02.022.1): Merencanakan Evaluasi Hasil Pembelajaran',
        jp: 4,
        competenceIndicator: 'Mampu menyusun kisi-kisi penilaian, soal tes tertulis, dan lembar observasi unjuk kerja MUK',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Evaluasi hasil pembelajaran berbasis kompetensi (PBK) mengukur ketercapaian Kriteria Unjuk Kerja (KUK) melalui bukti langsung (demonstrasi/observasi) dan bukti tidak langsung (tes tertulis/lisan).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Buat Matriks Kisi-kisi Evaluasi yang memetakan KUK ke bentuk instrumen uji.
2. Langkah 2: Susun soal tes tertulis pilihan ganda dan studi kasus singkat dengan kunci jawaban objektif.
3. Langkah 3: Susun Lembar Ceklist Observasi Praktik (Materi Uji Kompetensi - MUK).
4. Langkah 4: Tetapkan pedoman penskoran dan kriteria ambang batas kelulusan kompeten.
5. Langkah 5: Validasi instrumen evaluasi bersama rekan sejawat trainer.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Penyusunan Instrumen Asesmen Perakitan Komputer:
Trainer menyusun lembar ceklist 15 item KUK pemeriksaan pemasangan prosesor, RAM, dan thermal paste, lengkap dengan rubrik 'Kompeten' dan 'Belum Kompeten'.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Kisi-kisi Instrumen Evaluasi Pembelajaran.
* Naskah Soal Tes Teori dan Lembar Ceklist Observasi Praktik (MUK).

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Soal tes teori dan ceklist praktik HARUS merujuk langsung ke KUK unit standar kompetensi, bukan pertanyaan umum di luar standar!`
      },
      {
        id: 'CT-CH-4',
        title: 'Unit 4 (N.78SPS02.028.2): Melaksanakan Pelatihan Tatap Muka (Face To Face)',
        jp: 4,
        competenceIndicator: 'Mampu mempraktikkan micro-teaching tatap muka dan membimbing latihan peserta',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pelatihan tatap muka menuntut kejelasan artikulasi instruktur dalam memperagakan keterampilan fisik, mengawasi kepatuhan prosedur kerja, dan memberikan bimbingan teknis langsung kepada asesi.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Buka sesi dengan salam, presensi, dan safety talk keselamatan kerja.
2. Langkah 2: Jelaskan konsep kunci dan peragakan keterampilan kerja secara perlahan.
3. Langkah 3: Beri kesempatan peserta mencoba sambil mendampingi dari dekat.
4. Langkah 4: Koreksi kesalahan cara kerja segera dengan bahasa yang santun dan edukatif.
5. Langkah 5: Berikan penilaian capaian sesi dan tutup kelas dengan tertib.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Demonstrasi Kalibrasi Timbangan Digital UMKM:
Trainer mendemonstrasikan cara meletakkan anak timbang standar 500 gram dan menyetel tombol tara digital. Peserta langsung mempraktikkannya satu per satu hingga seluruhnya mahir.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Rekaman video penampilan pengajaran tatap muka luring (15-20 menit).
* Lembar Evaluasi Kinerja Instruktur dari peserta atau observer.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan setiap peserta mendapatkan giliran mencoba saat sesi praktik berlangsung, bukan hanya menonton trainer bekerja!`
      },
      {
        id: 'CT-CH-5',
        title: 'Unit 5 (Nomor 78SPS02.035.1): Penerapan K3 di Lembaga Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menegakkan kepatuhan APD, inspeksi bahaya kerja, dan prosedur tanggap darurat di TUK',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Penerapan standar Keselamatan dan Kesehatan Kerja (K3) di lingkungan pelatihan vokasi menjamin perlindungan keselamatan jiwa peserta dan keandalan sarana peralatan bengkel kerja.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Periksa rambu keselamatan, jalur evakuasi, dan kesiapan kotak P3K serta APAR.
2. Langkah 2: Lakukan safety briefing 5 menit sebelum praktik dimulai.
3. Langkah 3: Pastikan seluruh asesi memakai APD yang disyaratkan secara benar.
4. Langkah 4: Awasi kepatuhan tata tertib kerja selama aktivitas berlangsung.
5. Langkah 5: Bersihkan dan rapikan bengkel kerja sesuai prinsip 5R/5S pasca praktik.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Penanganan Tumpahan Cairan di Laboratorium Komputer:
Trainer menemukan tumpahan air minum di dekat stopkontak lantai. Sesi dihentikan sementara, kabel diputus dari sumber daya, area dikeringkan, dan aturan dilarang membawa minuman ke meja komputer ditegakkan kembali.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Formulir Checklist Inspeksi K3 Ruang Pelatihan / Bengkel.
* Catatan Safety Briefing dan dokumentasi APD peserta.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menanyakan: 'Apa yang Anda lakukan saat alarm kebakaran berbunyi?' Jelaskan alur evakuasi tenang menuju Titik Kumpul (Assembly Point)!`
      },
      {
        id: 'CT-CH-6',
        title: 'Unit 6 (Nomor 78SPS02.038.1): Mengelola Pemenuhan Persyaratan Bahasa, Literasi, dan Berhitung dalam Proses Pembelajaran',
        jp: 4,
        competenceIndicator: 'Mampu mengintegrasikan panduan istilah teknis dan kalkulasi dasar pada tugas kerja peserta',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Membantu peserta mengatasi hambatan bahasa teknis (istilah asing) dan operasi hitung numerasi agar dapat menjalankan instruksi kerja praktikum secara mandiri tanpa salah tafsir.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Identifikasi kosakata teknis asing dan rumus perhitungan pada unit materi.
2. Langkah 2: Buat tabel glosarium istilah dan lembar rumus konversi sederhana.
3. Langkah 3: Berikan contoh konkret perhitungan di papan tulis atau lembar Jobsheet.
4. Langkah 4: Dampingi peserta yang mengalami kesulitan saat menghitung hasil kerja.
5. Langkah 5: Pastikan laporan kerja peserta akurat dan sesuai kaidah teknis.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Bimbingan Perhitungan Margin Laba Produk UMKM:
Peserta bingung membedakan antara Mark-Up dan Gross Margin. Trainer menyajikan contoh riil dengan angka Rp 10.000 modal dan harga jual Rp 15.000, sehingga peserta memahami perhitungannya seketika.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Lembar Glosarium Istilah Teknis dan Panduan Hitung Terintegrasi pada modul ajar.
* Sampel lembar tugas peserta yang telah dikoreksi perhitungannya.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Tunjukkan bahwa Anda tidak menghakimi peserta yang lambat menghitung, melainkan menyediakan media bantu belajar kontekstual.`
      },
      {
        id: 'CT-CH-7',
        title: 'Unit 7 (Nomor 78SPS02.075.1): Menilai Kemajuan Kompetensi Peserta Pelatihan Secara Individu',
        jp: 4,
        competenceIndicator: 'Mampu melaksanakan asesmen formatif, observasi kemajuan, dan mendokumentasikan hasil belajar peserta',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Asesmen formatif berkala memantau perkembangan kompetensi masing-masing individu peserta sehingga kelemahan dapat segera diperbaiki sebelum asesmen akhir.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Siapkan lembar observasi kemajuan individu berbasis KUK.
2. Langkah 2: Amati pengerjaan tugas mandiri peserta dan catat capaian per kriteria.
3. Langkah 3: Berikan feedback konstruktif yang menyebutkan kelebihan dan area perbaikan.
4. Langkah 4: Berikan tugas pengayaan atau bimbingan remedial jika diperlukan.
5. Langkah 5: Rekapitulasi nilai progres ke dalam lembar catatan kemajuan belajar.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Observasi Peserta Pemrograman Web:
Trainer mencatat bahwa peserta bernama Rian mahir dalam HTML/CSS namun belum tepat dalam logika looping JavaScript. Diberikan latihan khusus 3 soal logika sehingga pada hari berikutnya Rian berhasil menguasainya.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Lembar Observasi Kemajuan Kompetensi Individu Peserta.
* Berkas Rekam Jejak Umpan Balik Remedial Belajar.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan lembar penilaian mencantumkan tanda tangan peserta sebagai bukti bahwa mereka telah menerima feedback hasil belajarnya!`
      },
      {
        id: 'CT-CH-8',
        title: 'Unit 8 (N.78SPS02.010.2): Menentukan Kebutuhan Pelatihan Individu',
        jp: 4,
        competenceIndicator: 'Mampu menganalisis gap kompetensi individu asesi dan merumuskan sasaran belajar personal',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Menelaah latar belakang dan pengalaman kerja asesi untuk mengidentifikasi unit kompetensi mana yang sudah dikuasai dan mana yang masih membutuhkan pelatihan intensif.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Pelajari biodata dan portofolio awal peserta.
2. Langkah 2: Lakukan wawancara pendahuluan untuk memverifikasi keterampilan kerja.
3. Langkah 3: Tentukan unit kompetensi prioritas yang harus dicapai peserta.
4. Langkah 4: Susun jadwal bimbingan personal yang disesuaikan.
5. Langkah 5: Sepakati rencana belajar individu bersama peserta.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Identifikasi Kebutuhan Peserta Kursus Administrasi Perkantoran:
Peserta telah mahir mengetik Word namun belum menguasai rumus VLOOKUP dan Pivot Table di Excel. Rencana belajar difokuskan 80% pada spreadsheet perkantoran.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Formulir Analisis Kebutuhan Pelatihan Individu.
* Lembar Rencana Belajar Personal Asesi.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Tunjukkan kemampuan Anda dalam menggali bukti portofolio masa lalu peserta (RPL - Recognition of Prior Learning).`
      },
      {
        id: 'CT-CH-9',
        title: 'Unit 9 (Nomor 78SPS02.015.1): Merancang Strategi Pembelajaran',
        jp: 4,
        competenceIndicator: 'Mampu memilih model andragogi dan alokasi waktu sesi pembelajaran',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Merumuskan strategi penyampaian materi, pembagian waktu teori-praktik, serta pendokumentasian rencana pembelajaran terstruktur yang berpusat pada keaktifan peserta.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Kaji karakteristik materi dan profil peserta pelatihan.
2. Langkah 2: Pilih metode pembelajaran yang tepat (demonstrasi, simulasi, studi kasus).
3. Langkah 3: Alokasikan waktu sesi dengan porsi dominan pada latihan praktik.
4. Langkah 4: Tentukan media ajar dan alat bantu yang mendukung strategi.
5. Langkah 5: Susun dokumen strategi pembelajaran resmi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Strategi Pembelajaran Merakit Komputer:
Trainer menetapkan strategi demonstrasi 15 menit diikuti kerja berpasangan 45 menit, terbukti meningkatkan efisiensi belajar dan keberhasilan asesi mencapai 100%.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Strategi Pembelajaran Resmi LPK.
* Matriks Keselarasan Metode dan Waktu Sesi.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Jangan gunakan strategi ceramah satu arah berdurasi lama! Pastikan metode mengutamakan demonstrasi dan latihan mandiri peserta.`
      },
      {
        id: 'CT-CH-10',
        title: 'Unit 10 (N.78SPS02.039.2): Mengelola Bahan Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menghitung kebutuhan bahan habis pakai, verifikasi spesifikasi teknis, dan mengelola kartu kendali stok bahan',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pengelolaan bahan pelatihan kerja (Consumable Materials Management) memastikan seluruh bahan habis pakai tersedia dalam jumlah cukup, mutu sesuai standar industri, disimpan secara aman (sesuai MSDS), dan penggunaannya tercatat rapi tanpa pemborosan.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Perhitungan Kebutuhan Bahan / Bill of Materials): Hitung volume bahan per peserta dikalikan jumlah peserta ditambah faktor toleransi cadangan (safety stock 10-15%).
2. Langkah 2 (Pemeriksaan Spesifikasi Saat Penerimaan): Verifikasi kesesuaian fisik bahan dengan surat pesanan (merk, ukuran, tanggal kedaluwarsa).
3. Langkah 3 (Penyimpanan Sesuai Karakteristik Bahan): Simpan bahan kimia pada lemari khusus berlabel B3 dan bahan sensitif suhu pada ruangan ber-AC.
4. Langkah 4 (Penyaluran Bahan Menggunakan Kartu Stok): Catat setiap pengeluaran bahan pada Kartu Kendali Stok yang ditandatangani trainer dan petugas gudang.
5. Langkah 5 (Stock Opname & Rekonsiliasi Sisa Bahan): Hitung sisa fisik bahan pasca pelatihan dan kembalikan ke gudang penyimpanan resmi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pengelolaan Kertas Sertifikat & Tinta Cetak LPK MSR:
Untuk pelatihan 60 asesi, trainer menghitung kebutuhan 60 lembar blanko sertifikat berhologram + 10 lembar cadangan cetak, 2 set cartridge tinta foto pigmen anti-luntur.
Tindakan Nyata:
Seluruh bahan diverifikasi saat datang dari percetakan, disimpan dalam kabinet kedap udara, dan dicatat pengeluarannya per batch ujian.
Hasil Terukur:
Tidak terjadi kekurangan blanko saat hari kelulusan, tingkat kerusakan cetak hanya 3 lembar (di bawah batas toleransi), dan sisa 7 lembar cadangan direkonsiliasi utuh ke kartu stok gudang.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Daftar Kebutuhan Bahan Pelatihan Kerja (Bill of Materials - BOM).
* Kartu Kendali Stok Bahan (Stock Card) bertandatangan penanggung jawab logistik.
* Berita Acara Penerimaan dan Pengeluaran Bahan Pelatihan.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan memeriksa: 'Bagaimana Anda mencegah pemborosan bahan praktikum?' Tunjukkan kartu kendali stok dan rumus perhitungan safety stock yang presisi!`
      },
      {
        id: 'CT-CH-11',
        title: 'Unit 11 (N.78SPS02.041.2): Mengelola Peralatan Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu memeriksa kesiapan alat, kalibrasi, inventarisasi, dan jadwal perawatan berkala (Preventive Maintenance)',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Peralatan bengkel dan laboratorium adalah aset utama LPK yang harus dijaga keandalannya (Reliability), presisi fungsi, dan umur ekonomisnya melalui manajemen pemeliharaan preventif (Preventive Maintenance).

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Inventarisasi & Pelabelan Aset): Berikan kode barcode / label nomor inventaris pada setiap mesin dan alat kerja.
2. Langkah 2 (Pemeriksaan Pra-Operasional / Pre-Use Check): Uji fungsi tombol darurat (Emergency Stop), kabel daya, dan kelengkapan aksesoris sebelum kelas dimulai.
3. Langkah 3 (Pencatatan Buku Riwayat Alat / Machine Logbook): Catat jam operasional mesin, jadwal pelumasan, dan riwayat pergantian suku cadang.
4. Langkah 4 (Prosedur Peminjaman & Pengembalian Alat): Terapkan sistem kartu bon pinjam alat untuk mencegah kehilangan perkakas bengkel.
5. Langkah 5 (Kalibrasi Berkala): Pastikan alat ukur presisi memiliki sertifikat kalibrasi yang masih berlaku dari laboratorium metrologi terakreditasi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pemeliharaan 25 Unit Komputer Uji CBT di TUK LPK MSR:
Sebelum pelaksanaan asesmen BNSP, trainer melakukan pengecekan berkala: pembersihan debu kipas pendingin prosesor, instalasi patch keamanan, dan pengujian koneksi jaringan LAN.
Hasil Terukur:
Selama 3 hari pelaksanaan asesmen 100 asesi, tidak ada satu pun komputer yang mengalami error atau mati mendadak, menjamin proses asesmen berjalan lancar dan adil bagi seluruh peserta.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Daftar Inventaris Peralatan Pelatihan Kerja TUK lengkap nomor seri aset.
* Buku Riwayat Pemeliharaan Alat (Equipment Maintenance Logbook).
* Form Peminjaman Alat dan Sertifikat Kalibrasi Alat Ukur Presisi.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menanyakan: 'Apa tindakan Anda jika menemukan alat ukur yang sudah lewat tanggal masa kalibrasinya?' Jawaban tepat: Pasang label 'OUT OF SERVICE - JANGAN DIGUNAKAN' dan kirimkan segera ke laboratorium kalibrasi!`
      },
      {
        id: 'CT-CH-12',
        title: 'Unit 12 (Nomor 78SPS02.063.1): Menyiapkan Pelaksanaan Pelatihan atau Asesmen Berbasis Kompetensi',
        jp: 4,
        competenceIndicator: 'Mampu memverifikasi kesiapan TUK, kelengkapan berkas instrumen uji, dan memberikan pengarahan pra-asesmen kepada asesi',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Menyiapkan pelaksanaan asesmen berbasis kompetensi memastikan seluruh kondisi Tempat Uji Kompetensi (TUK) telah memenuhi persyaratan standar skema dan asesi telah memahami seluruh hak serta kewajibannya sebelum uji kompetensi dimulai.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1 (Verifikasi Kesiapan Fisik TUK): Pastikan pencahayaan, sirkulasi udara, ketersediaan meja uji, dan perlengkapan K3 siap 100%.
2. Langkah 2 (Penggandaan Dokumen MUK): Siapkan berkas instrumen asesmen lengkap (FR.APL-01, FR.APL-02, FR.IA-01 s/d FR.IA-11).
3. Langkah 3 (Briefing Pra-Asesmen kepada Asesi): Jelaskan tujuan asesmen, metode yang akan digunakan, kerahasiaan data, dan hak banding asesi.
4. Langkah 4 (Penandatanganan Lembar Persetujuan Asesmen): Asesi dan Asesor menandatangani persetujuan rencana asesmen.
5. Langkah 5 (Pemberian Waktu Penyesuaian Diri): Berikan waktu 10 menit bagi asesi untuk mengenali lingkungan uji dan peralatan praktik.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelaksanaan Pra-Asesmen Skema Certified Trainer:
Trainer memimpin briefing pra-asesmen bagi 20 calon asesi. Menjelaskan secara transparan bahwa penilaian didasarkan pada bukti KUK, bukan perbandingan antar peserta, serta memandu pengisian formulir permohonan sertifikasi.
Hasil Terukur:
Kecemasan peserta mereda, seluruh dokumen APL-01 dan APL-02 terverifikasi lengkap tanpa ada formulir yang tertinggal, dan uji kompetensi dimulai tepat waktu.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas Rencana Asesmen (FR.MAPA-01) resmi.
* Formulir Verifikasi Kesiapan Tempat Uji Kompetensi (TUK Checklist).
* Daftar Hadir Briefing Pra-Asesmen yang ditandatangani asesi.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan Anda menjelaskan 'Hak Banding Asesi' saat briefing! Asesor akan menguji apakah Anda memahami mekanisme jika asesi tidak puas dengan keputusan hasil asesmen.`
      },
      {
        id: 'CT-CH-13',
        title: 'Unit 13 (Nomor 78SPS02.064.1): Melaksanakan Pelatihan Berbasis Kompetensi (PBK)',
        jp: 4,
        competenceIndicator: 'Mampu memfasilitasi proses belajar berpusat pada peserta (Learner-Centered), membimbing penugasan mandiri, dan asistensi remedial',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pelatihan Berbasis Kompetensi (CBT / PBK) menekankan pada apa yang dapat dilakukan peserta di akhir pelatihan, bukan berapa lama peserta duduk di kelas. Keberhasilan diukur dari penguasaan seluruh KUK pada unit kompetensi.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Orientasikan peserta pada standar capaian unjuk kerja KUK.
2. Langkah 2: Berikan Buku Informasi dan Buku Kerja sebagai panduan belajar mandiri.
3. Langkah 3: Berperan sebagai fasilitator dan konsultan saat peserta mengerjakan tugas praktik.
4. Langkah 4: Berikan bantuan teknis bagi peserta yang menemui kendala.
5. Langkah 5: Catat capaian kompetensi peserta pada papan kemajuan belajar (Competency Progress Chart).

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelaksanaan PBK Desain Kemasan Produk:
Peserta belajar dengan kecepatan masing-masing. Dua peserta yang belajar lebih cepat membantu peserta lain yang baru pertama kali menggunakan software grafis. Trainer memfasilitasi dan memverifikasi kualitas desain tiap peserta.
Hasil Terukur:
Seluruh 18 peserta kelas PBK berhasil mencapai standar kompetensi KUK dalam kurun waktu yang dialokasikan.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Catatan Harian Pelaksanaan Pelatihan Berbasis Kompetensi (Learning Facilitation Log).
* Bagan Kemajuan Belajar Peserta (Competency Progress Chart).

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Tunjukkan bahwa peran Anda adalah 'Fasilitator Belajar' bukan 'Penceramah Tunggal'. Peserta harus aktif melakukan unjuk kerja nyata!`
      },
      {
        id: 'CT-CH-14',
        title: 'Unit 14 (Nomor 78SPS02.068.1): Melakukan Asesmen Berbasis Kompetensi',
        jp: 4,
        competenceIndicator: 'Mampu mengumpulkan bukti kompetensi sesuai prinsip validitas (V-A-T-M), merekomendasikan keputusan K/BK, dan memberikan umpan balik',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Melakukan asesmen berbasis kompetensi adalah proses pengumpulan dan penimbangan bukti-bukti kerja asesi untuk menentukan apakah asesi telah memenuhi seluruh kriteria unjuk kerja standar SKKNI.
Empat Aturan Pengumpulan Bukti (V-A-T-M):
1. Valid (Sahih): Bukti langsung mencerminkan kompetensi KUK yang diuji.
2. Asli (Authentic): Bukti merupakan hasil karya asli asesi sendiri, bukan karya orang lain.
3. Terkini (Current): Bukti mencerminkan keterampilan mutakhir asesi (maksimal 3 tahun terakhir).
4. Memadai (Sufficient): Jumlah bukti cukup untuk meyakinkan asesor bahwa asesi konsisten kompeten di berbagai situasi kerja.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Kumpulkan bukti langsung melalui observasi demonstrasi praktik menggunakan lembar ceklist FR.IA-01.
2. Langkah 2: Kumpulkan bukti tambahan melalui pertanyaan lisan atau tertulis menggunakan instrumen FR.IA-02/03.
3. Langkah 3: Bandingkan seluruh bukti dengan standar KUK pada SKKNI acuan.
4. Langkah 4: Tetapkan rekomendasi keputusan: Kompeten (K) jika seluruh KUK terpenuhi, atau Belum Kompeten (BK) jika ada KUK yang belum terpenuhi.
5. Langkah 5: Berikan umpan balik konstruktif secara privat kepada asesi dan tandatangani Berita Acara Asesmen bersama asesi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil: Pelaksanaan Uji Kompetensi Instruktur Tingkat 4:
Asesor menguji asesi dalam melakukan micro-teaching dan telaah portofolio RPP. Ditemukan seluruh 14 unit terpenuhi dengan bukti VAT-M yang valid. Asesor merekomendasikan Kompeten (K) dan memberikan apresiasi atas penguasaan K3 di bengkel. Asesi menandatangani lembar Berita Acara dengan rasa puas dan bangga.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas Rekomendasi Hasil Asesmen dan Lembar Umpan Balik (FR.AK-02).
* Lembar Observasi Demonstrasi Asesmen Praktik (FR.IA-01) terisi lengkap.
* Berita Acara Pelaksanaan Asesmen Kompetensi resmi TUK.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menanyakan: 'Apa yang Anda lakukan jika asesi belum kompeten pada satu KUK saja?' Keputusan WAJIB 'Belum Kompeten (BK)' untuk unit tersebut, dan berikan rencana asesmen ulang (re-assessment) hanya pada KUK yang belum kompeten!`
      }
    ]
  },
  {
    id: 'MAT-06',
    kelasId: 'KLS-110',
    kelasTitle: 'Certified Asisten Trainer BNSP (Level 3) - 9 Unit SKKNI',
    codeUnit: 'SKKNI 333-2020 L3',
    title: 'Buku Kerja Lengkap 9 Unit SKKNI Asisten Trainer Level 3.pdf',
    description: 'Panduan teknis, bukti portofolio, dan instrumen asesmen lengkap 9 Unit SKKNI Skema Certified Asisten Trainer BNSP Level 3.',
    fileType: 'pdf',
    fileSize: '7.5 MB',
    uploadedAt: '2026-08-10',
    isDigitalModule: true,
    videoId: 'VID-12',
    videoTitle: 'Video Pembelajaran: Pengelolaan Media, Bahan Ajar & Fasilitasi Praktikum Vokasi',
    videoDuration: '22:15',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&auto=format&fit=crop&q=80',
    completed: true,
    chapters: [
      {
        id: 'AST-CH-1',
        title: 'UNIT 1 (N.78SPS02.011.1): Mengidentifikasi Standar Kompetensi dan Kualifikasi Kerja',
        jp: 4,
        competenceIndicator: 'Mampu memahami struktur SKKNI, anatomi unit kompetensi, elemen, KUK, dan jenjang KKNI Level 3',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Memahami Standar Kompetensi Kerja Nasional Indonesia (SKKNI) adalah fondasi wajib bagi Asisten Trainer. Pelatihan vokasi bukan pendidikan akademis teoritis, melainkan pendidikan berbasis unjuk kerja (Competency-Based). Standar kompetensi merinci tiga pilar: Pengetahuan (Knowledge), Keterampilan (Skill), dan Sikap Kerja (Attitude) yang diakui secara nasional.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Unduh dokumen SKKNI resmi berformat Permenaker No. 333 Tahun 2020.
2. Langkah 2: Bedah anatomi unit: Identifikasi Kode Unit, Judul Unit, dan Deskripsi Unit.
3. Langkah 3: Teliti Elemen Kompetensi sebagai tahapan proses kerja utama.
4. Langkah 4: Pelajari Kriteria Unjuk Kerja (KUK) kalimat pasif sebagai patokan hasil kerja terukur.
5. Langkah 5: Petakan KUK ke dalam lembar kerja praktikum (Jobsheet) asesi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Identifikasi SKKNI untuk Asisten Instruktur Pengelasan:
Asisten instruktur menelaah Unit Pengelasan Pelat Baja. Menemukan bahwa KUK 2.1 menuntut 'Hasil lasan bebas dari porositas dan undercut'. Asisten instruktur menyiapkan sampel pelat las cacat vs sempurna sebagai alat peraga visual di meja praktik.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Dokumen Matriks Analisis Unit SKKNI dan Pemetaan Elemen ke Jobsheet.
* Lembar Ringkasan Anatomi SKKNI yang diparafrasekan secara benar.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan menanyakan: 'Apa perbedaan Elemen Kompetensi dan Kriteria Unjuk Kerja?' Elemen adalah langkah kerja, sedangkan KUK adalah ukuran standar keberhasilan langkah tersebut!`
      },
      {
        id: 'AST-CH-2',
        title: 'UNIT 2 (N.78SPS02.019.2): Merencanakan Penyajian Materi Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menyusun RPP / Lesson Plan dan menyiapkan alat peraga pembelajaran',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Merencanakan penyajian materi melalui Lesson Plan (RPP) memastikan asisten trainer memiliki alur pengajaran yang tertata, efisien waktu, dan memfasilitasi keterlibatan aktif peserta.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Rumuskan tujuan sesi pelatihan yang jelas dan spesifik.
2. Langkah 2: Alokasikan waktu 4 langkah instruksional: Pendahuluan (15%), Penyajian (30%), Aplikasi (45%), Evaluasi (10%).
3. Langkah 3: Siapkan media alat bantu ajar (slide, Jobsheet, alat peraga fisik).
4. Langkah 4: Rancang pertanyaan cek pemahaman di akhir sesi.
5. Langkah 5: Minta persetujuan RPP kepada Instruktur Senior sebelum sesi dimulai.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil RPP Sesi Pemotongan Bahan Tekstil 15 Menit:
Asisten trainer menyusun RPP presisi: 2 menit briefing K3 gunting kain, 5 menit demonstrasi memotong sesuai pola garis, 6 menit praktik peserta, dan 2 menit evaluasi kerapian tepi potongan kain.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Berkas RPP / Lesson Plan Sesi Pelatihan berdurasi 15-20 menit.
* Lembar Jobsheet Instruksi Kerja Peserta.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan langkah Aplikasi memberikan waktu paling dominan bagi peserta untuk mencoba sendiri!`
      },
      {
        id: 'AST-CH-3',
        title: 'UNIT 3 (N.78SPS02.028.2): Melaksanakan Pelatihan Tatap Muka (Face to Face)',
        jp: 4,
        competenceIndicator: 'Mampu melakukan micro-teaching dengan teknik 4 langkah instruksional dan komunikasi kelas interaktif',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pelatihan tatap muka menuntut asisten trainer terampil memperagakan teknik kerja, mengontrol suara, dan membimbing asesi dengan sabar dan antusias.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Buka sesi dengan ramah, ucapkan salam, dan periksa kehadiran peserta.
2. Langkah 2: Sampaikan apersepsi materi dan tujuan sesi hari ini.
3. Langkah 3: Peragakan teknik kerja perlahan sambil menjelaskan poin keselamatan.
4. Langkah 4: Dampingi peserta saat berlatih dan berikan koreksi langsung secara santun.
5. Langkah 5: Beri kuis lisan ringkas dan tutup kelas dengan doa serta motivasi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Praktik Pemasangan Konektor RJ-45 Jaringan Komputer:
Asisten trainer memperagakan urutan susunan warna kabel T568B: Putih-Orange, Orange, Putih-Hijau, Biru, Putih-Biru, Hijau, Putih-Coklat, Coklat. Peserta menirukan satu per satu dan diuji dengan LAN tester kabel hingga lampu menyala berurutan 1-8.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Rekaman video micro-teaching tatap muka (10-15 menit).
* Lembar Penilaian Observasi Micro-Teaching dari Master Trainer.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Jangan membelakangi peserta saat berbicara atau menulis di papan tulis! Jaga kontak mata terbuka.`
      },
      {
        id: 'AST-CH-4',
        title: 'UNIT 4 (N.78SPS02.035.1): Menerapkan K3 di Lembaga Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menginspeksi keselamatan ruang kelas, pemakaian APD, dan tata tertib tanggap darurat',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Keselamatan dan Kesehatan Kerja (K3) adalah prioritas mutlak di bengkel pelatihan. Asisten trainer bertugas mengawasi penerapan standar K3 dan mencegah terjadinya insiden kerja.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Lakukan inspeksi visual kebersihan lantai, kabel listrik, dan ventilasi udara.
2. Langkah 2: Pastikan tabung APAR dan kotak obat P3K berada pada posisi mudah dijangkau.
3. Langkah 3: Sampaikan safety briefing 3 menit sebelum mesin/alat kerja dihidupkan.
4. Langkah 4: Pastikan seluruh asesi mengenakan APD lengkap (kacamata, sarung tangan, dll).
5. Langkah 5: Jalankan prosedur 5R pasca praktik selesai.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Tindakan Pencegahan Bahaya Percikan Gerinda:
Asisten trainer menemukan peserta yang hendak menggerinda besi tanpa memakai kacamata pelindung (safety goggles). Asisten langsung menghentikan dan menyerahkan kacamata pelindung sebelum saklar gerinda dinyalakan.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Formulir Checklist Inspeksi K3 Ruang Pelatihan.
* Lembar Absensi Safety Talk dan Dokumentasi Foto Penggunaan APD.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Tunjukkan kepatuhan tanpa kompromi terhadap penggunaan APD wajib di area kerja praktik!`
      },
      {
        id: 'AST-CH-5',
        title: 'UNIT 5 (N.78SPS02.061.1): Melakukan Komunikasi di Tempat Kerja',
        jp: 4,
        competenceIndicator: 'Mampu berkomunikasi verbal-nonverbal secara asertif, etis, dan membangun hubungan kerja yang harmonis',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Komunikasi efektif di tempat kerja menjamin instruksi kerja dipahami dengan tepat, meminimalisir kesalahpahaman antar rekan tim, dan menciptakan lingkungan belajar yang kondusif.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Gunakan kalimat instruksi yang singkat, jelas, dan tidak multitafsir.
2. Langkah 2: Praktikkan active listening (mendengarkan aktif) saat peserta menyampaikan kendala belajar.
3. Langkah 3: Gunakan bahasa tubuh yang ramah, kontak mata sopan, dan nada bicara teratur.
4. Langkah 4: Tulis pesan atau email dinas dengan format formal dan santun.
5. Langkah 5: Tangani keluhan atau perselisihan antar peserta dengan kepala dingin dan adil.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Mengatasi Peserta yang Kecewa karena Mesin Error:
Asisten trainer merespons dengan teknik empati: "Saya paham rasa frustrasi Bapak karena mesin berhenti saat latihan. Mari kita periksa bersama kabel dayanya, saya dampingi sampai tuntas." Peserta merasa dihargai dan kembali tenang berlatih.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Bukti Korespondensi Komunikasi Kerja Resmi (Notula briefing, surat dinas, atau memo internal).
* Lembar Evaluasi Penilaian Sikap Komunikasi Kerja dari atasan.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Asesor akan mengamati etika bicara dan kesabaran Anda saat menjawab pertanyaan yang diulang-ulang oleh peserta!`
      },
      {
        id: 'AST-CH-6',
        title: 'UNIT 6 (N.78SPS02.039.2): Mengelola Bahan Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menghitung kebutuhan bahan, verifikasi penerimaan, dan mengelola pencatatan kartu stok bahan habis pakai',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Pengelolaan bahan pelatihan kerja memastikan ketersediaan bahan habis pakai yang tepat jumlah, tepat spesifikasi, dan disimpan secara aman.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Hitung kebutuhan bahan per sesi praktik sesuai jumlah peserta.
2. Langkah 2: Periksa kondisi fisik dan tanggal kedaluwarsa bahan saat diterima.
3. Langkah 3: Simpan bahan pada rak penyimpanan berlabel rapi dan kering.
4. Langkah 4: Catat mutasi keluar-masuk barang pada Kartu Stok Gudang.
5. Langkah 5: Laporkan sisa bahan setelah pelatihan selesai kepada instruktur senior.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Distribusi Bahan Praktikum Kertas Foto & Tinta Cetak:
Asisten trainer membagikan 5 lembar kertas foto per peserta dan mencatat nomor lot pengeluaran di lembar bon pinjam. Sisa 12 lembar dikembalikan ke lemari penyimpanan bersegel.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Kartu Kendali Stok Bahan (Stock Card) bengkel pelatihan.
* Berita Acara Penerimaan dan Pengeluaran Bahan Habis Pakai.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Pastikan angka pada kartu stok cocok dengan jumlah fisik barang di lemari penyimpanan (Akurasi Stok 100%)!`
      },
      {
        id: 'AST-CH-7',
        title: 'UNIT 7 (N.78SPS02.041.2): Mengelola Peralatan Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu memeriksa kesiapan alat, administrasi peminjaman perkakas, dan penataan 5R/5S bengkel',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Peralatan kerja harus dipastikan berfungsi normal sebelum dipakai peserta, dicatat riwayat peminjamannya, dan dibersihkan serta dirawat setelah selesai.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Periksa checklist pra-operasional fungsi alat dan tombol darurat.
2. Langkah 2: Susun perkakas pada papan bayangan alat (Shadow Board) agar mudah dihitung.
3. Langkah 3: Layani peminjaman alat menggunakan kartu kendali bon pinjam.
4. Langkah 4: Periksa kelengkapan alat saat dikembalikan oleh peserta.
5. Langkah 5: Bersihkan dan lumasi perkakas sebelum disimpan kembali ke lemari.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Pengelolaan Toolkit Obeng & Tang Presisi:
Asisten trainer menggunakan Shadow Board berwarna kontras. Jika ada 1 tang yang belum kembali saat kelas usai, ruang kosong berwarna merah di papan langsung terlihat, sehingga perkakas dapat segera dicari sebelum peserta bubar.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Lembar Inventaris Peralatan dan Kartu Bon Peminjaman Alat Bengkel.
* Formulir Checklist Pemeriksaan Kondisi Alat Pra-Praktik.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Jangan biarkan alat kerja disimpan dalam kondisi kotor atau berceceran di lantai! Terapkan prinsip 5R/5S secara disiplin.`
      },
      {
        id: 'AST-CH-8',
        title: 'UNIT 8 (N.78SPS02.044.1): Memelihara Fasilitas Pelatihan Kerja',
        jp: 4,
        competenceIndicator: 'Mampu menginspeksi keteraturan fasilitas kelas/TUK, pencahayaan, ventilasi, dan pemeliharaan sarana berkala',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Fasilitas pelatihan yang bersih, sejuk, terang, dan tertata rapi menciptakan suasana belajar yang nyaman dan meningkatkan konsentrasi asesi.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Periksa fungsi lampu penerangan ruangan (minimal 300 lux untuk membaca/mengetik).
2. Langkah 2: Pastikan pendingin ruangan (AC) atau ventilasi udara berfungsi optimal.
3. Langkah 3: Bersihkan papan tulis dan bersihkan meja kursi dari coretan atau kotoran.
4. Langkah 4: Uji fungsi kabel proyektor HDMI dan jaringan internet Wi-Fi kelas.
5. Langkah 5: Catat dan laporkan fasilitas yang rusak ke bagian teknisi umum LPK.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Pemeliharaan Ruang Smart Classroom LPK MSR:
Sebelum peserta masuk pukul 08.00, asisten trainer telah menyalakan AC pada suhu 24°C, menguji proyektor dengan laptop trainer, dan memastikan spidol papan tulis tidak kering. Kelas dimulai tepat waktu tanpa hambatan teknis.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Formulir Checklist Inspeksi Kesiapan Fasilitas Ruang Pelatihan.
* Formulir Permohonan Perbaikan Fasilitas (Maintenance Request Form).

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Tunjukkan bahwa Anda selalu proaktif memeriksa fasilitas SEBELUM kelas dimulai, bukan baru mengecek saat instruktur dan peserta sudah menunggu di dalam kelas!`
      },
      {
        id: 'AST-CH-9',
        title: 'UNIT 9 (N.78SPS02.075.1): Menilai Kemajuan Kompetensi Peserta Pelatihan Secara Individu',
        jp: 4,
        competenceIndicator: 'Mampu mengobservasi unjuk kerja peserta, mencatat progres belajar, dan memberikan umpan balik formatif',
        content: `### 1. Landasan Teori & Kerangka SKKNI Mendalam
Menilai kemajuan kompetensi individu membantu asisten trainer mendeteksi dini peserta yang belum memahami materi praktikum dan memberikan bimbingan asistensi agar seluruh peserta mencapai kriteria KUK.

### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah
1. Langkah 1: Amati peserta saat mempraktikkan langkah kerja pada Jobsheet.
2. Langkah 2: Berikan tanda centang pada lembar observasi unjuk kerja.
3. Langkah 3: Dekati peserta yang tampak ragu atau salah langkah dan berikan petunjuk edukatif.
4. Langkah 4: Catat nama peserta yang memerlukan bimbingan tambahan.
5. Langkah 5: Laporkan progres kelas kepada instruktur utama di akhir sesi.

### 3. Contoh Nyata & Studi Kasus Lapangan Riil
🏢 Skenario Riil Asistensi Pembuatan Akun Toko Online UMKM:
Asisten trainer mengamati seorang ibu peserta yang kesulitan mengunggah foto produk berukuran di atas 2 MB. Asisten membimbing cara kompres foto daring secara mudah, sehingga foto berhasil terunggah dan akun toko online aktif.

### 4. Format Bukti Portofolio Asesmen (VAT-M)
* Lembar Observasi Kemajuan Praktik Peserta (Progress Checklist).
* Catatan Harian Asistensi Bimbingan Peserta.

### 5. Titik Kritis Asesor & Tips Kelulusan Uji Kompetensi
⚠️ Titik Kritis Asesor: Tunjukkan sikap suportif dan ramah saat membimbing! Jangan membuat peserta merasa malu saat mereka melakukan kesalahan praktik.`
      }
    ]
  }
,
  {
    id: 'MAT-07',
    kelasId: 'KLS-100B',
    kelasTitle: 'Pelatihan Praktis Desain Grafis Canva & Operator Komputer Perkantoran',
    codeUnit: 'M.74100.001.02',
    title: 'Modul Ajar Praktis: Desain Grafis Canva Pro & Otomasi Dokumen Kantor (Word, Excel, PPT).pdf',
    description: 'Panduan lengkap pembuatan aset visual media sosial, infografis promosi, dan administrasi perkantoran digital berbasis cloud.',
    fileType: 'pdf',
    fileSize: '5.4 MB',
    uploadedAt: '2026-08-02',
    isDigitalModule: true,
    completed: false,
    videoId: 'VID-04',
    videoTitle: 'Video Praktikum: Desain Konten Promosi Canva Pro & Otomasi Dokumen Kantor Word/Excel',
    videoDuration: '28:30',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'CVA-CH-1',
        title: 'Bab 1: Prinsip Tipografi, Komposisi Grid, & Palet Warna Brand Canva',
        jp: 4,
        competenceIndicator: 'Mampu menerapkan hirarki visual, kombinasi font profesional, dan harmonisasi warna sesuai identitas merek',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nDesain grafis komunikasi visual perkantoran dan UMKM mengedepankan keterbacaan (readability) dan daya pikat visual (eye-catching). Prinsip dasar mencakup kontras rasio minimal 4.5:1 untuk teks, rule of thirds, serta penggunaan sistem grid 12 kolom agar layout seimbang.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Tentukan Brand Kit di Canva (Logo SVG/PNG, 3 palet warna hex utama, dan 2 tipografi standar).\n2. Langkah 2: Pilih dimensi kanvas sesuai platform (Instagram Feed 1080x1080, Story 1080x1920, atau Banner 1200x628).\n3. Langkah 3: Terapkan hierarki visual: Judul Utama (Headlines), Sub-headline, dan Call To Action (CTA).\n4. Langkah 4: Simpan dan ekspor berkas dalam format PNG resolusi tinggi atau PDF Print standar CMYK.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Promosi Produk Olahan Ubi Cilembu Sumedang:\nPelaku UMKM memposting foto produk tanpa teks dan warna redup, menghasilkan engagement rendah. Setelah mengikuti pelatihan, peserta mendesain banner Canva Pro dengan palet warna hangat (Amber & Warm Brown), headline berbobot tebal, dan tombol CTA "Pesan Sekarang via WhatsApp".\nHasil Terukur:\nTingkat klik iklan meningkat 320% dan konversi penjualan naik dari 5 transaksi menjadi 48 transaksi per minggu.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Brand Guidelines mini (kode HEX warna dan jenis font).\n* 3 Sampel materi promosi digital format PDF/PNG siap tayang.\n* Log lembar kerja desain revisi mandiri.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Hindari penggunaan lebih dari 3 jenis font dalam satu desain dan pastikan kontras teks tidak bertabrakan dengan background foto!'
      },
      {
        id: 'CVA-CH-2',
        title: 'Bab 2: Otomasi Dokumen Word & Formula Analisis Data Excel Perkantoran',
        jp: 6,
        competenceIndicator: 'Mampu menyusun Mail Merge otomatis di Word dan formula VLOOKUP/XLOOKUP di Excel',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nProduktivitas operator kantor modern bertumpu pada otomasi administrasi. Mail Merge menghubungkan database penerima dengan template naskah, menghemat ratusan jam kerja pengetikan berulang. Sementara Excel formula menyederhanakan rekonsiliasi data inventaris dan keuangan.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Siapkan tabel basis data di Microsoft Excel dengan baris header yang rapi tanpa sel merger.\n2. Langkah 2: Buka template surat dinas di Word, pilih menu Mailings > Start Mail Merge > Step-by-Step Wizard.\n3. Langkah 3: Sisipkan field nama, jabatan, alamat, dan nomor surat sesuai kolom database.\n4. Langkah 4: Lakukan preview hasil dan cetak massal ke format PDF satu berkas per penerima.\n5. Langkah 5: Pada Excel, gunakan rumus =XLOOKUP(lookup_value, lookup_array, return_array) untuk pencarian data akurat.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Distribusi Undangan Musrenbang Kecamatan:\nStaf administrasi kecamatan sebelumnya mengetik 350 undangan satu per satu selama 2 hari kerja. Melalui teknik Mail Merge terintegrasi Excel, 350 undangan ber-QR code penerima tercetak otomatis hanya dalam waktu 12 menit.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* File master template Word (.docx) dengan tag mail merge.\n* Database sumber Excel (.xlsx) dengan formula XLOOKUP.\n* Hasil ekspor PDF gabungan.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Pastikan tidak ada data sel bernilai #N/A atau error format tanggal sebelum proses merge dijalankan!'
      }
    ]
  },
  {
    id: 'MAT-08',
    kelasId: 'KLS-102',
    kelasTitle: 'Audit Pengadaan Barang/Jasa Berbasis Digital (E-Audit)',
    codeUnit: 'M.692000.008.01',
    title: 'Modul Ajar & Panduan Forensik: Audit Pengadaan Barang dan Jasa Berbasis E-Audit.pdf',
    description: 'Panduan e-Audit forensik data SPSE, investigasi kewajaran harga E-Katalog, dan deteksi anomali lelang pengadaan pemerintah.',
    fileType: 'pdf',
    fileSize: '7.1 MB',
    uploadedAt: '2026-08-04',
    isDigitalModule: true,
    completed: true,
    videoId: 'VID-05',
    videoTitle: 'Video Investigasi: Teknik Pengujian Forensik Digital Dokumen Pengadaan & E-Katalog LKPP',
    videoDuration: '34:45',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'EAUD-CH-1',
        title: 'Bab 1: Ekstraksi Log SPSE & Analisis Anomali Penawaran Harga',
        jp: 6,
        competenceIndicator: 'Mampu membaca log jejak audit SPSE, mendeteksi kesamaan IP address peserta lelang, dan analisis Benford Law',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nE-Audit Pengadaan Barang dan Jasa Pemerintah (PBJ) memanfaatkan data mentah Sistem Pengadaan Secara Elektronik (SPSE) LKPP. Auditor internal (APIP/Inspektorat) menguji integritas lelang melalui deteksi pola persekongkolan tender (collusive bidding), kesamaan metadata berkas penawaran, dan anomali jam upload dokumen penawaran.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Unduh paket audit lelang melalui aplikasi SiRUP dan portal SPSE Inaproc.\n2. Langkah 2: Lakukan audit jejak digital (Audit Trail Log) untuk memeriksa alamat IP, browser fingerprint, dan timestamp pengunggahan dokumen penawaran.\n3. Langkah 3: Analisis Metadata Berkas (Author, Creator, tanggal pembuatan file PDF peserta lelang yang berbeda).\n4. Langkah 4: Uji distribusi digit pertama angka penawaran menggunakan Hukum Benford (Benford\'s Law).\n5. Langkah 5: Susun Kertas Kerja Audit (KKA) temuan potensi benturan kepentingan atau persekongkolan.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Audit Pembangunan Gedung Laboratorium Vokasi:\nAuditor menemukan 3 perusahaan peserta lelang memasukkan penawaran dengan selisih harga hanya 0.1%. Pemeriksaan metadata digital membuktikan berkas penawaran ketiga perusahaan dibuat dari laptop yang sama dengan Microsoft Office Account identical.\nHasil Terukur:\nTender dibatalkan dan dilakukan tender ulang secara terbuka, menyelamatkan anggaran daerah senilai Rp 1.4 Miliar.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Kertas Kerja Pemeriksaan (KKP) e-Audit SPSE.\n* Laporan Hasil Analisis (LHA) Kesamaan Metadata File.\n* Rekomendasi Tindak Lanjut Perbaikan Sistem Pengadaan.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Kuasai dasar pembuktian hukum digital (Chain of Custody) agar temuan audit tidak digugurkan saat sanggahan rekanan!'
      }
    ]
  },
  {
    id: 'MAT-09',
    kelasId: 'KLS-104',
    kelasTitle: 'Pelatihan Kerja Bisnis & Manajemen Perusahaan Swasta (KBLI 78425)',
    codeUnit: 'M.702090.004.01',
    title: 'Buku Ajar Bisnis: Manajemen Operasional & Standar Kerja Perusahaan Swasta (KBLI 78425).pdf',
    description: 'Panduan tata kelola operasional perusahaan swasta, penyusunan SOP baku, sistem KPI karyawan, dan efisiensi rantai pasok.',
    fileType: 'pdf',
    fileSize: '6.2 MB',
    uploadedAt: '2026-08-05',
    isDigitalModule: true,
    completed: false,
    videoId: 'VID-06',
    videoTitle: 'Video Panduan Eksekutif: Manajemen Operasional Bisnis, SOP & Evaluasi Kinerja KPI',
    videoDuration: '26:15',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'BM-CH-1',
        title: 'Bab 1: Perancangan SOP Bisnis Berstandar ISO 9001:2015 & Matriks RACI',
        jp: 6,
        competenceIndicator: 'Mampu menyusun dokumen SOP lintas fungsi dan memetakan penanggung jawab dengan matriks RACI',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nKerapian operasional bisnis swasta ditentukan oleh standarisasi alur kerja (SOP). Standar ISO 9001:2015 mewajibkan pendekatan berbasis proses (Process Approach) dan manajemen risiko (Risk-based Thinking) guna memastikan mutu layanan konsisten dan kepuasan pelanggan terjamin.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Petakan peta proses bisnis utama (Core), pendukung (Support), dan manajemen (Management).\n2. Langkah 2: Susun diagram alur menggunakan notasi standar BPMN (Swimlane Diagram).\n3. Langkah 3: Tetapkan kriteria keberhasilan dan batas waktu (SLA) setiap tahapan aktivitas.\n4. Langkah 4: Tentukan penanggung jawab dengan matriks RACI (Responsible, Accountable, Consulted, Informed).\n5. Langkah 5: Lakukan uji coba implementasi (walkthrough test) dan pengesahan Direksi.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Efisiensi Perusahaan Manufaktur Makanan Olahan:\nSebelumnya proses penerimaan bahan baku sering telat karena tidak ada SOP jelas siapa yang memeriksa kualitas barang. Setelah pembuatan SOP dan matriks RACI, waktu tunggu bahan baku dipangkas 45% dan zero defect tercapai.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Dokumen SOP resmi dengan lembar pengesahan dan riwayat revisi.\n* Diagram alir Swimlane BPMN 2.0.\n* Matriks RACI departemen operasional.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Pastikan setiap langkah kerja memiliki PIC (Person in Charge) tunggal yang Accountable untuk mencegah lempar tanggung jawab!'
      }
    ]
  },
  {
    id: 'MAT-10',
    kelasId: 'KLS-105',
    kelasTitle: 'Pelatihan Kerja TIK & Software Engineering Swasta (KBLI 78422)',
    codeUnit: 'J.620100.004.02',
    title: 'Modul Praktikum Software Engineering & Arsitektur Cloud Modern (KBLI 78422).pdf',
    description: 'Panduan full-stack web developer: React, Node.js, arsitektur microservices, clean code, database indexing, dan otomatisasi CI/CD.',
    fileType: 'pdf',
    fileSize: '8.3 MB',
    uploadedAt: '2026-08-06',
    isDigitalModule: true,
    completed: false,
    videoId: 'VID-07',
    videoTitle: 'Video Workshop: Full-Stack Web Development, Arsitektur RESTful API & Deployment CI/CD',
    videoDuration: '40:20',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'TIK-CH-1',
        title: 'Bab 1: Arsitektur REST API Aman, Token JWT, & Sanitasi Input OWASP',
        jp: 8,
        competenceIndicator: 'Mampu membangun API backend terenkripsi dengan mitigasi OWASP Top 10 Security Risks',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nRekayasa perangkat lunak modern menuntut keamanan sejak tahap desain (Security by Design). API endpoints harus terlindungi dari serangan SQL Injection, Cross-Site Scripting (XSS), dan Broken Object Level Authorization (BOLA) menggunakan otentikasi token JWT bertanda tangan digital RS256/HS256.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Inisialisasi arsitektur Express/NestJS dengan pemisahan Controller, Service, dan Repository layer.\n2. Langkah 2: Pasang middleware Helmet, CORS whitelist ketat, dan Rate Limiting (misal 100 req/menit).\n3. Langkah 3: Terapkan skema validasi input otomatis (Zod / Joi) pada setiap request body dan URL params.\n4. Langkah 4: Enkripsi kata sandi menggunakan Argon2id atau Bcrypt salt factor 12.\n5. Langkah 5: Buat pipeline GitHub Actions untuk unit test dan audit kerentanan otomatis (npm audit / Snyk).\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Aplikasi Pelayanan Publik Daerah:\nAplikasi lama rentan kebocoran data karena SQL Injection pada form pencarian KTP. Tim pengembang melakukan refactoring dengan ORM Prisma bertipe aman dan sanitasi input. Hasil pengujian pentest pihak ketiga menghasilkan score A+ tanpa kerentanan kritis.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Repositori kode sumber di GitHub/GitLab dengan commit message semantik.\n* Dokumentasi API Swagger/OpenAPI 3.0 interaktif.\n* Laporan hasil unit testing (coverage > 80%).\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Jangan pernah menyimpan credential rahasia di repositori git! Selalu gunakan berkas .env dan secrets manager terisolasi.'
      }
    ]
  },
  {
    id: 'MAT-11',
    kelasId: 'KLS-106',
    kelasTitle: 'Konsultasi & Audit Keamanan Informasi / IT Audit ISO 27001 (KBLI 62021)',
    codeUnit: 'J.620200.007.01',
    title: 'Panduan Audit Siber & Implementasi Keamanan Informasi ISO 27001 (KBLI 62021).pdf',
    description: 'Panduan konsultasi ISMS (Information Security Management System), asesmen risiko keamanan data, dan respons insiden siber CSIRT.',
    fileType: 'pdf',
    fileSize: '6.9 MB',
    uploadedAt: '2026-08-07',
    isDigitalModule: true,
    completed: true,
    videoId: 'VID-08',
    videoTitle: 'Video Audit Siber: Implementasi Standar ISO 27001:2022 & Mitigasi Insiden CSIRT Pemda',
    videoDuration: '31:50',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'SEC-CH-1',
        title: 'Bab 1: Penilaian Risiko Keamanan Informasi (Risk Assessment & Statement of Applicability)',
        jp: 6,
        competenceIndicator: 'Mampu menyusun matriks risiko ancaman kerentanan dan menyusun dokumen SoA ISO 27001:2022',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nISO/IEC 27001:2022 memperkenalkan 93 kendali keamanan yang terbagi dalam 4 tema: Organizational, People, Physical, dan Technological. Fokus utama adalah menjamin kerahasiaan (Confidentiality), integritas (Integrity), dan ketersediaan (Availability) aset data organisasi.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Identifikasi dan klasifikasi seluruh aset informasi (Data Primer, Server, Jaringan, Personil).\n2. Langkah 2: Identifikasi potensi ancaman (Threats) dan kerentanan (Vulnerabilities) pada masing-masing aset.\n3. Langkah 3: Hitung skor risiko: Risk = Likelihood (Peluang) x Impact (Dampak).\n4. Langkah 4: Tentukan opsi penanganan risiko: Mitigate (Terapkan kendali), Transfer (Asuransi), Avoid (Hentikan proses), atau Accept.\n5. Langkah 5: Dokumentasikan Statement of Applicability (SoA) memuat status implementasi 93 kendali keamanan.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Pusat Data Pemerintah Daerah:\nServer database kependudukan menghadapi risiko serangan ransomware akibat port RDP terbuka. Melalui risk assessment ISO 27001, tim menutup port publik, menerapkan autentikasi VPN multi-faktor (MFA), dan mengaktifkan immutable backup. Saat serangan siber terjadi, data 100% pulih dalam 20 menit tanpa kehilangan bit data.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Risk Assessment & Treatment Plan Matrix.\n* Dokumen resmi Statement of Applicability (SoA) ISO 27001:2022.\n* Prosedur Operasional Standar Incident Response CSIRT.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Pastikan setiap kendali yang di-exclude pada SoA memiliki justifikasi teknis dan hukum yang kuat!'
      }
    ]
  },
  {
    id: 'MAT-12',
    kelasId: 'KLS-107',
    kelasTitle: 'Aktivitas Konsultasi Manajemen Organisasi & Tata Kelola Bisnis (KBLI 70209)',
    codeUnit: 'M.702090.012.01',
    title: 'Buku Kerja Konsultasi Tata Kelola Bisnis, SOP & Manajemen Risiko (KBLI 70209).pdf',
    description: 'Panduan intervensi organisasi, audit operasional manajemen, analisis beban kerja (ABK), dan strategi restrukturisasi korporasi.',
    fileType: 'pdf',
    fileSize: '5.8 MB',
    uploadedAt: '2026-08-08',
    isDigitalModule: true,
    completed: false,
    videoId: 'VID-09',
    videoTitle: 'Video Konsultasi: Restrukturisasi Organisasi, Good Corporate Governance & Manajemen Risiko',
    videoDuration: '29:40',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'ORG-CH-1',
        title: 'Bab 1: Analisis Beban Kerja (ABK) & Desain Struktur Organisasi Agile',
        jp: 6,
        competenceIndicator: 'Mampu mengukur kebutuhan riil personil (Full Time Equivalent - FTE) dan merancang bagan organisasi responsif',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nKonsultan manajemen organisasi membantu institusi memangkas redundansi birokrasi dan ketimpangan beban kerja. Metode FTE (Full Time Equivalent) menghitung volume jam kerja efektif per tahun (standar 1.250 jam/tahun) dibandingkan dengan output tugas jabatan.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Kumpulkan uraian jabatan (Job Description) dan log aktivitas harian personil.\n2. Langkah 2: Tentukan waktu standar (Standard Time) untuk menyelesaikan satu satuan hasil kerja.\n3. Langkah 3: Hitung Beban Kerja = Volume Kerja x Waktu Standar.\n4. Langkah 4: Hitung Kebutuhan Pegawai = Total Beban Kerja / Jam Kerja Efektif Tahunan.\n5. Langkah 5: Desain struktur organisasi baru yang datar (flat organization) untuk mempercepat pengambilan keputusan.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Rumah Sakit Swasta:\nUnit logistik farmasi mengalami keluhan keterlambatan obat. Hasil ABK membuktikan staf administrasi memiliki nilai FTE 1.78 (overload akut), sementara staf pengarsipan hanya 0.42 (underload). Setelah reallokasi tugas dan digitalisasi barcode, antrean resep obat berkurang dari 45 menit menjadi 12 menit.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Lembar Kerja Analisis Beban Kerja (ABK) per jabatan.\n* Peta Struktur Organisasi Eksisting vs Rekomendasi (To-Be).\n* Laporan Rekomendasi Konsultasi Manajemen untuk Dewan Direksi.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Validasi waktu standar dengan observasi langsung, bukan semata asumsi karyawan agar perhitungan objektif!'
      }
    ]
  },
  {
    id: 'MAT-13',
    kelasId: 'KLS-111',
    kelasTitle: 'Konsultasi & Penyelenggaraan Evaluasi Uji Pendidikan Vokasi (KBLI 85500)',
    codeUnit: 'P.855000.005.01',
    title: 'Modul Penyelenggaraan Uji Kompetensi & Asesmen Pendidikan Vokasi (KBLI 85500).pdf',
    description: 'Panduan tata kelola Tempat Uji Kompetensi (TUK), penyusunan Materi Uji Kompetensi (MUK), dan supervisi evaluasi hasil belajar vokasi.',
    fileType: 'pdf',
    fileSize: '5.6 MB',
    uploadedAt: '2026-08-09',
    isDigitalModule: true,
    completed: false,
    videoId: 'VID-13',
    videoTitle: 'Video Asesmen: Standardisasi Instrumen Uji Kompetensi & Verifikasi Tempat Uji (TUK)',
    videoDuration: '27:10',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'EVOK-CH-1',
        title: 'Bab 1: Verifikasi Kelayakan Teknis TUK & Penyusunan Perangkat Asesmen MUK',
        jp: 6,
        competenceIndicator: 'Mampu memverifikasi sarana prasarana TUK sesuai standar BNSP dan menyusun instrumen observasi demonstrasi',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nPenyelenggaraan evaluasi pendidikan vokasi mensyaratkan lingkungan uji yang merefleksikan tempat kerja sesungguhnya (Authentic Assessment). Tempat Uji Kompetensi (TUK) harus diverifikasi secara berkala untuk memastikan ketersediaan alat, bahan habis pakai, dan kepatuhan K3 keselamatan kerja.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Pelajari skema sertifikasi dan daftar alat/bahan yang dipersyaratkan.\n2. Langkah 2: Lakukan inspeksi fisik TUK menggunakan Formulir Checklist Verifikasi TUK.\n3. Langkah 3: Periksa kelayakan kalibrasi alat ukur dan sertifikat kelaikan mesin/perangkat.\n4. Langkah 4: Rancang Materi Uji Kompetensi (MUK): Soal Tertulis, Panduan Wawancara, dan Lembar Ceklis Observasi Praktik (FR.IA.01).\n5. Langkah 5: Terbitkan Berita Acara Kelayakan TUK yang ditandatangani Manajer TUK dan Tim Asesor.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Sertifikasi Siswa SMK Kejuruan Otomotif & Digital Marketing:\nLPK MSR menyelenggarakan uji kompetensi untuk 120 siswa kejuruan. Tim melakukan verifikasi TUK Sewaktu di kampus mitra, memastikan 30 PC terkoneksi internet stabil dan software berlisensi. Asesmen berjalan tertib dan 114 siswa dinyatakan Kompeten (K) berhak memperoleh sertifikat BNSP.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Berita Acara Verifikasi Tempat Uji Kompetensi (TUK).\n* Buku Panduan Perangkat Asesmen Lengkap (MUK).\n* Rekapitulasi Hasil Asesmen dan Lembar Kepuasan Asesi.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Pastikan rasio jumlah peserta dengan alat uji tidak melebihi kapasitas agar setiap asesi diobservasi secara adil!'
      }
    ]
  },
  {
    id: 'MAT-14',
    kelasId: 'KLS-112',
    kelasTitle: 'Manajemen Fungsi SDM & Asesmen Talenta Kerja Terpadu (KBLI 78300)',
    codeUnit: 'M.783000.009.01',
    title: 'Buku Panduan Manajemen Fungsi SDM Terpadu & Talent Pool Mapping (KBLI 78300).pdf',
    description: 'Panduan Human Capital Management: 9-Box Grid Talent Matrix, penyusunan kamus kompetensi jabatan, dan succession planning berbasis kinerja.',
    fileType: 'pdf',
    fileSize: '6.4 MB',
    uploadedAt: '2026-08-10',
    isDigitalModule: true,
    completed: false,
    videoId: 'VID-14',
    videoTitle: 'Video Strategi SDM: Pemetaan Matriks Kompetensi, Talent Pool & Succession Planning',
    videoDuration: '33:20',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'HR-CH-1',
        title: 'Bab 1: Pemetaan Talenta 9-Box Grid & Penyusunan Matriks Kompetensi Karyawan',
        jp: 6,
        competenceIndicator: 'Mampu memetakan posisi karyawan pada matriks Kinerja vs Potensi (9-Box Grid) dan merancang Individual Development Plan',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nManajemen fungsi SDM strategis menghubungkan kapabilitas karyawan dengan tujuan jangka panjang organisasi. Matriks 9-Box Grid membagi talenta menjadi 9 kuadran berdasarkan dua sumbu: Kinerja Historis (Performance) dan Potensi Pertumbuhan Masa Depan (Potential), memisahkan kelompok "Star Player" dengan "Underperformer".\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Kumpulkan data skor Key Performance Indicators (KPI) 2 tahun terakhir.\n2. Langkah 2: Lakukan asesmen potensi (Learning Agility, Leadership Drive, Cultural Fit).\n3. Langkah 3: Petakan setiap karyawan ke dalam kuadran 9-Box Grid.\n4. Langkah 4: Tentukan strategi intervensi: Fast-Track Promosi untuk Box 1 (Stars), Mentoring untuk Box 2 & 3, dan Performance Improvement Plan (PIP) untuk Box 9.\n5. Langkah 5: Susun Individual Development Plan (IDP) dengan metode 70:20:10 (70% on-job, 20% mentoring, 10% pelatihan kelas).\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Succession Planning BUMD Perbankan Daerah:\nPerusahaan menghadapi krisis regenerasi karena 12 pimpinan cabang memasuki usia pensiun. Melalui pemetaan 9-box talent grid, diidentifikasi 18 staf muda potensial yang kemudian diikutkan program akselerasi kepemimpinan. Dalam 6 bulan, seluruh posisi pimpinan cabang terisi dari internal tanpa perlu rekrutmen eksternal yang mahal.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Peta Matriks 9-Box Grid karyawan per divisi.\n* Dokumen Kamus Kompetensi Teknis & Manajerial Perusahaan.\n* Format Individual Development Plan (IDP) resmi bertanda tangan.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Pastikan kriteria "Potensi" dinilai melalui asesmen kompetensi yang valid, bukan sekadar opini subjektif atasan!'
      }
    ]
  },
  {
    id: 'MAT-15',
    kelasId: 'KLS-113',
    kelasTitle: 'Integrasi Sistem Komputer & Disaster Recovery Planning (KBLI 62090)',
    codeUnit: 'J.620900.003.01',
    title: 'Modul Integrasi Server, Jaringan & Disaster Recovery Planning (KBLI 62090).pdf',
    description: 'Panduan perancangan sistem redundansi tinggi (High Availability), strategi backup 3-2-1, simulasi failover cloud, dan RPO/RTO.',
    fileType: 'pdf',
    fileSize: '7.8 MB',
    uploadedAt: '2026-08-11',
    isDigitalModule: true,
    completed: false,
    videoId: 'VID-15',
    videoTitle: 'Video Praktik IT: Arsitektur Cloud Hybrid, Clustering Server & Simulasi Failover DRP',
    videoDuration: '35:50',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'DRP-CH-1',
        title: 'Bab 1: Penetapan Metrik RTO/RPO & Desain Topologi Server High Availability',
        jp: 6,
        competenceIndicator: 'Mampu menghitung batas toleransi Recovery Time Objective (RTO) dan Recovery Point Objective (RPO) sistem kritis',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nKelangsungan bisnis (Business Continuity) mewajibkan arsitektur TI tahan terhadap bencana alam, pemadaman listrik total, atau kegagalan perangkat keras. Dua metrik kunci yang memandu DRP adalah:\n- RTO (Recovery Time Objective): Waktu maksimal sistem boleh down sebelum layanan kembali normal.\n- RPO (Recovery Point Objective): Batas maksimal kehilangan data yang dapat ditolerir organisasi diukur dalam satuan waktu.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Lakukan Business Impact Analysis (BIA) untuk menentukan aplikasi prioritas Tier-1, Tier-2, dan Tier-3.\n2. Langkah 2: Rancang aturan replikasi database (Synchronous / Asynchronous) antara Data Center Utama dan Disaster Recovery Center (DRC).\n3. Langkah 3: Terapkan aturan backup 3-2-1: 3 salinan data, disimpan pada 2 media berbeda, dengan 1 salinan di lokasi offsite/cloud terisolasi.\n4. Langkah 4: Rancang playbook prosedur penanganan darurat (Disaster Declaration Protocol).\n5. Langkah 5: Lakukan simulasi pemadaman paksa (Unannounced Fire Drill) minimal satu kali setahun.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Pusat Layanan Kependudukan & Pajak Daerah:\nTerjadi kebakaran trafo listrik di gedung data center induk. Sistem otomatis mendeteksi kegagalan (heartbeat failure) dan mengalihkan traffic DNS (Automated Failover) ke server cloud DRC di lokasi berbeda dalam waktu 90 detik (RTO < 2 menit). Nol kehilangan data transaksi pajak dicatat masyarakat.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Dokumen Disaster Recovery Plan (DRP) lengkap nomor kontak darurat.\n* Topologi Jaringan & Arsitektur Sistem High Availability.\n* Laporan Berita Acara Simulasi Disaster Drill & Uji Coba Failover.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Uji restore backup secara berkala! Backup yang tidak pernah diuji restore sama dengan tidak memiliki backup sama sekali.'
      }
    ]
  },
  {
    id: 'MAT-16',
    kelasId: 'KLS-114',
    kelasTitle: 'Manajemen Penerbitan & Distribusi Modul Pembelajaran Vokasi (KBLI 47612)',
    codeUnit: 'G.476120.002.01',
    title: 'Panduan Standarisasi Penerbitan & Distribusi Modul Vokasi Ber-ISBN (KBLI 47612).pdf',
    description: 'Panduan tata kelola editorial buku ajar vokasi, pendaftaran ISBN di Perpustakaan Nasional RI, manajemen hak cipta, dan distribusi e-book.',
    fileType: 'pdf',
    fileSize: '5.2 MB',
    uploadedAt: '2026-08-12',
    isDigitalModule: true,
    completed: false,
    videoId: 'VID-16',
    videoTitle: 'Video Penerbitan: Standar Penulisan Buku Ajar Ber-ISBN & Hak Cipta Modul Vokasi',
    videoDuration: '25:40',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'PUB-CH-1',
        title: 'Bab 1: Standar Struktur Modul Ajar Vokasi & Prosedur Registrasi ISBN Perpusnas',
        jp: 4,
        competenceIndicator: 'Mampu menyusun kerangka anatomi buku ajar vokasi ber-ISBN dan mengurus legalitas Hak Cipta HKI',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nBuku ajar dan modul vokasi yang bermutu harus memenuhi kaidah keilmuan, memiliki nomor International Standard Book Number (ISBN) dari Perpusnas, dan dilindungi Hak Cipta (UU No. 28/2014). Anatomi buku mencakup Preliminaries (Kata Pengantar, Daftar Isi), Bagian Utama (Bab, Capaian Pembelajaran, Rangkuman, Latihan Soal), dan Postliminaries (Glosarium, Indeks, Biodata Penulis).\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Lakukan penulisan draf modul berbasis silabus kompetensi SKKNI.\n2. Langkah 2: Proses penyuntingan naskah (Copy Editing) dan uji plagiarisme (Turnitin < 20%).\n3. Langkah 3: Desain tata letak (Layouting InDesign) dan sampul buku sesuai pedoman ukuran baku UNESCO (15.5 x 23 cm).\n4. Langkah 4: Ajukan permohonan ISBN online ke portal isbn.perpusnas.go.id dengan melampirkan Dummy Buku dan Surat Pernyataan Keaslian.\n5. Langkah 5: Serahkan 2 eksemplar cetak ke Perpusnas dan 1 eksemplar ke Perpustakaan Daerah sesuai UU Serah Simpan Karya Cetak dan Karya Rekam.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Publikasi Buku Seri Pelatihan UMKM LPK MSR:\nLPK MSR menerbitkan seri buku ajar "Digital Marketing Praktis untuk UMKM". Modul diberi ISBN resmi dan barcode cetak, didistribusikan kepada 500 peserta pelatihan se-Jawa Barat. Kredibilitas lembaga meningkat dan buku diakui sebagai portofolio resmi instruktur di hadapan tim asesor BNSP.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Sertifikat ISBN resmi terbitan Perpustakaan Nasional RI.\n* Sampel Draf Berkas Buku Ajar ber-ISBN format PDF/Print.\n* Surat Bukti Pencatatan Hak Cipta Kementerian Hukum dan HAM.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Pastikan judul pada formulir permohonan ISBN identik persis dengan judul pada halaman judul dan sampul depan buku!'
      }
    ]
  },
  {
    id: 'MAT-17',
    kelasId: 'KLS-115',
    kelasTitle: 'Metodologi Penelitian Rekayasa & Riset Andragogi Terapan (KBLI 72109)',
    codeUnit: 'M.721090.001.01',
    title: 'Metodologi Riset Rekayasa Terapan & Andragogi Vokasi Lanjutan (KBLI 72109).pdf',
    description: 'Panduan penelitian ilmiah terapan, riset andragogi orang dewasa, metodologi eksperimen kuasi di bengkel vokasi, dan penulisan jurnal.',
    fileType: 'pdf',
    fileSize: '6.7 MB',
    uploadedAt: '2026-08-13',
    isDigitalModule: true,
    completed: false,
    videoId: 'VID-17',
    videoTitle: 'Video Riset Terapan: Desain Eksperimen Kuasi Andragogi & Publikasi Ilmiah Vokasi',
    videoDuration: '36:10',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    videoThumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=80',
    chapters: [
      {
        id: 'RND-CH-1',
        title: 'Bab 1: Desain Eksperimen Kuasi Andragogi (Pretest-Posttest Control Group Design)',
        jp: 6,
        competenceIndicator: 'Mampu menyusun proposal penelitian terapan vokasi, menguji validitas instrumen riset, dan analisis statistik inferensial',
        content: '### 1. Landasan Teori & Kerangka Konsep Mendalam\nRiset andragogi vokasi berfokus pada efektivitas metode pembelajaran praktis bagi pembelajar dewasa yang memiliki pengalaman kerja sebelumnya. Desain kuasi eksperimen membandingkan kelompok perlakuan (misal metode Blended Learning interaktif) dengan kelompok kontrol konvensional untuk menguji peningkatan kompetensi terukur.\n\n### 2. Standar Operasional Prosedur (SOP) Langkah-demi-Langkah\n1. Langkah 1: Rumuskan hipotesis kerja yang dapat diuji secara empiris.\n2. Langkah 2: Kembangkan instrumen tes kompetensi dan uji validitas konstruk serta reliabilitas (Cronbach\'s Alpha > 0.70).\n3. Langkah 3: Lakukan Pre-Test pada kelompok perlakuan dan kelompok kontrol.\n4. Langkah 4: Berikan intervensi pembelajaran terstandar selama durasi tertentu (misal 40 JP).\n5. Langkah 5: Lakukan Post-Test dan uji beda menggunakan Independent Sample T-Test atau ANOVA.\n\n### 3. Contoh Nyata & Studi Kasus Lapangan Riil\n🏢 Skenario Riil Riset Pembelajaran Micro-Learning ASN di Pemda:\nPeneliti menguji efektivitas modul micro-learning digital 15 menit per hari dibandingkan kuliah tatap muka 8 jam berturut-turut pada 80 ASN. Hasil uji statistik menunjukkan kelompok micro-learning memiliki retensi memori 42% lebih tinggi dan tingkat kelulusan CBT 96%.\nHasil Terukur:\nRekomendasi riset diimplementasikan menjadi kebijakan resmi Badan Kepegawaian Daerah dalam penyelenggaraan Diklat ASN berkelanjutan.\n\n### 4. Format Bukti Portofolio Asesmen (VAT-M)\n* Proposal Penelitian Riset Terapan lengkap instrumen uji.\n* Lembar Output Hasil Olah Data SPSS/R-Studio (Uji Normalitas, Homogenitas, & Uji T).\n* Naskah Manuskrip Artikel Ilmiah siap publikasi pada Jurnal Terakreditasi SINTA.\n\n### 5. Titik Kritis Asesor & Tips Keberhasilan\n⚠️ Titik Kritis Asesor: Pastikan kelompok perlakuan dan kontrol memiliki karakteristik awal yang homogen sebelum intervensi dimulai!'
      }
    ]
  }

];

export const initialVideoMateri: VideoMateri[] = [
  {
    id: 'VID-01',
    kelasId: 'KLS-101',
    kelasTitle: 'Sistem Pemerintahan Berbasis Elektronik (SPBE) & Digital Leadership',
    title: 'Video Pembelajaran: Konsep Dasar dan Filosofi SPBE Terintegrasi & Perpres 95/2018',
    duration: '24:15',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    completed: true,
    views: 182
  },
  {
    id: 'VID-02',
    kelasId: 'KLS-100',
    kelasTitle: 'Strategi Digital Marketing & E-Commerce TikTok Shop & Shopee untuk UMKM',
    title: 'Tutorial Studio: Setting Up Toko Online, Katalog Produk & Kasir QRIS',
    duration: '18:40',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    completed: false,
    views: 240
  },
  {
    id: 'VID-03',
    kelasId: 'KLS-103',
    kelasTitle: 'Certified Master Trainer BNSP (Level 6)',
    title: 'Simulasi Micro-Teaching: 14 Unit Standar SKKNI No. 333/2020 Level 6 Master Trainer',
    duration: '32:10',
    thumbnail: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    completed: true,
    views: 115
  },
  {
    id: 'VID-04',
    kelasId: 'KLS-100B',
    kelasTitle: 'Pelatihan Praktis Desain Grafis Canva & Operator Komputer Perkantoran',
    title: 'Video Praktikum: Desain Konten Promosi Canva Pro & Otomasi Dokumen Kantor Word/Excel',
    duration: '28:30',
    thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    completed: false,
    views: 165
  },
  {
    id: 'VID-05',
    kelasId: 'KLS-102',
    kelasTitle: 'Audit Pengadaan Barang/Jasa Berbasis Digital (E-Audit)',
    title: 'Video Investigasi: Teknik Pengujian Forensik Digital Dokumen Pengadaan & E-Katalog LKPP',
    duration: '34:45',
    thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    completed: true,
    views: 142
  },
  {
    id: 'VID-06',
    kelasId: 'KLS-104',
    kelasTitle: 'Pelatihan Kerja Bisnis & Manajemen Perusahaan Swasta (KBLI 78425)',
    title: 'Video Panduan Eksekutif: Manajemen Operasional Bisnis, SOP & Evaluasi Kinerja KPI',
    duration: '26:15',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4',
    completed: false,
    views: 98
  },
  {
    id: 'VID-07',
    kelasId: 'KLS-105',
    kelasTitle: 'Pelatihan Kerja TIK & Software Engineering Swasta (KBLI 78422)',
    title: 'Video Workshop: Full-Stack Web Development, Arsitektur RESTful API & Deployment CI/CD',
    duration: '40:20',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
    completed: false,
    views: 210
  },
  {
    id: 'VID-08',
    kelasId: 'KLS-106',
    kelasTitle: 'Konsultasi & Audit Keamanan Informasi / IT Audit ISO 27001 (KBLI 62021)',
    title: 'Video Audit Siber: Implementasi Standar ISO 27001:2022 & Mitigasi Insiden CSIRT Pemda',
    duration: '31:50',
    thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    completed: true,
    views: 128
  },
  {
    id: 'VID-09',
    kelasId: 'KLS-107',
    kelasTitle: 'Aktivitas Konsultasi Manajemen Organisasi & Tata Kelola Bisnis (KBLI 70209)',
    title: 'Video Konsultasi: Restrukturisasi Organisasi, Good Corporate Governance & Manajemen Risiko',
    duration: '29:40',
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    completed: false,
    views: 89
  },
  {
    id: 'VID-10',
    kelasId: 'KLS-108',
    kelasTitle: 'Certified Senior Trainer BNSP (Level 5) - 17 Unit SKKNI',
    title: 'Video Pembelajaran: Perancangan Program Pelatihan Kerja & Metodologi Senior Trainer',
    duration: '30:45',
    thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    completed: false,
    views: 176
  },
  {
    id: 'VID-11',
    kelasId: 'KLS-109',
    kelasTitle: 'Certified Trainer BNSP (Level 4) - 14 Unit SKKNI',
    title: 'Video Pembelajaran: Penyusunan RPP (Lesson Plan) & Teknik Pengelolaan Kelas Andragogi',
    duration: '27:30',
    thumbnail: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    completed: false,
    views: 154
  },
  {
    id: 'VID-12',
    kelasId: 'KLS-110',
    kelasTitle: 'Certified Asisten Trainer BNSP (Level 3) - 9 Unit SKKNI',
    title: 'Video Pembelajaran: Pengelolaan Media, Bahan Ajar & Fasilitasi Praktikum Vokasi',
    duration: '22:15',
    thumbnail: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    completed: true,
    views: 139
  },
  {
    id: 'VID-13',
    kelasId: 'KLS-111',
    kelasTitle: 'Konsultasi & Penyelenggaraan Evaluasi Uji Pendidikan Vokasi (KBLI 85500)',
    title: 'Video Asesmen: Standardisasi Instrumen Uji Kompetensi & Verifikasi Tempat Uji (TUK)',
    duration: '27:10',
    thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4',
    completed: false,
    views: 95
  },
  {
    id: 'VID-14',
    kelasId: 'KLS-112',
    kelasTitle: 'Manajemen Fungsi SDM & Asesmen Talenta Kerja Terpadu (KBLI 78300)',
    title: 'Video Strategi SDM: Pemetaan Matriks Kompetensi, Talent Pool & Succession Planning',
    duration: '33:20',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
    completed: false,
    views: 104
  },
  {
    id: 'VID-15',
    kelasId: 'KLS-113',
    kelasTitle: 'Integrasi Sistem Komputer & Disaster Recovery Planning (KBLI 62090)',
    title: 'Video Praktik IT: Arsitektur Cloud Hybrid, Clustering Server & Simulasi Failover DRP',
    duration: '35:50',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    completed: false,
    views: 112
  },
  {
    id: 'VID-16',
    kelasId: 'KLS-114',
    kelasTitle: 'Manajemen Penerbitan & Distribusi Modul Pembelajaran Vokasi (KBLI 47612)',
    title: 'Video Penerbitan: Standar Penulisan Buku Ajar Ber-ISBN & Hak Cipta Modul Vokasi',
    duration: '25:40',
    thumbnail: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    completed: false,
    views: 86
  },
  {
    id: 'VID-17',
    kelasId: 'KLS-115',
    kelasTitle: 'Metodologi Penelitian Rekayasa & Riset Andragogi Terapan (KBLI 72109)',
    title: 'Video Riset Terapan: Desain Eksperimen Kuasi Andragogi & Publikasi Ilmiah Vokasi',
    duration: '36:10',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    completed: false,
    views: 92
  }
];

export const initialQuizzes: Quiz[] = [
  {
    id: 'QUIZ-01',
    kelasId: 'KLS-100',
    kelasTitle: 'Strategi Digital Marketing & E-Commerce TikTok Shop & Shopee untuk UMKM',
    title: 'CBT Evaluasi: Digital Marketing UMKM, Copywriting & E-Commerce Settlement',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-100-1',
        question: 'Dalam algoritma TikTok Shop, parameter apa yang paling menentukan traffic organik video katalog produk masuk ke FYP pembeli potensial?',
        options: [
          "A. Durasi tontonan (Watch Time) dan retensi video 3 detik pertama.",
          "B. Jumlah video yang diunggah dalam satu hari tanpa jeda waktu.",
          "C. Harga produk yang dinaikkan 5 kali lipat sebelum diskon.",
          "D. Warna background video yang selalu menggunakan latar belakang putih polos."
],
        correctOptionIndex: 0,
        explanation: 'Retensi 3 detik pertama (Hook) dan rata-rata watch time adalah sinyal algoritma tertinggi untuk merekomendasikan video produk kepada audiens luas.'
      },
      {
        id: 'Q-KLS-100-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Strategi Digital Marketing & E-Commerce TikTok Shop & Shopee untuk UMKM?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-100-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch Umum UMKM - Angkatan I?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-100-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-02',
    kelasId: 'KLS-100B',
    kelasTitle: 'Pelatihan Praktis Desain Grafis Canva & Operator Komputer Perkantoran',
    title: 'CBT Evaluasi: Desain Grafis Canva Pro, Tipografi & Otomasi Dokumen Kantor',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-100B-1',
        question: 'Manakah kombinasi formula dan fungsi Word yang tepat untuk mencetak ratusan surat dinas personal secara otomatis dari database Excel?',
        options: [
          "A. Copy-Paste manual dari setiap sel Excel ke Word.",
          "B. Mailings > Start Mail Merge > Step-by-Step Mail Merge Wizard terhubung file .xlsx.",
          "C. Save As format .txt lalu cetak langsung.",
          "D. Mengetik ulang nama penerima satu per satu pada lembar baru."
],
        correctOptionIndex: 1,
        explanation: 'Fitur Mail Merge mengintegrasikan master template Word dengan tabel basis data Excel sehingga ratusan dokumen naskah dinas terisi secara instan.'
      },
      {
        id: 'Q-KLS-100B-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Pelatihan Praktis Desain Grafis Canva & Operator Komputer Perkantoran?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-100B-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Vokasi Siap Kerja - Angkatan II?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-100B-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-03',
    kelasId: 'KLS-101',
    kelasTitle: 'Sistem Pemerintahan Berbasis Elektronik (SPBE) & Digital Leadership',
    title: 'CBT Evaluasi: Arsitektur SPBE Nasional, E-Office & Keamanan Informasi Publik',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-101-1',
        question: 'Berdasarkan Perpres No. 95 Tahun 2018, apa sasaran utama arsitektur terintegrasi SPBE bagi instansi pemerintah?',
        options: [
          "A. Menghilangkan kebutuhan pegawai operasional di seluruh kantor dinas.",
          "B. Mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, dan akuntabel melalui interoperabilitas sistem.",
          "C. Mengalokasikan 90% APBD hanya untuk pengadaan server fisik lokal di setiap bidang.",
          "D. Menutup seluruh akses publik terhadap informasi data statistik daerah."
],
        correctOptionIndex: 1,
        explanation: 'Arsitektur SPBE meniadakan aplikasi silo dan menghubungkan layanan pemerintahan untuk efisiensi birokrasi dan akuntabilitas publik.'
      },
      {
        id: 'Q-KLS-101-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Sistem Pemerintahan Berbasis Elektronik (SPBE) & Digital Leadership?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-101-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Angkatan I - ASN 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-101-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-04',
    kelasId: 'KLS-102',
    kelasTitle: 'Audit Pengadaan Barang/Jasa Berbasis Digital (E-Audit)',
    title: 'CBT Evaluasi: E-Audit Pengadaan Barang & Jasa, Forensik Log & Deteksi Anomali',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-102-1',
        question: 'Metode pengujian statistik apakah yang lazim digunakan auditor APIP untuk mendeteksi rekayasa nilai penawaran lelang tender?',
        options: [
          "A. Hukum Benford (Benford Law) pada sebaran digit angka penawaran.",
          "B. Teori Relativitas Umum.",
          "C. Pengundian acak tanpa kalkulasi matematika.",
          "D. Pengujian warna kertas sampul berkas rekanan."
],
        correctOptionIndex: 0,
        explanation: 'Hukum Benford menguji keaslian data alami di mana digit 1 muncul sekitar 30.1%. Deviasi drastis mengindikasikan rekayasa buatan manusia.'
      },
      {
        id: 'Q-KLS-102-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Audit Pengadaan Barang/Jasa Berbasis Digital (E-Audit)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-102-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Angkatan II - 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-102-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-05',
    kelasId: 'KLS-103',
    kelasTitle: 'Certified Master Trainer BNSP (Level 6)',
    title: 'CBT Evaluasi: Metodologi Pelatihan Kerja Level 6 Master Trainer (14 Unit SKKNI)',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-103-1',
        question: 'Pada evaluasi pelatihan model Jack Phillips Level 6 (ROTI), apa tahapan paling krusial sebelum menghitung persentase return finansial?',
        options: [
          "A. Mengklaim 100% penghematan biaya instansi merupakan hasil pelatihan.",
          "B. Melakukan teknik Isolasi Dampak Pelatihan (Isolation of Effects) dari faktor eksternal.",
          "C. Mengabaikan biaya konsumsi dan honor narasumber pelatihan.",
          "D. Menghapus data pre-test peserta yang nilainya rendah."
],
        correctOptionIndex: 1,
        explanation: 'Teknik isolasi memisahkan pengaruh murni pelatihan dari faktor non-diklat (seperti software baru atau regulasi) sebelum menghitung net financial benefit.'
      },
      {
        id: 'Q-KLS-103-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Certified Master Trainer BNSP (Level 6)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-103-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Eksklusif Batch 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-103-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-06',
    kelasId: 'KLS-104',
    kelasTitle: 'Pelatihan Kerja Bisnis & Manajemen Perusahaan Swasta (KBLI 78425)',
    title: 'CBT Evaluasi: Tata Kelola Operasional Bisnis Swasta, SOP & Key Performance Indicator',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-104-1',
        question: 'Dalam matriks penanggung jawab RACI, peran apakah yang hanya boleh dipegang oleh SATU individu pemegang otoritas final keputusan?',
        options: [
          "A. Responsible (Pelaksana kerja harian).",
          "B. Accountable (Penanggung jawab tunggal hasil akhir).",
          "C. Consulted (Pihak yang dimintai konsultasi teknis).",
          "D. Informed (Pihak yang sekadar menerima tembusan info)."
],
        correctOptionIndex: 1,
        explanation: 'Prinsip akuntabilitas menyatakan Accountable (A) harus tunggal pada setiap proses untuk menghindari kebingungan rantai komando.'
      },
      {
        id: 'Q-KLS-104-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Pelatihan Kerja Bisnis & Manajemen Perusahaan Swasta (KBLI 78425)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-104-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch Bisnis & Manajemen 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-104-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-07',
    kelasId: 'KLS-105',
    kelasTitle: 'Pelatihan Kerja TIK & Software Engineering Swasta (KBLI 78422)',
    title: 'CBT Evaluasi: Software Engineering Modern, Clean Code & Keamanan RESTful API',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-105-1',
        question: 'Strategi pertahanan paling mendasar untuk mencegah serangan SQL Injection pada backend web application adalah:',
        options: [
          "A. Menggunakan string concatenation langsung pada query database SQL.",
          "B. Menerapkan Parameterized Queries / Prepared Statements atau ORM bertipe aman.",
          "C. Menutup koneksi database setiap kali ada request pengguna.",
          "D. Mengharuskan pengguna menghafal password 30 karakter."
],
        correctOptionIndex: 1,
        explanation: 'Parameterized Queries memisahkan kode eksekusi SQL dari data input pengguna sehingga karakter berbahaya dinetralkan sebagai literal data biasa.'
      },
      {
        id: 'Q-KLS-105-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Pelatihan Kerja TIK & Software Engineering Swasta (KBLI 78422)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-105-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Angkatan TIK & Developer 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-105-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-08',
    kelasId: 'KLS-106',
    kelasTitle: 'Konsultasi & Audit Keamanan Informasi / IT Audit ISO 27001 (KBLI 62021)',
    title: 'CBT Evaluasi: Standar ISMS ISO 27001:2022, Risk Treatment & Response CSIRT',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-106-1',
        question: 'Pada standar ISO 27001:2022, dokumen apakah yang memuat daftar 93 kendali keamanan beserta status justifikasi penerapannya (Applied / Excluded)?',
        options: [
          "A. Surat Pernyataan Tanggung Jawab Mutlak (SPTJM).",
          "B. Statement of Applicability (SoA).",
          "C. Lembar Disposisi Surat Masuk.",
          "D. Rencana Anggaran Biaya (RAB) tahunan."
],
        correctOptionIndex: 1,
        explanation: 'Statement of Applicability (SoA) adalah dokumen wajib audit yang menjabarkan kendali mana yang diimplementasikan beserta alasan pengecualiannya.'
      },
      {
        id: 'Q-KLS-106-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Konsultasi & Audit Keamanan Informasi / IT Audit ISO 27001 (KBLI 62021)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-106-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Sertifikasi Auditor & CSIRT 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-106-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-09',
    kelasId: 'KLS-107',
    kelasTitle: 'Aktivitas Konsultasi Manajemen Organisasi & Tata Kelola Bisnis (KBLI 70209)',
    title: 'CBT Evaluasi: Analisis Beban Kerja (ABK), Desain Organisasi & Good Governance',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-107-1',
        question: 'Dalam penghitungan kebutuhan formasi pegawai dengan metode Full Time Equivalent (FTE), apa indikasi jika nilai FTE suatu jabatan mencapai 1.85?',
        options: [
          "A. Jabatan tersebut mengalami kekurangan pekerjaan (underload berat).",
          "B. Jabatan tersebut mengalami kelebihan beban kerja akut (overload) dan membutuhkan penambahan staf.",
          "C. Jabatan tersebut harus segera dihapuskan dari struktur organisasi.",
          "D. Karyawan pada posisi tersebut diwajibkan bekerja 24 jam tanpa istirahat."
],
        correctOptionIndex: 1,
        explanation: 'Nilai standar FTE ideal adalah 1.0 (rentang 0.90 - 1.15). Skor 1.85 membuktikan beban kerja setara 2 orang dan berisiko tinggi terhadap burnout/kesalahan.'
      },
      {
        id: 'Q-KLS-107-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Aktivitas Konsultasi Manajemen Organisasi & Tata Kelola Bisnis (KBLI 70209)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-107-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Konsultan Manajemen Batch I?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-107-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-10',
    kelasId: 'KLS-108',
    kelasTitle: 'Certified Senior Trainer BNSP (Level 5) - 17 Unit SKKNI',
    title: 'CBT Evaluasi: Metodologi Pelatihan Kerja Level 5 Senior Trainer (17 Unit SKKNI)',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-108-1',
        question: 'Unit kompetensi kunci yang membedakan Senior Trainer Level 5 dari Trainer Level 4 dalam SKKNI Metodologi Pelatihan adalah:',
        options: [
          "A. Kemampuan merancang program dan mengembangkan kurikulum pelatihan kerja berbasis kompetensi.",
          "B. Kemampuan membersihkan proyektor sebelum kelas dimulai.",
          "C. Menjadi pengemudi kendaraan dinas lembaga pelatihan.",
          "D. Menyediakan konsumsi snack untuk seluruh peserta."
],
        correctOptionIndex: 0,
        explanation: 'Level 5 (Senior Trainer) berfokus pada desain program, penyusunan silabus kurikulum, dan evaluasi hasil belajar, bukan semata memfasilitasi sesi di kelas.'
      },
      {
        id: 'Q-KLS-108-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Certified Senior Trainer BNSP (Level 5) - 17 Unit SKKNI?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-108-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch Certified Senior Trainer 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-108-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-11',
    kelasId: 'KLS-109',
    kelasTitle: 'Certified Trainer BNSP (Level 4) - 14 Unit SKKNI',
    title: 'CBT Evaluasi: Metodologi Pelatihan Kerja Level 4 Trainer (14 Unit SKKNI)',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-109-1',
        question: 'Dalam tahapan penyusunan RPP (Lesson Plan), formula apakah yang harus dicantumkan pada tujuan instruksional khusus (TIK)?',
        options: [
          "A. Formula ABCD (Audience, Behavior, Condition, Degree).",
          "B. Formula E = mc².",
          "C. Formula ranking nilai rapor sekolah.",
          "D. Formula suku bunga bank konvensional."
],
        correctOptionIndex: 0,
        explanation: 'Formula ABCD memastikan tujuan pelatihan spesifik, terukur, dapat dicapai, dan relevan dengan KUK standar kompetensi kerja.'
      },
      {
        id: 'Q-KLS-109-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Certified Trainer BNSP (Level 4) - 14 Unit SKKNI?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-109-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch Trainer Level 4 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-109-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-12',
    kelasId: 'KLS-110',
    kelasTitle: 'Certified Asisten Trainer BNSP (Level 3) - 9 Unit SKKNI',
    title: 'CBT Evaluasi: Metodologi Pelatihan Kerja Level 3 Asisten Trainer (9 Unit SKKNI)',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-110-1',
        question: 'Tugas utama seorang Asisten Trainer Level 3 saat mendampingi sesi praktikum di laboratorium/bengkel kerja adalah:',
        options: [
          "A. Menggantikan seluruh peran direktur lembaga pelatihan secara permanen.",
          "B. Memastikan kesiapan alat, bahan, keselamatan K3, dan mengamati kemajuan individu peserta secara suportif.",
          "C. Menghukum peserta yang membuat kesalahan praktik di hadapan kelas.",
          "D. Meninggalkan ruangan kelas saat instruktur utama sedang menjelaskan materi."
],
        correctOptionIndex: 1,
        explanation: 'Asisten Trainer berperan vital dalam kesiapan media/fasilitas, kepatuhan K3, dan asistensi bimbingan formatif kepada peserta yang membutuhkan bantuan.'
      },
      {
        id: 'Q-KLS-110-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Certified Asisten Trainer BNSP (Level 3) - 9 Unit SKKNI?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-110-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch Asisten Trainer Level 3 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-110-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-13',
    kelasId: 'KLS-111',
    kelasTitle: 'Konsultasi & Penyelenggaraan Evaluasi Uji Pendidikan Vokasi (KBLI 85500)',
    title: 'CBT Evaluasi: Standar Asesmen Vokasi, Perangkat MUK & Verifikasi Kelayakan TUK',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-111-1',
        question: 'Dokumen apakah yang wajib diisi dan diverifikasi bersama sebelum suatu ruangan dapat disahkan menjadi Tempat Uji Kompetensi (TUK)?',
        options: [
          "A. Lembar Checklist Verifikasi Kesesuaian Sarana Prasarana TUK.",
          "B. Kwitansi belanja pribadi pengurus.",
          "C. Surat izin cuti tahunan pegawai.",
          "D. Buku agenda rapat pengurus OSIS."
],
        correctOptionIndex: 0,
        explanation: 'Checklist verifikasi memastikan seluruh mesin, komputer, rasio alat, pencahayaan, dan K3 telah memenuhi standar skema sertifikasi BNSP.'
      },
      {
        id: 'Q-KLS-111-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Konsultasi & Penyelenggaraan Evaluasi Uji Pendidikan Vokasi (KBLI 85500)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-111-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch Asesmen Pendidikan 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-111-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-14',
    kelasId: 'KLS-112',
    kelasTitle: 'Manajemen Fungsi SDM & Asesmen Talenta Kerja Terpadu (KBLI 78300)',
    title: 'CBT Evaluasi: Human Capital Management, 9-Box Grid & Succession Planning',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-112-1',
        question: 'Dalam matriks pemetaan talenta 9-Box Grid, kategori talenta yang berada pada posisi Kinerja Tinggi (High) dan Potensi Tinggi (High) disebut:',
        options: [
          "A. Risk of Termination (Underperformer).",
          "B. Future Leader / Star Talent (Calon penerus suksesi prioritas tinggi).",
          "C. Effective Professional (Kinerja stabil potensi rendah).",
          "D. Pasive Employee."
],
        correctOptionIndex: 1,
        explanation: 'Kategori Star Talent menempati kuadran kanan atas (Box 1) dan menjadi prioritas utama untuk program akselerasi suksesi kepemimpinan.'
      },
      {
        id: 'Q-KLS-112-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Manajemen Fungsi SDM & Asesmen Talenta Kerja Terpadu (KBLI 78300)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-112-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch Manajemen SDM 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-112-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-15',
    kelasId: 'KLS-113',
    kelasTitle: 'Integrasi Sistem Komputer & Disaster Recovery Planning (KBLI 62090)',
    title: 'CBT Evaluasi: High Availability Server, Disaster Recovery Plan & Cloud Failover',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-113-1',
        question: 'Aturan backup data 3-2-1 dalam strategi Disaster Recovery Planning (DRP) berarti:',
        options: [
          "A. Melakukan backup 3 kali sehari selama 2 hari dalam 1 minggu.",
          "B. Memiliki 3 salinan data, pada 2 jenis media penyimpanan berbeda, dengan 1 salinan disimpan offsite/cloud terisolasi.",
          "C. Menghapus 3 file lama, menyimpan 2 file baru, dan mengunci 1 komputer.",
          "D. Menghitung mundur waktu dari 3 ke 1 saat terjadi gempa bumi."
],
        correctOptionIndex: 1,
        explanation: 'Aturan 3-2-1 adalah standar baku keamanan data internasional untuk memastikan data selalu dapat dipulihkan saat bencana terjadi di lokasi utama.'
      },
      {
        id: 'Q-KLS-113-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Integrasi Sistem Komputer & Disaster Recovery Planning (KBLI 62090)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-113-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch IT Infrastructure 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-113-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-16',
    kelasId: 'KLS-114',
    kelasTitle: 'Manajemen Penerbitan & Distribusi Modul Pembelajaran Vokasi (KBLI 47612)',
    title: 'CBT Evaluasi: Standar Penerbitan Modul Vokasi, Legalitas ISBN & Hak Cipta Buku',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-114-1',
        question: 'Lembaga resmi di Indonesia yang memiliki otoritas menerbitkan International Standard Book Number (ISBN) untuk buku ajar adalah:',
        options: [
          "A. Perpustakaan Nasional Republik Indonesia (Perpusnas RI).",
          "B. Kantor Pos Wilayah Kecamatan.",
          "C. Bank Indonesia.",
          "D. Asosiasi Pedagang Kertas Pasar Baru."
],
        correctOptionIndex: 0,
        explanation: 'Perpusnas RI adalah badan nasional resmi yang mengelola alokasi nomor ISBN internasional untuk penerbit terdaftar di Indonesia.'
      },
      {
        id: 'Q-KLS-114-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Manajemen Penerbitan & Distribusi Modul Pembelajaran Vokasi (KBLI 47612)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-114-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch Penerbitan Vokasi 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-114-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  },
  {
    id: 'QUIZ-17',
    kelasId: 'KLS-115',
    kelasTitle: 'Metodologi Penelitian Rekayasa & Riset Andragogi Terapan (KBLI 72109)',
    title: 'CBT Evaluasi: Riset Terapan Andragogi Vokasi, Desain Eksperimen & Analisis Statistik',
    durationMinutes: 20,
    totalQuestions: 4,
    passingGrade: 75,
    questions: [
      {
        id: 'Q-KLS-115-1',
        question: 'Dalam penelitian kuasi eksperimen efektivitas modul ajar, mengapa diperlukan kelompok kontrol di samping kelompok perlakuan (treatment)?',
        options: [
          "A. Untuk memastikan ada kelompok peserta yang sengaja tidak lulus ujian.",
          "B. Sebagai pembanding dasar guna membuktikan bahwa peningkatan hasil belajar benar-benar disebabkan oleh intervensi modul, bukan efek plasebo.",
          "C. Untuk menambah biaya anggaran riset proposal.",
          "D. Agar ruangan kelas tidak terlihat kosong."
],
        correctOptionIndex: 1,
        explanation: 'Kelompok kontrol berfungsi sebagai baseline pembanding untuk mengontrol variabel perancu dan membuktikan signifikansi perlakuan penelitian.'
      },
      {
        id: 'Q-KLS-115-2',
        question: 'Apakah indikator utama bahwa peserta telah mencapai kualifikasi Kompeten (K) pada unit pembelajaran Metodologi Penelitian Rekayasa & Riset Andragogi Terapan (KBLI 72109)?',
        options: [
          'A. Hadir di kelas tanpa perlu mengumpulkan bukti portofolio tugas.',
          'B. Mampu mendemonstrasikan kriteria unjuk kerja (KUK) sesuai standar SKKNI dan lulus ambang batas nilai 75.',
          'C. Membayar biaya sertifikasi tambahan kepada panitia.',
          'D. Mengisi daftar hadir presensi tanpa mengikuti ujian evaluasi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Kualifikasi Kompeten didasarkan pada pemenuhan seluruh kriteria unjuk kerja (KUK) dan pembuktian portofolio autentik (VAT-M).'
      },
      {
        id: 'Q-KLS-115-3',
        question: 'Bagaimana peran Standard Operating Procedure (SOP) dan Jobsheet kerja dalam menjamin kualitas output kompetensi Batch Riset Andragogi 2026?',
        options: [
          'A. SOP berfungsi sebagai panduan kerja baku agar proses terstandarisasi, meminimalisir kesalahan, dan patuh standar K3.',
          'B. SOP sekadar formalitas dokumen arsip yang tidak perlu dibaca di bengkel kerja.',
          'C. SOP menghalangi kreativitas peserta sehingga sebaiknya diabaikan.',
          'D. SOP hanya diperuntukkan bagi manajer tingkat atas perusahaan.'
        ],
        correctOptionIndex: 0,
        explanation: 'SOP dan Jobsheet kerja menjamin konsistensi mutu, kepatuhan keselamatan K3, dan akurasi langkah kerja setiap individu.'
      },
      {
        id: 'Q-KLS-115-4',
        question: 'Apa langkah tindak lanjut yang tepat jika asesi/peserta belum memenuhi kriteria kelulusan (Belum Kompeten - BK) pada evaluasi ini?',
        options: [
          'A. Dikeluarkan langsung dari seluruh program pelatihan tanpa bimbingan.',
          'B. Diberikan bimbingan remedial asistensi terfokus pada elemen KUK yang belum tercapai lalu dilakukan asesmen ulang.',
          'C. Mengubah nilai secara manipulatif agar seluruh peserta lulus 100%.',
          'D. Mengabaikan hasil evaluasi dan langsung menerbitkan sertifikat kompetensi.'
        ],
        correctOptionIndex: 1,
        explanation: 'Prinsip pelatihan berbasis kompetensi (CBT) adalah mastery learning: peserta berhak memperoleh asistensi bimbingan remedial hingga kompeten.'
      }
    ]
  }
];

export const initialSertifikat: Sertifikat[] = [
  {
    id: 'CERT-001',
    certNumber: 'MSR-71/TOT-L6/GIB/2026',
    pesertaId: 'PST-03',
    pesertaName: 'Muhamad Sanusi Rohendi',
    nip: '198504122010011005',
    kelasTitle: 'Certified Master Trainer BNSP (Level 6)',
    skemaCompetency: 'BNSP Master Trainer SKKNI No. 333 Tahun 2020 (14 Unit)',
    issueDate: '2026-07-30',
    validUntil: '2029-07-30',
    signatureHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    status: 'Valid',
    score: 96.5,
    predicate: 'Sangat Memuaskan',
    certType: 'Lisensi BNSP Level 6'
  },
  {
    id: 'CERT-002',
    certNumber: 'MSR-88/SPBE-SUM/2026',
    pesertaId: 'PST-04',
    pesertaName: 'Drs. Ahmad Hidayat',
    nip: '197805152005011002',
    kelasTitle: 'SPBE & Digital Leadership',
    skemaCompetency: 'Sertifikat Kelulusan Pelatihan Kompetensi ASN 48 JP',
    issueDate: '2026-06-15',
    validUntil: '2029-06-15',
    signatureHash: '9a31f22b8214f526317b9b1e779a1f11c798932840924e391b16212d1b827110',
    status: 'Valid',
    score: 90.8,
    predicate: 'Sangat Memuaskan',
    certType: 'Pelatihan LPK MSR'
  },
  {
    id: 'CERT-003',
    certNumber: 'MSR-99/UMKM-DM/2026',
    pesertaId: 'PST-01',
    pesertaName: 'Budi Santoso (UMKM Kopi Manglayang)',
    nip: '3211011508920003',
    kelasTitle: 'Pelatihan Kerja Bisnis & Manajemen Perusahaan Swasta (KBLI 78425)',
    skemaCompetency: 'Pelatihan Kerja Bisnis dan Manajemen Swasta (KBLI 78425) 40 JP',
    issueDate: '2026-07-20',
    validUntil: '2029-07-20',
    signatureHash: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    status: 'Valid',
    score: 94.0,
    predicate: 'Sangat Memuaskan',
    certType: 'Pelatihan LPK MSR INDONESIA'
  },
  {
    id: 'CERT-004',
    certNumber: 'MSR-55/INS-L5/BNSP/2026',
    pesertaId: 'PST-05',
    pesertaName: 'Dra. Endang Herawati, M.Si.',
    nip: '197509182003122001',
    kelasTitle: 'Certified Senior Trainer BNSP (Level 5) - 17 Unit SKKNI',
    skemaCompetency: 'BNSP Certified Senior Trainer SKKNI No. 333 Tahun 2020 (17 Unit)',
    issueDate: '2026-08-01',
    validUntil: '2029-08-01',
    signatureHash: '4f82c9e78291f09ab5674c3d82a176e5f912c4081e7d3298a4bf58291a4b9281',
    status: 'Valid',
    score: 95.0,
    predicate: 'Sangat Memuaskan',
    certType: 'Certified Senior Trainer BNSP Level 5'
  },
  {
    id: 'CERT-005',
    certNumber: 'MSR-44/TRN-L4/BNSP/2026',
    pesertaId: 'PST-06',
    pesertaName: 'Ahmad Yusuf Pameta, S.Kom., M.T.',
    nip: '198811202015031004',
    kelasTitle: 'Certified Trainer BNSP (Level 4) - 14 Unit SKKNI',
    skemaCompetency: 'BNSP Certified Trainer SKKNI No. 333 Tahun 2020 (14 Unit)',
    issueDate: '2026-08-05',
    validUntil: '2029-08-05',
    signatureHash: '7c91e843a0219bd845e62f019a84b3910c28471e95b038291f09ab5674c3d82a',
    status: 'Valid',
    score: 93.5,
    predicate: 'Sangat Memuaskan',
    certType: 'Certified Trainer BNSP Level 4'
  },
  {
    id: 'CERT-006',
    certNumber: 'MSR-33/AST-L3/BNSP/2026',
    pesertaId: 'PST-07',
    pesertaName: 'Maya Suhayaati Kurniasih, S.E., M.M.',
    nip: '199003252018022003',
    kelasTitle: 'Certified Asisten Trainer BNSP (Level 3) - 9 Unit SKKNI',
    skemaCompetency: 'BNSP Certified Asisten Trainer SKKNI No. 333 Tahun 2020 (9 Unit)',
    issueDate: '2026-08-08',
    validUntil: '2029-08-08',
    signatureHash: '5e83d910a274bc391f09ab5674c3d82a176e5f912c4081e7d3298a4bf58291a4',
    status: 'Valid',
    score: 96.0,
    predicate: 'Sangat Memuaskan',
    certType: 'Certified Asisten Trainer BNSP Level 3'
  }
];

export const initialPembayaran: Pembayaran[] = [
  {
    id: 'TRX-9001',
    invoiceNumber: 'INV/MSR/2026/08/001',
    pesertaOrInstansi: 'BKPSDM Kabupaten Sumedang',
    kelasTitle: 'SPBE & Digital Leadership (36 Peserta)',
    amount: 126000000,
    paymentMethod: 'e-Katalog SP2D',
    date: '2026-07-25',
    status: 'Lunas'
  },
  {
    id: 'TRX-9002',
    invoiceNumber: 'INV/MSR/2026/08/002',
    pesertaOrInstansi: 'Inspektorat Kabupaten Sumedang',
    kelasTitle: 'Audit Pengadaan Barang/Jasa (28 Peserta)',
    amount: 78400000,
    paymentMethod: 'Transfer Bank BDG',
    date: '2026-07-28',
    status: 'Lunas'
  },
  {
    id: 'TRX-9003',
    invoiceNumber: 'INV/MSR/2026/08/003',
    pesertaOrInstansi: 'UMKM Kopi Manglayang - Budi Santoso',
    kelasTitle: 'Digital Marketing & E-Commerce TikTok Shop & Shopee untuk UMKM',
    amount: 350000,
    paymentMethod: 'QRIS',
    date: '2026-08-01',
    status: 'Lunas'
  },
  {
    id: 'TRX-9004',
    invoiceNumber: 'INV/MSR/2026/08/004',
    pesertaOrInstansi: 'Budi Santoso - CV Manglayang Kreasi',
    kelasTitle: 'Pelatihan Kerja Bisnis & Manajemen Perusahaan Swasta (KBLI 78425)',
    amount: 2750000,
    paymentMethod: 'Transfer Bank BDG',
    date: '2026-06-14',
    status: 'Lunas'
  },
  {
    id: 'TRX-9005',
    invoiceNumber: 'INV/MSR/2026/08/005',
    pesertaOrInstansi: 'Budi Santoso',
    kelasTitle: 'Pelatihan Desain Grafis Canva & Komputer Perkantoran Vokasi',
    amount: 450000,
    paymentMethod: 'QRIS',
    date: '2026-08-10',
    status: 'Menunggu Konfirmasi'
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: 'INV-101',
    invoiceNumber: 'INV/MSR/2026/08/001',
    clientName: 'Badan Kepegawaian dan Pengembangan SDM (BKPSDM) Kab. Sumedang',
    clientNipOrNpwp: '00.123.456.7-428.000',
    items: [
      { description: 'Pelatihan SPBE & Digital Leadership Batch 1 (36 ASN)', jp: 48, qty: 36, unitPrice: 3500000 }
    ],
    taxAmount: 13860000,
    totalAmount: 139860000,
    issuedDate: '2026-07-20',
    dueDate: '2026-08-20',
    status: 'Paid'
  },
  {
    id: 'INV-102',
    invoiceNumber: 'INV/MSR/2026/08/002',
    clientName: 'Inspektorat Daerah Kabupaten Sumedang',
    clientNipOrNpwp: '00.987.654.3-428.000',
    items: [
      { description: 'Paket In-House E-Audit Pengadaan Barang/Jasa (28 Auditor)', jp: 32, qty: 28, unitPrice: 2800000 }
    ],
    taxAmount: 8624000,
    totalAmount: 87024000,
    issuedDate: '2026-07-22',
    dueDate: '2026-08-22',
    status: 'Paid'
  }
];

export const initialKehadiran: KehadiranRecord[] = [
  {
    id: 'KHD-001',
    pesertaId: 'PST-01',
    pesertaName: 'Budi Santoso (UMKM Kopi Manglayang)',
    nip: '3211011508920003',
    kelasTitle: 'Digital Marketing & E-Commerce UMKM',
    sessiDate: '2026-08-01',
    timeIn: '08:14 WIB',
    gpsCoords: '-6.8580, 107.9209',
    locationName: 'Aula Gedung LPK MSR Regol Sumedang',
    selfieUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'Hadir Tepat Waktu',
    jpEarned: 8,
    verificationMethod: 'GPS & Swafoto Kamera'
  },
  {
    id: 'KHD-002',
    pesertaId: 'PST-04',
    pesertaName: 'Drs. Ahmad Hidayat',
    nip: '197805152005011002',
    kelasTitle: 'SPBE & Digital Leadership',
    sessiDate: '2026-07-30',
    timeIn: '08:22 WIB',
    gpsCoords: '-6.8572, 107.9215',
    locationName: 'Diskominfo Kab. Sumedang',
    selfieUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    status: 'Hadir Tepat Waktu',
    jpEarned: 8,
    verificationMethod: 'GPS & Swafoto Kamera'
  },
  {
    id: 'KHD-003',
    pesertaId: 'PST-05',
    pesertaName: 'Rina Kartika, S.E., Ak.',
    nip: '198809202012022001',
    kelasTitle: 'Audit Pengadaan Barang/Jasa',
    sessiDate: '2026-07-30',
    timeIn: '08:45 WIB',
    gpsCoords: '-6.8591, 107.9198',
    locationName: 'Inspektorat Daerah Sumedang',
    selfieUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    status: 'Hadir Tepat Waktu',
    jpEarned: 4,
    verificationMethod: 'Scan QR Sesi'
  }
];

export const initialProgress: ProgressPeserta[] = [
  {
    pesertaId: 'PST-01',
    pesertaName: 'Budi Santoso (UMKM Kopi)',
    nip: '3211011508920003',
    skpd: 'UMKM Kopi Manglayang',
    kelasTitle: 'Digital Marketing & E-Commerce UMKM',
    progressPercent: 100,
    materiDone: 3,
    materiTotal: 3,
    quizStatus: 'Lulus',
    lastActive: '5 menit lalu'
  },
  {
    pesertaId: 'PST-03',
    pesertaName: 'Muhamad Sanusi Rohendi',
    nip: '198504122010011005',
    skpd: 'BKPSDM Kabupaten Sumedang',
    kelasTitle: 'SPBE & Digital Leadership',
    progressPercent: 100,
    materiDone: 8,
    materiTotal: 8,
    quizStatus: 'Lulus',
    lastActive: 'Baru saja'
  },
  {
    pesertaId: 'PST-04',
    pesertaName: 'Drs. Ahmad Hidayat',
    nip: '197805152005011002',
    skpd: 'Diskominfo Kabupaten Sumedang',
    kelasTitle: 'SPBE & Digital Leadership',
    progressPercent: 100,
    materiDone: 8,
    materiTotal: 8,
    quizStatus: 'Lulus',
    lastActive: '5 menit lalu'
  }
];

export const initialNilai: NilaiPeserta[] = [
  {
    id: 'NIL-1',
    pesertaId: 'PST-03',
    pesertaName: 'Muhamad Sanusi Rohendi',
    nip: '198504122010011005',
    skpd: 'BKPSDM Kabupaten Sumedang',
    kelasTitle: 'Certified Master Trainer BNSP Level 6',
    preTestScore: 82,
    postTestScore: 98,
    assignmentScore: 96,
    finalScore: 96.5,
    gradePredicate: 'Sangat Memuaskan',
    statusSertifikat: 'Sudah Terbit'
  },
  {
    id: 'NIL-2',
    pesertaId: 'PST-04',
    pesertaName: 'Drs. Ahmad Hidayat',
    nip: '197805152005011002',
    skpd: 'Diskominfo Kabupaten Sumedang',
    kelasTitle: 'SPBE & Digital Leadership',
    preTestScore: 70,
    postTestScore: 92,
    assignmentScore: 90,
    finalScore: 90.8,
    gradePredicate: 'Sangat Memuaskan',
    statusSertifikat: 'Sudah Terbit'
  },
  {
    id: 'NIL-3',
    pesertaId: 'PST-01',
    pesertaName: 'Budi Santoso (UMKM Kopi Manglayang)',
    nip: '3211011508920003',
    skpd: 'UMKM Kopi Manglayang',
    kelasTitle: 'Digital Marketing & E-Commerce UMKM',
    preTestScore: 78,
    postTestScore: 95,
    assignmentScore: 94,
    finalScore: 94.0,
    gradePredicate: 'Sangat Memuaskan',
    statusSertifikat: 'Sudah Terbit'
  }
];

export const initialAsesmenJadwal: AsesmenJadwal[] = [
  {
    id: 'ASM-JAD-01',
    pesertaId: 'PST-01',
    pesertaName: 'Budi Santoso (UMKM Kopi Manglayang)',
    nikOrNip: '3211011508920003',
    skemaCompetency: 'Digital Marketing & E-Commerce UMKM Level 3',
    date: '2026-08-01',
    time: '09:00 - 11:30 WIB',
    location: 'Gedung LPK MSR Sumedang / Online Zoom',
    asesorId: 'INS-01',
    asesorName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA (Lead Asesor)',
    status: 'Berlangsung',
    attendanceStatus: 'Hadir',
    notes: 'Pra-asesmen selesai, peserta siap unjuk kerja portofolio TikTok Shop & QRIS'
  },
  {
    id: 'ASM-JAD-02',
    pesertaId: 'PST-02',
    pesertaName: 'Ani Suryani (Desain & Digital)',
    nikOrNip: '3211022004010005',
    skemaCompetency: 'Desainer Grafis Muda (Canva & Operator Komputer)',
    date: '2026-08-01',
    time: '13:00 - 15:30 WIB',
    location: 'Lab Komputer LPK MSR',
    asesorId: 'INS-01',
    asesorName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA (Lead Asesor)',
    status: 'Mendatang',
    attendanceStatus: 'Belum Konfirmasi',
    notes: 'Jadwal observasi praktik desain brosur dan uji wawancara portofolio'
  },
  {
    id: 'ASM-JAD-03',
    pesertaId: 'PST-04',
    pesertaName: 'Drs. Ahmad Hidayat',
    nikOrNip: '197805152005011002',
    skemaCompetency: 'Master Trainer Metodologi Pelatihan BNSP Level 6',
    date: '2026-07-28',
    time: '08:30 - 12:00 WIB',
    location: 'Aula BKPSDM Kabupaten Sumedang',
    asesorId: 'INS-01',
    asesorName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA (Lead Asesor)',
    status: 'Selesai',
    attendanceStatus: 'Hadir',
    notes: 'Uji kompetensi 14 Unit SKKNI No. 333/2020 LULUS KOMPETEN'
  }
];

export const initialVerifikasiPortofolio: VerifikasiPortofolio[] = [
  {
    id: 'VP-01',
    pesertaId: 'PST-01',
    pesertaName: 'Budi Santoso (UMKM Kopi Manglayang)',
    dokumenLengkap: true,
    dokumenValid: true,
    buktiKompetensi: true,
    buktiPengalaman: true,
    buktiPelatihan: true,
    notes: 'KTP, NIB UMKM, sertifikat pelatihan LPK MSR, & capture dashboard e-commerce valid.',
    verifiedAt: '2026-08-01 08:30'
  },
  {
    id: 'VP-02',
    pesertaId: 'PST-02',
    pesertaName: 'Ani Suryani (Desain & Digital)',
    dokumenLengkap: true,
    dokumenValid: true,
    buktiKompetensi: true,
    buktiPengalaman: false,
    buktiPelatihan: true,
    notes: 'Ijazah SMK, portofolio karya Canva, belum ada SK kerja resmi (Fresh Graduate).',
    verifiedAt: '2026-07-31 16:00'
  }
];

export const initialPenilaianAsesmen: PenilaianAsesmen[] = [
  {
    id: 'PA-01',
    pesertaId: 'PST-01',
    pesertaName: 'Budi Santoso (UMKM Kopi Manglayang)',
    skemaCompetency: 'Digital Marketing & E-Commerce UMKM Level 3',
    nilaiTeori: 92,
    nilaiPraktik: 95,
    nilaiObservasi: 90,
    nilaiWawancara: 88,
    nilaiPortofolio: 94,
    nilaiPresentasi: 90,
    catatanAsesor: 'Peserta mampu memperagakan set up toko TikTok Shop & promosi digital secara rinci dan tepat.',
    rekomendasiStatus: 'Kompeten',
    digitalSignature: 'SIG-BNSP-MSR-2026-088219',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=VALID-KOMPETEN-BUDISANTOSO',
    updatedAt: '2026-08-01 11:15'
  },
  {
    id: 'PA-02',
    pesertaId: 'PST-02',
    pesertaName: 'Ani Suryani (Desain & Digital)',
    skemaCompetency: 'Desainer Grafis Muda',
    nilaiTeori: 85,
    nilaiPraktik: 80,
    nilaiObservasi: 82,
    nilaiWawancara: 78,
    nilaiPortofolio: 80,
    nilaiPresentasi: 80,
    catatanAsesor: 'Peserta cukup menguasai layout Canva, disarankan menambah latihan hierarki tipografi.',
    rekomendasiStatus: 'Pending',
    digitalSignature: 'SIG-BNSP-MSR-2026-088220',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=PENDING-ANISURYANI',
    updatedAt: '2026-08-01 10:00'
  }
];

export const initialBeritaAcara: BeritaAcaraAsesmen[] = [
  {
    id: 'BA-01',
    nomorBA: 'BA/LSP-MSR/08/2026/001',
    skemaCompetency: 'Digital Marketing & E-Commerce UMKM Level 3',
    date: '2026-08-01',
    asesorName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA (MET.000.003829)',
    totalPeserta: 12,
    pesertaKompeten: 11,
    pesertaBelumKompeten: 1,
    status: 'Terbit',
    downloadUrl: '#'
  },
  {
    id: 'BA-02',
    nomorBA: 'BA/LSP-MSR/07/2026/014',
    skemaCompetency: 'Certified Master Trainer BNSP Level 6',
    date: '2026-07-28',
    asesorName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA (MET.000.003829 / 74312 2424 4 0231225)',
    totalPeserta: 20,
    pesertaKompeten: 20,
    pesertaBelumKompeten: 0,
    status: 'Terbit',
    downloadUrl: '#'
  }
];

export const initialSkemaSertifikasi: SkemaSertifikasi[] = [
  {
    id: 'SKM-01',
    code: 'SKM-BNSP-MT-L6',
    title: 'Certified Master Trainer BNSP Level 6',
    category: 'Pelatihan & Instruktur Vokasi',
    unitsCount: 14,
    validityYears: 3,
    units: [
      {
        code: 'N.78SPS02.009.2',
        title: 'Menentukan Kebutuhan Pelatihan Mikro',
        elemen: [
          {
            title: 'Mengidentifikasi kesenjangan kompetensi individu dan unit kerja',
            kuk: [
              'Data kinerja dan profil kompetensi terkini dikumpulkan secara sistematis.',
              'Kesenjangan kompetensi (gap analysis) dianalisis berdasarkan standar jabatan atau tugas.',
              'Prioritas kebutuhan pelatihan mikro ditentukan bersama pemangku kepentingan.'
            ]
          },
          {
            title: 'Merumuskan rekomendasi kebutuhan pelatihan mikro',
            kuk: [
              'Tujuan pelatihan dan indikator keberhasilan dirumuskan secara terukur.',
              'Rekomendasi jenis dan bentuk pelatihan mikro didokumentasikan sesuai format organisasi.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.013.1',
        title: 'Menyusun Rencana Bisnis',
        elemen: [
          {
            title: 'Menganalisis kelayakan pasar dan posisi kompetitif lembaga pelatihan',
            kuk: [
              'Peluang pasar program pelatihan kerja diidentifikasi berdasarkan tren kebutuhan industri.',
              'Kekuatan, kelemahan, peluang, dan ancaman (SWOT) lembaga dianalisis.',
              'Rencana strategi bisnis dan bauran program pelatihan kerja dirumuskan.'
            ]
          },
          {
            title: 'Menyusun proyeksi operasional dan anggaran keuangan',
            kuk: [
              'Alokasi sumber daya fasilitas, instruktur, dan media ditetapkan efisien.',
              'Proyeksi arus kas, target pendapatan, dan titik impas (BEP) disusun secara akuntabel.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.014.2',
        title: 'Merencanakan Strategi Pemasaran Pelatihan Kerja',
        elemen: [
          {
            title: 'Menentukan bauran pemasaran program pelatihan (Marketing Mix)',
            kuk: [
              'Target audiens (UMKM, industri, ASN, pencari kerja) disegmentasikan secara tepat.',
              'Diferensiasi dan keunggulan program pelatihan dirumuskan dalam pesan promosi.',
              'Strategi penetapan harga dan skema kemitraan ditetapkan kompetitif.'
            ]
          },
          {
            title: 'Menyusun rencana taktis dan media promosi terpadu',
            kuk: [
              'Saluran pemasaran luring dan platform digital diintegrasikan.',
              'Jadwal kampanye pemasaran dan anggaran promosi ditetapkan.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.016.1',
        title: 'Platform e-Learning Merancang',
        elemen: [
          {
            title: 'Menganalisis kebutuhan infrastruktur dan arsitektur platform e-Learning',
            kuk: [
              'Kebutuhan fungsional LMS (Learning Management System) diidentifikasi sesuai profil asesi.',
              'Arsitektur data, keamanan akses pengguna, dan kemudahan navigasi dirancang terstruktur.',
              'Standar interoperabilitas dan skalabilitas sistem pembelajaran digital ditentukan.'
            ]
          },
          {
            title: 'Mengembangkan spesifikasi modul digital dan instrumen asesmen daring',
            kuk: [
              'Struktur penyampaian modul ajar, video streaming, dan CBT diselaraskan dengan kurikulum.',
              'Uji fungsionalitas dan integrasi presensi geofencing/swafoto divalidasi sebelum peluncuran.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.027.2',
        title: 'Menyebutkan Jejaring Kerja sama Kemitraan Antar Lembaga/Perusahaan',
        elemen: [
          {
            title: 'Mengidentifikasi potensi mitra strategis lembaga pelatihan kerja',
            kuk: [
              'Daftar pemangku kepentingan (dunia usaha, pemerintah daerah, asosiasi industri) dipetakan.',
              'Peluang kolaborasi penyelenggaraan pelatihan dan sertifikasi kompetensi dianalisis.'
            ]
          },
          {
            title: 'Mengembangkan jejaring komunikasi dan kemitraan berkelanjutan',
            kuk: [
              'Bentuk kerja sama formal (MoU, PKS, pemagangan) disepakati para pihak.',
              'Jaringan komunikasi kemitraan dipelihara dan dievaluasi secara berkala.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.030.1',
        title: 'Mem fasilitasi e-Learning',
        elemen: [
          {
            title: 'Mempersiapkan lingkungan pembelajaran digital dan kesiapan asesi',
            kuk: [
              'Ketersediaan modul digital, ruang virtual kelas (Zoom/LMS), dan akun peserta dipastikan siap.',
              'Petunjuk teknis dan orientasi pembelajaran daring disampaikan jelas kepada asesi.'
            ]
          },
          {
            title: 'Memandu proses interaksi andragogi secara daring',
            kuk: [
              'Aktivitas diskusi, studi kasus digital, dan pengerjaan tugas dipantau berkala.',
              'Umpan balik konstruktif dan bantuan teknis diberikan untuk menjaga keterlibatan peserta.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.033.1',
        title: 'Melakukan Negosiasi dengan Mitra Lembaga Pelatihan Kerja',
        elemen: [
          {
            title: 'Menyiapkan posisi negosiasi dan data pendukung',
            kuk: [
              'Kebutuhan kerja sama dan batas toleransi kesepakatan ditetapkan.',
              'Data legalitas, akreditasi lembaga, dan portofolio pelatihan disiapkan sebagai nilai tawar.'
            ]
          },
          {
            title: 'Melaksanakan perundingan kesepakatan kemitraan',
            kuk: [
              'Teknik komunikasi persuasif dan prinsip saling menguntungkan (win-win) diterapkan.',
              'Hasil perundingan diformulasikan ke dalam draf perjanjian kerja sama resmi.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.059.2',
        title: 'Memasarkan Program Pelatihan Kerja',
        elemen: [
          {
            title: 'Mempromosikan program pelatihan kerja kepada sasaran potensial',
            kuk: [
              'Materi promosi dipublikasikan melalui kanal digital, katalog publik, dan media mitra.',
              'Presentasi program pelatihan dipaparkan kepada calon pengguna lulusan atau instansi pengirim.'
            ]
          },
          {
            title: 'Mengelola konversi prospek dan pendaftaran peserta',
            kuk: [
              'Permintaan informasi dan konsultasi pendaftaran ditindaklanjuti secara profesional.',
              'Konfirmasi keikutsertaan dan administrasi pendaftaran diproses dalam sistem LMS.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS01.001.1',
        title: 'Membuat Peta Kompetensi',
        elemen: [
          {
            title: 'Menganalisis tujuan utama dan fungsi kunci bidang pekerjaan',
            kuk: [
              'Tujuan utama sektor kejuruan diidentifikasi bersama pakar industri.',
              'Fungsi-fungsi kunci diuraikan menjadi fungsi utama dan fungsi dasar secara hierarki logis.'
            ]
          },
          {
            title: 'Menyusun bagan peta kompetensi standar',
            kuk: [
              'Unit-unit kompetensi dipetakan ke dalam format standar diagram peta kompetensi.',
              'Peta kompetensi divalidasi oleh komite skema sertifikasi atau pemangku kepentingan terkait.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS01.003.1',
        title: 'Merumuskan Standar Kompetensi',
        elemen: [
          {
            title: 'Merumuskan judul, deskripsi unit, dan elemen kompetensi',
            kuk: [
              'Judul unit dirumuskan berbasis unjuk kerja yang jelas dan terukur.',
              'Deskripsi unit mencakup ruang lingkup penerapan kompetensi di tempat kerja.',
              'Elemen kompetensi mendefinisikan tahapan proses unjuk kerja esensial.'
            ]
          },
          {
            title: 'Menetapkan Kriteria Unjuk Kerja (KUK) dan batasan variabel',
            kuk: [
              'KUK dirumuskan menggunakan kalimat pasif operasional yang dapat diobservasi.',
              'Batasan variabel, panduan penilaian, dan aspek kritis dirumuskan komprehensif.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.008.2',
        title: 'Menentukan Kebutuhan Pelatihan Makro',
        elemen: [
          {
            title: 'Menganalisis tren pasar kerja dan kebijakan pembangunan makro',
            kuk: [
              'Data demografi ketenagakerjaan, pertumbuhan sektor prioritas, dan regulasi daerah dianalisis.',
              'Kebutuhan proyeksi kompetensi masa depan dirumuskan berbasis riset kebutuhan makro.'
            ]
          },
          {
            title: 'Menyusun rencana strategi pengembangan kompetensi tingkat wilayah/sektor',
            kuk: [
              'Prioritas program pelatihan vokasi makro dirumuskan bersama pemangku kebijakan.',
              'Dokumen analisis kebutuhan pelatihan makro disahkan untuk acuan perencanaan program kerja.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.023.1',
        title: 'Berbicara Program Pelatihan Kerja',
        elemen: [
          {
            title: 'Mempersiapkan materi paparan program pelatihan kerja',
            kuk: [
              'Bahan presentasi disusun berbasis data capaian, manfaat kompetensi, dan keunggulan metodologi.',
              'Karakteristik dan ekspektasi audiens diidentifikasi sebelum sesi pemaparan.'
            ]
          },
          {
            title: 'Menyampaikan presentasi publik secara persuasif',
            kuk: [
              'Artikulasi, bahasa tubuh, dan intonasi suara digunakan efektif untuk meyakinkan audiens.',
              'Pertanyaan dan tanggapan audiens dijawab secara lugas, solutif, dan profesional.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.084.2',
        title: 'Mengevaluasi Implementasi Suatu Program Pelatihan Kerja',
        elemen: [
          {
            title: 'Menyusun rencana dan instrumen evaluasi program pelatihan kerja',
            kuk: [
              'Model evaluasi (Level 1 Reaksi, Level 2 Pembelajaran, Level 3 Perilaku Kerja) ditetapkan.',
              'Instrumen kuesioner, lembar observasi pasca-pelatihan, dan rubrik penilaian divalidasi.'
            ]
          },
          {
            title: 'Menganalisis efektivitas pelaksanaan program dan tindak lanjut',
            kuk: [
              'Data hasil evaluasi diolah untuk mengidentifikasi keberhasilan dan area perbaikan.',
              'Laporan evaluasi komprehensif disusun dan dipresentasikan kepada manajemen lembaga.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.086.2',
        title: 'Mengevaluasi Biaya Suatu Program Pelatihan Kerja',
        elemen: [
          {
            title: 'Mengidentifikasi seluruh komponen biaya riil pelatihan',
            kuk: [
              'Biaya langsung (instruktur, materi, konsumsi, TUK) dan tidak langsung dicatat terperinci.',
              'Unit cost atau biaya per peserta pelatihan (cost per trainee) dihitung transparan.'
            ]
          },
          {
            title: 'Melakukan analisis Return on Training Investment (ROTI Level 6)',
            kuk: [
              'Manfaat finansial bersih dan faktor isolasi dampak pelatihan dihitung akurat.',
              'Rasio persentase ROTI dihitung untuk membuktikan efisiensi investasi pelatihan.'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'SKM-04',
    code: 'SKM-BNSP-IS-L5',
    title: 'Certified Senior Trainer BNSP Level 5',
    category: 'Metodologi Pelatihan Kerja (Level 5)',
    unitsCount: 17,
    validityYears: 3,
    units: [
      {
        code: 'N.78SPS02.010.2',
        title: 'Menentukan Kebutuhan Pelatihan Individu',
        elemen: [
          {
            title: 'Mengidentifikasi profil kompetensi dan sasaran belajar individu',
            kuk: [
              'Data kinerja, portofolio tugas, dan kebutuhan pengembangan asesi dihimpun secara sistematis.',
              'Kesenjangan keterampilan individu dianalisis terhadap standar kompetensi kerja.',
              'Karakteristik gaya belajar dan kesiapan asesi dipetakan secara objektif.'
            ]
          },
          {
            title: 'Merumuskan rencana kebutuhan pelatihan personal',
            kuk: [
              'Sasaran pembelajaran individual dan durasi pencapaian dirumuskan realistis.',
              'Rekomendasi metode pembelajaran mandiri atau pendampingan disepakati bersama peserta.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.015.1',
        title: 'Merancang Strategi Pembelajaran',
        elemen: [
          {
            title: 'Menentukan pendekatan dan model pembelajaran vokasi',
            kuk: [
              'Karakteristik peserta didik dewasa (andragogi) dan target kompetensi dipetakan.',
              'Strategi pembelajaran blended/kombinasi ditetapkan selaras dengan silabus pelatihan.',
              'Metode interaktif berbasis pemecahan masalah (Problem-Based Learning) dirumuskan.'
            ]
          },
          {
            title: 'Menetapkan alokasi waktu dan urutan penyampaian materi',
            kuk: [
              'Tahapan introduksi, elaborasi praktik, dan konfirmasi hasil belajar dirancang logis.',
              'Rencana strategi pembelajaran didokumentasikan dalam format standar lembaga pelatihan.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.017.2',
        title: 'Merancang Pembelajaran yang Inovatif untuk Suatu Program Pelatihan Kerja',
        elemen: [
          {
            title: 'Mengidentifikasi peluang inovasi metode dan media pembelajaran',
            kuk: [
              'Pendekatan gamifikasi, simulasi interaktif, dan studi kasus riil industri dieksplorasi.',
              'Kebutuhan teknologi penunjang inovasi pembelajaran dievaluasi kelayakannya.',
              'Dampak inovasi terhadap percepatan pemahaman peserta dianalisis terukur.'
            ]
          },
          {
            title: 'Mengembangkan skenario pembelajaran berbasis inovasi',
            kuk: [
              'Alur aktivitas belajar kreatif yang meningkatkan keterlibatan peserta dirumuskan.',
              'Uji coba skenario inovatif dilakukan dan disempurnakan berdasarkan umpan balik.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.018.1',
        title: 'Merancang Konten e-Learning',
        elemen: [
          {
            title: 'Menyusun storyboard dan struktur konten digital',
            kuk: [
              'Materi pelatihan diuraikan ke dalam bite-sized learning modules atau mikro-konten.',
              'Alur navigasi antarmuka, infografis, dan kuis formatif dirancang terstruktur.',
              'Kesesuaian konten digital dengan capaian pembelajaran SKKNI diverifikasi.'
            ]
          },
          {
            title: 'Mengintegrasikan aset multimedia pembelajaran',
            kuk: [
              'Video tutorial, audio visual, dan lembar kerja digital disesuaikan dengan spesifikasi platform LMS.',
              'Konten e-learning divalidasi kejelasan instruksi dan hak ciptanya sebelum diunggah.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.023.1',
        title: 'Berbicara Program Pelatihan Kerja',
        elemen: [
          {
            title: 'Mempersiapkan materi komunikasi publik program pelatihan',
            kuk: [
              'Bahan presentasi disusun ringkas, berbasis visual menarik dan data capaian konkret.',
              'Profil audiens (pimpinan instansi, mitra industri, peserta) dianalisis cermat.'
            ]
          },
          {
            title: 'Mempresentasikan program dengan teknik berbicara efektif',
            kuk: [
              'Bahasa tubuh, artikulasi, dan intonasi vokal dikelola untuk meyakinkan audiens.',
              'Tanggapan dan pertanyaan peserta diklarifikasi secara solutif dan profesional.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.030.1',
        title: 'Mem fasilitasi e-Learning',
        elemen: [
          {
            title: 'Mengelola ruang belajar virtual dan kesiapan peserta',
            kuk: [
              'Akses LMS, konektivitas, dan kesiapan akun peserta diverifikasi sebelum sesi dimulai.',
              'Etika komunikasi daring (netiquette) dan petunjuk teknis dipaparkan kepada asesi.'
            ]
          },
          {
            title: 'Memandu interaksi andragogi digital secara aktif',
            kuk: [
              'Diskusi forum daring, penugasan tugas asinkron, dan kuis interaktif difasilitasi berkala.',
              'Bimbingan personal dan respons cepat diberikan atas kendala belajar peserta.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.035.1',
        title: 'Penerapan K3 di Lembaga Pelatihan Kerja',
        elemen: [
          {
            title: 'Mengidentifikasi potensi bahaya dan risiko K3 di lingkungan pelatihan',
            kuk: [
              'Potensi bahaya fisik, ergonomis, kelistrikan, dan kimia di bengkel/kelas diinspeksi rutin.',
              'Prosedur tanggap darurat dan alat pemadam api/P3K dipastikan siap pakai.',
              'Rambu-rambu keselamatan kerja dipasang pada area berisiko tinggi.'
            ]
          },
          {
            title: 'Menegakkan kepatuhan standar keselamatan kerja',
            kuk: [
              'Alat Pelindung Diri (APD) dan tata tertib keselamatan kerja disosialisasikan wajib.',
              'Insiden nyaris celaka (near-miss) dan kecelakaan kerja dicatat serta ditindaklanjuti.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.038.1',
        title: 'Mengelola Pemenuhan Persyaratan Bahasa, Literasi, dan Berhitung dalam Proses Pembelajaran',
        elemen: [
          {
            title: 'Mengidentifikasi kesiapan literasi dasar dan numerasi peserta',
            kuk: [
              'Tingkat kemampuan membaca teknis, terminologi industri, dan kalkulasi dasar diidentifikasi.',
              'Hambatan komunikasi bahasa diakomodasi melalui pendekatan instruksi bertahap.'
            ]
          },
          {
            title: 'Mengintegrasikan strategi penguatan literasi ke dalam materi pelatihan',
            kuk: [
              'Istilah asing/teknis dijelaskan dengan padanan kata praktis dan ilustrasi kontekstual.',
              'Latihan perhitungan operasional disajikan relevan dengan situasi kerja sebenarnya.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.009.2',
        title: 'Menentukan Kebutuhan Pelatihan Mikro',
        elemen: [
          {
            title: 'Mengidentifikasi kesenjangan kompetensi unit kerja / mikro',
            kuk: [
              'Data unjuk kerja dan standar jabatan dikumpulkan untuk analisis kesenjangan (gap analysis).',
              'Masalah operasional yang bersumber dari kekurangan keterampilan dipetakan akurat.'
            ]
          },
          {
            title: 'Menyusun rekomendasi solusi pelatihan mikro',
            kuk: [
              'Tujuan instruksional khusus dan tolok ukur kelulusan dirumuskan terukur.',
              'Laporan usulan pelatihan mikro diserahkan kepada manajer pelatihan/pemberi kerja.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.012.2',
        title: 'Menyusun Program Pelatihan Kerja',
        elemen: [
          {
            title: 'Menentukan kerangka kurikulum dan silabus pelatihan',
            kuk: [
              'Standar kompetensi kerja (SKKNI/SKK Khusus/Internasional) dipilih sesuai kejuruan.',
              'Unit-unit kompetensi dirangkai dalam urutan pengajaran yang runtut dan berjenjang.',
              'Kebutuhan sarana prasarana dan kualifikasi instruktur dirumuskan jelas.'
            ]
          },
          {
            title: 'Menetapkan sumber daya dan estimasi Jam Pelajaran (JP)',
            kuk: [
              'Distribusi JP teori dan praktik dihitung proporsional berbasis unjuk kerja nyata.',
              'Dokumen kurikulum dan silabus disahkan sesuai pedoman mutu lembaga akreditasi.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.019.2',
        title: 'Merencanakan Penyajian Materi Pelatihan Kerja',
        elemen: [
          {
            title: 'Menyusun Rencana Pelaksanaan Pembelajaran / Lesson Plan (RPP)',
            kuk: [
              'Sesi pembelajaran diuraikan rinci: waktu pendahuluan, penyajian, aplikasi, dan evaluasi.',
              'Metode pengajaran partisipatif ditentukan untuk tiap sasaran kompetensi.'
            ]
          },
          {
            title: 'Menyiapkan media ajar, alat peraga, dan bahan praktikum',
            kuk: [
              'Media peraga proyektor, modul cetak/digital, dan bahan habis pakai diuji kesiapannya.',
              'Lembar kerja instruktur diselaraskan dengan tahapan simulasi peserta.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.020.2',
        title: 'Menyusun Modul Pelatihan Kerja',
        elemen: [
          {
            title: 'Mengembangkan buku informasi dan buku kerja',
            kuk: [
              'Informasi teoritis disusun lugas, sistematis, dan dilengkapi referensi mutakhir.',
              'Lembar kerja praktikum disusun langkah demi langkah (SOP) disertai kriteria penilaian.'
            ]
          },
          {
            title: 'Mengembangkan buku penilaian modul',
            kuk: [
              'Instrumen soal tertulis, daftar cek observasi demonstrasi, dan kunci jawaban disusun.',
              'Modul ajar divalidasi oleh komite kurikulum sebelum diproduksi dan didistribusikan.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.028.2',
        title: 'Melaksanakan Pelatihan Tatap Muka (Face To Face)',
        elemen: [
          {
            title: 'Membuka sesi pelatihan dan membangun iklim belajar positif',
            kuk: [
              'Hubungan awal yang kondusif (ice breaking & apersepsi) diciptakan dengan antusias.',
              'Tujuan pembelajaran dan indikator capaian diterangkan secara gamblang.'
            ]
          },
          {
            title: 'Memfasilitasi demonstrasi unjuk kerja dan latihan terbimbing',
            kuk: [
              'Keterampilan diperagakan secara bertahap dengan teknik 4 langkah instruksional.',
              'Umpan balik korektif diberikan saat peserta mempraktikkan keterampilan kerja.',
              'Ringkasan poin kunci dan sesi tanya jawab diadakan sebelum penutupan sesi.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.029.2',
        title: 'Melaksanakan Pelatihan Jarak Jauh (Distance Learning)',
        elemen: [
          {
            title: 'Mengorganisasi penyelenggaraan sesi jarak jauh secara sinkron dan asinkron',
            kuk: [
              'Jadwal telekonferensi, ruang breakout room, dan tugas mandiri dikomunikasikan terjadwal.',
              'Presensi digital koordinat dan keterlibatan peserta diverifikasi berkala.'
            ]
          },
          {
            title: 'Mengelola keterlibatan dan interaktivitas peserta jarak jauh',
            kuk: [
              'Polling instan, whiteboard kolaboratif, dan sesi tanya jawab interaktif dimanfaatkan optimal.',
              'Rekaman sesi dan bahan tayang diunggah ke platform LMS untuk pembelajaran ulang.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.075.1',
        title: 'Menilai Kemajuan Kompetensi Peserta Pelatihan Secara Individu',
        elemen: [
          {
            title: 'Melaksanakan asesmen formatif kemajuan belajar',
            kuk: [
              'Observasi unjuk kerja dan tes lisan/tulis dilaksanakan sesuai instrumen MUK.',
              'Bukti portofolio hasil karya mandiri peserta diperiksa keabsahan dan keasliannya.'
            ]
          },
          {
            title: 'Menyampaikan umpan balik hasil penilaian kompetensi individu',
            kuk: [
              'Pencapaian kompetensi dan area yang memerlukan pengayaan disampaikan empatik.',
              'Transkrip nilai kemajuan belajar dicatat dalam rekapitulasi penilaian LMS.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.081.1',
        title: 'Melakukan Kaji Ulang Strategi Pembelajaran',
        elemen: [
          {
            title: 'Menganalisis efektivitas penerapan strategi pembelajaran',
            kuk: [
              'Data capaian hasil belajar peserta dan kuesioner evaluasi instruktur direkapitulasi.',
              'Kesesuaian metode, alokasi waktu, dan pemanfaatan media ajar dievaluasi kritis.'
            ]
          },
          {
            title: 'Menyusun rekomendasi penyempurnaan strategi',
            kuk: [
              'Kendala metodologi yang ditemukan dianalisis akar masalahnya.',
              'Usulan perbaikan strategi pembelajaran didokumentasikan untuk program berikutnya.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.082.2',
        title: 'Melakukan Tindakan Korektif Pelaksanaan Pelatihan Kerja',
        elemen: [
          {
            title: 'Mengidentifikasi ketidaksesuaian pelaksanaan pelatihan terhadap standar',
            kuk: [
              'Ketidaksesuaian jadwal, fasilitas bengkel, atau tingkat kelulusan dicatat faktual.',
              'Dampak ketidaksesuaian terhadap pencapaian kompetensi dinilai urgensinya.'
            ]
          },
          {
            title: 'Merumuskan dan mengeksekusi rencana tindakan korektif',
            kuk: [
              'Langkah perbaikan (remedial, perbaikan sarana, atau pendampingan khusus) dijalankan.',
              'Efektivitas hasil tindakan korektif diverifikasi ulang untuk mencegah keberulangan.'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'SKM-05',
    code: 'SKM-BNSP-CT-L4',
    title: 'Certified Trainer BNSP Level 4',
    category: 'Metodologi Pelatihan Kerja (Level 4)',
    unitsCount: 14,
    validityYears: 3,
    units: [
      {
        code: 'Nomor 78SPS02.012.2',
        title: 'Menyusun Program Pelatihan Kerja',
        elemen: [
          {
            title: 'Menentukan kerangka kurikulum dan silabus pelatihan',
            kuk: [
              'Standar kompetensi kerja (SKKNI/SKK Khusus) diidentifikasi sesuai kejuruan.',
              'Unit-unit kompetensi dirangkai dalam urutan pengajaran yang runtut dan berjenjang.',
              'Kebutuhan sarana prasarana dan kualifikasi instruktur dirumuskan jelas.'
            ]
          },
          {
            title: 'Menetapkan alokasi waktu dan sumber daya pelatihan',
            kuk: [
              'Durasi Jam Pelajaran (JP) teori dan praktik dihitung proporsional berbasis kompetensi.',
              'Dokumen program pelatihan diverifikasi kesiapannya sebelum pengesahan.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.019.2',
        title: 'Merencanakan Penyajian Materi Pelatihan Kerja',
        elemen: [
          {
            title: 'Menyusun Rencana Pelaksanaan Pembelajaran / Lesson Plan (RPP)',
            kuk: [
              'Sesi pembelajaran diuraikan mencakup pendahuluan, penyajian, aplikasi, dan evaluasi.',
              'Metode pengajaran partisipatif ditentukan untuk tiap sasaran kompetensi.'
            ]
          },
          {
            title: 'Menyiapkan media ajar dan bahan praktikum',
            kuk: [
              'Alat bantu visual, bahan tayang, dan media peraga disiapkan sesuai materi.',
              'Lembar kerja instruktur diselaraskan dengan kebutuhan latihan peserta.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.022.1',
        title: 'Merencanakan Evaluasi Hasil Pembelajaran',
        elemen: [
          {
            title: 'Menentukan metode dan instrumen evaluasi pembelajaran',
            kuk: [
              'Bentuk evaluasi formatif dan sumatif ditetapkan berbasis kriteria unjuk kerja.',
              'Kisi-kisi instrumen penilaian dirumuskan mencakup ranah kognitif, psikomotorik, dan afektif.'
            ]
          },
          {
            title: 'Menyiapkan perangkat uji dan rubrik penilaian',
            kuk: [
              'Soal tes teori dan lembar observasi praktik disusun dengan tolok ukur kelulusan yang jelas.',
              'Prosedur penilaian dan jadwal evaluasi didokumentasikan tertib.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.028.2',
        title: 'Melaksanakan Pelatihan Tatap Muka (Face To Face)',
        elemen: [
          {
            title: 'Membuka sesi pelatihan dan membangun iklim belajar positif',
            kuk: [
              'Hubungan awal yang kondusif (ice breaking & apersepsi) diciptakan dengan antusias.',
              'Tujuan pembelajaran dan indikator capaian diterangkan secara gamblang.'
            ]
          },
          {
            title: 'Memfasilitasi demonstrasi unjuk kerja dan latihan terbimbing',
            kuk: [
              'Keterampilan diperagakan secara bertahap dengan teknik 4 langkah instruksional.',
              'Umpan balik korektif diberikan saat peserta mempraktikkan keterampilan kerja.',
              'Ringkasan poin kunci dan sesi tanya jawab diadakan sebelum penutupan sesi.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.035.1',
        title: 'Penerapan K3 di Lembaga Pelatihan Kerja',
        elemen: [
          {
            title: 'Mengidentifikasi potensi bahaya dan risiko K3 di lingkungan pelatihan',
            kuk: [
              'Potensi bahaya fisik, ergonomis, kelistrikan, dan kimia di kelas/bengkel diinspeksi.',
              'Prosedur tanggap darurat dan alat pemadam api/P3K dipastikan siap pakai.'
            ]
          },
          {
            title: 'Menegakkan kepatuhan standar keselamatan kerja',
            kuk: [
              'Alat Pelindung Diri (APD) dan tata tertib keselamatan kerja disosialisasikan wajib.',
              'Insiden nyaris celaka (near-miss) dan kecelakaan kerja dicatat serta ditindaklanjuti.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.038.1',
        title: 'Mengelola Pemenuhan Persyaratan Bahasa, Literasi, dan Berhitung dalam Proses Pembelajaran',
        elemen: [
          {
            title: 'Mengidentifikasi kesiapan literasi dasar dan numerasi peserta',
            kuk: [
              'Kemampuan membaca teknis, pemahaman istilah industri, dan kalkulasi dasar diidentifikasi.',
              'Hambatan komunikasi bahasa diakomodasi melalui pendekatan instruksi bertahap.'
            ]
          },
          {
            title: 'Mengintegrasikan penguatan literasi ke dalam materi pelatihan',
            kuk: [
              'Istilah asing/teknis dijelaskan dengan padanan kata praktis dan ilustrasi kontekstual.',
              'Latihan perhitungan disajikan relevan dengan kebutuhan praktikum kerja.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.075.1',
        title: 'Menilai Kemajuan Kompetensi Peserta Pelatihan Secara Individu',
        elemen: [
          {
            title: 'Melaksanakan asesmen formatif kemajuan belajar',
            kuk: [
              'Observasi unjuk kerja dan tes lisan/tulis dilaksanakan sesuai instrumen MUK.',
              'Bukti portofolio hasil karya mandiri peserta diperiksa keabsahannya.'
            ]
          },
          {
            title: 'Menyampaikan umpan balik hasil penilaian kompetensi',
            kuk: [
              'Pencapaian kompetensi dan area pengayaan disampaikan secara empatik dan objektif.',
              'Nilai kemajuan belajar dicatat dalam buku nilai atau LMS lembaga.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.010.2',
        title: 'Menentukan Kebutuhan Pelatihan Individu',
        elemen: [
          {
            title: 'Mengidentifikasi profil kompetensi dan sasaran belajar individu',
            kuk: [
              'Data kinerja, portofolio tugas, dan kebutuhan pengembangan asesi dihimpun sistematis.',
              'Kesenjangan keterampilan individu dianalisis terhadap standar kompetensi kerja.'
            ]
          },
          {
            title: 'Merumuskan rekomendasi kebutuhan pelatihan personal',
            kuk: [
              'Sasaran pembelajaran individual dan durasi pencapaian dirumuskan realistis.',
              'Rekomendasi metode pembelajaran mandiri atau pendampingan disepakati bersama.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.015.1',
        title: 'Merancang Strategi Pembelajaran',
        elemen: [
          {
            title: 'Menentukan pendekatan dan model pembelajaran vokasi',
            kuk: [
              'Karakteristik peserta didik dewasa (andragogi) dan target kompetensi dipetakan.',
              'Strategi pembelajaran blended/tatap muka ditetapkan selaras dengan silabus.'
            ]
          },
          {
            title: 'Menetapkan alokasi waktu dan urutan penyampaian materi',
            kuk: [
              'Tahapan pengenalan, pendalaman praktik, dan konfirmasi hasil dirancang sistematis.',
              'Rencana strategi pembelajaran didokumentasikan dalam format standar lembaga.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.039.2',
        title: 'Mengelola Bahan Pelatihan Kerja',
        elemen: [
          {
            title: 'Mengidentifikasi kebutuhan dan spesifikasi bahan habis pakai',
            kuk: [
              'Jenis, volume, dan spesifikasi teknis bahan praktikum dihitung berdasarkan jumlah peserta.',
              'Pengadaan dan ketersediaan bahan diverifikasi sebelum sesi praktikum dimulai.'
            ]
          },
          {
            title: 'Menyimpan dan mendistribusikan bahan praktikum secara tertib',
            kuk: [
              'Bahan disimpan pada tempat aman sesuai lembar data keselamatan (MSDS).',
              'Pemakaian bahan dicatat dalam kartu kendali stok untuk akuntabilitas penggunaan.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.041.2',
        title: 'Mengelola Peralatan Pelatihan Kerja',
        elemen: [
          {
            title: 'Memeriksa kelayakan dan kesiapan peralatan praktikum',
            kuk: [
              'Peralatan mesin, komputer, dan perkakas tangan diuji fungsi dan kalibrasinya.',
              'Jadwal perawatan berkala dan kartu riwayat mesin dipelihara rutin.'
            ]
          },
          {
            title: 'Mengatur tata letak bengkel dan penyimpanan peralatan',
            kuk: [
              'Peralatan diatur ergonomis dan aman sesuai standar tata graha 5R/5S.',
              'Prosedur peminjaman dan pengembalian alat dijalankan disiplin.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.063.1',
        title: 'Menyiapkan Pelaksanaan Pelatihan atau Asesmen Berbasis Kompetensi',
        elemen: [
          {
            title: 'Mempersiapkan dokumen dan lingkungan uji berbasis kompetensi',
            kuk: [
              'Standar kompetensi, instrumen asesmen, dan panduan asesi disiapkan lengkap.',
              'Kondisi fisik tempat uji (pencahayaan, ventilasi, keamanan) diverifikasi kondusif.'
            ]
          },
          {
            title: 'Memberikan orientasi teknis kepada peserta/asesi',
            kuk: [
              'Alur pelaksanaan pelatihan/uji kompetensi dan hak-kewajiban asesi dipaparkan jelas.',
              'Konfirmasi kesiapan mental dan dokumen persyaratan asesi diverifikasi.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.064.1',
        title: 'Melaksanakan Pelatihan Berbasis Kompetensi (PBK)',
        elemen: [
          {
            title: 'Memfasilitasi proses pembelajaran berpusat pada peserta (Learner-Centered)',
            kuk: [
              'Peserta diarahkan mempelajari modul mandiri dan mempraktikkan keterampilan inti.',
              'Instruktur bertindak sebagai fasilitator, mentor, dan narasumber teknis.'
            ]
          },
          {
            title: 'Memonitor pencapaian kriteria unjuk kerja tiap peserta',
            kuk: [
              'Kemajuan penguasaan keterampilan dipantau menggunakan lembar cek capaian PBK.',
              'Bimbingan remedial diberikan kepada peserta yang mengalami kendala unjuk kerja.'
            ]
          }
        ]
      },
      {
        code: 'Nomor 78SPS02.068.1',
        title: 'Melakukan Asesmen Berbasis Kompetensi',
        elemen: [
          {
            title: 'Mengumpulkan bukti kompetensi langsung, tidak langsung, dan tambahan',
            kuk: [
              'Bukti observasi demonstrasi, tes lisan/tertulis, dan portofolio dihimpun valid.',
              'Prinsip asesmen (Valid, Reliabel, Fleksibel, Adil) dan aturan bukti (V-A-T-M) ditegakkan.'
            ]
          },
          {
            title: 'Mengambil keputusan rekomendasi asesmen dan mendokumentasikan',
            kuk: [
              'Bukti kompetensi dinilai terhadap kriteria unjuk kerja untuk menetapkan status K atau BK.',
              'Umpan balik asesmen disampaikan konstruktif dan berita acara ditandatangani para pihak.'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'SKM-06',
    code: 'SKM-BNSP-CAT-L3',
    title: 'Certified Asisten Trainer BNSP Level 3',
    category: 'Metodologi Pelatihan Kerja (Level 3)',
    unitsCount: 9,
    validityYears: 3,
    units: [
      {
        code: 'N.78SPS02.011.1',
        title: 'Mengidentifikasi Standar Kompetensi dan Kualifikasi Kerja',
        elemen: [
          {
            title: 'Mengidentifikasi struktur standar kompetensi kerja nasional atau internasional',
            kuk: [
              'Format SKKNI, unit kompetensi, elemen, dan kriteria unjuk kerja (KUK) dipelajari teliti.',
              'Hubungan standar kompetensi dengan jenjang kualifikasi KKNI diidentifikasi cermat.'
            ]
          },
          {
            title: 'Menjelaskan penerapan standar kompetensi pada program pelatihan',
            kuk: [
              'Pemetaan kompetensi terhadap kurikulum pelatihan kerja diverifikasi.',
              'Informasi standar kompetensi dikomunikasikan secara jelas kepada peserta didik.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.019.2',
        title: 'Merencanakan Penyajian Materi Pelatihan Kerja',
        elemen: [
          {
            title: 'Menyusun Rencana Pelaksanaan Pembelajaran (Lesson Plan/RPP)',
            kuk: [
              'Alur sesi pembelajaran disusun runut mencakup pendahuluan, penyajian, aplikasi, dan evaluasi.',
              'Metode pengajaran partisipatif dipilih sesuai karakteristik asesi.'
            ]
          },
          {
            title: 'Mempersiapkan media peraga dan bahan ajar',
            kuk: [
              'Bahan tayang visual, modul referensi, dan lembar praktikum disiapkan tepat waktu.',
              'Lembar kerja instruktur diselaraskan dengan tahapan latihan peserta.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.028.2',
        title: 'Melaksanakan Pelatihan Tatap Muka (Face to Face)',
        elemen: [
          {
            title: 'Membuka sesi pelatihan dan memotivasi peserta',
            kuk: [
              'Suasana belajar kondusif dan apersepsi materi dibangun komunikatif.',
              'Sasaran unjuk kerja dan manfaat pelatihan dipaparkan lugas.'
            ]
          },
          {
            title: 'Memfasilitasi demonstrasi unjuk kerja dan latihan terbimbing',
            kuk: [
              'Keterampilan diperagakan secara sistematis dengan teknik 4 langkah instruksional.',
              'Umpan balik korektif diberikan saat peserta mempraktikkan keterampilan kerja.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.035.1',
        title: 'Menerapkan K3 di Lembaga Pelatihan Kerja',
        elemen: [
          {
            title: 'Memeriksa kepatuhan keselamatan dan kesehatan kerja',
            kuk: [
              'Kondisi fisik ruang belajar/bengkel dan alat pelindung diri (APD) diperiksa rutin.',
              'Rambu bahaya dan jalur evakuasi tanggap darurat disosialisasikan aktif.'
            ]
          },
          {
            title: 'Melaksanakan prosedur pencegahan dan penanganan insiden kerja',
            kuk: [
              'Tindakan preventif bahaya kelistrikan, ergonomis, dan mekanik ditegakkan disiplin.',
              'Penanganan pertama pada kecelakaan (P3K) dan pelaporan insiden dijalankan sesuai SOP.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.061.1',
        title: 'Melakukan Komunikasi di Tempat Kerja',
        elemen: [
          {
            title: 'Mengelola komunikasi interpersonal yang efektif dan asertif',
            kuk: [
              'Pesan verbal dan non-verbal disampaikan jelas, santun, dan saling menghargai.',
              'Kemampuan mendengar aktif diterapkan dalam menerima instruksi dan masukan peserta.'
            ]
          },
          {
            title: 'Menggunakan media komunikasi kerja dan menangani perbedaan pendapat',
            kuk: [
              'Komunikasi tertulis, memo tugas, dan platform obrolan digital dimanfaatkan tepat etika.',
              'Perbedaan sudut pandang dan dinamika kelompok diselesaikan secara profesional.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.039.2',
        title: 'Mengelola Bahan Pelatihan Kerja',
        elemen: [
          {
            title: 'Menginventarisasi kebutuhan bahan habis pakai pelatihan',
            kuk: [
              'Jumlah dan spesifikasi teknis bahan praktikum dihitung berbasis peserta aktif.',
              'Penerimaan dan kondisi fisik bahan diverifikasi sesuai daftar pesanan.'
            ]
          },
          {
            title: 'Menyimpan dan mendistribusikan bahan praktikum',
            kuk: [
              'Bahan disimpan tertib pada tempat aman sesuai spesifikasi bahan (MSDS).',
              'Distribusi bahan dicatat pada kartu kendali stok untuk akuntabilitas penggunaan.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.041.2',
        title: 'Mengelola Peralatan Pelatihan Kerja',
        elemen: [
          {
            title: 'Menyiapkan dan menguji kelaikan peralatan praktikum',
            kuk: [
              'Alat perkakas, mesin penunjang, dan perangkat komputer diuji coba kelaikannya.',
              'Buku petunjuk operasional (manual book) dan SOP penggunaan dipastikan tersedia.'
            ]
          },
          {
            title: 'Mengatur penyimpanan dan perawatan preventif peralatan',
            kuk: [
              'Peralatan dibersihkan, ditata rapi, dan disimpan sesuai prinsip 5R/5S.',
              'Peminjaman dan pengembalian perkakas diadministrasikan dalam buku log harian.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.044.1',
        title: 'Memelihara Fasilitas Pelatihan Kerja',
        elemen: [
          {
            title: 'Menginspeksi kebersihan dan keteraturan fasilitas pelatihan',
            kuk: [
              'Ruang kelas, pencahayaan, sirkulasi udara, dan sanitasi diperiksa kelayakannya.',
              'Gangguan atau kerusakan sarana segera dilaporkan ke bagian pemeliharaan gedung.'
            ]
          },
          {
            title: 'Melaksanakan pemeliharaan rutin fasilitas TUK',
            kuk: [
              'Tindakan pembersihan rutin dan penataan kembali fasilitas dilakukan usai pelatihan.',
              'Jadwal pemeliharaan berkala didokumentasikan untuk menjamin kenyamanan asesi.'
            ]
          }
        ]
      },
      {
        code: 'N.78SPS02.075.1',
        title: 'Menilai Kemajuan Kompetensi Peserta Pelatihan Secara Individu',
        elemen: [
          {
            title: 'Melakukan observasi unjuk kerja dan pengujian kemajuan belajar',
            kuk: [
              'Kemajuan penguasaan keterampilan peserta dipantau menggunakan daftar cek unjuk kerja.',
              'Portofolio tugas mandiri dan kuis formatif dinilai sesuai kriteria SKKNI.'
            ]
          },
          {
            title: 'Memberikan umpan balik hasil pencapaian belajar',
            kuk: [
              'Hasil penilaian kemajuan kompetensi disampaikan secara empatik dan objektif.',
              'Rekapitulasi nilai kemajuan belajar dicatat dalam buku penilaian peserta.'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'SKM-02',
    code: 'SKM-BNSP-DM-03',
    title: 'Digital Marketing & E-Commerce UMKM Level 3',
    category: 'Ekonomi Digital & UMKM',
    unitsCount: 8,
    validityYears: 3,
    units: [
      {
        code: 'M.702000.001.01',
        title: 'Merancang Konten Promosi Digital TikTok & Social Media',
        elemen: [
          {
            title: 'Menyusun rencana konten promosi',
            kuk: ['Target audiens dan headline copywriting ditentukan.', 'Format video pendek dirancang interaktif.']
          }
        ]
      },
      {
        code: 'M.702000.005.01',
        title: 'Mengelola Transaksi Toko Online & Pembayaran QRIS',
        elemen: [
          {
            title: 'Proses pembayaran e-commerce',
            kuk: ['Integrasi gateway QRIS terverifikasi.', 'Pencatatan laporan penjualan otomatis tersimpan.']
          }
        ]
      }
    ]
  },
  {
    id: 'SKM-03',
    code: 'SKM-BNSP-SPBE-02',
    title: 'Digital Leadership & Enterprise Architecture SPBE',
    category: 'Tata Kelola Pemerintahan',
    unitsCount: 10,
    validityYears: 3,
    units: [
      {
        code: 'J.620100.002.01',
        title: 'Menyusun Arsitektur Layanan SPBE Instansi',
        elemen: [
          {
            title: 'Peta Rencana SPBE',
            kuk: ['Indikator domain SPBE dianalisis.', 'Layanan SPBE terintegrasi dengan Perpres 95/2018.']
          }
        ]
      }
    ]
  }
];

export const initialTUK: TUKRecord[] = [
  {
    id: 'TUK-01',
    code: 'TUK-MSR-MND',
    name: 'TUK Mandiri LPK MSR HQ',
    type: 'TUK Mandiri',
    address: 'Jl. Prabu Geusan Ulun No. 128, Regol, Kabupaten Sumedang (Headquarter)',
    capacity: 40,
    manager: 'Drs. Supriatna, M.Pd.',
    phone: '0812-3344-5566',
    status: 'Terakreditasi'
  },
  {
    id: 'TUK-02',
    code: 'TUK-BKN-JKT',
    name: 'TUK Tempat Kerja Digital BKN Pusat Jakarta',
    type: 'TUK Tempat Kerja',
    address: 'Jl. Mayjen Sutoyo No. 12, Cililitan, Jakarta Timur',
    capacity: 60,
    manager: 'Dra. Endang Herawati, M.Si.',
    phone: '0811-9988-7711',
    status: 'Terakreditasi'
  },
  {
    id: 'TUK-03',
    code: 'TUK-HALL-BDG',
    name: 'TUK Sewaktu Digital Hall Grand Asrilia Bandung',
    type: 'TUK Sewaktu',
    address: 'Jl. Pelajar Pejuang 45 No. 123, Lengkong, Bandung',
    capacity: 100,
    manager: 'Ir. Ahmad Firdaus, M.M.',
    phone: '0813-8877-6655',
    status: 'Terakreditasi'
  }
];

export const initialPenugasanAsesor: PenugasanAsesor[] = [
  {
    id: 'ST-01',
    suratTugasNo: 'ST/LSP-MSR/BNSP/2026/089',
    asesorId: 'INS-01',
    asesorName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    regMetNo: 'MET.000.003829 / 74312 2424 4 0231225',
    skemaTitle: 'Certified Master Trainer BNSP Level 6',
    tukName: 'TUK Mandiri LPK MSR HQ',
    date: '2026-08-05',
    totalAsesi: 20,
    status: 'Aktif'
  },
  {
    id: 'ST-02',
    suratTugasNo: 'ST/LSP-MSR/BNSP/2026/092',
    asesorId: 'INS-02',
    asesorName: 'Maya Suhayaati Kurniasih, S.E., M.M.',
    regMetNo: 'MET.000.08219',
    skemaTitle: 'Digital Marketing & E-Commerce UMKM Level 3',
    tukName: 'TUK Sewaktu Digital Hall Grand Asrilia Bandung',
    date: '2026-08-10',
    totalAsesi: 25,
    status: 'Aktif'
  },
  {
    id: 'ST-03',
    suratTugasNo: 'ST/LSP-MSR/BNSP/2026/095',
    asesorId: 'INS-01',
    asesorName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    regMetNo: 'MET.000.003829 / 74312 2424 4 0231225',
    skemaTitle: 'Certified Senior Trainer BNSP Level 5',
    tukName: 'TUK Tempat Kerja Digital BKN Pusat Jakarta',
    date: '2026-08-25',
    totalAsesi: 18,
    status: 'Aktif'
  }
];

export const initialFormulirBNSP: FormulirBNSP[] = [
  {
    id: 'FORM-01',
    code: 'APL-01',
    title: 'Permohonan Sertifikasi Kompetensi (APL-01)',
    asesiName: 'Budi Santoso (UMKM Kopi)',
    skemaTitle: 'Digital Marketing & E-Commerce UMKM Level 3',
    status: 'Selesai TTD',
    updatedAt: '2026-07-29 09:30'
  },
  {
    id: 'FORM-02',
    code: 'APL-02',
    title: 'Asesmen Mandiri 17 Unit K/BK (APL-02)',
    asesiName: 'Dra. Endang Herawati, M.Si.',
    skemaTitle: 'Certified Senior Trainer BNSP Level 5',
    status: 'Selesai TTD',
    updatedAt: '2026-08-02 10:15'
  },
  {
    id: 'FORM-03',
    code: 'MUK',
    title: 'Materi Uji Kompetensi & Rubrik Praktik (MUK)',
    asesiName: 'Budi Santoso (UMKM Kopi)',
    skemaTitle: 'Digital Marketing & E-Commerce UMKM Level 3',
    status: 'Lengkap & Valid',
    updatedAt: '2026-07-30 14:00'
  },
  {
    id: 'FORM-04',
    code: 'FR.AK',
    title: 'Persetujuan Asesmen & Kerahasiaan (FR.AK-01)',
    asesiName: 'Muhamad Sanusi Rohendi',
    skemaTitle: 'Certified Master Trainer BNSP Level 6',
    status: 'Selesai TTD',
    updatedAt: '2026-07-25 08:00'
  },
  {
    id: 'FORM-05',
    code: 'FR.IA',
    title: 'Instrumen Asesmen Observasi & Wawancara (FR.IA-02)',
    asesiName: 'Muhamad Sanusi Rohendi',
    skemaTitle: 'Certified Master Trainer BNSP Level 6',
    status: 'Selesai TTD',
    updatedAt: '2026-07-26 11:30'
  },
  {
    id: 'FORM-06',
    code: 'FR.AC',
    title: 'Rekomendasi & Keputusan Asesmen BNSP (FR.AC-01)',
    asesiName: 'Muhamad Sanusi Rohendi',
    skemaTitle: 'Certified Master Trainer BNSP Level 6',
    status: 'Selesai TTD',
    updatedAt: '2026-07-28 16:00'
  }
];

export const initialBankSoalBNSP: BankSoalBNSP[] = [
  {
    id: 'SOAL-01',
    skemaCode: 'SKM-BNSP-MT-L6',
    skemaTitle: 'Certified Master Trainer BNSP Level 6',
    unitCode: 'N.78SPS02.001.2',
    type: 'Teori',
    question: 'Jelaskan perbedaan mendasar antara kurikulum berpatokan pada isi (Content-based) dengan Kurikulum Berbasis Kompetensi (CBT) standar BNSP!',
    rubric: 'Jawaban harus memuat: 1) Penekanan Unjuk Kerja / Output, 2) Kriteria KUK SKKNI, 3) Metode pengukuran bukti langsung portofolio.'
  },
  {
    id: 'SOAL-02',
    skemaCode: 'SKM-BNSP-MT-L6',
    skemaTitle: 'Certified Master Trainer BNSP Level 6',
    unitCode: 'N.78SPS02.008.2',
    type: 'Uji Praktik / Unjuk Kerja',
    question: 'Simulasikan Micro-Teaching selama 15 menit menggunakan media Presentasi Digital LMS MSR dengan metode Andragogi Interaktif!',
    rubric: 'Diuji menggunakan FR.IA.01 (Observasi Langsung). Skor minimal 85 untuk dinyatakan Kompeten.'
  },
  {
    id: 'SOAL-03',
    skemaCode: 'SKM-BNSP-DM-03',
    skemaTitle: 'Digital Marketing & E-Commerce UMKM Level 3',
    unitCode: 'M.702000.001.01',
    type: 'Uji Praktik / Unjuk Kerja',
    question: 'Buatlah 1 Campaign Iklan TikTok Ads / Facebook Ads lengkap dengan headline Hook, Body Copy, dan Link Payment QRIS MSR!',
    rubric: 'Bukti screenshot campaign aktif + kelengkapan elemen copywriting.'
  }
];

export const initialLogbookAsesor: LogbookAsesor[] = [
  {
    id: 'LOG-01',
    date: '2026-07-28',
    asesorName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    activity: 'Melaksanakan Asesmen Praktik & Wawancara Skema Master Trainer BNSP Level 6',
    skemaTitle: 'Certified Master Trainer BNSP Level 6',
    tukName: 'TUK Mandiri LPK MSR HQ',
    durationHours: 8,
    asesiCount: 20,
    notes: 'Seluruh 20 asesi dinyatakan KOMPETEN berdasarkan bukti portofolio dan verifikasi Micro-teaching.'
  },
  {
    id: 'LOG-02',
    date: '2026-08-01',
    asesorName: 'Maya Suhayaati Kurniasih, S.E., M.M.',
    activity: 'Melaksanakan Observasi Praktik Toko Online & Promosi Digital',
    skemaTitle: 'Digital Marketing & E-Commerce UMKM Level 3',
    tukName: 'TUK Sewaktu Digital Hall Grand Asrilia Bandung',
    durationHours: 6,
    asesiCount: 12,
    notes: '11 Asesi KOMPETEN, 1 Asesi BELUM KOMPETEN (perlu melengkapi bukti transaksi QRIS).'
  }
];

export const initialTestimonials: Testimoni[] = [
  {
    id: 'TST-101-1',
    kelasId: 'KLS-101',
    kelasTitle: 'SPBE & Digital Leadership',
    pesertaName: 'Dr. Heri Supriadi, M.Si.',
    pesertaTitle: 'Widyaiswara Ahli Madya BKPSDM',
    rating: 5,
    date: '2026-07-15',
    comment: 'Materi metodologi 14 Unit SKKNI sangat komprehensif. Simulasi microteaching dan bimbingan Pak Sanusi Rohendi langsung membuat kami siap mengikuti uji kompetensi BNSP hingga Lulus dan KOMPETEN!',
    batch: 'Batch IV Metodologi'
  },
  {
    id: 'TST-101-2',
    kelasId: 'KLS-101',
    kelasTitle: 'SPBE & Digital Leadership',
    pesertaName: 'Ratna Sari, S.Pd., M.M.',
    pesertaTitle: 'Master Trainer Vokasi Industri Swasta',
    rating: 5,
    date: '2026-07-20',
    comment: 'LMS LPK MSR luar biasa praktis. Penyusunan Rencana Pembelajaran (RP) dan evaluasi pelatihan diajarkan sangat runtut. Sangat direkomendasikan untuk siapapun yang butuh lisensi BNSP Level 6.',
    batch: 'Batch IV Metodologi'
  },
  {
    id: 'TST-100-1',
    kelasId: 'KLS-100',
    kelasTitle: 'Digital Marketing & E-Commerce UMKM',
    pesertaName: 'H. Dadang Mulyana',
    pesertaTitle: 'Owner Olahan Tahu & Snack Sumedang',
    rating: 5,
    date: '2026-07-10',
    comment: 'Omzet jualan saya melonjak 3x lipat setelah belajar strategi promo Marketplace dan pendaftaran E-Katalog Lokal di LPK MSR. Fasilitatornya sangat sabar mengajari!',
    batch: 'Angkatan II UMKM Juara'
  },
  {
    id: 'TST-100-2',
    kelasId: 'KLS-100',
    kelasTitle: 'Digital Marketing & E-Commerce UMKM',
    pesertaName: 'Eni Suhartini',
    pesertaTitle: 'Owner Batik Keris Tulis Sumedang',
    rating: 5,
    date: '2026-07-25',
    comment: 'Praktik desain produk memakai Canva dan integrasi pembayaran QRIS langsung bisa diterapkan di toko online saya. Terima kasih LPK MSR!',
    batch: 'Angkatan II UMKM Juara'
  },
  {
    id: 'TST-103-1',
    kelasId: 'KLS-103',
    kelasTitle: 'Certified Master Trainer BNSP (Level 6)',
    pesertaName: 'Agus Firmansyah, S.STP.',
    pesertaTitle: 'Kabid Layanan Digital Diskominfosanditik',
    rating: 5,
    date: '2026-07-18',
    comment: 'Sangat membantu dalam akselerasi indeks SPBE Kabupaten. Modul audit e-katalog dan digital leadership ASN benar-benar kontekstual dengan kebijakan Pemkab Sumedang.',
    batch: 'Angkatan III SPBE 2026'
  },
  {
    id: 'TST-104-1',
    kelasId: 'KLS-104',
    kelasTitle: 'Pelatihan Kerja Bisnis & Manajemen Perusahaan Swasta (KBLI 78425)',
    pesertaName: 'Budi Santoso, M.M.',
    pesertaTitle: 'Operations Manager Retail Swasta',
    rating: 5,
    date: '2026-07-28',
    comment: 'Metode pelatihan blended learning sangat cocok untuk pekerja profesional. Materi tata kelola bisnis swasta disajikan dengan studi kasus riil perusahaan.',
    batch: 'Batch Bisnis & Manajemen 2026'
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'LOG-2026-001',
    timestamp: '2026-08-16 09:15:32',
    actorName: 'Fajar Pratama, S.Pd., M.Ed.',
    actorRole: 'divisi_monev',
    actorNip: '198706152011011003',
    division: 'Divisi Monitoring & Evaluasi Diklat',
    actionType: 'VERIFIKASI_MODUL',
    targetEntity: 'Modul MAT-01: Tata Kelola Digital SPBE & Arsitektur Domain Layanan',
    details: 'Verifikasi & Validasi sah modul ajar 14 Unit SKKNI selesai. Skor Mutu Monev: 96/100. Status: Terverifikasi.',
    status: 'SUCCESS',
    ipAddress: '192.168.10.45',
    hash: 'sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069'
  },
  {
    id: 'LOG-2026-002',
    timestamp: '2026-08-16 10:42:15',
    actorName: 'Dewi Anggraeni, S.E., M.Ak.',
    actorRole: 'divisi_keuangan',
    actorNip: '198911142013012002',
    division: 'Divisi Keuangan LPK MSR',
    actionType: 'TRANSAKSI_KEUANGAN',
    targetEntity: 'SP2D Pemkab Sumedang / Bapenda (TRX-01)',
    details: 'Verifikasi pelunasan invoice INV/MSR/2026/08/101 nominal Rp 122.500.000 via Giro Bank BJB. Status diubah ke Lunas.',
    status: 'SUCCESS',
    ipAddress: '192.168.10.22',
    hash: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  },
  {
    id: 'LOG-2026-003',
    timestamp: '2026-08-16 11:05:40',
    actorName: 'Dewi Anggraeni, S.E., M.Ak.',
    actorRole: 'divisi_keuangan',
    actorNip: '198911142013012002',
    division: 'Divisi Keuangan LPK MSR',
    actionType: 'PENERBITAN_KUITANSI',
    targetEntity: 'Kuitansi Digital KWT-2026-001 (Bapenda)',
    details: 'Penerbitan Kuitansi Sah Resmi TTE berstempel LUNAS Divisi Keuangan LPK MSR untuk program Manajemen Risiko SPBE.',
    status: 'SUCCESS',
    ipAddress: '192.168.10.22',
    hash: 'sha256:4a5b6c7d8e9f0123456789abcdef0123456789abcdef0123456789abcdef0123'
  },
  {
    id: 'LOG-2026-004',
    timestamp: '2026-08-16 13:20:10',
    actorName: 'Bambang Trianto, S.Kom.',
    actorRole: 'admin',
    actorNip: '199003252014021001',
    division: 'Administrator LPK MSR',
    actionType: 'BULK_UPDATE_NILAI',
    targetEntity: '6 Rekor Nilai Peserta (Kelas KLS-101)',
    details: 'Bulk Update: Penerbitan E-Sertifikat Digital masal dan sinkronisasi transkrip nilai predikat Sangat Memuaskan.',
    status: 'SUCCESS',
    ipAddress: '192.168.10.10',
    hash: 'sha256:88d4266fd4e6338d13b845fcf289579d209c897823b9217da3e161936f031589'
  },
  {
    id: 'LOG-2026-005',
    timestamp: '2026-08-16 14:10:05',
    actorName: 'Bambang Trianto, S.Kom.',
    actorRole: 'admin',
    actorNip: '199003252014021001',
    division: 'Administrator LPK MSR',
    actionType: 'BULK_UPDATE_KELAS',
    targetEntity: '2 Kelas Pelatihan (KLS-100, KLS-104)',
    details: 'Bulk Update Status: Mengubah status 2 kelas menjadi "Berjalan" dan membuka akses paket materi terintegrasi.',
    status: 'SUCCESS',
    ipAddress: '192.168.10.10',
    hash: 'sha256:9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'
  },
  {
    id: 'LOG-2026-006',
    timestamp: '2026-08-16 15:30:44',
    actorName: 'Fajar Pratama, S.Pd., M.Ed.',
    actorRole: 'divisi_monev',
    actorNip: '198706152011011003',
    division: 'Divisi Monitoring & Evaluasi Diklat',
    actionType: 'VERIFIKASI_MODUL',
    targetEntity: 'Modul MAT-02: Manajemen Risiko SPBE Berdasarkan PermenPANRB No. 5/2020',
    details: 'Verifikasi modul ajar berhasil disetujui. Rubrik asesmen dan skenario studi kasus Pemkab dinyatakan lengkap (Skor 95).',
    status: 'SUCCESS',
    ipAddress: '192.168.10.45',
    hash: 'sha256:5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8'
  },
  {
    id: 'LOG-2026-007',
    timestamp: '2026-08-16 16:02:18',
    actorName: 'Dewi Anggraeni, S.E., M.Ak.',
    actorRole: 'divisi_keuangan',
    actorNip: '198911142013012002',
    division: 'Divisi Keuangan LPK MSR',
    actionType: 'TRANSAKSI_KEUANGAN',
    targetEntity: 'Faktur Pajak & Invoice INV/MSR/2026/08/102 (Dinkes)',
    details: 'Pencatatan realisasi SP2D APBD Dinkes Sumedang termin I nominal Rp 70.000.000.',
    status: 'SUCCESS',
    ipAddress: '192.168.10.22',
    hash: 'sha256:2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae'
  }
];
