import React from 'react';
import {
  Menu,
  Search,
  Camera,
  QrCode,
  Bell,
  ChevronDown,
  Sparkles,
  LogOut,
  User as UserIcon,
  ShoppingBag,
  Award,
  Sun,
  Moon,
  Download,
  FolderArchive
} from 'lucide-react';
import { RoleType, User } from '../types';
import { BrandLogo } from './common/BrandLogo';

interface NavbarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  activeRole: RoleType;
  setActiveRole: (role: RoleType) => void;
  currentUser?: User | null;
  onLogout?: () => void;
  openModal: (modalId: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  darkMode?: boolean;
  setDarkMode?: (val: boolean) => void;
  bnspAccreditation?: string;
  bnspRegisterNo?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  collapsed,
  setCollapsed,
  activeRole,
  setActiveRole,
  currentUser,
  onLogout,
  openModal,
  searchQuery,
  setSearchQuery,
  darkMode = true,
  setDarkMode,
  bnspAccreditation = 'MET.000.003829 / 74312 2424 4 0231225',
  bnspRegisterNo = '74312 2424 4 0231225'
}) => {
  const [showRoleDropdown, setShowRoleDropdown] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);

  const getRoleLabel = (role: RoleType) => {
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
        return `Master Trainer (${bnspAccreditation})`;
      case 'asesor':
        return 'Asesor / Penguji BNSP';
      case 'peserta':
        return 'Peserta ASN Pemkab';
      case 'peserta_umum':
        return 'Peserta Umum / UMKM';
      case 'executive':
        return 'Executive Dashboard & ROTI';
      default:
        return 'User LMS';
    }
  };

  const getInitials = (name?: string) => {
    if (!name) return 'MSR';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  const isUserAdmin = currentUser ? currentUser.role === 'admin' : activeRole === 'admin';
  const isAdminOrManager =
    activeRole === 'admin' ||
    activeRole === 'manajer_pelatihan' ||
    activeRole === 'divisi_monev' ||
    activeRole === 'divisi_keuangan';

  return (
    <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur-md text-white border-b border-slate-800 shadow-md">
      <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* LEFT: TOGGLE & SEARCH */}
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          {collapsed && (
            <div className="flex items-center gap-2 shrink-0 animate-fadeIn">
              <BrandLogo size="sm" />
              <span className="font-extrabold text-xs text-white tracking-tight hidden md:inline">
                LPK MSR
              </span>
            </div>
          )}

          {/* Global Search Bar (Khusus Role Admin dan Manager Pelatihan) */}
          {isAdminOrManager && (
            <div className="relative max-w-xs sm:max-w-md w-full hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Cari kelas UMKM, Vokasi, NIK/NIP, materi, sertifikat..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/80 border border-slate-700/80 rounded-xl pl-9 pr-4 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition"
              />
            </div>
          )}
        </div>

        {/* RIGHT: QUICK ACTIONS, ROLE SWITCHER, THEME & PROFILE */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Switcher Button */}
          {setDarkMode && (
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 transition flex items-center gap-1 border border-slate-700 cursor-pointer"
              title={darkMode ? 'Beralih ke Mode Siang (Light Mode)' : 'Beralih ke Mode Malam (Dark Mode)'}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-400" />
              )}
              <span className="text-[10px] font-bold hidden xl:inline text-slate-300">
                {darkMode ? 'Siang' : 'Malam'}
              </span>
            </button>
          )}

          {/* Presensi Digital Quick Button */}
          <button
            onClick={() => openModal('presensi')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl transition shadow-sm flex items-center gap-1.5 hidden md:flex cursor-pointer"
            title="Presensi Digital GPS Swafoto"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Presensi GPS</span>
          </button>

          {/* Verifikasi Certificate Quick Button */}
          <button
            onClick={() => openModal('cert')}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-xl transition shadow-sm flex items-center gap-1.5 cursor-pointer"
            title="Portal Verifikasi E-Sertifikat Digital"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Portal Verifikasi E-Sertifikat</span>
          </button>

          {/* Export to Antigravity / Download ZIP Quick Action */}
          <button
            onClick={() => openModal('export_zip')}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-3 py-1.5 rounded-xl transition shadow-sm flex items-center gap-1.5 cursor-pointer"
            title="Export / Unduh Source Code Proyek ke Google Antigravity & VS Code (Bypass Error 400)"
          >
            <FolderArchive className="w-3.5 h-3.5 text-indigo-200" />
            <span className="hidden lg:inline">Export Antigravity (ZIP)</span>
          </button>

          {/* Badge Akreditasi & No Register BNSP */}
          <div
            className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-[11px] font-mono font-bold text-amber-400 select-none"
            title={`No. Register BNSP: ${bnspRegisterNo} | Akreditasi: ${bnspAccreditation}`}
          >
            <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate max-w-[220px]">BNSP {bnspRegisterNo}</span>
          </div>

          {/* Role Switcher Menu (Khusus Role Admin dan Manager Pelatihan) */}
          {isAdminOrManager && (
            <div className="relative">
              <button
                onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                className="bg-slate-800 hover:bg-slate-700/80 border border-slate-700 px-3 py-1.5 rounded-xl text-xs font-semibold text-amber-400 flex items-center gap-2 transition cursor-pointer"
                title="Ganti Tampilan Hak Akses Role"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden lg:inline">{getRoleLabel(activeRole)}</span>
                <span className="lg:hidden uppercase font-bold text-[10px]">{activeRole}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {showRoleDropdown && (
                <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 space-y-1 z-50 text-xs">
                  <div className="px-3 py-2 text-[10px] uppercase tracking-wider text-amber-400 font-extrabold border-b border-slate-800 flex items-center justify-between">
                    <span>Pilih Tampilan Role LMS:</span>
                    <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono">
                      LIVE
                    </span>
                  </div>
                  {[
                    { code: 'admin', label: 'Administrator System LMS' },
                    { code: 'divisi_monev', label: 'Divisi Monev Diklat' },
                    { code: 'divisi_keuangan', label: 'Divisi Keuangan LPK MSR' },
                    { code: 'manajer_pelatihan', label: 'Manajer Pelatihan' },
                    { code: 'instruktur', label: 'Master Trainer (BNSP L6)' },
                    { code: 'asesor', label: 'Asesor / Penguji BNSP' },
                    { code: 'peserta', label: 'Peserta ASN Pemkab' },
                    { code: 'peserta_umum', label: 'Peserta Umum / UMKM' },
                    { code: 'executive', label: 'Executive Dashboard & ROTI' }
                  ].map((r) => (
                    <button
                      key={r.code}
                      onClick={() => {
                        setActiveRole(r.code as RoleType);
                        setShowRoleDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl transition font-medium flex items-center justify-between ${
                        activeRole === r.code
                          ? 'bg-amber-500 text-slate-950 font-bold'
                          : 'hover:bg-slate-800 text-slate-200'
                      }`}
                    >
                      <span>{r.label}</span>
                      {activeRole === r.code && <span className="text-[10px] font-bold">AKTIF</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Edit Profil & Password Button */}
          <button
            onClick={() => openModal('edit-profile')}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-amber-400 transition flex items-center gap-1.5 border border-slate-700 cursor-pointer"
            title="Edit Profil & Ganti Password"
          >
            <UserIcon className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold hidden md:inline">Profil</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 relative transition cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            </button>
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-3 text-xs z-50 space-y-2">
                <div className="font-bold text-white border-b border-slate-800 pb-2 flex items-center justify-between">
                  <span>Notifikasi Real-time LMS</span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-mono">
                    3 Baru
                  </span>
                </div>
                <div className="space-y-2 text-slate-300">
                  <div className="p-2 bg-slate-800/60 rounded-xl space-y-1">
                    <div className="font-semibold text-amber-400 flex items-center gap-1">
                      <ShoppingBag className="w-3.5 h-3.5" /> Pelatihan Digital Marketing UMKM
                    </div>
                    <div className="text-[11px] text-slate-400">
                      84 Pelaku UMKM terdaftar pada modul TikTok Shop & E-Commerce.
                    </div>
                  </div>
                  <div className="p-2 bg-slate-800/60 rounded-xl space-y-1">
                    <div className="font-semibold text-emerald-400">E-Sertifikat Terbit Otomatis</div>
                    <div className="text-[11px] text-slate-400">
                      E-Sertifikat terverifikasi SHA-256 siap diunduh & dicetak.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile Badge & Logout */}
          <div className="pl-2 border-l border-slate-800 flex items-center gap-2">
            <button
              onClick={() => openModal('edit-profile')}
              className="flex items-center gap-2 hover:opacity-90 transition text-left cursor-pointer"
              title="Klik untuk Edit Profil & Ganti Password"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 font-black flex items-center justify-center text-xs shadow-md border border-amber-300/40">
                {getInitials(currentUser?.name)}
              </div>
              <div className="hidden xl:block text-left">
                <div className="text-xs font-bold text-white leading-tight truncate max-w-[140px]">
                  {currentUser?.name || 'User LMS'}
                </div>
                <div className="text-[10px] text-amber-400 font-mono truncate max-w-[140px]">
                  {currentUser?.skpd || currentUser?.userCategory || 'Peserta LMS'}
                </div>
              </div>
            </button>
            {onLogout && (
              <button
                onClick={onLogout}
                className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/40 text-slate-300 hover:text-rose-300 transition flex items-center gap-1.5 border border-slate-700 cursor-pointer ml-1"
                title="Keluar / Ganti Akun"
              >
                <LogOut className="w-4 h-4 text-rose-400" />
                <span className="text-xs font-bold hidden xl:inline text-rose-300">Keluar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
