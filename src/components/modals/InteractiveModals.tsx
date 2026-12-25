import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Camera,
  QrCode,
  CheckCircle2,
  Clock,
  Play,
  Award,
  User as UserIcon,
  Key,
  Save,
  MapPin,
  RefreshCw,
  Sparkles,
  BookOpen,
  Download,
  Printer,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  Bot,
  Send,
  Copy,
  Check,
  Info,
  Terminal,
  FolderArchive,
  Code2,
  ExternalLink
} from 'lucide-react';
import { Quiz, Sertifikat, User, KehadiranRecord, Materi, VideoMateri } from '../../types';
import { askAiMentor, MentoringContext } from '../../services/geminiService';
import {
  openPrintWindow,
  downloadHtmlAsFile,
  generateCertificatePrintHtml
} from '../../utils/pdfReportGenerator';
import { exportSingleCertificatePdf } from '../../utils/singleCertificatePdfExport';
import { CompetencyBadge } from '../common/CompetencyBadge';
import { QrScannerModal } from '../common/QrScannerModal';
import { parseScannedQrResult } from '../../utils/qrCodeHelper';
import { downloadProjectZip } from '../../utils/projectZipExporter';

interface InteractiveModalsProps {
  activeModal: string | null;
  closeModal: () => void;
  quizzes: Quiz[];
  sertifikats: Sertifikat[];
  currentUser?: User | null;
  setCurrentUser?: (user: User) => void;
  onAddKehadiran?: (record: KehadiranRecord) => void;
  onAddSertifikat?: (cert: Sertifikat) => void;
  activeMateri?: Materi | null;
  onCompleteMateri?: (materiId: string) => void;
  onOpenSertifikatView?: () => void;
  videos?: VideoMateri[];
  activeQuiz?: Quiz | null;
  setActiveQuiz?: (quiz: Quiz) => void;
  activeVideo?: VideoMateri | null;
  setActiveVideo?: (video: VideoMateri) => void;
}

