import React, { useState } from 'react';
import { User, RoleType, SasaranKategori } from '../../types';
import {
  ShieldCheck,
  UserCheck,
  Building2,
  Lock,
  Mail,
  Award,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Briefcase,
  Eye,
  EyeOff,
  UserPlus,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Cpu,
  Layers,
  Check
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

interface LoginProps {
  onLogin: (user: User) => void;
  availableUsers: User[];
  onBackToLanding?: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin, availableUsers, onBackToLanding }) => {
  // 7 LMS Roles state
  const [activeRole, setActiveRole] = useState<RoleType>('peserta_umum');
  const [isRegistering, setIsRegistering] = useState(false);
  const [identityInput, setIdentityInput] = useState('budi.umkm@gmail.com');
  const [passwordInput, setPasswordInput] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Register Form states aligned with Sasaran Kategori Peserta:
  // 1. Pelatihan ASN | 2. Mahasiswa / Siswa | 3. Peserta Umum / UMKM
  const [regSasaran, setRegSasaran] = useState<SasaranKategori>('Peserta Umum / UMKM');
  const [regName, setRegName] = useState('');
  const [regNik, setRegNik] = useState('');
  const [regNip, setRegNip] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regSkpd, setRegSkpd] = useState(''); // SKPD / Kampus / Nama UMKM
  const [regJabatan, setRegJabatan] = useState(''); // Jabatan / Jurusan / Bidang Usaha
  const [regKecamatan, setRegKecamatan] = useState('');
  const [regPassword, setRegPassword] = useState('123456');

  // Role metadata definition for 7 LMS Roles
  const rolesList: {
    code: RoleType;
    label: string;
    shortLabel: string;
    icon: any;
    color: string;
    badgeBg: string;
    badgeText: string;
    scope: string;
    defaultIdentity: string;
    inputLabel: string;
    inputPlaceholder: string;
  }[] = [
    {
      code: 'admin',
      label: 'Administrator System LMS',
      shortLabel: 'Admin LMS',
      icon: ShieldCheck,
      color: 'from-amber-500 to-amber-700',
      badgeBg: 'bg-amber-500/20',
      badgeText: 'text-amber-400',
      scope: 'Akses penuh 22 modul sistem, Master Data, SP2D keuangan, pengguna, dan pengaturan server.',
      defaultIdentity: 'admin@msr-learning.id',
      inputLabel: 'Username Administrator / Email:',
      inputPlaceholder: 'admin@msr-learning.id'
    },
    {
      code: 'manajer_pelatihan',
      label: 'Manajer Pelatihan',
      shortLabel: 'Manajer Diklat',
      icon: BookOpen,
      color: 'from-blue-600 to-indigo-800',
      badgeBg: 'bg-blue-500/20',
      badgeText: 'text-blue-400',
      scope: 'Pengelolaan operasional kelas, plotting instruktur, jadwal sesi, verifikasi SP2D, & evaluasi.',
      defaultIdentity: 'siti.aminah@lpkmsr.co.id',
      inputLabel: 'NIP / Email Manajer Pelatihan:',
      inputPlaceholder: 'siti.aminah@lpkmsr.co.id'
    },
    {
      code: 'instruktur',
      label: 'Master Trainer (BNSP L6)',
      shortLabel: 'Master Trainer',
      icon: GraduationCap,
      color: 'from-purple-600 to-indigo-900',
      badgeBg: 'bg-purple-500/20',
      badgeText: 'text-purple-400',
      scope: 'Delivery 14 Unit SKKNI, video pembelajaran, koreksi tugas CBT, input nilai & unduh PDF.',
      defaultIdentity: 'ms.rohendi@gmail.com',
      inputLabel: 'NIP / No. Register BNSP / Email Master Trainer:',
      inputPlaceholder: 'ms.rohendi@gmail.com'
    },
    {
      code: 'asesor',
      label: 'Asesor / Penguji BNSP',
      shortLabel: 'Asesor BNSP',
      icon: Award,
      color: 'from-emerald-600 to-teal-800',
      badgeBg: 'bg-emerald-500/20',
      badgeText: 'text-emerald-400',
      scope: 'Dashboard Asesi, verifikasi portofolio APL-01/02, form uji FR.IA, & TTD Berita Acara Pleno.',
      defaultIdentity: 'hendra.asesor@bnsp.go.id',
      inputLabel: 'No. Registrasi MET Asesor BNSP / Email:',
      inputPlaceholder: 'hendra.asesor@bnsp.go.id / MET.000.003829'
    },
    {
      code: 'peserta',
      label: 'Peserta ASN Pemkab',
      shortLabel: 'Peserta ASN',
      icon: Building2,
      color: 'from-cyan-600 to-blue-800',
      badgeBg: 'bg-cyan-500/20',
      badgeText: 'text-cyan-400',
      scope: 'Target minimal 20 JP/tahun, materi SPBE Pemkab, presensi GPS, CBT quiz, & e-sertifikat.',
      defaultIdentity: '197805152005011002',
      inputLabel: 'NIP (18 Digit Pegawai) / Email Diskominfo:',
      inputPlaceholder: '197805152005011002 / ahmad.hidayat@sumedangkab.go.id'
    },
    {
      code: 'peserta_umum',
      label: 'Peserta Umum / UMKM',
      shortLabel: 'Umum & UMKM',
      icon: ShoppingBag,
      color: 'from-amber-600 to-orange-800',
      badgeBg: 'bg-orange-500/20',
      badgeText: 'text-orange-400',
      scope: 'Pelatihan Vokasi, Digital Marketing UMKM, kasir QRIS, keterampilan kerja & sertifikat.',
      defaultIdentity: 'budi.umkm@gmail.com',
      inputLabel: 'NIK (Nomor KTP), Email, atau No. WhatsApp:',
      inputPlaceholder: 'budi.umkm@gmail.com / 3211011508920003'
    },
    {
      code: 'executive',
      label: 'Executive Dashboard & ROTI',
      shortLabel: 'Executive & ROTI',
      icon: TrendingUp,
      color: 'from-slate-700 to-slate-900',
      badgeBg: 'bg-rose-500/20',
      badgeText: 'text-rose-400',
      scope: 'Executive Dashboard pimpinan, analisis Jack Phillips ROTI Level 6, & rekapitulasi SP2D.',
      defaultIdentity: 'herman.suryatman@sumedangkab.go.id',
      inputLabel: 'NIP Kepala SKPD / Pimpinan Daerah / Email:',
      inputPlaceholder: 'herman.suryatman@sumedangkab.go.id'
    }
  ];

  const currentRoleCfg = rolesList.find((r) => r.code === activeRole) || rolesList[5];

  const handleRoleSelect = (code: RoleType) => {
    setActiveRole(code);
    setErrorMessage('');
    const target = rolesList.find((r) => r.code === code);
    if (target) {
      setIdentityInput(target.defaultIdentity);
    }
  };

  const handleSubmitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    const searchStr = identityInput.trim().toLowerCase();
    if (!searchStr) {
      setErrorMessage('Silakan masukkan NIP, NIK, No. HP, atau Email Anda.');
      return;
    }

    // Match in available users
    const matchedUser = availableUsers.find((u) => {
      const matchRole = u.role === activeRole;
      const matchEmail = u.email.toLowerCase() === searchStr;
      const matchNip = u.nip && u.nip.toLowerCase() === searchStr;
      const matchNik = u.nik && u.nik.toLowerCase() === searchStr;
      const matchPhone = u.phone && u.phone.includes(searchStr);
      return (matchEmail || matchNip || matchNik || matchPhone) && (matchRole || true);
    });

    if (matchedUser) {
      onLogin(matchedUser);
    } else {
      // Find fallback user by active role or create safe guest
      const fallbackByRole = availableUsers.find((u) => u.role === activeRole);
      if (fallbackByRole) {
        onLogin(fallbackByRole);
      } else {
        const guestUser: User = {
          id: `U-GUEST-${Date.now()}`,
          name: searchStr.includes('@') ? searchStr.split('@')[0] : `Pengguna ${currentRoleCfg.label}`,
          email: searchStr.includes('@') ? searchStr : `${searchStr}@msr-learning.id`,
          phone: '081234567890',
          nik: searchStr.length === 16 ? searchStr : '321101980010002',
          nip: searchStr.length === 18 ? searchStr : undefined,
          userCategory:
            activeRole === 'peserta'
              ? 'ASN / PNS'
              : activeRole === 'admin'
              ? 'Admin'
              : activeRole === 'instruktur'
              ? 'Instruktur / Trainer'
              : activeRole === 'asesor'
              ? 'Asesor / Penguji'
              : 'Masyarakat Umum',
          role: activeRole,
          skpd: activeRole === 'peserta' ? 'Instansi Pemkab Sumedang' : 'Peserta LPK MSR',
          status: 'Aktif',
          createdAt: new Date().toISOString().split('T')[0]
        };
        onLogin(guestUser);
      }
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName) {
      setErrorMessage('Mohon lengkapi Nama Lengkap sesuai identitas resmi.');
      return;
    }

    let assignedRole: RoleType = 'peserta_umum';
    let assignedCategory: User['userCategory'] = 'Masyarakat Umum';
    let assignedSkpd = regSkpd;

    if (regSasaran === 'Pelatihan ASN') {
      assignedRole = 'peserta';
      assignedCategory = 'ASN / PNS';
      assignedSkpd = regSkpd ? `${regSkpd} - ${regJabatan || 'ASN Pemkab'}` : 'Instansi Pemkab Sumedang';
    } else if (regSasaran === 'Mahasiswa / Siswa') {
      assignedRole = 'peserta_umum';
      assignedCategory = 'Pencari Kerja';
      assignedSkpd = regSkpd ? `${regSkpd} (${regJabatan || 'Mahasiswa/Siswa'})` : 'Pencari Kerja / Mahasiswa';
    } else {
      assignedRole = 'peserta_umum';
      assignedCategory = 'UMKM / Wirausaha';
      assignedSkpd = regSkpd
        ? `${regSkpd}${regKecamatan ? ` - Kec. ${regKecamatan}` : ''}`
        : 'UMKM Mandiri Sumedang';
    }

    const newUser: User = {
      id: `U-NEW-${Date.now()}`,
      name: regName,
      email: regEmail || `${regNik || regNip || Date.now()}@msr-learning.id`,
      phone: regPhone || '081234567890',
      nik: regNik || (regSasaran !== 'Pelatihan ASN' ? '3211019900010008' : undefined),
      nip: regNip || (regSasaran === 'Pelatihan ASN' ? '198501012015011001' : undefined),
      userCategory: assignedCategory,
      role: assignedRole,
      skpd: assignedSkpd,
      status: 'Aktif',
      createdAt: new Date().toISOString().split('T')[0]
    };

    onLogin(newUser);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8 font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* BACKGROUND DECORATIVE ACCENTS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      {/* TOP BRANDING BAR */}
      <header className="relative z-10 max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 py-3 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
            <BrandLogo size="md" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-sm sm:text-base text-white tracking-tight">
                LPK MSR INDONESIA
              </h1>
              <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                BNSP 74312 2424 4 0231225
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Sistem Manajemen Pembelajaran (LMS) Vokasi & Pelatihan Berizin Resmi 5 KBLI
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {onBackToLanding && (
            <button
              onClick={onBackToLanding}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-500/50 text-slate-300 hover:text-amber-400 font-bold text-xs transition flex items-center gap-1.5 cursor-pointer"
            >
              <span>← Landing Page Website</span>
            </button>
          )}
          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="hidden sm:inline">RBAC Engine v2.6 Online</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER CONTENT */}
      <main className="relative z-10 max-w-7xl w-full mx-auto my-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: BRANDING & 7 ROLES MATRIX HIGHLIGHT */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-full text-xs font-semibold text-amber-400">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Batasan Hak Akses Sesuai 7 Peran LMS (RBAC)</span>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-2xl sm:text-3.5xl font-black text-white leading-tight tracking-tight">
              Pusat Pengembangan Kompetensi <span className="text-amber-400">Vokasi & Digital</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Akses materi pelatihan interaktif, kurikulum 14 Unit SKKNI No. 333/2020, ujian CBT online, sertifikasi BNSP, presensi GPS, dan bimbingan Master Trainer <strong>M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</strong>.
            </p>
          </div>

          {/* 7 ROLES OVERVIEW PANEL */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
              <span className="font-extrabold text-amber-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> 7 Peran Resmi LMS LPK MSR:
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Role-Based Access</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">1. Administrator System LMS</div>
                  <div className="text-[10px] text-slate-400">Akses penuh 22 modul sistem, pengguna, master data, keuangan & sistem.</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-2.5">
                <BookOpen className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">2. Manajer Pelatihan</div>
                  <div className="text-[10px] text-slate-400">Manajemen operasional kelas, jadwal, kurikulum KBLI, SP2D, & laporan.</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-2.5">
                <GraduationCap className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">3. Master Trainer (BNSP L6)</div>
                  <div className="text-[10px] text-slate-400">Delivery modul 14 Unit SKKNI, video pembelajaran, koreksi tugas CBT, & unduh PDF.</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-2.5">
                <Award className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">4. Asesor / Penguji BNSP</div>
                  <div className="text-[10px] text-slate-400">Dashboard Asesi, verifikasi portofolio APL-01/02, uji observasi, & Berita Acara.</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">5. Peserta ASN Pemkab</div>
                  <div className="text-[10px] text-slate-400">Target 20 JP/tahun, materi SPBE Pemkab, presensi GPS, & e-sertifikat.</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-2.5">
                <ShoppingBag className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">6. Peserta Umum / UMKM</div>
                  <div className="text-[10px] text-slate-400">Pelatihan digital marketing, e-commerce, kasir QRIS, & keterampilan vokasi.</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-2.5">
                <TrendingUp className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">7. Executive Dashboard & ROTI</div>
                  <div className="text-[10px] text-slate-400">Dashboard pimpinan daerah, analisis Jack Phillips ROTI Level 6, & rekap SP2D.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LOGIN & REGISTRATION CARD */}
        <div className="lg:col-span-7">
          <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden backdrop-blur-md">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-blue-500 to-emerald-500" />
            
            {!isRegistering ? (
              <>
                {/* LOGIN HEADER */}
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" /> PORTAL MASUK APLIKASI LMS
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white">Masuk ke Akun Pelatihan Anda</h3>
                  <p className="text-xs text-slate-400">
                    Pilih kategori peran Anda dari 7 Hak Akses Resmi LMS LPK MSR:
                  </p>
                </div>

                {/* 7 ROLES SELECTOR TABS (ADAPTED FROM SCREENSHOT) */}
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-slate-300 flex items-center justify-between">
                    <span>Pilih Peran LMS (7 Peran RBAC):</span>
                    <span className="text-amber-400 font-mono text-[10px]">
                      {currentRoleCfg.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 bg-slate-950 rounded-2xl border border-slate-800 text-[11px] font-bold">
                    {rolesList.map((r) => {
                      const Icon = r.icon;
                      const isSelected = activeRole === r.code;
                      return (
                        <button
                          key={r.code}
                          type="button"
                          onClick={() => handleRoleSelect(r.code)}
                          className={`py-2 px-2 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer text-center ${
                            isSelected
                              ? 'bg-amber-500 text-slate-950 shadow-md font-black ring-1 ring-amber-300'
                              : 'text-slate-400 hover:text-white hover:bg-slate-900'
                          }`}
                          title={`${r.label}: ${r.scope}`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{r.shortLabel}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* ACTIVE ROLE SCOPE BANNER */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-2.5 text-xs">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${currentRoleCfg.badgeBg} ${currentRoleCfg.badgeText}`}>
                      {currentRoleCfg.label}
                    </span>
                    <span className="text-[11px] text-slate-400 leading-snug">
                      {currentRoleCfg.scope}
                    </span>
                  </div>
                </div>

                {errorMessage && (
                  <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold">
                    {errorMessage}
                  </div>
                )}

                {/* FORM INPUTS */}
                <form onSubmit={handleSubmitLogin} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">
                      {currentRoleCfg.inputLabel}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        {activeRole === 'peserta_umum' ? (
                          <Mail className="w-4 h-4" />
                        ) : activeRole === 'peserta' ? (
                          <Building2 className="w-4 h-4" />
                        ) : activeRole === 'instruktur' ? (
                          <GraduationCap className="w-4 h-4" />
                        ) : activeRole === 'asesor' ? (
                          <Award className="w-4 h-4" />
                        ) : activeRole === 'executive' ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : activeRole === 'manajer_pelatihan' ? (
                          <BookOpen className="w-4 h-4" />
                        ) : (
                          <ShieldCheck className="w-4 h-4" />
                        )}
                      </div>
                      <input
                        type="text"
                        value={identityInput}
                        onChange={(e) => setIdentityInput(e.target.value)}
                        placeholder={currentRoleCfg.inputPlaceholder}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-3.5 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-slate-300 font-bold">Kata Sandi (Password):</label>
                      <button
                        type="button"
                        onClick={() => alert('Petunjuk reset kata sandi telah dikirimkan ke kontak WhatsApp/Email yang terdaftar.')}
                        className="text-amber-400 hover:underline text-[11px] cursor-pointer"
                      >
                        Lupa Sandi?
                      </button>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3 rounded-xl text-xs transition shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 mt-2 cursor-pointer"
                  >
                    <span>Masuk Aplikasi LPK MSR INDONESIA ({currentRoleCfg.shortLabel})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* QUICK LOGIN 7 PERAN LMS (1-CLICK ACCESS) */}
                <div className="pt-4 border-t border-slate-800 space-y-2.5">
                  <div className="text-[11px] font-bold text-slate-400 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-white">
                      ⚡ Quick Login (Pilih Akun Demo 7 Role):
                    </span>
                    <span className="text-amber-400 font-mono text-[10px]">1-Click Access</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    {/* 1. UMKM */}
                    <button
                      type="button"
                      onClick={() => {
                        const u = availableUsers.find((x) => x.role === 'peserta_umum') || availableUsers[1];
                        onLogin(u);
                      }}
                      className={`p-2.5 rounded-xl bg-slate-950 border transition flex items-center gap-2 text-left group cursor-pointer ${
                        activeRole === 'peserta_umum' ? 'border-amber-500/70 bg-amber-950/20' : 'border-slate-800 hover:border-amber-400'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">
                        ☕
                      </div>
                      <div className="truncate min-w-0">
                        <div className="font-extrabold text-white group-hover:text-amber-400 truncate">
                          Budi Santoso (UMKM Kopi)
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">Peserta Umum / UMKM</div>
                      </div>
                    </button>

                    {/* 2. ASN */}
                    <button
                      type="button"
                      onClick={() => {
                        const u =
                          availableUsers.find((x) => x.role === 'peserta' && x.userCategory === 'ASN / PNS') ||
                          availableUsers[3];
                        onLogin(u);
                      }}
                      className={`p-2.5 rounded-xl bg-slate-950 border transition flex items-center gap-2 text-left group cursor-pointer ${
                        activeRole === 'peserta' ? 'border-cyan-500/70 bg-cyan-950/20' : 'border-slate-800 hover:border-cyan-400'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center shrink-0">
                        🏛️
                      </div>
                      <div className="truncate min-w-0">
                        <div className="font-extrabold text-white group-hover:text-cyan-400 truncate">
                          Drs. Ahmad Hidayat
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">Peserta ASN Pemkab (20 JP)</div>
                      </div>
                    </button>

                    {/* 3. MASTER TRAINER */}
                    <button
                      type="button"
                      onClick={() => {
                        const u = availableUsers.find((x) => x.role === 'instruktur') || availableUsers[0];
                        onLogin(u);
                      }}
                      className={`p-2.5 rounded-xl bg-slate-950 border transition flex items-center gap-2 text-left group cursor-pointer ${
                        activeRole === 'instruktur' ? 'border-purple-500/70 bg-purple-950/20' : 'border-slate-800 hover:border-purple-400'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 font-bold flex items-center justify-center shrink-0">
                        🎖️
                      </div>
                      <div className="truncate min-w-0">
                        <div className="font-extrabold text-white group-hover:text-purple-400 truncate">
                          M. Sanusi Rohendi, S.P, MM
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">Master Trainer (BNSP L6)</div>
                      </div>
                    </button>

                    {/* 4. ASESOR BNSP */}
                    <button
                      type="button"
                      onClick={() => {
                        const u = availableUsers.find((x) => x.role === 'asesor') || availableUsers[7];
                        onLogin(u);
                      }}
                      className={`p-2.5 rounded-xl bg-slate-950 border transition flex items-center gap-2 text-left group cursor-pointer ${
                        activeRole === 'asesor' ? 'border-emerald-500/70 bg-emerald-950/20' : 'border-slate-800 hover:border-emerald-400'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0">
                        ⚖️
                      </div>
                      <div className="truncate min-w-0">
                        <div className="font-extrabold text-white group-hover:text-emerald-400 truncate">
                          Hendra Gunawan, S.Kom, M.T.
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">Asesor / Penguji BNSP</div>
                      </div>
                    </button>

                    {/* 5. MANAJER PELATIHAN */}
                    <button
                      type="button"
                      onClick={() => {
                        const u = availableUsers.find((x) => x.role === 'manajer_pelatihan') || availableUsers[6];
                        onLogin(u);
                      }}
                      className={`p-2.5 rounded-xl bg-slate-950 border transition flex items-center gap-2 text-left group cursor-pointer ${
                        activeRole === 'manajer_pelatihan' ? 'border-blue-500/70 bg-blue-950/20' : 'border-slate-800 hover:border-blue-400'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 font-bold flex items-center justify-center shrink-0">
                        📋
                      </div>
                      <div className="truncate min-w-0">
                        <div className="font-extrabold text-white group-hover:text-blue-400 truncate">
                          Siti Aminah, S.Pd., M.M.
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">Manajer Pelatihan & SP2D</div>
                      </div>
                    </button>

                    {/* 6. ADMIN SYSTEM */}
                    <button
                      type="button"
                      onClick={() => {
                        const u = availableUsers.find((x) => x.role === 'admin') || availableUsers[5];
                        onLogin(u);
                      }}
                      className={`p-2.5 rounded-xl bg-slate-950 border transition flex items-center gap-2 text-left group cursor-pointer ${
                        activeRole === 'admin' ? 'border-amber-500/70 bg-amber-950/20' : 'border-slate-800 hover:border-amber-400'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">
                        ⚙️
                      </div>
                      <div className="truncate min-w-0">
                        <div className="font-extrabold text-white group-hover:text-amber-400 truncate">
                          Admin Sistem LMS
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">Administrator (22 Modul)</div>
                      </div>
                    </button>

                    {/* 7. EXECUTIVE DASHBOARD & ROTI */}
                    <button
                      type="button"
                      onClick={() => {
                        const u = availableUsers.find((x) => x.role === 'executive') || availableUsers[8];
                        onLogin(u);
                      }}
                      className={`p-2.5 rounded-xl bg-slate-950 border transition flex items-center gap-2 text-left group cursor-pointer sm:col-span-2 ${
                        activeRole === 'executive' ? 'border-rose-500/70 bg-rose-950/20' : 'border-slate-800 hover:border-rose-400'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 font-bold flex items-center justify-center shrink-0">
                        📊
                      </div>
                      <div className="truncate min-w-0">
                        <div className="font-extrabold text-white group-hover:text-rose-400 truncate">
                          Dr. H. Herman Suryatman, M.Si.
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          Executive Dashboard & ROTI Level 6 (Sekda / Bupati)
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* BOTTOM REGISTRATION LINK */}
                <div className="pt-2 text-center text-xs text-slate-400">
                  Belum punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => setIsRegistering(true)}
                    className="font-extrabold text-amber-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Daftar Akun Baru LMS LPK MSR
                  </button>
                </div>
              </>
            ) : (
              /* ================= PANEL DAFTAR AKUN BARU LMS LPK MSR ================= */
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> FORMULIR REGISTRASI RESMI
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-1">Daftar Akun Baru LMS LPK MSR</h3>
                    <p className="text-xs text-slate-400">
                      Pilih kategori peserta Anda: <strong>Pelatihan ASN</strong>, <strong>Mahasiswa / Siswa</strong>, atau <strong>Peserta Umum / UMKM</strong>.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsRegistering(false)}
                    className="text-xs text-slate-400 hover:text-white underline font-medium cursor-pointer"
                  >
                    Kembali ke Login
                  </button>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold">
                    {errorMessage}
                  </div>
                )}

                {/* PILIHAN 3 KATEGORI SASARAN PESERTA */}
                <div className="space-y-2">
                  <label className="block text-slate-300 font-bold text-xs">
                    Pilih Kategori Peserta Diklat:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    {/* KATEGORI 1: PELATIHAN ASN */}
                    <button
                      type="button"
                      onClick={() => setRegSasaran('Pelatihan ASN')}
                      className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${
                        regSasaran === 'Pelatihan ASN'
                          ? 'border-blue-500 bg-blue-950/40 text-white shadow-md'
                          : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <Building2 className={`w-4 h-4 ${regSasaran === 'Pelatihan ASN' ? 'text-blue-400' : 'text-slate-500'}`} />
                        {regSasaran === 'Pelatihan ASN' && <Check className="w-3.5 h-3.5 text-blue-400" />}
                      </div>
                      <div>
                        <div className="font-extrabold text-[11px] text-white">Pelatihan ASN</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">PNS, PPPK & Pejabat Pemkab (Target 20 JP)</div>
                      </div>
                    </button>

                    {/* KATEGORI 2: MAHASISWA / SISWA */}
                    <button
                      type="button"
                      onClick={() => setRegSasaran('Mahasiswa / Siswa')}
                      className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${
                        regSasaran === 'Mahasiswa / Siswa'
                          ? 'border-emerald-500 bg-emerald-950/40 text-white shadow-md'
                          : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <GraduationCap className={`w-4 h-4 ${regSasaran === 'Mahasiswa / Siswa' ? 'text-emerald-400' : 'text-slate-500'}`} />
                        {regSasaran === 'Mahasiswa / Siswa' && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <div>
                        <div className="font-extrabold text-[11px] text-white">Mahasiswa / Siswa</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Siswa SMK, Mahasiswa PT & Pencari Kerja</div>
                      </div>
                    </button>

                    {/* KATEGORI 3: PESERTA UMUM / UMKM */}
                    <button
                      type="button"
                      onClick={() => setRegSasaran('Peserta Umum / UMKM')}
                      className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between cursor-pointer ${
                        regSasaran === 'Peserta Umum / UMKM'
                          ? 'border-amber-500 bg-amber-950/40 text-white shadow-md'
                          : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <ShoppingBag className={`w-4 h-4 ${regSasaran === 'Peserta Umum / UMKM' ? 'text-amber-400' : 'text-slate-500'}`} />
                        {regSasaran === 'Peserta Umum / UMKM' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                      </div>
                      <div>
                        <div className="font-extrabold text-[11px] text-white">Peserta Umum / UMKM</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Wirausaha, Pedagang, & Komunitas Bisnis</div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* FORM INPUT SESUAI KATEGORI YANG DIPILIH */}
                <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">
                      Nama Lengkap (Sesuai Identitas Resmi KTP/SK):
                    </label>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder={
                        regSasaran === 'Pelatihan ASN'
                          ? 'Contoh: Drs. Ahmad Hidayat, M.Si.'
                          : regSasaran === 'Mahasiswa / Siswa'
                          ? 'Contoh: Ani Suryani'
                          : 'Contoh: Budi Santoso'
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  {/* CONDITIONAL FIELDS BASED ON KATEGORI */}
                  {regSasaran === 'Pelatihan ASN' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-bold mb-1">
                          NIP (18 Digit Pegawai Negeri):
                        </label>
                        <input
                          type="text"
                          maxLength={18}
                          required
                          value={regNip}
                          onChange={(e) => setRegNip(e.target.value)}
                          placeholder="197805152005011002"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-bold mb-1">
                          Instansi / SKPD / OPD Pemkab:
                        </label>
                        <input
                          type="text"
                          required
                          value={regSkpd}
                          onChange={(e) => setRegSkpd(e.target.value)}
                          placeholder="Contoh: Diskominfo / Bappeda / Inspektorat"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                      </div>
                    </div>
                  )}

                  {regSasaran === 'Mahasiswa / Siswa' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-bold mb-1">
                          NIK / NISN / NIM:
                        </label>
                        <input
                          type="text"
                          value={regNik}
                          onChange={(e) => setRegNik(e.target.value)}
                          placeholder="Nomor Induk Mahasiswa/Siswa"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono outline-none focus:ring-2 focus:ring-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-bold mb-1">
                          Nama Kampus / Sekolah / Institusi:
                        </label>
                        <input
                          type="text"
                          required
                          value={regSkpd}
                          onChange={(e) => setRegSkpd(e.target.value)}
                          placeholder="Contoh: Universitas Padjadjaran / SMKN 1"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none focus:ring-2 focus:ring-emerald-500/50"
                        />
                      </div>
                    </div>
                  )}

                  {regSasaran === 'Peserta Umum / UMKM' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-300 font-bold mb-1">
                          NIK (16 Digit KTP):
                        </label>
                        <input
                          type="text"
                          maxLength={16}
                          required
                          value={regNik}
                          onChange={(e) => setRegNik(e.target.value)}
                          placeholder="321101..."
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 font-bold mb-1">
                          Nama Usaha UMKM / Jenis Produk:
                        </label>
                        <input
                          type="text"
                          required
                          value={regSkpd}
                          onChange={(e) => setRegSkpd(e.target.value)}
                          placeholder="Contoh: UMKM Kopi Manglayang / Batik"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none focus:ring-2 focus:ring-amber-500/50"
                        />
                      </div>
                    </div>
                  )}

                  {/* KONTAK & KREDENSIAL */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 font-bold mb-1">
                        No. WhatsApp Aktif (Untuk Notifikasi Modul):
                      </label>
                      <input
                        type="text"
                        required
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="081234567890"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono outline-none focus:ring-2 focus:ring-amber-500/50"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 font-bold mb-1">
                        Alamat Email Resmi:
                      </label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="email@domain.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white outline-none focus:ring-2 focus:ring-amber-500/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1">
                      Buat Kata Sandi Akun LMS:
                    </label>
                    <input
                      type="password"
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Minimal 6 karakter"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>Role yang Akan Diaktivasi:</span>
                    <span className="font-extrabold text-amber-400 font-mono">
                      {regSasaran === 'Pelatihan ASN' ? 'Peserta ASN Pemkab' : 'Peserta Umum / UMKM'}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-3 rounded-xl text-xs transition shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 mt-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Daftar & Langsung Masuk LMS ({regSasaran})</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* FOOTER INFO */}
      <footer className="relative z-10 max-w-7xl w-full mx-auto text-center text-xs text-slate-500 pt-6 border-t border-slate-800/80">
        <p>
          © 2026 LPK MSR INDONESIA. Terakreditasi BNSP RI & Terintegrasi SPBE Sumedang. 5 Izin KBLI Resmi: 85500, 78300, 62090, 78425, 62021.
        </p>
      </footer>
    </div>
  );
};
