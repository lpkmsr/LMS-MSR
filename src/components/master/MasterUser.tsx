import React, { useState, useEffect } from 'react';
import {
  User,
  Peserta,
  Instruktur,
  RoleType,
  Kelas,
  Jadwal,
  NilaiPeserta,
  Sertifikat,
  KehadiranRecord,
  Invoice
} from '../../types';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  UserCheck,
  Sparkles,
  Filter,
  Activity,
  Server,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
  Building2,
  ArrowRight,
  UserCog,
  Copy,
  Check,
  Users,
  Award,
  FileSpreadsheet,
  RefreshCw,
  Cloud,
  HardDrive,
  Database,
  Briefcase,
  MapPin,
  Clock,
  Layers,
  ChevronRight,
  AlertCircle,
  GraduationCap,
  Star,
  BookOpen
} from 'lucide-react';
import { PesertaModal } from './PesertaModal';
import {
  exportCertifiedParticipantsPdf,
  mapPesertasToExportItems
} from '../../utils/participantPdfExport';
import {
  syncCompleteLmsDatabaseToGoogleSheets,
  getConnectedSpreadsheetInfo,
  saveConnectedSpreadsheetInfo,
  ConnectedSpreadsheetInfo,
  LmsDatabasePayload,
  signInWithGoogle,
  initGoogleAuth,
  getGoogleAccessToken
} from '../../services/googleWorkspaceService';

interface MasterUserProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  pesertas?: Peserta[];
  setPesertas?: React.Dispatch<React.SetStateAction<Peserta[]>>;
  instrukturs?: Instruktur[];
  setInstrukturs?: React.Dispatch<React.SetStateAction<Instruktur[]>>;
  searchQuery: string;
  onNavigateTab?: (tab: any) => void;
  currentUser?: User | null;
  setCurrentUser?: (user: User) => void;
  activeRole?: RoleType;
  setActiveRole?: (role: RoleType) => void;
  defaultSubTab?: 'all' | 'peserta' | 'staff' | 'instruktur' | 'backend';
  // Additional datasets for full backend Google Sheets sync
  kelases?: Kelas[];
  jadwals?: Jadwal[];
  nilais?: NilaiPeserta[];
  sertifikats?: Sertifikat[];
  kehadirans?: KehadiranRecord[];
  invoices?: Invoice[];
}

