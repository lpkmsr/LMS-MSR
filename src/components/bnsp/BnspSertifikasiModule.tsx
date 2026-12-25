import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  FileText,
  HelpCircle,
  Clock,
  Layers,
  Plus,
  QrCode,
  ShieldCheck,
  UserCheck,
  Calendar,
  Eye,
  FileCheck,
  Download,
  Printer,
  AlertTriangle,
  FileSpreadsheet,
  CheckSquare,
  ClipboardList,
  Video,
  Image as ImageIcon,
  Search,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Filter,
  Check
} from 'lucide-react';
import {
  SkemaSertifikasi,
  TUKRecord,
  PenugasanAsesor,
  FormulirBNSP,
  BankSoalBNSP,
  LogbookAsesor,
  PenilaianAsesmen,
  BeritaAcaraAsesmen,
  User,
  RoleType,
  Kelas
} from '../../types';
import { getFilteredSkemasForUser, getUserBnspEnrolledClasses } from '../../utils/enrollmentHelper';
import {
  openPrintWindow,
  downloadHtmlAsFile,
  generateBeritaAcaraPrintHtml
} from '../../utils/pdfReportGenerator';

interface BnspSertifikasiModuleProps {
  skemas: SkemaSertifikasi[];
  tuks: TUKRecord[];
  penugasans: PenugasanAsesor[];
  formulirs: FormulirBNSP[];
  bankSoals: BankSoalBNSP[];
  logbooks: LogbookAsesor[];
  penilaians: PenilaianAsesmen[];
  beritaAcaras: BeritaAcaraAsesmen[];
  onTriggerModal?: (modalId: string) => void;
  currentUser?: User | null;
  activeRole?: RoleType;
  kelases?: Kelas[];
}

