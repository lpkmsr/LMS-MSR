export type RoleType =
  | 'admin'
  | 'divisi_monev'
  | 'divisi_keuangan'
  | 'manajer_pelatihan'
  | 'instruktur'
  | 'asesor'
  | 'peserta'
  | 'peserta_umum'
  | 'executive';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  nip?: string;
  nik?: string;
  userCategory?:
    | 'Masyarakat Umum'
    | 'UMKM / Wirausaha'
    | 'Pencari Kerja'
    | 'ASN / PNS'
    | 'Instruktur / Trainer'
    | 'Asesor / Penguji'
    | 'Admin'
    | 'Divisi Monitoring & Evaluasi Diklat'
    | 'Administrator LPK MSR'
    | 'Divisi Keuangan LPK MSR'
    | string;
  role: RoleType;
  skpd?: string; // Instansi / SKPD / Nama UMKM / Alamat
  bnspRegisterNo?: string;
  status: 'Aktif' | 'Non-Aktif' | 'Pending';
  avatar?: string;
  createdAt: string;
}

export interface Role {
  id: string;
  name: string;
  code: RoleType;
  description: string;
  permissionsCount: number;
  userCount: number;
}

export interface Instruktur {
  id: string;
  name: string;
  title: string;
  nip?: string;
  expertise: string[];
  certification: string; // e.g. BNSP Level 6 Master Trainer
  phone: string;
  email: string;
  rating: number;
  totalClasses: number;
  status: 'Aktif' | 'Cuti';
  avatar?: string;
}

export interface Peserta {
  id: string;
  name: string;
  nip?: string;
  nik?: string;
  email: string;
  phone?: string;
  skpd: string; // e.g. BKPSDM Sumedang OR Nama UMKM / Alamat
  jabatan: string; // e.g. Owner UMKM / Pencari Kerja / Analis
  kategoriPeserta?: 'Masyarakat Umum' | 'UMKM / Wirausaha' | 'Pencari Kerja' | 'ASN / PNS';
  kecamatan?: string;
  totalJP: number;
  completedCourses: number;
  activeCourses: number;
  status: 'Aktif' | 'Lulus' | 'Non-Aktif';
}

export type SasaranKategori =
  | 'Pelatihan ASN'
  | 'Mahasiswa / Siswa'
  | 'Peserta Umum / UMKM';

export type JenisPelatihan =
  | 'Sertifikasi Profesi BNSP'
  | 'Vokasi & Keterampilan Praktis'
  | 'Tata Kelola SPBE & Digital Governance'
  | 'Kewirausahaan & Digital Marketing UMKM'
  | 'Teknologi Informasi & Multimedia'
  | 'Kegiatan Penunjang Pendidikan & Riset';

export interface Kategori {
  id: string;
  code: string;
  name: string;
  description: string;
  iconName: string;
  courseCount: number;
  color: string;
  sasaranPeserta: SasaranKategori;
  sasaranPesertaList?: SasaranKategori[];
  jenisPelatihan: JenisPelatihan;
  kbliRef?: string;
  levelKkni?: string;
}

export interface Kelas {
  id: string;
  code: string;
  title: string;
  kategoriId: string;
  kategoriName: string;
  instrukturId: string;
  instrukturName: string;
  batch: string;
  type: 'Online' | 'Offline' | 'Blended';
  quota: number;
  enrolled: number;
  jpTotal: number;
  startDate: string;
  endDate: string;
  status: 'Pendaftaran' | 'Berjalan' | 'Selesai' | 'Segera Hadir';
  price: number;
  coverImage?: string;
  enrolledUserIds?: string[];
  enrolledEmails?: string[];
}

export interface Jadwal {
  id: string;
  kelasId: string;
  kelasTitle: string;
  topic: string;
  date: string;
  timeStart: string;
  timeEnd: string;
  type: 'Online (Zoom)' | 'Offline (Aplikasi MSR)' | 'Praktikum Mandiri' | 'Blended';
  location: string;
  instrukturName: string;
  status: 'Mendatang' | 'Berlangsung' | 'Selesai';
}

