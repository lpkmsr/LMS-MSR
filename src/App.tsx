import React, { useState, useEffect } from 'react';
import { ActiveTab, Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Login } from './components/auth/Login';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
// Master Data views
import { MasterUser } from './components/master/MasterUser';
import { MasterRole } from './components/master/MasterRole';
import { MasterInstruktur } from './components/master/MasterInstruktur';
import { MasterPeserta } from './components/master/MasterPeserta';
import { MasterKategori } from './components/master/MasterKategori';
// Pelatihan views
import { PelatihanKelas } from './components/pelatihan/PelatihanKelas';
import { PelatihanJadwal } from './components/pelatihan/PelatihanJadwal';
import { PelatihanMateri } from './components/pelatihan/PelatihanMateri';
import { PelatihanVideo } from './components/pelatihan/PelatihanVideo';
import { PelatihanQuiz } from './components/pelatihan/PelatihanQuiz';
import { PelatihanSertifikat } from './components/pelatihan/PelatihanSertifikat';
// Transaksi views
import { TransaksiPembayaran } from './components/transaksi/TransaksiPembayaran';
import { TransaksiInvoice } from './components/transaksi/TransaksiInvoice';
// Monitoring views
import { MonitoringKehadiran } from './components/monitoring/MonitoringKehadiran';
import { MonitoringProgress } from './components/monitoring/MonitoringProgress';
import { MonitoringNilai } from './components/monitoring/MonitoringNilai';
// Laporan & Setting views
import { LaporanOverview } from './components/laporan/LaporanOverview';
import { SystemSettingView } from './components/setting/SystemSetting';
import { GoogleWorkspaceView } from './components/workspace/GoogleWorkspaceView';
import { AuditLogView } from './components/audit/AuditLogView';
import { autoUploadCertificateToDrive } from './services/certificateDriveService';
import {
  triggerCertIssuedWhatsAppNotification,
  triggerAssessmentScheduledWhatsAppNotification
} from './services/whatsappService';
// Landing Page, Asesor Dashboard & BNSP views
import { LandingPage } from './components/landing/LandingPage';
import { AsesorDashboard } from './components/asesor/AsesorDashboard';
import { BnspSertifikasiModule } from './components/bnsp/BnspSertifikasiModule';
// Interactive Modals
import { InteractiveModals } from './components/modals/InteractiveModals';
// Initial Datasets
import {
  initialUsers,
  initialRoles,
  initialInstruktur,
  initialPeserta,
  initialKategori,
  initialKelas,
  initialJadwal,
  initialMateri,
  initialVideoMateri,
  initialQuizzes,
  initialSertifikat,
  initialPembayaran,
  initialInvoices,
  initialKehadiran,
  initialProgress,
  initialNilai,
  initialSystemSettings,
  initialAsesmenJadwal,
  initialVerifikasiPortofolio,
  initialPenilaianAsesmen,
  initialBeritaAcara,
  initialSkemaSertifikasi,
  initialTUK,
  initialPenugasanAsesor,
  initialFormulirBNSP,
  initialBankSoalBNSP,
  initialLogbookAsesor,
  initialTestimonials,
  initialAuditLogs
} from './data/mockData';
import { RoleType, User, KehadiranRecord, Sertifikat, Materi, Quiz, VideoMateri, AsesmenJadwal, AuditLog } from './types';
import { Lock, ArrowLeft, ShieldAlert, Sparkles } from 'lucide-react';
import { isUserEnrolledInBnsp } from './utils/enrollmentHelper';

