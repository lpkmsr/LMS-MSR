import React, { useState, useEffect } from 'react';
import { Role, RoleType } from '../../types';
import {
  ShieldCheck,
  Users,
  CheckCircle2,
  XCircle,
  Eye,
  Sparkles,
  Lock,
  Award,
  BookOpen,
  CreditCard,
  Activity,
  FileBarChart,
  Settings,
  ChevronRight,
  Building2,
  ShoppingBag,
  TrendingUp,
  GraduationCap,
  Edit3,
  RotateCcw,
  Save,
  X,
  Plus,
  AlertCircle
} from 'lucide-react';

interface MasterRoleProps {
  roles?: Role[];
  activeRole?: RoleType;
  setActiveRole?: (role: RoleType) => void;
}

export interface RoleConfigItem {
  title: string;
  category: string;
  color: string;
  icon: any;
  description: string;
  allowedMenus: string[];
  restrictedMenus: string[];
  highlightFeatures: string[];
}

const STORAGE_KEY_ROLES = 'lpk_msr_role_configurations_v2';

const ALL_STANDARD_LMS_MODULES = [
  'Dashboard Utama LMS',
  'Landing Page Website',
  'Master Data: Pengguna & Peserta LMS',
  'Master Role & Hak Akses',
  'Master Kategori & KBLI',
  'Master Instruktur',
  'Kelas & Batch Diklat',
  'Jadwal Sesi Pembelajaran',
  'Modul Digital Ajar 14 Unit',
  'Video HLS Stream Pembelajaran',
  'Quiz CBT & Bank Soal',
  'E-Sertifikat Digital QR SHA-256',
  'Pembayaran & Konfirmasi SP2D',
  'Invoice & Detail RAB',
  'Presensi Digital GPS & Swafoto',
  'Monitoring Progres Belajar',
  'Buku Nilai & Transkrip PDF',
  'Laporan Pelatihan & ROTI PDF',
  'Dashboard Asesor BNSP',
  'Modul Sertifikasi BNSP',
  'Google Workspace (Drive & Sheets)',
  'Pengaturan Sistem LMS'
];