export interface ModulChapter {
  id: string;
  title: string;
  jp: number;
  competenceIndicator: string;
  content: string;
}

export interface Materi {
  id: string;
  kelasId: string;
  kelasTitle: string;
  codeUnit?: string; // e.g., N.78SPS02.008.2
  title: string;
  description: string;
  fileType: 'pdf' | 'docx' | 'pptx' | 'zip';
  fileSize: string;
  downloadUrl?: string;
  uploadedAt: string;
  isDigitalModule?: boolean;
  chapters?: ModulChapter[];
  completed?: boolean;
  videoId?: string;
  videoTitle?: string;
  videoDuration?: string;
  videoUrl?: string;
  videoThumbnail?: string;
  // Verifikasi oleh Divisi Monev Diklat
  verificationStatus?: 'Terverifikasi' | 'Menunggu Verifikasi' | 'Revisi';
  verifiedBy?: string;
  verifiedAt?: string;
  verificationNotes?: string;
  monevScore?: number;
  monevChecklist?: {
    skkniConformity: boolean;
    learningRubricComplete: boolean;
    cbtAssessmentValid: boolean;
    digitalFormattingStandard: boolean;
  };
}

export interface VideoMateri {
  id: string;
  kelasId: string;
  kelasTitle: string;
  title: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  completed: boolean;
  views: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  kelasId: string;
  kelasTitle: string;
  title: string;
  durationMinutes: number;
  totalQuestions: number;
  passingGrade: number; // e.g. 75
  questions: QuizQuestion[];
}

export interface Sertifikat {
  id: string;
  certNumber: string; // e.g., MSR-71/TOT-L6/GIB/2026
  pesertaId: string;
  pesertaName: string;
  nip: string;
  kelasTitle: string;
  skemaCompetency: string;
  issueDate: string;
  validUntil?: string;
  signatureHash: string;
  qrCodeUrl?: string;
  status: 'Valid' | 'Revoked';
  score?: number;
  predicate?: 'Sangat Memuaskan' | 'Memuaskan' | 'Kompeten';
  certType?: 'Pelatihan LPK MSR' | 'Pelatihan LPK MSR INDONESIA' | 'Lisensi BNSP Level 6' | 'Instruktur Senior BNSP Level 5' | 'Certified Senior Trainer BNSP Level 5' | 'Certified Trainer BNSP Level 4' | 'Certified Asisten Trainer BNSP Level 3' | 'Digital Marketing UMKM';
  driveFileId?: string;
  driveWebViewLink?: string;
  driveUploadedAt?: string;
}

export interface Pembayaran {
  id: string;
  invoiceNumber: string;
  pesertaOrInstansi: string;
  kelasTitle: string;
  amount: number;
  paymentMethod: 'e-Katalog SP2D' | 'Transfer Bank BDG' | 'QRIS' | 'E-Wallet';
  date: string;
  status: 'Lunas' | 'Menunggu Konfirmasi' | 'Dibatalkan';
  proofUrl?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  clientNipOrNpwp: string;
  items: { description: string; jp: number; qty: number; unitPrice: number }[];
  taxAmount: number;
  totalAmount: number;
  dueDate: string;
  issuedDate: string;
  status: 'Unpaid' | 'Paid' | 'Overdue';
}

export interface KehadiranRecord {
  id: string;
  pesertaId: string;
  pesertaName: string;
  nip: string;
  kelasTitle: string;
  sessiDate: string;
  timeIn: string;
  gpsCoords: string;
  locationName: string;
  selfieUrl: string;
  status: 'Hadir Tepat Waktu' | 'Izin' | 'Sakit' | 'Tanpa Keterangan';
  jpEarned: number;
  verificationMethod?: 'GPS & Swafoto Kamera' | 'Scan QR Sesi' | 'Verifikasi Manual';
}