const allowedTabsByRole: Record<RoleType, ActiveTab[]> = {
  admin: [
    'dashboard',
    'asesor-dashboard',
    'bnsp-sertifikasi',
    'master-user',
    'master-role',
    'master-instruktur',
    'master-peserta',
    'master-kategori',
    'pelatihan-kelas',
    'pelatihan-jadwal',
    'pelatihan-materi',
    'pelatihan-video',
    'pelatihan-quiz',
    'pelatihan-sertifikat',
    'transaksi-pembayaran',
    'transaksi-invoice',
    'monitoring-kehadiran',
    'monitoring-progress',
    'monitoring-nilai',
    'laporan',
    'google-workspace',
    'setting',
    'audit-log'
  ],
  manajer_pelatihan: [
    'dashboard',
    'bnsp-sertifikasi',
    'master-kategori',
    'master-instruktur',
    'master-peserta',
    'pelatihan-kelas',
    'pelatihan-jadwal',
    'pelatihan-materi',
    'pelatihan-video',
    'pelatihan-quiz',
    'pelatihan-sertifikat',
    'transaksi-pembayaran',
    'transaksi-invoice',
    'monitoring-kehadiran',
    'monitoring-progress',
    'monitoring-nilai',
    'laporan',
    'google-workspace',
    'setting',
    'audit-log'
  ],
  instruktur: [
    'dashboard',
    'bnsp-sertifikasi',
    'pelatihan-kelas',
    'pelatihan-jadwal',
    'pelatihan-materi',
    'pelatihan-video',
    'pelatihan-quiz',
    'monitoring-kehadiran',
    'monitoring-progress',
    'monitoring-nilai'
  ],
  asesor: [
    'asesor-dashboard',
    'bnsp-sertifikasi',
    'pelatihan-jadwal',
    'pelatihan-materi',
    'monitoring-kehadiran',
    'monitoring-nilai'
  ],
  peserta: [
    'dashboard',
    'bnsp-sertifikasi',
    'pelatihan-kelas',
    'pelatihan-jadwal',
    'pelatihan-materi',
    'pelatihan-video',
    'pelatihan-quiz',
    'pelatihan-sertifikat',
    'monitoring-kehadiran',
    'monitoring-progress',
    'monitoring-nilai'
  ],
  peserta_umum: [
    'dashboard',
    'bnsp-sertifikasi',
    'pelatihan-kelas',
    'pelatihan-jadwal',
    'pelatihan-materi',
    'pelatihan-video',
    'pelatihan-quiz',
    'pelatihan-sertifikat',
    'transaksi-pembayaran',
    'transaksi-invoice',
    'monitoring-kehadiran',
    'monitoring-progress',
    'monitoring-nilai'
  ],
  divisi_monev: [
    'dashboard',
    'pelatihan-kelas',
    'pelatihan-jadwal',
    'pelatihan-materi',
    'pelatihan-video',
    'pelatihan-quiz',
    'monitoring-kehadiran',
    'monitoring-progress',
    'monitoring-nilai',
    'laporan',
    'setting',
    'audit-log'
  ],
  divisi_keuangan: [
    'dashboard',
    'transaksi-pembayaran',
    'transaksi-invoice',
    'laporan',
    'setting',
    'audit-log'
  ],
  executive: [
    'dashboard',
    'monitoring-progress',
    'monitoring-nilai'
  ]
};

const getRoleLabel = (role: RoleType): string => {
  switch (role) {
    case 'admin':
      return 'Administrator System LMS';
    case 'divisi_monev':
      return 'Divisi Monev Diklat';
    case 'divisi_keuangan':
      return 'Divisi Keuangan LPK MSR';
    case 'manajer_pelatihan':
      return 'Manajer Pelatihan';
    case 'instruktur':
      return 'Master Trainer (BNSP L6)';
    case 'asesor':
      return 'Asesor / Penguji BNSP';
    case 'peserta':
      return 'Peserta ASN Pemkab';
    case 'peserta_umum':
      return 'Peserta Umum / UMKM';
    case 'executive':
      return 'Executive Dashboard & ROTI';
    default:
      return role;
  }
};

interface AccessDeniedViewProps {
  tab: ActiveTab;
  activeRole: RoleType;
  onReset: () => void;
  onSwitchRole: (role: RoleType) => void;
}