export const initialRoleConfig: Record<RoleType, RoleConfigItem> = {
  admin: {
    title: 'Administrator System LMS',
    category: 'Pusat Kontrol & Tata Kelola Penuh',
    color: 'from-amber-500 to-amber-700',
    icon: ShieldCheck,
    description:
      'Akses penuh tanpa batasan ke seluruh 22 modul sistem, mencakup pengelolaan pengguna & peserta terpadu, hak akses role, kurikulum KBLI, SP2D keuangan, monitoring presensi GPS, penerbitan e-sertifikat, dan konfigurasi sistem.',
    allowedMenus: [
      'Dashboard Utama LMS',
      'Landing Page Website',
      'Master Data: Pengguna & Peserta LMS',
      'Master Role & Hak Akses',
      'Master Kategori & KBLI',
      'Master Instruktur',
      'Kelas & Batch Diklat',
      'Jadwal Sesi Pembelajaran',
      'Modul Digital Ajar 14 Unit',
      'Video HLS Stream Pembelajaran',
      'Quiz CBT & Bank Soal',
      'E-Sertifikat Digital QR SHA-256',
      'Pembayaran & Konfirmasi SP2D',
      'Invoice & Detail RAB',
      'Presensi Digital GPS & Swafoto',
      'Monitoring Progres Belajar',
      'Buku Nilai & Transkrip PDF',
      'Laporan Pelatihan & ROTI PDF',
      'Dashboard Asesor BNSP',
      'Modul Sertifikasi BNSP',
      'Google Workspace (Drive & Sheets)',
      'Pengaturan Sistem LMS'
    ],
    restrictedMenus: [],
    highlightFeatures: [
      'CRUD Penuh Pengguna, Peserta & Role',
      'Otorisasi Pembayaran & Penerbitan Sertifikat',
      'Akses Pengaturan Server & Sinkronisasi Google Sheets'
    ]
  },
  divisi_monev: {
    title: 'Divisi Monitoring & Evaluasi Diklat',
    category: 'Penjaminan Mutu & Kepatuhan Standar Vokasi',
    color: 'from-cyan-600 to-blue-800',
    icon: Activity,
    description:
      'Divisi penjaminan mutu pelaksanaan pelatihan kerja dan vokasi. Bertanggung jawab memverifikasi dan memvalidasi Modul Digital Ajar 14 Unit SKKNI, audit kesesuaian rubrik evaluasi CBT, pemantauan kehadiran presensi GPS, dan evaluasi kepatuhan akreditasi.',
    allowedMenus: [
      'Dashboard Utama LMS',
      'Landing Page Website',
      'Kelas & Batch Diklat',
      'Jadwal Sesi Pembelajaran',
      'Modul Digital Ajar 14 Unit',
      'Video HLS Stream Pembelajaran',
      'Quiz CBT & Bank Soal',
      'E-Sertifikat Digital QR SHA-256',
      'Presensi Digital GPS & Swafoto',
      'Monitoring Progres Belajar',
      'Buku Nilai & Transkrip PDF',
      'Laporan Pelatihan & ROTI PDF',
      'Profil Divisi Monev Diklat'
    ],
    restrictedMenus: [
      'Master Role & Hak Akses (Konfigurasi RBAC)',
      'Keuangan & Realisasi SP2D APBD',
      'Invoice & Detail RAB',
      'Pengaturan Sistem Core IT'
    ],
    highlightFeatures: [
      'Verifikasi & Validasi Sah Modul Ajar Digital SKKNI',
      'Audit Presensi GPS & Monitoring Kepatuhan Kelas',
      'Evaluasi Hasil Belajar & Rekomendasi Mutu Diklat'
    ]
  },
  divisi_keuangan: {
    title: 'Divisi Keuangan LPK MSR',
    category: 'Perbendaharaan, Akuntansi & Realisasi SP2D',
    color: 'from-emerald-600 to-teal-800',
    icon: CreditCard,
    description:
      'Divisi perbendaharaan dan akuntansi lembaga. Bertanggung jawab atas verifikasi pembayaran e-Katalog, rekonsiliasi kas bank BJB/Mandiri, realisasi dokumen SP2D APBD Pemkab, dan penerbitan serta penandatanganan kuitansi resmi lunas ber-TTE sah.',
    allowedMenus: [
      'Dashboard Utama LMS',
      'Landing Page Website',
      'Pembayaran & Konfirmasi SP2D',
      'Invoice & Detail RAB',
      'Penerbitan Kuitansi Digital Lunas Ber-TTE Sah',
      'Laporan Pelatihan & ROTI PDF',
      'Profil Divisi Keuangan & Rekening Lembaga'
    ],
    restrictedMenus: [
      'Master Role & Hak Akses',
      'Modul Digital Ajar 14 Unit',
      'Quiz CBT & Bank Soal',
      'Dashboard Asesor BNSP',
      'Pengaturan Sistem Core IT'
    ],
    highlightFeatures: [
      'Penandatanganan Kuitansi Resmi Lunas LPK MSR',
      'Verifikasi Berkas Pencairan SP2D e-Katalog APBD',
      'Rekonsiliasi Kas Bank & Faktur Pajak Resmi'
    ]
  },
  manajer_pelatihan: {
    title: 'Manajer Pelatihan Diklat',
    category: 'Manajemen Operasional & Penyelenggaraan Diklat',
    color: 'from-blue-600 to-indigo-800',
    icon: BookOpen,
    description:
      'Pengelola operasional diklat, kurikulum KBLI, alokasi instruktur, kuota peserta, verifikasi pembayaran SP2D e-Katalog, serta akses penuh terhadap pengelolaan Master Data Pengguna System & Peserta LMS.',
    allowedMenus: [
      'Dashboard Utama LMS',
      'Landing Page Website',
      'Master Data: Pengguna & Peserta LMS',
      'Master Kategori & KBLI',
      'Master Instruktur',
      'Kelas & Batch Diklat',
      'Jadwal Sesi Pembelajaran',
      'Modul Digital Ajar 14 Unit',
      'Video HLS Stream Pembelajaran',
      'Quiz CBT & Bank Soal',
      'E-Sertifikat Digital QR SHA-256',
      'Pembayaran & Konfirmasi SP2D',
      'Invoice & Detail RAB',
      'Presensi Digital GPS & Swafoto',
      'Monitoring Progres Belajar',
      'Buku Nilai & Transkrip PDF',
      'Laporan Pelatihan & ROTI PDF',
      'Modul Sertifikasi BNSP'
    ],
    restrictedMenus: [
      'Master Role & Hak Akses (Khusus Administrator IT)',
      'Dashboard Asesor BNSP (Khusus Asesor Bersertifikat)',
      'Pengaturan Server & Root IT'
    ],
    highlightFeatures: [
      'Akses Terpadu Master Data: Pengguna System & Peserta LMS',
      'Buka Kelas Baru, Kelola Batch & Kuota Peserta',
      'Plotting Instruktur & Penetapan Jadwal Sesi'
    ]
  },
  instruktur: {
    title: 'Master Trainer (BNSP L6)',
    category: 'Penyelenggara Pembelajaran & Materi',
    color: 'from-purple-600 to-indigo-900',
    icon: GraduationCap,
    description:
      'Pengajar utama bersertifikat BNSP Level 6. Bertanggung jawab atas delivery modul ajar 14 Unit SKKNI, video pembelajaran, penyusunan bank soal CBT, pembobotan unjuk kerja tugas, input nilai, dan analisis ROTI Level 6.',
    allowedMenus: [
      'Dashboard Utama LMS (Instruktur View)',
      'Landing Page Website',
      'Kelas & Batch Diklat (Kelas Diampu)',
      'Jadwal Sesi Pembelajaran',
      'Modul Digital Ajar 14 Unit',
      'Video HLS Stream Pembelajaran',
      'Quiz CBT & Bank Soal (Koreksi Tugas)',
      'E-Sertifikat Digital QR SHA-256',
      'Presensi Digital GPS & Swafoto',
      'Monitoring Progres Belajar',
      'Buku Nilai & Transkrip PDF',
      'Laporan Pelatihan & ROTI PDF',
      'Modul Sertifikasi BNSP'
    ],
    restrictedMenus: [
      'Master Data: Pengguna & Peserta LMS',
      'Master Role & Hak Akses',
      'Pembayaran & Konfirmasi SP2D',
      'Invoice & Detail RAB',
      'Dashboard Asesor BNSP',
      'Pengaturan Sistem LMS'
    ],
    highlightFeatures: [
      'Manajemen Konten Modul Ajar 14 Unit SKKNI',
      'Penyusunan Bank Soal CBT & Rubrik Penilaian',
      'Input Nilai Akhir & Rekomendasi Kelulusan Asesi'
    ]
  },
  asesor: {
    title: 'Asesor Kompetensi BNSP',
    category: 'Penguji Resmi Lembaga Sertifikasi Profesi (LSP)',
    color: 'from-indigo-600 to-purple-800',
    icon: Award,
    description:
      'Penguji resmi bersertifikat Asesor BNSP. Memiliki wewenang eksklusif di Ruang Kerja Asesor BNSP untuk verifikasi portofolio mandiri (FR.APL.02), asesmen observasi praktik kerja langsung (FR.IA.01-07), dan penerbitan Berita Acara Rekomendasi Kompeten (K) / Belum Kompeten (BK).',
    allowedMenus: [
      'Dashboard Asesor BNSP',
      'Modul Sertifikasi BNSP (FR.APL.01 & FR.APL.02)',
      'Verifikasi Portofolio Asesi',
      'Formulir Penilaian Asesmen Praktik',
      'Berita Acara Asesmen Pleno',
      'Landing Page Website'
    ],
    restrictedMenus: [
      'Master Data: Pengguna & Peserta LMS',
      'Master Role & Hak Akses',
      'Modul Pembelajaran & Materi Ajar',
      'Keuangan, Pembayaran & SP2D',
      'Pengaturan Sistem LMS'
    ],
    highlightFeatures: [
      'Verifikasi Portofolio Asesi (APL-02)',
      'Penilaian Form Observasi Praktik FR.IA.01 - FR.IA.07',
      'Tanda Tangan Digital Berita Acara Asesmen Pleno'
    ]
  },
  peserta: {
    title: 'Peserta ASN Pemkab',
    category: 'Aparatur Sipil Negara & Diklat SPBE',
    color: 'from-blue-700 to-cyan-900',
    icon: Building2,
    description:
      'Aparatur Sipil Negara (ASN/PNS) lingkup Pemerintah Kabupaten. Fokus pada pemenuhan target minimal 20 JP/tahun, pembelajaran SPBE, E-Audit Inspektorat, presensi GPS kantor, CBT Post-Test, dan transkrip JP resmi.',
    allowedMenus: [
      'Dashboard Utama LMS (Target 20 JP)',
      'Landing Page Website',
      'Kelas & Batch Diklat (Terdaftar)',
      'Jadwal Sesi Pembelajaran & Zoom',
      'Modul Digital Ajar 14 Unit',
      'Video HLS Stream Pembelajaran',
      'Quiz CBT & Bank Soal',
      'E-Sertifikat Digital QR SHA-256',
      'Presensi Digital GPS & Swafoto',
      'Monitoring Progres Belajar',
      'Buku Nilai & Transkrip PDF'
    ],
    restrictedMenus: [
      'Seluruh Master Data Lembaga',
      'Seluruh Modul Keuangan & Transaksi',
      'Laporan ROTI & Analisis Finansial',
      'Dashboard Asesor BNSP',
      'Pengaturan Sistem LMS'
    ],
    highlightFeatures: [
      'Presensi GPS & Swafoto Validasi Kamera',
      'Akumulasi Jam Pelajaran (JP) Terintegrasi BKPSDM',
      'Unduh E-Sertifikat Digital Otomatis Setelah Lulus KKM'
    ]
  },
  peserta_umum: {
    title: 'Peserta Umum / UMKM',
    category: 'Wirausaha, Vokasi & Keterampilan',
    color: 'from-amber-600 to-orange-800',
    icon: ShoppingBag,
    description:
      'Pelaku UMKM, wirausaha kreatif, mahasiswa, siswa SMK, dan pencari kerja. Mengakses materi digital marketing TikTok Shop, e-commerce, kasir QRIS, keterampilan komputer praktis, dan pembayaran mandiri.',
    allowedMenus: [
      'Dashboard Utama LMS (UMKM & Vokasi)',
      'Landing Page Website',
      'Kelas & Batch Diklat',
      'Jadwal Sesi Pembelajaran',
      'Modul Digital Ajar 14 Unit',
      'Video HLS Stream Pembelajaran',
      'Quiz CBT & Bank Soal',
      'E-Sertifikat Digital QR SHA-256',
      'Pembayaran & Konfirmasi SP2D (Upload Bukti)',
      'Invoice & Detail RAB',
      'Presensi Digital GPS & Swafoto',
      'Monitoring Progres Belajar',
      'Buku Nilai & Transkrip PDF'
    ],
    restrictedMenus: [
      'Seluruh Master Data Lembaga',
      'Modul Keuangan Pemerintah / SP2D',
      'Laporan ROTI Manajerial',
      'Dashboard Asesor BNSP',
      'Pengaturan Sistem LMS'
    ],
    highlightFeatures: [
      'Modul Interaktif Praktik Toko Online & Canva',
      'Upload Bukti Transfer Bank / QRIS Pelatihan',
      'Unduh E-Sertifikat Pelatihan Keterampilan Siap Kerja'
    ]
  },
  executive: {
    title: 'Executive Dashboard & ROTI',
    category: 'Pimpinan, Evaluator & Kepala Dinas',
    color: 'from-slate-800 to-slate-950',
    icon: TrendingUp,
    description:
      'Pimpinan daerah, Kepala SKPD, Sekretaris Daerah, dan evaluator kebijakan. Menyediakan indikator kinerja utama (KPI), evaluasi pengembalian investasi diklat dengan Model Jack Phillips Level 6 ROTI, dan akuntabilitas anggaran.',
    allowedMenus: [
      'Dashboard Utama LMS (Executive & KPI)',
      'Landing Page Website',
      'Laporan Pelatihan & ROTI PDF',
      'Buku Nilai & Transkrip PDF',
      'Monitoring Progres Belajar'
    ],
    restrictedMenus: [
      'Seluruh Master Data Pengeditan',
      'Manajemen Kelas, Modul & Ujian CBT',
      'Transaksi Operasional',
      'Dashboard Asesor BNSP',
      'Pengaturan Sistem LMS'
    ],
    highlightFeatures: [
      'Kalkulator Dinamis ROTI Level 6 (Jack Phillips)',
      'Monitoring Efisiensi Anggaran SPBE & E-Audit',
      'Unduh Laporan Akuntabilitas Resmi Format PDF'
    ]
  }
};