export interface Testimoni {
  id: string;
  kelasId: string;
  kelasTitle: string;
  pesertaName: string;
  pesertaTitle: string;
  avatar?: string;
  rating: number; // 1-5
  date: string;
  comment: string;
  batch?: string;
}

export interface ProgressPeserta {
  pesertaId: string;
  pesertaName: string;
  nip: string;
  skpd: string;
  kelasTitle: string;
  progressPercent: number;
  materiDone: number;
  materiTotal: number;
  quizStatus: 'Belum' | 'Lulus' | 'Remidial';
  lastActive: string;
}

export interface NilaiPeserta {
  id: string;
  pesertaId: string;
  pesertaName: string;
  nip: string;
  skpd: string;
  kelasTitle: string;
  preTestScore: number;
  postTestScore: number;
  assignmentScore: number;
  finalScore: number;
  gradePredicate: 'Sangat Memuaskan' | 'Memuaskan' | 'Cukup' | 'Belum Lulus';
  statusSertifikat: 'Sudah Terbit' | 'Proses';
}

export interface SystemSetting {
  appName: string;
  organizationName: string;
  ownerName: string;
  masterTrainerNip: string;
  email: string;
  phone: string;
  address: string;
  bnspAccreditation: string;
  bnspRegisterNo: string;
  spbeIntegrationUrl: string;
  enableGpsVerification: boolean;
  enableAutoCertificate: boolean;
  // Kop Surat Lembaga
  kopSuratTitle?: string;
  kopSuratSubtitle?: string;
  kopSuratAddress?: string;
  kopSuratContact?: string;
  kopSuratWebsite?: string;
  kopSuratDocRegNo?: string;
  kopSuratPostCode?: string;
  // Google Drive Background Service
  autoUploadCertToDrive?: boolean;
  driveCertificatesFolderName?: string;
  driveCertificatesFolderId?: string;
  // WhatsApp Notification Service
  enableWhatsAppNotification?: boolean;
  whatsAppProvider?: 'twilio' | 'fonnte' | 'wablas' | 'local_gateway';
  autoNotifyOnCertIssued?: boolean;
  autoNotifyOnAssessmentScheduled?: boolean;
  twilioAccountSid?: string;
  twilioAuthToken?: string;
  twilioFromNumber?: string;
  gatewayApiToken?: string;
  gatewayEndpointUrl?: string;
  gatewayDeviceKey?: string;
}

export type WhatsAppProvider = 'twilio' | 'fonnte' | 'wablas' | 'local_gateway';

export interface WhatsAppNotificationConfig {
  enabled: boolean;
  provider: WhatsAppProvider;
  autoNotifyOnCertIssued: boolean;
  autoNotifyOnAssessmentScheduled: boolean;
  twilioAccountSid?: string;
  twilioAuthToken?: string;
  twilioFromNumber?: string;
  gatewayApiToken?: string;
  gatewayEndpointUrl?: string;
  gatewayDeviceKey?: string;
  senderName?: string;
}

export interface WhatsAppLog {
  id: string;
  timestamp: string;
  recipientName: string;
  recipientPhone: string;
  eventType: 'SERTIFIKAT_TERBIT' | 'JADWAL_ASESMEN_BARU' | 'UJI_COBA';
  provider: WhatsAppProvider;
  status: 'Terkirim' | 'Gagal' | 'Simulasi Sukses';
  messagePreview: string;
  details?: string;
  waDirectUrl?: string;
}

export interface SkemaSertifikasi {
  id: string;
  code: string; // e.g. SKM-BNSP-DM-01
  title: string;
  category: string;
  unitsCount: number;
  validityYears: number;
  units: {
    code: string;
    title: string;
    elemen: {
      title: string;
      kuk: string[];
    }[];
  }[];
}

