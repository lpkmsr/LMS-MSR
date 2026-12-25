import React, { useState, useMemo } from 'react';
import { Kategori, SasaranKategori, JenisPelatihan, RoleType } from '../../types';
import {
  Laptop,
  ShieldCheck,
  Award,
  Users,
  ShoppingBag,
  Briefcase,
  GraduationCap,
  BookOpen,
  Building2,
  FolderKanban,
  Search,
  Layers,
  Sparkles,
  CheckCircle2,
  Cpu,
  Plus,
  Edit2,
  Trash2,
  X,
  Save,
  Check,
  Tag,
  Palette
} from 'lucide-react';

interface MasterKategoriProps {
  kategoris: Kategori[];
  setKategoris?: React.Dispatch<React.SetStateAction<Kategori[]>>;
  activeRole?: RoleType;
}

const AVAILABLE_ICONS = [
  { name: 'shopping-cart', label: 'Toko / E-Commerce', icon: ShoppingBag },
  { name: 'briefcase', label: 'Bisnis & Vokasi', icon: Briefcase },
  { name: 'laptop', label: 'TIK & Multimedia', icon: Laptop },
  { name: 'shield-check', label: 'Audit & SPBE', icon: ShieldCheck },
  { name: 'award', label: 'Sertifikasi BNSP', icon: Award },
  { name: 'graduation-cap', label: 'Pendidikan / Mahasiswa', icon: GraduationCap },
  { name: 'book-open', label: 'Metodologi Ajar', icon: BookOpen },
  { name: 'users', label: 'Komunitas & UMKM', icon: Users },
  { name: 'cpu', label: 'Teknologi & Hardware', icon: Cpu }
];

const AVAILABLE_COLORS = [
  { label: 'Amber Warm', class: 'from-amber-500 to-orange-600', preview: 'bg-amber-500' },
  { label: 'Emerald Mint', class: 'from-emerald-600 to-teal-800', preview: 'bg-emerald-600' },
  { label: 'Royal Blue', class: 'from-blue-600 to-indigo-800', preview: 'bg-blue-600' },
  { label: 'Purple Lavender', class: 'from-purple-600 to-indigo-900', preview: 'bg-purple-600' },
  { label: 'Cyan Ocean', class: 'from-cyan-600 to-blue-800', preview: 'bg-cyan-600' },
  { label: 'Rose Crimson', class: 'from-rose-600 to-red-800', preview: 'bg-rose-600' },
  { label: 'Slate Dark', class: 'from-slate-700 to-slate-900', preview: 'bg-slate-700' }
];