export const MasterRole: React.FC<MasterRoleProps> = ({
  roles,
  activeRole = 'admin',
  setActiveRole
}) => {
  const isAdmin = activeRole === 'admin';
  const [selectedRoleCode, setSelectedRoleCode] = useState<RoleType>(activeRole);
  const [viewTab, setViewTab] = useState<'cards' | 'matrix'>('cards');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic Role Config loaded from localStorage or default
  const [roleConfigs, setRoleConfigs] = useState<Record<RoleType, RoleConfigItem>>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY_ROLES);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // Ensure icons are restored properly from initialRoleConfig
          const merged: any = {};
          (Object.keys(initialRoleConfig) as RoleType[]).forEach((key) => {
            merged[key] = {
              ...initialRoleConfig[key],
              ...(parsed[key] || {}),
              icon: initialRoleConfig[key].icon
            };
          });
          return merged;
        } catch (e) {
          console.warn('Gagal membaca custom role config, memakai default:', e);
        }
      }
    }
    return initialRoleConfig;
  });

  // Modal State for Editing Role (Administrator Only)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingRoleCode, setEditingRoleCode] = useState<RoleType | null>(null);
  const [editFormData, setEditFormData] = useState<{
    title: string;
    category: string;
    description: string;
    allowedMenus: string[];
    restrictedMenus: string[];
    highlightFeatures: string[];
    newFeatureText: string;
  }>({
    title: '',
    category: '',
    description: '',
    allowedMenus: [],
    restrictedMenus: [],
    highlightFeatures: [],
    newFeatureText: ''
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleApplyRole = (code: RoleType) => {
    setSelectedRoleCode(code);
    if (setActiveRole) {
      setActiveRole(code);
    }
    showToast(`Beralih simulasi ke role: ${roleConfigs[code]?.title || code}`);
  };

  // Open Edit Modal for a Role
  const handleOpenEditRole = (code: RoleType) => {
    if (!isAdmin) {
      alert('Hanya akun dengan Role Administrator yang memiliki hak mengubah konfigurasi RBAC.');
      return;
    }
    const target = roleConfigs[code];
    if (!target) return;

    setEditingRoleCode(code);
    setEditFormData({
      title: target.title,
      category: target.category,
      description: target.description,
      allowedMenus: [...target.allowedMenus],
      restrictedMenus: [...target.restrictedMenus],
      highlightFeatures: [...target.highlightFeatures],
      newFeatureText: ''
    });
    setIsEditModalOpen(true);
  };

  // Toggle Allowed Menu in Modal
  const handleToggleAllowedMenu = (menuName: string) => {
    setEditFormData((prev) => {
      const isAllowed = prev.allowedMenus.includes(menuName);
      if (isAllowed) {
        return {
          ...prev,
          allowedMenus: prev.allowedMenus.filter((m) => m !== menuName),
          restrictedMenus: prev.restrictedMenus.includes(menuName)
            ? prev.restrictedMenus
            : [...prev.restrictedMenus, menuName]
        };
      } else {
        return {
          ...prev,
          allowedMenus: [...prev.allowedMenus, menuName],
          restrictedMenus: prev.restrictedMenus.filter((m) => m !== menuName)
        };
      }
    });
  };

  // Add Highlight Feature
  const handleAddHighlightFeature = () => {
    if (!editFormData.newFeatureText.trim()) return;
    setEditFormData((prev) => ({
      ...prev,
      highlightFeatures: [...prev.highlightFeatures, prev.newFeatureText.trim()],
      newFeatureText: ''
    }));
  };

  // Remove Highlight Feature
  const handleRemoveHighlightFeature = (index: number) => {
    setEditFormData((prev) => ({
      ...prev,
      highlightFeatures: prev.highlightFeatures.filter((_, i) => i !== index)
    }));
  };

  // Save Role Changes
  const handleSaveRoleConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoleCode) return;

    const updated = {
      ...roleConfigs,
      [editingRoleCode]: {
        ...roleConfigs[editingRoleCode],
        title: editFormData.title,
        category: editFormData.category,
        description: editFormData.description,
        allowedMenus: editFormData.allowedMenus,
        restrictedMenus: editFormData.restrictedMenus,
        highlightFeatures: editFormData.highlightFeatures
      }
    };

    setRoleConfigs(updated);

    // Save to localStorage without serializing Icon components
    try {
      const serializable: any = {};
      (Object.keys(updated) as RoleType[]).forEach((k) => {
        const { icon, ...rest } = updated[k];
        serializable[k] = rest;
      });
      localStorage.setItem(STORAGE_KEY_ROLES, JSON.stringify(serializable));
    } catch (e) {
      console.error('Gagal menyimpan konfigurasi role ke local storage:', e);
    }

    setIsEditModalOpen(false);
    showToast(`Hak akses & batasan untuk role "${editFormData.title}" berhasil diperbarui oleh Administrator!`);
  };

  // Reset to Default RBAC
  const handleResetDefault = () => {
    if (window.confirm('Apakah Anda yakin ingin mengembalikan seluruh hak akses 9 role ke konfigurasi standar pabrik LPK MSR?')) {
      localStorage.removeItem(STORAGE_KEY_ROLES);
      setRoleConfigs(initialRoleConfig);
      showToast('Konfigurasi RBAC seluruh role berhasil direset ke standar LPK MSR.');
    }
  };

  const currentCfg = roleConfigs[selectedRoleCode] || roleConfigs.admin;
  const RoleIcon = currentCfg.icon;

  return (
    <div className="space-y-6">
      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-amber-500/60 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* HEADER */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                Sistem Otorisasi & Matriks RBAC
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-mono">
                9 Role LMS Aktif
              </span>
              {isAdmin && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 font-mono">
                  <Edit3 className="w-3 h-3" /> Mode Editor Administrator Aktif
                </span>
              )}
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Master Data Role & Batasan Hak Akses LMS
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Konfigurasi pembatasan hak akses berbasis peran (<em>Role-Based Access Control - RBAC</em>). Administrator memiliki wewenang mengedit batasan menu, otoritas modul, dan izin fungsional untuk setiap peran pengguna.
            </p>
          </div>

          {/* VIEW SWITCHER & ADMIN ACTIONS */}
          <div className="flex items-center gap-2 flex-wrap">
            {isAdmin && (
              <button
                onClick={handleResetDefault}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-800 transition flex items-center gap-1.5 cursor-pointer"
                title="Kembalikan semua role ke pengaturan bawaan pabrik"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>
            )}

            <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl shrink-0 border border-slate-200/60 dark:border-slate-700">
              <button
                onClick={() => setViewTab('cards')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  viewTab === 'cards'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Detail 9 Role</span>
              </button>
              <button
                onClick={() => setViewTab('matrix')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  viewTab === 'matrix'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Matriks Akses</span>
              </button>
            </div>
          </div>
        </div>

        {/* CURRENT ACTIVE ROLE BANNER */}
        <div className="p-4 rounded-2xl bg-slate-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-medium">Tampilan Simulasi Role Saat Ini:</div>
              <div className="text-sm font-black text-amber-400">
                {roleConfigs[activeRole]?.title || activeRole}
              </div>
            </div>
          </div>
          <div className="text-xs text-slate-400 font-medium">
            {isAdmin
              ? 'Sebagai Administrator, Anda dapat mengklik tombol "Edit Hak Akses" untuk mengubah batasan menu pada role manapun.'
              : 'Klik salah satu role di bawah untuk menyimulasikan antarmuka dan hak akses yang berlaku.'}
          </div>
        </div>
      </div>

      {/* QUICK ROLE SELECTOR BUTTONS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar text-xs">
        {(Object.keys(roleConfigs) as RoleType[]).map((code) => {
          const cfg = roleConfigs[code];
          const isSelected = selectedRoleCode === code;
          const isCurrentlyActive = activeRole === code;

          return (
            <button
              key={code}
              onClick={() => setSelectedRoleCode(code)}
              className={`px-3.5 py-2.5 rounded-2xl font-bold transition shrink-0 flex items-center gap-2 border cursor-pointer ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md shadow-amber-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>{cfg.title}</span>
              {isCurrentlyActive && (
                <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-950 text-amber-400 font-mono">
                  AKTIF
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ================= VIEW 1: DETAILED ROLE CARDS ================= */}
      {viewTab === 'cards' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: SELECTED ROLE DEEP DIVE (2 COLS) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
              {/* HEADER OF SELECTED ROLE */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${currentCfg.color} text-white flex items-center justify-center shadow-lg shadow-blue-900/10 shrink-0`}
                  >
                    <RoleIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                        Kode Role: {selectedRoleCode}
                      </span>
                      {selectedRoleCode === 'manajer_pelatihan' && (
                        <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded-full border border-blue-300 dark:border-blue-800">
                          Akses Master Data Terbuka
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                      {currentCfg.title}
                    </h2>
                    <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 mt-0.5">
                      {currentCfg.category}
                    </div>
                  </div>
                </div>

                {/* ACTION BUTTONS (EDIT ROLE & TEST SWITCH) */}
                <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
                  {isAdmin && (
                    <button
                      onClick={() => handleOpenEditRole(selectedRoleCode)}
                      className="px-3.5 py-2.5 rounded-xl font-bold text-xs bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white flex items-center gap-1.5 border border-slate-700 shadow-sm cursor-pointer transition"
                      title="Edit hak akses, menu diizinkan, dan batasan peran ini"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                      <span>Edit Hak Akses Role</span>
                    </button>
                  )}

                  <button
                    onClick={() => handleApplyRole(selectedRoleCode)}
                    className={`px-4 py-2.5 rounded-xl font-black text-xs flex items-center gap-2 transition cursor-pointer ${
                      activeRole === selectedRoleCode
                        ? 'bg-emerald-600 text-white cursor-default'
                        : 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md shadow-amber-500/20'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {activeRole === selectedRoleCode
                        ? 'Role Sedang Digunakan'
                        : 'Simulasikan Role Ini'}
                    </span>
                  </button>
                </div>
              </div>

              {/* DESCRIPTION */}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentCfg.description}
              </p>

              {/* KEY HIGHLIGHTS */}
              <div className="p-4 bg-amber-50/60 dark:bg-amber-950/30 rounded-2xl border border-amber-200/60 dark:border-amber-900/40 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" /> Otoritas Utama & Fitur Unggulan:
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => handleOpenEditRole(selectedRoleCode)}
                      className="text-[11px] font-bold text-amber-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Ubah</span>
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  {currentCfg.highlightFeatures.map((f, i) => (
                    <div
                      key={i}
                      className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-amber-200 dark:border-amber-800/60 font-semibold text-slate-800 dark:text-slate-200 text-[11px]"
                    >
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* TWO COLUMNS: ALLOWED VS RESTRICTED */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {/* ALLOWED */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Menu Diizinkan ({currentCfg.allowedMenus.length}):</span>
                    </div>
                    {isAdmin && (
                      <button
                        onClick={() => handleOpenEditRole(selectedRoleCode)}
                        className="text-[11px] font-bold text-emerald-600 hover:underline cursor-pointer"
                      >
                        + Tambah / Edit
                      </button>
                    )}
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 space-y-2 max-h-[380px] overflow-y-auto custom-scrollbar">
                    {currentCfg.allowedMenus.map((m, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs text-slate-800 dark:text-slate-200 font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                        <span className={m.includes('Master Data') ? 'font-bold text-blue-600 dark:text-blue-400' : ''}>
                          {m}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RESTRICTED */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-rose-600 dark:text-rose-400">
                      <XCircle className="w-4 h-4" />
                      <span>Batasan / Menu Dilarang ({currentCfg.restrictedMenus.length}):</span>
                    </div>
                    {isAdmin && (
                      <button
                        onClick={() => handleOpenEditRole(selectedRoleCode)}
                        className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
                      >
                        Sesuaikan
                      </button>
                    )}
                  </div>
                  <div className="p-4 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 space-y-2 max-h-[380px] overflow-y-auto custom-scrollbar">
                    {currentCfg.restrictedMenus.length === 0 ? (
                      <div className="text-xs text-slate-400 italic p-2">
                        Tidak ada batasan menu (Akses Administrator Penuh).
                      </div>
                    ) : (
                      currentCfg.restrictedMenus.map((m, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs text-rose-700 dark:text-rose-300 font-medium"
                        >
                          <Lock className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                          <span>{m}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: ALL 9 ROLES LIST QUICK SELECTOR */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                Daftar 9 Role LMS Resmi
              </h3>
              {isAdmin && (
                <span className="text-[10px] font-bold text-amber-600">Klik untuk kelola</span>
              )}
            </div>

            <div className="space-y-3">
              {(Object.keys(roleConfigs) as RoleType[]).map((code) => {
                const cfg = roleConfigs[code];
                const isSelected = selectedRoleCode === code;
                const isCurrentlyActive = activeRole === code;
                const CfgIcon = cfg.icon;

                return (
                  <div
                    key={code}
                    onClick={() => setSelectedRoleCode(code)}
                    className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-700 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${cfg.color} text-white flex items-center justify-center shrink-0`}
                      >
                        <CfgIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-extrabold text-xs text-slate-900 dark:text-white truncate">
                          {cfg.title}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {cfg.allowedMenus.length} Menu Diizinkan
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {isCurrentlyActive && (
                        <span className="text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
                          LIVE
                        </span>
                      )}
                      <ChevronRight
                        className={`w-4 h-4 ${
                          isSelected ? 'text-amber-500' : 'text-slate-400'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================= VIEW 2: COMPLETE PERMISSIONS MATRIX TABLE ================= */}
      {viewTab === 'matrix' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                Matriks Komparasi Otorisasi & Hak Akses 9 Peran LMS
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Tabel perbandingan hak akses antar modul fungsional. Administrator dapat mengklik tombol "Edit Role" untuk menyesuaikan batasan menu.
              </p>
            </div>

            {isAdmin && (
              <button
                onClick={() => handleOpenEditRole(selectedRoleCode)}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl transition shadow flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Hak Akses ({roleConfigs[selectedRoleCode]?.title})</span>
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4 w-52">Modul / Menu LMS</th>
                  <th className="p-3 text-center">Admin System</th>
                  <th className="p-3 text-center text-cyan-400">Monev Diklat</th>
                  <th className="p-3 text-center text-emerald-400">Keuangan LPK</th>
                  <th className="p-3 text-center text-amber-400">Manajer Diklat</th>
                  <th className="p-3 text-center">Master Trainer L6</th>
                  <th className="p-3 text-center">Asesor BNSP</th>
                  <th className="p-3 text-center">Peserta ASN</th>
                  <th className="p-3 text-center">Peserta UMKM</th>
                  <th className="p-3 text-center">Executive ROTI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
                {/* 1. DASHBOARD */}
                <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    Dashboard Utama LMS
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Penuh</td>
                  <td className="p-3 text-center font-bold text-cyan-600">✓ Monev Mutu</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Finansial</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Penuh</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Bimbingan</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Target JP</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Belajar</td>
                  <td className="p-3 text-center font-bold text-purple-600">✓ Executive</td>
                </tr>

                {/* 2. ASESOR DASHBOARD */}
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    Dashboard Asesor BNSP
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Penuh</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Penuh</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                </tr>

                {/* 3. MASTER PENGGUNA & PESERTA LMS TERPADU */}
                <tr className="bg-amber-50/40 dark:bg-amber-950/20 font-bold">
                  <td className="p-3 text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <span>Master: Pengguna & Peserta LMS</span>
                  </td>
                  <td className="p-3 text-center text-emerald-600 font-extrabold">✓ Kelola Penuh</td>
                  <td className="p-3 text-center text-cyan-600">👁️ Audit Akun</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-emerald-600 font-extrabold bg-emerald-500/10 rounded-lg">
                    ✓ Akses Terpadu (Pengguna & Peserta)
                  </td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                </tr>

                {/* 4. MASTER ROLE & HAK AKSES */}
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    Role & Hak Akses (RBAC)
                  </td>
                  <td className="p-3 text-center font-bold text-purple-600 bg-purple-500/10 rounded-lg">
                    ✓ Editor Penuh
                  </td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                </tr>

                {/* 5. MASTER KATEGORI */}
                <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    Master Kategori & KBLI
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Penuh</td>
                  <td className="p-3 text-center font-bold text-cyan-600">✓ Cek Standar</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Penuh</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                </tr>

                {/* 6. KELAS & JADWAL */}
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                    Kelas, Batch & Jadwal
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Buat & Edit</td>
                  <td className="p-3 text-center font-bold text-cyan-600">✓ Audit Jadwal</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Buat & Edit</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Kelas Diampu</td>
                  <td className="p-3 text-center font-bold text-slate-600">👁️ Jadwal Uji</td>
                  <td className="p-3 text-center font-bold text-slate-600">👁️ Kelas Terdaftar</td>
                  <td className="p-3 text-center font-bold text-slate-600">👁️ Kelas Terdaftar</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                </tr>

                {/* 7. MODUL AJAR & VIDEO */}
                <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                    Modul Digital 14 Unit & Video
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Kelola Penuh</td>
                  <td className="p-3 text-center font-black text-cyan-500 bg-cyan-500/10 rounded-lg">✓ Verifikasi Sah</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Kelola</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Upload & Edit</td>
                  <td className="p-3 text-center font-bold text-slate-600">👁️ Referensi SKKNI</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Akses Baca</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Akses Baca</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                </tr>

                {/* 8. CBT & SERTIFIKAT */}
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                    Quiz CBT & E-Sertifikat
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Terbitkan</td>
                  <td className="p-3 text-center font-bold text-cyan-600">✓ Audit Rubrik</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Validasi</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Buat Soal</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Ujian & Unduh</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Ujian & Unduh</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                </tr>

                {/* 9. KEUANGAN & SP2D */}
                <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Pembayaran SP2D & Invoice
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Otorisasi SP2D</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center font-black text-emerald-400 bg-emerald-500/10 rounded-lg">✓ TTD Kuitansi & SP2D</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Cek SP2D</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Pemkab Lunas</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Upload Bukti</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                </tr>

                {/* 10. MONITORING PRESENSI & PROGRES */}
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    Presensi GPS & Progress Belajar
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Semua Data</td>
                  <td className="p-3 text-center font-bold text-cyan-600">✓ Audit Presensi</td>
                  <td className="p-3 text-center text-slate-400">-</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Semua Data</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Kelas Binaan</td>
                  <td className="p-3 text-center font-bold text-slate-600">✓ Presensi Uji</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Presensi GPS</td>
                  <td className="p-3 text-center font-bold text-blue-600">✓ Presensi GPS</td>
                  <td className="p-3 text-center font-bold text-slate-600">👁️ Agregat</td>
                </tr>

                {/* 11. GOOGLE WORKSPACE */}
                <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Google Workspace (Sheets & Drive)
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Penuh</td>
                  <td className="p-3 text-center font-bold text-cyan-600">✓ Cek Data</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Cek Data</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Sinkronisasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                </tr>

                {/* 12. PENGATURAN SISTEM */}
                <tr>
                  <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-500"></span>
                    Pengaturan Sistem LMS
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Kelola Penuh</td>
                  <td className="p-3 text-center font-bold text-cyan-600">✓ Profil Monev</td>
                  <td className="p-3 text-center font-bold text-emerald-600">✓ Profil Keuangan</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                  <td className="p-3 text-center text-slate-400">- Dibatasi</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= MODAL: EDIT BATASAN HAK AKSES ROLE (ADMINISTRATOR ONLY) ================= */}
      {isEditModalOpen && editingRoleCode && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[92vh] overflow-y-auto">
            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Edit Batasan Hak Akses: {editFormData.title}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Konfigurasikan modul yang diizinkan dan batasan menu khusus untuk role ({editingRoleCode})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveRoleConfig} className="space-y-4 text-xs">
              {/* NAMA ROLE & KATEGORI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Nama / Judul Role:
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.title}
                    onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-bold outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Kategori Peran:
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.category}
                    onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              {/* DESKRIPSI KEWENANGAN */}
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Deskripsi Tanggung Jawab & Kewenangan:
                </label>
                <textarea
                  rows={2}
                  required
                  value={editFormData.description}
                  onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              {/* CHECKLIST MODUL YANG DIIZINKAN */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-slate-600 dark:text-slate-300 font-bold">
                    Centang Modul / Menu yang Diberikan Hak Akses ({editFormData.allowedMenus.length} Dipilih):
                  </label>
                  <span className="text-[10px] text-slate-400">
                    Klik checkbox untuk memberi / mencabut izin
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto p-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl custom-scrollbar">
                  {ALL_STANDARD_LMS_MODULES.map((menu) => {
                    const checked = editFormData.allowedMenus.includes(menu);
                    return (
                      <label
                        key={menu}
                        className={`flex items-center gap-2 p-2 rounded-xl cursor-pointer transition text-[11px] font-medium ${
                          checked
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300/50 dark:border-emerald-800/50'
                            : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-transparent hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleAllowedMenu(menu)}
                          className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                        />
                        <span className={menu.includes('Master Data') ? 'font-bold' : ''}>{menu}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* FITUR UNGGULAN & HIGHLIGHTS */}
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Otoritas Utama & Fitur Unggulan (Highlights):
                </label>
                <div className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editFormData.newFeatureText}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, newFeatureText: e.target.value })
                      }
                      placeholder="Contoh: Akses Terpadu Master Data Pengguna System & Peserta LMS"
                      className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                    <button
                      type="button"
                      onClick={handleAddHighlightFeature}
                      className="px-3 py-1.5 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Tambah
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {editFormData.highlightFeatures.map((hf, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300/50"
                      >
                        <span>{hf}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveHighlightFeature(i)}
                          className="hover:text-rose-500 font-bold ml-1 cursor-pointer"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* FOOTER ACTIONS */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] text-slate-400">
                  Perubahan akan segera disimpan ke sistem RBAC lokal dan berlaku untuk sesi aktif.
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black shadow-md cursor-pointer flex items-center gap-1.5"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Perubahan Hak Akses</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