const AccessDeniedView: React.FC<AccessDeniedViewProps> = ({
  tab,
  activeRole,
  onReset,
  onSwitchRole
}) => {
  const allowed = (Object.keys(allowedTabsByRole) as RoleType[]).filter((r) =>
    allowedTabsByRole[r].includes(tab)
  );

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-rose-200 dark:border-rose-900/50 p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-sm space-y-6 my-10 animate-fadeIn">
      <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 mx-auto flex items-center justify-center border border-rose-200 dark:border-rose-800 shadow-lg shadow-rose-600/10">
        <Lock className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 uppercase font-mono">
          Akses Dibatasi Oleh Hak Akses Role LMS
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
          Halaman Ini Memerlukan Otorisasi Khusus
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          Menu <strong className="text-slate-800 dark:text-slate-200 uppercase font-mono">[{tab}]</strong> tidak termasuk dalam hak akses peran <strong className="text-amber-600 dark:text-amber-400 font-bold">{getRoleLabel(activeRole)}</strong>.
        </p>
      </div>

      <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-left text-xs space-y-2.5">
        <div className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-amber-500" /> Peran yang Memiliki Akses ke Menu Ini:
        </div>
        <div className="flex flex-wrap gap-2">
          {allowed.map((r) => (
            <button
              key={r}
              onClick={() => onSwitchRole(r)}
              className="px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-400 font-bold text-xs border border-amber-500/20 flex items-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Beralih ke: {getRoleLabel(r)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 pt-2">
        <button
          onClick={onReset}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-600 text-white font-extrabold text-xs transition cursor-pointer shadow-md flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Dashboard Resmi</span>
        </button>
      </div>
    </div>
  );
};

export default function App() {
  // Authentication & Public View states
  // Munculkan Landing Page Website di awal (public landing) dan saat logout
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [publicView, setPublicView] = useState<'landing' | 'login'>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(initialUsers[1]); // Default to Budi Santoso (UMKM)

  // Navigation & Role states
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [activeRole, setActiveRole] = useState<RoleType>('peserta_umum');
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(true);
  const [selectedPelatihanKelasId, setSelectedPelatihanKelasId] = useState<string>('all');

  // Apply dark mode class to root HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Active Modal & Reader & CBT & Video state
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [activeMateri, setActiveMateri] = useState<Materi | null>(initialMateri[0]);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(initialQuizzes[0]);
  const [activeVideo, setActiveVideo] = useState<VideoMateri | null>(initialVideoMateri[0]);

  const handleOpenQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setActiveModal('cbt');
  };

  const handleOpenVideo = (video: VideoMateri) => {
    setActiveVideo(video);
    setActiveModal('video');
  };

  // Core Data States
  const [users, setUsers] = useState(initialUsers);
  const [roles] = useState(initialRoles);
  const [instrukturs, setInstrukturs] = useState(initialInstruktur);
  const [pesertas, setPesertas] = useState(initialPeserta);
  const [kategoris, setKategoris] = useState(initialKategori);
  const [kelases, setKelases] = useState(initialKelas);
  const [jadwals] = useState(initialJadwal);
  const [materis, setMateris] = useState(initialMateri);
  const [videos] = useState(initialVideoMateri);
  const [quizzes] = useState(initialQuizzes);
  const [sertifikats, setSertifikats] = useState(initialSertifikat);
  const [pembayarans, setPembayarans] = useState(initialPembayaran);
  const [invoices] = useState(initialInvoices);
  const [kehadirans, setKehadirans] = useState(initialKehadiran);
  const [progresses, setProgresses] = useState(initialProgress);
  const [nilais, setNilais] = useState(initialNilai);
  const [settings, setSettings] = useState(initialSystemSettings);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);

  // Centralized Audit Log Dispatcher
  const addAuditLog = (newLog: Omit<AuditLog, 'id' | 'timestamp'>) => {
    const year = new Date().getFullYear();
    const id = `LOG-${year}-${String(auditLogs.length + 1).padStart(3, '0')}`;
    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const randomHex = Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, '0');
    const hash = `0x${randomHex}9b8a...audit`;

    const entry: AuditLog = {
      id,
      timestamp,
      hash,
      ipAddress: '192.168.1.105 (Secure Token)',
      ...newLog
    };
    setAuditLogs((prev) => [entry, ...prev]);
  };

  // RBAC Role Change Handler
  const handleRoleChange = (newRole: RoleType) => {
    setActiveRole(newRole);
    const matched = users.find((u) => u.role === newRole);
    if (matched) {
      setCurrentUser(matched);
    }
    if (!allowedTabsByRole[newRole]?.includes(activeTab)) {
      if (newRole === 'asesor') {
        setActiveTab('asesor-dashboard');
      } else {
        setActiveTab('dashboard');
      }
    }
  };

  // Asesmen States & BNSP Certification Modul
  const [asesmenJadwals, setAsesmenJadwals] = useState(initialAsesmenJadwal);
  const [verifikasiPortofolios] = useState(initialVerifikasiPortofolio);
  const [penilaianAsesmens] = useState(initialPenilaianAsesmen);
  const [beritaAcaras] = useState(initialBeritaAcara);
  const [skemas] = useState(initialSkemaSertifikasi);
  const [tuks] = useState(initialTUK);
  const [penugasans] = useState(initialPenugasanAsesor);
  const [formulirs] = useState(initialFormulirBNSP);
  const [bankSoals] = useState(initialBankSoalBNSP);
  const [logbooks] = useState(initialLogbookAsesor);

  const openModal = (modalId: string) => setActiveModal(modalId);
  const closeModal = () => setActiveModal(null);

  // Auto-open certificate verification if URL has verify parameter
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('verify')) {
        setActiveModal('cert');
      }
    }
  }, []);

  // Open digital module reader
  const handleOpenReader = (materi: Materi) => {
    setActiveMateri(materi);
    setActiveModal('modul-reader');
  };

  // Mark module complete
  const handleCompleteMateri = (materiId: string) => {
    setMateris((prev) =>
      prev.map((m) => (m.id === materiId ? { ...m, completed: true } : m))
    );
    setProgresses((prev) =>
      prev.map((p) =>
        p.pesertaId === (currentUser?.id || 'PST-01')
          ? {
              ...p,
              materiDone: Math.min(p.materiTotal, p.materiDone + 1),
              progressPercent: Math.min(100, p.progressPercent + 25)
            }
          : p
      )
    );
  };

  // Add Attendance Handler
  const handleAddKehadiran = (record: KehadiranRecord) => {
    setKehadirans([record, ...kehadirans]);
    // Increment student JP
    setPesertas((prev) =>
      prev.map((p) =>
        p.name === record.pesertaName || p.id === record.pesertaId
          ? { ...p, totalJP: p.totalJP + record.jpEarned }
          : p
      )
    );
  };

  // Add Certificate Handler (Triggered automatically by CBT passing grade or manual issuance)
  const handleAddSertifikat = (cert: Sertifikat) => {
    setSertifikats((prev) => [cert, ...prev]);
    // Also record grade transcript
    const newNilai = {
      id: `NIL-${Date.now()}`,
      pesertaId: cert.pesertaId,
      pesertaName: cert.pesertaName,
      nip: cert.nip,
      skpd: currentUser?.skpd || 'Peserta LPK MSR',
      kelasTitle: cert.kelasTitle,
      preTestScore: 80,
      postTestScore: cert.score || 95,
      assignmentScore: 92,
      finalScore: cert.score || 95,
      gradePredicate: (cert.predicate || 'Sangat Memuaskan') as any,
      statusSertifikat: 'Sudah Terbit' as any
    };
    setNilais((prev) => [newNilai, ...prev]);

    // Layanan Background: Otomatis unggah file PDF sertifikat ke folder Google Drive LPK MSR
    if (settings.autoUploadCertToDrive !== false) {
      autoUploadCertificateToDrive(cert, {
        folderName: settings.driveCertificatesFolderName || 'LPK MSR INDONESIA - E-Sertifikat Terverifikasi',
        customFolderId: settings.driveCertificatesFolderId
      })
        .then((res) => {
          if (res.success && res.file) {
            setSertifikats((current) =>
              current.map((c) =>
                c.id === cert.id
                  ? {
                      ...c,
                      driveFileId: res.file?.id,
                      driveWebViewLink: res.file?.webViewLink,
                      driveUploadedAt: new Date().toISOString()
                    }
                  : c
              )
            );
          }
        })
        .catch((err) => {
          console.warn('[Auto-Drive Upload] Background service warning:', err);
        });
    }

    // Layanan Background: Otomatis kirim notifikasi WhatsApp ketika status sertifikat peserta 'Sudah Terbit'
    const targetPeserta = pesertas.find(
      (p) => p.id === cert.pesertaId || p.name.toLowerCase() === cert.pesertaName.toLowerCase()
    );
    const targetPhone = targetPeserta?.phone || (currentUser?.id === cert.pesertaId ? currentUser?.phone : '081214700501');

    triggerCertIssuedWhatsAppNotification(cert, targetPhone)
      .then((waRes) => {
        if (waRes && waRes.success) {
          console.log('[Auto-WhatsApp] E-Sertifikat WhatsApp notification delivered:', waRes.status);
        }
      })
      .catch((err) => {
        console.warn('[Auto-WhatsApp] Notification warning:', err);
      });
  };

  // Handler: Tambah Jadwal Asesmen Baru & Otomatis Kirim Notifikasi WhatsApp
  const handleAddAsesmenJadwal = (newJadwal: AsesmenJadwal) => {
    setAsesmenJadwals((prev) => [newJadwal, ...prev]);

    // Cari nomor telepon peserta asesi
    const targetPeserta = pesertas.find(
      (p) => p.id === newJadwal.pesertaId || p.name.toLowerCase() === newJadwal.pesertaName.toLowerCase()
    );
    const targetPhone = targetPeserta?.phone || '081322334455';

    // Otomatis kirim notifikasi WhatsApp untuk Jadwal Asesmen Baru
    triggerAssessmentScheduledWhatsAppNotification(newJadwal, targetPhone)
      .then((waRes) => {
        if (waRes && waRes.success) {
          console.log('[Auto-WhatsApp] Jadwal Asesmen WhatsApp notification delivered:', waRes.status);
        }
      })
      .catch((err) => {
        console.warn('[Auto-WhatsApp] Notification warning:', err);
      });
  };

  // Handler: Update Status Sertifikat Peserta & Otomatis Kirim WhatsApp jika berubah menjadi 'Sudah Terbit'
  const handleUpdateNilaiStatusSertifikat = (nilaiId: string, newStatus: 'Sudah Terbit' | 'Proses') => {
    setNilais((prev) =>
      prev.map((n) => {
        if (n.id === nilaiId) {
          if (newStatus === 'Sudah Terbit' && n.statusSertifikat !== 'Sudah Terbit') {
            const existingCert = sertifikats.find((s) => s.pesertaId === n.pesertaId) || {
              id: `CERT-${Date.now()}`,
              certNumber: `MSR-${Math.floor(100 + Math.random() * 900)}/KOMP/${new Date().getFullYear()}`,
              pesertaId: n.pesertaId,
              pesertaName: n.pesertaName,
              nip: n.nip,
              kelasTitle: n.kelasTitle,
              skemaCompetency: 'Standar Kompetensi Kerja Nasional Indonesia (SKKNI)',
              issueDate: new Date().toISOString().slice(0, 10),
              signatureHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
              status: 'Valid' as const,
              score: n.finalScore,
              predicate: n.gradePredicate as any
            };

            const targetPeserta = pesertas.find((p) => p.id === n.pesertaId || p.name === n.pesertaName);
            const targetPhone = targetPeserta?.phone || '081214700501';

            triggerCertIssuedWhatsAppNotification(existingCert, targetPhone);
          }
          return { ...n, statusSertifikat: newStatus };
        }
        return n;
      })
    );
  };

  // Participant Class Enrollment Handler
  const handleEnrollClass = (kelasId: string) => {
    if (!currentUser) return;
    setKelases((prev) =>
      prev.map((k) => {
        if (k.id === kelasId) {
          const currentUsers = k.enrolledUserIds || [];
          if (!currentUsers.includes(currentUser.id)) {
            return {
              ...k,
              enrolled: k.enrolled + 1,
              enrolledUserIds: [...currentUsers, currentUser.id],
              enrolledEmails: [...(k.enrolledEmails || []), currentUser.email.toLowerCase()]
            };
          }
        }
        return k;
      })
    );
  };

  // Toggle Kelas Status (Simulation & Real-time Update)
  const handleToggleKelasStatus = (kelasId: string) => {
    setKelases((prev) =>
      prev.map((k) => {
        if (k.id === kelasId) {
          const nextStatus = k.status === 'Selesai' ? 'Berjalan' : 'Selesai';
          return { ...k, status: nextStatus };
        }
        return k;
      })
    );
  };

  // Synchronized Pelatihan Tab & Class Navigation Handler
  const handleNavigatePelatihanTab = (tab: string, kelasId?: string) => {
    if (kelasId) {
      setSelectedPelatihanKelasId(kelasId);
    }
    setActiveTab(tab as any);
  };
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveRole(user.role);
    setIsAuthenticated(true);
    if (user.role === 'asesor') {
      setActiveTab('asesor-dashboard');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPublicView('landing');
    setActiveTab('dashboard');
  };

  // IF NOT AUTHENTICATED: Display either public Landing Page Website or Login Portal
  if (!isAuthenticated) {
    if (publicView === 'login') {
      return (
        <Login
          onLogin={handleLogin}
          availableUsers={users}
          onBackToLanding={() => setPublicView('landing')}
        />
      );
    }

    // Default public view at start and upon logout: Landing Page Website
    return (
      <>
        <LandingPage
          onNavigateToLogin={() => setPublicView('login')}
          onOpenCertVerification={() => openModal('cert')}
          kelases={kelases}
          instrukturs={instrukturs}
          kategoris={kategoris}
          testimonials={testimonials}
          sertifikats={sertifikats}
        />
        <InteractiveModals
          activeModal={activeModal}
          closeModal={closeModal}
          quizzes={quizzes}
          sertifikats={sertifikats}
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          onAddKehadiran={handleAddKehadiran}
          onAddSertifikat={handleAddSertifikat}
          activeMateri={activeMateri}
          onCompleteMateri={handleCompleteMateri}
          onOpenSertifikatView={() => {}}
          videos={videos}
          activeQuiz={activeQuiz}
          setActiveQuiz={setActiveQuiz}
          activeVideo={activeVideo}
          setActiveVideo={setActiveVideo}
        />
      </>
    );
  }

  // Fallback if tab is landing-page inside authenticated session
  if (activeTab === 'landing-page') {
    setActiveTab('dashboard');
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 antialiased min-h-screen flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      <div className="flex flex-1 w-full relative">
        {/* SIDEBAR NAVIGATION */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          activeRole={activeRole}
          bnspAccreditation={settings.bnspAccreditation}
          bnspRegisterNo={settings.bnspRegisterNo}
          currentUser={currentUser}
          kelases={kelases}
        />

        {/* MAIN BODY AREA */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* TOP NAVBAR */}
          <Navbar
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            activeRole={activeRole}
            setActiveRole={handleRoleChange}
            currentUser={currentUser}
            onLogout={handleLogout}
            openModal={openModal}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            bnspAccreditation={settings.bnspAccreditation}
            bnspRegisterNo={settings.bnspRegisterNo}
          />

          {/* DYNAMIC TAB VIEW ROUTER */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
            {!(
              (activeTab === 'bnsp-sertifikasi' && (activeRole === 'peserta' || activeRole === 'peserta_umum'))
                ? isUserEnrolledInBnsp(kelases, currentUser, activeRole)
                : allowedTabsByRole[activeRole]?.includes(activeTab)
            ) ? (
              <AccessDeniedView
                tab={activeTab}
                activeRole={activeRole}
                onReset={() =>
                  setActiveTab(activeRole === 'asesor' ? 'asesor-dashboard' : 'dashboard')
                }
                onSwitchRole={handleRoleChange}
              />
            ) : (
              <>
                {/* 1. DASHBOARD */}
                {activeTab === 'dashboard' && (
                  <DashboardOverview
                    kelases={kelases}
                    pesertas={pesertas}
                    instrukturs={instrukturs}
                    activeRole={activeRole}
                    openModal={openModal}
                    setActiveTab={setActiveTab}
                    currentUser={currentUser}
                  />
                )}

                {/* 1.B BNSP SERTIFIKASI MODULE */}
                {activeTab === 'bnsp-sertifikasi' && (
                  <BnspSertifikasiModule
                    skemas={skemas}
                    tuks={tuks}
                    penugasans={penugasans}
                    formulirs={formulirs}
                    bankSoals={bankSoals}
                    logbooks={logbooks}
                    penilaians={penilaianAsesmens}
                    beritaAcaras={beritaAcaras}
                    onTriggerModal={openModal}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    kelases={kelases}
                  />
                )}

                {/* 1.C ASESOR DASHBOARD */}
                {activeTab === 'asesor-dashboard' && (
                  <AsesorDashboard
                    jadwals={asesmenJadwals}
                    portofolios={verifikasiPortofolios}
                    penilaians={penilaianAsesmens}
                    beritaAcaras={beritaAcaras}
                    pesertas={pesertas}
                    onAddJadwal={handleAddAsesmenJadwal}
                  />
                )}

                {/* 2. MASTER DATA: PENGGUNA SYSTEM, PESERTA & INSTRUKTUR TERPADU */}
                {(activeTab === 'master-user' || activeTab === 'master-peserta' || activeTab === 'master-instruktur') && (
                  <MasterUser
                    users={users}
                    setUsers={setUsers}
                    pesertas={pesertas}
                    setPesertas={setPesertas}
                    instrukturs={instrukturs}
                    setInstrukturs={setInstrukturs}
                    kelases={kelases}
                    jadwals={jadwals}
                    nilais={nilais}
                    sertifikats={sertifikats}
                    kehadirans={kehadirans}
                    invoices={invoices}
                    searchQuery={searchQuery}
                    onNavigateTab={setActiveTab}
                    currentUser={currentUser}
                    setCurrentUser={setCurrentUser}
                    activeRole={activeRole}
                    setActiveRole={handleRoleChange}
                    defaultSubTab={
                      activeTab === 'master-instruktur'
                        ? 'instruktur'
                        : activeTab === 'master-peserta'
                        ? 'peserta'
                        : 'all'
                    }
                  />
                )}
                {activeTab === 'master-role' && (
                  <MasterRole
                    roles={roles}
                    activeRole={activeRole}
                    setActiveRole={handleRoleChange}
                  />
                )}
                {activeTab === 'master-kategori' && (
                  <MasterKategori
                    kategoris={kategoris}
                    setKategoris={setKategoris}
                    activeRole={activeRole}
                  />
                )}

                {/* 3. PELATIHAN */}
                {activeTab === 'pelatihan-kelas' && (
                  <PelatihanKelas
                    kelases={kelases}
                    setKelases={setKelases}
                    kategoris={kategoris}
                    instrukturs={instrukturs}
                    searchQuery={searchQuery}
                    testimonials={testimonials}
                    setTestimonials={setTestimonials}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    onEnrollClass={handleEnrollClass}
                    onNavigateTab={handleNavigatePelatihanTab}
                    materis={materis}
                    videos={videos}
                    quizzes={quizzes}
                    jadwals={jadwals}
                    onOpenReader={handleOpenReader}
                    onOpenVideo={handleOpenVideo}
                    onOpenQuiz={handleOpenQuiz}
                    selectedKelasId={selectedPelatihanKelasId}
                    onSelectKelasId={setSelectedPelatihanKelasId}
                    onToggleKelasStatus={handleToggleKelasStatus}
                    onAddAuditLog={addAuditLog}
                  />
                )}
                {activeTab === 'pelatihan-jadwal' && (
                  <PelatihanJadwal
                    jadwals={jadwals}
                    kelases={kelases}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    openModal={openModal}
                    materis={materis}
                    videos={videos}
                    quizzes={quizzes}
                    onOpenReader={handleOpenReader}
                    onOpenVideo={handleOpenVideo}
                    onOpenQuiz={handleOpenQuiz}
                    onNavigateTab={handleNavigatePelatihanTab}
                    selectedKelasId={selectedPelatihanKelasId}
                    onSelectKelasId={setSelectedPelatihanKelasId}
                    onToggleKelasStatus={handleToggleKelasStatus}
                  />
                )}
                {activeTab === 'pelatihan-materi' && (
                  <PelatihanMateri
                    materis={materis}
                    setMateris={setMateris}
                    searchQuery={searchQuery}
                    onOpenReader={handleOpenReader}
                    kelases={kelases}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    videos={videos}
                    quizzes={quizzes}
                    jadwals={jadwals}
                    onOpenVideo={handleOpenVideo}
                    onOpenQuiz={handleOpenQuiz}
                    onNavigateTab={handleNavigatePelatihanTab}
                    selectedKelasId={selectedPelatihanKelasId}
                    onSelectKelasId={setSelectedPelatihanKelasId}
                    onToggleKelasStatus={handleToggleKelasStatus}
                    onAddAuditLog={addAuditLog}
                  />
                )}
                {activeTab === 'pelatihan-video' && (
                  <PelatihanVideo
                    videos={videos}
                    openModal={openModal}
                    kelases={kelases}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    materis={materis}
                    quizzes={quizzes}
                    jadwals={jadwals}
                    onOpenReader={handleOpenReader}
                    onOpenQuiz={handleOpenQuiz}
                    onNavigateTab={handleNavigatePelatihanTab}
                    selectedKelasId={selectedPelatihanKelasId}
                    onSelectKelasId={setSelectedPelatihanKelasId}
                    onToggleKelasStatus={handleToggleKelasStatus}
                  />
                )}
                {activeTab === 'pelatihan-quiz' && (
                  <PelatihanQuiz
                    quizzes={quizzes}
                    openModal={openModal}
                    kelases={kelases}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    materis={materis}
                    videos={videos}
                    jadwals={jadwals}
                    onOpenReader={handleOpenReader}
                    onOpenVideo={handleOpenVideo}
                    onOpenQuiz={handleOpenQuiz}
                    onNavigateTab={handleNavigatePelatihanTab}
                    selectedKelasId={selectedPelatihanKelasId}
                    onSelectKelasId={setSelectedPelatihanKelasId}
                    onToggleKelasStatus={handleToggleKelasStatus}
                  />
                )}
                {activeTab === 'pelatihan-sertifikat' && (
                  <PelatihanSertifikat
                    sertifikats={sertifikats}
                    openModal={openModal}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    kelases={kelases}
                    onNavigateTab={handleNavigatePelatihanTab}
                    selectedKelasId={selectedPelatihanKelasId}
                    onSelectKelasId={setSelectedPelatihanKelasId}
                    onToggleKelasStatus={handleToggleKelasStatus}
                  />
                )}

                {/* 4. TRANSAKSI */}
                {activeTab === 'transaksi-pembayaran' && (
                  <TransaksiPembayaran
                    pembayarans={pembayarans}
                    setPembayarans={setPembayarans}
                    kelases={kelases}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    onNavigateTab={handleNavigatePelatihanTab}
                    onAddAuditLog={addAuditLog}
                  />
                )}
                {activeTab === 'transaksi-invoice' && <TransaksiInvoice invoices={invoices} />}

                {/* 5. MONITORING */}
                {activeTab === 'monitoring-kehadiran' && (
                  <MonitoringKehadiran
                    kehadirans={kehadirans}
                    openModal={openModal}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    kelases={kelases}
                  />
                )}
                {activeTab === 'monitoring-progress' && (
                  <MonitoringProgress
                    progresses={progresses}
                    currentUser={currentUser}
                    activeRole={activeRole}
                  />
                )}
                {activeTab === 'monitoring-nilai' && (
                  <MonitoringNilai
                    nilais={nilais}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    pesertas={pesertas}
                    sertifikats={sertifikats}
                    onUpdateStatusSertifikat={handleUpdateNilaiStatusSertifikat}
                    onBulkUpdateNilais={setNilais}
                    onAddAuditLog={addAuditLog}
                  />
                )}

                {/* 6. LAPORAN */}
                {activeTab === 'laporan' && (
                  <LaporanOverview
                    nilais={nilais}
                    progresses={progresses}
                    currentUser={currentUser}
                    activeRole={activeRole}
                  />
                )}

                {/* 6.B GOOGLE WORKSPACE (DRIVE & SHEETS) */}
                {activeTab === 'google-workspace' && (
                  <GoogleWorkspaceView
                    sertifikats={sertifikats}
                    nilais={nilais}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    users={users}
                    pesertas={pesertas}
                    kelases={kelases}
                    jadwals={jadwals}
                    invoices={invoices}
                    kehadirans={kehadirans}
                  />
                )}

                {/* 7. SETTING */}
                {activeTab === 'setting' && (activeRole === 'admin' || activeRole === 'manajer_pelatihan' || activeRole === 'divisi_monev' || activeRole === 'divisi_keuangan') && (
                  <SystemSettingView
                    settings={settings}
                    setSettings={setSettings}
                    sertifikats={sertifikats}
                    setSertifikats={setSertifikats}
                    users={users}
                    setUsers={setUsers}
                    onNavigateTab={setActiveTab}
                  />
                )}

                {/* 8. AUDIT LOG SISTEM LPK MSR */}
                {activeTab === 'audit-log' && (
                  <AuditLogView
                    logs={auditLogs}
                    currentUser={currentUser}
                    activeRole={activeRole}
                    onNavigateTab={(tab) => setActiveTab(tab as any)}
                  />
                )}
              </>
            )}
          </main>

          {/* FOOTER */}
          <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs py-6 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <span className="font-bold text-white">LPK MSR INDONESIA</span>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Sistem Informasi LMS Pelatihan Vokasi, UMKM Digital & Sertifikasi Profesi BNSP Level 6
                </p>
              </div>
              <div className="text-center md:text-right text-[11px] text-slate-400">
                Owner & Lead Trainer:{' '}
                <strong className="text-amber-400">M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</strong> (Asesor BNSP)
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* POPUP MODALS */}
      <InteractiveModals
        activeModal={activeModal}
        closeModal={closeModal}
        quizzes={quizzes}
        sertifikats={sertifikats}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        onAddKehadiran={handleAddKehadiran}
        onAddSertifikat={handleAddSertifikat}
        activeMateri={activeMateri}
        onCompleteMateri={handleCompleteMateri}
        onOpenSertifikatView={() => setActiveTab('pelatihan-sertifikat')}
        videos={videos}
        activeQuiz={activeQuiz}
        setActiveQuiz={setActiveQuiz}
        activeVideo={activeVideo}
        setActiveVideo={setActiveVideo}
      />
    </div>
  );
}