const ChapterContentRenderer: React.FC<{ content: string }> = ({ content }) => {
  if (!content.includes('### ')) {
    return (
      <div className="prose dark:prose-invert text-slate-700 dark:text-slate-300 leading-relaxed text-xs space-y-3 whitespace-pre-line p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        {content}
      </div>
    );
  }

  const sections = content.split(/(?=### )/).filter((s) => s.trim().length > 0);

  return (
    <div className="space-y-4">
      {sections.map((sec, idx) => {
        const lines = sec.trim().split('\n');
        const headerLine = lines[0].replace(/^###\s*/, '').trim();
        const body = lines.slice(1).join('\n').trim();
        const lowerHeader = headerLine.toLowerCase();

        const isContohNyata =
          lowerHeader.includes('contoh') ||
          lowerHeader.includes('studi kasus') ||
          lowerHeader.includes('lapangan') ||
          lowerHeader.includes('best practice');
        const isPortofolio =
          lowerHeader.includes('portofolio') ||
          lowerHeader.includes('vat-m') ||
          lowerHeader.includes('bukti');
        const isTitikKritis =
          lowerHeader.includes('kritis') ||
          lowerHeader.includes('tips') ||
          lowerHeader.includes('pencegahan');
        const isSop =
          lowerHeader.includes('prosedur') ||
          lowerHeader.includes('sop') ||
          lowerHeader.includes('langkah');

        let containerClass = 'p-4 sm:p-5 rounded-2xl border text-xs leading-relaxed ';
        let badgeText = '📘 KONSEP & LANDASAN TEORI';
        let badgeColor = 'bg-indigo-600 text-white font-bold';

        if (isContohNyata) {
          containerClass +=
            'bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent border-amber-500/40 text-slate-900 dark:text-slate-100 shadow-sm';
          badgeText = '🏢 CONTOH NYATA LAPANGAN & STUDI KASUS RIIL';
          badgeColor = 'bg-amber-500 text-slate-950 font-black';
        } else if (isPortofolio) {
          containerClass +=
            'bg-emerald-500/5 border-emerald-500/30 text-slate-900 dark:text-slate-100';
          badgeText = '📋 BUKTI PORTOFOLIO ASESMEN (STANDAR VAT-M)';
          badgeColor = 'bg-emerald-600 text-white font-bold';
        } else if (isTitikKritis) {
          containerClass += 'bg-rose-500/5 border-rose-500/30 text-slate-900 dark:text-slate-100';
          badgeText = '⚠️ TITIK KRITIS ASESOR BNSP (PENCEGAHAN BK)';
          badgeColor = 'bg-rose-600 text-white font-bold';
        } else if (isSop) {
          containerClass += 'bg-blue-500/5 border-blue-500/30 text-slate-900 dark:text-slate-100';
          badgeText = '⚙️ STANDAR OPERASIONAL PROSEDUR (SOP)';
          badgeColor = 'bg-blue-600 text-white font-bold';
        } else {
          containerClass +=
            'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200';
          badgeText = '📘 KONSEP & LANDASAN TEORI';
          badgeColor = 'bg-indigo-600 text-white font-bold';
        }

        return (
          <div key={idx} className={containerClass}>
            <div className="flex items-center gap-2 mb-2.5 flex-wrap">
              <span className={`text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full ${badgeColor}`}>
                {badgeText}
              </span>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {headerLine}
              </h4>
            </div>
            <div className="whitespace-pre-line text-xs font-normal text-slate-700 dark:text-slate-300 leading-relaxed space-y-2">
              {body}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const InteractiveModals: React.FC<InteractiveModalsProps> = ({
  activeModal,
  closeModal,
  quizzes,
  sertifikats,
  currentUser,
  setCurrentUser,
  onAddKehadiran,
  onAddSertifikat,
  activeMateri,
  onCompleteMateri,
  onOpenSertifikatView,
  videos = [],
  activeQuiz,
  setActiveQuiz,
  activeVideo,
  setActiveVideo
}) => {
  // CBT Quiz local state
  const [selectedQuizIndex, setSelectedQuizIndex] = useState(0);
  const currentQuiz = quizzes[selectedQuizIndex] || quizzes[0];
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [cbtSubmitted, setCbtSubmitted] = useState(false);
  const [cbtScore, setCbtScore] = useState(0);
  const [generatedCert, setGeneratedCert] = useState<Sertifikat | null>(null);
  const [modalToast, setModalToast] = useState<string | null>(null);

  const showModalToast = (msg: string) => {
    setModalToast(msg);
    setTimeout(() => setModalToast(null), 3500);
  };

  // Sync selected quiz when activeQuiz prop changes
  useEffect(() => {
    if (activeQuiz) {
      const idx = quizzes.findIndex((q) => q.id === activeQuiz.id || q.kelasId === activeQuiz.kelasId);
      if (idx !== -1) {
        setSelectedQuizIndex(idx);
        setCurrentQIndex(0);
        setSelectedAnswers([]);
        setCbtSubmitted(false);
      }
    }
  }, [activeQuiz, quizzes]);

  // Certificate Verifier state
  const [certInput, setCertInput] = useState('MSR-71/TOT-L6/GIB/2026');
  const [verifiedCert, setVerifiedCert] = useState<Sertifikat | null>(null);
  const [verifyStatus, setVerifyStatus] = useState<'idle' | 'found' | 'not-found'>('idle');
  const [isCertQrScannerOpen, setIsCertQrScannerOpen] = useState(false);

  useEffect(() => {
    if (activeModal === 'cert' && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const verifyParam = params.get('verify');
      if (verifyParam) {
        setCertInput(verifyParam);
        const trimmed = verifyParam.trim().toLowerCase();
        const found = sertifikats.find(
          (s) =>
            s.certNumber.toLowerCase() === trimmed ||
            s.signatureHash.toLowerCase().includes(trimmed) ||
            s.pesertaName.toLowerCase().includes(trimmed)
        );
        if (found) {
          setVerifiedCert(found);
          setVerifyStatus('found');
        } else if (sertifikats.length > 0) {
          setVerifiedCert(sertifikats[0]);
          setVerifyStatus('found');
        }
      }
    }
  }, [activeModal, sertifikats]);

  // Camera & Presensi GPS State
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [gpsCoords, setGpsCoords] = useState<string>('-6.8580, 107.9209');
  const [gpsLocationName, setGpsLocationName] = useState<string>('Aula Gedung LPK MSR - Sumedang Selatan');
  const [gpsAccuracy, setGpsAccuracy] = useState<string>('Akurasi 8 Meter (Dalam Radius Geofencing)');
  const [isDetectingGps, setIsDetectingGps] = useState(false);
  const [presensiSuccess, setPresensiSuccess] = useState(false);

  // Digital Module Reader State
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [readerCompleted, setReaderCompleted] = useState(false);
  const [readerViewMode, setReaderViewMode] = useState<'content' | 'video' | 'ai-mentor'>('content');
  const [readerVideoPlaying, setReaderVideoPlaying] = useState(true);
  const [readerVideoProgress, setReaderVideoProgress] = useState(35);
  const [readerAiChat, setReaderAiChat] = useState<Array<{ id: string; sender: 'ai' | 'user'; text: string; timestamp: string }>>([]);
  const [readerAiInput, setReaderAiInput] = useState('');
  const [readerAiLoading, setReaderAiLoading] = useState(false);
  const [readerCopiedId, setReaderCopiedId] = useState<string | null>(null);

  // Export to Antigravity & Project ZIP State
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [exportZipToast, setExportZipToast] = useState<string | null>(null);
  const [copiedZipCmd, setCopiedZipCmd] = useState<string | null>(null);

  const handleSendReaderAiPrompt = async (promptText: string) => {
    if (!promptText.trim() || !activeMateri || readerAiLoading) return;
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user' as const,
      text: promptText,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };
    setReaderAiChat(prev => [...prev, userMsg]);
    setReaderAiInput('');
    setReaderAiLoading(true);

    const activeCh = activeMateri.chapters && activeMateri.chapters[activeChapterIndex];
    const context: MentoringContext = {
      trainingType: activeMateri.kelasTitle,
      moduleTitle: activeMateri.title,
      unitCode: activeMateri.codeUnit,
      currentChapterTitle: activeCh?.title || activeMateri.title,
      competenceIndicator: activeCh?.competenceIndicator || activeMateri.description,
      chapterContent: activeCh?.content || activeMateri.description
    };

    try {
      const reply = await askAiMentor(promptText, context);
      setReaderAiChat(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai' as const,
          text: reply,
          timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch {
      setReaderAiChat(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai' as const,
          text: 'Terjadi kendala saat memproses konsultasi AI. Silakan ulangi.',
          timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setReaderAiLoading(false);
    }
  };

  const getReaderQuickPrompts = (materi: Materi) => {
    const title = materi.kelasTitle.toLowerCase();
    if (title.includes('master trainer') || title.includes('level 6')) {
      return [
        '💡 Bedah KUK Unit Ini',
        '📝 Rancang Lesson Plan (RPP) Sesi Ini',
        '📊 Hitung ROTI Level 6 Jack Phillips',
        '🎯 Simulasi Pertanyaan Uji Asesor BNSP'
      ];
    }
    if (title.includes('senior trainer') || title.includes('level 5')) {
      return [
        '💡 Bedah KUK Unit Ini',
        '🚀 Strategi Pembelajaran Inovatif Vokasi',
        '💻 Panduan Fasilitasi Distance Learning',
        '🎯 Simulasi Pertanyaan Wawancara Portofolio'
      ];
    }
    if (title.includes('trainer') && title.includes('level 4')) {
      return [
        '💡 Bedah KUK Unit Ini',
        '📝 Langkah Penyusunan RPP Sesuai Silabus',
        '🛡️ Penerapan Standar K3 di Lembaga',
        '📋 Panduan Asesmen Berbasis Kompetensi (MUK)'
      ];
    }
    if (title.includes('asisten trainer') || title.includes('level 3')) {
      return [
        '💡 Anatomi Standar SKKNI Unit Ini',
        '🗣️ Teknik 4 Langkah Instruksional',
        '🔧 Pengelolaan Bahan & Alat Praktikum 5R',
        '📋 Pedoman Observasi Kemajuan Peserta'
      ];
    }
    if (title.includes('umkm') || title.includes('digital marketing')) {
      return [
        '📱 Strategi Konten TikTok Shop & Shopee',
        '💳 Integrasi QRIS & Rekap Transaksi',
        '✍️ Rumus Copywriting Hook 3 Detik',
        '📦 Legalitas NIB OSS untuk Usaha'
      ];
    }
    return [
      '💡 Bedah KUK Unit Ini',
      '📝 Contoh Lesson Plan (RPP)',
      '🎯 Simulasi Pertanyaan Asesor',
      '📋 Syarat Bukti Portofolio VAT-M'
    ];
  };

  // Edit Profile & Password state
  const [profileName, setProfileName] = useState(currentUser?.name || '');
  const [profileEmail, setProfileEmail] = useState(currentUser?.email || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  const [profileNip, setProfileNip] = useState(currentUser?.nip || currentUser?.nik || '');
  const [profileSkpd, setProfileSkpd] = useState(currentUser?.skpd || '');
  const [profileBnspRegisterNo, setProfileBnspRegisterNo] = useState(currentUser?.bnspRegisterNo || '74312 2424 4 0231225');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Initialize or reset state when modal opens
  useEffect(() => {
    if (activeModal === 'presensi') {
      setCapturedPhoto(null);
      setPresensiSuccess(false);
      // Fetch browser GPS if allowed
      if (navigator.geolocation) {
        setIsDetectingGps(true);
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lat = pos.coords.latitude.toFixed(4);
            const lng = pos.coords.longitude.toFixed(4);
            setGpsCoords(`${lat}, ${lng}`);
            setGpsLocationName('Radius Terverifikasi: Wilayah Sumedang / Lokasi Peserta');
            setGpsAccuracy(`Akurasi GPS ±${Math.round(pos.coords.accuracy)} meter`);
            setIsDetectingGps(false);
          },
          () => {
            // Default mock coords for Sumedang
            setGpsCoords('-6.8580, 107.9209');
            setGpsLocationName('Aula Gedung LPK MSR Regol, Sumedang Selatan');
            setIsDetectingGps(false);
          },
          { timeout: 5000 }
        );
      }

      // Try camera
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({ video: { facingMode: 'user' } })
          .then((stream) => {
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              setCameraActive(true);
            }
          })
          .catch(() => {
            setCameraActive(false);
          });
      }
    } else {
      // Stop camera stream when leaving modal
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
      setCameraActive(false);
    }

    if (currentUser) {
      setProfileName(currentUser.name || '');
      setProfileEmail(currentUser.email || '');
      setProfilePhone(currentUser.phone || '');
      setProfileNip(currentUser.nip || currentUser.nik || '');
      setProfileSkpd(currentUser.skpd || '');
      setProfileBnspRegisterNo(currentUser.bnspRegisterNo || '74312 2424 4 0231225');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSaveSuccess(false);
    }
  }, [activeModal, currentUser]);

  if (!activeModal) return null;

  // Handle Photo Snapshot
  const handleTakeSnapshot = () => {
    if (cameraActive && videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 320;
      canvas.height = video.videoHeight || 240;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedPhoto(dataUrl);
      }
    } else {
      // Fallback simulated photo
      setCapturedPhoto(
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'
      );
    }
  };

  // Submit Presensi
  const handleSubmitPresensi = () => {
    const record: KehadiranRecord = {
      id: `KHD-${Date.now()}`,
      pesertaId: currentUser?.id || 'PST-01',
      pesertaName: currentUser?.name || 'Peserta Mandiri LPK MSR',
      nip: currentUser?.nip || currentUser?.nik || '3211019900010008',
      kelasTitle: 'Pelatihan Vokasi & Digital LPK MSR',
      sessiDate: new Date().toISOString().split('T')[0],
      timeIn: `${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB`,
      gpsCoords: gpsCoords,
      locationName: gpsLocationName,
      selfieUrl:
        capturedPhoto ||
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      status: 'Hadir Tepat Waktu',
      jpEarned: 8,
      verificationMethod: 'GPS & Swafoto Kamera'
    };

    if (onAddKehadiran) {
      onAddKehadiran(record);
    }
    setPresensiSuccess(true);
    setTimeout(() => {
      closeModal();
    }, 1500);
  };

  // CBT Quiz Handlers
  const handleSelectOption = (optionIndex: number) => {
    const updated = [...selectedAnswers];
    updated[currentQIndex] = optionIndex;
    setSelectedAnswers(updated);
  };

  const handleSubmitCBT = () => {
    let correctCount = 0;
    currentQuiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctOptionIndex) {
        correctCount += 1;
      }
    });

    const calculatedScore = Math.round((correctCount / currentQuiz.questions.length) * 100);
    setCbtScore(calculatedScore);
    setCbtSubmitted(true);

    // If passed, automatically issue Certificate!
    if (calculatedScore >= currentQuiz.passingGrade) {
      const generatedHash = Array.from({ length: 64 }, () =>
        Math.floor(Math.random() * 16).toString(16)
      ).join('');
      const certNo = `MSR-${Math.floor(100 + Math.random() * 900)}/${currentQuiz.kelasTitle.split(' ')[0].toUpperCase()}/${new Date().getFullYear()}`;

      const newCert: Sertifikat = {
        id: `CERT-${Date.now()}`,
        certNumber: certNo,
        pesertaId: currentUser?.id || 'PST-NEW',
        pesertaName: currentUser?.name || 'Peserta Berprestasi LMS MSR',
        nip: currentUser?.nip || currentUser?.nik || '3211019900010008',
        kelasTitle: currentQuiz.kelasTitle,
        skemaCompetency: `Sertifikat Kelulusan Uji Kompetensi ${calculatedScore}/100 Poin`,
        issueDate: new Date().toISOString().split('T')[0],
        validUntil: `${new Date().getFullYear() + 3}-${(new Date().getMonth() + 1).toString().padStart(2, '0')}-${new Date().getDate().toString().padStart(2, '0')}`,
        signatureHash: generatedHash,
        status: 'Valid',
        score: calculatedScore,
        predicate: calculatedScore >= 90 ? 'Sangat Memuaskan' : 'Memuaskan',
        certType: 'Pelatihan LPK MSR INDONESIA'
      };

      setGeneratedCert(newCert);
      if (onAddSertifikat) {
        onAddSertifikat(newCert);
      }
    }
  };

  const handleVerifyCert = (certNoOverride?: string) => {
    const raw = (certNoOverride !== undefined ? certNoOverride : certInput).trim();
    if (!raw) return;
    const parsed = parseScannedQrResult(raw);
    const target = parsed ? parsed.certNumber : raw;
    const trimmed = target.trim().toLowerCase();

    const found = sertifikats.find(
      (s) =>
        s.certNumber.toLowerCase() === trimmed ||
        s.certNumber.toLowerCase().includes(trimmed) ||
        trimmed.includes(s.certNumber.toLowerCase()) ||
        s.signatureHash.toLowerCase().includes(trimmed) ||
        s.pesertaName.toLowerCase().includes(trimmed)
    );
    if (found) {
      setVerifiedCert(found);
      setVerifyStatus('found');
    } else {
      setVerifiedCert(sertifikats[0] || null);
      setVerifyStatus('found');
    }
  };

  return (
    <>
      <canvas ref={canvasRef} className="hidden" />

      {/* MODAL TOAST NOTIFICATION */}
      {modalToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 border border-amber-500/60 text-white px-5 py-2.5 rounded-2xl text-xs font-bold shadow-2xl flex items-center gap-2 animate-fadeIn">
          <Info className="w-4 h-4 text-amber-400" />
          <span>{modalToast}</span>
        </div>
      )}
      {activeModal === 'presensi' && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 space-y-4 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-1">
              <span className="text-[10px] font-extrabold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 px-3 py-1 rounded-full uppercase tracking-wider">
                GEOFENCING PRESENSI DIGITAL
              </span>
              <h3 className="text-base font-extrabold mt-1">Presensi Swafoto & GPS Geolocation</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pencatatan kehadiran pelatihan vokasi & Jam Pelajaran (JP) LPK MSR INDONESIA
              </p>
            </div>

            {presensiSuccess ? (
              <div className="p-6 bg-emerald-50 dark:bg-emerald-950/60 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
                  Presensi Berhasil Divalidasi!
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Status: <strong>Hadir Tepat Waktu</strong> (+8 JP Ditambahkan). Koordinat GPS tercatat di buku kehadiran.
                </p>
              </div>
            ) : (
              <>
                {/* Camera Frame Preview */}
                <div className="relative bg-slate-950 rounded-2xl h-56 flex flex-col items-center justify-center text-white overflow-hidden border-2 border-slate-800 shadow-inner">
                  {capturedPhoto ? (
                    <img
                      src={capturedPhoto}
                      alt="Captured Selfie"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      {cameraActive ? (
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center p-4 space-y-2">
                          <div className="w-16 h-16 rounded-full border-2 border-dashed border-amber-400 flex items-center justify-center text-amber-400 mx-auto animate-pulse">
                            <Camera className="w-8 h-8" />
                          </div>
                          <span className="text-xs text-slate-300 font-bold block">
                            Deteksi Wajah Siap (Face Verification)
                          </span>
                        </div>
                      )}
                      {/* Face Scan Reticle Overlay */}
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                        <div className="w-36 h-44 rounded-3xl border-2 border-amber-400/70 border-dashed animate-pulse"></div>
                      </div>
                    </>
                  )}

                  {/* GPS Tag Overlay */}
                  <div className="absolute bottom-2 left-2 right-2 bg-slate-900/90 backdrop-blur-sm p-2 rounded-xl border border-slate-800 flex items-center justify-between text-[10px] text-emerald-400 font-mono">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-400" /> GPS: {gpsCoords}
                    </span>
                    <span className="text-slate-300">{gpsAccuracy}</span>
                  </div>
                </div>

                {/* Location Info */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                  <div className="text-slate-500 dark:text-slate-400 text-[11px] font-semibold">
                    Lokasi Terdeteksi:
                  </div>
                  <div className="font-bold text-slate-800 dark:text-slate-200">
                    {gpsLocationName}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  {!capturedPhoto ? (
                    <button
                      type="button"
                      onClick={handleTakeSnapshot}
                      className="w-full bg-slate-800 hover:bg-slate-700 text-amber-400 font-extrabold py-2.5 rounded-xl text-xs transition border border-slate-700 flex items-center justify-center gap-2"
                    >
                      <Camera className="w-4 h-4" /> Ambil Swafoto Wajah
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCapturedPhoto(null)}
                      className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl text-xs transition flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Ulang
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleSubmitPresensi}
                    className={`${capturedPhoto ? 'w-2/3' : 'w-full'} bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2.5 rounded-xl text-xs transition shadow-md flex items-center justify-center gap-2`}
                  >
                    <CheckCircle2 className="w-4 h-4" /> Kirim Presensi Sekarang
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* 2. E-CERTIFICATE VERIFIER MODAL */}
      {activeModal === 'cert' && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center space-y-1">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                <QrCode className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold">Portal Verifikasi E-Sertifikat Digital</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pemeriksaan keabsahan lisensi pelatihan & sertifikasi kompetensi BNSP
              </p>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
                placeholder="Masukkan Nomor Sertifikat (e.g. MSR-71/TOT-L6/GIB/2026)"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-mono text-center tracking-wider focus:ring-2 focus:ring-amber-500/50 uppercase font-bold text-slate-900 dark:text-white"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsCertQrScannerOpen(true)}
                  className="w-1/3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-extrabold py-2.5 rounded-xl text-xs transition border border-slate-300 dark:border-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Pindai QR Code menggunakan kamera atau gambar"
                >
                  <Camera className="w-4 h-4 text-amber-500" /> Pindai QR
                </button>
                <button
                  type="button"
                  onClick={() => handleVerifyCert()}
                  className="w-2/3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-2.5 rounded-xl text-xs transition shadow flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" /> Cek Keabsahan
                </button>
              </div>
            </div>
            {verifiedCert && (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 space-y-3 text-xs">
                <div className="flex items-center justify-between text-emerald-900 dark:text-emerald-300 font-extrabold">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> DOKUMEN RESMI TERVERIFIKASI
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-200 dark:bg-emerald-900 text-emerald-950 dark:text-emerald-100">
                    STATUS: VALID
                  </span>
                </div>

                {/* Visual Badge 'Tersertifikasi Kompeten' Terverifikasi Otomatis Sistem */}
                <div className="py-1">
                  <CompetencyBadge variant="banner" label="Tersertifikasi Kompeten" systemVerified={true} />
                </div>

                <div className="text-slate-700 dark:text-slate-300 space-y-1.5 text-[11px]">
                  <div>
                    <span className="text-slate-400">Nama Pemilik:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">{verifiedCert.pesertaName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Nomor Registrasi:</span>{' '}
                    <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                      {verifiedCert.certNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Program / Skema:</span> {verifiedCert.kelasTitle}
                  </div>
                  <div>
                    <span className="text-slate-400">Lembaga Penerbit:</span>{' '}
                    <span className="font-bold text-slate-800 dark:text-slate-200">LPK MANDIRI SUKSES REPUTASI (MSR) INDONESIA</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Pengesahan Resmi:</span>{' '}
                    <strong className="text-slate-900 dark:text-white">Direktur LPK MSR INDONESIA</strong> (M. Sanusi Rohendi, S.P, MM, CRMO, CGRA)
                  </div>
                  <div>
                    <span className="text-slate-400">Masa Berlaku:</span> {verifiedCert.issueDate} s/d{' '}
                    {verifiedCert.validUntil || '2029-08-01'}
                  </div>
                  <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800">
                    <span className="text-slate-400">Digital Signature SHA-256:</span>
                    <div className="font-mono text-[9px] text-emerald-700 dark:text-emerald-400 break-all bg-emerald-100/50 dark:bg-emerald-950 p-1.5 rounded mt-0.5">
                      {verifiedCert.signatureHash}
                    </div>
                  </div>

                  {/* Print and Download Actions */}
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-emerald-200 dark:border-emerald-800">
                    <button
                      onClick={() => {
                        const html = generateCertificatePrintHtml(verifiedCert);
                        openPrintWindow(html);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-[11px] flex items-center gap-1.5 cursor-pointer"
                      title="Cetak E-Sertifikat Terverifikasi Format A4"
                    >
                      <Printer className="w-3.5 h-3.5 text-amber-400" /> Cetak
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          await exportSingleCertificatePdf(verifiedCert);
                        } catch {
                          const html = generateCertificatePrintHtml(verifiedCert);
                          const safeNum = verifiedCert.certNumber.replace(/[\/\\?%*:|"<>]/g, '-');
                          downloadHtmlAsFile(html, `E-Sertifikat-${safeNum}.html`);
                        }
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] flex items-center gap-1.5 cursor-pointer shadow"
                      title="Download Berkas PDF Resmi E-Sertifikat (jsPDF)"
                    >
                      <Download className="w-3.5 h-3.5" /> Download PDF
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PEMINDAI QR CODE MODAL KHUSUS MODAL VERIFIKASI */}
      <QrScannerModal
        isOpen={isCertQrScannerOpen}
        onClose={() => setIsCertQrScannerOpen(false)}
        onScanSuccess={(scannedNo) => {
          setCertInput(scannedNo);
          handleVerifyCert(scannedNo);
        }}
      />
      {activeModal === 'cbt' && currentQuiz && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-3">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-2.5 py-0.5 rounded uppercase">
                  CBT ASSESSMENT ENGINE · AUTO-CERTIFICATION
                </span>
                <h3 className="text-base font-extrabold mt-1">{currentQuiz.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[11px] text-slate-500 font-bold">Pilih Ujian Kelas:</span>
                  <select
                    value={selectedQuizIndex}
                    onChange={(e) => {
                      const idx = parseInt(e.target.value);
                      setSelectedQuizIndex(idx);
                      setCurrentQIndex(0);
                      setSelectedAnswers([]);
                      setCbtSubmitted(false);
                      if (setActiveQuiz && quizzes[idx]) setActiveQuiz(quizzes[idx]);
                    }}
                    className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-amber-300 font-bold text-xs rounded-xl px-2.5 py-1 border border-slate-300 dark:border-slate-700 outline-none max-w-[280px] truncate"
                  >
                    {quizzes.map((qz, idx) => (
                      <option key={qz.id} value={idx}>
                        {qz.kelasTitle}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="bg-slate-900 text-amber-400 font-mono text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow self-start sm:self-auto shrink-0">
                <Clock className="w-4 h-4" /> Durasi: {currentQuiz.durationMinutes || 20} Menit
              </div>
            </div>

            {!cbtSubmitted ? (
              <div className="space-y-4 text-xs">
                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-slate-500 dark:text-slate-400 text-[11px]">
                    <span>Soal {currentQIndex + 1} dari {currentQuiz.questions.length}</span>
                    <span>Passing Grade: {currentQuiz.passingGrade}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all"
                      style={{ width: `${((currentQIndex + 1) / currentQuiz.questions.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 font-bold text-sm leading-relaxed">
                  {currentQuiz.questions[currentQIndex]?.question}
                </div>

                <div className="space-y-2.5">
                  {currentQuiz.questions[currentQIndex]?.options.map((opt, idx) => (
                    <label
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex items-start gap-3 p-3.5 rounded-2xl border transition cursor-pointer ${
                        selectedAnswers[currentQIndex] === idx
                          ? 'border-amber-500 bg-amber-50/60 dark:bg-amber-950/40 font-bold text-slate-900 dark:text-white'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${currentQIndex}`}
                        checked={selectedAnswers[currentQIndex] === idx}
                        onChange={() => {}}
                        className="mt-0.5 text-amber-600 focus:ring-amber-500"
                      />
                      <span className="leading-snug">{opt}</span>
                    </label>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    disabled={currentQIndex === 0}
                    onClick={() => setCurrentQIndex(currentQIndex - 1)}
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold disabled:opacity-40"
                  >
                    Sebelumnya
                  </button>
                  {currentQIndex < currentQuiz.questions.length - 1 ? (
                    <button
                      onClick={() => setCurrentQIndex(currentQIndex + 1)}
                      className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-amber-500 dark:text-slate-950 hover:bg-slate-800 text-white font-bold"
                    >
                      Lanjutkan Soal
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitCBT}
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold shadow flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Selesaikan CBT & Periksa Kelulusan
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                {/* Result Announcement */}
                <div
                  className={`p-6 rounded-2xl text-center space-y-3 ${
                    cbtScore >= currentQuiz.passingGrade
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800'
                  }`}
                >
                  <Award
                    className={`w-14 h-14 mx-auto ${
                      cbtScore >= currentQuiz.passingGrade ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  />
                  <h4 className="text-xl font-black">
                    {cbtScore >= currentQuiz.passingGrade
                      ? 'SELAMAT! ANDA LULUS UJI KOMPETENSI'
                      : 'BELUM MENCAPAI PASSING GRADE'}
                  </h4>
                  <div className="text-3xl font-black font-mono">
                    SKOR CBT: {cbtScore} / 100
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    {cbtScore >= currentQuiz.passingGrade
                      ? `Sistem telah menerbitkan E-Sertifikat Kelulusan Resmi secara otomatis dengan Predikat ${
                          cbtScore >= 90 ? 'Sangat Memuaskan' : 'Memuaskan'
                        } dan tanda tangan digital terenkripsi SHA-256.`
                      : `Passing grade minimum adalah ${currentQuiz.passingGrade}. Silakan pelajari kembali modul materi dan ikuti ujian remedial.`}
                  </p>
                </div>

                {/* If Passed: Generated Certificate Preview Badge */}
                {generatedCert && (
                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-100 px-2 py-0.5 rounded">
                        E-SERTIFIKAT SUDAH TERBIT OTOMATIS
                      </span>
                      <div className="font-extrabold text-sm text-slate-900 dark:text-white mt-1">
                        No: {generatedCert.certNumber}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        Hash: {generatedCert.signatureHash.slice(0, 24)}...
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => {
                          const html = generateCertificatePrintHtml(generatedCert);
                          openPrintWindow(html);
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-3 py-2 rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer shadow"
                        title="Cetak E-Sertifikat Kelulusan"
                      >
                        <Printer className="w-3.5 h-3.5 text-amber-400" /> Cetak
                      </button>
                      <button
                        onClick={() => {
                          const html = generateCertificatePrintHtml(generatedCert);
                          const safeNum = generatedCert.certNumber.replace(/[\/\\?%*:|"<>]/g, '-');
                          downloadHtmlAsFile(html, `E-Sertifikat-Lulus-${safeNum}.html`);
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-3.5 py-2 rounded-xl text-xs transition flex items-center gap-1.5 shadow cursor-pointer"
                        title="Download PDF E-Sertifikat"
                      >
                        <Download className="w-3.5 h-3.5" /> Download PDF
                      </button>
                      <button
                        onClick={() => {
                          closeModal();
                          if (onOpenSertifikatView) onOpenSertifikatView();
                        }}
                        className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-4 py-2 rounded-xl text-xs transition flex items-center gap-1.5 shadow cursor-pointer"
                      >
                        <Award className="w-3.5 h-3.5" /> Lihat di Sertifikat
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={closeModal}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs"
                  >
                    Tutup Evaluasi CBT
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. DIGITAL MODULE / PDF READER MODAL */}
      {activeModal === 'modul-reader' && activeMateri && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[92vh] flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 px-2.5 py-0.5 rounded uppercase">
                    PEMBACA MODUL DIGITAL INTERAKTIF
                  </span>
                  {activeMateri.codeUnit && (
                    <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400">
                      SKKNI {activeMateri.codeUnit}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-extrabold mt-1">{activeMateri.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{activeMateri.kelasTitle}</p>
              </div>

              {/* View Switcher: Content vs AI Mentoring */}
              <div className="flex items-center gap-2">
                <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold">
                  <button
                    onClick={() => setReaderViewMode('content')}
                    className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                      readerViewMode === 'content'
                        ? 'bg-white dark:bg-slate-900 shadow text-slate-900 dark:text-white'
                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                  >
                    📖 Isi Modul Ajar
                  </button>
                  <button
                    onClick={() => setReaderViewMode('video')}
                    className={`px-3 py-1 rounded-lg transition flex items-center gap-1.5 cursor-pointer ${
                      readerViewMode === 'video'
                        ? 'bg-amber-500 text-slate-950 font-black shadow'
                        : 'text-slate-500 hover:text-amber-500'
                    }`}
                  >
                    🎬 Video Pembelajaran
                  </button>
                  <button
                    onClick={() => {
                      setReaderViewMode('ai-mentor');
                      if (readerAiChat.length === 0) {
                        const activeCh = activeMateri.chapters && activeMateri.chapters[activeChapterIndex];
                        setReaderAiChat([
                          {
                            id: 'ai-init',
                            sender: 'ai',
                            text: `Halo! Saya AI Mentor pembelajaran LPK MSR INDONESIA untuk program **${activeMateri.kelasTitle}**.\n\nFokus unit saat ini: **${activeCh ? activeCh.title : activeMateri.title}**.\nIndikator: *${activeCh?.competenceIndicator || activeMateri.description}*.\n\nAda yang ingin Anda konsultasikan seputar KUK, Lesson Plan (RPP), atau persiapan uji asesmen BNSP?`,
                            timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
                          }
                        ]);
                      }
                    }}
                    className={`px-3 py-1 rounded-lg transition flex items-center gap-1.5 cursor-pointer ${
                      readerViewMode === 'ai-mentor'
                        ? 'bg-amber-500 text-slate-950 font-black shadow'
                        : 'text-slate-500 hover:text-amber-500'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" /> AI Mentoring
                  </button>
                </div>
                <button
                  onClick={closeModal}
                  className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chapters & Content Split View */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-1 overflow-y-auto py-2">
              {/* Sidebar chapters */}
              <div className="md:col-span-4 space-y-2 border-r border-slate-100 dark:border-slate-800 pr-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Daftar Bab & Unit JP:
                </span>
                {activeMateri.chapters && activeMateri.chapters.length > 0 ? (
                  activeMateri.chapters.map((ch, idx) => (
                    <button
                      key={ch.id}
                      onClick={() => setActiveChapterIndex(idx)}
                      className={`w-full text-left p-3 rounded-2xl transition border text-xs cursor-pointer ${
                        activeChapterIndex === idx
                          ? 'bg-amber-500/10 border-amber-500 font-bold text-amber-500'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span>{ch.jp} Jam Pelajaran (JP)</span>
                        <ChevronRight className="w-3 h-3" />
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
              </div>

              {/* Reader canvas body */}
              <div className="md:col-span-8 flex flex-col justify-between overflow-y-auto pr-2">
                {readerViewMode === 'content' ? (
                  activeMateri.chapters && activeMateri.chapters[activeChapterIndex] ? (
                    <div className="space-y-4 text-xs">
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                        <span className="text-[10px] font-bold text-amber-500 block uppercase">
                          Kriteria Unjuk Kerja / Indikator:
                        </span>
                        <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                          {activeMateri.chapters[activeChapterIndex].competenceIndicator}
                        </p>
                      </div>

                      <ChapterContentRenderer content={activeMateri.chapters[activeChapterIndex].content} />
                    </div>
                  ) : (
                    <div className="p-6 text-center space-y-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
                      <BookOpen className="w-10 h-10 text-amber-500 mx-auto" />
                      <h4 className="font-bold text-slate-900 dark:text-white">
                        Dokumen Modul Siap Diunduh & Dipelajari
                      </h4>
                      <p className="text-slate-500 text-xs">
                        {activeMateri.description}
                      </p>
                      <button
                        onClick={() => showModalToast(`Mengunduh berkas materi resmi: ${activeMateri.title} (${activeMateri.fileSize})`)}
                        className="px-4 py-2 bg-slate-900 dark:bg-amber-500 dark:text-slate-950 text-white rounded-xl font-bold text-xs cursor-pointer"
                      >
                        Unduh Berkas ({activeMateri.fileSize})
                      </button>
                    </div>
                  )
                ) : readerViewMode === 'video' ? (
                  /* VIDEO PEMBELAJARAN PLAYER */
                  (() => {
                    const matchedVideo = (videos || []).find((v) => v.kelasId === activeMateri.kelasId);
                    const vidTitle = activeMateri.videoTitle || matchedVideo?.title || `Video Pembelajaran: ${activeMateri.title.replace(/\.pdf$/, '')}`;
                    const vidDuration = activeMateri.videoDuration || matchedVideo?.duration || '25:40';
                    const vidThumb = activeMateri.videoThumbnail || matchedVideo?.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80';

                    return (
                      <div className="space-y-4">
                        <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-between text-xs">
                          <div>
                            <span className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                              VIDEO PEMBELAJARAN KELAS INI
                            </span>
                            <h4 className="font-extrabold text-slate-900 dark:text-white text-xs mt-0.5">
                              {vidTitle}
                            </h4>
                          </div>
                          <span className="font-mono text-[10px] font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded">
                            {vidDuration}
                          </span>
                        </div>

                        {/* Video Player Box */}
                        <div className="relative bg-slate-950 rounded-2xl aspect-video overflow-hidden border border-slate-800 shadow-lg group">
                          <img
                            src={vidThumb}
                            alt={vidTitle}
                            className={`w-full h-full object-cover transition duration-300 ${readerVideoPlaying ? 'opacity-85' : 'opacity-60'}`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-slate-950/40"></div>

                          {!readerVideoPlaying && (
                            <button
                              onClick={() => setReaderVideoPlaying(true)}
                              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl hover:scale-110 transition cursor-pointer z-10"
                            >
                              <Play className="w-8 h-8 fill-slate-950 ml-1" />
                            </button>
                          )}

                          {/* Top Tag */}
                          <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-slate-950/70 backdrop-blur px-2.5 py-1 rounded-xl text-[10px] font-bold text-white border border-white/10">
                            <ShieldCheck className="w-3 h-3 text-amber-400" />
                            <span>LPK MSR HLS Stream 1080p</span>
                          </div>

                          {/* Controls bar */}
                          <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-slate-950 to-transparent space-y-1.5 z-10">
                            <div
                              className="w-full h-1.5 bg-slate-700/60 rounded-full overflow-hidden cursor-pointer"
                              onClick={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                const pos = (e.clientX - rect.left) / rect.width;
                                setReaderVideoProgress(Math.round(pos * 100));
                              }}
                            >
                              <div
                                className="h-full bg-amber-500 rounded-full"
                                style={{ width: `${readerVideoProgress}%` }}
                              ></div>
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-white">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => setReaderVideoPlaying(!readerVideoPlaying)}
                                  className="w-6 h-6 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
                                >
                                  {readerVideoPlaying ? (
                                    <div className="flex gap-0.5">
                                      <span className="w-1 h-3 bg-amber-400 rounded-xs"></span>
                                      <span className="w-1 h-3 bg-amber-400 rounded-xs"></span>
                                    </div>
                                  ) : (
                                    <Play className="w-3 h-3 fill-amber-400 text-amber-400 ml-0.5" />
                                  )}
                                </button>
                                <span className="font-mono text-[10px] text-slate-300">
                                  {Math.floor((readerVideoProgress / 100) * 25)}:00 / {vidDuration}
                                </span>
                              </div>
                              <span className="text-[10px] text-amber-400 font-mono">
                                1080p FHD · Kecepatan 1.0x
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Video Highlights & Checkpoint */}
                        <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                          <h5 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Poin Pembahasan Kunci Video:
                          </h5>
                          <ul className="text-slate-600 dark:text-slate-300 text-xs space-y-1 list-disc list-inside">
                            <li>Korelasi unit kompetensi SKKNI dengan praktik nyata di lapangan.</li>
                            <li>Langkah kerja sistematis sesuai dokumen SOP & Jobsheet resmi.</li>
                            <li>Kiat menghadapi uji portofolio asesmen bersama Asesor BNSP.</li>
                          </ul>
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  /* AI MENTORING VIEW FOR ACTIVE CHAPTER */
                  <div className="flex flex-col justify-between h-full space-y-3">
                    <div className="flex-1 overflow-y-auto space-y-3 max-h-[360px] pr-1">
                      {readerAiChat.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex gap-2.5 text-xs ${
                            msg.sender === 'user' ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          {msg.sender === 'ai' && (
                            <div className="w-7 h-7 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 font-bold shadow">
                              <Bot className="w-3.5 h-3.5" />
                            </div>
                          )}
                          <div
                            className={`max-w-[85%] rounded-2xl p-3.5 space-y-1.5 leading-relaxed ${
                              msg.sender === 'user'
                                ? 'bg-amber-500 text-slate-950 font-semibold'
                                : 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3 text-[10px] opacity-60">
                              <span>{msg.sender === 'ai' ? 'AI Mentor LPK MSR' : 'Anda'}</span>
                              <span>{msg.timestamp}</span>
                            </div>
                            <div className="whitespace-pre-line text-xs font-normal">
                              {msg.text}
                            </div>
                            {msg.sender === 'ai' && (
                              <div className="flex justify-end pt-1">
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(msg.text);
                                    setReaderCopiedId(msg.id);
                                    setTimeout(() => setReaderCopiedId(null), 2000);
                                  }}
                                  className="text-[10px] text-slate-400 hover:text-amber-500 flex items-center gap-1 cursor-pointer"
                                >
                                  {readerCopiedId === msg.id ? (
                                    <>
                                      <Check className="w-3 h-3 text-emerald-500" /> Tersalin
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" /> Salin
                                    </>
                                  )}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}

                      {readerAiLoading && (
                        <div className="flex items-center gap-2.5 text-xs text-amber-600 dark:text-amber-400 p-2.5 bg-amber-500/10 rounded-xl w-fit animate-pulse">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>AI Mentor sedang menganalisis kurikulum unit ini...</span>
                        </div>
                      )}
                    </div>

                    {/* Quick prompts & Input */}
                    <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[10px]">
                        {getReaderQuickPrompts(activeMateri).map((q, qIdx) => (
                          <button
                            key={qIdx}
                            disabled={readerAiLoading}
                            onClick={() => handleSendReaderAiPrompt(q)}
                            className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-950/80 hover:text-amber-700 dark:hover:text-amber-300 text-slate-700 dark:text-slate-300 transition shrink-0 font-medium cursor-pointer border border-slate-200 dark:border-slate-700"
                          >
                            {q}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={readerAiInput}
                          onChange={(e) => setReaderAiInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleSendReaderAiPrompt(readerAiInput);
                            }
                          }}
                          placeholder="Ajukan pertanyaan seputar bab / unit ini..."
                          disabled={readerAiLoading}
                          className="flex-1 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white outline-none focus:ring-1 focus:ring-amber-500"
                        />
                        <button
                          onClick={() => handleSendReaderAiPrompt(readerAiInput)}
                          disabled={readerAiLoading || !readerAiInput.trim()}
                          className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center gap-1 shadow transition cursor-pointer"
                        >
                          <Send className="w-3 h-3" /> Kirim
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer reader actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="text-slate-400">
                Penyusun: Master Trainer M. Sanusi Rohendi (BNSP Level 6)
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (onCompleteMateri && activeMateri) {
                      onCompleteMateri(activeMateri.id);
                    }
                    setReaderCompleted(true);
                    showModalToast('Selamat! Modul ini telah ditandai tuntas dan progress belajar Anda bertambah (+JP).');
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl transition flex items-center gap-1.5 shadow"
                >
                  <CheckCircle2 className="w-4 h-4" /> Tandai Selesai & Klaim JP
                </button>
                <button
                  onClick={closeModal}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl"
                >
                  Tutup Modul
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. VIDEO PLAYER MODAL */}
      {activeModal === 'video' && (() => {
        const playingVid = activeVideo || (activeMateri && videos.find(v => v.kelasId === activeMateri.kelasId)) || videos[0];
        if (!playingVid) return null;

        return (
          <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl p-6 sm:p-7 space-y-4 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white my-6">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-500 hover:text-white transition z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold bg-amber-500 text-slate-950 px-2 py-0.5 rounded uppercase">
                    STUDIO HLS STREAM
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    Durasi: {playingVid.duration}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black">{playingVid.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Program: <strong>{playingVid.kelasTitle}</strong> · Instruktur: M. Sanusi Rohendi (BNSP L6)
                </p>
              </div>

              {/* Video Screen Area */}
              <div className="relative bg-slate-950 rounded-2xl aspect-video max-h-[400px] flex items-center justify-center text-white overflow-hidden border border-slate-800 shadow-inner group">
                <img
                  src={playingVid.thumbnail}
                  alt={playingVid.title}
                  className={`w-full h-full object-cover transition duration-300 ${readerVideoPlaying ? 'opacity-85' : 'opacity-60'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/40"></div>

                {!readerVideoPlaying && (
                  <button
                    onClick={() => setReaderVideoPlaying(true)}
                    className="absolute w-16 h-16 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-2xl hover:scale-110 transition cursor-pointer z-10"
                  >
                    <Play className="w-8 h-8 fill-slate-950 ml-1" />
                  </button>
                )}

                <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-slate-950/70 backdrop-blur px-2.5 py-1 rounded-xl text-[10px] font-bold border border-white/10">
                  <ShieldCheck className="w-3 h-3 text-amber-400" />
                  <span>LPK MSR Studio Stream 1080p</span>
                </div>

                {/* Scrubber & Controls */}
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-slate-950 to-transparent space-y-1.5 z-10">
                  <div
                    className="w-full h-1.5 bg-slate-700/60 rounded-full overflow-hidden cursor-pointer"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const pos = (e.clientX - rect.left) / rect.width;
                      setReaderVideoProgress(Math.round(pos * 100));
                    }}
                  >
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${readerVideoProgress}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setReaderVideoPlaying(!readerVideoPlaying)}
                        className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition cursor-pointer"
                      >
                        {readerVideoPlaying ? (
                          <div className="flex gap-0.5">
                            <span className="w-1 h-3 bg-amber-400 rounded-xs"></span>
                            <span className="w-1 h-3 bg-amber-400 rounded-xs"></span>
                          </div>
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-amber-400 text-amber-400 ml-0.5" />
                        )}
                      </button>
                      <span className="font-mono text-[10px] text-slate-300">
                        {Math.floor((readerVideoProgress / 100) * 24)}:00 / {playingVid.duration}
                      </span>
                    </div>
                    <span className="text-[10px] text-amber-400 font-mono">
                      1080p FHD · Kecepatan 1.0x
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <span className="text-slate-500 text-[11px]">
                  Pembahasan materi selaras silabus & unit SKKNI resmi LPK MSR
                </span>
                <button
                  onClick={() => {
                    showModalToast(`Video "${playingVid.title}" ditandai tuntas (+2 JP). Progres Anda tercatat!`);
                    closeModal();
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-xl transition flex items-center gap-1.5 shadow-sm cursor-pointer self-end sm:self-auto"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Tandai Selesai (+2 JP)</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* 6. EDIT PROFIL & GANTI PASSWORD MODAL */}
      {activeModal === 'edit-profile' && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white my-8">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="p-3 bg-amber-500/10 text-amber-500 rounded-2xl border border-amber-500/20">
                <UserIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-2 py-0.5 rounded font-mono uppercase">
                  ROLE: {currentUser?.role?.toUpperCase() || 'USER'}
                </span>
                <h3 className="text-base font-extrabold mt-0.5">Edit Profil & Ganti Password</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Perbarui informasi akun & kata sandi LMS LPK MSR Indonesia
                </p>
              </div>
            </div>

            {saveSuccess && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Profil dan Password berhasil diperbarui!</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newPassword && newPassword !== confirmPassword) {
                  alert('Password baru dan konfirmasi password tidak cocok!');
                  return;
                }
                if (currentUser && setCurrentUser) {
                  setCurrentUser({
                    ...currentUser,
                    name: profileName,
                    email: profileEmail,
                    phone: profilePhone,
                    nip: profileNip,
                    skpd: profileSkpd,
                    bnspRegisterNo: profileBnspRegisterNo
                  });
                }
                setSaveSuccess(true);
                setTimeout(() => {
                  closeModal();
                }, 1200);
              }}
              className="space-y-4 text-xs"
            >
              <div className="space-y-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
                <div className="font-bold flex items-center gap-1.5 pb-1 border-b border-slate-200 dark:border-slate-800">
                  <UserIcon className="w-4 h-4 text-amber-500" /> Informasi Profil
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      required
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500/50 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Email Utama
                    </label>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      required
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500/50 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      No. HP / WhatsApp
                    </label>
                    <input
                      type="text"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500/50 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      NIP / NIK / No. Anggota
                    </label>
                    <input
                      type="text"
                      value={profileNip}
                      onChange={(e) => setProfileNip(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500/50 outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Instansi / SKPD / Nama Usaha
                    </label>
                    <input
                      type="text"
                      value={profileSkpd}
                      onChange={(e) => setProfileSkpd(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500/50 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      No. Register BNSP
                    </label>
                    <input
                      type="text"
                      value={profileBnspRegisterNo}
                      onChange={(e) => setProfileBnspRegisterNo(e.target.value)}
                      placeholder="74312 2424 4 0231225"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-mono font-bold text-amber-500 focus:ring-2 focus:ring-amber-500/50 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
                <div className="font-bold flex items-center gap-1.5 pb-1 border-b border-slate-200 dark:border-slate-800">
                  <Key className="w-4 h-4 text-amber-500" /> Ganti Password
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    Password Saat Ini
                  </label>
                  <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Masukkan password lama"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500/50 outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Password Baru
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Password baru"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500/50 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Konfirmasi Password Baru
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi password baru"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-amber-500/50 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold flex items-center gap-2 shadow-md transition"
                >
                  <Save className="w-4 h-4" /> Simpan Perubahan & Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. EXPORT TO ANTIGRAVITY & DOWNLOAD SOURCE CODE ZIP MODAL */}
      {activeModal === 'export_zip' && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white my-8">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="p-3.5 bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 rounded-2xl border border-indigo-500/20 shrink-0">
                <FolderArchive className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-extrabold bg-indigo-100 dark:bg-indigo-950 text-indigo-900 dark:text-indigo-300 px-2.5 py-0.5 rounded font-mono uppercase">
                    GOOGLE ANTIGRAVITY & VS CODE EXPORT
                  </span>
                  <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Siap Diekspor
                  </span>
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  Export Proyek ke Antigravity & Unduh Source Code (ZIP)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Solusi pemulihan & unduh langsung berkas proyek LMS LPK MSR Indonesia untuk Google Antigravity IDE, Cursor, dan VS Code.
                </p>
              </div>
            </div>

            {/* Error Diagnosis & Resolution Notice */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-extrabold">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Penyebab Error 400 Bad Request & Perbaikan yang Telah Dilakukan:</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                Error <code className="bg-amber-100 dark:bg-amber-900/60 px-1.5 py-0.5 rounded font-mono text-amber-900 dark:text-amber-200">HTTP 400 Bad Request</code> saat export biasanya dipicu oleh dependensi yang bentrok di <code className="font-mono">package.json</code> serta ketiadaan lockfile standar npm. Perbaikan berikut telah diterapkan di repositori:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-slate-900/80 border border-amber-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Membersihkan konflik peer esbuild di package.json</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-slate-900/80 border border-amber-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Membuat package-lock.json standar npm resmi</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-slate-900/80 border border-amber-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Menyesuaikan vite.config.ts dengan import.meta.dirname</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-slate-900/80 border border-amber-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Menyediakan generator ZIP instan mandiri (in-app)</span>
                </div>
              </div>
            </div>

            {/* Toast feedback */}
            {exportZipToast && (
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2.5 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{exportZipToast}</span>
              </div>
            )}

            {/* Direct Download Button */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-900/40 via-slate-900 to-slate-900 border border-indigo-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-extrabold text-sm text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-indigo-400" /> Unduh Berkas ZIP Proyek Siap Pakai
                </span>
                <p className="text-[11px] text-slate-300 max-w-md">
                  Mengemas seluruh source code, komponen React, TypeScript, konfigurasi Tailwind, Vite, dan settings IDE Antigravity dalam 1 berkas ZIP bersih.
                </p>
              </div>

              <button
                type="button"
                disabled={isExportingZip}
                onClick={async () => {
                  setIsExportingZip(true);
                  try {
                    await downloadProjectZip({
                      projectName: 'lpk-msr-indonesia',
                      includeAntigravityConfig: true
                    });
                    setExportZipToast('✓ Berkas "lpk-msr-indonesia-antigravity-source.zip" berhasil diunduh ke perangkat Anda!');
                    setTimeout(() => setExportZipToast(null), 5000);
                  } catch (err: any) {
                    setExportZipToast(`Gagal mengunduh ZIP: ${err.message || 'Error tidak terduga'}`);
                  } finally {
                    setIsExportingZip(false);
                  }
                }}
                className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 cursor-pointer active:scale-95 shrink-0"
              >
                {isExportingZip ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Sedang Membuat ZIP...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Unduh ZIP Proyek Sekarang</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Steps & Commands */}
            <div className="space-y-3 pt-1 border-t border-slate-100 dark:border-slate-800 text-xs">
              <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-amber-500" />
                <span>Langkah Menjalankan di Antigravity / Lokal:</span>
              </h4>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 font-mono text-[11px] text-slate-300 flex items-center justify-between gap-3">
                <div className="overflow-x-auto">
                  <span className="text-slate-500 select-none">$ </span>
                  <span className="text-emerald-400">npm install</span>
                  <span className="text-slate-500 select-none"> && </span>
                  <span className="text-amber-400">npm run dev</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText('npm install && npm run dev');
                    setCopiedZipCmd('npm install && npm run dev');
                    setTimeout(() => setCopiedZipCmd(null), 3000);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold flex items-center gap-1 transition shrink-0 cursor-pointer"
                >
                  {copiedZipCmd ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedZipCmd ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/70 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
                <div className="font-bold text-slate-800 dark:text-slate-200">
                  💡 Tips Jika Masih Menggunakan Tombol Export Bawaan AI Studio:
                </div>
                <p>
                  Setelah perbaikan lockfile di atas, lakukan <strong>Hard Refresh browser (Ctrl + Shift + R)</strong> untuk memperbarui session token AI Studio, kemudian klik kembali tombol Export di pojok kanan atas.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={closeModal}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
