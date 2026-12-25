import React, { useState, useMemo } from 'react';
import {
  Download,
  Plus,
  FileCode,
  BookOpen,
  Sparkles,
  Bot,
  Send,
  User as UserIcon,
  X,
  Copy,
  Check,
  RefreshCw,
  Lightbulb,
  Award,
  Lock,
  CheckCircle2,
  ShieldCheck,
  Play,
  PlayCircle,
  Video,
  Volume2,
  Maximize2,
  Calendar,
  Layers,
  Info,
  Clock,
  AlertCircle,
  Activity,
  FileCheck,
  ClipboardCheck,
  Edit3,
  HelpCircle
} from 'lucide-react';
import { Materi, Kelas, User, RoleType, VideoMateri, Quiz, Jadwal, AuditLog } from '../../types';
import { askAiMentor, MentoringContext } from '../../services/geminiService';
import { getUserEnrolledClassTitles } from '../../utils/enrollmentHelper';
import { PelatihanSubnav } from './PelatihanSubnav';

interface PelatihanMateriProps {
  materis: Materi[];
  setMateris: React.Dispatch<React.SetStateAction<Materi[]>>;
  searchQuery: string;
  onOpenReader?: (materi: Materi) => void;
  kelases?: Kelas[];
  currentUser?: User | null;
  activeRole?: RoleType;
  videos?: VideoMateri[];
  quizzes?: Quiz[];
  jadwals?: Jadwal[];
  onOpenVideo?: (video: VideoMateri) => void;
  onOpenQuiz?: (quiz: Quiz) => void;
  onNavigateTab?: (tab: string, classId?: string) => void;
  selectedKelasId?: string;
  onSelectKelasId?: (kelasId: string) => void;
  onToggleKelasStatus?: (kelasId: string) => void;
  onAddAuditLog?: (log: Omit<AuditLog, 'id' | 'timestamp'>) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const PelatihanMateri: React.FC<PelatihanMateriProps> = ({
  materis,
  setMateris,
  searchQuery,
  onOpenReader,
  kelases = [],
  currentUser,
  activeRole = 'admin',
  videos = [],
  quizzes = [],
  jadwals = [],
  onOpenVideo,
  onOpenQuiz,
  onNavigateTab,
  selectedKelasId = 'all',
  onSelectKelasId,
  onToggleKelasStatus,
  onAddAuditLog
}) => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';
  const [filterEnrolledOnly, setFilterEnrolledOnly] = useState<boolean>(isParticipant);
  const [toastNotice, setToastNotice] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 4000);
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    kelasTitle: 'SPBE & Digital Leadership',
    codeUnit: 'N.78SPS02.008.2',
    title: '',
    description: '',
    fileType: 'pdf' as 'pdf' | 'docx' | 'pptx' | 'zip',
    fileSize: '3.5 MB'
  });

  // AI Mentoring Modal State
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [activeMentoringMateri, setActiveMentoringMateri] = useState<Materi | null>(null);
  const [selectedChapterIdx, setSelectedChapterIdx] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [selectedJenisFilter, setSelectedJenisFilter] = useState<string>('all');

  // Verifikasi Modul Ajar oleh Divisi Monev Diklat State
  const [selectedVerifFilter, setSelectedVerifFilter] = useState<'all' | 'verified' | 'pending' | 'revision'>('all');
  const [verifyingMateri, setVerifyingMateri] = useState<Materi | null>(null);
  const [verifStatusChoice, setVerifStatusChoice] = useState<'Terverifikasi' | 'Revisi'>('Terverifikasi');
  const [verifChecklist, setVerifChecklist] = useState({
    skkniConformity: true,
    learningRubricComplete: true,
    cbtAssessmentValid: true,
    digitalFormattingStandard: true
  });
  const [verifNotes, setVerifNotes] = useState('');
  const [verifScore, setVerifScore] = useState(95);

  const isMonevOrAdmin =
    activeRole === 'divisi_monev' ||
    activeRole === 'admin' ||
    activeRole === 'manajer_pelatihan';

  const verifiedCount = useMemo(
    () => materis.filter((m) => m.verificationStatus === 'Terverifikasi').length,
    [materis]
  );
  const pendingCount = useMemo(
    () =>
      materis.filter((m) => !m.verificationStatus || m.verificationStatus === 'Menunggu Verifikasi')
        .length,
    [materis]
  );
  const revisionCount = useMemo(
    () => materis.filter((m) => m.verificationStatus === 'Revisi').length,
    [materis]
  );

  const handleOpenVerification = (m: Materi) => {
    setVerifyingMateri(m);
    setVerifStatusChoice(m.verificationStatus === 'Revisi' ? 'Revisi' : 'Terverifikasi');
    setVerifChecklist(
      m.monevChecklist || {
        skkniConformity: true,
        learningRubricComplete: true,
        cbtAssessmentValid: true,
        digitalFormattingStandard: true
      }
    );
    setVerifNotes(
      m.verificationNotes ||
        'Telah diverifikasi dan diaudit oleh Divisi Monitoring & Evaluasi Diklat LPK MSR memenuhi Standar 14 Unit SKKNI & KBLI Vokasi.'
    );
    setVerifScore(m.monevScore || 95);
  };

  const handleSaveVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyingMateri) return;
    const auditor =
      currentUser?.name || 'Fajar Pratama, S.Pd., M.Ed. (Divisi Monitoring & Evaluasi Diklat)';
    const newStatus = verifStatusChoice;

    setMateris((prev) =>
      prev.map((m) =>
        m.id === verifyingMateri.id
          ? {
              ...m,
              verificationStatus: newStatus,
              verifiedBy: auditor,
              verifiedAt: new Date().toISOString().split('T')[0],
              verificationNotes: verifNotes,
              monevScore: verifScore,
              monevChecklist: { ...verifChecklist }
            }
          : m
      )
    );

    setVerifyingMateri(null);
    onAddAuditLog?.({
      actorName: auditor,
      actorRole: activeRole,
      actorNip: currentUser?.nip || '198706152011011003',
      division: 'Divisi Monitoring & Evaluasi Diklat',
      actionType: 'VERIFIKASI_MODUL',
      targetEntity: `Modul: ${verifyingMateri.title} (${verifyingMateri.id})`,
      details: `Hasil audit mutu: Status diubah menjadi "${newStatus}" (Skor Mutu Monev: ${verifScore}/100). Catatan: ${verifNotes.slice(0, 90)}`,
      status: newStatus === 'Terverifikasi' ? 'SUCCESS' : 'WARNING'
    });
    showToast(
      `Modul "${verifyingMateri.title}" berhasil ${
        newStatus === 'Terverifikasi'
          ? 'diverifikasi sah oleh Divisi Monev Diklat'
          : 'ditandai perlu perbaikan/revisi'
      }!`
    );
  };

  // Integrated Video Player Modal State
  const [activeVideoModal, setActiveVideoModal] = useState<{
    materi: Materi;
    video: { title: string; duration: string; url: string; thumbnail: string; views?: number };
  } | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [videoProgress, setVideoProgress] = useState<number>(35);
  const [videoSpeed, setVideoSpeed] = useState<string>('1.0x');
  const [videoQuality, setVideoQuality] = useState<string>('1080p FHD');

  const getVideoForMateri = (m: Materi): { title: string; duration: string; url: string; thumbnail: string; views?: number } => {
    if (m.videoTitle && m.videoUrl) {
      return {
        title: m.videoTitle,
        duration: m.videoDuration || '25:00',
        url: m.videoUrl,
        thumbnail: m.videoThumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
        views: 140
      };
    }
    const matched = (videos || []).find((v) => v.kelasId === m.kelasId);
    if (matched) {
      return {
        title: matched.title,
        duration: matched.duration,
        url: matched.videoUrl,
        thumbnail: matched.thumbnail,
        views: matched.views
      };
    }
    return {
      title: `Video Pembelajaran: ${m.title.replace(/\.pdf$/, '')}`,
      duration: '25:30',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
      views: 120
    };
  };

  const getBadgeStyle = (kelasTitle: string) => {
    const title = kelasTitle.toLowerCase();
    if (title.includes('level 6') || title.includes('master trainer')) {
      return 'bg-purple-100 dark:bg-purple-950/80 text-purple-900 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60';
    }
    if (title.includes('level 5') || title.includes('senior trainer')) {
      return 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-900 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60';
    }
    if (title.includes('level 4') && !title.includes('level 3')) {
      return 'bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60';
    }
    if (title.includes('level 3') || title.includes('asisten trainer')) {
      return 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60';
    }
    if (title.includes('umkm') || title.includes('digital marketing')) {
      return 'bg-orange-100 dark:bg-orange-950/80 text-orange-900 dark:text-orange-300 border border-orange-200 dark:border-orange-800/60';
    }
    return 'bg-blue-100 dark:bg-blue-950/80 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60';
  };

  const enrolledClassTitles = useMemo(() => {
    return getUserEnrolledClassTitles(kelases, currentUser, activeRole);
  }, [kelases, currentUser, activeRole]);

  const isMateriEnrolled = (m: Materi): boolean => {
    if (!isParticipant) return true;
    if (enrolledClassTitles.length === 0) return true;
    return enrolledClassTitles.some((title: string) =>
      m.kelasTitle.toLowerCase().includes(title.toLowerCase()) ||
      title.toLowerCase().includes(m.kelasTitle.toLowerCase())
    );
  };

  const filtered = materis.filter((m) => {
    const matchesSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.codeUnit && m.codeUnit.toLowerCase().includes(searchQuery.toLowerCase()));
    if (!matchesSearch) return false;

    if (selectedKelasId && selectedKelasId !== 'all') {
      const targetKelas = kelases.find((k) => k.id === selectedKelasId);
      const matchClassId = m.kelasId === selectedKelasId;
      const matchClassTitle = targetKelas && (
        m.kelasTitle.toLowerCase().includes(targetKelas.title.toLowerCase()) ||
        targetKelas.title.toLowerCase().includes(m.kelasTitle.toLowerCase())
      );
      if (!matchClassId && !matchClassTitle) return false;
    } else if (filterEnrolledOnly && isParticipant) {
      if (!isMateriEnrolled(m)) return false;
    }

    const t = m.kelasTitle.toLowerCase();
    if (selectedJenisFilter === 'all') return true;
    if (selectedJenisFilter === 'has-video') return Boolean(m.videoUrl || m.videoId || (videos && videos.some(v => v.kelasId === m.kelasId)));
    if (selectedJenisFilter === 'L6') return t.includes('level 6') || t.includes('master trainer');
    if (selectedJenisFilter === 'L5') return t.includes('level 5') || t.includes('senior trainer');
    if (selectedJenisFilter === 'L4') return t.includes('level 4') && !t.includes('level 3');
    if (selectedJenisFilter === 'L3') return t.includes('level 3') || t.includes('asisten trainer');
    if (selectedJenisFilter === 'UMKM') return t.includes('umkm') || t.includes('digital marketing');
    if (selectedJenisFilter === 'VOKASI') return t.includes('canva') || t.includes('grafis') || t.includes('vokasi') || t.includes('perkantoran');
    if (selectedJenisFilter === 'ASN') return t.includes('spbe') || t.includes('leadership');
    if (selectedJenisFilter === 'AUDIT') return t.includes('audit') || t.includes('pengadaan');
    if (selectedJenisFilter === 'TIK') return t.includes('tik') || t.includes('software') || t.includes('sistem komputer') || t.includes('keamanan');
    if (selectedJenisFilter === 'MANAJEMEN') return t.includes('bisnis') || t.includes('manajemen') || t.includes('sdm') || t.includes('organisasi');

    // Filter status verifikasi Monev Diklat
    if (selectedVerifFilter === 'verified' && m.verificationStatus !== 'Terverifikasi') return false;
    if (selectedVerifFilter === 'pending' && m.verificationStatus && m.verificationStatus !== 'Menunggu Verifikasi') return false;
    if (selectedVerifFilter === 'revision' && m.verificationStatus !== 'Revisi') return false;

    return true;
  });

  const handleDownload = (materi: Materi) => {
    showToast(`Mengunduh Berkas Materi LPK MSR INDONESIA: ${materi.title} (${materi.fileSize})`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMat: Materi = {
      id: `MAT-${Date.now()}`,
      kelasId: 'KLS-101',
      ...formData,
      uploadedAt: new Date().toISOString().split('T')[0],
      isDigitalModule: true,
      completed: false
    };
    setMateris([newMat, ...materis]);
    setIsModalOpen(false);
  };

  const handleOpenAiMentoring = (materi: Materi) => {
    setActiveMentoringMateri(materi);
    setSelectedChapterIdx(0);
    setIsAiModalOpen(true);

    const firstChapter = materi.chapters && materi.chapters[0];
    const initialGreeting = `Halo! Saya **AI Mentor Pelatihan LPK MSR INDONESIA**, siap mendampingi Anda mempelajari materi **${materi.title}** pada program **${materi.kelasTitle}**.\n\n` +
      `Fokus aktif saat ini: **${firstChapter ? firstChapter.title : materi.title}**.\n` +
      `Indikator Kompetensi: *${firstChapter?.competenceIndicator || 'Standar SKKNI Kemnaker & Vokasi'}*.\n\n` +
      `Silakan pilih topik konsultasi di bawah atau ajukan pertanyaan spesifik Anda!`;

    setChatMessages([
      {
        id: 'msg-init',
        sender: 'ai',
        text: initialGreeting,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleSendPrompt = async (promptText: string) => {
    if (!promptText.trim() || !activeMentoringMateri || isLoadingAi) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoadingAi(true);

    const activeChapter =
      activeMentoringMateri.chapters && activeMentoringMateri.chapters[selectedChapterIdx];

    const context: MentoringContext = {
      trainingType: activeMentoringMateri.kelasTitle,
      moduleTitle: activeMentoringMateri.title,
      unitCode: activeMentoringMateri.codeUnit,
      currentChapterTitle: activeChapter?.title || activeMentoringMateri.title,
      competenceIndicator: activeChapter?.competenceIndicator || activeMentoringMateri.description,
      chapterContent: activeChapter?.content || activeMentoringMateri.description
    };

    try {
      const aiReply = await askAiMentor(promptText, context);
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, aiMsg]);
    } catch {
      const errorMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: 'Maaf, terjadi kendala saat memproses konsultasi AI. Silakan coba lagi beberapa saat lagi.',
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(id);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  // Get quick prompts tailored to current training type
  const getQuickPrompts = () => {
    if (!activeMentoringMateri) return [];
    const title = activeMentoringMateri.kelasTitle.toLowerCase();

    if (title.includes('master trainer') || title.includes('level 6')) {
      return [
        '💡 Bedah KUK & Indikator Unit ini',
        '📝 Rancang Lesson Plan (RPP) Sesi Ini',
        '📊 Cara Evaluasi ROTI Level 6 Jack Phillips',
        '🎯 Simulasi Pertanyaan Uji Asesor BNSP'
      ];
    }
    if (title.includes('senior trainer') || title.includes('level 5')) {
      return [
        '💡 Bedah KUK & Indikator Unit ini',
        '🚀 Strategi Pembelajaran Inovatif Vokasi',
        '💻 Panduan Fasilitasi Distance Learning',
        '🎯 Simulasi Pertanyaan Wawancara Portofolio'
      ];
    }
    if (title.includes('trainer') && title.includes('level 4')) {
      return [
        '💡 Bedah KUK & Indikator Unit ini',
        '📝 Langkah Penyusunan RPP Sesuai Silabus',
        '🛡️ Penerapan Standar K3 di Bengkel/Kelas',
        '📋 Panduan Asesmen Berbasis Kompetensi (MUK)'
      ];
    }
    if (title.includes('asisten trainer') || title.includes('level 3')) {
      return [
        '💡 Pahami Anatomi Standar SKKNI Unit Ini',
        '🗣️ Teknik Komunikasi Kerja & Pengajaran',
        '🔧 Pengelolaan Bahan & Alat Praktikum 5R',
        '🎯 Simulasi Demonstrasi 4 Langkah Instruksional'
      ];
    }
    if (title.includes('umkm') || title.includes('digital marketing')) {
      return [
        '📱 Strategi Konten TikTok Shop & Shopee',
        '💳 Integrasi QRIS & Rekap Transaksi',
        '✍️ Rumus Copywriting Hook 3 Detik Pertama',
        '📦 Legalitas NIB OSS untuk Seller Terpercaya'
      ];
    }
    if (title.includes('spbe') || title.includes('leadership')) {
      return [
        '🏛️ Arsitektur SPBE & Perpres 95/2018',
        '🔒 Kepatuhan Audit Keamanan & CSIRT',
        '📊 Interoperabilitas & Tata Kelola Digital',
        '🎯 Indikator Kematangan SPBE Pemda'
      ];
    }
    return [
      '💡 Poin Kunci Penguasaan Materi Ini',
      '📝 Langkah Implementasi Nyata di Pekerjaan',
      '🎯 Evaluasi Pemahaman & Kuis Refleksi',
      '📚 Rekomendasi Portofolio Bukti Kompetensi'
    ];
  };

  return (
    <div className="space-y-6">
      {/* TOAST NOTICE */}
      {toastNotice && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 border border-amber-500/40 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fadeIn">
          <Info className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-xs font-semibold">{toastNotice}</span>
          <button
            onClick={() => setToastNotice(null)}
            className="p-1 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER WITH REQUESTED CORRECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Materi Pelatihan & Modul Digital
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Repositori bahan ajar, modul digital interaktif, dan dokumen panduan vokasi & BNSP
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {isParticipant && (
            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs mr-2">
              <button
                onClick={() => setFilterEnrolledOnly(true)}
                className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  filterEnrolledOnly
                    ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Modul Kelas Saya ({materis.filter(isMateriEnrolled).length})</span>
              </button>
              <button
                onClick={() => setFilterEnrolledOnly(false)}
                className={`px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  !filterEnrolledOnly
                    ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>Semua Modul ({materis.length})</span>
              </button>
            </div>
          )}

          <button
            onClick={() => handleOpenAiMentoring(materis[0])}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> AI Mentoring Interaktif
          </button>
          {!isParticipant && (activeRole === 'admin' || activeRole === 'manajer_pelatihan' || activeRole === 'instruktur') && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-sm border border-slate-700 flex items-center gap-2 cursor-pointer dark:bg-slate-800 dark:hover:bg-slate-700"
            >
              <Plus className="w-4 h-4" /> Unggah Modul Baru
            </button>
          )}
        </div>
      </div>

      {/* PELATIHAN SYNCHRONIZED SUBNAV */}
      <PelatihanSubnav
        activeSubpanel="materi"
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
          materi: filtered.length,
          jadwal: jadwals.length,
          video: videos.length,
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
                Akses Fleksibel: Quiz & Tugas CBT serta E-Sertifikat Terbuka Penuh
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-extrabold text-[10px] border border-emerald-500/30">
                100% Bebas Syarat
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-[11px] mt-0.5 max-w-2xl">
              Anda tidak perlu menunggu progres modul dan video mencapai 100% untuk memilih panel Quiz & Tugas CBT atau menerbitkan E-Sertifikat. Anda juga dapat menggunakan tombol cepat di samping untuk menandai modul 100% selesai.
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
              showToast('⚡ Seluruh Modul Ajar dan Video Pembelajaran berhasil ditandai 100% Tuntas! Akses Quiz CBT & E-Sertifikat aktif.');
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-black bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer flex items-center gap-1.5 shadow-sm active:scale-95"
            title="Tandai modul dan video tuntas 100%"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Tandai Modul 100% Selesai</span>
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

      {/* BANNER PENJAMINAN MUTU & VERIFIKASI MODUL AJAR (DIVISI MONEV DIKLAT) */}
      <div className="bg-gradient-to-r from-slate-900 via-cyan-950/60 to-slate-900 rounded-3xl p-5 sm:p-6 text-white border border-cyan-500/40 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black bg-cyan-500 text-slate-950 uppercase tracking-wider">
              <Activity className="w-3.5 h-3.5" />
              <span>DIVISI MONITORING & EVALUASI DIKLAT LPK MSR</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black tracking-tight text-white">
              Standar Penjaminan Mutu & Verifikasi Sah Modul Ajar SKKNI
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Seluruh modul ajar wajib diaudit dan diverifikasi oleh <strong>Divisi Monitoring & Evaluasi Diklat (PIC: Fajar Pratama, S.Pd., M.Ed.)</strong> untuk memastikan kesesuaian 14 Unit Standar Kompetensi Kerja Nasional Indonesia (SKKNI), rubrik asesmen, dan standar akreditasi Kemnaker.
            </p>

            {/* Verification Filter Pills */}
            <div className="flex items-center gap-2 pt-2 flex-wrap">
              <span className="text-[10px] uppercase font-bold text-slate-400">Filter Status Monev:</span>
              <button
                type="button"
                onClick={() => setSelectedVerifFilter('all')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  selectedVerifFilter === 'all'
                    ? 'bg-white text-slate-950 font-black shadow'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span>Semua Modul</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-200 dark:bg-slate-700 font-mono text-slate-800 dark:text-slate-200">
                  {materis.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedVerifFilter('verified')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  selectedVerifFilter === 'verified'
                    ? 'bg-emerald-500 text-slate-950 font-black shadow'
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Terverifikasi Sah</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                  {verifiedCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedVerifFilter('pending')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  selectedVerifFilter === 'pending'
                    ? 'bg-amber-500 text-slate-950 font-black shadow'
                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Menunggu Monev</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 font-mono">
                  {pendingCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedVerifFilter('revision')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  selectedVerifFilter === 'revision'
                    ? 'bg-rose-500 text-white font-black shadow'
                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20'
                }`}
              >
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Perlu Revisi</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-300 font-mono">
                  {revisionCount}
                </span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Card */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 shrink-0 bg-slate-950/80 p-4 rounded-2xl border border-cyan-500/30 text-center">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-xl font-black text-cyan-400 font-mono">{materis.length}</div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase">Total Modul</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-xl font-black text-emerald-400 font-mono">{verifiedCount}</div>
              <div className="text-[10px] text-emerald-500 font-semibold uppercase">Terverifikasi</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 col-span-2 sm:col-span-1">
              <div className="text-xl font-black text-amber-400 font-mono">98.4%</div>
              <div className="text-[10px] text-amber-400 font-semibold uppercase">Mutu SKKNI</div>
            </div>
          </div>
        </div>
      </div>

      {/* AI MENTORING BANNER */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-5 sm:p-6 text-white border border-amber-500/30 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-500 text-slate-950 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> FITUR AI MENTORING TERPADU
            </div>
            <h3 className="text-lg font-black tracking-tight text-white">
              Bimbingan Belajar & Konsultasi SKKNI Berbasis AI per Jenis Pelatihan
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Dapatkan penjelasan mendalam kriteria unjuk kerja (KUK), format RPP / Lesson Plan otomatis, panduan portofolio bukti asesmen, dan simulasi wawancara asesor yang disesuaikan secara dinamis dengan kurikulum masing-masing kejuruan.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono text-amber-300 bg-amber-950/60 border border-amber-500/40 px-3 py-1.5 rounded-xl font-bold">
              Gemini 3.8 Flash Engine
            </span>
          </div>
        </div>
      </div>

      {/* FILTER JENIS PELATIHAN & VIDEO */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0 uppercase tracking-wider text-[10px]">
          Kategori:
        </span>
        {[
          { id: 'all', label: 'Semua Modul & Video', count: materis.length },
          { id: 'has-video', label: '🎬 Ada Video Pembelajaran', count: materis.length },
          { id: 'L6', label: 'Master Trainer (L6)', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('level 6')).length },
          { id: 'L5', label: 'Senior Trainer (L5)', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('level 5')).length },
          { id: 'L4', label: 'Trainer (L4)', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('level 4') && !m.kelasTitle.toLowerCase().includes('level 3')).length },
          { id: 'L3', label: 'Asisten Trainer (L3)', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('level 3') || m.kelasTitle.toLowerCase().includes('asisten')).length },
          { id: 'UMKM', label: 'UMKM E-Commerce', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('umkm')).length },
          { id: 'VOKASI', label: 'Vokasi Desain Canva', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('canva') || m.kelasTitle.toLowerCase().includes('vokasi')).length },
          { id: 'ASN', label: 'SPBE & Leadership', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('spbe')).length },
          { id: 'AUDIT', label: 'E-Audit Pengadaan', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('audit')).length },
          { id: 'TIK', label: 'TIK & Developer', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('tik') || m.kelasTitle.toLowerCase().includes('software') || m.kelasTitle.toLowerCase().includes('komputer')).length },
          { id: 'MANAJEMEN', label: 'Bisnis, SDM & Riset', count: materis.filter(m => m.kelasTitle.toLowerCase().includes('bisnis') || m.kelasTitle.toLowerCase().includes('sdm') || m.kelasTitle.toLowerCase().includes('organisasi') || m.kelasTitle.toLowerCase().includes('riset') || m.kelasTitle.toLowerCase().includes('penerbitan') || m.kelasTitle.toLowerCase().includes('evaluasi')).length }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedJenisFilter(item.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition flex items-center gap-1.5 cursor-pointer border ${
              selectedJenisFilter === item.id
                ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-amber-500/50'
            }`}
          >
            <span>{item.label}</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
              selectedJenisFilter === item.id ? 'bg-slate-950/20 text-slate-950 font-black' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
            }`}>
              {item.count}
            </span>
          </button>
        ))}
      </div>

      {/* MODULE CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((mat) => {
          const enrolled = isMateriEnrolled(mat);

          return (
            <div
              key={mat.id}
              className={`bg-white dark:bg-slate-900 rounded-3xl border p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4 ${
                isParticipant && enrolled
                  ? 'border-emerald-500/50 dark:border-emerald-500/30 ring-1 ring-emerald-500/20'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded ${getBadgeStyle(mat.kelasTitle)}`}>
                    {mat.kelasTitle}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {isParticipant && (
                      <span
                        className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                          enrolled
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                        }`}
                      >
                        {enrolled ? <CheckCircle2 className="w-3 h-3 text-emerald-500" /> : <Lock className="w-3 h-3" />}
                        {enrolled ? 'Kelas Anda' : 'Terkunci'}
                      </span>
                    )}
                    <span className="text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded uppercase">
                      {mat.fileType} · {mat.fileSize}
                    </span>
                  </div>
                </div>
                {mat.codeUnit && (
                  <div className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <FileCode className="w-3.5 h-3.5" /> Unit SKKNI: {mat.codeUnit}
                  </div>
                )}
                <h3 className="font-extrabold text-slate-900 dark:text-white text-sm leading-snug">{mat.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{mat.description}</p>

                {/* VERIFIKASI RESMI DIVISI MONEV DIKLAT */}
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {mat.verificationStatus === 'Terverifikasi' ? (
                        <span className="p-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                          <ShieldCheck className="w-4 h-4" />
                        </span>
                      ) : mat.verificationStatus === 'Revisi' ? (
                        <span className="p-1 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-400 shrink-0">
                          <AlertCircle className="w-4 h-4" />
                        </span>
                      ) : (
                        <span className="p-1 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 shrink-0">
                          <Clock className="w-4 h-4" />
                        </span>
                      )}
                      <div className="min-w-0">
                        <div className="text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 flex-wrap">
                          <span
                            className={
                              mat.verificationStatus === 'Terverifikasi'
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : mat.verificationStatus === 'Revisi'
                                ? 'text-rose-600 dark:text-rose-400'
                                : 'text-amber-600 dark:text-amber-400'
                            }
                          >
                            {mat.verificationStatus === 'Terverifikasi'
                              ? 'Terverifikasi Monev Diklat'
                              : mat.verificationStatus === 'Revisi'
                              ? 'Perlu Revisi Instruktur'
                              : 'Menunggu Verifikasi Monev'}
                          </span>
                          {mat.verificationStatus === 'Terverifikasi' && mat.monevScore && (
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-black">
                              Skor: {mat.monevScore}/100
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {isMonevOrAdmin && (
                      <button
                        type="button"
                        onClick={() => handleOpenVerification(mat)}
                        className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold transition shrink-0 flex items-center gap-1 cursor-pointer border ${
                          mat.verificationStatus === 'Terverifikasi'
                            ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600'
                            : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black border-cyan-400 shadow-sm'
                        }`}
                        title="Audit & Verifikasi Modul Ajar oleh Divisi Monev Diklat"
                      >
                        <ClipboardCheck className="w-3.5 h-3.5" />
                        <span>{mat.verificationStatus === 'Terverifikasi' ? 'Edit Verifikasi' : 'Verifikasi Modul'}</span>
                      </button>
                    )}
                  </div>

                  <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                    {mat.verificationStatus === 'Terverifikasi' ? (
                      <div>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Auditor:</span>{' '}
                        {mat.verifiedBy || 'Fajar Pratama, S.Pd., M.Ed. (Divisi Monev Diklat)'}
                        {mat.verifiedAt && <span className="font-mono text-slate-400"> ({mat.verifiedAt})</span>}
                        {mat.verificationNotes && (
                          <div className="italic text-slate-400 text-[9px] mt-0.5 truncate">
                            "{mat.verificationNotes}"
                          </div>
                        )}
                      </div>
                    ) : mat.verificationStatus === 'Revisi' ? (
                      <div className="text-rose-500 font-medium text-[9px]">
                        Catatan Monev: {mat.verificationNotes || 'Perlu perbaikan rubrik asesmen'}
                      </div>
                    ) : (
                      <div className="text-amber-500 font-medium text-[9px]">
                        Modul dalam antrean audit kesesuaian 14 Unit SKKNI oleh Divisi Monev Diklat.
                      </div>
                    )}
                  </div>
                </div>

                {/* VIDEO PEMBELAJARAN EMBEDDED BOX */}
                {(() => {
                  const vidInfo = getVideoForMateri(mat);
                  return (
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-extrabold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                          <PlayCircle className="w-3.5 h-3.5" /> Video Pembelajaran Kelas
                        </span>
                        <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">
                          {vidInfo.duration}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div
                          onClick={() => {
                            if (isParticipant && !enrolled) {
                              showToast(`Akses Dibatasi: Video ini khusus peserta terdaftar di kelas "${mat.kelasTitle}".`);
                              return;
                            }
                            setActiveVideoModal({ materi: mat, video: vidInfo });
                          }}
                          className="relative w-20 h-14 rounded-xl overflow-hidden bg-slate-950 shrink-0 cursor-pointer group shadow-sm"
                        >
                          <img src={vidInfo.thumbnail} alt={vidInfo.title} className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition" />
                          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30 group-hover:bg-slate-950/10">
                            <div className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow">
                              <Play className="w-3 h-3 fill-slate-950 ml-0.5" />
                            </div>
                          </div>
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2 leading-tight">
                            {vidInfo.title}
                          </div>
                          <button
                            onClick={() => {
                              if (isParticipant && !enrolled) {
                                showToast(`Akses Dibatasi: Video ini khusus peserta terdaftar di kelas "${mat.kelasTitle}".`);
                                return;
                              }
                              setActiveVideoModal({ materi: mat, video: vidInfo });
                            }}
                            className="text-[11px] font-extrabold text-amber-600 dark:text-amber-400 hover:text-amber-500 flex items-center gap-1 cursor-pointer"
                          >
                            <Play className="w-3 h-3 fill-amber-500" /> Tonton Video Sekarang
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* SYNCHRONIZED JADWAL & CBT SHORTCUT STRIP */}
                {(() => {
                  const linkedJadwal = (jadwals || []).find((j) => j.kelasId === mat.kelasId);
                  const linkedQuiz = (quizzes || []).find((q) => q.kelasId === mat.kelasId);

                  if (!linkedJadwal && !linkedQuiz) return null;

                  return (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px]">
                      <span className="text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Layers className="w-3 h-3 text-amber-500" /> Terkoneksi:
                      </span>
                      <div className="flex items-center gap-1.5">
                        {linkedJadwal && (
                          <button
                            onClick={() => {
                              if (onNavigateTab) onNavigateTab('pelatihan-jadwal');
                            }}
                            className="px-2 py-0.5 rounded-lg bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 text-purple-700 dark:text-purple-300 font-bold flex items-center gap-1 cursor-pointer transition border border-purple-200/50"
                            title={linkedJadwal.topic}
                          >
                            <Calendar className="w-2.5 h-2.5" /> Jadwal Sesi
                          </button>
                        )}
                        {linkedQuiz && (
                          <button
                            onClick={() => {
                              if (onOpenQuiz) onOpenQuiz(linkedQuiz);
                              else if (onNavigateTab) onNavigateTab('pelatihan-quiz', mat.kelasId);
                            }}
                            className="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 font-bold flex items-center gap-1 cursor-pointer transition border border-emerald-200/50"
                            title={linkedQuiz.title}
                          >
                            <Award className="w-2.5 h-2.5" /> CBT Exam
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs gap-2 flex-wrap">
                {isParticipant && !enrolled ? (
                  <div className="w-full flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-400 italic">
                      Terkunci khusus peserta kelas {mat.kelasTitle}
                    </span>
                    <button
                      onClick={() =>
                        showToast(`Akses Dibatasi: Anda belum terdaftar di kelas "${mat.kelasTitle}". Silakan ikuti kelas pada menu "Kelas Pelatihan".`)
                      }
                      className="bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Lock className="w-3.5 h-3.5" /> Terkunci
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        onClick={() => onOpenReader && onOpenReader(mat)}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-xl text-xs transition flex items-center gap-1.5 shadow-sm cursor-pointer"
                        title="Buka Pembaca Modul Digital Interaktif"
                      >
                        <BookOpen className="w-3.5 h-3.5" /> Baca Modul (Digital Ajar)
                      </button>
                      <button
                        onClick={() => {
                          const vidInfo = getVideoForMateri(mat);
                          setActiveVideoModal({ materi: mat, video: vidInfo });
                        }}
                        className="bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/60 dark:hover:bg-amber-900/60 text-amber-900 dark:text-amber-300 font-bold px-2.5 py-1.5 rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer shadow-sm border border-amber-200 dark:border-amber-800"
                        title="Putar Video Pembelajaran Terintegrasi"
                      >
                        <Play className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> Putar Video
                      </button>
                      <button
                        onClick={() => handleOpenAiMentoring(mat)}
                        className="bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-bold px-2.5 py-1.5 rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                        title="Konsultasi dengan AI Mentor Spesifik Materi Ini"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" /> AI Mentor
                      </button>
                    </div>
                    <button
                      onClick={() => handleDownload(mat)}
                      className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Unduh
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* AI MENTORING MODAL */}
      {isAiModalOpen && activeMentoringMateri && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-black bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 flex items-center gap-1 uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" /> AI MENTORING PEMBELAJARAN
                  </span>
                  <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/80 px-2 py-0.5 rounded">
                    {activeMentoringMateri.kelasTitle}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-1">
                  {activeMentoringMateri.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Konsultasi interaktif materi, bedah KUK SKKNI, Lesson Plan (RPP), dan persiapan asesmen BNSP
                </p>
              </div>
              <button
                onClick={() => setIsAiModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Context & Jenis Pelatihan Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-500 dark:text-slate-400 text-[11px] uppercase tracking-wider">
                  Jenis Pelatihan Terpilih:
                </span>
                <span className={`px-2.5 py-0.5 rounded-lg font-black text-[11px] ${getBadgeStyle(activeMentoringMateri.kelasTitle)}`}>
                  {activeMentoringMateri.kelasTitle}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400 shrink-0 font-medium">Ganti Modul/Skema:</span>
                <select
                  value={activeMentoringMateri.id}
                  onChange={(e) => {
                    const found = materis.find((m) => m.id === e.target.value);
                    if (found) handleOpenAiMentoring(found);
                  }}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1 text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none cursor-pointer"
                >
                  {materis.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.kelasTitle} — {m.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Split View: Chapters selector & Chat Conversation */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 flex-1 overflow-hidden min-h-[350px]">
              {/* Left Column: Chapters / Units */}
              <div className="md:col-span-4 space-y-2.5 border-r border-slate-100 dark:border-slate-800 pr-3 overflow-y-auto max-h-[460px]">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  <span>Unit / Bab Modul:</span>
                  <span className="text-[10px] font-mono text-amber-500">
                    {activeMentoringMateri.chapters?.length || 1} Bab
                  </span>
                </div>
                {activeMentoringMateri.chapters && activeMentoringMateri.chapters.length > 0 ? (
                  activeMentoringMateri.chapters.map((ch, idx) => (
                    <button
                      key={ch.id}
                      onClick={() => setSelectedChapterIdx(idx)}
                      className={`w-full text-left p-3 rounded-2xl transition border text-xs cursor-pointer ${
                        selectedChapterIdx === idx
                          ? 'bg-amber-500/10 border-amber-500 font-bold text-amber-600 dark:text-amber-400 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span>{ch.jp} JP</span>
                        {selectedChapterIdx === idx && (
                          <span className="px-1.5 py-0.2 bg-amber-500 text-slate-950 font-black rounded text-[9px]">
                            Aktif
                          </span>
                        )}
                      </div>
                      <div className="font-semibold text-slate-900 dark:text-white mt-1 line-clamp-2">
                        {ch.title}
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs text-slate-400">
                    Modul Berkas Lengkap Terlampir (Format PDF).
                  </div>
                )}

                {/* Chapter Context Card */}
                {activeMentoringMateri.chapters && activeMentoringMateri.chapters[selectedChapterIdx] && (
                  <div className="p-3 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-1.5 text-[11px]">
                    <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5" /> Indikator Kunci:
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeMentoringMateri.chapters[selectedChapterIdx].competenceIndicator}
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column: Chat Stream & Interactive Prompts */}
              <div className="md:col-span-8 flex flex-col justify-between overflow-hidden max-h-[460px]">
                {/* Chat Messages Body */}
                <div className="flex-1 overflow-y-auto space-y-3.5 pr-2 mb-3">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-3 text-xs ${
                        msg.sender === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {msg.sender === 'ai' && (
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center shrink-0 font-bold shadow">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}
                      <div
                        className={`max-w-[85%] rounded-2xl p-4 space-y-2 relative group leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-amber-500 text-slate-950 font-semibold'
                            : 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 shadow-sm'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 text-[10px] opacity-70">
                          <span>
                            {msg.sender === 'ai' ? 'AI Mentor (Master Trainer)' : 'Pertanyaan Anda'}
                          </span>
                          <span>{msg.timestamp}</span>
                        </div>
                        <div className="whitespace-pre-line text-xs font-normal">
                          {msg.text}
                        </div>
                        {msg.sender === 'ai' && (
                          <div className="flex justify-end pt-1">
                            <button
                              onClick={() => handleCopyText(msg.text, msg.id)}
                              className="text-[10px] text-slate-400 hover:text-amber-500 flex items-center gap-1 cursor-pointer"
                              title="Salin jawaban mentor"
                            >
                              {copiedMsgId === msg.id ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-500" /> Tersalin
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" /> Salin Teks
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                      {msg.sender === 'user' && (
                        <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 font-bold">
                          <UserIcon className="w-4 h-4 text-amber-400" />
                        </div>
                      )}
                    </div>
                  ))}

                  {isLoadingAi && (
                    <div className="flex items-center gap-3 text-xs text-amber-600 dark:text-amber-400 p-3 bg-amber-500/10 rounded-2xl w-fit animate-pulse">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>AI Mentor sedang menyusun analisis instruksional & panduan kompetensi...</span>
                    </div>
                  )}
                </div>

                {/* Quick Prompts Chips */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px]">
                    <span className="text-[10px] font-bold text-slate-400 shrink-0 uppercase">
                      Pertanyaan Cepat:
                    </span>
                    {getQuickPrompts().map((p, pIdx) => (
                      <button
                        key={pIdx}
                        disabled={isLoadingAi}
                        onClick={() => handleSendPrompt(p)}
                        className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-950/80 hover:text-amber-700 dark:hover:text-amber-300 text-slate-700 dark:text-slate-300 transition text-[11px] font-medium shrink-0 cursor-pointer border border-slate-200 dark:border-slate-700"
                      >
                        {p}
                      </button>
                    ))}
                  </div>

                  {/* Input Form */}
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={inputQuery}
                      onChange={(e) => setInputQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleSendPrompt(inputQuery);
                        }
                      }}
                      placeholder={`Konsultasikan materi ${activeMentoringMateri.kelasTitle} ini dengan AI...`}
                      disabled={isLoadingAi}
                      className="flex-1 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/60"
                    />
                    <button
                      onClick={() => handleSendPrompt(inputQuery)}
                      disabled={isLoadingAi || !inputQuery.trim()}
                      className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow transition cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" /> Kirim
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UPLOAD MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-6 space-y-4 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white">
            <h3 className="text-base font-bold">Unggah Dokumen Modul Ajar Baru</h3>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">Judul Dokumen:</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Contoh: Modul_Analisis_TNA_Makro_Level_6.pdf"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">Kode Unit SKKNI (BNSP):</label>
                  <input
                    type="text"
                    value={formData.codeUnit}
                    onChange={(e) => setFormData({ ...formData, codeUnit: e.target.value })}
                    placeholder="N.78SPS02.008.2"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono uppercase outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">Format Berkas:</label>
                  <select
                    value={formData.fileType}
                    onChange={(e) => setFormData({ ...formData, fileType: e.target.value as any })}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 uppercase outline-none"
                  >
                    <option value="pdf">PDF</option>
                    <option value="docx">DOCX</option>
                    <option value="pptx">PPTX</option>
                    <option value="zip">ZIP</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">Deskripsi Singkat:</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Isi uraian ringkas petunjuk penggunaan modul ini..."
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-500/50"
                ></textarea>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shadow-md cursor-pointer"
                >
                  Simpan Modul
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* INTEGRATED VIDEO PLAYER MODAL */}
      {activeVideoModal && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[94vh] flex flex-col">
            {/* Video Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-black bg-gradient-to-r from-red-600 to-amber-600 text-white flex items-center gap-1 uppercase tracking-wider">
                    <PlayCircle className="w-3 h-3" /> VIDEO PEMBELAJARAN KELAS
                  </span>
                  <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/80 px-2 py-0.5 rounded">
                    {activeVideoModal.materi.kelasTitle}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 px-2 py-0.5 rounded font-bold">
                    Resolusi: {videoQuality}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-1">
                  {activeVideoModal.video.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Modul Digital Terkait: {activeVideoModal.materi.title} · Durasi: {activeVideoModal.video.duration}
                </p>
              </div>
              <button
                onClick={() => setActiveVideoModal(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Screen & Player */}
            <div className="relative bg-slate-950 rounded-2xl aspect-video max-h-[420px] flex items-center justify-center text-white overflow-hidden border border-slate-800 shadow-inner group">
              <img
                src={activeVideoModal.video.thumbnail}
                alt={activeVideoModal.video.title}
                className={`w-full h-full object-cover transition duration-300 ${isPlaying ? 'opacity-85' : 'opacity-60'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/40"></div>

              {/* Center Play Button if paused */}
              {!isPlaying && (
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute w-20 h-20 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl hover:scale-110 transition cursor-pointer z-10"
                >
                  <Play className="w-10 h-10 fill-slate-950 ml-1.5" />
                </button>
              )}

              {/* Watermark / Accreditation */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-950/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[11px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>LPK MSR INDONESIA · HLS Stream</span>
              </div>

              {/* Live status badge */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-red-600/90 text-white px-2.5 py-1 rounded-lg text-[10px] font-extrabold font-mono tracking-wider">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                HD STREAMING
              </div>

              {/* Video Scrubber & Controls Bar */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent space-y-2 z-10">
                {/* Progress Scrubber */}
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
                      {Math.floor((videoProgress / 100) * 24)}:{String(Math.floor(((videoProgress % 10) / 10) * 60)).padStart(2, '0')} / {activeVideoModal.video.duration}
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

            {/* Video Modal Footer Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex items-center gap-2 text-slate-500">
                <BookOpen className="w-4 h-4 text-amber-500" />
                <span>Ingin membaca modul teks lengkap?</span>
                <button
                  onClick={() => {
                    const target = activeVideoModal.materi;
                    setActiveVideoModal(null);
                    if (onOpenReader) onOpenReader(target);
                  }}
                  className="text-amber-600 dark:text-amber-400 font-bold hover:underline cursor-pointer"
                >
                  Buka Pembaca Modul Digital →
                </button>
              </div>

              <button
                onClick={() => {
                  showToast(`Selamat! Anda telah menyelesaikan Video Pembelajaran "${activeVideoModal.video.title}". Jam Pelajaran (JP) Anda telah ditambahkan ke log kemajuan!`);
                  setActiveVideoModal(null);
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-4 py-2.5 rounded-xl transition flex items-center gap-2 cursor-pointer shadow-md self-end sm:self-auto"
              >
                <CheckCircle2 className="w-4 h-4" /> Tandai Video Selesai (+2 JP)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL VERIFIKASI MODUL AJAR (KHUSUS DIVISI MONEV DIKLAT & ADMIN) */}
      {verifyingMateri && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[92vh] overflow-y-auto custom-scrollbar">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-black bg-cyan-500 text-slate-950 uppercase tracking-wider">
                      DIVISI MONITORING & EVALUASI DIKLAT
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-500">
                      ID: {verifyingMateri.id}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-1">
                    Audit & Verifikasi Sah Modul Ajar
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Penjaminan mutu kurikulum, kelayakan bahan ajar, dan validasi rubrik evaluasi SKKNI
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setVerifyingMateri(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Target Module Info Box */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded ${getBadgeStyle(verifyingMateri.kelasTitle)}`}>
                  {verifyingMateri.kelasTitle}
                </span>
                <span className="text-[10px] font-mono font-bold bg-slate-200 dark:bg-slate-800 px-2 py-0.5 rounded uppercase text-slate-700 dark:text-slate-300">
                  {verifyingMateri.fileType} · {verifyingMateri.fileSize}
                </span>
              </div>
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                {verifyingMateri.title}
              </h4>
              <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
                {verifyingMateri.description}
              </p>
              {verifyingMateri.codeUnit && (
                <div className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5 pt-1">
                  <FileCode className="w-3.5 h-3.5" /> Unit SKKNI: {verifyingMateri.codeUnit}
                </div>
              )}
            </div>

            <form onSubmit={handleSaveVerification} className="space-y-4 text-xs">
              {/* 4 Poin Standar Mutu Monev Diklat */}
              <div className="space-y-2">
                <label className="block text-[11px] uppercase tracking-wider font-extrabold text-slate-700 dark:text-slate-300">
                  Checklist Kriteria Audit Mutu (Standar Monev Diklat):
                </label>
                <div className="space-y-2.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={verifChecklist.skkniConformity}
                      onChange={(e) =>
                        setVerifChecklist({ ...verifChecklist, skkniConformity: e.target.checked })
                      }
                      className="mt-0.5 w-4 h-4 text-cyan-600 rounded cursor-pointer"
                    />
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200">
                        1. Kesesuaian Kurikulum 14 Unit SKKNI & KBLI Vokasi
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Materi modul selaras dengan Elemen Kompetensi (EK) dan Kriteria Unjuk Kerja (KUK) Kemnaker.
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={verifChecklist.learningRubricComplete}
                      onChange={(e) =>
                        setVerifChecklist({ ...verifChecklist, learningRubricComplete: e.target.checked })
                      }
                      className="mt-0.5 w-4 h-4 text-cyan-600 rounded cursor-pointer"
                    />
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200">
                        2. Kelengkapan Video HLS & Lembar Praktik Mandiri
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Terdapat video bimbingan instruktur berdurasi cukup dan lembar instruksi tugas praktikum.
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={verifChecklist.cbtAssessmentValid}
                      onChange={(e) =>
                        setVerifChecklist({ ...verifChecklist, cbtAssessmentValid: e.target.checked })
                      }
                      className="mt-0.5 w-4 h-4 text-cyan-600 rounded cursor-pointer"
                    />
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200">
                        3. Validitas Instrumen Evaluasi CBT & Bank Soal
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Soal pre-test dan post-test CBT terkalibrasi dengan passing grade KKM 75-80.
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={verifChecklist.digitalFormattingStandard}
                      onChange={(e) =>
                        setVerifChecklist({ ...verifChecklist, digitalFormattingStandard: e.target.checked })
                      }
                      className="mt-0.5 w-4 h-4 text-cyan-600 rounded cursor-pointer"
                    />
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200">
                        4. Format E-Book Interaktif & Keterbacaan Peserta
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Struktur bab, alokasi jam pelajaran (JP), dan tata letak dapat diakses optimal di mobile/desktop.
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Skor & Status Keputusan Verifikasi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[11px] font-extrabold text-slate-700 dark:text-slate-300">
                    Status Keputusan Audit Monev:
                  </label>
                  <select
                    value={verifStatusChoice}
                    onChange={(e) => setVerifStatusChoice(e.target.value as 'Terverifikasi' | 'Revisi')}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-bold outline-none focus:ring-2 focus:ring-cyan-500 text-slate-900 dark:text-white"
                  >
                    <option value="Terverifikasi">✓ Terverifikasi Sah & Memenuhi Standar</option>
                    <option value="Revisi">⚠️ Perlu Revisi / Perbaikan Instruktur</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-extrabold text-slate-700 dark:text-slate-300">
                    Nilai Skor Kelayakan Mutu (70 - 100):
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={70}
                      max={100}
                      value={verifScore}
                      onChange={(e) => setVerifScore(Number(e.target.value))}
                      className="w-full accent-cyan-500 cursor-pointer"
                    />
                    <span className="font-mono font-black text-cyan-500 text-sm px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                      {verifScore}
                    </span>
                  </div>
                </div>
              </div>

              {/* Catatan / Rekomendasi Auditor */}
              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold text-slate-700 dark:text-slate-300">
                  Catatan Evaluasi / Berita Acara Verifikasi Monev Diklat:
                </label>
                <textarea
                  rows={3}
                  required
                  value={verifNotes}
                  onChange={(e) => setVerifNotes(e.target.value)}
                  placeholder="Tuliskan rekomendasi atau catatan audit kesesuaian kurikulum..."
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 outline-none focus:ring-2 focus:ring-cyan-500 text-xs text-slate-800 dark:text-slate-200"
                />
              </div>

              {/* Auditor Signatory Info */}
              <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between text-xs">
                <div>
                  <div className="text-[10px] text-cyan-600 dark:text-cyan-400 font-bold uppercase">
                    Auditor Penanggung Jawab:
                  </div>
                  <div className="font-black text-slate-900 dark:text-white">
                    Fajar Pratama, S.Pd., M.Ed.
                  </div>
                  <div className="text-[10px] text-slate-500">
                    NIP. 198706152011011003 · Kepala Divisi Monev Diklat LPK MSR
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-400">Tanggal Audit:</div>
                  <div className="font-mono font-bold text-slate-800 dark:text-slate-200">
                    {new Date().toISOString().split('T')[0]}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setVerifyingMateri(null)}
                  className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold transition cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black shadow-lg transition flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Simpan Verifikasi Monev Diklat</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