export interface TUKRecord {
  id: string;
  code: string;
  name: string;
  type: 'TUK Sewaktu' | 'TUK Tempat Kerja' | 'TUK Mandiri';
  address: string;
  capacity: number;
  manager: string;
  phone: string;
  status: 'Terakreditasi' | 'Proses';
}

export interface PenugasanAsesor {
  id: string;
  suratTugasNo: string;
  asesorId: string;
  asesorName: string;
  regMetNo: string;
  skemaTitle: string;
  tukName: string;
  date: string;
  totalAsesi: number;
  status: 'Aktif' | 'Selesai';
}

export interface FormulirBNSP {
  id: string;
  code: 'APL-01' | 'APL-02' | 'MUK' | 'FR.AK' | 'FR.IA' | 'FR.AC';
  title: string;
  asesiName: string;
  skemaTitle: string;
  status: 'Draft' | 'Lengkap & Valid' | 'Selesai TTD';
  updatedAt: string;
}

export interface BankSoalBNSP {
  id: string;
  skemaCode: string;
  skemaTitle: string;
  unitCode: string;
  type: 'Teori' | 'Uji Praktik / Unjuk Kerja' | 'Wawancara';
  question: string;
  rubric: string;
}

export interface LogbookAsesor {
  id: string;
  date: string;
  asesorName: string;
  activity: string;
  skemaTitle: string;
  tukName: string;
  durationHours: number;
  asesiCount: number;
  notes: string;
}

export interface AsesmenJadwal {
  id: string;
  pesertaId: string;
  pesertaName: string;
  nikOrNip: string;
  skemaCompetency: string;
  date: string;
  time: string;
  location: string;
  asesorId: string;
  asesorName: string;
  status: 'Mendatang' | 'Berlangsung' | 'Selesai' | 'Dibatalkan';
  attendanceStatus: 'Hadir' | 'Belum Konfirmasi' | 'Absen';
  notes?: string;
}

export interface VerifikasiPortofolio {
  id: string;
  pesertaId: string;
  pesertaName: string;
  dokumenLengkap: boolean;
  dokumenValid: boolean;
  buktiKompetensi: boolean;
  buktiPengalaman: boolean;
  buktiPelatihan: boolean;
  notes: string;
  verifiedAt: string;
}

export interface PenilaianAsesmen {
  id: string;
  pesertaId: string;
  pesertaName: string;
  skemaCompetency: string;
  nilaiTeori: number;
  nilaiPraktik: number;
  nilaiObservasi: number;
  nilaiWawancara: number;
  nilaiPortofolio: number;
  nilaiPresentasi: number;
  catatanAsesor: string;
  rekomendasiStatus: 'Kompeten' | 'Belum Kompeten' | 'Perlu Asesmen Ulang' | 'Pending';
  digitalSignature: string;
  qrCodeUrl: string;
  updatedAt: string;
}

export interface BeritaAcaraAsesmen {
  id: string;
  nomorBA: string;
  skemaCompetency: string;
  date: string;
  asesorName: string;
  totalPeserta: number;
  pesertaKompeten: number;
  pesertaBelumKompeten: number;
  status: 'Terbit' | 'Draft';
  downloadUrl?: string;
}

export type AuditActionType =
  | 'VERIFIKASI_MODUL'
  | 'TRANSAKSI_KEUANGAN'
  | 'PENERBITAN_KUITANSI'
  | 'BULK_UPDATE_NILAI'
  | 'BULK_UPDATE_KELAS'
  | 'EDIT_PROFIL'
  | 'PENGATURAN_SISTEM'
  | 'LOGIN_SWITCH';

export interface AuditLog {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: RoleType | string;
  actorNip?: string;
  division?: string;
  actionType: AuditActionType;
  targetEntity: string;
  details: string;
  status: 'SUCCESS' | 'WARNING' | 'INFO';
  ipAddress?: string;
  hash?: string;
}
