import React, { useState, useMemo } from 'react';
import {
  Kelas,
  Kategori,
  Instruktur,
  Testimoni,
  User,
  RoleType,
  Materi,
  VideoMateri,
  Quiz,
  Jadwal,
  AuditLog
} from '../../types';
import { initialTestimonials } from '../../data/mockData';
import {
  BookOpen,
  Plus,
  Users,
  Calendar,
  Award,
  Sparkles,
  Filter,
  Star,
  MessageSquare,
  X,
  CheckCircle2,
  Lock,
  ArrowRight,
  ShieldAlert,
  Search,
  Check,
  PlayCircle,
  Layers,
  Clock,
  CheckSquare
} from 'lucide-react';
import { isUserEnrolledInClass } from '../../utils/enrollmentHelper';
import { PelatihanSubnav } from './PelatihanSubnav';

interface PelatihanKelasProps {
  kelases: Kelas[];
  setKelases: React.Dispatch<React.SetStateAction<Kelas[]>>;
  kategoris: Kategori[];
  instrukturs: Instruktur[];
  searchQuery: string;
  testimonials?: Testimoni[];
  setTestimonials?: React.Dispatch<React.SetStateAction<Testimoni[]>>;
  currentUser?: User | null;
  activeRole?: RoleType;
  onEnrollClass?: (kelasId: string) => void;
  onNavigateTab?: (tab: string, kelasId?: string) => void;
  materis?: Materi[];
  videos?: VideoMateri[];
  quizzes?: Quiz[];
  jadwals?: Jadwal[];
  onOpenReader?: (materi: Materi) => void;
  onOpenVideo?: (video: VideoMateri) => void;
  onOpenQuiz?: (quiz: Quiz) => void;
  selectedKelasId?: string;
  onSelectKelasId?: (kelasId: string) => void;
  onToggleKelasStatus?: (kelasId: string) => void;
  onAddAuditLog?: (log: Omit<AuditLog, 'id' | 'timestamp'>) => void;
}

