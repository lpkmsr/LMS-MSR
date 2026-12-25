import React from 'react';
import { Kelas, User, RoleType } from '../../types';
import {
  BookOpen,
  Calendar,
  FileText,
  PlayCircle,
  HelpCircle,
  Award,
  CheckCircle2,
  Lock,
  Layers,
  Sparkles,
  Clock,
  ChevronRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { isUserEnrolledInClass, getUserEnrolledClasses } from '../../utils/enrollmentHelper';

export type PelatihanSubpanel = 'kelas' | 'jadwal' | 'materi' | 'video' | 'quiz' | 'sertifikat';

interface PelatihanSubnavProps {
  activeSubpanel: PelatihanSubpanel;
  onNavigateSubpanel: (subpanel: string, kelasId?: string) => void;
  kelases: Kelas[];
  selectedKelasId: string;
  onSelectKelasId: (kelasId: string) => void;
  currentUser?: User | null;
  activeRole?: RoleType;
  counts?: {
    jadwal?: number;
    materi?: number;
    video?: number;
    quiz?: number;
    sertifikat?: number;
  };
  onToggleKelasStatus?: (kelasId: string) => void;
}

export const PelatihanSubnav: React.FC<PelatihanSubnavProps> = ({
  activeSubpanel,
  onNavigateSubpanel,
  kelases,
  selectedKelasId,
  onSelectKelasId,
  currentUser,
  activeRole = 'admin',
  counts,
  onToggleKelasStatus
}) => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';

  // Classes that the participant is enrolled in
  const enrolledClasses = React.useMemo(() => {
    if (!isParticipant) return kelases;
    return getUserEnrolledClasses(kelases, currentUser, activeRole);
  }, [kelases, currentUser, activeRole, isParticipant]);

  // Current selected class object (if any)
  const currentKelas = React.useMemo(() => {
    if (!selectedKelasId || selectedKelasId === 'all') return null;
    return kelases.find((k) => k.id === selectedKelasId) || null;
  }, [kelases, selectedKelasId]);

  // Check if current selected class is completed
  const isSelectedKelasCompleted = currentKelas?.status === 'Selesai';

  // Subpanel definition with icons and labels
  const navItems: { key: PelatihanSubpanel; label: string; tabName: string; icon: any; count?: number }[] = [
    { key: 'kelas', label: 'Kelas & Batch', tabName: 'pelatihan-kelas', icon: BookOpen, count: enrolledClasses.length },
    { key: 'jadwal', label: 'Jadwal Sesi', tabName: 'pelatihan-jadwal', icon: Calendar, count: counts?.jadwal },
    { key: 'materi', label: 'Modul Digital', tabName: 'pelatihan-materi', icon: FileText, count: counts?.materi },
    { key: 'video', label: 'Video Pembelajaran', tabName: 'pelatihan-video', icon: PlayCircle, count: counts?.video },
    { key: 'quiz', label: 'Quiz & Tugas CBT', tabName: 'pelatihan-quiz', icon: HelpCircle, count: counts?.quiz },
    { key: 'sertifikat', label: 'E-Sertifikat Digital', tabName: 'pelatihan-sertifikat', icon: Award, count: counts?.sertifikat }
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-4 space-y-3.5 shadow-sm">
      {/* TOP ROW: ENROLLED CLASS PICKER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                {isParticipant ? 'Pelatihan yang Diikuti' : 'Filter Program Pelatihan'}:
              </span>
              {currentKelas && (
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase ${
                    currentKelas.status === 'Selesai'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                      : currentKelas.status === 'Berjalan'
                      ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30'
                      : 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                  }`}
                >
                  Status: {currentKelas.status}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {isParticipant
                ? 'Seluruh subpanel (Jadwal, Modul, Video, Quiz CBT & E-Sertifikat) tersinkronisasi otomatis dengan pelatihan yang Anda pilih.'
                : 'Pilih pelatihan untuk memfilter konten terintegrasi secara spesifik.'}
            </p>
          </div>
        </div>

        {/* SELECT DROPDOWN */}
        <div className="flex items-center gap-2 self-start md:self-auto w-full md:w-auto">
          <select
            value={selectedKelasId}
            onChange={(e) => onSelectKelasId(e.target.value)}
            className="w-full md:w-80 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-xs rounded-xl px-3 py-2 font-bold focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
          >
            <option value="all">
              {isParticipant
                ? `★ Semua Pelatihan Saya (${enrolledClasses.length} Terdaftar)`
                : `★ Semua Pelatihan (${kelases.length} Kelas)`}
            </option>
            {enrolledClasses.map((k) => (
              <option key={k.id} value={k.id}>
                [{k.status === 'Selesai' ? 'SELESAI ✓' : k.status === 'Berjalan' ? 'BERJALAN' : 'PENDAFTARAN'}] {k.title.slice(0, 48)}...
              </option>
            ))}
          </select>

          {/* Quick Clear Filter Button if specific class selected */}
          {selectedKelasId !== 'all' && (
            <button
              onClick={() => onSelectKelasId('all')}
              className="px-2.5 py-2 text-[11px] font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-xl transition cursor-pointer shrink-0"
              title="Tampilkan Semua Pelatihan"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* SUBPANEL TABS ROW */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
        {navItems.map((item, idx) => {
          const isActive = activeSubpanel === item.key;
          const Icon = item.icon;

          // Badges for Quiz CBT and E-Sertifikat
          const isQuizTab = item.key === 'quiz';
          const isCertTab = item.key === 'sertifikat';

          const quizStatusBadge = isQuizTab ? (
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-blue-500/15 text-blue-600 dark:text-blue-400 font-extrabold flex items-center gap-0.5 border border-blue-500/20">
              <Sparkles className="w-2.5 h-2.5 text-blue-500" /> Siap Dipilih
            </span>
          ) : null;

          const certStatusBadge = isCertTab ? (
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-extrabold flex items-center gap-0.5 border border-emerald-500/30">
              <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" /> Siap Terbit
            </span>
          ) : null;

          return (
            <button
              key={item.key}
              onClick={() => onNavigateSubpanel(item.tabName, selectedKelasId !== 'all' ? selectedKelasId : undefined)}
              className={`px-3 py-2 rounded-xl transition shrink-0 flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="text-[10px] font-mono opacity-60 font-black">{idx + 1}.</span>
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{item.label}</span>
              {quizStatusBadge}
              {certStatusBadge}
              {typeof item.count === 'number' && !isCertTab && (
                <span
                  className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-md ${
                    isActive
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* DETAILED ACTIVE CLASS CONTEXT BANNER */}
      {currentKelas && (
        <div
          className="p-3 sm:p-3.5 rounded-2xl text-xs flex flex-col md:flex-row md:items-center justify-between gap-3 animate-fadeIn bg-gradient-to-r from-blue-50 via-indigo-50 to-emerald-50 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 border border-blue-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 shadow-sm"
        >
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono font-black text-[11px] px-2 py-0.5 rounded bg-white/80 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-blue-900 dark:text-blue-300">
                {currentKelas.code}
              </span>
              <h4 className="font-extrabold text-xs sm:text-sm truncate text-slate-900 dark:text-white">
                {currentKelas.title}
              </h4>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                ✓ Akses CBT & E-Sertifikat Terbuka 100%
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] opacity-90 flex-wrap text-slate-600 dark:text-slate-300">
              <span><strong>Batch:</strong> {currentKelas.batch}</span>
              <span>•</span>
              <span><strong>Instruktur:</strong> {currentKelas.instrukturName}</span>
              <span>•</span>
              <span><strong>Durasi:</strong> {currentKelas.jpTotal} JP</span>
              <span>•</span>
              <span className="font-bold inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Quiz CBT dapat langsung dikerjakan & E-Sertifikat siap diterbitkan
              </span>
            </div>
          </div>

          {/* Quick Simulation / Status Action */}
          <div className="flex items-center gap-2 shrink-0 self-start md:self-auto flex-wrap">
            {onToggleKelasStatus && (
              <button
                onClick={() => onToggleKelasStatus(currentKelas.id)}
                className="px-3 py-1.5 rounded-xl text-[11px] font-black bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer flex items-center gap-1.5 shadow-sm"
                title="Tandai modul dan video 100% selesai serta buka penerbitan E-Sertifikat resmi"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {isSelectedKelasCompleted
                    ? 'Status: Selesai 100% (Ubah Status)'
                    : '⚡ Tandai 100% Selesai & Buka Sertifikat'}
                </span>
              </button>
            )}

            <button
              onClick={() => onNavigateSubpanel('pelatihan-quiz', currentKelas.id)}
              className="px-3 py-1.5 rounded-xl text-[11px] font-black bg-amber-500 hover:bg-amber-600 text-slate-950 transition flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Kerjakan CBT</span>
            </button>

            <button
              onClick={() => onNavigateSubpanel('pelatihan-sertifikat', currentKelas.id)}
              className="px-3 py-1.5 rounded-xl text-[11px] font-black bg-emerald-600 hover:bg-emerald-700 text-white transition flex items-center gap-1.5 cursor-pointer shadow-sm shadow-emerald-600/30 active:scale-95"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Lihat E-Sertifikat</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