export const BnspSertifikasiModule: React.FC<BnspSertifikasiModuleProps> = ({
  skemas,
  tuks,
  penugasans,
  formulirs,
  bankSoals,
  logbooks,
  penilaians,
  beritaAcaras,
  onTriggerModal,
  currentUser,
  activeRole = 'admin',
  kelases = []
}) => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';

  // Filter schemes to match the participant's enrolled BNSP class
  const displayedSkemas = React.useMemo(() => {
    return getFilteredSkemasForUser(skemas, kelases, currentUser, activeRole);
  }, [skemas, kelases, currentUser, activeRole]);

  // Enrolled BNSP classes for the participant
  const enrolledBnspClasses = React.useMemo(() => {
    return getUserBnspEnrolledClasses(kelases, currentUser, activeRole);
  }, [kelases, currentUser, activeRole]);

  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'skema'
    | 'tuk'
    | 'penugasan'
    | 'formulir'
    | 'bank-soal'
    | 'logbook'
    | 'bukti-sertifikat'
  >('dashboard');
  const [selectedSkema, setSelectedSkema] = useState<SkemaSertifikasi | null>(
    displayedSkemas[0] || skemas[0] || null
  );

  // Sync selectedSkema with displayedSkemas
  React.useEffect(() => {
    if (displayedSkemas.length > 0) {
      if (!selectedSkema || !displayedSkemas.some((s) => s.id === selectedSkema.id)) {
        setSelectedSkema(displayedSkemas[0]);
      }
    }
  }, [displayedSkemas]);

  const [searchUnitQuery, setSearchUnitQuery] = useState('');
  const [selectedUnitPill, setSelectedUnitPill] = useState<number | null>(null);
  const [expandAllKuks, setExpandAllKuks] = useState(true);
  const [openUnitCards, setOpenUnitCards] = useState<Record<string, boolean>>({});
  const [certPreviewLevel, setCertPreviewLevel] = useState<'L6' | 'L5' | 'L4' | 'L3'>('L6');

  // Filtered formulirs matching participant schemes
  const displayedFormulirs = React.useMemo(() => {
    if (!isParticipant) return formulirs;
    return formulirs.filter((f) =>
      displayedSkemas.some(
        (s) =>
          s.title.toLowerCase().includes(f.skemaTitle.toLowerCase()) ||
          f.skemaTitle.toLowerCase().includes(s.title.toLowerCase())
      )
    );
  }, [formulirs, isParticipant, displayedSkemas]);

  // Filtered bank soals matching participant schemes
  const displayedBankSoals = React.useMemo(() => {
    if (!isParticipant) return bankSoals;
    return bankSoals.filter((bs) =>
      displayedSkemas.some(
        (s) =>
          s.code === bs.skemaCode ||
          s.title.toLowerCase().includes(bs.skemaTitle.toLowerCase()) ||
          bs.skemaTitle.toLowerCase().includes(s.title.toLowerCase())
      )
    );
  }, [bankSoals, isParticipant, displayedSkemas]);

  // Filtered assessments matching participant
  const displayedPenilaians = React.useMemo(() => {
    if (!isParticipant || !currentUser) return penilaians;
    return penilaians.filter(
      (p) =>
        p.pesertaName.toLowerCase().includes(currentUser.name.toLowerCase()) ||
        currentUser.name.toLowerCase().includes(p.pesertaName.toLowerCase().split(' ')[0]) ||
        p.pesertaId === currentUser.id
    );
  }, [penilaians, isParticipant, currentUser]);

  // Filtered berita acara matching schemes
  const displayedBeritaAcaras = React.useMemo(() => {
    if (!isParticipant) return beritaAcaras;
    return beritaAcaras.filter((ba) =>
      displayedSkemas.some(
        (s) =>
          s.title.toLowerCase().includes(ba.skemaCompetency.toLowerCase()) ||
          ba.skemaCompetency.toLowerCase().includes(s.title.toLowerCase())
      )
    );
  }, [beritaAcaras, isParticipant, displayedSkemas]);

  const isUnitOpen = (unitCode: string) => {
    if (openUnitCards[unitCode] !== undefined) {
      return openUnitCards[unitCode];
    }
    return expandAllKuks;
  };

  const toggleUnitCard = (unitCode: string) => {
    setOpenUnitCards((prev) => ({
      ...prev,
      [unitCode]: !isUnitOpen(unitCode)
    }));
  };

  const handleToggleAllKuks = () => {
    const nextVal = !expandAllKuks;
    setExpandAllKuks(nextVal);
    setOpenUnitCards({});
  };

  // Stats
  const totalAsesi = penilaians.length;
  const totalKompeten = penilaians.filter((p) => p.rekomendasiStatus === 'Kompeten').length;
  const passRate = totalAsesi > 0 ? Math.round((totalKompeten / totalAsesi) * 100) : 100;

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" /> Standar Lisensi BNSP & SKKNI
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                LSP Terakreditasi
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
              Modul Sertifikasi Profesi BNSP
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-3xl">
              Pengelolaan lengkap Asesmen Kompetensi BNSP: Skema SKKNI, Tempat Uji Kompetensi (TUK), Penugasan Asesor, Instrumen APL-01/02, MUK, FR.AC, Logbook, hingga Penerbitan Sertifikat QR Code SHA-256.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onTriggerModal && onTriggerModal('cert')}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs sm:text-sm transition flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <QrCode className="w-4 h-4" /> Validasi Sertifikat BNSP
            </button>
            <button
              onClick={() => onTriggerModal && onTriggerModal('presensi')}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl text-xs sm:text-sm border border-slate-700 transition flex items-center gap-2 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Presensi TUK
            </button>
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex items-center gap-1 mt-6 pt-4 border-t border-slate-800 overflow-x-auto no-scrollbar text-xs font-medium">
          {[
            { id: 'dashboard', label: 'Monitoring Sertifikasi', icon: ShieldCheck },
            { id: 'skema', label: 'Skema & KUK SKKNI', icon: Layers },
            { id: 'tuk', label: 'Manajemen TUK', icon: Building2 },
            { id: 'penugasan', label: 'Penugasan Asesor', icon: UserCheck },
            { id: 'formulir', label: 'Formulir BNSP (APL/FR)', icon: FileText },
            { id: 'bank-soal', label: 'Bank Soal & Praktik', icon: HelpCircle },
            { id: 'logbook', label: 'Logbook Asesor', icon: ClipboardList },
            { id: 'bukti-sertifikat', label: 'Bukti & E-Sertifikat', icon: QrCode }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* PARTICIPANT ENROLLED SCHEME BADGE & CONTEXT BANNER */}
      {isParticipant && (
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-600/5 to-slate-900 border border-amber-500/40 rounded-2xl p-4 sm:p-5 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
              <Award className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 font-mono">
                  Asesi Terdaftar BNSP
                </span>
                <span className="text-xs font-mono font-bold text-amber-400">
                  {currentUser?.name}
                </span>
              </div>
              <h3 className="font-extrabold text-sm sm:text-base text-white">
                Skema Sertifikasi: {selectedSkema?.title} ({selectedSkema?.code})
              </h3>
              <p className="text-xs text-slate-300">
                Sesuai dengan Kelas Pelatihan yang Anda ikuti:{' '}
                <strong className="text-amber-300 font-semibold">
                  {enrolledBnspClasses.map((c) => c.title).join(', ') || 'Program Sertifikasi BNSP'}
                </strong>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            <span className="px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 flex items-center gap-1.5 shadow-inner">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Terdaftar & Berhak Asesmen
            </span>
          </div>
        </div>
      )}

      {/* TAB CONTENT 1: DASHBOARD MONITORING */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Asesi Teruji</p>
                  <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                    {totalAsesi} <span className="text-xs font-medium text-slate-500">Asesi</span>
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                  <UserCheck className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> Pass Rate: {passRate}%
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Skema Kompetensi</p>
                  <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                    {skemas.length} <span className="text-xs font-medium text-slate-500">Skema</span>
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                  <Layers className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                <BookOpen className="w-3.5 h-3.5 text-amber-500" /> Berbasis SKKNI Kemenaker
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tempat Uji (TUK)</p>
                  <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                    {tuks.length} <span className="text-xs font-medium text-slate-500">TUK</span>
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  <Building2 className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                <CheckSquare className="w-3.5 h-3.5" /> TUK Mandiri & Tempat Kerja
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Masa Berlaku Lisensi</p>
                  <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                    3 <span className="text-xs font-medium text-slate-500">Tahun</span>
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                  <Calendar className="w-6 h-6" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-purple-600 font-medium">
                <Clock className="w-3.5 h-3.5" /> Surveilans Berkala Tahun ke-2
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-amber-500" /> Hasil Asesmen Asesi Terakhir
                </h3>
                <span className="text-xs text-slate-500">Terintegrasi QR SHA-256</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 font-semibold">
                      <th className="p-3 rounded-l-xl">Nama Asesi</th>
                      <th className="p-3">Skema BNSP</th>
                      <th className="p-3 text-center">N. Teori / Praktik</th>
                      <th className="p-3 text-center">Status Asesmen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {displayedPenilaians.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                        <td className="p-3 font-semibold text-slate-900 dark:text-white">{p.pesertaName}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{p.skemaCompetency}</td>
                        <td className="p-3 text-center font-mono font-semibold text-slate-700 dark:text-slate-300">
                          {p.nilaiTeori} / {p.nilaiPraktik}
                        </td>
                        <td className="p-3 text-center">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              p.rekomendasiStatus === 'Kompeten'
                                ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                                : 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                            }`}
                          >
                            {p.rekomendasiStatus === 'Kompeten' ? 'KOMPETEN (K)' : 'BELUM KOMPETEN (BK)'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-500" /> Berita Acara Pleno BNSP
              </h3>
              <div className="space-y-3">
                {displayedBeritaAcaras.map((ba) => (
                  <div
                    key={ba.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {ba.nomorBA}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        {ba.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">{ba.skemaCompetency}</p>
                    <p className="text-[11px] text-slate-500">Asesor: {ba.asesorName}</p>
                    <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200 dark:border-slate-700">
                      <span className="text-slate-600 dark:text-slate-400">
                        Total: <strong>{ba.totalPeserta}</strong> (K: {ba.pesertaKompeten}, BK: {ba.pesertaBelumKompeten})
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            const html = generateBeritaAcaraPrintHtml(ba);
                            openPrintWindow(html);
                          }}
                          className="text-slate-600 dark:text-slate-400 hover:text-amber-500 font-semibold flex items-center gap-1 cursor-pointer"
                          title="Cetak Berita Acara"
                        >
                          <Printer className="w-3.5 h-3.5" /> Cetak
                        </button>
                        <button
                          onClick={() => {
                            const html = generateBeritaAcaraPrintHtml(ba);
                            const safeNo = ba.nomorBA.replace(/[\/\\?%*:|"<>]/g, '-');
                            downloadHtmlAsFile(html, `Berita-Acara-BNSP-${safeNo}.html`);
                          }}
                          className="text-amber-600 dark:text-amber-400 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                          title="Download Berkas PDF Berita Acara"
                        >
                          <Download className="w-3.5 h-3.5" /> PDF
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: SKEMA & KUK SKKNI */}
      {activeTab === 'skema' && (
        <div className="space-y-6">
          {/* TOP BANNER FOR SKKNI UNITS */}
          <div className="bg-gradient-to-r from-amber-500/10 via-amber-600/5 to-transparent border border-amber-500/30 rounded-2xl p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-500 text-slate-950 uppercase tracking-wider">
                    STANDAR RESMI SKKNI NO. 333 TAHUN 2020
                  </span>
                  <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                    {selectedSkema ? `${selectedSkema.unitsCount} Unit Kompetensi Lengkap` : 'Standar BNSP'}
                  </span>
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {selectedSkema?.title || 'Daftar Unit Kompetensi Lengkap'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {selectedSkema?.code === 'SKM-BNSP-CAT-L3'
                    ? 'Skema & KUK SKKNI Certified Asisten Trainer BNSP Level 3 (9 Unit SKKNI) di LPK MSR INDONESIA'
                    : selectedSkema?.code === 'SKM-BNSP-CT-L4'
                    ? 'Skema & KUK SKKNI Certified Trainer BNSP Level 4 (14 Unit SKKNI) di LPK MSR INDONESIA'
                    : selectedSkema?.code === 'SKM-BNSP-IS-L5'
                    ? 'Skema & KUK SKKNI Certified Senior Trainer BNSP Level 5 (17 Unit SKKNI) di LPK MSR INDONESIA'
                    : selectedSkema?.code === 'SKM-BNSP-MT-L6'
                    ? 'Skema & KUK SKKNI Certified Master Trainer BNSP Level 6 (14 Unit SKKNI) di LPK MSR INDONESIA'
                    : `Skema & KUK Standar Kompetensi Profesi di LPK MSR INDONESIA`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleToggleAllKuks}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-amber-400 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  {expandAllKuks ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  <span>{expandAllKuks ? 'Ciutkan Seluruh KUK' : 'Perluas Seluruh KUK'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* SKEMA SELECTOR SIDEBAR */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-500" /> Skema Sertifikasi BNSP
              </h3>
              <div className="space-y-2">
                {displayedSkemas.map((skm) => (
                  <button
                    key={skm.id}
                    onClick={() => {
                      setSelectedSkema(skm);
                      setSelectedUnitPill(null);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl transition border cursor-pointer ${
                      selectedSkema?.id === skm.id
                        ? 'bg-amber-500/10 border-amber-500 text-slate-900 dark:text-white font-semibold shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400">
                        {skm.code}
                      </span>
                      {skm.code === 'SKM-BNSP-MT-L6' && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-amber-500 text-slate-950">
                          Level 6 · 14 UK
                        </span>
                      )}
                      {skm.code === 'SKM-BNSP-IS-L5' && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-blue-500 text-white">
                          Level 5 · 17 UK
                        </span>
                      )}
                      {skm.code === 'SKM-BNSP-CT-L4' && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-emerald-500 text-slate-950">
                          Level 4 · 14 UK
                        </span>
                      )}
                      {skm.code === 'SKM-BNSP-CAT-L3' && (
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-cyan-500 text-slate-950">
                          Level 3 · 9 UK
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold leading-tight mt-1">{skm.title}</p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-2">
                      <span className="font-semibold text-slate-600 dark:text-slate-400">{skm.unitsCount} Unit SKKNI</span>
                      <span>·</span>
                      <span>Masa Berlaku {skm.validityYears} Thn</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* QUICK JUMP UNIT CHIPS */}
              {selectedSkema && selectedSkema.units.length > 0 && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Navigasi Cepat {selectedSkema.unitsCount} Unit:
                    </span>
                    {selectedUnitPill !== null && (
                      <button
                        onClick={() => setSelectedUnitPill(null)}
                        className="text-[11px] text-amber-600 hover:underline font-bold cursor-pointer"
                      >
                        Tampilkan Semua
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-4 gap-1.5 max-h-48 overflow-y-auto pr-1">
                    {Array.from({ length: selectedSkema.unitsCount }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedUnitPill(selectedUnitPill === idx ? null : idx)}
                        className={`py-1.5 px-1 rounded-lg text-[11px] font-bold transition text-center border cursor-pointer ${
                          selectedUnitPill === idx
                            ? 'bg-amber-500 text-slate-950 border-amber-600 shadow'
                            : 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-400'
                        }`}
                        title={`Unit ${idx + 1}`}
                      >
                        U{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* UNIT DETAILS ACCORDION & EXPLORER */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              {selectedSkema && (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-mono text-xs font-bold">
                          {selectedSkema.code}
                        </span>
                        <span className="text-xs text-slate-500">Kategori: {selectedSkema.category}</span>
                      </div>
                      <h2 className="text-lg font-black text-slate-900 dark:text-white mt-1">
                        {selectedSkema.title}
                      </h2>
                    </div>
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-3 py-1 rounded-xl border border-amber-300 dark:border-amber-800 self-start sm:self-auto">
                      Total: {selectedSkema.units.length} Unit SKKNI
                    </span>
                  </div>

                  {/* SEARCH FILTER */}
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Cari kode unit (e.g. N.78SPS02), judul kompetensi, atau KUK..."
                      value={searchUnitQuery}
                      onChange={(e) => setSearchUnitQuery(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    {searchUnitQuery && (
                      <button
                        onClick={() => setSearchUnitQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* UNITS LIST */}
                  <div className="space-y-4">
                    {selectedSkema.units
                      .filter((unit, idx) => {
                        if (selectedUnitPill !== null && idx !== selectedUnitPill) return false;
                        if (!searchUnitQuery.trim()) return true;
                        const q = searchUnitQuery.toLowerCase();
                        return (
                          unit.title.toLowerCase().includes(q) ||
                          unit.code.toLowerCase().includes(q) ||
                          `unit ${idx + 1}`.includes(q) ||
                          unit.elemen.some(
                            (el) =>
                              el.title.toLowerCase().includes(q) ||
                              el.kuk.some((k) => k.toLowerCase().includes(q))
                          )
                        );
                      })
                      .map((unit, idx) => {
                        // find real unit index
                        const realIndex = selectedSkema.units.findIndex((u) => u.code === unit.code);
                        const unitNum = realIndex !== -1 ? realIndex + 1 : idx + 1;
                        return (
                          <div
                            key={unit.code}
                            id={`unit-card-${unitNum}`}
                            className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3 transition hover:border-amber-400"
                          >
                            <div
                              onClick={() => toggleUnitCard(unit.code)}
                              className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 cursor-pointer select-none"
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="px-2 py-0.5 rounded text-[10px] font-black bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                                    Unit {unitNum} dari {selectedSkema.units.length} Unit SKKNI
                                  </span>
                                  <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                                    {unit.code}
                                  </span>
                                </div>
                                <h5 className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">
                                  {unit.title}
                                </h5>
                              </div>
                              <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                                <span className="text-[11px] font-semibold text-slate-500">
                                  {unit.elemen.length} Elemen · {unit.elemen.reduce((acc, el) => acc + el.kuk.length, 0)} KUK
                                </span>
                                <span className="p-1 rounded-lg bg-white dark:bg-slate-700/60 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                  {isUnitOpen(unit.code) ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                </span>
                              </div>
                            </div>

                            {isUnitOpen(unit.code) && (
                              <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-700">
                                {unit.elemen.map((el, eIdx) => (
                                  <div
                                    key={eIdx}
                                    className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2"
                                  >
                                    <div className="flex items-center justify-between">
                                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                                        Elemen {eIdx + 1}: {el.title}
                                      </p>
                                      <span className="text-[10px] font-mono text-slate-400">
                                        {el.kuk.length} Kriteria
                                      </span>
                                    </div>
                                    <div className="pl-2 space-y-1.5 border-l-2 border-amber-500/40">
                                      {el.kuk.map((kuk, kIdx) => (
                                        <div
                                          key={kIdx}
                                          className="text-[11px] text-slate-600 dark:text-slate-300 flex items-start gap-2 leading-relaxed"
                                        >
                                          <span className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-[9px] font-bold">
                                            ✓
                                          </span>
                                          <span>
                                            <strong className="text-slate-800 dark:text-slate-200 font-mono">
                                              KUK {eIdx + 1}.{kIdx + 1}:
                                            </strong>{' '}
                                            {kuk}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: TUK */}
      {activeTab === 'tuk' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-500" /> Lokasi Tempat Uji Kompetensi (TUK)
              </h3>
              <p className="text-xs text-slate-500">TUK Mandiri, TUK Tempat Kerja, & TUK Sewaktu Terverifikasi BNSP</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tuks.map((tuk) => (
              <div
                key={tuk.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                    {tuk.type}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">{tuk.code}</span>
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">{tuk.name}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{tuk.address}</p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700/80 space-y-1 text-xs text-slate-500">
                  <p>
                    Kapasitas: <strong className="text-slate-800 dark:text-slate-200">{tuk.capacity} Kursi</strong>
                  </p>
                  <p>
                    Pengelola: <strong className="text-slate-800 dark:text-slate-200">{tuk.manager}</strong>
                  </p>
                  <p>
                    Kontak: <strong className="text-slate-800 dark:text-slate-200">{tuk.phone}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: PENUGASAN ASESOR */}
      {activeTab === 'penugasan' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-indigo-500" /> Surat Penugasan Asesor BNSP
            </h3>
            <p className="text-xs text-slate-500">Surat Tugas Resmi dengan No. Registrasi MET BNSP</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 font-semibold">
                  <th className="p-3">No. Surat Tugas</th>
                  <th className="p-3">Asesor / Penguji</th>
                  <th className="p-3">No. Reg MET</th>
                  <th className="p-3">Skema BNSP</th>
                  <th className="p-3">Lokasi TUK</th>
                  <th className="p-3 text-center">Tanggal</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {penugasans.map((pt) => (
                  <tr key={pt.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                    <td className="p-3 font-mono font-bold text-indigo-600 dark:text-indigo-400">{pt.suratTugasNo}</td>
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">{pt.asesorName}</td>
                    <td className="p-3 font-mono text-slate-600 dark:text-slate-300">{pt.regMetNo}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">{pt.skemaTitle}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-400">{pt.tukName}</td>
                    <td className="p-3 text-center font-semibold">{pt.date}</td>
                    <td className="p-3 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                        {pt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT 5: FORMULIR STANDAR BNSP */}
      {activeTab === 'formulir' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-500" /> Instrumen Formulir Standar BNSP
            </h3>
            <p className="text-xs text-slate-500">APL-01 Permohonan, APL-02 Asesmen Mandiri, MUK, FR.AK, FR.IA, & FR.AC</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedFormulirs.map((f) => (
              <div
                key={f.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded font-mono text-[10px] font-extrabold bg-amber-500 text-slate-950">
                    {f.code}
                  </span>
                  <span className="text-[10px] text-slate-400">{f.updatedAt}</span>
                </div>
                <h4 className="font-bold text-xs text-slate-900 dark:text-white">{f.title}</h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">Asesi: {f.asesiName}</p>
                <p className="text-[11px] text-slate-500">Skema: {f.skemaTitle}</p>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700/80">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                    {f.status}
                  </span>
                  <button
                    onClick={() => alert(`Membuka berkas instrumen BNSP: ${f.title}`)}
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" /> Pratinjau
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 6: BANK SOAL */}
      {activeTab === 'bank-soal' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-500" /> Bank Soal Teori & Rubrik Uji Praktik
            </h3>
            <p className="text-xs text-slate-500">Soal CBT Teori & Lembar Penilaian Unjuk Kerja / Wawancara Asesmen</p>
          </div>
          <div className="space-y-3">
            {displayedBankSoals.map((bs) => (
              <div
                key={bs.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                    Tipe: {bs.type}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500">{bs.unitCode}</span>
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-xs">{bs.question}</h4>
                <div className="p-3 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                  <strong>Rubrik Assessment:</strong> {bs.rubric}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 7: LOGBOOK ASESOR */}
      {activeTab === 'logbook' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-emerald-500" /> Logbook Aktivitas Asesor
            </h3>
            <p className="text-xs text-slate-500">Rekam Jejak Penugasan & Jam Kerja Asesor BNSP</p>
          </div>
          <div className="space-y-3">
            {logbooks.map((lb) => (
              <div
                key={lb.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{lb.asesorName}</span>
                  <span className="text-xs text-slate-500 font-semibold">{lb.date}</span>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{lb.activity}</p>
                <p className="text-xs text-slate-500">
                  Skema: <strong>{lb.skemaTitle}</strong> | Lokasi: <strong>{lb.tukName}</strong>
                </p>
                <div className="p-2.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-[11px] text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Durasi: <strong>{lb.durationHours} Jam</strong> | Total Asesi: <strong>{lb.asesiCount} Orang</strong> | Catatan: {lb.notes}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT 8: BUKTI & E-SERTIFIKAT */}
      {activeTab === 'bukti-sertifikat' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-amber-500" /> Generator & Simulator E-Sertifikat BNSP QR Code SHA-256
                </h3>
                <p className="text-xs text-slate-500">
                  Pratinjau Sertifikat Resmi Lisensi BNSP Berbasis 4 Jenjang SKKNI No. 333/2020 di LPK MSR INDONESIA
                </p>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {[
                  { id: 'L6', label: 'Level 6 (14 UK)', title: 'Certified Master Trainer' },
                  { id: 'L5', label: 'Level 5 (17 UK)', title: 'Certified Senior Trainer' },
                  { id: 'L4', label: 'Level 4 (14 UK)', title: 'Certified Trainer' },
                  { id: 'L3', label: 'Level 3 (9 UK)', title: 'Asisten Trainer' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCertPreviewLevel(item.id as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      certPreviewLevel === item.id
                        ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white space-y-4 border border-amber-500/30 relative overflow-hidden shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold tracking-widest text-amber-400">BNSP INDONESIA</span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {certPreviewLevel === 'L6'
                      ? 'REG. CERT-BNSP-MT-L6-2026'
                      : certPreviewLevel === 'L5'
                      ? 'REG. CERT-BNSP-IS-L5-2026'
                      : certPreviewLevel === 'L4'
                      ? 'REG. CERT-BNSP-CT-L4-2026'
                      : 'REG. CERT-BNSP-CAT-L3-2026'}
                  </span>
                </div>
                <div className="text-center space-y-2 py-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">SERTIFIKAT KOMPETENSI PROFESI</p>
                  <h2 className="text-xl font-extrabold text-amber-300">
                    {certPreviewLevel === 'L6'
                      ? 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA'
                      : certPreviewLevel === 'L5'
                      ? 'Dra. Endang Herawati, M.Si.'
                      : certPreviewLevel === 'L4'
                      ? 'Ahmad Yusuf Pameta, S.Kom., M.T.'
                      : 'Maya Suhayaati Kurniasih, S.E., M.M.'}
                  </h2>
                  <p className="text-xs text-slate-300">Dinyatakan KOMPETEN pada Skema Sertifikasi:</p>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-white bg-slate-800/90 py-1.5 px-3 rounded-lg inline-block border border-slate-700">
                      {certPreviewLevel === 'L6'
                        ? 'Certified Master Trainer BNSP Level 6 (14 Unit SKKNI)'
                        : certPreviewLevel === 'L5'
                        ? 'Certified Senior Trainer BNSP Level 5 (17 Unit SKKNI)'
                        : certPreviewLevel === 'L4'
                        ? 'Certified Trainer BNSP Level 4 (14 Unit SKKNI)'
                        : 'Certified Asisten Trainer BNSP Level 3 (9 Unit SKKNI)'}
                    </p>
                    <div className="text-[10px] text-amber-400 font-mono">
                      {certPreviewLevel === 'L6'
                        ? 'Standar SKKNI No. 333/2020 · 14 Unit Kompetensi Lengkap'
                        : certPreviewLevel === 'L5'
                        ? 'Standar SKKNI No. 333/2020 · 17 Unit Kompetensi Lengkap'
                        : certPreviewLevel === 'L4'
                        ? 'Standar SKKNI No. 333/2020 · 14 Unit Kompetensi Lengkap'
                        : 'Standar SKKNI No. 333/2020 · 9 Unit Kompetensi Lengkap'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-[10px] text-slate-400">
                  <div>
                    <p>Masa Berlaku: 3 Tahun (2026 - 2029)</p>
                    <p>Penerbit: LPK MSR INDONESIA</p>
                    <p>Status TTE: Verified SHA-256</p>
                  </div>
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=VALID-BNSP-MSR-${certPreviewLevel}`}
                    alt="QR Sertifikat"
                    className="w-14 h-14 rounded bg-white p-1"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-indigo-500" /> Rekaman Bukti Asesmen (Portofolio Foto / Video)
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="h-24 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                    <p className="font-bold text-slate-900 dark:text-white">Foto Observasi Praktik</p>
                    <p className="text-[10px] text-slate-500">TUK Mandiri LPK MSR INDONESIA</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="h-24 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                      <Video className="w-8 h-8" />
                    </div>
                    <p className="font-bold text-slate-900 dark:text-white">Video Micro-Teaching</p>
                    <p className="text-[10px] text-slate-500">MP4 Streamed · 15 Menit</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