export const PelatihanKelas: React.FC<PelatihanKelasProps> = ({
  kelases,
  setKelases,
  kategoris,
  instrukturs,
  searchQuery,
  testimonials = initialTestimonials,
  setTestimonials,
  currentUser,
  activeRole = 'admin',
  onEnrollClass,
  onNavigateTab,
  materis = [],
  videos = [],
  quizzes = [],
  jadwals = [],
  onOpenReader,
  onOpenVideo,
  onOpenQuiz,
  selectedKelasId = 'all',
  onSelectKelasId,
  onToggleKelasStatus,
  onAddAuditLog
}) => {
  const [localTestimonials, setLocalTestimonials] = useState<Testimoni[]>(testimonials);
  const activeTestimonials = setTestimonials ? testimonials : localTestimonials;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedKelasForTestimoni, setSelectedKelasForTestimoni] = useState<Kelas | null>(null);
  const [isAddingTestimoni, setIsAddingTestimoni] = useState(false);
  const [enrollSuccessId, setEnrollSuccessId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  };

  // Tab mode for Participants: 'enrolled' (Kelas Saya) vs 'all' (Katalog Seluruh Kelas)
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';
  const [participantViewMode, setParticipantViewMode] = useState<'enrolled' | 'all'>('enrolled');

  // Bulk Action States (for Administrator & Manager)
  const canBulkAction =
    !isParticipant &&
    (activeRole === 'admin' ||
      activeRole === 'manajer_pelatihan' ||
      activeRole === 'divisi_monev');

  const [selectedKelasIds, setSelectedKelasIds] = useState<string[]>([]);
  const [bulkToast, setBulkToast] = useState<string | null>(null);

  const showBulkToast = (msg: string) => {
    setBulkToast(msg);
    setTimeout(() => setBulkToast(null), 5000);
  };

  React.useEffect(() => {
    if (isParticipant) {
      setParticipantViewMode('enrolled');
    }
  }, [isParticipant, currentUser?.id]);

  const [newTesti, setNewTesti] = useState({
    pesertaName: '',
    pesertaTitle: '',
    rating: 5,
    comment: ''
  });

  const [formData, setFormData] = useState({
    title: '',
    code: '',
    kategoriId: kategoris[0]?.id || '',
    instrukturId: instrukturs[0]?.id || '',
    batch: 'Angkatan I - 2026',
    type: 'Blended' as 'Online' | 'Offline' | 'Blended',
    quota: 35,
    jpTotal: 36,
    startDate: '2026-08-15',
    endDate: '2026-08-30',
    price: 3500000
  });

  const handleAddTestimoniSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedKelasForTestimoni) return;
    const created: Testimoni = {
      id: `TST-${Date.now()}`,
      kelasId: selectedKelasForTestimoni.id,
      kelasTitle: selectedKelasForTestimoni.title,
      pesertaName: newTesti.pesertaName || currentUser?.name || 'Peserta LPK MSR',
      pesertaTitle: newTesti.pesertaTitle || (currentUser?.skpd ? `${currentUser.skpd}` : 'Peserta Program Pelatihan'),
      rating: newTesti.rating,
      date: new Date().toISOString().split('T')[0],
      comment: newTesti.comment,
      batch: selectedKelasForTestimoni.batch
    };
    if (setTestimonials) {
      setTestimonials([created, ...testimonials]);
    } else {
      setLocalTestimonials([created, ...localTestimonials]);
    }
    setNewTesti({ pesertaName: '', pesertaTitle: '', rating: 5, comment: '' });
    setIsAddingTestimoni(false);
  };

  const handleEnroll = (kelasId: string) => {
    if (onEnrollClass) {
      onEnrollClass(kelasId);
    } else {
      // Local fallback
      setKelases((prev) =>
        prev.map((k) => {
          if (k.id === kelasId) {
            const currentUsers = k.enrolledUserIds || [];
            if (currentUser && !currentUsers.includes(currentUser.id)) {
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
    }
    setEnrollSuccessId(kelasId);
    setTimeout(() => setEnrollSuccessId(null), 3000);
  };

  // Enrolled count for participant
  const enrolledClassesCount = useMemo(() => {
    return kelases.filter((k) => isUserEnrolledInClass(k, currentUser, activeRole)).length;
  }, [kelases, currentUser, activeRole]);

  // Filtered classes by search and participant view mode
  const filtered = useMemo(() => {
    return kelases.filter((k) => {
      const matchSearch =
        k.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        k.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        k.batch.toLowerCase().includes(searchQuery.toLowerCase()) ||
        k.kategoriName.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchSearch) return false;

      // If participant and in 'enrolled' tab, only show enrolled classes!
      if (isParticipant && participantViewMode === 'enrolled') {
        return isUserEnrolledInClass(k, currentUser, activeRole);
      }

      return true;
    });
  }, [kelases, searchQuery, isParticipant, participantViewMode, currentUser, activeRole]);

  const isAllSelected = useMemo(() => {
    return filtered.length > 0 && filtered.every((k) => selectedKelasIds.includes(k.id));
  }, [filtered, selectedKelasIds]);

  const handleToggleSelectAllKelases = () => {
    if (isAllSelected) {
      setSelectedKelasIds([]);
    } else {
      setSelectedKelasIds(filtered.map((k) => k.id));
    }
  };

  const handleToggleSelectKelas = (id: string) => {
    setSelectedKelasIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkUpdateStatus = (
    newStatus: 'Berjalan' | 'Selesai' | 'Segera Hadir' | 'Pendaftaran'
  ) => {
    if (selectedKelasIds.length === 0) return;
    const selectedCount = selectedKelasIds.length;

    setKelases((prev) =>
      prev.map((k) => (selectedKelasIds.includes(k.id) ? { ...k, status: newStatus } : k))
    );

    onAddAuditLog?.({
      actorName: currentUser?.name || 'Administrator LPK MSR',
      actorRole: activeRole,
      actorNip: currentUser?.nip || '199003252014021001',
      division: 'Administrator LPK MSR',
      actionType: 'BULK_UPDATE_KELAS',
      targetEntity: `${selectedCount} Program Kelas Pelatihan Diklat`,
      details: `Bulk Update Status Kelas: Mengubah status ${selectedCount} program kelas menjadi "${newStatus}".`,
      status: 'SUCCESS'
    });

    showBulkToast(
      `Berhasil memperbarui status ${selectedCount} program kelas serentak menjadi "${newStatus}"!`
    );
    setSelectedKelasIds([]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const kat = kategoris.find((c) => c.id === formData.kategoriId);
    const ins = instrukturs.find((i) => i.id === formData.instrukturId);
    const newKelas: Kelas = {
      id: `KLS-${Date.now()}`,
      ...formData,
      kategoriName: kat ? kat.name : 'General',
      instrukturName: ins ? ins.name : 'Master Trainer MSR',
      enrolled: 1,
      status: 'Pendaftaran',
      enrolledUserIds: currentUser ? [currentUser.id] : [],
      enrolledEmails: currentUser ? [currentUser.email.toLowerCase()] : []
    };
    setKelases([newKelas, ...kelases]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* HEADER ROW */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <BookOpen className="w-3.5 h-3.5" />
              {isParticipant ? 'Portal Kelas Peserta Diklat' : 'Manajemen Kelas Pelatihan & Batch'}
            </span>
            {isParticipant && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-mono">
                Hak Akses: Terdaftar di {enrolledClassesCount} Kelas
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            {isParticipant ? 'Kelas Pelatihan yang Diikuti' : 'Manajemen Kelas Pelatihan & Batch'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isParticipant
              ? `Akun Anda dibatasi sesuai dengan kelas pelatihan yang Anda ikuti. Materi modul, jadwal sesi Zoom, dan ujian CBT terkunci khusus kelas terdaftar.`
              : 'Pengelolaan program pelatihan vokasi, SPBE Pemkab Sumedang, & Sertifikasi Metodologi BNSP'}
          </p>
        </div>

        {/* Action Button: Buka Kelas Baru (Only for Admin & Manager) */}
        {!isParticipant && (activeRole === 'admin' || activeRole === 'manajer_pelatihan' || activeRole === 'divisi_monev') && (
          <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
            <button
              type="button"
              onClick={handleToggleSelectAllKelases}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                isAllSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow font-black'
                  : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
              title="Pilih seluruh kelas yang tampil untuk pembaruan status masal"
            >
              <CheckSquare className="w-3.5 h-3.5 text-amber-500" />
              <span>{isAllSelected ? 'Batalkan Semua' : `Pilih Semua (${filtered.length})`}</span>
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Buka Kelas Baru
            </button>
          </div>
        )}
      </div>

      {/* PELATIHAN SYNCHRONIZED SUBNAV */}
      <PelatihanSubnav
        activeSubpanel="kelas"
        onNavigateSubpanel={(tab, kId) => {
          if (onNavigateTab) onNavigateTab(tab, kId);
        }}
        kelases={kelases}
        selectedKelasId={selectedKelasId}
        onSelectKelasId={(kId) => {
          if (onSelectKelasId) onSelectKelasId(kId);
        }}
        currentUser={currentUser}
        activeRole={activeRole}
        onToggleKelasStatus={onToggleKelasStatus}
      />

      {/* BULK ACTION TOAST BANNER */}
      {bulkToast && (
        <div className="p-4 rounded-2xl bg-slate-900 border border-amber-500/50 text-white shadow-xl flex items-center justify-between gap-3 text-xs animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">
              <Layers className="w-4 h-4" />
            </span>
            <div>
              <div className="font-extrabold text-amber-400 flex items-center gap-1.5">
                <span>Aksi Masal Status Kelas Berhasil:</span>
                <span className="text-[10px] px-2 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono">
                  TERCATAT DI AUDIT LOG
                </span>
              </div>
              <div className="text-slate-300 text-[11px] mt-0.5">{bulkToast}</div>
            </div>
          </div>
          <button
            onClick={() => setBulkToast(null)}
            className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* PARTICIPANT RESTRICTION BANNER & TAB TOGGLE */}
      {isParticipant && (
        <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 space-y-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-sm text-white">
                    Batasan Akun Peserta Aktif
                  </h3>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono font-bold">
                    Peserta: {currentUser?.name}
                  </span>
                </div>
                <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
                  Sesuai kebijakan keamanan LMS LPK MSR, akun Anda hanya dapat mengakses aktivitas belajar (Modul SKKNI, Video HLS, Presensi GPS, dan CBT Exam) pada <strong>kelas pelatihan yang sedang Anda ikuti</strong>.
                </p>
              </div>
            </div>

            {/* TAB SELECTOR: KELAS SAYA vs SELURUH KELAS */}
            <div className="flex items-center gap-2 p-1.5 bg-slate-950 rounded-2xl border border-slate-800 self-start lg:self-center shrink-0">
              <button
                onClick={() => setParticipantViewMode('enrolled')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                  participantViewMode === 'enrolled'
                    ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Kelas Saya yang Diikuti ({enrolledClassesCount})</span>
              </button>
              <button
                onClick={() => setParticipantViewMode('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                  participantViewMode === 'all'
                    ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Katalog Seluruh Kelas ({kelases.length})</span>
              </button>
            </div>
          </div>

          {enrollSuccessId && (
            <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Berhasil mendaftar ke kelas! Anda kini memiliki akses penuh ke seluruh modul dan jadwal kelas ini.</span>
            </div>
          )}

          {toastMsg && (
            <div className="p-3 bg-amber-500/20 border border-amber-500/40 rounded-2xl text-amber-300 text-xs font-bold flex items-center gap-2 animate-fadeIn">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{toastMsg}</span>
            </div>
          )}
        </div>
      )}

      {/* EMPTY STATE IF ENROLLED FILTER IS EMPTY */}
      {filtered.length === 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center">
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              {isParticipant && participantViewMode === 'enrolled'
                ? 'Belum Ada Kelas yang Diikuti'
                : 'Kelas Tidak Ditemukan'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {isParticipant && participantViewMode === 'enrolled'
                ? 'Anda belum terdaftar pada kelas aktif. Silakan beralih ke tab "Katalog Seluruh Kelas" untuk memilih dan mengikuti kelas baru.'
                : 'Coba ubah kata kunci pencarian Anda untuk menemukan kelas pelatihan yang sesuai.'}
            </p>
          </div>
          {isParticipant && participantViewMode === 'enrolled' && (
            <button
              onClick={() => setParticipantViewMode('all')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs px-5 py-2.5 rounded-xl transition shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              <Users className="w-4 h-4" /> Buka Katalog Seluruh Kelas
            </button>
          )}
        </div>
      )}

      {/* CLASSES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((kls) => {
          const classTesti = activeTestimonials.filter((t) => t.kelasId === kls.id);
          const count = classTesti.length;
          const isEnrolled = isUserEnrolledInClass(kls, currentUser, activeRole);
          const isSelected = selectedKelasIds.includes(kls.id);

          return (
            <div
              key={kls.id}
              className={`bg-white dark:bg-slate-900 rounded-3xl border overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between relative ${
                isSelected
                  ? 'ring-2 ring-amber-500 border-amber-500 bg-amber-50/10 dark:bg-amber-950/20'
                  : isParticipant && isEnrolled
                  ? 'border-emerald-500/60 dark:border-emerald-500/40 ring-1 ring-emerald-500/20'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="p-6 space-y-4">
                {/* BULK SELECTION CHECKBOX (FOR ADMIN & MANAGER) */}
                {canBulkAction && (
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelectKelas(kls.id)}
                        className="w-4 h-4 rounded text-amber-500 cursor-pointer accent-amber-500"
                      />
                      <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-300">
                        {isSelected ? 'Terpilih Masal' : 'Pilih Kelas'}
                      </span>
                    </label>
                    <span
                      className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-full uppercase ${
                        kls.status === 'Berjalan'
                          ? 'bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300'
                          : kls.status === 'Selesai'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300'
                      }`}
                    >
                      Status: {kls.status}
                    </span>
                  </div>
                )}

                {/* TOP BADGES */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-extrabold bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-2.5 py-1 rounded-md uppercase">
                      {kls.batch}
                    </span>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-2 truncate max-w-[200px]">
                      {kls.kategoriName}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={`text-[10px] font-black px-2.5 py-1 rounded-full ${
                        kls.type === 'Blended'
                          ? 'bg-purple-100 dark:bg-purple-950 text-purple-900 dark:text-purple-300'
                          : kls.type === 'Online'
                          ? 'bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300'
                          : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300'
                      }`}
                    >
                      {kls.type}
                    </span>
                    {isParticipant && (
                      <span
                        className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                          isEnrolled
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {isEnrolled ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-500" /> Terdaftar (Akses Penuh)
                          </>
                        ) : (
                          <>
                            <Lock className="w-3 h-3" /> Belum Diikuti
                          </>
                        )}
                      </span>
                    )}
                  </div>
                </div>

                {/* TITLE */}
                <h3 className="font-extrabold text-slate-900 dark:text-white text-base leading-snug line-clamp-2">
                  {kls.title}
                </h3>

                {/* INSTRUCTOR & DATES */}
                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Instruktur:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[180px]">
                      {kls.instrukturName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Jam Pelajaran:</span>
                    <span className="font-extrabold text-blue-900 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded font-mono">
                      {kls.jpTotal} JP
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Jadwal:</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {kls.startDate} s/d {kls.endDate}
                    </span>
                  </div>
                </div>

                {/* Testimonial Button & Rating */}
                <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-slate-700 dark:text-slate-300 font-extrabold ml-1 text-xs">5.0</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedKelasForTestimoni(kls);
                      setIsAddingTestimoni(false);
                    }}
                    className="text-amber-700 dark:text-amber-400 bg-amber-100/80 dark:bg-amber-950/60 hover:bg-amber-200 font-extrabold text-[11px] px-2.5 py-1 rounded-xl transition flex items-center gap-1 cursor-pointer"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>{count} Testimoni</span>
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
                    <span>Kuota Terisi</span>
                    <span className="font-mono">
                      {kls.enrolled}/{kls.quota} Peserta
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isEnrolled ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${Math.min(100, (kls.enrolled / kls.quota) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* SYNCHRONIZED LEARNING PACKAGE BAR (SINKRONISASI KELAS & BATCH) */}
                {(() => {
                  const linkedMateri = materis.find((m) => m.kelasId === kls.id);
                  const linkedVideo = videos.find((v) => v.kelasId === kls.id);
                  const linkedJadwal = jadwals.find((j) => j.kelasId === kls.id);
                  const linkedQuiz = quizzes.find((q) => q.kelasId === kls.id);

                  return (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <Layers className="w-3 h-3 text-amber-500" /> Paket Pembelajaran Terintegrasi:
                        </span>
                        <span className="text-amber-500 font-mono">5 Subpanel</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                        {/* 1. Modul Digital */}
                        <button
                          onClick={() => {
                            if (isParticipant && !isEnrolled) {
                              showToast(`Modul Ajar ini khusus peserta terdaftar di kelas "${kls.title}". Silakan ikuti kelas terlebih dahulu.`);
                              return;
                            }
                            if (linkedMateri && onOpenReader) {
                              onOpenReader(linkedMateri);
                            } else if (onNavigateTab) {
                              onNavigateTab('pelatihan-materi', kls.id);
                            }
                          }}
                          className="py-1 px-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-between transition cursor-pointer border border-blue-200/50 dark:border-blue-900/40"
                          title={linkedMateri?.title || 'Modul Digital Ajar'}
                        >
                          <span className="flex items-center gap-1 truncate">
                            <BookOpen className="w-3 h-3 text-blue-500 shrink-0" />
                            <span className="truncate">Modul Ajar</span>
                          </span>
                          <span className="text-[9px] font-mono text-blue-500 font-black shrink-0">1 Modul</span>
                        </button>

                        {/* 2. Video Pembelajaran */}
                        <button
                          onClick={() => {
                            if (isParticipant && !isEnrolled) {
                              showToast(`Video Pembelajaran ini khusus peserta terdaftar di kelas "${kls.title}". Silakan ikuti kelas terlebih dahulu.`);
                              return;
                            }
                            if (linkedVideo && onOpenVideo) {
                              onOpenVideo(linkedVideo);
                            } else if (onNavigateTab) {
                              onNavigateTab('pelatihan-video', kls.id);
                            }
                          }}
                          className="py-1 px-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-bold flex items-center justify-between transition cursor-pointer border border-amber-200/50 dark:border-amber-900/40"
                          title={linkedVideo?.title || 'Video Pembelajaran'}
                        >
                          <span className="flex items-center gap-1 truncate">
                            <PlayCircle className="w-3 h-3 text-amber-500 shrink-0" />
                            <span className="truncate">Video Sesi</span>
                          </span>
                          <span className="text-[9px] font-mono text-amber-600 font-black shrink-0">{linkedVideo?.duration || 'HD'}</span>
                        </button>

                        {/* 3. Jadwal Sesi */}
                        <button
                          onClick={() => {
                            if (onNavigateTab) onNavigateTab('pelatihan-jadwal', kls.id);
                          }}
                          className="py-1 px-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 dark:hover:bg-purple-900/40 text-purple-700 dark:text-purple-300 font-bold flex items-center justify-between transition cursor-pointer border border-purple-200/50 dark:border-purple-900/40"
                          title={linkedJadwal?.topic || 'Jadwal Sesi Tatap Muka'}
                        >
                          <span className="flex items-center gap-1 truncate">
                            <Calendar className="w-3 h-3 text-purple-500 shrink-0" />
                            <span className="truncate">Jadwal Sesi</span>
                          </span>
                          <span className="text-[9px] font-mono text-purple-500 font-black shrink-0">{linkedJadwal?.date ? linkedJadwal.date.split('-').slice(1).join('/') : 'Live'}</span>
                        </button>

                        {/* 4. Quiz CBT */}
                        <button
                          onClick={() => {
                            if (linkedQuiz && onOpenQuiz) {
                              onOpenQuiz(linkedQuiz);
                            } else if (onNavigateTab) {
                              onNavigateTab('pelatihan-quiz', kls.id);
                            }
                          }}
                          className="py-1 px-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-between transition cursor-pointer border border-emerald-200/50 dark:border-emerald-900/40"
                          title={linkedQuiz?.title || 'Quiz & CBT'}
                        >
                          <span className="flex items-center gap-1 truncate">
                            <Award className="w-3 h-3 text-emerald-500 shrink-0" />
                            <span className="truncate">CBT Exam</span>
                          </span>
                          <span className="text-[9px] font-mono text-emerald-600 font-black shrink-0">{linkedQuiz?.totalQuestions || 4} Q</span>
                        </button>

                        {/* 5. E-Sertifikat Digital */}
                        <button
                          onClick={() => {
                            if (onNavigateTab) {
                              onNavigateTab('pelatihan-sertifikat', kls.id);
                            }
                          }}
                          className={`col-span-2 py-1.5 px-2.5 rounded-xl font-bold flex items-center justify-between transition cursor-pointer border ${
                            kls.status === 'Selesai'
                              ? 'bg-emerald-100/90 dark:bg-emerald-950/80 hover:bg-emerald-200 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800'
                              : 'bg-amber-50/80 dark:bg-slate-800/80 hover:bg-amber-100/80 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-slate-700/60'
                          }`}
                          title="Buka Pratinjau & Terbitkan E-Sertifikat Digital Resmi"
                        >
                          <span className="flex items-center gap-1.5 truncate">
                            <Award className={`w-3.5 h-3.5 shrink-0 ${kls.status === 'Selesai' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-500'}`} />
                            <span className="truncate">E-Sertifikat Digital & Transkrip JP</span>
                          </span>
                          <span className={`text-[9px] font-black px-1.5 py-0.5 rounded flex items-center gap-1 shrink-0 ${
                            kls.status === 'Selesai'
                              ? 'bg-emerald-600 text-white font-mono'
                              : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                          }`}>
                            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                            <span>{kls.status === 'Selesai' ? 'Selesai (Siap Unduh)' : 'Siap Diterbitkan'}</span>
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* CARD FOOTER */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold">
                <span className="text-emerald-700 dark:text-emerald-400 font-mono">
                  {kls.price === 0 ? 'GRATIS' : `Rp ${kls.price.toLocaleString('id-ID')}`}
                </span>

                {isParticipant ? (
                  isEnrolled ? (
                    <span className="px-3 py-1 rounded-xl text-[10px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Terdaftar Aktif
                    </span>
                  ) : (
                    <button
                      onClick={() => handleEnroll(kls.id)}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-3.5 py-1.5 rounded-xl text-[11px] font-black transition shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Ikuti Kelas Ini
                    </button>
                  )
                ) : (
                  <span
                    className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase ${
                      kls.status === 'Berjalan'
                        ? 'bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300'
                        : kls.status === 'Selesai'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300'
                        : 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300'
                    }`}
                  >
                    {kls.status}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* CREATE NEW CLASS MODAL (Admin & Manager) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Buka Kelas Pelatihan Baru</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tambahkan program diklat baru ke katalog LPK MSR Indonesia
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Judul Kelas Pelatihan:</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Contoh: Digital Marketing & Toko Online Shopee UMKM"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Kode Kelas:</label>
                  <input
                    type="text"
                    required
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="UMKM-2026-M2"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white font-mono outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Batch / Angkatan:</label>
                  <input
                    type="text"
                    required
                    value={formData.batch}
                    onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Kategori Pelatihan:</label>
                  <select
                    value={formData.kategoriId}
                    onChange={(e) => setFormData({ ...formData, kategoriId: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    {kategoris.map((kat) => (
                      <option key={kat.id} value={kat.id}>
                        {kat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Instruktur Trainer:</label>
                  <select
                    value={formData.instrukturId}
                    onChange={(e) => setFormData({ ...formData, instrukturId: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    {instrukturs.map((ins) => (
                      <option key={ins.id} value={ins.id}>
                        {ins.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Metode:</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white outline-none"
                  >
                    <option value="Online">Online Zoom</option>
                    <option value="Offline">Tatap Muka</option>
                    <option value="Blended">Blended (Hybrid)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Jam Pelajaran:</label>
                  <input
                    type="number"
                    value={formData.jpTotal}
                    onChange={(e) => setFormData({ ...formData, jpTotal: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white font-mono outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Kuota Peserta:</label>
                  <input
                    type="number"
                    value={formData.quota}
                    onChange={(e) => setFormData({ ...formData, quota: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-900 dark:text-white font-mono outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-5 py-2 rounded-xl transition shadow-md cursor-pointer"
                >
                  Simpan & Rilis Kelas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TESTIMONIAL MODAL */}
      {selectedKelasForTestimoni && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Testimoni Peserta: {selectedKelasForTestimoni.title}
                </h3>
                <span className="text-xs text-slate-400">{selectedKelasForTestimoni.batch}</span>
              </div>
              <button
                onClick={() => setSelectedKelasForTestimoni(null)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-60 overflow-y-auto space-y-3 pr-2">
              {activeTestimonials
                .filter((t) => t.kelasId === selectedKelasForTestimoni.id)
                .map((testi) => (
                  <div
                    key={testi.id}
                    className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 dark:text-white">{testi.pesertaName}</span>
                      <div className="flex text-amber-400">
                        {[...Array(testi.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-400">{testi.pesertaTitle}</div>
                    <p className="text-slate-600 dark:text-slate-300 italic text-[11px]">"{testi.comment}"</p>
                  </div>
                ))}
            </div>

            {!isAddingTestimoni ? (
              <button
                onClick={() => setIsAddingTestimoni(true)}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-2.5 rounded-xl text-xs transition cursor-pointer"
              >
                + Tulis Ulasan / Testimoni Kelas Ini
              </button>
            ) : (
              <form onSubmit={handleAddTestimoniSubmit} className="space-y-3 text-xs pt-3 border-t border-slate-100 dark:border-slate-800">
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap Anda"
                  value={newTesti.pesertaName || currentUser?.name || ''}
                  onChange={(e) => setNewTesti({ ...newTesti, pesertaName: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white outline-none"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Tuliskan pengalaman belajar Anda di kelas ini..."
                  value={newTesti.comment}
                  onChange={(e) => setNewTesti({ ...newTesti, comment: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-slate-900 dark:text-white outline-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingTestimoni(false)}
                    className="px-3 py-1.5 rounded-xl text-slate-400 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-1.5 rounded-xl cursor-pointer"
                  >
                    Kirim Ulasan
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* FLOATING BULK ACTION TOOLBAR (PELATIHAN KELAS) */}
      {canBulkAction && selectedKelasIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-950/95 backdrop-blur-md text-white border border-amber-500/50 rounded-2xl px-5 py-3 shadow-2xl flex items-center gap-3.5 flex-wrap max-w-4xl animate-slideUp">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center font-mono">
              {selectedKelasIds.length}
            </span>
            <span className="text-xs font-bold whitespace-nowrap">Kelas Terpilih</span>
          </div>

          <div className="h-4 w-px bg-slate-700 hidden sm:block"></div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => handleBulkUpdateStatus('Berjalan')}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs flex items-center gap-1.5 transition cursor-pointer shadow-sm active:scale-95"
              title="Ubah status seluruh kelas terpilih menjadi Berjalan"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Set "Berjalan" Masal</span>
            </button>

            <button
              type="button"
              onClick={() => handleBulkUpdateStatus('Selesai')}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-1.5 transition cursor-pointer shadow-sm active:scale-95"
              title="Ubah status seluruh kelas terpilih menjadi Selesai (Membuka E-Sertifikat Resmi)"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Set "Selesai" (Buka E-Sertifikat)</span>
            </button>

            <button
              type="button"
              onClick={() => handleBulkUpdateStatus('Segera Hadir')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer border border-slate-700 active:scale-95"
              title="Ubah status seluruh kelas terpilih menjadi Segera Hadir"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Set "Segera Hadir"</span>
            </button>

            <button
              type="button"
              onClick={() => handleBulkUpdateStatus('Pendaftaran')}
              className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-sm active:scale-95"
              title="Buka status Pendaftaran untuk seluruh kelas terpilih"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Buka Pendaftaran</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedKelasIds([])}
              className="px-2.5 py-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-bold transition cursor-pointer"
              title="Batalkan pilihan"
            >
              Batalkan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
