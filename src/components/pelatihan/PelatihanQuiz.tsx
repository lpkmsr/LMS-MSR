import React, { useState, useMemo } from 'react';
import { Quiz, Kelas, User, RoleType, Materi, VideoMateri, Jadwal } from '../../types';
import {
  Clock,
  Play,
  Award,
  CheckCircle2,
  Lock,
  ShieldCheck,
  BookOpen,
  PlayCircle,
  Calendar,
  Layers,
  Info,
  X,
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { getUserEnrolledClassTitles } from '../../utils/enrollmentHelper';
import { PelatihanSubnav } from './PelatihanSubnav';

interface PelatihanQuizProps {
  quizzes: Quiz[];
  openModal?: (modalId: string) => void;
  kelases?: Kelas[];
  currentUser?: User | null;
  activeRole?: RoleType;
  materis?: Materi[];
  videos?: VideoMateri[];
  jadwals?: Jadwal[];
  onOpenReader?: (materi: Materi) => void;
  onOpenVideo?: (video: VideoMateri) => void;
  onOpenQuiz?: (quiz: Quiz) => void;
  onNavigateTab?: (tab: string, classId?: string) => void;
  selectedKelasId?: string;
  onSelectKelasId?: (kelasId: string) => void;
  onToggleKelasStatus?: (kelasId: string) => void;
}

export const PelatihanQuiz: React.FC<PelatihanQuizProps> = ({
  quizzes,
  openModal,
  kelases = [],
  currentUser,
  activeRole = 'admin',
  materis = [],
  videos = [],
  jadwals = [],
  onOpenReader,
  onOpenVideo,
  onOpenQuiz,
  onNavigateTab,
  selectedKelasId = 'all',
  onSelectKelasId,
  onToggleKelasStatus
}) => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';
  const [filterEnrolledOnly, setFilterEnrolledOnly] = useState<boolean>(false);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setNoticeMessage(msg);
    setTimeout(() => setNoticeMessage(null), 4000);
  };

  // Enrolled titles
  const enrolledClassTitles = useMemo(() => {
    return getUserEnrolledClassTitles(kelases, currentUser, activeRole);
  }, [kelases, currentUser, activeRole]);

  const isQuizEnrolled = (q: Quiz): boolean => {
    if (!isParticipant) return true;
    if (enrolledClassTitles.length === 0) return true;
    return enrolledClassTitles.some((title) =>
      q.kelasTitle.toLowerCase().includes(title.toLowerCase()) ||
      title.toLowerCase().includes(q.kelasTitle.toLowerCase())
    );
  };

  const filteredQuizzes = useMemo(() => {
    return quizzes.filter((q) => {
      // Specific class filter
      if (selectedKelasId && selectedKelasId !== 'all') {
        const targetKelas = kelases.find((k) => k.id === selectedKelasId);
        if (q.kelasId && q.kelasId === selectedKelasId) return true;
        if (targetKelas) {
          const kTitle = targetKelas.title.toLowerCase();
          const qTitle = q.kelasTitle.toLowerCase();
          return kTitle === qTitle || kTitle.includes(qTitle) || qTitle.includes(kTitle);
        }
        return false;
      }

      if (filterEnrolledOnly) {
        return isQuizEnrolled(q);
      }
      return true;
    });
  }, [quizzes, filterEnrolledOnly, selectedKelasId, kelases, enrolledClassTitles]);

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
              <Award className="w-3.5 h-3.5" /> Evaluasi Kompetensi Online (CBT) & Post-Test
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-mono">
              Tersinkron Seluruh {quizzes.length} Kelas Pelatihan
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Quiz & Computer Based Test (CBT) Engine
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Evaluasi pemahaman materi diklat, uji studi kasus SKKNI, dan prasyarat penerbitan E-Sertifikat Digital (Khusus Pelatihan Selesai)
          </p>
        </div>

        {/* PARTICIPANT TOGGLE */}
        {isParticipant && (
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs self-start sm:self-auto">
            <button
              onClick={() => setFilterEnrolledOnly(true)}
              className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer ${
                filterEnrolledOnly
                  ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>CBT Kelas Saya ({quizzes.filter(isQuizEnrolled).length})</span>
            </button>
            <button
              onClick={() => setFilterEnrolledOnly(false)}
              className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer ${
                !filterEnrolledOnly
                  ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Semua CBT ({quizzes.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* PELATIHAN SYNCHRONIZED SUBNAV */}
      <PelatihanSubnav
        activeSubpanel="quiz"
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
          quiz: filteredQuizzes.length,
          jadwal: jadwals.length,
          materi: materis.length,
          video: videos.length
        }}
        onToggleKelasStatus={onToggleKelasStatus}
      />

      {/* INFORMATIVE ACCESS BANNER & FAST-TRACK BUTTONS */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50 to-emerald-50 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 border border-blue-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm">
                Akses Quiz CBT & Penerbitan E-Sertifikat Terbuka 100%:
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-extrabold text-[10px] border border-emerald-500/30">
                Bebas Hambatan
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-[11px] mt-0.5 max-w-2xl">
              Panel Quiz & Tugas CBT dapat dipilih dan dikerjakan kapan saja tanpa harus menunggu modul ajar dan video mencapai 100%. E-Sertifikat resmi dan Transkrip Jam Pelatihan (JP) langsung siap diterbitkan.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto shrink-0 flex-wrap">
          <button
            type="button"
            onClick={() => {
              if (selectedKelasId && selectedKelasId !== 'all' && onToggleKelasStatus) {
                const cur = kelases.find((k) => k.id === selectedKelasId);
                if (cur && cur.status !== 'Selesai') {
                  onToggleKelasStatus(cur.id);
                }
              }
              showToast('⚡ Sukses! Modul ajar dan video pembelajaran berhasil ditandai 100% tuntas. Panel Quiz CBT & E-Sertifikat siap diakses.');
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-black bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer flex items-center gap-1.5 shadow-sm active:scale-95"
            title="Tandai modul dan video 100% tuntas"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Tandai Modul & Video 100%</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (onNavigateTab) {
                onNavigateTab('pelatihan-sertifikat', selectedKelasId !== 'all' ? selectedKelasId : undefined);
              }
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 text-white transition flex items-center gap-1.5 cursor-pointer shadow-sm shadow-emerald-600/30 active:scale-95"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Terbitkan E-Sertifikat Sekarang</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredQuizzes.map((q) => {
          const enrolled = isQuizEnrolled(q);
          const linkedKelas = kelases.find((k) => k.id === q.kelasId);
          const linkedMateri = materis.find((m) => m.kelasId === q.kelasId);
          const linkedVideo = videos.find((v) => v.kelasId === q.kelasId);
          const linkedJadwal = jadwals.find((j) => j.kelasId === q.kelasId);

          return (
            <div
              key={q.id}
              className={`bg-white dark:bg-slate-900 rounded-3xl border p-6 shadow-sm hover:shadow-md transition space-y-4 flex flex-col justify-between ${
                isParticipant && enrolled
                  ? 'border-emerald-500/50 dark:border-emerald-500/30'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 px-2.5 py-0.5 rounded truncate max-w-[220px]">
                      {q.kelasTitle}
                    </span>
                    {linkedKelas && (
                      <span className="text-[9px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-2 py-0.5 rounded shrink-0">
                        {linkedKelas.batch}
                      </span>
                    )}
                    {isParticipant && (
                      <span
                        className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                          enrolled
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                            : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        {enrolled ? 'Kelas Anda' : 'Siap Diikuti'}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Durasi: {q.durationMinutes} Menit
                  </span>
                </div>

                <h3 className="font-extrabold text-slate-900 dark:text-white text-base leading-snug">{q.title}</h3>

                <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/60 dark:border-slate-700 text-xs">
                  <div>
                    <div className="text-slate-400 text-[10px]">Jumlah Soal:</div>
                    <div className="font-extrabold text-slate-900 dark:text-white">{q.totalQuestions} Soal Pilihan Ganda</div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-[10px]">Passing Grade:</div>
                    <div className="font-extrabold text-emerald-600 dark:text-emerald-400">{q.passingGrade} / 100 Poin</div>
                  </div>
                </div>

                {/* SYNCHRONIZED PREPARATION SHORTCUTS */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1 text-[10px]">
                  <span className="text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Layers className="w-3 h-3 text-amber-500" /> Pelajari Bahan Ujian:
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {linkedMateri && (
                      <button
                        onClick={() => {
                          if (onOpenReader) onOpenReader(linkedMateri);
                          else if (onNavigateTab) onNavigateTab('pelatihan-materi');
                        }}
                        className="px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 text-blue-700 dark:text-blue-300 font-bold flex items-center gap-1 cursor-pointer transition border border-blue-200/50"
                      >
                        <BookOpen className="w-2.5 h-2.5" /> Pelajari Modul
                      </button>
                    )}
                    {linkedVideo && (
                      <button
                        onClick={() => {
                          if (onOpenVideo) onOpenVideo(linkedVideo);
                          else if (onNavigateTab) onNavigateTab('pelatihan-video');
                        }}
                        className="px-2 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 text-amber-800 dark:text-amber-300 font-bold flex items-center gap-1 cursor-pointer transition border border-amber-200/50"
                      >
                        <PlayCircle className="w-2.5 h-2.5" /> Tonton Video Sesi
                      </button>
                    )}
                    {linkedJadwal && (
                      <button
                        onClick={() => {
                          if (onNavigateTab) onNavigateTab('pelatihan-jadwal');
                        }}
                        className="px-2 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 text-purple-700 dark:text-purple-300 font-bold flex items-center gap-1 cursor-pointer transition border border-purple-200/50"
                      >
                        <Calendar className="w-2.5 h-2.5" /> Jadwal Sesi
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs gap-2 flex-wrap">
                <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                  Passing grade ≥ {q.passingGrade} poin untuk kelulusan
                </span>
                <div className="flex items-center gap-2">
                  {linkedKelas && (
                    <button
                      type="button"
                      onClick={() => {
                        if (onToggleKelasStatus && linkedKelas.status !== 'Selesai') {
                          onToggleKelasStatus(linkedKelas.id);
                        }
                        if (onNavigateTab) {
                          onNavigateTab('pelatihan-sertifikat', linkedKelas.id);
                        }
                      }}
                      className="bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-bold px-3 py-2 rounded-xl text-xs transition flex items-center gap-1 border border-emerald-500/30 cursor-pointer shadow-sm"
                      title="Lihat & Terbitkan E-Sertifikat Resmi kelas ini"
                    >
                      <Award className="w-3.5 h-3.5 text-emerald-500" /> Buka E-Sertifikat
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenQuiz) {
                        onOpenQuiz(q);
                      } else if (openModal) {
                        openModal('cbt');
                      }
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-4 py-2 rounded-xl transition flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer active:scale-95"
                  >
                    <Play className="w-3.5 h-3.5 fill-slate-950" /> Ikuti CBT Sekarang
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