export const MasterKategori: React.FC<MasterKategoriProps> = ({
  kategoris,
  setKategoris,
  activeRole = 'admin'
}) => {
  // Grouping Mode: 'sasaran' | 'jenis' | 'matrix'
  const [groupMode, setGroupMode] = useState<'sasaran' | 'jenis' | 'matrix'>('sasaran');
  const [selectedSasaran, setSelectedSasaran] = useState<string>('all');
  const [selectedJenis, setSelectedJenis] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal State for Add & Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingKategori, setEditingKategori] = useState<Kategori | null>(null);

  // Modal Form State
  const [formData, setFormData] = useState<{
    code: string;
    name: string;
    description: string;
    iconName: string;
    courseCount: number;
    color: string;
    sasaranPeserta: SasaranKategori;
    sasaranPesertaList: SasaranKategori[];
    jenisPelatihan: JenisPelatihan;
    kbliRef: string;
    levelKkni: string;
  }>({
    code: '',
    name: '',
    description: '',
    iconName: 'briefcase',
    courseCount: 1,
    color: 'from-blue-600 to-indigo-800',
    sasaranPeserta: 'Pelatihan ASN',
    sasaranPesertaList: ['Pelatihan ASN'],
    jenisPelatihan: 'Tata Kelola SPBE & Digital Governance',
    kbliRef: 'KBLI 78425',
    levelKkni: 'Jenjang KKNI Level 3'
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'shopping-cart':
        return <ShoppingBag className="w-5 h-5" />;
      case 'briefcase':
        return <Briefcase className="w-5 h-5" />;
      case 'laptop':
        return <Laptop className="w-5 h-5" />;
      case 'shield-check':
        return <ShieldCheck className="w-5 h-5" />;
      case 'award':
        return <Award className="w-5 h-5" />;
      case 'graduation-cap':
        return <GraduationCap className="w-5 h-5" />;
      case 'book-open':
        return <BookOpen className="w-5 h-5" />;
      case 'cpu':
        return <Cpu className="w-5 h-5" />;
      default:
        return <Users className="w-5 h-5" />;
    }
  };

  const sasaranBadges: Record<SasaranKategori, { bg: string; text: string; border: string; icon: any }> = {
    'Pelatihan ASN': {
      bg: 'bg-blue-50 dark:bg-blue-950/60',
      text: 'text-blue-700 dark:text-blue-300',
      border: 'border-blue-200 dark:border-blue-800',
      icon: Building2
    },
    'Mahasiswa / Siswa': {
      bg: 'bg-emerald-50 dark:bg-emerald-950/60',
      text: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-200 dark:border-emerald-800',
      icon: GraduationCap
    },
    'Peserta Umum / UMKM': {
      bg: 'bg-amber-50 dark:bg-amber-950/60',
      text: 'text-amber-700 dark:text-amber-300',
      border: 'border-amber-200 dark:border-amber-800',
      icon: ShoppingBag
    }
  };

  const jenisBadges: Record<JenisPelatihan, { bg: string }> = {
    'Sertifikasi Profesi BNSP': {
      bg: 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300'
    },
    'Vokasi & Keterampilan Praktis': {
      bg: 'bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300'
    },
    'Tata Kelola SPBE & Digital Governance': {
      bg: 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
    },
    'Kewirausahaan & Digital Marketing UMKM': {
      bg: 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
    },
    'Teknologi Informasi & Multimedia': {
      bg: 'bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300'
    },
    'Kegiatan Penunjang Pendidikan & Riset': {
      bg: 'bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300'
    }
  };

  // Open Modal for Create
  const handleOpenAdd = () => {
    setEditingKategori(null);
    setFormData({
      code: `KAT-${String(kategoris.length + 1).padStart(2, '0')}`,
      name: '',
      description: '',
      iconName: 'briefcase',
      courseCount: 1,
      color: 'from-amber-500 to-orange-600',
      sasaranPeserta: 'Peserta Umum / UMKM',
      sasaranPesertaList: ['Peserta Umum / UMKM'],
      jenisPelatihan: 'Kewirausahaan & Digital Marketing UMKM',
      kbliRef: 'KBLI 78425',
      levelKkni: 'Jenjang KKNI Level 3'
    });
    setIsModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEdit = (kat: Kategori) => {
    setEditingKategori(kat);
    setFormData({
      code: kat.code,
      name: kat.name,
      description: kat.description,
      iconName: kat.iconName || 'briefcase',
      courseCount: kat.courseCount || 1,
      color: kat.color || 'from-blue-600 to-indigo-800',
      sasaranPeserta: kat.sasaranPeserta,
      sasaranPesertaList: kat.sasaranPesertaList && kat.sasaranPesertaList.length > 0
        ? kat.sasaranPesertaList
        : [kat.sasaranPeserta],
      jenisPelatihan: kat.jenisPelatihan,
      kbliRef: kat.kbliRef || 'KBLI 78425',
      levelKkni: kat.levelKkni || 'Jenjang KKNI Level 3'
    });
    setIsModalOpen(true);
  };

  // Delete Category
  const handleDelete = (id: string, name: string) => {
    if (kategoris.length <= 1) {
      alert('Sistem membutuhkan minimal 1 kategori pelatihan aktif.');
      return;
    }
    if (window.confirm(`Apakah Anda yakin ingin menghapus kategori "${name}" (${id})?`)) {
      if (setKategoris) {
        setKategoris((prev) => prev.filter((k) => k.id !== id));
      }
      showToast(`Kategori "${name}" berhasil dihapus.`);
    }
  };

  // Save Add / Edit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Silakan masukkan nama kategori pelatihan.');
      return;
    }

    if (editingKategori) {
      // UPDATE
      const updatedItem: Kategori = {
        ...editingKategori,
        ...formData
      };
      if (setKategoris) {
        setKategoris((prev) =>
          prev.map((k) => (k.id === editingKategori.id ? updatedItem : k))
        );
      }
      showToast(`Kategori "${formData.name}" berhasil diperbarui!`);
    } else {
      // CREATE NEW
      const newItem: Kategori = {
        id: `KAT-${Date.now().toString().slice(-4)}`,
        ...formData
      };
      if (setKategoris) {
        setKategoris((prev) => [newItem, ...prev]);
      }
      showToast(`Kategori baru "${formData.name}" berhasil ditambahkan!`);
    }

    setIsModalOpen(false);
  };

  // Toggle Sasaran Checklist in Modal
  const handleToggleSasaranCheckbox = (sasaran: SasaranKategori) => {
    const exists = formData.sasaranPesertaList.includes(sasaran);
    let updatedList: SasaranKategori[];
    if (exists) {
      if (formData.sasaranPesertaList.length === 1) {
        return; // Minimal 1 sasaran
      }
      updatedList = formData.sasaranPesertaList.filter((s) => s !== sasaran);
    } else {
      updatedList = [...formData.sasaranPesertaList, sasaran];
    }

    setFormData({
      ...formData,
      sasaranPesertaList: updatedList,
      sasaranPeserta: updatedList[0] // sync primary
    });
  };

  // Filter categories
  const filteredKategoris = useMemo(() => {
    return kategoris.filter((kat) => {
      const matchSearch =
        kat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        kat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        kat.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (kat.kbliRef && kat.kbliRef.toLowerCase().includes(searchQuery.toLowerCase()));

      let matchSasaran = true;
      if (selectedSasaran !== 'all') {
        matchSasaran =
          kat.sasaranPeserta === selectedSasaran ||
          Boolean(kat.sasaranPesertaList?.includes(selectedSasaran as SasaranKategori));
      }

      let matchJenis = true;
      if (selectedJenis !== 'all') {
        matchJenis = kat.jenisPelatihan === selectedJenis;
      }

      return matchSearch && matchSasaran && matchJenis;
    });
  }, [kategoris, searchQuery, selectedSasaran, selectedJenis]);

  // Counts for KPI
  const countAsn = kategoris.filter(
    (k) => k.sasaranPeserta === 'Pelatihan ASN' || k.sasaranPesertaList?.includes('Pelatihan ASN')
  ).length;
  const countMhs = kategoris.filter(
    (k) =>
      k.sasaranPeserta === 'Mahasiswa / Siswa' || k.sasaranPesertaList?.includes('Mahasiswa / Siswa')
  ).length;
  const countUmum = kategoris.filter(
    (k) =>
      k.sasaranPeserta === 'Peserta Umum / UMKM' ||
      k.sasaranPesertaList?.includes('Peserta Umum / UMKM')
  ).length;

  const totalClasses = kategoris.reduce((sum, k) => sum + (k.courseCount || 0), 0);

  // Grouped by Sasaran
  const groupedBySasaran: Record<SasaranKategori, Kategori[]> = {
    'Pelatihan ASN': filteredKategoris.filter(
      (k) => k.sasaranPeserta === 'Pelatihan ASN' || k.sasaranPesertaList?.includes('Pelatihan ASN')
    ),
    'Mahasiswa / Siswa': filteredKategoris.filter(
      (k) =>
        k.sasaranPeserta === 'Mahasiswa / Siswa' ||
        k.sasaranPesertaList?.includes('Mahasiswa / Siswa')
    ),
    'Peserta Umum / UMKM': filteredKategoris.filter(
      (k) =>
        k.sasaranPeserta === 'Peserta Umum / UMKM' ||
        k.sasaranPesertaList?.includes('Peserta Umum / UMKM')
    )
  };

  // Grouped by Jenis
  const jenisList: JenisPelatihan[] = [
    'Sertifikasi Profesi BNSP',
    'Vokasi & Keterampilan Praktis',
    'Tata Kelola SPBE & Digital Governance',
    'Kewirausahaan & Digital Marketing UMKM',
    'Teknologi Informasi & Multimedia',
    'Kegiatan Penunjang Pendidikan & Riset'
  ];

  return (
    <div className="space-y-6">
      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-amber-500/60 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* HEADER & INTRO */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <FolderKanban className="w-3.5 h-3.5" />
                Struktur Kurikulum & Rumpun Keilmuan
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono">
                Total {kategoris.length} Kategori Terdaftar
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Panel Pengelompokan Kategori Pelatihan
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Pengelompokan resmi program diklat LPK MSR berdasarkan <strong>Kelompok Sasaran Peserta</strong> (Pelatihan ASN, Mahasiswa / Siswa, dan Peserta Umum / UMKM) serta berdasarkan <strong>Jenis & Rumpun Pelatihan</strong> berstandar SKKNI dan KBLI Berizin.
            </p>
          </div>

          {/* ACTION BUTTONS & VIEW MODE TOGGLE */}
          <div className="flex items-center gap-3 flex-wrap self-start lg:self-center">
            <button
              onClick={handleOpenAdd}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 cursor-pointer shadow-amber-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Kategori Baru</span>
            </button>

            <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl shrink-0 border border-slate-200/60 dark:border-slate-700">
              <button
                onClick={() => {
                  setGroupMode('sasaran');
                  setSelectedSasaran('all');
                  setSelectedJenis('all');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  groupMode === 'sasaran'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Sasaran</span>
              </button>
              <button
                onClick={() => {
                  setGroupMode('jenis');
                  setSelectedSasaran('all');
                  setSelectedJenis('all');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  groupMode === 'jenis'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Rumpun</span>
              </button>
              <button
                onClick={() => {
                  setGroupMode('matrix');
                  setSelectedSasaran('all');
                  setSelectedJenis('all');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  groupMode === 'matrix'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Matriks</span>
              </button>
            </div>
          </div>
        </div>

        {/* STATS OVERVIEW CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
          <div className="bg-blue-50/70 dark:bg-blue-950/30 p-4 rounded-2xl border border-blue-200/60 dark:border-blue-900/50">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300 uppercase">
                Pelatihan ASN
              </span>
              <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="text-xl font-black text-blue-900 dark:text-blue-200 mt-1 font-mono">
              {countAsn} <span className="text-xs font-normal text-slate-400">Kategori</span>
            </div>
            <div className="text-[10px] text-blue-600/80 dark:text-blue-400 mt-0.5">
              SPBE, E-Audit & Manajerial ASN
            </div>
          </div>

          <div className="bg-emerald-50/70 dark:bg-emerald-950/30 p-4 rounded-2xl border border-emerald-200/60 dark:border-emerald-900/50">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 uppercase">
                Mahasiswa / Siswa
              </span>
              <GraduationCap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className="text-xl font-black text-emerald-900 dark:text-emerald-200 mt-1 font-mono">
              {countMhs} <span className="text-xs font-normal text-slate-400">Kategori</span>
            </div>
            <div className="text-[10px] text-emerald-600/80 dark:text-emerald-400 mt-0.5">
              Vokasi Siap Kerja & TIK Praktis
            </div>
          </div>

          <div className="bg-amber-50/70 dark:bg-amber-950/30 p-4 rounded-2xl border border-amber-200/60 dark:border-amber-900/50">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 uppercase">
                Peserta Umum / UMKM
              </span>
              <ShoppingBag className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="text-xl font-black text-amber-900 dark:text-amber-200 mt-1 font-mono">
              {countUmum} <span className="text-xs font-normal text-slate-400">Kategori</span>
            </div>
            <div className="text-[10px] text-amber-600/80 dark:text-amber-400 mt-0.5">
              Digital Marketing & Manajemen Bisnis
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase">
                Total Program
              </span>
              <Award className="w-4 h-4 text-purple-500" />
            </div>
            <div className="text-xl font-black text-slate-900 dark:text-white mt-1 font-mono">
              {totalClasses} <span className="text-xs font-normal text-slate-400">Kelas</span>
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
              {kategoris.length} Kategori Terakreditasi
            </div>
          </div>
        </div>
      </div>

      {/* FILTER & SEARCH TOOLBAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex-1 w-full relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari kategori, nama bidang, KBLI, atau deskripsi pelatihan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50 text-slate-900 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Sasaran Filter Dropdown */}
          <select
            value={selectedSasaran}
            onChange={(e) => setSelectedSasaran(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <option value="all">Semua Kelompok Sasaran</option>
            <option value="Pelatihan ASN">Pelatihan ASN (Pemerintahan & SPBE)</option>
            <option value="Mahasiswa / Siswa">Mahasiswa / Siswa (Vokasi & TIK)</option>
            <option value="Peserta Umum / UMKM">Peserta Umum / UMKM (Kewirausahaan)</option>
          </select>

          {/* Jenis Pelatihan Filter Dropdown */}
          <select
            value={selectedJenis}
            onChange={(e) => setSelectedJenis(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <option value="all">Semua Jenis Pelatihan</option>
            <option value="Sertifikasi Profesi BNSP">Sertifikasi Profesi BNSP</option>
            <option value="Vokasi & Keterampilan Praktis">Vokasi & Keterampilan Praktis</option>
            <option value="Tata Kelola SPBE & Digital Governance">Tata Kelola SPBE & Digital Governance</option>
            <option value="Kewirausahaan & Digital Marketing UMKM">Kewirausahaan & Digital Marketing UMKM</option>
            <option value="Teknologi Informasi & Multimedia">Teknologi Informasi & Multimedia</option>
            <option value="Kegiatan Penunjang Pendidikan & Riset">Kegiatan Penunjang Pendidikan & Riset</option>
          </select>

          <button
            onClick={handleOpenAdd}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah</span>
          </button>
        </div>
      </div>

      {/* ================= MODE 1: PENGELOMPOKAN KELOMPOK SASARAN ================= */}
      {groupMode === 'sasaran' && (
        <div className="space-y-8">
          {(['Pelatihan ASN', 'Mahasiswa / Siswa', 'Peserta Umum / UMKM'] as SasaranKategori[]).map(
            (sasaranKey) => {
              const list = groupedBySasaran[sasaranKey];
              if (selectedSasaran !== 'all' && selectedSasaran !== sasaranKey) return null;
              if (list.length === 0) return null;

              const badgeInfo = sasaranBadges[sasaranKey];
              const SasaranIcon = badgeInfo.icon;

              return (
                <div key={sasaranKey} className="space-y-4">
                  {/* SECTION HEADER */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl ${badgeInfo.bg} ${badgeInfo.text} border ${badgeInfo.border} flex items-center justify-center font-bold`}
                      >
                        <SasaranIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-lg font-black text-slate-900 dark:text-white">
                            Kategori: {sasaranKey}
                          </h2>
                          <span
                            className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${badgeInfo.bg} ${badgeInfo.text} border ${badgeInfo.border}`}
                          >
                            {list.length} Kategori Bidang
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {sasaranKey === 'Pelatihan ASN' &&
                            'Fokus kompetensi aparatur sipil negara, SPBE, pengawasan internal, tata kelola keuangan, dan sertifikasi TOT BNSP'}
                          {sasaranKey === 'Mahasiswa / Siswa' &&
                            'Fokus kesiapan kerja lulusan SMK/Perguruan Tinggi, TIK praktis, multimedia, software, dan literatur vokasi'}
                          {sasaranKey === 'Peserta Umum / UMKM' &&
                            'Fokus pertumbuhan omzet wirausaha, toko online, pemasaran medsos, manajemen SDM bisnis, dan perizinan usaha'}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleOpenAdd}
                      className="text-xs font-bold text-amber-600 hover:text-amber-500 flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Kategori</span>
                    </button>
                  </div>

                  {/* CARDS GRID */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {list.map((kat) => (
                      <CategoryCard
                        key={`${sasaranKey}-${kat.id}`}
                        kat={kat}
                        getIcon={getIcon}
                        jenisBadges={jenisBadges}
                        onEdit={() => handleOpenEdit(kat)}
                        onDelete={() => handleDelete(kat.id, kat.name)}
                      />
                    ))}
                  </div>
                </div>
              );
            }
          )}
        </div>
      )}

      {/* ================= MODE 2: PENGELOMPOKAN JENIS PELATIHAN ================= */}
      {groupMode === 'jenis' && (
        <div className="space-y-8">
          {jenisList.map((jenisKey) => {
            const list = filteredKategoris.filter((k) => k.jenisPelatihan === jenisKey);
            if (selectedJenis !== 'all' && selectedJenis !== jenisKey) return null;
            if (list.length === 0) return null;

            const badge = jenisBadges[jenisKey];

            return (
              <div key={jenisKey} className="space-y-4">
                {/* SECTION HEADER */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center font-bold">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-black text-slate-900 dark:text-white">
                          Rumpun: {jenisKey}
                        </h2>
                        <span
                          className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${badge.bg}`}
                        >
                          {list.length} Kategori
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Klasifikasi berdasarkan metodologi pembelajaran, regulasi SKKNI, dan standar kompetensi kerja nasional.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleOpenAdd}
                    className="text-xs font-bold text-amber-600 hover:text-amber-500 flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Kategori</span>
                  </button>
                </div>

                {/* CARDS GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {list.map((kat) => (
                    <CategoryCard
                      key={`${jenisKey}-${kat.id}`}
                      kat={kat}
                      getIcon={getIcon}
                      jenisBadges={jenisBadges}
                      onEdit={() => handleOpenEdit(kat)}
                      onDelete={() => handleDelete(kat.id, kat.name)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= MODE 3: MATRIKS LENGKAP DUA DIMENSI ================= */}
      {groupMode === 'matrix' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Matriks Klasifikasi Silang: Kelompok Sasaran vs Jenis Pelatihan
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Pemetaan komprehensif seluruh {kategoris.length} kategori pelatihan dan izin KBLI resmi LPK MSR Indonesia.
              </p>
            </div>

            <button
              onClick={handleOpenAdd}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Kategori Baru</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4 w-12 text-center">No</th>
                  <th className="p-4">Kode & Izin KBLI</th>
                  <th className="p-4">Nama Kategori Pelatihan</th>
                  <th className="p-4">Kelompok Sasaran Utama</th>
                  <th className="p-4">Jenis / Rumpun Pelatihan</th>
                  <th className="p-4 text-center">Jumlah Kelas</th>
                  <th className="p-4 text-center">Status Izin</th>
                  <th className="p-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
                {filteredKategoris.map((kat, idx) => (
                  <tr key={kat.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition">
                    <td className="p-4 text-center text-slate-400 font-mono">{idx + 1}</td>
                    <td className="p-4">
                      <span className="font-mono font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                        {kat.kbliRef || kat.code}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="font-extrabold text-slate-900 dark:text-white">{kat.name}</div>
                      <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{kat.description}</div>
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          kat.sasaranPeserta === 'Pelatihan ASN'
                            ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                            : kat.sasaranPeserta === 'Mahasiswa / Siswa'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                        }`}
                      >
                        {kat.sasaranPeserta}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                        {kat.jenisPelatihan}
                      </span>
                    </td>
                    <td className="p-4 text-center font-mono font-black text-amber-600 dark:text-amber-400">
                      {kat.courseCount} Kelas
                    </td>
                    <td className="p-4 text-center">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Terakreditasi
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-1 whitespace-nowrap">
                      <button
                        onClick={() => handleOpenEdit(kat)}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer"
                        title="Edit Kategori"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(kat.id, kat.name)}
                        className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/50 hover:bg-red-100 text-red-600 transition cursor-pointer"
                        title="Hapus Kategori"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= MODAL: EDIT & TAMBAH KATEGORI PELATIHAN ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[92vh] overflow-y-auto">
            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  <FolderKanban className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    {editingKategori ? 'Edit Kategori Pelatihan' : 'Tambah Kategori Pelatihan Baru'}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Konfigurasi nama bidang, kelompok sasaran, rumpun jenis, dan referensi KBLI resmi
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* NAMA KATEGORI & KODE */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Nama Kategori Pelatihan:
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Contoh: Digital Marketing UMKM & Content Creator"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-bold outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Kode Singkat:
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="Contoh: KAT-15"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              {/* REFERENSI IZIN KBLI & JENJANG KKNI */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Izin Klasifikasi KBLI Resmi:
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.kbliRef}
                    onChange={(e) => setFormData({ ...formData, kbliRef: e.target.value })}
                    placeholder="Contoh: KBLI 78425 - Pelatihan Kerja Bisnis"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-semibold outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Jenjang KKNI / Ref Standar:
                  </label>
                  <input
                    type="text"
                    value={formData.levelKkni}
                    onChange={(e) => setFormData({ ...formData, levelKkni: e.target.value })}
                    placeholder="Contoh: Jenjang KKNI Level 3 / 6"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              {/* KELOMPOK SASARAN PESERTA & JENIS PELATIHAN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Kelompok Sasaran Utama:
                  </label>
                  <select
                    value={formData.sasaranPeserta}
                    onChange={(e) => {
                      const newSasaran = e.target.value as SasaranKategori;
                      setFormData({
                        ...formData,
                        sasaranPeserta: newSasaran,
                        sasaranPesertaList: formData.sasaranPesertaList.includes(newSasaran)
                          ? formData.sasaranPesertaList
                          : [newSasaran, ...formData.sasaranPesertaList]
                      });
                    }}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-bold text-amber-600 dark:text-amber-400 outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    <option value="Pelatihan ASN">Pelatihan ASN (Pemerintahan & SPBE)</option>
                    <option value="Mahasiswa / Siswa">Mahasiswa / Siswa (Vokasi & TIK)</option>
                    <option value="Peserta Umum / UMKM">Peserta Umum / UMKM (Kewirausahaan)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Jenis & Rumpun Pelatihan:
                  </label>
                  <select
                    value={formData.jenisPelatihan}
                    onChange={(e) =>
                      setFormData({ ...formData, jenisPelatihan: e.target.value as JenisPelatihan })
                    }
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-bold outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    <option value="Sertifikasi Profesi BNSP">Sertifikasi Profesi BNSP</option>
                    <option value="Vokasi & Keterampilan Praktis">Vokasi & Keterampilan Praktis</option>
                    <option value="Tata Kelola SPBE & Digital Governance">
                      Tata Kelola SPBE & Digital Governance
                    </option>
                    <option value="Kewirausahaan & Digital Marketing UMKM">
                      Kewirausahaan & Digital Marketing UMKM
                    </option>
                    <option value="Teknologi Informasi & Multimedia">
                      Teknologi Informasi & Multimedia
                    </option>
                    <option value="Kegiatan Penunjang Pendidikan & Riset">
                      Kegiatan Penunjang Pendidikan & Riset
                    </option>
                  </select>
                </div>
              </div>

              {/* MULTI-SELECT CHECKBOXES FOR SASARAN */}
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Sasaran Tambahan (Dapat Memilih Lebih Dari Satu):
                </label>
                <div className="flex flex-wrap gap-2">
                  {(['Pelatihan ASN', 'Mahasiswa / Siswa', 'Peserta Umum / UMKM'] as SasaranKategori[]).map(
                    (sk) => {
                      const isChecked = formData.sasaranPesertaList.includes(sk);
                      return (
                        <label
                          key={sk}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border cursor-pointer text-[11px] font-semibold transition ${
                            isChecked
                              ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-300'
                              : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleSasaranCheckbox(sk)}
                            className="rounded text-amber-500 focus:ring-amber-500"
                          />
                          <span>{sk}</span>
                        </label>
                      );
                    }
                  )}
                </div>
              </div>

              {/* DESKRIPSI LENGKAP */}
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Deskripsi & Cakupan Silabus:
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Jelaskan silabus ringkas, indikator kelulusan, dan kompetensi yang dilatih..."
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              {/* PILIHAN IKON & WARNA TAMPILAN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {/* PILIHAN IKON */}
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1.5">
                    Pilih Ikon Simbol:
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {AVAILABLE_ICONS.map((ic) => {
                      const IconComp = ic.icon;
                      const isSelected = formData.iconName === ic.name;
                      return (
                        <button
                          key={ic.name}
                          type="button"
                          onClick={() => setFormData({ ...formData, iconName: ic.name })}
                          className={`flex items-center gap-1.5 p-2 rounded-xl border text-[10px] font-medium transition cursor-pointer ${
                            isSelected
                              ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold shadow-sm'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <IconComp className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{ic.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* PILIHAN WARNA GRADIENT */}
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1.5">
                    Pilih Tema Warna Kartu:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {AVAILABLE_COLORS.map((col) => {
                      const isSelected = formData.color === col.class;
                      return (
                        <button
                          key={col.label}
                          type="button"
                          onClick={() => setFormData({ ...formData, color: col.class })}
                          className={`flex items-center gap-2 p-2 rounded-xl border text-[11px] font-medium transition cursor-pointer ${
                            isSelected
                              ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-slate-900 dark:text-white font-bold ring-2 ring-amber-500/30'
                              : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <span className={`w-3.5 h-3.5 rounded-full ${col.preview} shrink-0`} />
                          <span className="truncate">{col.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* JUMLAH KELAS AWAL */}
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Jumlah Kelas Aktif Terbuka:
                </label>
                <input
                  type="number"
                  min={0}
                  value={formData.courseCount}
                  onChange={(e) =>
                    setFormData({ ...formData, courseCount: parseInt(e.target.value) || 0 })
                  }
                  className="w-32 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              {/* FOOTER ACTIONS */}
              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingKategori ? 'Simpan Perubahan' : 'Simpan Kategori Baru'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Subcomponent: Category Card with Edit & Delete actions
interface CategoryCardProps {
  kat: Kategori;
  getIcon: (name: string) => any;
  jenisBadges: Record<JenisPelatihan, { bg: string }>;
  onEdit: () => void;
  onDelete: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  kat,
  getIcon,
  jenisBadges,
  onEdit,
  onDelete
}) => {
  const badgeStyle = jenisBadges[kat.jenisPelatihan] || {
    bg: 'bg-slate-100 text-slate-700'
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4 group">
      <div className="space-y-3">
        {/* Top Badges Row */}
        <div className="flex items-start justify-between gap-2">
          <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${kat.color} text-white flex items-center justify-center shadow-lg shadow-blue-900/10 shrink-0 group-hover:scale-105 transition-transform`}
          >
            {getIcon(kat.iconName)}
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[10px] font-mono font-black bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded border border-slate-200/60 dark:border-slate-700">
              {kat.kbliRef || kat.code}
            </span>
            <span
              className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                kat.sasaranPeserta === 'Pelatihan ASN'
                  ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                  : kat.sasaranPeserta === 'Mahasiswa / Siswa'
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                  : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
              }`}
            >
              {kat.sasaranPeserta}
            </span>
          </div>
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
            {kat.name}
          </h3>
          <div className="mt-1">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${badgeStyle.bg}`}>
              {kat.jenisPelatihan}
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
          {kat.description}
        </p>
      </div>

      {/* Footer Info & Actions */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
        <span className="bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-2.5 py-1 rounded-lg font-mono text-[11px]">
          {kat.courseCount || 0} Kelas Aktif
        </span>

        {/* Edit & Delete Action Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onEdit}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-600 dark:text-slate-300 transition cursor-pointer flex items-center gap-1 text-[11px] font-bold px-2.5"
            title="Edit Kategori Ini"
          >
            <Edit2 className="w-3 h-3" />
            <span>Edit</span>
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-600 hover:text-white text-slate-400 hover:text-white transition cursor-pointer"
            title="Hapus Kategori"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
