import React from 'react';
import {
  LayoutDashboard,
  Database,
  Users,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  FolderKanban,
  BookOpen,
  Calendar,
  FileText,
  Video,
  HelpCircle,
  Award,
  CreditCard,
  Receipt,
  Activity,
  CheckSquare,
  BarChart3,
  FileBarChart,
  Settings,
  ChevronRight,
  Sparkles,
  Building2,
  ShoppingBag,
  TrendingUp,
  Cloud
} from 'lucide-react';
import { RoleType, User, Kelas } from '../types';
import { isUserEnrolledInBnsp } from '../utils/enrollmentHelper';
import { BrandLogo } from './common/BrandLogo';

export type ActiveTab =
  | 'dashboard'
  | 'landing-page'
  | 'asesor-dashboard'
  | 'bnsp-sertifikasi'
  | 'master-user'
  | 'master-role'
  | 'master-instruktur'
  | 'master-peserta'
  | 'master-kategori'
  | 'pelatihan-kelas'
  | 'pelatihan-jadwal'
  | 'pelatihan-materi'
  | 'pelatihan-video'
  | 'pelatihan-quiz'
  | 'pelatihan-sertifikat'
  | 'transaksi-pembayaran'
  | 'transaksi-invoice'
  | 'monitoring-kehadiran'
  | 'monitoring-progress'
  | 'monitoring-nilai'
  | 'laporan'
  | 'google-workspace'
  | 'setting'
  | 'audit-log';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  activeRole?: RoleType;
  bnspAccreditation?: string;
  bnspRegisterNo?: string;
  currentUser?: User | null;
  kelases?: Kelas[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  collapsed,
  activeRole = 'admin',
  bnspAccreditation = 'MET.000.003829 / 74312 2424 4 0231225',
  bnspRegisterNo = '74312 2424 4 0231225',
  currentUser,
  kelases = []
}) => {
  const [openMaster, setOpenMaster] = React.useState(true);
  const [openPelatihan, setOpenPelatihan] = React.useState(true);
  const [openTransaksi, setOpenTransaksi] = React.useState(true);
  const [openMonitoring, setOpenMonitoring] = React.useState(true);

  const getItemClass = (tab: ActiveTab) => {
    const isActive = activeTab === tab;
    return `w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
      isActive
        ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
    }`;
  };

  // Precise role permissions check
  const isAdmin = activeRole === 'admin';
  const isMonev = activeRole === 'divisi_monev' || isAdmin;
  const isKeuangan = activeRole === 'divisi_keuangan' || isAdmin;
  const isManager = activeRole === 'manajer_pelatihan' || isAdmin;
  const isInstruktur = activeRole === 'instruktur' || isAdmin;
  const isAsesor = activeRole === 'asesor' || isAdmin;
  const isPesertaAsn = activeRole === 'peserta' || isAdmin;
  const isPesertaUmum = activeRole === 'peserta_umum' || isAdmin;
  const isPeserta = isPesertaAsn || isPesertaUmum;
  const isExecutive = activeRole === 'executive' || isAdmin;

  // BNSP Module access rule:
  // Admin, Manager, Instruktur, Asesor always have management access.
  // Participants (Peserta ASN / Peserta Umum) ONLY see it if enrolled in a BNSP certification class.
  const isEnrolledBnspParticipant =
    (activeRole === 'peserta' || activeRole === 'peserta_umum') &&
    isUserEnrolledInBnsp(kelases, currentUser, activeRole);
  const canAccessBnsp = isAsesor || isInstruktur || isManager || isEnrolledBnspParticipant;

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

  const getRoleIcon = (role: RoleType) => {
    switch (role) {
      case 'admin':
        return <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />;
      case 'divisi_monev':
        return <Activity className="w-3.5 h-3.5 text-cyan-400" />;
      case 'divisi_keuangan':
        return <CreditCard className="w-3.5 h-3.5 text-emerald-400" />;
      case 'manajer_pelatihan':
        return <BookOpen className="w-3.5 h-3.5 text-blue-400" />;
      case 'instruktur':
        return <GraduationCap className="w-3.5 h-3.5 text-purple-400" />;
      case 'asesor':
        return <Award className="w-3.5 h-3.5 text-emerald-400" />;
      case 'peserta':
        return <Building2 className="w-3.5 h-3.5 text-cyan-400" />;
      case 'peserta_umum':
        return <ShoppingBag className="w-3.5 h-3.5 text-orange-400" />;
      case 'executive':
        return <TrendingUp className="w-3.5 h-3.5 text-rose-400" />;
    }
  };

  return (
    <aside
      className={`${
        collapsed ? 'w-20' : 'w-72'
      } bg-slate-950 text-slate-200 border-r border-slate-800/80 min-h-screen flex flex-col transition-all duration-300 z-30 shrink-0 sticky top-0 h-screen overflow-y-auto custom-scrollbar`}
    >
      {/* BRAND HEADER */}
      <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
            <BrandLogo size="sm" />
          </div>
          {!collapsed && (
            <div className="leading-tight overflow-hidden">
              <span className="font-extrabold text-sm text-white tracking-tight block truncate">
                LPK MSR INDONESIA
              </span>
              <span className="text-[10px] text-amber-400 font-semibold tracking-wider block truncate">
                MANDIRI SUKSES REPUTASI INDONESIA
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ACTIVE ROLE CONTEXT BADGE */}
      {!collapsed ? (
        <div className="mx-3 mt-3 px-3 py-2 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden">
            {getRoleIcon(activeRole)}
            <div className="min-w-0">
              <div className="text-[9px] uppercase font-bold text-slate-400">Hak Akses Role:</div>
              <div className="text-[11px] font-black text-white truncate" title={getRoleLabel(activeRole)}>
                {getRoleLabel(activeRole)}
              </div>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
        </div>
      ) : (
        <div className="mx-auto mt-3 p-2 rounded-xl bg-slate-900 border border-slate-800 flex justify-center" title={`Role Aktif: ${getRoleLabel(activeRole)}`}>
          {getRoleIcon(activeRole)}
        </div>
      )}

      {/* NAVIGATION MENU */}
      <div className="p-3 space-y-4 flex-1 text-xs">
        {/* 1. DASHBOARD & UTAMA */}
        <div className="space-y-1">
          {/* Dashboard Utama (All except pure Asesor who has Asesor Dashboard as main) */}
          {activeRole !== 'asesor' && (
            <button
              onClick={() => setActiveTab('dashboard')}
              className={getItemClass('dashboard')}
              title="Dashboard Overview"
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Dashboard Overview</span>}
            </button>
          )}

          {/* ASESOR DASHBOARD (Khusus Asesor & Admin) */}
          {(activeRole === 'asesor' || isAdmin) && (
            <button
              onClick={() => setActiveTab('asesor-dashboard')}
              className={getItemClass('asesor-dashboard')}
              title="Dashboard Asesor & Penguji BNSP"
            >
              <Award className="w-4 h-4 shrink-0 text-purple-400" />
              {!collapsed && <span>Dashboard Asesor BNSP</span>}
            </button>
          )}

          {/* MODUL BNSP (Asesor, Instruktur, Manager, Admin, atau Peserta yang mengikuti Sertifikasi BNSP) */}
          {canAccessBnsp && (
            <button
              onClick={() => setActiveTab('bnsp-sertifikasi')}
              className={getItemClass('bnsp-sertifikasi')}
              title="Modul Sertifikasi Profesi BNSP"
            >
              <Award className="w-4 h-4 shrink-0 text-amber-400" />
              {!collapsed && <span>Modul Sertifikasi BNSP</span>}
            </button>
          )}
        </div>

        {/* 2. MASTER DATA GROUP (Admin & Manajer Pelatihan) */}
        {(isAdmin || activeRole === 'manajer_pelatihan') && (
          <div className="space-y-1">
            {!collapsed ? (
              <button
                onClick={() => setOpenMaster(!openMaster)}
                className="w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider hover:text-white transition"
              >
                <span className="flex items-center gap-2">
                  <Database className="w-3.5 h-3.5 text-amber-500" /> Master Data
                </span>
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    openMaster ? 'rotate-90' : ''
                  }`}
                />
              </button>
            ) : (
              <div className="border-t border-slate-800 my-2"></div>
            )}
            {(openMaster || collapsed) && (
              <div className={`space-y-1 ${!collapsed ? 'pl-2' : ''}`}>
                {/* 1. Gabungan Subpanel: Pengguna System, Peserta LMS & Instruktur Trainer */}
                <button
                  onClick={() => setActiveTab('master-user')}
                  className={getItemClass('master-user')}
                  title="Master Data Terpadu: Pengguna System, Peserta LMS & Instruktur Trainer"
                >
                  <Users className="w-4 h-4 shrink-0 text-amber-400" />
                  {!collapsed && <span>Pengguna, Peserta & Trainer</span>}
                </button>

                {/* 2. Role & Hak Akses Matriks (Khusus Admin) */}
                {isAdmin && (
                  <button
                    onClick={() => setActiveTab('master-role')}
                    className={getItemClass('master-role')}
                    title="Role & Hak Akses Matriks"
                  >
                    <ShieldCheck className="w-4 h-4 shrink-0 text-amber-400" />
                    {!collapsed && <span>Role & Hak Akses</span>}
                  </button>
                )}

                {/* 3. Master Kategori Pelatihan */}
                <button
                  onClick={() => setActiveTab('master-kategori')}
                  className={getItemClass('master-kategori')}
                  title="Panel Kategori Pelatihan (Sasaran & Jenis)"
                >
                  <FolderKanban className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Kategori Pelatihan</span>}
                </button>
              </div>
            )}
          </div>
        )}

        {/* 3. PELATIHAN & KURIKULUM GROUP */}
        {(isAdmin || isManager || isInstruktur || isPeserta || activeRole === 'asesor' || isMonev) && (
          <div className="space-y-1">
            {!collapsed ? (
              <button
                onClick={() => setOpenPelatihan(!openPelatihan)}
                className="w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider hover:text-white transition"
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-blue-400" /> Pelatihan & Modul
                </span>
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    openPelatihan ? 'rotate-90' : ''
                  }`}
                />
              </button>
            ) : (
              <div className="border-t border-slate-800 my-2"></div>
            )}
            {(openPelatihan || collapsed) && (
              <div className={`space-y-1 ${!collapsed ? 'pl-2' : ''}`}>
                {/* Kelas & Batch (Kecuali Asesor) */}
                {activeRole !== 'asesor' && (
                  <button
                    onClick={() => setActiveTab('pelatihan-kelas')}
                    className={getItemClass('pelatihan-kelas')}
                    title="Kelas & Batch Pelatihan"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" />
                    {!collapsed && <span>Kelas & Batch</span>}
                  </button>
                )}

                {/* Jadwal Sesi */}
                <button
                  onClick={() => setActiveTab('pelatihan-jadwal')}
                  className={getItemClass('pelatihan-jadwal')}
                  title="Jadwal Sesi Pelatihan & Uji"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Jadwal Sesi</span>}
                </button>

                {/* Modul Digital Ajar (Tersedia untuk materi SKKNI, SPBE, UMKM) */}
                <button
                  onClick={() => setActiveTab('pelatihan-materi')}
                  className={getItemClass('pelatihan-materi')}
                  title="Modul Digital & Materi Ajar SKKNI"
                >
                  <FileText className="w-4 h-4 shrink-0 text-amber-400" />
                  {!collapsed && <span>Modul Digital Ajar</span>}
                </button>

                {/* Video & CBT & Sertifikat (Admin, Manager, Instruktur, Peserta) */}
                {activeRole !== 'asesor' && (
                  <>
                    <button
                      onClick={() => setActiveTab('pelatihan-video')}
                      className={getItemClass('pelatihan-video')}
                      title="Video Pembelajaran"
                    >
                      <Video className="w-4 h-4 shrink-0" />
                      {!collapsed && <span>Video Pembelajaran</span>}
                    </button>
                    <button
                      onClick={() => setActiveTab('pelatihan-quiz')}
                      className={getItemClass('pelatihan-quiz')}
                      title="Quiz & CBT Engine / Tugas"
                    >
                      <HelpCircle className="w-4 h-4 shrink-0 text-amber-400" />
                      {!collapsed && <span>Quiz & Tugas CBT</span>}
                    </button>
                    {/* E-Sertifikat Digital: Hanya aktif di role Peserta, Admin, dan Manager */}
                    {(isAdmin || activeRole === 'manajer_pelatihan' || activeRole === 'peserta' || activeRole === 'peserta_umum') && (
                      <button
                        onClick={() => setActiveTab('pelatihan-sertifikat')}
                        className={getItemClass('pelatihan-sertifikat')}
                        title="E-Sertifikat Digital Otomatis"
                      >
                        <Award className="w-4 h-4 shrink-0 text-emerald-400" />
                        {!collapsed && <span>E-Sertifikat Digital</span>}
                      </button>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* 4. TRANSAKSI GROUP (Admin, Manajer, Keuangan, Peserta Umum/UMKM) */}
        {(isAdmin || isManager || isKeuangan || activeRole === 'peserta_umum') && (
          <div className="space-y-1">
            {!collapsed ? (
              <button
                onClick={() => setOpenTransaksi(!openTransaksi)}
                className="w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider hover:text-white transition"
              >
                <span className="flex items-center gap-2">
                  <CreditCard className="w-3.5 h-3.5 text-emerald-400" /> Keuangan & SP2D
                </span>
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    openTransaksi ? 'rotate-90' : ''
                  }`}
                />
              </button>
            ) : (
              <div className="border-t border-slate-800 my-2"></div>
            )}
            {(openTransaksi || collapsed) && (
              <div className={`space-y-1 ${!collapsed ? 'pl-2' : ''}`}>
                <button
                  onClick={() => setActiveTab('transaksi-pembayaran')}
                  className={getItemClass('transaksi-pembayaran')}
                  title="Kelola Pembayaran & SP2D"
                >
                  <CreditCard className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Pembayaran & SP2D</span>}
                </button>
                <button
                  onClick={() => setActiveTab('transaksi-invoice')}
                  className={getItemClass('transaksi-invoice')}
                  title="Invoice & Detail RAB"
                >
                  <Receipt className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Invoice & RAB Detail</span>}
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. MONITORING & EVALUASI GROUP */}
        {(isAdmin || isManager || isInstruktur || isPeserta || activeRole === 'asesor' || isExecutive || isMonev) && (
          <div className="space-y-1">
            {!collapsed ? (
              <button
                onClick={() => setOpenMonitoring(!openMonitoring)}
                className="w-full flex items-center justify-between px-3 py-1.5 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider hover:text-white transition"
              >
                <span className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-purple-400" /> Monitoring & Nilai
                </span>
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    openMonitoring ? 'rotate-90' : ''
                  }`}
                />
              </button>
            ) : (
              <div className="border-t border-slate-800 my-2"></div>
            )}
            {(openMonitoring || collapsed) && (
              <div className={`space-y-1 ${!collapsed ? 'pl-2' : ''}`}>
                {/* Presensi GPS (Semua kecuali murni Executive) */}
                {activeRole !== 'executive' && (
                  <button
                    onClick={() => setActiveTab('monitoring-kehadiran')}
                    className={getItemClass('monitoring-kehadiran')}
                    title="Kehadiran GPS & Swafoto"
                  >
                    <CheckSquare className="w-4 h-4 shrink-0 text-emerald-400" />
                    {!collapsed && <span>Presensi Digital GPS</span>}
                  </button>
                )}

                {/* Progress Belajar (Semua kecuali Asesor) */}
                {activeRole !== 'asesor' && (
                  <button
                    onClick={() => setActiveTab('monitoring-progress')}
                    className={getItemClass('monitoring-progress')}
                    title="Monitoring Progress Belajar"
                  >
                    <BarChart3 className="w-4 h-4 shrink-0" />
                    {!collapsed && <span>Progress Belajar</span>}
                  </button>
                )}

                {/* Nilai & Transkrip (Semua role relevan) */}
                <button
                  onClick={() => setActiveTab('monitoring-nilai')}
                  className={getItemClass('monitoring-nilai')}
                  title="Nilai, Transkrip & Evaluasi"
                >
                  <Award className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Nilai & Transkrip</span>}
                </button>
              </div>
            )}
          </div>
        )}

        {/* 6. LAPORAN GROUP (Admin, Manajer, Monev, Keuangan) */}
        {(isAdmin || activeRole === 'manajer_pelatihan' || isMonev || isKeuangan) && (
          <div>
            <button
              onClick={() => setActiveTab('laporan')}
              className={getItemClass('laporan')}
              title="Mengelola Laporan & Unduh PDF Nilai / Progres / ROTI"
            >
              <FileBarChart className="w-4 h-4 shrink-0 text-amber-400" />
              {!collapsed && <span>Laporan Pelatihan & ROTI</span>}
            </button>
          </div>
        )}

        {/* 6.B GOOGLE WORKSPACE (Drive & Sheets) - Admin, Manajer, Monev, Keuangan */}
        {(isAdmin || activeRole === 'manajer_pelatihan' || isMonev || isKeuangan) && (
          <div>
            <button
              onClick={() => setActiveTab('google-workspace')}
              className={getItemClass('google-workspace')}
              title="Integrasi Google Drive & Google Sheets"
            >
              <Cloud className="w-4 h-4 shrink-0 text-blue-400" />
              {!collapsed && (
                <span className="flex items-center justify-between flex-1">
                  <span>Google Drive & Sheets</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono font-bold">
                    Sync
                  </span>
                </span>
              )}
            </button>
          </div>
        )}

        {/* 7. AUDIT LOG & REKAM JEJAK - Admin, Monev, Keuangan */}
        {(isAdmin || isMonev || isKeuangan) && (
          <div>
            <button
              onClick={() => setActiveTab('audit-log')}
              className={getItemClass('audit-log')}
              title="Audit Log & Rekam Jejak Aktivitas Kritis"
            >
              <ShieldCheck className="w-4 h-4 shrink-0 text-purple-400" />
              {!collapsed && (
                <div className="flex items-center justify-between w-full">
                  <span>Audit Log Sistem</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                </div>
              )}
            </button>
          </div>
        )}

        {/* 8. SETTING SYSTEM - Admin, Manajer, Monev, Keuangan */}
        {(isAdmin || activeRole === 'manajer_pelatihan' || isMonev || isKeuangan) && (
          <div>
            <button
              onClick={() => setActiveTab('setting')}
              className={getItemClass('setting')}
              title="Profil Pengguna & Setting System"
            >
              <Settings className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Profil & Pengaturan</span>}
            </button>
          </div>
        )}
      </div>

      {/* FOOTER INFO */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/50 text-[10px] text-slate-400 space-y-1">
          <div className="font-bold text-white flex items-center justify-between">
            <span>LPK MSR Indonesia</span>
            <span className="text-emerald-400 font-mono">RBAC v2.6</span>
          </div>
          <div className="text-[9px] text-slate-500">
            Terakreditasi BNSP & 5 KBLI Resmi
          </div>
        </div>
      )}
    </aside>
  );
};