export const MasterUser: React.FC<MasterUserProps> = ({
  users,
  setUsers,
  pesertas = [],
  setPesertas,
  instrukturs = [],
  setInstrukturs,
  searchQuery,
  onNavigateTab,
  currentUser,
  setCurrentUser,
  activeRole = 'admin',
  setActiveRole,
  defaultSubTab = 'all',
  kelases = [],
  jadwals = [],
  nilais = [],
  sertifikats = [],
  kehadirans = [],
  invoices = []
}) => {
  // Primary Subtab: 'all' | 'peserta' | 'staff' | 'instruktur' | 'backend'
  const [subTab, setSubTab] = useState<'all' | 'peserta' | 'staff' | 'instruktur' | 'backend'>(defaultSubTab);

  // Filters for Staff / Users
  const [filterStaffCategory, setFilterStaffCategory] = useState<string>('all');

  // Filters for Peserta
  const [selectedKategoriPeserta, setSelectedKategoriPeserta] = useState<string>('all');

  // Modals for Staff & Peserta
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [isPesertaModalOpen, setIsPesertaModalOpen] = useState(false);
  const [editingPeserta, setEditingPeserta] = useState<Peserta | null>(null);

  // Modal for Instruktur / Trainer
  const [isInstrukturModalOpen, setIsInstrukturModalOpen] = useState(false);
  const [editingInstruktur, setEditingInstruktur] = useState<Instruktur | null>(null);
  const [instrukturFormData, setInstrukturFormData] = useState<{
    name: string;
    title: string;
    nip: string;
    expertiseText: string;
    certification: string;
    phone: string;
    email: string;
    rating: number;
    totalClasses: number;
    status: 'Aktif' | 'Cuti';
  }>({
    name: '',
    title: 'Master Trainer BNSP Level 6',
    nip: '',
    expertiseText: 'Metodologi Pelatihan, Training of Trainer, Evaluasi Diklat',
    certification: 'BNSP Master Trainer Level 6 / Reg. MET.000.003829 / 74312 2424 4 0231225',
    phone: '',
    email: '',
    rating: 4.9,
    totalClasses: 12,
    status: 'Aktif'
  });

  // Clipboard & Toast
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<{ text: string; isError?: boolean } | null>(null);

  // Google Sheets Backend State
  const [connectedSheet, setConnectedSheet] = useState<ConnectedSpreadsheetInfo | null>(null);
  const [isSyncingBackend, setIsSyncingBackend] = useState(false);
  const [manualSheetId, setManualSheetId] = useState('');
  const [syncStatusNote, setSyncStatusNote] = useState<string | null>(null);

  // Form states for System Staff
  const [staffFormData, setStaffFormData] = useState<{
    name: string;
    email: string;
    phone: string;
    nip: string;
    nik: string;
    userCategory: string;
    role: RoleType;
    skpd: string;
    status: 'Aktif' | 'Non-Aktif' | 'Pending';
  }>({
    name: '',
    email: '',
    phone: '',
    nip: '',
    nik: '',
    userCategory: 'Peserta ASN / PNS',
    role: 'peserta',
    skpd: '',
    status: 'Aktif'
  });

  // Load existing connected sheet info from storage
  useEffect(() => {
    const info = getConnectedSpreadsheetInfo();
    if (info) {
      setConnectedSheet(info);
      setManualSheetId(info.id);
    }
  }, []);

  // Update subTab if defaultSubTab prop changes
  useEffect(() => {
    if (defaultSubTab) {
      setSubTab(defaultSubTab);
    }
  }, [defaultSubTab]);

  const showToast = (msg: string, isError = false) => {
    setToastMessage({ text: msg, isError });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    showToast(`Tersalin ke clipboard: ${text}`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // ----------------------------------------------------
  // GOOGLE SHEETS LIVE SYNC ENGINE
  // ----------------------------------------------------
  const handleSyncToGoogleSheets = async () => {
    setIsSyncingBackend(true);
    setSyncStatusNote('Mempersiapkan data dan memverifikasi token Google OAuth...');

    try {
      let token: string | null = getGoogleAccessToken();

      // If no token in memory, trigger Google Sign-In popup
      if (!token) {
        setSyncStatusNote('Membuka autentikasi Google Workspace...');
        const authRes = await signInWithGoogle();
        if (authRes?.accessToken) {
          token = authRes.accessToken;
        }
      }

      if (!token) {
        throw new Error('Gagal mendapatkan izin akses Google. Silakan coba lagi.');
      }

      setSyncStatusNote('Menulis 8 lembar kerja database ke Google Sheets (Keterangan, Pengguna/Peserta, Kelas, Jadwal, Nilai, Sertifikat, Presensi, Transaksi)...');

      const payload: LmsDatabasePayload = {
        users,
        pesertas,
        kelases,
        jadwals,
        nilais,
        sertifikats,
        kehadirans,
        invoices
      };

      const result = await syncCompleteLmsDatabaseToGoogleSheets(
        token,
        payload,
        connectedSheet?.id || manualSheetId.trim() || undefined
      );

      setConnectedSheet(result);
      saveConnectedSpreadsheetInfo(result);
      setManualSheetId(result.id);
      setSyncStatusNote(null);
      showToast(`Sukses! Database LMS berhasil disinkronkan ke Google Sheets "${result.title}"`);
    } catch (err: any) {
      console.error('Google Sheets Sync Error:', err);
      setSyncStatusNote(null);
      showToast(err.message || 'Gagal menyinkronkan data ke Google Sheets.', true);
    } finally {
      setIsSyncingBackend(false);
    }
  };

  // Find 3 Institutional Accounts
  const monevAccount = users.find(
    (u) =>
      u.id === 'U10' ||
      u.userCategory?.toLowerCase().includes('monev') ||
      u.email.includes('monev@')
  );

  const adminAccount = users.find(
    (u) =>
      u.id === 'U11' ||
      u.name.includes('Bambang') ||
      u.email.includes('admin.lms@')
  );

  const financeAccount = users.find(
    (u) =>
      u.id === 'U12' ||
      u.userCategory?.toLowerCase().includes('keuangan') ||
      u.email.includes('keuangan@')
  );

  // Filtered Users (Staff & System Accounts)
  const filteredUsers = users.filter((u) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.nip && u.nip.includes(q)) ||
      (u.nik && u.nik.includes(q)) ||
      (u.skpd && u.skpd.toLowerCase().includes(q)) ||
      (u.userCategory && u.userCategory.toLowerCase().includes(q));

    if (!matchesSearch) return false;

    if (filterStaffCategory === 'all') return true;
    if (filterStaffCategory === 'monev') {
      return (
        u.id === 'U10' ||
        u.userCategory === 'Divisi Monitoring & Evaluasi Diklat' ||
        u.role === 'divisi_monev' ||
        u.role === 'manajer_pelatihan' ||
        u.email.includes('monev')
      );
    }
    if (filterStaffCategory === 'admin_lpks') {
      return (
        u.id === 'U11' ||
        u.userCategory === 'Administrator LPK MSR' ||
        (u.role === 'admin' && !u.userCategory?.includes('Keuangan'))
      );
    }
    if (filterStaffCategory === 'keuangan') {
      return (
        u.id === 'U12' ||
        u.userCategory === 'Divisi Keuangan LPK MSR' ||
        u.role === 'divisi_keuangan' ||
        u.email.includes('keuangan') ||
        u.skpd?.toLowerCase().includes('keuangan')
      );
    }
    if (filterStaffCategory === 'instruktur') return u.role === 'instruktur';
    if (filterStaffCategory === 'asesor') return u.role === 'asesor';
    if (filterStaffCategory === 'peserta') return u.role === 'peserta' || u.role === 'peserta_umum';
    return u.role === filterStaffCategory || u.userCategory === filterStaffCategory;
  });

  // Filtered Peserta LMS
  const filteredPesertas = pesertas.filter((p) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(q) ||
      (p.nip && p.nip.includes(q)) ||
      (p.nik && p.nik.includes(q)) ||
      (p.skpd && p.skpd.toLowerCase().includes(q)) ||
      (p.kecamatan && p.kecamatan.toLowerCase().includes(q)) ||
      (p.jabatan && p.jabatan.toLowerCase().includes(q));

    if (!matchesSearch) return false;

    if (selectedKategoriPeserta === 'all') return true;
    if (selectedKategoriPeserta === 'UMKM') return p.kategoriPeserta === 'UMKM / Wirausaha';
    if (selectedKategoriPeserta === 'ASN') return p.kategoriPeserta === 'ASN / PNS';
    if (selectedKategoriPeserta === 'VOKASI') return p.kategoriPeserta === 'Pencari Kerja';
    if (selectedKategoriPeserta === 'UMUM') return p.kategoriPeserta === 'Masyarakat Umum' || !p.kategoriPeserta;
    return true;
  });

  // Filtered Instruktur
  const filteredInstrukturs = instrukturs.filter((ins) => {
    const q = searchQuery.toLowerCase();
    return (
      ins.name.toLowerCase().includes(q) ||
      ins.title.toLowerCase().includes(q) ||
      (ins.nip && ins.nip.includes(q)) ||
      ins.certification.toLowerCase().includes(q) ||
      ins.expertise.some((e) => e.toLowerCase().includes(q))
    );
  });

  // Handlers for Staff
  const handleOpenAddStaff = (presetCategory?: string) => {
    setEditingUser(null);
    let defaultRole: RoleType = 'peserta';
    let defaultSkpd = '';
    const category = presetCategory || 'Divisi Monitoring & Evaluasi Diklat';

    if (category === 'Divisi Monitoring & Evaluasi Diklat') {
      defaultRole = 'divisi_monev';
      defaultSkpd = 'Divisi Penjaminan Mutu & Monitoring Evaluasi LPK MSR';
    } else if (category === 'Administrator LPK MSR') {
      defaultRole = 'admin';
      defaultSkpd = 'Divisi Tata Kelola IT & Administrator LPK MSR';
    } else if (category === 'Divisi Keuangan LPK MSR') {
      defaultRole = 'divisi_keuangan';
      defaultSkpd = 'Divisi Keuangan, Akuntansi & SP2D e-Katalog LPK MSR';
    } else if (category === 'Instruktur / Trainer') {
      defaultRole = 'instruktur';
      defaultSkpd = 'LPK MSR / Master Trainer BNSP Level 6';
    } else if (category === 'Asesor / Penguji') {
      defaultRole = 'asesor';
      defaultSkpd = 'LSP P1 / Asesor Metodologi BNSP';
    }

    setStaffFormData({
      name: '',
      email: '',
      phone: '',
      nip: '',
      nik: '',
      userCategory: category,
      role: defaultRole,
      skpd: defaultSkpd,
      status: 'Aktif'
    });
    setIsStaffModalOpen(true);
  };

  const handleOpenEditStaff = (user: User) => {
    setEditingUser(user);
    setStaffFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      nip: user.nip || '',
      nik: user.nik || '',
      userCategory: user.userCategory || 'Pengguna System',
      role: user.role,
      skpd: user.skpd || '',
      status: user.status
    });
    setIsStaffModalOpen(true);
  };

  const handleDeleteStaff = (id: string, name: string) => {
    if (id === 'U10' || id === 'U11' || id === 'U12' || id === 'U1' || id === 'U6') {
      alert(`Akun penting "${name}" (${id}) merupakan akun inti institusi LPK MSR dan dilindungi dari penghapusan.`);
      return;
    }
    if (confirm(`Apakah Anda yakin ingin menghapus akun "${name}" (${id}) dari Master Pengguna System?`)) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      showToast(`User ${name} berhasil dihapus.`);
    }
  };

  const handleSwitchAccount = (user: User) => {
    if (setCurrentUser) {
      setCurrentUser(user);
    }
    if (setActiveRole) {
      setActiveRole(user.role);
    }
    showToast(`Beralih login aktif ke: ${user.name} (${user.role.toUpperCase()})`);
  };

  const handleStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? { ...u, ...staffFormData } : u))
      );
      showToast(`Perubahan data akun "${staffFormData.name}" berhasil disimpan.`);
    } else {
      const newUser: User = {
        id: `U-${Date.now()}`,
        ...staffFormData,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setUsers((prev) => [newUser, ...prev]);
      showToast(`Akun pengguna baru "${staffFormData.name}" berhasil ditambahkan.`);
    }
    setIsStaffModalOpen(false);
  };

  // Handlers for Peserta
  const handleOpenAddPeserta = () => {
    setEditingPeserta(null);
    setIsPesertaModalOpen(true);
  };

  const handleOpenEditPeserta = (peserta: Peserta) => {
    setEditingPeserta(peserta);
    setIsPesertaModalOpen(true);
  };

  const handleSavePeserta = (savedPeserta: Peserta) => {
    if (!setPesertas) return;

    if (editingPeserta) {
      setPesertas((prev) =>
        prev.map((p) => (p.id === savedPeserta.id ? savedPeserta : p))
      );
      showToast(`Data peserta "${savedPeserta.name}" berhasil diperbarui!`);
    } else {
      setPesertas((prev) => [savedPeserta, ...prev]);
      showToast(`Peserta baru "${savedPeserta.name}" berhasil didaftarkan ke LMS!`);
    }
  };

  const handleDeletePeserta = (id: string) => {
    if (!setPesertas) return;
    const target = pesertas.find((p) => p.id === id);
    if (!target) return;

    if (window.confirm(`Yakin ingin menghapus peserta "${target.name}" dari sistem LMS?`)) {
      setPesertas((prev) => prev.filter((p) => p.id !== id));
      showToast(`Peserta "${target.name}" telah dihapus.`);
    }
  };

  const handleExportPdf = () => {
    const items = mapPesertasToExportItems(filteredPesertas);
    exportCertifiedParticipantsPdf(items, {
      title: 'MASTER DATA PESERTA PELATIHAN & REKAP KELULUSAN',
      subtitle: `LPK Mandiri Sukses Reputasi — Total ${items.length} Peserta Terdata`,
      filterProgram: 'Semua Kategori (Masyarakat Umum, UMKM & ASN Pemkab)'
    });
    showToast(`Data ${items.length} peserta berhasil diekspor ke PDF!`);
  };

  // Handlers for Instruktur
  const handleOpenAddInstruktur = () => {
    setEditingInstruktur(null);
    setInstrukturFormData({
      name: '',
      title: 'Master Trainer BNSP Level 6',
      nip: '',
      expertiseText: 'Metodologi Pelatihan, SPBE & Tata Kelola, Desain Silabus',
      certification: 'BNSP Master Trainer Level 6',
      phone: '',
      email: '',
      rating: 4.9,
      totalClasses: 8,
      status: 'Aktif'
    });
    setIsInstrukturModalOpen(true);
  };

  const handleOpenEditInstruktur = (ins: Instruktur) => {
    setEditingInstruktur(ins);
    setInstrukturFormData({
      name: ins.name,
      title: ins.title,
      nip: ins.nip || '',
      expertiseText: ins.expertise.join(', '),
      certification: ins.certification,
      phone: ins.phone,
      email: ins.email,
      rating: ins.rating,
      totalClasses: ins.totalClasses,
      status: ins.status
    });
    setIsInstrukturModalOpen(true);
  };

  const handleSaveInstruktur = (e: React.FormEvent) => {
    e.preventDefault();
    if (!setInstrukturs) return;

    const expertiseArray = instrukturFormData.expertiseText
      .split(',')
      .map((e) => e.trim())
      .filter(Boolean);

    if (editingInstruktur) {
      const updated: Instruktur = {
        ...editingInstruktur,
        name: instrukturFormData.name,
        title: instrukturFormData.title,
        nip: instrukturFormData.nip || undefined,
        expertise: expertiseArray,
        certification: instrukturFormData.certification,
        phone: instrukturFormData.phone,
        email: instrukturFormData.email,
        rating: instrukturFormData.rating,
        totalClasses: instrukturFormData.totalClasses,
        status: instrukturFormData.status
      };
      setInstrukturs((prev) =>
        prev.map((i) => (i.id === editingInstruktur.id ? updated : i))
      );
      showToast(`Data instruktur "${instrukturFormData.name}" berhasil diperbarui!`);
    } else {
      const newInstruktur: Instruktur = {
        id: `INS-${String(instrukturs.length + 1).padStart(2, '0')}`,
        name: instrukturFormData.name,
        title: instrukturFormData.title,
        nip: instrukturFormData.nip || undefined,
        expertise: expertiseArray,
        certification: instrukturFormData.certification,
        phone: instrukturFormData.phone,
        email: instrukturFormData.email,
        rating: instrukturFormData.rating || 5.0,
        totalClasses: instrukturFormData.totalClasses || 1,
        status: instrukturFormData.status
      };
      setInstrukturs((prev) => [...prev, newInstruktur]);
      showToast(`Instruktur baru "${instrukturFormData.name}" berhasil ditambahkan!`);
    }

    setIsInstrukturModalOpen(false);
  };

  const handleDeleteInstruktur = (id: string, name: string) => {
    if (id === 'INS-01' || name.toLowerCase().includes('sanusi rohendi')) {
      alert(`Lead Master Trainer "${name}" merupakan penanggung jawab utama lembaga dan dilindungi dari penghapusan.`);
      return;
    }
    if (window.confirm(`Yakin ingin menghapus instruktur "${name}" dari sistem?`)) {
      if (setInstrukturs) {
        setInstrukturs((prev) => prev.filter((i) => i.id !== id));
      }
      showToast(`Instruktur "${name}" telah dihapus.`);
    }
  };

  // Participant counts by category
  const countUmkm = pesertas.filter((p) => p.kategoriPeserta === 'UMKM / Wirausaha').length;
  const countAsn = pesertas.filter((p) => p.kategoriPeserta === 'ASN / PNS').length;
  const countVokasi = pesertas.filter((p) => p.kategoriPeserta === 'Pencari Kerja').length;
  const countUmum = pesertas.filter((p) => p.kategoriPeserta === 'Masyarakat Umum' || !p.kategoriPeserta).length;

  const totalAllEntities = users.length + pesertas.length + instrukturs.length;

  return (
    <div className="space-y-6">
      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div
          className={`fixed bottom-6 right-6 z-50 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs animate-fadeIn ${
            toastMessage.isError ? 'bg-red-950 border border-red-500' : 'bg-slate-900 border border-amber-500/60'
          }`}
        >
          {toastMessage.isError ? (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          <span className="font-semibold">{toastMessage.text}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              Master Data Terpadu
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
              Total {totalAllEntities} Entitas ({pesertas.length} Peserta + {users.length} Staf Sistem + {instrukturs.length} Trainer)
            </span>
            {connectedSheet && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                <Check className="w-3 h-3 text-emerald-500" /> Terkoneksi Google Sheets
              </span>
            )}
            {activeRole === 'manajer_pelatihan' && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30 px-2.5 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3 text-blue-500" /> Otorisasi Manajer Pelatihan Terbuka
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            Master Data: Pengguna System, Peserta LMS & Instruktur Trainer
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pusat tata kelola satu pintu untuk akun pengguna staf lembaga, peserta pelatihan (UMKM & ASN), instruktur/master trainer BNSP, serta sinkronisasi backend Google Sheets.
          </p>
        </div>

        {/* TOP ACTION BUTTONS */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleSyncToGoogleSheets}
            disabled={isSyncingBackend}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-extrabold text-xs px-3.5 py-2.5 rounded-xl transition shadow-md flex items-center gap-1.5 cursor-pointer"
            title="Sinkronkan seluruh database LMS ke Google Sheets Backend"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncingBackend ? 'animate-spin' : ''}`} />
            <span>{isSyncingBackend ? 'Menyinkronkan...' : '⚡ Sinkron Google Sheets'}</span>
          </button>

          <button
            onClick={handleExportPdf}
            className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition shadow flex items-center gap-1.5 cursor-pointer"
            title="Export Rekap Peserta ke PDF"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-red-400" />
            <span>Export PDF Peserta</span>
          </button>

          <button
            onClick={handleOpenAddInstruktur}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition shadow flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Trainer BNSP</span>
          </button>

          <button
            onClick={handleOpenAddPeserta}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition shadow flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Peserta LMS</span>
          </button>

          <button
            onClick={() => handleOpenAddStaff()}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs px-3.5 py-2.5 rounded-xl transition shadow flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ User System</span>
          </button>
        </div>
      </div>

      {/* SYNC NOTIFICATION BANNER */}
      {syncStatusNote && (
        <div className="bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200 p-3 rounded-2xl flex items-center gap-3 text-xs animate-pulse">
          <RefreshCw className="w-4 h-4 animate-spin text-amber-600 shrink-0" />
          <span>{syncStatusNote}</span>
        </div>
      )}

      {/* SUBPANEL NAVIGATION TABS */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-1 sm:gap-2 overflow-x-auto pb-0.5">
        <button
          onClick={() => setSubTab('all')}
          className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl transition cursor-pointer border-b-2 whitespace-nowrap ${
            subTab === 'all'
              ? 'border-amber-500 text-amber-600 dark:text-amber-400 bg-amber-500/5'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Semua Akun ({totalAllEntities})</span>
        </button>

        <button
          onClick={() => setSubTab('peserta')}
          className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl transition cursor-pointer border-b-2 whitespace-nowrap ${
            subTab === 'peserta'
              ? 'border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-500/5'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Peserta LMS ({pesertas.length})</span>
          <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded text-[10px] font-mono">
            UMKM & ASN
          </span>
        </button>

        <button
          onClick={() => setSubTab('staff')}
          className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl transition cursor-pointer border-b-2 whitespace-nowrap ${
            subTab === 'staff'
              ? 'border-purple-500 text-purple-600 dark:text-purple-400 bg-purple-500/5'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Pengguna System & Divisi ({users.length})</span>
          <span className="bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 px-1.5 py-0.5 rounded text-[10px] font-mono">
            Monev/Admin/Keu
          </span>
        </button>

        <button
          onClick={() => setSubTab('instruktur')}
          className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl transition cursor-pointer border-b-2 whitespace-nowrap ${
            subTab === 'instruktur'
              ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-500/5'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Instruktur & Trainer ({instrukturs.length})</span>
          <span className="bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-1.5 py-0.5 rounded text-[10px] font-mono">
            BNSP L6
          </span>
        </button>

        <button
          onClick={() => setSubTab('backend')}
          className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs rounded-t-xl transition cursor-pointer border-b-2 whitespace-nowrap ${
            subTab === 'backend'
              ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Koneksi Google Sheets Backend</span>
          {connectedSheet && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>}
        </button>
      </div>

      {/* ============================================================ */}
      {/* TAB 1: ALL ACCOUNTS (OVERVIEW & SUMMARY)                     */}
      {/* ============================================================ */}
      {subTab === 'all' && (
        <div className="space-y-6">
          {/* STATS OVERVIEW CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            <div
              onClick={() => setSubTab('peserta')}
              className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-blue-500/40 transition cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Peserta LMS</span>
                <span className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition">
                  <Users className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-2 font-mono">
                {pesertas.length} <span className="text-xs font-normal text-slate-400">Orang</span>
              </div>
              <div className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold mt-1">
                {countUmkm} UMKM • {countAsn} ASN
              </div>
            </div>

            <div
              onClick={() => setSubTab('staff')}
              className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-purple-500/40 transition cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Pengguna System</span>
                <span className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-2 font-mono">
                {users.length} <span className="text-xs font-normal text-slate-400">Akun</span>
              </div>
              <div className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold mt-1">
                3 Divisi Lembaga + Staf IT
              </div>
            </div>

            <div
              onClick={() => setSubTab('instruktur')}
              className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 transition cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Instruktur & Trainer</span>
                <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition">
                  <GraduationCap className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-2 font-mono">
                {instrukturs.length} <span className="text-xs font-normal text-slate-400">Trainer</span>
              </div>
              <div className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold mt-1">
                Master Trainer BNSP L6
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">E-Sertifikat Digital</span>
                <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Award className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white mt-2 font-mono">
                {sertifikats.length} <span className="text-xs font-normal text-slate-400">Terbit</span>
              </div>
              <div className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold mt-1">
                SKKNI & BNSP Terverifikasi
              </div>
            </div>

            <div
              onClick={() => setSubTab('backend')}
              className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-emerald-500/40 transition cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Google Sheets Backend</span>
                <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition">
                  <FileSpreadsheet className="w-4 h-4" />
                </span>
              </div>
              <div className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>{connectedSheet ? 'Tersambung' : 'Siap Sync'}</span>
              </div>
              <div className="text-[10px] text-slate-400 truncate mt-1">
                8 Lembar Kerja Terhubung
              </div>
            </div>
          </div>

          {/* COMBINED QUICK TABLE */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Daftar Keseluruhan Entitas Akun ({totalAllEntities})
                </h3>
                <p className="text-[11px] text-slate-500">
                  Data gabungan mencakup Peserta LMS (ASN & UMKM), Staf Divisi Internal, serta Tim Instruktur & Master Trainer BNSP
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setSubTab('peserta')}
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Peserta ({pesertas.length}) <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-slate-300">|</span>
                <button
                  onClick={() => setSubTab('staff')}
                  className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Staf ({users.length}) <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-slate-300">|</span>
                <button
                  onClick={() => setSubTab('instruktur')}
                  className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Trainer ({instrukturs.length}) <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Tipe Akun</th>
                    <th className="p-4">ID & Nama Lengkap</th>
                    <th className="p-4">Identitas (NIP / NIK)</th>
                    <th className="p-4">Kategori / Jabatan</th>
                    <th className="p-4">Instansi / Unit Kerja</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
                  {/* Top Instruktur BNSP */}
                  {filteredInstrukturs.slice(0, 4).map((ins) => (
                    <tr key={ins.id} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20 transition bg-indigo-50/10">
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          <GraduationCap className="w-3 h-3 text-indigo-500" /> Trainer BNSP
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-slate-900 dark:text-white">{ins.name}</div>
                        <div className="text-[10px] text-slate-400">{ins.email}</div>
                      </td>
                      <td className="p-4 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                        {ins.nip ? `NIP: ${ins.nip}` : '-'}
                      </td>
                      <td className="p-4 font-bold text-indigo-700 dark:text-indigo-300">
                        {ins.title}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400 truncate max-w-[180px]">
                        LPK MSR / Master Trainer BNSP
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                          {ins.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => {
                            setSubTab('instruktur');
                            handleOpenEditInstruktur(ins);
                          }}
                          className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer"
                        >
                          Kelola
                        </button>
                      </td>
                    </tr>
                  ))}

                  {/* Top 5 Peserta LMS */}
                  {filteredPesertas.slice(0, 5).map((p) => (
                    <tr key={p.id} className="hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition">
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                          <Users className="w-3 h-3 text-blue-500" /> Peserta LMS
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-slate-900 dark:text-white">{p.name}</div>
                        <div className="text-[10px] text-slate-400">{p.email || '-'}</div>
                      </td>
                      <td className="p-4 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                        {p.nik ? `NIK: ${p.nik}` : p.nip ? `NIP: ${p.nip}` : '-'}
                      </td>
                      <td className="p-4 font-bold text-slate-700 dark:text-slate-300">
                        {p.kategoriPeserta || 'Masyarakat Umum'}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400 truncate max-w-[180px]">
                        {p.skpd || '-'}
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => {
                            setSubTab('peserta');
                            handleOpenEditPeserta(p);
                          }}
                          className="text-[11px] font-bold text-blue-600 hover:underline cursor-pointer"
                        >
                          Kelola
                        </button>
                      </td>
                    </tr>
                  ))}

                  {/* Top 5 Staff Users */}
                  {filteredUsers.slice(0, 5).map((u) => (
                    <tr key={u.id} className="hover:bg-purple-50/30 dark:hover:bg-purple-950/20 transition">
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                          <ShieldCheck className="w-3 h-3 text-purple-500" /> Pengguna System
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-slate-900 dark:text-white">{u.name}</div>
                        <div className="text-[10px] text-slate-400">{u.email}</div>
                      </td>
                      <td className="p-4 font-mono text-[10px] text-slate-600 dark:text-slate-400">
                        {u.nip ? `NIP: ${u.nip}` : u.nik ? `NIK: ${u.nik}` : '-'}
                      </td>
                      <td className="p-4 font-bold text-purple-700 dark:text-purple-300">
                        {u.userCategory || u.role}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400 truncate max-w-[180px]">
                        {u.skpd || '-'}
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                          {u.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => {
                            setSubTab('staff');
                            handleOpenEditStaff(u);
                          }}
                          className="text-[11px] font-bold text-purple-600 hover:underline cursor-pointer"
                        >
                          Kelola
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: PESERTA LMS (MASYARAKAT UMUM, UMKM & ASN PEMKAB)      */}
      {/* ============================================================ */}
      {subTab === 'peserta' && (
        <div className="space-y-6">
          {/* PESERTA FILTER BAR */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <span className="font-bold text-slate-500 mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Kategori:
              </span>
              <button
                onClick={() => setSelectedKategoriPeserta('all')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer font-bold whitespace-nowrap ${
                  selectedKategoriPeserta === 'all'
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                Semua ({pesertas.length})
              </button>
              <button
                onClick={() => setSelectedKategoriPeserta('UMKM')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer font-bold whitespace-nowrap ${
                  selectedKategoriPeserta === 'UMKM'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20'
                }`}
              >
                UMKM / Wirausaha ({countUmkm})
              </button>
              <button
                onClick={() => setSelectedKategoriPeserta('ASN')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer font-bold whitespace-nowrap ${
                  selectedKategoriPeserta === 'ASN'
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-blue-500/10 text-blue-700 dark:text-blue-300 hover:bg-blue-500/20'
                }`}
              >
                ASN / PNS ({countAsn})
              </button>
              <button
                onClick={() => setSelectedKategoriPeserta('VOKASI')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer font-bold whitespace-nowrap ${
                  selectedKategoriPeserta === 'VOKASI'
                    ? 'bg-amber-600 text-white shadow'
                    : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20'
                }`}
              >
                Pencari Kerja ({countVokasi})
              </button>
              <button
                onClick={() => setSelectedKategoriPeserta('UMUM')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer font-bold whitespace-nowrap ${
                  selectedKategoriPeserta === 'UMUM'
                    ? 'bg-slate-800 text-white shadow'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                Masyarakat Umum ({countUmum})
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-500">
                Menampilkan <strong>{filteredPesertas.length}</strong> dari {pesertas.length} Peserta
              </span>
              <button
                onClick={handleOpenAddPeserta}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded-xl transition flex items-center gap-1 cursor-pointer text-xs"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Peserta
              </button>
            </div>
          </div>

          {/* PESERTA TABLE */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">ID & Nama Lengkap</th>
                    <th className="p-4">Identitas (NIK/NIP)</th>
                    <th className="p-4">Kategori & Wilayah</th>
                    <th className="p-4">Instansi / Unit Kerja & Jabatan</th>
                    <th className="p-4">Kontak (Email/WA)</th>
                    <th className="p-4">Total JP / Kursus</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
                  {filteredPesertas.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-slate-400">
                        Tidak ada data peserta yang cocok dengan kriteria pencarian.
                      </td>
                    </tr>
                  ) : (
                    filteredPesertas.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition">
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                              {p.id}
                            </span>
                            <span className="font-bold text-slate-900 dark:text-white">{p.name}</span>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-[11px]">
                          {p.nik && <div className="text-blue-600 dark:text-blue-400 font-bold">NIK: {p.nik}</div>}
                          {p.nip && <div className="text-amber-600 dark:text-amber-400">NIP: {p.nip}</div>}
                          {!p.nik && !p.nip && <span className="text-slate-400">-</span>}
                        </td>
                        <td className="p-4">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-black ${
                              p.kategoriPeserta === 'UMKM / Wirausaha'
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                                : p.kategoriPeserta === 'ASN / PNS'
                                ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                                : p.kategoriPeserta === 'Pencari Kerja'
                                ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {p.kategoriPeserta || 'Umum'}
                          </span>
                          {p.kecamatan && (
                            <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-2.5 h-2.5" /> {p.kecamatan}
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="font-semibold text-slate-900 dark:text-white truncate max-w-[200px]">
                            {p.skpd || '-'}
                          </div>
                          {p.jabatan && <div className="text-[10px] text-slate-400 truncate">{p.jabatan}</div>}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1 text-[11px]">
                            <Mail className="w-3 h-3 text-slate-400" />
                            <span className="truncate max-w-[140px]">{p.email || '-'}</span>
                          </div>
                          {p.phone && (
                            <div className="flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-mono mt-0.5">
                              <Phone className="w-2.5 h-2.5" />
                              <span>{p.phone}</span>
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="font-extrabold text-amber-600 dark:text-amber-400 font-mono">
                            {p.totalJP || 24} JP
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {p.completedCourses || 0} Selesai • {p.activeCourses || 1} Aktif
                          </div>
                        </td>
                        <td className="p-4">
                          <span
                            className={`font-extrabold text-[10px] px-2.5 py-1 rounded-lg ${
                              p.status === 'Aktif'
                                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                          <button
                            onClick={() => handleOpenEditPeserta(p)}
                            className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 text-blue-600 dark:text-blue-400 transition cursor-pointer"
                            title="Edit Data Peserta"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeletePeserta(p.id)}
                            className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/50 hover:bg-red-100 text-red-600 transition cursor-pointer"
                            title="Hapus Peserta"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 3: PENGGUNA SYSTEM & DIVISI LEMBAGA                      */}
      {/* ============================================================ */}
      {subTab === 'staff' && (
        <div className="space-y-6">
          {/* FEATURED: 3 AKUN PROFIL DIVISI INSTITUSIONAL RESMI LPK MSR */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  3 Akun Resmi Divisi Lembaga LPK MSR (Master User & Profil)
                </h2>
              </div>
              {onNavigateTab && (
                <button
                  onClick={() => onNavigateTab('setting')}
                  className="text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Buka Panel Profil & Pengaturan</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 1. MONEV DIKLAT */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-5 rounded-3xl border border-cyan-500/40 shadow-xl relative overflow-hidden flex flex-col justify-between">
                <div className="space-y-3 relative z-10">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-black text-sm flex items-center justify-center shrink-0">
                        ME
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full inline-block">
                          1. Monev Diklat
                        </span>
                        <div className="font-extrabold text-sm text-white mt-0.5">
                          {monevAccount?.name || 'Fajar Pratama, S.Pd., M.Ed.'}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded-lg border border-cyan-800 shrink-0">
                      {monevAccount?.id || 'U10'}
                    </span>
                  </div>

                  <div className="text-[11px] space-y-1 text-slate-300 border-t border-slate-800/80 pt-2.5">
                    <div className="text-cyan-400 font-mono text-[10px]">
                      NIP: {monevAccount?.nip || '198706152011011003'}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 truncate">
                      <Mail className="w-3 h-3 text-cyan-400 shrink-0" />
                      <span className="truncate">{monevAccount?.email || 'monev@lpkmsr.co.id'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>{monevAccount?.phone || '0812-2244-6688'}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 italic">
                      Tupoksi: Audit Mutu Diklat, Validasi Presensi GPS & Evaluasi Nilai
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 mt-3 flex items-center justify-between gap-2 relative z-10">
                  <button
                    onClick={() => {
                      if (monevAccount) handleOpenEditStaff(monevAccount);
                      else handleOpenAddStaff('Divisi Monitoring & Evaluasi Diklat');
                    }}
                    className="text-[11px] font-bold text-cyan-300 hover:text-cyan-200 flex items-center gap-1 cursor-pointer bg-cyan-950/60 px-2.5 py-1.5 rounded-xl border border-cyan-800/50"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit Akun</span>
                  </button>

                  <button
                    onClick={() => {
                      if (monevAccount) handleSwitchAccount(monevAccount);
                    }}
                    className="text-[11px] font-bold text-slate-900 bg-cyan-400 hover:bg-cyan-300 px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1 shadow"
                    title="Beralih ke akun Divisi Monev Diklat"
                  >
                    <UserCheck className="w-3 h-3" />
                    <span>Login Akun</span>
                  </button>
                </div>
              </div>

              {/* 2. ADMIN IT */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-5 rounded-3xl border border-purple-500/40 shadow-xl relative overflow-hidden flex flex-col justify-between">
                <div className="space-y-3 relative z-10">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/40 text-purple-300 font-black text-sm flex items-center justify-center shrink-0">
                        IT
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/40 px-2 py-0.5 rounded-full inline-block">
                          2. Admin Sistem IT
                        </span>
                        <div className="font-extrabold text-sm text-white mt-0.5">
                          {adminAccount?.name || 'Bambang Sugiantoro, S.Kom.'}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-purple-950 text-purple-300 px-2 py-0.5 rounded-lg border border-purple-800 shrink-0">
                      {adminAccount?.id || 'U11'}
                    </span>
                  </div>

                  <div className="text-[11px] space-y-1 text-slate-300 border-t border-slate-800/80 pt-2.5">
                    <div className="text-purple-400 font-mono text-[10px]">
                      NIP: {adminAccount?.nip || '198402102008011004'}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 truncate">
                      <Mail className="w-3 h-3 text-purple-400 shrink-0" />
                      <span className="truncate">{adminAccount?.email || 'admin.lms@lpkmsr.co.id'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>{adminAccount?.phone || '0812-3355-7799'}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 italic">
                      Tupoksi: Tata Kelola IT, Google Sheets Sync & Sertifikat Digital
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 mt-3 flex items-center justify-between gap-2 relative z-10">
                  <button
                    onClick={() => {
                      if (adminAccount) handleOpenEditStaff(adminAccount);
                      else handleOpenAddStaff('Administrator LPK MSR');
                    }}
                    className="text-[11px] font-bold text-purple-300 hover:text-purple-200 flex items-center gap-1 cursor-pointer bg-purple-950/60 px-2.5 py-1.5 rounded-xl border border-purple-800/50"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit Akun</span>
                  </button>

                  <button
                    onClick={() => {
                      if (adminAccount) handleSwitchAccount(adminAccount);
                    }}
                    className="text-[11px] font-bold text-slate-900 bg-purple-400 hover:bg-purple-300 px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1 shadow"
                    title="Beralih ke akun Administrator IT"
                  >
                    <UserCheck className="w-3 h-3" />
                    <span>Login Akun</span>
                  </button>
                </div>
              </div>

              {/* 3. KEUANGAN SP2D */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-5 rounded-3xl border border-emerald-500/40 shadow-xl relative overflow-hidden flex flex-col justify-between">
                <div className="space-y-3 relative z-10">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-black text-sm flex items-center justify-center shrink-0">
                        KE
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full inline-block">
                          3. Keuangan LPK
                        </span>
                        <div className="font-extrabold text-sm text-white mt-0.5">
                          {financeAccount?.name || 'Dewi Anggraeni, S.E., M.Ak.'}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded-lg border border-emerald-800 shrink-0">
                      {financeAccount?.id || 'U12'}
                    </span>
                  </div>

                  <div className="text-[11px] space-y-1 text-slate-300 border-t border-slate-800/80 pt-2.5">
                    <div className="text-emerald-400 font-mono text-[10px]">
                      NIP: {financeAccount?.nip || '198911142013012002'}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 truncate">
                      <Mail className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className="truncate">{financeAccount?.email || 'keuangan@lpkmsr.co.id'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Phone className="w-3 h-3 text-amber-400 shrink-0" />
                      <span>{financeAccount?.phone || '0812-4466-8800'}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 italic">
                      Tupoksi: Realisasi SP2D Pemkab, Rekonsiliasi Bank & Faktur
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 mt-3 flex items-center justify-between gap-2 relative z-10">
                  <button
                    onClick={() => {
                      if (financeAccount) handleOpenEditStaff(financeAccount);
                      else handleOpenAddStaff('Divisi Keuangan LPK MSR');
                    }}
                    className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer bg-emerald-950/60 px-2.5 py-1.5 rounded-xl border border-emerald-800/50"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit Akun</span>
                  </button>

                  <button
                    onClick={() => {
                      if (financeAccount) handleSwitchAccount(financeAccount);
                    }}
                    className="text-[11px] font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1 shadow"
                    title="Beralih ke akun Keuangan LPK"
                  >
                    <UserCheck className="w-3 h-3" />
                    <span>Login Akun</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* STAFF FILTER BAR */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 font-bold">
              <span className="text-slate-500 mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Divisi:
              </span>
              <button
                onClick={() => setFilterStaffCategory('all')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap ${
                  filterStaffCategory === 'all'
                    ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 shadow'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                Semua ({users.length})
              </button>
              <button
                onClick={() => setFilterStaffCategory('monev')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                  filterStaffCategory === 'monev'
                    ? 'bg-cyan-500 text-slate-950 font-black shadow'
                    : 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/20'
                }`}
              >
                <Activity className="w-3 h-3" />
                <span>Monev Diklat</span>
              </button>
              <button
                onClick={() => setFilterStaffCategory('admin_lpks')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                  filterStaffCategory === 'admin_lpks'
                    ? 'bg-purple-600 text-white font-black shadow'
                    : 'bg-purple-500/10 text-purple-600 dark:text-purple-300 hover:bg-purple-500/20'
                }`}
              >
                <Server className="w-3 h-3" />
                <span>Admin IT</span>
              </button>
              <button
                onClick={() => setFilterStaffCategory('keuangan')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                  filterStaffCategory === 'keuangan'
                    ? 'bg-emerald-500 text-slate-950 font-black shadow'
                    : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20'
                }`}
              >
                <CreditCard className="w-3 h-3" />
                <span>Keuangan SP2D</span>
              </button>
              <button
                onClick={() => setFilterStaffCategory('instruktur')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap ${
                  filterStaffCategory === 'instruktur'
                    ? 'bg-amber-500 text-slate-950 font-black shadow'
                    : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20'
                }`}
              >
                Instruktur BNSP
              </button>
              <button
                onClick={() => setFilterStaffCategory('asesor')}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap ${
                  filterStaffCategory === 'asesor'
                    ? 'bg-indigo-600 text-white font-black shadow'
                    : 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20'
                }`}
              >
                Asesor BNSP
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-500">
                Menampilkan <strong>{filteredUsers.length}</strong> dari {users.length} Staf
              </span>
              <button
                onClick={() => handleOpenAddStaff()}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-3 py-1.5 rounded-xl transition flex items-center gap-1 cursor-pointer text-xs"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Staf
              </button>
            </div>
          </div>

          {/* STAFF TABLE */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">ID & Nama Lengkap</th>
                    <th className="p-4">Kategori Akun / Divisi</th>
                    <th className="p-4">Kontak & Email</th>
                    <th className="p-4">Instansi / SKPD</th>
                    <th className="p-4">Role RBAC</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-400">
                        Tidak ada akun staf yang sesuai filter pencarian.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((u) => {
                      const isMonev =
                        u.id === 'U10' ||
                        u.userCategory === 'Divisi Monitoring & Evaluasi Diklat' ||
                        u.email.includes('monev');
                      const isAdminLpk =
                        u.id === 'U11' ||
                        u.userCategory === 'Administrator LPK MSR' ||
                        (u.role === 'admin' && !u.userCategory?.includes('Keuangan') && u.id !== 'U6');
                      const isFinance =
                        u.id === 'U12' ||
                        u.userCategory === 'Divisi Keuangan LPK MSR' ||
                        u.email.includes('keuangan');

                      return (
                        <tr
                          key={u.id}
                          className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition ${
                            isMonev
                              ? 'bg-cyan-50/30 dark:bg-cyan-950/20'
                              : isAdminLpk
                              ? 'bg-purple-50/30 dark:bg-purple-950/20'
                              : isFinance
                              ? 'bg-emerald-50/30 dark:bg-emerald-950/20'
                              : ''
                          }`}
                        >
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                                {u.id}
                              </span>
                              <span className="font-bold text-slate-900 dark:text-white">{u.name}</span>
                            </div>
                            {u.nip && (
                              <div className="text-[10px] text-amber-600 dark:text-amber-400 font-mono mt-0.5">
                                NIP. {u.nip}
                              </div>
                            )}
                          </td>
                          <td className="p-4">
                            {isMonev ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-cyan-100 dark:bg-cyan-950 text-cyan-900 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-800">
                                <Activity className="w-3 h-3 text-cyan-600 dark:text-cyan-400" />
                                <span>Divisi Monev Diklat</span>
                              </span>
                            ) : isAdminLpk ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-purple-100 dark:bg-purple-950 text-purple-900 dark:text-purple-300 border border-purple-300 dark:border-purple-800">
                                <Server className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                                <span>Administrator LPK MSR</span>
                              </span>
                            ) : isFinance ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                                <CreditCard className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                                <span>Divisi Keuangan LPK</span>
                              </span>
                            ) : (
                              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                {u.userCategory || 'Umum'}
                              </span>
                            )}
                          </td>
                          <td className="p-4">
                            <div className="font-medium text-slate-900 dark:text-white flex items-center gap-1">
                              <span>{u.email}</span>
                              <button
                                onClick={() => handleCopy(u.email, `mail-${u.id}`)}
                                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                title="Salin Email"
                              >
                                {copiedId === `mail-${u.id}` ? (
                                  <Check className="w-3 h-3 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono">{u.phone}</div>
                          </td>
                          <td className="p-4 font-medium text-slate-700 dark:text-slate-300">
                            {u.skpd || '-'}
                          </td>
                          <td className="p-4">
                            <span className="inline-flex items-center gap-1 font-bold text-[10px] px-2.5 py-1 rounded-full uppercase bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              {u.role}
                            </span>
                          </td>
                          <td className="p-4">
                            <span
                              className={`font-extrabold text-[10px] px-2.5 py-1 rounded-lg ${
                                u.status === 'Aktif'
                                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                              }`}
                            >
                              {u.status}
                            </span>
                          </td>
                          <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                            {setCurrentUser && (
                              <button
                                onClick={() => handleSwitchAccount(u)}
                                className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 text-amber-600 dark:text-amber-400 transition cursor-pointer"
                                title="Login sebagai user ini"
                              >
                                <UserCheck className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => handleOpenEditStaff(u)}
                              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 transition cursor-pointer"
                              title="Edit Staf"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteStaff(u.id, u.name)}
                              className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/50 hover:bg-red-100 text-red-600 transition cursor-pointer"
                              title="Hapus Staf"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 4: INSTRUKTUR & TRAINER BNSP (GABUNGAN SUBPANEL)        */}
      {/* ============================================================ */}
      {subTab === 'instruktur' && (
        <div className="space-y-6">
          {/* INSTRUKTUR TOOLBAR */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                <GraduationCap className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white">
                  Instruktur & Master Trainer BNSP ({instrukturs.length} Orang)
                </h3>
                <p className="text-[11px] text-slate-500">
                  Tim fasilitator berlisensi BNSP Level 6, pengajar SPBE Pemkab, dan trainer UMKM
                </p>
              </div>
            </div>

            <button
              onClick={handleOpenAddInstruktur}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer text-xs shadow-md shadow-indigo-600/20"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Trainer Baru</span>
            </button>
          </div>

          {/* INSTRUKTUR CARDS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredInstrukturs.map((ins) => {
              const isLead = ins.nip === '198504122010011005' || ins.title.toLowerCase().includes('lead');
              return (
                <div
                  key={ins.id}
                  className={`rounded-3xl p-6 shadow-sm space-y-4 border transition relative overflow-hidden flex flex-col justify-between ${
                    isLead
                      ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white border-amber-500/40 shadow-xl'
                      : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-white hover:shadow-md'
                  }`}
                >
                  <div className="space-y-4">
                    {/* TOP BADGE */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg shrink-0 border-2 ${
                            isLead
                              ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20'
                              : 'bg-indigo-100 dark:bg-indigo-950 text-indigo-900 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
                          }`}
                        >
                          {ins.name
                            .split(' ')
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join('')}
                        </div>
                        <div className="space-y-1">
                          <h3
                            className={`font-extrabold text-base ${
                              isLead ? 'text-white' : 'text-slate-900 dark:text-white'
                            }`}
                          >
                            {ins.name}
                          </h3>
                          <div
                            className={`text-xs font-semibold ${
                              isLead ? 'text-amber-400' : 'text-indigo-600 dark:text-indigo-400'
                            }`}
                          >
                            {ins.title}
                          </div>
                          {ins.nip && (
                            <div
                              className={`text-[10px] font-mono ${
                                isLead ? 'text-slate-400' : 'text-slate-500'
                              }`}
                            >
                              NIP. {ins.nip}
                            </div>
                          )}
                        </div>
                      </div>

                      {isLead ? (
                        <div className="bg-amber-500 text-slate-950 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-md shrink-0">
                          <Sparkles className="w-3 h-3" /> LEAD MASTER TRAINER
                        </div>
                      ) : (
                        <span className="text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 shrink-0">
                          {ins.id}
                        </span>
                      )}
                    </div>

                    {/* Certification Badge */}
                    <div
                      className={`p-3 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
                        isLead
                          ? 'bg-slate-900/80 border border-amber-500/30 text-amber-300'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                      }`}
                    >
                      <Award className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{ins.certification}</span>
                    </div>

                    {/* Expertise List */}
                    <div className="space-y-1.5">
                      <div
                        className={`text-[11px] font-bold ${
                          isLead ? 'text-slate-300' : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        Bidang Keahlian Utama:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {ins.expertise.map((exp, idx) => (
                          <span
                            key={idx}
                            className={`text-[10px] font-semibold px-2.5 py-1 rounded-lg ${
                              isLead
                                ? 'bg-slate-800 text-slate-200 border border-slate-700'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {exp}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer & Actions */}
                  <div
                    className={`pt-3 border-t text-xs flex items-center justify-between gap-2 mt-3 ${
                      isLead
                        ? 'border-slate-800 text-slate-300'
                        : 'border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 font-bold text-amber-400">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span>{ins.rating.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center gap-1 font-semibold text-[11px]">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{ins.totalClasses} Kelas Diajar</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenEditInstruktur(ins)}
                        className={`p-1.5 rounded-xl transition cursor-pointer flex items-center gap-1 text-[11px] font-bold px-2.5 ${
                          isLead
                            ? 'bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700'
                            : 'bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200'
                        }`}
                        title="Edit Instruktur"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      {!isLead && (
                        <button
                          onClick={() => handleDeleteInstruktur(ins.id, ins.name)}
                          className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-600 hover:text-white text-slate-400 transition cursor-pointer"
                          title="Hapus Instruktur"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 5: KONEKSI GOOGLE SHEETS BACKEND DATABASE                */}
      {/* ============================================================ */}
      {subTab === 'backend' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 rounded-3xl border border-emerald-500/40 shadow-xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <Database className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-black text-white">
                      Google Sheets Live Backend Database
                    </h3>
                    <p className="text-xs text-slate-300">
                      Tersambung penuh dengan Google Workspace Spreadsheet API v4. Berfungsi sebagai basis data multi-relasi untuk aplikasi LMS LPK MSR.
                    </p>
                  </div>
                </div>

                {connectedSheet ? (
                  <div className="bg-emerald-950/60 border border-emerald-500/30 rounded-2xl p-3.5 space-y-1 text-xs">
                    <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Spreadsheet Terkoneksi: {connectedSheet.title}</span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-300">
                      ID: {connectedSheet.id}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Terakhir Disinkronkan: {new Date(connectedSheet.lastSynced).toLocaleString('id-ID')} WIB
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-3.5 text-xs text-slate-300">
                    Belum ada Google Spreadsheet yang terhubung. Klik tombol di bawah untuk membuat atau menyinkronkan seluruh tabel database baru secara instan.
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2.5 shrink-0">
                <button
                  onClick={handleSyncToGoogleSheets}
                  disabled={isSyncingBackend}
                  className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-black text-xs px-5 py-3 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${isSyncingBackend ? 'animate-spin' : ''}`} />
                  <span>{isSyncingBackend ? 'Menyinkronkan Database...' : '⚡ Sinkronkan 8 Tabel ke Google Sheets'}</span>
                </button>

                {connectedSheet && (
                  <a
                    href={connectedSheet.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-4 py-2.5 rounded-2xl transition flex items-center justify-center gap-2 border border-slate-700"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Buka Spreadsheet di Google</span>
                  </a>
                )}
              </div>
            </div>

            {/* MANUAL RECONNECT OR ATTACH ID */}
            <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Hubungkan Spreadsheet ID Tertentu (Opsional):
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={manualSheetId}
                    onChange={(e) => setManualSheetId(e.target.value)}
                    placeholder="Contoh: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                    className="flex-1 bg-slate-950/80 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-[11px] outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                  <button
                    onClick={handleSyncToGoogleSheets}
                    disabled={isSyncingBackend || !manualSheetId.trim()}
                    className="bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white font-bold px-3 py-2 rounded-xl border border-slate-700 transition cursor-pointer"
                  >
                    Hubungkan
                  </button>
                </div>
              </div>

              <div>
                <div className="text-slate-400 font-semibold mb-1">Cakupan 8 Lembar Kerja Multi-Tab:</div>
                <div className="text-[11px] text-slate-300 grid grid-cols-2 gap-1 font-mono">
                  <span>1. Keterangan & Demo</span>
                  <span>5. Nilai & Evaluasi CBT</span>
                  <span>2. Pengguna & Peserta LMS</span>
                  <span>6. E-Sertifikat Digital</span>
                  <span>3. Kelas Pelatihan</span>
                  <span>7. Presensi GPS & Swafoto</span>
                  <span>4. Jadwal Sesi & Diklat</span>
                  <span>8. Transaksi & SP2D APBD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL: EDIT / ADD STAFF USER                                 */}
      {/* ============================================================ */}
      {isStaffModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-6 space-y-4 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {editingUser ? 'Edit Akun Pengguna System' : 'Tambah Akun Pengguna Baru'}
                </h3>
                <p className="text-[11px] text-slate-500">
                  Konfigurasikan profil, kategori divisi resmi, NIP, serta hak akses RBAC
                </p>
              </div>
              <button
                onClick={() => setIsStaffModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleStaffSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Kategori Akun / Divisi Lembaga:
                </label>
                <select
                  value={staffFormData.userCategory}
                  onChange={(e) => setStaffFormData({ ...staffFormData, userCategory: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-bold text-amber-600 dark:text-amber-400 outline-none focus:ring-2 focus:ring-amber-500/50"
                >
                  <optgroup label="3 Divisi Resmi Lembaga LPK MSR">
                    <option value="Divisi Monitoring & Evaluasi Diklat">
                      1. Divisi Monitoring & Evaluasi Diklat (Monev)
                    </option>
                    <option value="Administrator LPK MSR">
                      2. Administrator LPK MSR (Sistem IT)
                    </option>
                    <option value="Divisi Keuangan LPK MSR">
                      3. Divisi Keuangan LPK MSR (SP2D & Kas)
                    </option>
                  </optgroup>
                  <optgroup label="Tenaga Pendidik & Penguji">
                    <option value="Instruktur / Trainer">Instruktur / Master Trainer BNSP</option>
                    <option value="Asesor / Penguji">Asesor / Penguji BNSP</option>
                  </optgroup>
                  <optgroup label="Tingkat Manajemen Lain">
                    <option value="Admin">Admin Umum</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Nama Lengkap & Gelar:
                </label>
                <input
                  type="text"
                  required
                  value={staffFormData.name}
                  onChange={(e) => setStaffFormData({ ...staffFormData, name: e.target.value })}
                  placeholder="Contoh: Fajar Pratama, S.Pd., M.Ed."
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Email Kedinasan / Akun:
                  </label>
                  <input
                    type="email"
                    required
                    value={staffFormData.email}
                    onChange={(e) => setStaffFormData({ ...staffFormData, email: e.target.value })}
                    placeholder="nama@lpkmsr.co.id"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    No. HP / WhatsApp:
                  </label>
                  <input
                    type="text"
                    required
                    value={staffFormData.phone}
                    onChange={(e) => setStaffFormData({ ...staffFormData, phone: e.target.value })}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    NIP / NIK:
                  </label>
                  <input
                    type="text"
                    value={staffFormData.nip}
                    onChange={(e) => setStaffFormData({ ...staffFormData, nip: e.target.value })}
                    placeholder="19870615..."
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Role RBAC Sistem:
                  </label>
                  <select
                    value={staffFormData.role}
                    onChange={(e) => setStaffFormData({ ...staffFormData, role: e.target.value as RoleType })}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50 font-bold"
                  >
                    <option value="admin">Administrator System (Penuh)</option>
                    <option value="divisi_monev">Divisi Monev Diklat</option>
                    <option value="divisi_keuangan">Divisi Keuangan LPK MSR</option>
                    <option value="manajer_pelatihan">Manajer Pelatihan Diklat</option>
                    <option value="instruktur">Instruktur / Master Trainer</option>
                    <option value="asesor">Asesor BNSP</option>
                    <option value="peserta">Peserta ASN Pemkab</option>
                    <option value="peserta_umum">Peserta Umum / UMKM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  SKPD / Instansi / Unit Kerja Divisi:
                </label>
                <input
                  type="text"
                  value={staffFormData.skpd}
                  onChange={(e) => setStaffFormData({ ...staffFormData, skpd: e.target.value })}
                  placeholder="Contoh: Divisi Penjaminan Mutu & Monitoring Evaluasi LPK MSR"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Status Akun:
                </label>
                <div className="flex items-center gap-3">
                  {(['Aktif', 'Pending', 'Non-Aktif'] as const).map((st) => (
                    <label key={st} className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="staff-status"
                        checked={staffFormData.status === st}
                        onChange={() => setStaffFormData({ ...staffFormData, status: st })}
                        className="text-amber-500 focus:ring-amber-500"
                      />
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{st}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsStaffModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>{editingUser ? 'Simpan Perubahan' : 'Simpan User Baru'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL: PESERTA MODAL (LMS PARTICIPANTS)                       */}
      {/* ============================================================ */}
      {isPesertaModalOpen && (
        <PesertaModal
          isOpen={isPesertaModalOpen}
          onClose={() => setIsPesertaModalOpen(false)}
          onSave={(saved) => {
            handleSavePeserta(saved);
            setIsPesertaModalOpen(false);
          }}
          editingPeserta={editingPeserta}
        />
      )}

      {/* ============================================================ */}
      {/* MODAL: INSTRUKTUR / TRAINER (TAMBAH & EDIT)                  */}
      {/* ============================================================ */}
      {isInstrukturModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-6 space-y-4 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {editingInstruktur ? 'Edit Data Instruktur / Trainer' : 'Tambah Instruktur & Trainer Baru'}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Konfigurasikan profil pengajar, lisensi BNSP, keahlian, dan kontak
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsInstrukturModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveInstruktur} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Nama Lengkap & Gelar Instruktur:
                </label>
                <input
                  type="text"
                  required
                  value={instrukturFormData.name}
                  onChange={(e) =>
                    setInstrukturFormData({ ...instrukturFormData, name: e.target.value })
                  }
                  placeholder="Contoh: Muhamad Sanusi Rohendi, S.P, MM, CRMO, CGRA"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-bold outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Jabatan / Peran Pengajar:
                  </label>
                  <input
                    type="text"
                    required
                    value={instrukturFormData.title}
                    onChange={(e) =>
                      setInstrukturFormData({ ...instrukturFormData, title: e.target.value })
                    }
                    placeholder="Contoh: Lead Master Trainer, Asesor BNSP"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    NIP (Jika Ada):
                  </label>
                  <input
                    type="text"
                    value={instrukturFormData.nip}
                    onChange={(e) =>
                      setInstrukturFormData({ ...instrukturFormData, nip: e.target.value })
                    }
                    placeholder="19850412..."
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Nomor Registrasi & Akreditasi Sertifikasi BNSP:
                </label>
                <input
                  type="text"
                  required
                  value={instrukturFormData.certification}
                  onChange={(e) =>
                    setInstrukturFormData({ ...instrukturFormData, certification: e.target.value })
                  }
                  placeholder="BNSP Master Trainer Level 6 / Reg. MET.000.003829"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Bidang Keahlian (Pisahkan dengan koma):
                </label>
                <input
                  type="text"
                  required
                  value={instrukturFormData.expertiseText}
                  onChange={(e) =>
                    setInstrukturFormData({ ...instrukturFormData, expertiseText: e.target.value })
                  }
                  placeholder="SPBE, Metodologi BNSP, Manajemen Risiko, IT Audit"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Email:
                  </label>
                  <input
                    type="email"
                    required
                    value={instrukturFormData.email}
                    onChange={(e) =>
                      setInstrukturFormData({ ...instrukturFormData, email: e.target.value })
                    }
                    placeholder="trainer@lpkmsr.co.id"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    No. HP / WhatsApp:
                  </label>
                  <input
                    type="text"
                    required
                    value={instrukturFormData.phone}
                    onChange={(e) =>
                      setInstrukturFormData({ ...instrukturFormData, phone: e.target.value })
                    }
                    placeholder="0812-xxxx-xxxx"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Total Kelas Diajar:
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={instrukturFormData.totalClasses}
                    onChange={(e) =>
                      setInstrukturFormData({
                        ...instrukturFormData,
                        totalClasses: parseInt(e.target.value) || 0
                      })
                    }
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Rating Evaluasi (0 - 5.0):
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min={0}
                    max={5}
                    value={instrukturFormData.rating}
                    onChange={(e) =>
                      setInstrukturFormData({
                        ...instrukturFormData,
                        rating: parseFloat(e.target.value) || 5.0
                      })
                    }
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Status Instruktur:
                </label>
                <div className="flex items-center gap-3">
                  {(['Aktif', 'Cuti'] as const).map((st) => (
                    <label key={st} className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="instruktur-status"
                        checked={instrukturFormData.status === st}
                        onChange={() => setInstrukturFormData({ ...instrukturFormData, status: st })}
                        className="text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{st}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsInstrukturModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>{editingInstruktur ? 'Simpan Perubahan' : 'Simpan Trainer Baru'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
