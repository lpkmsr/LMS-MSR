import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Award,
  BookOpen,
  Calendar,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  Briefcase,
  Building2,
  Star,
  ChevronRight,
  Quote,
  MessageSquare,
  Play,
  Pause,
  LayoutGrid,
  ShieldCheck,
  QrCode,
  Search,
  ExternalLink,
  Printer,
  Download,
  Check,
  Copy,
  Camera
} from 'lucide-react';
import { Kelas, Instruktur, Kategori, Testimoni, Sertifikat } from '../../types';
import { initialTestimonials, initialSertifikat } from '../../data/mockData';
import { BrandLogo } from '../common/BrandLogo';
import { CompetencyBadge } from '../common/CompetencyBadge';
import { QrScannerModal } from '../common/QrScannerModal';
import { parseScannedQrResult, generateCertificateQrDataUrl } from '../../utils/qrCodeHelper';
import { generateCertificatePrintHtml, openPrintWindow, downloadHtmlAsFile } from '../../utils/pdfReportGenerator';

interface LandingPageProps {
  onNavigateToLogin: () => void;
  onOpenCertVerification?: () => void;
  kelases: Kelas[];
  instrukturs: Instruktur[];
  kategoris: Kategori[];
  testimonials?: Testimoni[];
  sertifikats?: Sertifikat[];
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigateToLogin,
  onOpenCertVerification,
  kelases,
  instrukturs,
  kategoris,
  testimonials = initialTestimonials,
  sertifikats = initialSertifikat
}) => {
  const [activeNav, setActiveNav] = useState<string>('beranda');
  const [selectedTestimoniKelasId, setSelectedTestimoniKelasId] = useState<string>('ALL');
  const [isTestimoniPaused, setIsTestimoniPaused] = useState<boolean>(false);
  const [testimoniViewMode, setTestimoniViewMode] = useState<'running' | 'grid'>('running');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Portal Verifikasi E-Sertifikat Digital state
  const [certSearchQuery, setCertSearchQuery] = useState<string>('MSR-71/TOT-L6/GIB/2026');
  const [searchedCert, setSearchedCert] = useState<Sertifikat | null>(() => {
    return sertifikats.find((s) => s.certNumber === 'MSR-71/TOT-L6/GIB/2026') || sertifikats[0] || null;
  });
  const [certSearchStatus, setCertSearchStatus] = useState<'idle' | 'found' | 'not-found'>('found');
  const [copiedLink, setCopiedLink] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [searchedCertQr, setSearchedCertQr] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    if (searchedCert) {
      generateCertificateQrDataUrl(searchedCert, { width: 200, margin: 1 })
        .then((url) => {
          if (isMounted) setSearchedCertQr(url);
        })
        .catch(() => {
          if (isMounted) setSearchedCertQr(null);
        });
    } else {
      setSearchedCertQr(null);
    }
    return () => {
      isMounted = false;
    };
  }, [searchedCert]);

  const handleSearchCert = (queryOverride?: string) => {
    const rawInput = (queryOverride !== undefined ? queryOverride : certSearchQuery).trim();
    if (!rawInput) {
      setCertSearchStatus('idle');
      setSearchedCert(null);
      return;
    }
    const parsed = parseScannedQrResult(rawInput);
    const targetQuery = parsed ? parsed.certNumber : rawInput;
    const q = targetQuery.trim().toLowerCase();

    const found = sertifikats.find(
      (s) =>
        s.certNumber.toLowerCase() === q ||
        s.certNumber.toLowerCase().includes(q) ||
        q.includes(s.certNumber.toLowerCase()) ||
        s.signatureHash.toLowerCase().includes(q) ||
        s.pesertaName.toLowerCase().includes(q)
    );
    if (found) {
      setSearchedCert(found);
      setCertSearchStatus('found');
    } else {
      setSearchedCert(null);
      setCertSearchStatus('not-found');
    }
  };

  // Otomatis cek parameter URL jika user memindai QR fisik dengan kamera gawai (e.g. ?verify=MSR-71...)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const verifyParam = urlParams.get('verify') || urlParams.get('cert') || urlParams.get('no');
      if (verifyParam && onOpenCertVerification) {
        onOpenCertVerification();
      }
    }
  }, [onOpenCertVerification]);

  const faqs = [
    {
      q: 'Siapa saja yang dapat mendaftar pelatihan di LPK MSR Sumedang?',
      a: 'Pelatihan LPK MSR terbuka untuk Masyarakat Umum, Pelaku UMKM & Wirausaha, Alumni SMK/Pencari Kerja, hingga Aparatur Sipil Negara (ASN) Pemkab Sumedang.'
    },
    {
      q: 'Apakah sertifikat pelatihan terakreditasi resmi BNSP?',
      a: 'Ya, LPK Manajemen Sukses Reputasi (MSR) dipimpin oleh Master Trainer BNSP Level 6 dan terakreditasi resmi untuk penyelenggaraan Sertifikasi Kompetensi SKKNI No. 333 Tahun 2020.'
    },
    {
      q: 'Bagaimana sistem absensi dan pemenuhan Jam Pelajaran (JP)?',
      a: 'Aplikasi dilengkapi fitur absensi kamera swafoto dengan validasi koordinat GPS geofencing. Setiap kehadiran otomatis tercatat dan menambahkan jam pelajaran ke transkrip peserta.'
    },
    {
      q: 'Bagaimana cara mendapatkan e-sertifikat kompetensi otomatis?',
      a: 'Peserta cukup menyelesaikan modul digital ajar dan lulus evaluasi CBT dengan skor minimum 75. E-Sertifikat resmi dengan QR Code SHA-256 langsung terbit dan dapat dicetak atau diunduh seketika.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* 1. TOP BAR CONTRACT */}
      <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Single text element wordmark */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:scale-105">
              <BrandLogo size="md" showUploadTrigger={true} />
            </div>
            <a href="#sec-beranda" className="text-base font-extrabold tracking-tight text-white hover:text-amber-400 transition">
              LPK MSR INDONESIA
            </a>
          </div>

          {/* Zone 2: 4-6 clean text navigation links + Cek Sertifikat Khusus */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs font-semibold text-slate-300">
            {[
              { id: 'beranda', label: 'Beranda' },
              { id: 'tentang', label: 'Tentang Kami' },
              { id: 'program', label: 'Program Pelatihan' },
              { id: 'testimoni', label: 'Testimoni' },
              { id: 'instruktur', label: 'Instruktur' },
              { id: 'faq', label: 'FAQ' },
              { id: 'kontak', label: 'Kontak' }
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => {
                  setActiveNav(nav.id);
                  const el = document.getElementById(`sec-${nav.id}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`hover:text-amber-400 transition cursor-pointer ${
                  activeNav === nav.id ? 'text-amber-400 font-extrabold border-b-2 border-amber-400 pb-1' : ''
                }`}
              >
                {nav.label}
              </button>
            ))}

            {/* Verifikasi E-Sertifikat */}
            <button
              onClick={() => {
                if (onOpenCertVerification) {
                  onOpenCertVerification();
                }
              }}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 hover:text-white border border-amber-500/40 hover:border-amber-400 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-sm"
              title="Buka Verifikasi E-Sertifikat"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span>Verifikasi E-Sertifikat</span>
            </button>
          </div>

          {/* Zone 3: 1-2 primary actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Verifikasi E-Sertifikat on mobile / tablet */}
            <button
              onClick={() => {
                if (onOpenCertVerification) {
                  onOpenCertVerification();
                }
              }}
              className="lg:hidden px-2.5 py-1.5 rounded-xl border border-amber-500/40 bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-[11px] flex items-center gap-1.5 transition cursor-pointer shadow-sm"
              title="Verifikasi E-Sertifikat"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Verifikasi E-Sertifikat</span>
            </button>

            <button
              onClick={onNavigateToLogin}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
            >
              <span>Portal Masuk LMS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="sec-beranda" className="relative pt-12 pb-20 overflow-hidden border-b border-slate-800">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-slate-900 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-amber-400">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Lembaga Pelatihan Kerja Resmi Terakreditasi</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight">
              Tingkatkan Kompetensi <span className="text-amber-400">UMKM, Vokasi</span> &{' '}
              <span className="text-blue-400">Aparatur Sipil Negara</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Portal LMS LPK Mandiri Sukses Reputasi (MSR) menyediakan pelatihan terstruktur, presensi GPS & swafoto deteksi wajah, modul digital interaktif, ujian CBT, dan sertifikat kompetensi otomatis dengan QR Code SHA-256.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onNavigateToLogin}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm transition shadow-xl shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Daftar Pelatihan Sekarang</span>
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('sec-program');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm border border-slate-700 transition flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>Lihat Katalog Kelas</span>
              </button>
            </div>

            {/* KEY METRICS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800 text-xs">
              <div>
                <div className="text-2xl font-black text-amber-400 font-mono">1,250+</div>
                <div className="text-slate-400 font-medium">Peserta Alumni</div>
              </div>
              <div>
                <div className="text-2xl font-black text-emerald-400 font-mono">480+</div>
                <div className="text-slate-400 font-medium">UMKM Binaan</div>
              </div>
              <div>
                <div className="text-2xl font-black text-blue-400 font-mono">14 Unit</div>
                <div className="text-slate-400 font-medium">SKKNI BNSP Level 6</div>
              </div>
              <div>
                <div className="text-2xl font-black text-purple-400 font-mono">100%</div>
                <div className="text-slate-400 font-medium">Sertifikat Valid SHA</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase">Fitur Unggulan LMS MSR</span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-amber-500/30 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-white">Digital Marketing & Kasir QRIS UMKM</div>
                    <div className="text-[11px] text-slate-400">Strategi TikTok Shop, Shopee Live, & Promosi Digital</div>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-emerald-500/30 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-white">Presensi Swafoto & Geofencing GPS</div>
                    <div className="text-[11px] text-slate-400">Verifikasi kehadiran akurat dengan akumulasi JP instan</div>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-blue-500/30 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-white">Sertifikat Otomatis Terintegrasi TTE</div>
                    <div className="text-[11px] text-slate-400">Terbit otomatis saat tuntas materi & lulus ujian CBT</div>
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-semibold text-center">
                Pendaftaran Batch Baru 2026 Telah Dibuka
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TENTANG KAMI */}
      <section id="sec-tentang" className="py-16 border-b border-slate-800 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
              PROFIL LEMBAGA PELATIHAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Mengenal LPK MSR INDONESIA</h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Lembaga Pelatihan Kerja terkemuka berbasis di Kabupaten Sumedang yang berfokus pada pengembangan sumber daya manusia unggul, berdaya saing tinggi, dan tersertifikasi resmi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-extrabold text-lg">
                🎯
              </div>
              <h3 className="text-base font-extrabold text-white">Visi Lembaga</h3>
              <p className="text-slate-400 leading-relaxed">
                Menjadi LPK dan Pusat Asesmen Kompetensi Unggulan yang mencetak wirausaha digital mandiri dan aparatur sipil berkinerja tinggi.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-extrabold text-lg">
                📜
              </div>
              <h3 className="text-base font-extrabold text-white">Akreditasi BNSP</h3>
              <p className="text-slate-400 leading-relaxed">
                Terakreditasi resmi untuk Sertifikasi Pelatihan.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-extrabold text-lg">
                💻
              </div>
              <h3 className="text-base font-extrabold text-white">Inovasi LMS Digital</h3>
              <p className="text-slate-400 leading-relaxed">
                Platform LMS terintegrasi dengan modul ajar digital, CBT Quiz, presensi swafoto GPS, dan e-sertifikat terenkripsi SHA-256.
              </p>
            </div>
          </div>

          {/* LISENSI KBLI */}
          <div className="pt-6 border-t border-slate-800/80">
            <div className="text-center mb-6">
              <span className="text-[10px] font-extrabold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full uppercase tracking-wider border border-amber-500/20">
                KLASIFIKASI KBLI & IZIN RESMI LPK
              </span>
              <h3 className="text-xl font-black text-white mt-2">Program Pelatihan & Konsultasi Berizin KBLI</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              {/* KBLI 85500 */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-amber-500/30 space-y-2 hover:border-amber-400 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-amber-500 text-slate-950 px-2 py-0.5 rounded font-mono">
                      KBLI 85500
                    </span>
                    <span className="text-[10px] text-amber-400 font-semibold">Pendidikan & Asesmen</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Kegiatan Penunjang Pendidikan</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Usaha pemberian saran dan bantuan operasional pada dunia pendidikan, seperti jasa konsultasi pendidikan, jasa penyuluhan dan bimbingan pendidikan, jasa evaluasi uji pendidikan, jasa uji pendidikan dan organisasi program pertukaran pelajar.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Izin Operasional LPK Resmi
                </div>
              </div>

              {/* KBLI 78300 */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-indigo-500/30 space-y-2 hover:border-indigo-400 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-indigo-500 text-white px-2 py-0.5 rounded font-mono">
                      KBLI 78300
                    </span>
                    <span className="text-[10px] text-indigo-400 font-semibold">Manajemen Talenta</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Penyediaan Sumber Daya Manusia dan Manajemen Fungsi Sumber Daya Manusia</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Penyediaan tenaga kerja terampil, asesmen potensi karyawan, tata kelola fungsi human resources, evaluasi produktivitas kerja, dan pengelolaan outsourcing profesional.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Izin Operasional LPK Resmi
                </div>
              </div>

              {/* KBLI 62090 */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-cyan-500/30 space-y-2 hover:border-cyan-400 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-cyan-500 text-slate-950 px-2 py-0.5 rounded font-mono">
                      KBLI 62090
                    </span>
                    <span className="text-[10px] text-cyan-400 font-semibold">Infrastruktur IT</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Aktivitas Teknologi Informasi Dan Jasa Komputer Lainnya</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Instalasi sistem komputerisasi terintegrasi, pemulihan data (disaster recovery), integrasi aplikasi perangkat lunak bisnis, dan layanan bantuan teknis komputasi.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Izin Operasional LPK Resmi
                </div>
              </div>

              {/* KBLI 47612 */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-rose-500/30 space-y-2 hover:border-rose-400 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-rose-500 text-white px-2 py-0.5 rounded font-mono">
                      KBLI 47612
                    </span>
                    <span className="text-[10px] text-rose-400 font-semibold">Penerbitan Vokasi</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Perdagangan Eceran Hasil Pencetakan Dan Penerbitan</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Perdagangan eceran dan distribusi buku kerja pelatihan SKKNI, modul cetak vokasi, media ajar bersertifikasi, formulir asesmen resmi, dan karya publikasi edukasi.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Izin Operasional LPK Resmi
                </div>
              </div>

              {/* KBLI 72109 */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-teal-500/30 space-y-2 hover:border-teal-400 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-teal-500 text-slate-950 px-2 py-0.5 rounded font-mono">
                      KBLI 72109
                    </span>
                    <span className="text-[10px] text-teal-400 font-semibold">Riset & Rekayasa</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Penelitian Dan Pengembangan Ilmu Pengetahuan Alam dan Teknologi Rekayasa Lainnya</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Penelitian dan pengembangan ilmu pengetahuan alam dan teknologi rekayasa lainnya, studi kelayakan rekayasa terapan, riset andragogi metodologi vokasi, & evaluasi inovasi teknologi.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Izin Operasional LPK Resmi
                </div>
              </div>

              {/* KBLI 78425 */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-orange-500/30 space-y-2 hover:border-orange-400 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-orange-500 text-slate-950 px-2 py-0.5 rounded font-mono">
                      KBLI 78425
                    </span>
                    <span className="text-[10px] text-orange-400 font-semibold">Bisnis Manajemen</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Pelatihan Bisnis & Manajemen Swasta</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Pelatihan operasional bisnis, tata kelola keuangan korporasi, manajemen risiko UMKM, kepemimpinan eksekutif, dan kewirausahaan mandiri.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Izin Operasional LPK Resmi
                </div>
              </div>

              {/* KBLI 78422 */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-blue-500/30 space-y-2 hover:border-blue-400 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-blue-500 text-white px-2 py-0.5 rounded font-mono">
                      KBLI 78422
                    </span>
                    <span className="text-[10px] text-blue-400 font-semibold">Komputasi & TIK</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Pelatihan Kerja TIK Swasta</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Pemrograman aplikasi web/mobile, rekayasa perangkat lunak, administrasi jaringan komputer, dan otomasi digital perkantoran.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Izin Operasional LPK Resmi
                </div>
              </div>

              {/* KBLI 62021 */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 space-y-2 hover:border-emerald-400 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-emerald-500 text-slate-950 px-2 py-0.5 rounded font-mono">
                      KBLI 62021
                    </span>
                    <span className="text-[10px] text-emerald-400 font-semibold">IT Security</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Konsultasi Keamanan TI / IT Audit</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Audit sistem tata kelola TI, asesmen kepatuhan ISO 27001, audit arsitektur SPBE, dan manajemen risiko keamanan siber terpadu.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Izin Operasional LPK Resmi
                </div>
              </div>

              {/* KBLI 70209 */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-purple-500/30 space-y-2 hover:border-purple-400 transition flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold bg-purple-500 text-white px-2 py-0.5 rounded font-mono">
                      KBLI 70209
                    </span>
                    <span className="text-[10px] text-purple-400 font-semibold">Organisasi & Strategi</span>
                  </div>
                  <h4 className="font-extrabold text-white text-sm">Konsultasi Manajemen Lainnya</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Perancangan arsitektur proses bisnis, efisiensi rantai nilai organisasi, penetapan Key Performance Indicators (KPI), dan strategi transformasi lembaga.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Izin Operasional LPK Resmi
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KATALOG KELAS */}
      <section id="sec-program" className="py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                PROGRAM PELATIHAN
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">Katalog Kelas & Pelatihan Aktif</h2>
            </div>
            <button
              onClick={onNavigateToLogin}
              className="text-xs text-amber-400 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Daftar / Akses Semua Program</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {kelases.map((cls) => {
              const classTestimonials = testimonials.filter((t) => t.kelasId === cls.id);
              const testCount = classTestimonials.length;
              return (
                <div
                  key={cls.id}
                  className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 hover:border-amber-500/40 transition flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="bg-amber-500/20 text-amber-400 font-bold px-2.5 py-1 rounded-full text-[10px] truncate max-w-[180px]">
                        {cls.kategoriName}
                      </span>
                      <span className="text-slate-400 font-mono text-[11px]">{cls.batch}</span>
                    </div>
                    <h3 className="font-extrabold text-base text-white line-clamp-2">{cls.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-amber-400 bg-slate-950/60 p-2 rounded-2xl border border-slate-800">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="font-black text-white text-xs">5.0</span>
                      <span className="text-slate-400 text-[11px]">({testCount} Ulasan Peserta)</span>
                    </div>
                    <div className="space-y-1.5 text-xs text-slate-400 border-t border-b border-slate-800/80 py-3">
                      <div className="flex justify-between">
                        <span>Instruktur:</span>
                        <span className="font-bold text-slate-200">{cls.instrukturName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Durasi / JP:</span>
                        <span className="font-bold text-amber-400 font-mono">{cls.jpTotal} JP</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Metode:</span>
                        <span className="font-bold text-emerald-400">{cls.type}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                    <div>
                      <div className="text-[10px] text-slate-500">Biaya Investasi:</div>
                      <div className="text-sm font-black text-amber-400 font-mono">
                        {cls.price === 0 ? 'GRATIS' : `Rp ${cls.price.toLocaleString('id-ID')}`}
                      </div>
                    </div>
                    <button
                      onClick={onNavigateToLogin}
                      className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition shadow-lg shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Masuk Kelas</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONI PESERTA RUNNING MARQUEE SECTION */}
      <section id="sec-testimoni" className="py-16 border-b border-slate-800 bg-slate-950/90 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-sm">
              <Quote className="w-3.5 h-3.5 text-amber-400" /> TESTIMONI REAL-TIME PESERTA & ALUMNI
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Ulasan & Pengalaman Nyata Alumni LPK MSR
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Kisah sukses dari Widyaiswara, ASN Pemkab, Owner UMKM, Pengusaha Swasta, hingga Praktisi IT yang telah menyelesaikan pelatihan dan sertifikasi di LPK MSR.
            </p>
          </div>

          {/* CONTROLS BAR */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 text-xs">
              <button
                onClick={() => setSelectedTestimoniKelasId('ALL')}
                className={`px-3.5 py-2 rounded-xl font-extrabold whitespace-nowrap transition cursor-pointer ${
                  selectedTestimoniKelasId === 'ALL'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-950 border border-slate-800 text-slate-300 hover:border-amber-500/40'
                }`}
              >
                Semua Ulasan ({testimonials.length})
              </button>
            </div>
            <div className="flex items-center gap-2 shrink-0 text-xs">
              <button
                onClick={() => setIsTestimoniPaused(!isTestimoniPaused)}
                className={`px-3 py-2 rounded-xl font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                  isTestimoniPaused
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}
              >
                {isTestimoniPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Jalankan</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    <span>Jeda</span>
                  </>
                )}
              </button>
              <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setTestimoniViewMode('running')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    testimoniViewMode === 'running'
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Modus Berjalan</span>
                </button>
                <button
                  onClick={() => setTestimoniViewMode('grid')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1.5 cursor-pointer ${
                    testimoniViewMode === 'grid'
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Modus Grid</span>
                </button>
              </div>
            </div>
          </div>

          {/* RUNNING CAROUSEL VIEW */}
          {testimoniViewMode === 'running' ? (
            <div className="space-y-6 relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-20" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent z-20" />
              <div className="overflow-hidden py-2 relative">
                <div
                  className={`animate-marquee flex gap-6 ${
                    isTestimoniPaused ? 'animate-marquee-paused' : ''
                  }`}
                >
                  {[...testimonials, ...testimonials, ...testimonials].map((t, idx) => (
                    <div
                      key={`track1-${t.id}-${idx}`}
                      className="w-[340px] sm:w-[380px] shrink-0 p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 hover:border-amber-500/60 transition-all duration-300 relative flex flex-col justify-between shadow-xl"
                    >
                      <Quote className="w-8 h-8 text-amber-500/10 absolute top-4 right-4 pointer-events-none" />
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-lg truncate max-w-[210px]">
                            {t.kelasTitle}
                          </span>
                          <span className="text-[10px] text-emerald-400 font-extrabold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                            <CheckCircle2 className="w-3 h-3" /> Terverifikasi
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(t.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                          <span className="text-xs font-bold text-slate-300 ml-1 font-mono">{t.rating}.0 / 5.0</span>
                        </div>
                        <p className="text-slate-300 text-xs leading-relaxed italic relative z-10 line-clamp-3">
                          "{t.comment}"
                        </p>
                      </div>
                      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 font-black flex items-center justify-center text-xs border border-amber-300/40 shrink-0 shadow-md">
                            {t.pesertaName.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-extrabold text-white text-xs leading-snug">{t.pesertaName}</div>
                            <div className="text-[10px] text-amber-400 font-medium">{t.pesertaTitle}</div>
                          </div>
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono text-right">
                          <div>{t.batch || 'Alumni 2026'}</div>
                          <div>{t.date}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 hover:border-amber-500/50 transition relative flex flex-col justify-between shadow-lg"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-lg truncate max-w-[200px]">
                        {t.kelasTitle}
                      </span>
                      <span className="text-[10px] text-emerald-400 font-extrabold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                        <CheckCircle2 className="w-3 h-3" /> Terverifikasi
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(t.rating)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                      <span className="text-xs font-bold text-slate-300 ml-1 font-mono">{t.rating}.0 / 5.0</span>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed italic relative z-10">"{t.comment}"</p>
                  </div>
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 font-black flex items-center justify-center text-xs border border-amber-300/40 shrink-0">
                        {t.pesertaName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-extrabold text-white text-xs leading-snug">{t.pesertaName}</div>
                        <div className="text-[10px] text-amber-400 font-medium">{t.pesertaTitle}</div>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono text-right">
                      <div>{t.batch || 'Alumni 2026'}</div>
                      <div>{t.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* INSTRUKTUR & MASTER TRAINER */}
      <section id="sec-instruktur" className="py-16 border-b border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
              TIM PENGAJAR & INSTRUKTUR
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Master Trainer Terakreditasi BNSP</h2>
            <p className="text-xs text-slate-400">
              Dibimbing langsung oleh praktisi teruji di bidang SPBE, Manajemen Usaha UMKM, & Metodologi (Training of Trainer) BNSP.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {instrukturs.slice(0, 3).map((ins) => (
              <div key={ins.id} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 font-black flex items-center justify-center text-sm border border-amber-300">
                    {ins.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-white">{ins.name}</h3>
                    <div className="text-amber-400 font-medium text-[11px]">{ins.title}</div>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 text-slate-300">
                  <span className="font-bold text-slate-400">Lisensi & Sertifikasi:</span>
                  <div className="font-extrabold text-emerald-400 mt-0.5">{ins.certification}</div>
                </div>
                <div>
                  <span className="font-bold text-slate-400">Keahlian Utama:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {ins.expertise.map((exp, idx) => (
                      <span key={idx} className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg text-[10px] font-medium">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="sec-faq" className="py-16 border-b border-slate-800 bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
              PERTANYAAN UMUM (FAQ)
            </span>
            <h2 className="text-2xl font-black text-white">Pertanyaan Sering Diajukan</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs transition cursor-pointer"
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
              >
                <div className="font-extrabold text-white flex items-center justify-between">
                  <span>{faq.q}</span>
                  <span className="text-amber-400 font-mono text-sm">{openFaqIndex === idx ? '-' : '+'}</span>
                </div>
                {openFaqIndex === idx && (
                  <p className="text-slate-400 pt-2 border-t border-slate-800/80 mt-2 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="sec-kontak" className="py-12 bg-slate-950 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-slate-800">
          <div className="space-y-3">
            <div className="font-black text-white text-base">LPK MSR INDONESIA</div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              <span className="font-semibold text-slate-200 block text-xs">LPK Mandiri Sukses Reputasi</span>
              <span className="text-slate-400 block mt-0.5">Mitra Resmi Akselerasi Kompetensi & Vokasi</span>
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-xs uppercase tracking-wider">Kontak Resmi</div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>081-214-700-501</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>ms.rohendi@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Jl. Prabu Geusan Ulun No. 128, Regol, Sumedang</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-white text-xs uppercase tracking-wider">Program Unggulan</div>
            <div className="space-y-1 text-slate-400">
              <div>· Digital Marketing UMKM</div>
              <div>· Vokasi Desain Canva & Admin</div>
              <div>· Metodologi (Training of Trainer) BNSP</div>
              <div>· Arsitektur SPBE & E-Audit</div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="font-bold text-white text-xs uppercase tracking-wider">Akses Langsung</div>
            <button
              onClick={() => {
                if (onOpenCertVerification) onOpenCertVerification();
              }}
              className="w-full py-2.5 rounded-xl bg-slate-900 border border-amber-500/30 hover:border-amber-400 text-amber-300 hover:text-white font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <ExternalLink className="w-4 h-4 text-amber-400" />
              <span>Verifikasi E-Sertifikat</span>
            </button>
            <button
              onClick={onNavigateToLogin}
              className="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs hover:bg-amber-400 transition cursor-pointer"
            >
              Portal Masuk / Daftar
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[11px] text-slate-500">
          © 2026 LPK MSR INDONESIA. Hak Cipta Dilindungi Undang-Undang.
        </div>
      </footer>

      {/* PEMINDAI QR CODE MODAL UNTUK VALIDASI INSTAN */}
      <QrScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanSuccess={() => {
          setIsScannerOpen(false);
          if (onOpenCertVerification) onOpenCertVerification();
        }}
      />
    </div>
  );
};
