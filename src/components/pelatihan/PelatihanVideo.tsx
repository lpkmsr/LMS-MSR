import React, { useState, useMemo } from 'react';
import { VideoMateri, Kelas, User, RoleType, Materi, Quiz, Jadwal } from '../../types';
import {
  PlayCircle,
  CheckCircle2,
  Eye,
  Lock,
  ShieldCheck,
  BookOpen,
  Calendar,
  Award,
  Layers,
  Play,
  X,
  Clock,
  Sparkles,
  Info,
  HelpCircle
} from 'lucide-react';
import { getUserEnrolledClassTitles } from '../../utils/enrollmentHelper';
import { PelatihanSubnav } from './PelatihanSubnav';

interface PelatihanVideoProps {
  videos: VideoMateri[];
  openModal?: (modalId: string) => void;
  kelases?: Kelas[];
  currentUser?: User | null;
  activeRole?: RoleType;
  materis?: Materi[];
  quizzes?: Quiz[];
  jadwals?: Jadwal[];
  onOpenReader?: (materi: Materi) => void;
  onOpenQuiz?: (quiz: Quiz) => void;
  onNavigateTab?: (tab: string, classId?: string) => void;
  selectedKelasId?: string;
  onSelectKelasId?: (kelasId: string) => void;
  onToggleKelasStatus?: (kelasId: string) => void;
}

