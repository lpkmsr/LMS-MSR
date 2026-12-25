import React, { useState, useMemo } from 'react';
import { Jadwal, Kelas, User, RoleType, Materi, VideoMateri, Quiz } from '../../types';
import {
  Calendar,
  Clock,
  MapPin,
  GraduationCap,
  Video as VideoIcon,
  CheckCircle2,
  Lock,
  ShieldCheck,
  BookOpen,
  PlayCircle,
  Award,
  Layers,
  ArrowRight,
  Info,
  X
} from 'lucide-react';
import { getUserEnrolledClassTitles } from '../../utils/enrollmentHelper';
import { PelatihanSubnav } from './PelatihanSubnav';

interface PelatihanJadwalProps {
  jadwals: Jadwal[];
  kelases?: Kelas[];
  currentUser?: User | null;
  activeRole?: RoleType;
  openModal?: (modalId: string) => void;
  materis?: Materi[];
  videos?: VideoMateri[];
  quizzes?: Quiz[];
  onOpenReader?: (materi: Materi) => void;
  onOpenVideo?: (video: VideoMateri) => void;
  onOpenQuiz?: (quiz: Quiz) => void;
  onNavigateTab?: (tab: string, classId?: string) => void;
  selectedKelasId?: string;
  onSelectKelasId?: (kelasId: string) => void;
  onToggleKelasStatus?: (kelasId: string) => void;
}

export const PelatihanJadwal: React.FC<PelatihanJadwalProps> = ({
  jadwals,
  kelases = [],
  currentUser,
  activeRole = 'admin',
  openModal,
  materis = [],
  videos = [],
  quizzes = [],
  onOpenReader,
  onOpenVideo,
  onOpenQuiz,
  onNavigateTab,
  selectedKelasId = 'all',
  onSelectKelasId,
  onToggleKelasStatus
}) => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';
  const [filterEnrolledOnly, setFilterEnrolledOnly] = useState<boolean>(isParticipant);
  const [searchQuery, setSearchQuery] = useState('');
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  // Get enrolled class titles
  const enrolledClassTitles = useMemo(() => {
    return getUserEnrolledClassTitles(kelases, currentUser, activeRole);
  }, [kelases, currentUser, activeRole]);

  const isScheduleEnrolled = (j: Jadwal): boolean => {
    if (!isParticipant) return true;
    if (enrolledClassTitles.length === 0) return true;
    return enrolledClassTitles.some((title) =>
      j.kelasTitle.toLowerCase().includes(title.toLowerCase()) ||
      title.toLowerCase().includes(j.kelasTitle.toLowerCase())
    );
  };

  const filteredJadwals = useMemo(() => {
    return jadwals.filter((j) => {
      const matchSearch =
        j.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        j.kelasTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        j.instrukturName.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchSearch) return false;

      // Specific class filter if selected
      if (selectedKelasId && selectedKelasId !== 'all') {
        const targetKelas = kelases.find((k) => k.id === selectedKelasId);
        if (j.kelasId && j.kelasId === selectedKelasId) return true;
        if (targetKelas) {
          const kTitle = targetKelas.title.toLowerCase();
          const jTitle = j.kelasTitle.toLowerCase();
          return kTitle === jTitle || kTitle.includes(jTitle) || jTitle.includes(kTitle);
        }
        return false;
      }

      if (filterEnrolledOnly && isParticipant) {
        return isScheduleEnrolled(j);
      }

      return true;
    });
  }, [jadwals, searchQuery, selectedKelasId, kelases, filterEnrolledOnly, isParticipant, enrolledClassTitles]);

  const showToast = (msg: string) => {
    setNoticeMessage(msg);
    setTimeout(() => setNoticeMessage(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* TOAST NOTICE */}
      {noticeMessage && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 border border-amber-500/40 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fadeIn">
          <Info className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-xs font-semibold">{noticeMessage}</span>
          <button
            onClick={() => setNoticeMessage(null)}
            className="p-1 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <Calendar className="w-3.5 h-3.5" />
              Jadwal Sesi Terintegrasi Pelatihan
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-mono">
              Tersinkronisasi Modul, Video & CBT
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Jadwal Sesi & Sinkronisasi Paket Pembelajaran
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Akses langsung pertemuan Zoom, Modul Digital Ajar, Video Studio rekaman, dan Ujian CBT sesuai Kelas & Batch
          </p>
        </div>

        {/* PARTICIPANT TOGGLE FILTER */}
        {isParticipant && (
          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 self-start sm:self-auto text-xs">
            <button
              onClick={() => setFilterEnrolledOnly(true)}
              className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer ${
                filterEnrolledOnly
                  ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Jadwal Kelas Saya ({jadwals.filter(isScheduleEnrolled).length})</span>
            </button>
            <button
              onClick={() => setFilterEnrolledOnly(false)}
              className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer ${
                !filterEnrolledOnly
                  ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Semua Agenda ({jadwals.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* PELATIHAN SYNCHRONIZED SUBNAV */}
      <PelatihanSubnav
        activeSubpanel="jadwal"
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
        counts={{
          jadwal: filteredJadwals.length,
          materi: materis.length,
          video: videos.length,
          quiz: quizzes.length
        }}
        onToggleKelasStatus={onToggleKelasStatus}
      />

      {/* SEARCH BAR */}
      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Cari topik sesi, judul kelas, atau nama trainer..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        />
      </div>

      {/* PARTICIPANT ENROLLMENT INFO BANNER */}
      {isParticipant && (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Tautan Zoom & Presensi GPS hanya aktif untuk sesi dari kelas yang <strong>terdaftar pada akun Anda</strong>: <span className="text-amber-400 font-bold">{enrolledClassTitles.join(', ') || 'Belum Terdaftar'}</span>.
            </span>
          </div>
        </div>
      )}

      {/* SCHEDULES LIST WITH SYNCHRONIZED MATERIALS */}
      <div className="space-y-5">
        {filteredJadwals.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
            <p className="font-extrabold text-sm text-slate-900 dark:text-white">Tidak ada jadwal sesi yang cocok</p>
            <p className="text-xs text-slate-400">
              {isParticipant && filterEnrolledOnly
                ? 'Tidak ada agenda mendatang untuk kelas yang sedang Anda ikuti.'
                : 'Coba ubah filter pencarian.'}
            </p>
          </div>
        ) : (
          filteredJadwals.map((j) => {
            const enrolled = isScheduleEnrolled(j);
            const linkedKelas = kelases.find((k) => k.id === j.kelasId);
            const linkedMateri = materis.find((m) => m.kelasId === j.kelasId);
            const linkedVideo = videos.find((v) => v.kelasId === j.kelasId);
            const linkedQuiz = quizzes.find((q) => q.kelasId === j.kelasId);

            return (
              <div
                key={j.id}
                className={`bg-white dark:bg-slate-900 rounded-3xl border p-6 shadow-sm hover:shadow-md transition space-y-5 ${
                  isParticipant && enrolled
                    ? 'border-emerald-500/50 dark:border-emerald-500/30 ring-1 ring-emerald-500/20'
                    : 'border-slate-200/80 dark:border-slate-800'
                }`}
              >
                {/* TOP ROW: HEADER INFO & STATUS */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-black bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 px-2.5 py-0.5 rounded">
                        {j.kelasTitle}
                      </span>
                      {linkedKelas && (
                        <span className="text-[10px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 px-2 py-0.5 rounded">
                          {linkedKelas.batch}
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          j.status === 'Berlangsung'
                            ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 animate-pulse'
                            : j.status === 'Selesai'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {j.status}
                      </span>
                      {isParticipant && (
                        <span
                          className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                            enrolled
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                          }`}
                        >
                          {enrolled ? <CheckCircle2 className="w-3 h-3 text-emerald-500" /> : <Lock className="w-3 h-3" />}
                          {enrolled ? 'Kelas Terdaftar' : 'Bukan Kelas Anda'}
                        </span>
                      )}
                    </div>

                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base">{j.topic}</h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 font-medium pt-1">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-amber-500" />
                        <span>{j.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span>{j.timeStart} - {j.timeEnd} WIB</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-emerald-500" />
                        <span>
                          Trainer: <strong className="text-slate-800 dark:text-slate-200">{j.instrukturName}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* ROOM ACCESS BOX */}
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700 text-xs space-y-2 shrink-0 md:min-w-[260px]">
                    <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-rose-500" />
                      <span className="truncate max-w-[220px]">{j.location}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Metode Sesi: <strong>{j.type}</strong>
                    </div>

                    {isParticipant ? (
                      enrolled ? (
                        <button
                          onClick={() => {
                            showToast(`Membuka Ruang Zoom Resmi untuk Sesi: ${j.topic} (Meeting ID aktif).`);
                          }}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          <VideoIcon className="w-3.5 h-3.5" />
                          <span>Masuk Ruang Zoom Sesi</span>
                        </button>
                      ) : (
                        <div className="py-2 px-3 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold text-center flex items-center justify-center gap-1.5 cursor-not-allowed">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Terkunci (Bukan Kelas Anda)</span>
                        </div>
                      )
                    ) : (
                      <button
                        onClick={() => showToast(`Membuka Ruang Sesi Zoom: ${j.topic}`)}
                        className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <VideoIcon className="w-3.5 h-3.5" />
                        <span>Masuk Ruang Sesi Zoom</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* SYNCHRONIZED MATERIALS STRIP (SINKRONISASI KELAS & BATCH) */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-amber-500" /> Paket Pembelajaran Tersinkronisasi Sesi Ini
                    </span>
                    {onNavigateTab && (
                      <button
                        onClick={() => onNavigateTab('pelatihan-kelas', j.kelasId)}
                        className="text-[11px] font-bold text-blue-600 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        Lihat di Panel Kelas & Batch <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* 1. Modul Digital Ajar */}
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between space-y-2">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                            <BookOpen className="w-3 h-3" /> Modul Digital Ajar
                          </span>
                          <span className="text-[9px] font-mono text-slate-400">
                            {linkedMateri?.fileType?.toUpperCase() || 'PDF'}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-xs line-clamp-1" title={linkedMateri?.title || 'Modul Sesi'}>
                          {linkedMateri?.title || 'Modul Pembelajaran Tersedia'}
                        </h4>
                        <p className="text-[10px] text-slate-500 line-clamp-1">
                          Unit: {linkedMateri?.codeUnit || 'Standar SKKNI MSR'}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          if (isParticipant && !enrolled) {
                            showToast(`Modul ini khusus peserta kelas "${j.kelasTitle}".`);
                            return;
                          }
                          if (linkedMateri && onOpenReader) {
                            onOpenReader(linkedMateri);
                          } else if (onNavigateTab) {
                            onNavigateTab('pelatihan-materi');
                          }
                        }}
                        className="w-full py-1.5 px-2 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-xl font-bold text-[10px] text-center transition flex items-center justify-center gap-1 cursor-pointer border border-blue-200/60 dark:border-blue-800/60"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Buka Pembaca Modul</span>
                      </button>
                    </div>

                    {/* 2. Video Pembelajaran Studio */}
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between space-y-2">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                            <PlayCircle className="w-3 h-3" /> Video Pembelajaran
                          </span>
                          <span className="text-[9px] font-mono text-slate-400">
                            {linkedVideo?.duration || '25:00'}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-xs line-clamp-1" title={linkedVideo?.title || 'Video Sesi'}>
                          {linkedVideo?.title || 'Video Rekaman & Simulasi'}
                        </h4>
                        <p className="text-[10px] text-slate-500 line-clamp-1">
                          Resolusi Full HD 1080p Studio MSR
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          if (isParticipant && !enrolled) {
                            showToast(`Video ini khusus peserta kelas "${j.kelasTitle}".`);
                            return;
                          }
                          if (linkedVideo && onOpenVideo) {
                            onOpenVideo(linkedVideo);
                          } else if (onNavigateTab) {
                            onNavigateTab('pelatihan-video');
                          }
                        }}
                        className="w-full py-1.5 px-2 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900/40 text-amber-800 dark:text-amber-300 rounded-xl font-bold text-[10px] text-center transition flex items-center justify-center gap-1 cursor-pointer border border-amber-200/60 dark:border-amber-800/60"
                      >
                        <PlayCircle className="w-3 h-3" />
                        <span>Tonton Video Pembelajaran</span>
                      </button>
                    </div>

                    {/* 3. Quiz & Evaluasi CBT */}
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between space-y-2">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                            <Award className="w-3 h-3" /> Quiz & Tugas CBT
                          </span>
                          <span className="text-[9px] font-mono text-slate-400">
                            PG: {linkedQuiz?.passingGrade || 75}%
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-xs line-clamp-1" title={linkedQuiz?.title || 'CBT Sesi'}>
                          {linkedQuiz?.title || 'Evaluasi Kompetensi Mandiri'}
                        </h4>
                        <p className="text-[10px] text-slate-500 line-clamp-1">
                          {linkedQuiz?.totalQuestions || 4} Soal Post-Test & Sertifikat
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          if (isParticipant && !enrolled) {
                            showToast(`Ujian CBT ini khusus peserta kelas "${j.kelasTitle}".`);
                            return;
                          }
                          if (linkedQuiz && onOpenQuiz) {
                            onOpenQuiz(linkedQuiz);
                          } else if (openModal) {
                            openModal('cbt');
                          }
                        }}
                        className="w-full py-1.5 px-2 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 rounded-xl font-bold text-[10px] text-center transition flex items-center justify-center gap-1 cursor-pointer border border-emerald-200/60 dark:border-emerald-800/60"
                      >
                        <Award className="w-3 h-3" />
                        <span>Kerjakan CBT / Tugas</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