export const PelatihanVideo: React.FC<PelatihanVideoProps> = ({
  videos,
  openModal,
  kelases = [],
  currentUser,
  activeRole = 'admin',
  materis = [],
  quizzes = [],
  jadwals = [],
  onOpenReader,
  onOpenQuiz,
  onNavigateTab,
  selectedKelasId = 'all',
  onSelectKelasId,
  onToggleKelasStatus
}) => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';
  const [filterEnrolledOnly, setFilterEnrolledOnly] = useState<boolean>(isParticipant);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  // Dedicated Video Player State
  const [activePlayVideo, setActivePlayVideo] = useState<VideoMateri | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [videoProgress, setVideoProgress] = useState<number>(25);
  const [videoSpeed, setVideoSpeed] = useState<string>('1.0x');
  const [videoQuality, setVideoQuality] = useState<string>('1080p FHD');

  const showToast = (msg: string) => {
    setNoticeMessage(msg);
    setTimeout(() => setNoticeMessage(null), 4000);
  };

  // Enrolled titles
  const enrolledClassTitles = useMemo(() => {
    return getUserEnrolledClassTitles(kelases, currentUser, activeRole);
  }, [kelases, currentUser, activeRole]);

  const isVideoEnrolled = (v: VideoMateri): boolean => {
    if (!isParticipant) return true;
    if (enrolledClassTitles.length === 0) return true;
    return enrolledClassTitles.some((title) =>
      v.kelasTitle.toLowerCase().includes(title.toLowerCase()) ||
      title.toLowerCase().includes(v.kelasTitle.toLowerCase())
    );
  };

  const filteredVideos = useMemo(() => {
    return videos.filter((v) => {
      // Specific class filter
      if (selectedKelasId && selectedKelasId !== 'all') {
        const targetKelas = kelases.find((k) => k.id === selectedKelasId);
        if (v.kelasId && v.kelasId === selectedKelasId) return true;
        if (targetKelas) {
          const kTitle = targetKelas.title.toLowerCase();
          const vTitle = v.kelasTitle.toLowerCase();
          return kTitle === vTitle || kTitle.includes(vTitle) || vTitle.includes(kTitle);
        }
        return false;
      }

      if (isParticipant && filterEnrolledOnly) {
        return isVideoEnrolled(v);
      }
      return true;
    });
  }, [videos, isParticipant, filterEnrolledOnly, selectedKelasId, kelases, enrolledClassTitles]);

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
              <PlayCircle className="w-3.5 h-3.5" /> Video HLS Stream Studio LPK MSR
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-mono">
              Tersinkron Seluruh {videos.length} Kelas
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Video Pembelajaran Seluruh Kelas Pelatihan
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Rekaman studio Master Trainer M. Sanusi Rohendi, simulasi praktikum UMKM, SPBE & sertifikasi instruktur BNSP
          </p>
        </div>

        {/* PARTICIPANT FILTER TOGGLE */}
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
              <span>Video Kelas Saya ({videos.filter(isVideoEnrolled).length})</span>
            </button>
            <button
              onClick={() => setFilterEnrolledOnly(false)}
              className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer ${
                !filterEnrolledOnly
                  ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Semua Video ({videos.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* PELATIHAN SYNCHRONIZED SUBNAV */}
      <PelatihanSubnav
        activeSubpanel="video"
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
          video: filteredVideos.length,
          jadwal: jadwals.length,
          materi: materis.length,
          quiz: quizzes.length
        }}
        onToggleKelasStatus={onToggleKelasStatus}
      />

      {/* FAST-TRACK 100% MODUL & VIDEO BANNER */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50 to-emerald-50 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 border border-blue-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm">
                Video Pembelajaran & Akses Quiz CBT Terbuka Penuh:
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-extrabold text-[10px] border border-emerald-500/30">
                Akses Terbuka
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-[11px] mt-0.5 max-w-2xl">
              Seluruh video materi dapat ditonton secara fleksibel. Anda dapat langsung memilih panel Quiz & Tugas CBT serta menerbitkan E-Sertifikat tanpa kendala progres.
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
              showToast('⚡ Seluruh Video Pembelajaran & Modul Ajar berhasil ditandai 100% tuntas! Akses CBT & E-Sertifikat aktif.');
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-black bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer flex items-center gap-1.5 shadow-sm active:scale-95"
            title="Tandai video tuntas 100%"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Tandai Video 100% Selesai</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (onNavigateTab) {
                onNavigateTab('pelatihan-quiz', selectedKelasId !== 'all' ? selectedKelasId : undefined);
              }
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-black bg-amber-500 hover:bg-amber-600 text-slate-950 transition flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Kerjakan Quiz & CBT</span>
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
            <span>Terbitkan E-Sertifikat</span>
          </button>
        </div>
      </div>

      {/* VIDEO CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((vid) => {
          const enrolled = isVideoEnrolled(vid);
          const linkedKelas = kelases.find((k) => k.id === vid.kelasId);
          const linkedMateri = materis.find((m) => m.kelasId === vid.kelasId);
          const linkedJadwal = jadwals.find((j) => j.kelasId === vid.kelasId);
          const linkedQuiz = quizzes.find((q) => q.kelasId === vid.kelasId);

          return (
            <div
              key={vid.id}
              className={`bg-white dark:bg-slate-900 rounded-3xl border overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between ${
                isParticipant && enrolled
                  ? 'border-emerald-500/50 dark:border-emerald-500/30'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div>
                {/* Thumbnail Container */}
                <div
                  className="relative h-48 bg-slate-950 group cursor-pointer"
                  onClick={() => {
                    setActivePlayVideo(vid);
                    setIsPlaying(true);
                  }}
                >
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover transition duration-300 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 bg-amber-500 text-slate-950 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/40 group-hover:scale-110 transition">
                      <PlayCircle className="w-8 h-8 fill-slate-950 text-amber-500 ml-0.5" />
                    </div>
                  </div>

                  <span className="absolute bottom-3 right-3 bg-slate-950/80 text-amber-400 font-mono text-[10px] font-bold px-2.5 py-1 rounded-lg">
                    {vid.duration}
                  </span>

                  {vid.completed && (
                    <span className="absolute top-3 left-3 bg-emerald-600 text-white font-bold text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                      <CheckCircle2 className="w-3 h-3" /> Selesai Ditonton
                    </span>
                  )}
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 px-2 py-0.5 rounded truncate max-w-[200px]">
                      {vid.kelasTitle}
                    </span>
                    {linkedKelas && (
                      <span className="text-[9px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-2 py-0.5 rounded shrink-0">
                        {linkedKelas.batch}
                      </span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-slate-900 dark:text-white text-sm leading-snug line-clamp-2">
                    {vid.title}
                  </h3>

                  {/* SYNCHRONIZED STRIP */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1 text-[10px]">
                    <span className="text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                      <Layers className="w-3 h-3 text-amber-500" /> Materi Terkait:
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {linkedMateri && (
                        <button
                          onClick={() => {
                            if (isParticipant && !enrolled) {
                              showToast(`Modul ini khusus peserta kelas "${vid.kelasTitle}".`);
                              return;
                            }
                            if (onOpenReader) onOpenReader(linkedMateri);
                          }}
                          className="px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 text-blue-700 dark:text-blue-300 font-bold flex items-center gap-1 cursor-pointer transition border border-blue-200/50"
                        >
                          <BookOpen className="w-2.5 h-2.5" /> Modul Ajar
                        </button>
                      )}
                      {linkedJadwal && (
                        <button
                          onClick={() => {
                            if (onNavigateTab) onNavigateTab('pelatihan-jadwal');
                          }}
                          className="px-2 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 text-purple-700 dark:text-purple-300 font-bold flex items-center gap-1 cursor-pointer transition border border-purple-200/50"
                        >
                          <Calendar className="w-2.5 h-2.5" /> Sesi Live
                        </button>
                      )}
                      {linkedQuiz && (
                        <button
                          onClick={() => {
                            if (onOpenQuiz) onOpenQuiz(linkedQuiz);
                            else if (onNavigateTab) onNavigateTab('pelatihan-quiz', vid.kelasId);
                          }}
                          className="px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 font-bold flex items-center gap-1 cursor-pointer transition border border-emerald-200/50"
                        >
                          <Award className="w-2.5 h-2.5" /> CBT Exam
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-amber-500" /> {vid.views || 120}x ditonton
                </span>
                <button
                  onClick={() => {
                    setActivePlayVideo(vid);
                    setIsPlaying(true);
                  }}
                  className="text-amber-600 dark:text-amber-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-amber-500 text-amber-500" /> Tonton Video Sekarang →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* INTERACTIVE VIDEO PLAYER MODAL */}
      {activePlayVideo && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white my-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded uppercase">
                    STUDIO HLS STREAMING · LPK MSR
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    Durasi: {activePlayVideo.duration}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black mt-1">
                  {activePlayVideo.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Program: <strong>{activePlayVideo.kelasTitle}</strong>
                </p>
              </div>
              <button
                onClick={() => setActivePlayVideo(null)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-500 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Display */}
            <div className="relative bg-slate-950 rounded-2xl aspect-video max-h-[440px] flex items-center justify-center text-white overflow-hidden border border-slate-800 shadow-inner group">
              <img
                src={activePlayVideo.thumbnail}
                alt={activePlayVideo.title}
                className={`w-full h-full object-cover transition duration-300 ${isPlaying ? 'opacity-85' : 'opacity-60'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/40"></div>

              {/* Pause State Center Play */}
              {!isPlaying && (
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute w-20 h-20 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl hover:scale-110 transition cursor-pointer z-10"
                >
                  <Play className="w-10 h-10 fill-slate-950 ml-1.5" />
                </button>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-950/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[11px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>LPK MSR INDONESIA · Studio Live</span>
              </div>
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-red-600/90 text-white px-2.5 py-1 rounded-lg text-[10px] font-extrabold font-mono tracking-wider">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                1080p FHD STREAM
              </div>

              {/* Player Controls Bar */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent space-y-2 z-10">
                {/* Scrubber */}
                <div
                  className="w-full h-2 bg-slate-700/60 rounded-full overflow-hidden cursor-pointer relative"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pos = (e.clientX - rect.left) / rect.width;
                    setVideoProgress(Math.round(pos * 100));
                  }}
                >
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full"
                    style={{ width: `${videoProgress}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
                    >
                      {isPlaying ? (
                        <div className="flex gap-1">
                          <span className="w-1.5 h-3.5 bg-amber-400 rounded-xs"></span>
                          <span className="w-1.5 h-3.5 bg-amber-400 rounded-xs"></span>
                        </div>
                      ) : (
                        <Play className="w-4 h-4 fill-amber-400 text-amber-400 ml-0.5" />
                      )}
                    </button>
                    <span className="font-mono text-[11px] text-slate-300">
                      {Math.floor((videoProgress / 100) * 24)}:{String(Math.floor(((videoProgress % 10) / 10) * 60)).padStart(2, '0')} / {activePlayVideo.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={videoSpeed}
                      onChange={(e) => setVideoSpeed(e.target.value)}
                      className="bg-slate-900/80 text-amber-400 border border-slate-700 rounded-lg px-2 py-1 text-[11px] font-mono outline-none"
                    >
                      <option value="0.75x">0.75x</option>
                      <option value="1.0x">1.0x (Normal)</option>
                      <option value="1.25x">1.25x</option>
                      <option value="1.5x">1.5x</option>
                    </select>

                    <select
                      value={videoQuality}
                      onChange={(e) => setVideoQuality(e.target.value)}
                      className="bg-slate-900/80 text-amber-400 border border-slate-700 rounded-lg px-2 py-1 text-[11px] font-mono outline-none"
                    >
                      <option value="1080p FHD">1080p Full HD</option>
                      <option value="720p HD">720p HD</option>
                      <option value="480p SD">480p SD</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Synchronized Action Shortcuts inside Video Modal */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex flex-wrap items-center gap-2 text-slate-500">
                <span className="font-bold text-slate-400">Paket Lanjutan:</span>
                {(() => {
                  const m = materis.find((item) => item.kelasId === activePlayVideo.kelasId);
                  const q = quizzes.find((item) => item.kelasId === activePlayVideo.kelasId);
                  return (
                    <>
                      {m && (
                        <button
                          onClick={() => {
                            setActivePlayVideo(null);
                            if (onOpenReader) onOpenReader(m);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" /> Buka Modul Digital
                        </button>
                      )}
                      {q && (
                        <button
                          onClick={() => {
                            setActivePlayVideo(null);
                            if (onOpenQuiz) onOpenQuiz(q);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Award className="w-3.5 h-3.5" /> Kerjakan CBT
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>

              <button
                onClick={() => {
                  showToast(`Selamat! Video "${activePlayVideo.title}" telah ditandai tuntas (+2 JP).`);
                  setActivePlayVideo(null);
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl transition shadow-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Tandai Selesai Menonton (+2 JP)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
