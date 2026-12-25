import React, { useState, useMemo } from 'react';
import {
  FileText,
  Download,
  Printer,
  Search,
  Filter,
  Eye,
  Award,
  CheckCircle2,
  BookOpen,
  X,
  FileSpreadsheet,
  MessageSquare,
  ExternalLink,
  Send,
  Sparkles,
  Layers,
  Clock,
  CheckSquare,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { NilaiPeserta, User, RoleType, Peserta, Sertifikat, AuditLog } from '../../types';
import { triggerCertIssuedWhatsAppNotification, normalizeIndonesianPhone } from '../../services/whatsappService';
import {
  generateNilaiReportHtml,
  generateIndividualTranscriptHtml,
  openPrintWindow,
  downloadHtmlAsFile,
  exportToCsv,
  ReportMeta
} from '../../utils/pdfReportGenerator';

interface MonitoringNilaiProps {
  nilais: NilaiPeserta[];
  currentUser?: User | null;
  activeRole?: RoleType;
  pesertas?: Peserta[];
  sertifikats?: Sertifikat[];
  onUpdateStatusSertifikat?: (nilaiId: string, newStatus: 'Sudah Terbit' | 'Proses') => void;
  onBulkUpdateNilais?: (updatedNilais: NilaiPeserta[]) => void;
  onAddAuditLog?: (log: Omit<AuditLog, 'id' | 'timestamp'>) => void;
}

export const MonitoringNilai: React.FC<MonitoringNilaiProps> = ({
  nilais,
  currentUser,
  activeRole = 'admin',
  pesertas = [],
  sertifikats = [],
  onUpdateStatusSertifikat,
  onBulkUpdateNilais,
  onAddAuditLog
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKelas, setSelectedKelas] = useState<string>('all');
  const [selectedPredicate, setSelectedPredicate] = useState<string>('all');

  // Preview Modal state
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>('');

  // WhatsApp Notification State
  const [waToast, setWaToast] = useState<{ msg: string; waLink?: string } | null>(null);
  const [isSendingWa, setIsSendingWa] = useState<string | null>(null);

  const handleSendWaNotification = async (nilai: NilaiPeserta) => {
    setIsSendingWa(nilai.id);
    const certFound = sertifikats.find((s) => s.pesertaId === nilai.pesertaId) || {
      id: `CERT-${Date.now()}`,
      certNumber: `MSR-${Math.floor(100 + Math.random() * 900)}/KOMP/${new Date().getFullYear()}`,
      pesertaId: nilai.pesertaId,
      pesertaName: nilai.pesertaName,
      nip: nilai.nip,
      kelasTitle: nilai.kelasTitle,
      skemaCompetency: 'Standar Kompetensi Kerja Nasional Indonesia (SKKNI)',
      issueDate: new Date().toISOString().slice(0, 10),
      signatureHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      status: 'Valid' as const,
      score: nilai.finalScore,
      predicate: (nilai.gradePredicate as any) || 'Sangat Memuaskan'
    };

    const targetPeserta = pesertas.find((p) => p.id === nilai.pesertaId || p.name === nilai.pesertaName);
    const targetPhone = targetPeserta?.phone || '081214700501';

    try {
      const res = await triggerCertIssuedWhatsAppNotification(certFound, targetPhone);
      if (res) {
        setWaToast({
          msg: `Notifikasi WhatsApp E-Sertifikat terkirim ke ${nilai.pesertaName} (${res.status})`,
          waLink: res.waDirectUrl
        });
        setTimeout(() => setWaToast(null), 6000);
      }
    } catch {
      setWaToast({
        msg: `Notifikasi WhatsApp E-Sertifikat diproses untuk ${nilai.pesertaName}`
      });
      setTimeout(() => setWaToast(null), 4000);
    } finally {
      setIsSendingWa(null);
    }
  };

  // Extract unique classes for filter
  const classOptions = useMemo(() => {
    const list = Array.from(new Set(nilais.map((n) => n.kelasTitle)));
    return list;
  }, [nilais]);

  // Filtered nilais
  const filteredNilai = useMemo(() => {
    return nilais.filter((n) => {
      // Restrict for participant
      if ((activeRole === 'peserta' || activeRole === 'peserta_umum') && currentUser) {
        const nameMatch = n.pesertaName.toLowerCase().includes(currentUser.name.toLowerCase()) ||
          currentUser.name.toLowerCase().includes(n.pesertaName.toLowerCase().split(' ')[0]);
        const nipMatch = currentUser.nip && n.nip === currentUser.nip;
        const idMatch = n.pesertaId === currentUser.id;
        if (!nameMatch && !nipMatch && !idMatch) return false;
      }

      const matchSearch =
        n.pesertaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.nip.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.skpd.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.kelasTitle.toLowerCase().includes(searchQuery.toLowerCase());

      const matchKelas = selectedKelas === 'all' || n.kelasTitle === selectedKelas;
      const matchPredicate = selectedPredicate === 'all' || n.gradePredicate === selectedPredicate;

      return matchSearch && matchKelas && matchPredicate;
    });
  }, [nilais, searchQuery, selectedKelas, selectedPredicate, activeRole, currentUser]);

  // Calculations for KPI
  const totalPeserta = filteredNilai.length;
  const avgPre = totalPeserta > 0 ? (filteredNilai.reduce((a, b) => a + b.preTestScore, 0) / totalPeserta).toFixed(1) : '0';
  const avgPost = totalPeserta > 0 ? (filteredNilai.reduce((a, b) => a + b.postTestScore, 0) / totalPeserta).toFixed(1) : '0';
  const avgTask = totalPeserta > 0 ? (filteredNilai.reduce((a, b) => a + b.assignmentScore, 0) / totalPeserta).toFixed(1) : '0';
  const avgFinal = totalPeserta > 0 ? (filteredNilai.reduce((a, b) => a + b.finalScore, 0) / totalPeserta).toFixed(1) : '0';
  const lulusCount = filteredNilai.filter((n) => n.gradePredicate !== 'Belum Lulus').length;
  const passRate = totalPeserta > 0 ? ((lulusCount / totalPeserta) * 100).toFixed(1) : '0';

  // Bulk Action States
  const [selectedNilaiIds, setSelectedNilaiIds] = useState<string[]>([]);
  const [bulkToast, setBulkToast] = useState<string | null>(null);
  const [bulkPredicateModalOpen, setBulkPredicateModalOpen] = useState(false);
  const [targetPredicateChoice, setTargetPredicateChoice] = useState<
    'Sangat Memuaskan' | 'Memuaskan' | 'Cukup' | 'Belum Lulus'
  >('Sangat Memuaskan');

  const showBulkToast = (msg: string) => {
    setBulkToast(msg);
    setTimeout(() => setBulkToast(null), 5000);
  };

  const canDownloadReports =
    activeRole === 'admin' ||
    activeRole === 'instruktur' ||
    activeRole === 'manajer_pelatihan' ||
    activeRole === 'divisi_monev';

  const canBulkAction =
    activeRole === 'admin' ||
    activeRole === 'manajer_pelatihan' ||
    activeRole === 'divisi_monev' ||
    activeRole === 'instruktur';

  const isAllSelected = useMemo(() => {
    return (
      filteredNilai.length > 0 &&
      filteredNilai.every((n) => selectedNilaiIds.includes(n.id))
    );
  }, [filteredNilai, selectedNilaiIds]);

  const isIndeterminate = useMemo(() => {
    const count = filteredNilai.filter((n) => selectedNilaiIds.includes(n.id)).length;
    return count > 0 && count < filteredNilai.length;
  }, [filteredNilai, selectedNilaiIds]);

  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedNilaiIds([]);
    } else {
      setSelectedNilaiIds(filteredNilai.map((n) => n.id));
    }
  };

  const handleToggleSelectRow = (id: string) => {
    setSelectedNilaiIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkUpdateStatusSertifikat = (newStatus: 'Sudah Terbit' | 'Proses') => {
    if (selectedNilaiIds.length === 0) return;
    const selectedCount = selectedNilaiIds.length;

    if (onBulkUpdateNilais) {
      const updated = nilais.map((n) =>
        selectedNilaiIds.includes(n.id) ? { ...n, statusSertifikat: newStatus } : n
      );
      onBulkUpdateNilais(updated);
    } else if (onUpdateStatusSertifikat) {
      selectedNilaiIds.forEach((id) => onUpdateStatusSertifikat(id, newStatus));
    }

    onAddAuditLog?.({
      actorName: currentUser?.name || 'Administrator LPK MSR',
      actorRole: activeRole,
      actorNip: currentUser?.nip || '199003252014021001',
      division: 'Administrator LPK MSR',
      actionType: 'BULK_UPDATE_NILAI',
      targetEntity: `${selectedCount} Rekor Nilai Peserta Diklat`,
      details: `Bulk Update: Status E-Sertifikat diubah serentak menjadi "${newStatus}" untuk ${selectedCount} peserta.`,
      status: 'SUCCESS'
    });

    showBulkToast(
      `Berhasil memperbarui status E-Sertifikat untuk ${selectedCount} peserta menjadi "${newStatus}"!`
    );
    setSelectedNilaiIds([]);
  };

  const handleBulkUpdatePredicate = () => {
    if (selectedNilaiIds.length === 0) return;
    const selectedCount = selectedNilaiIds.length;

    if (onBulkUpdateNilais) {
      const updated = nilais.map((n) =>
        selectedNilaiIds.includes(n.id) ? { ...n, gradePredicate: targetPredicateChoice } : n
      );
      onBulkUpdateNilais(updated);
    }

    onAddAuditLog?.({
      actorName: currentUser?.name || 'Administrator LPK MSR',
      actorRole: activeRole,
      actorNip: currentUser?.nip || '199003252014021001',
      division: 'Administrator LPK MSR',
      actionType: 'BULK_UPDATE_NILAI',
      targetEntity: `${selectedCount} Rekor Nilai Peserta Diklat`,
      details: `Bulk Update: Predikat kelulusan diubah serentak menjadi "${targetPredicateChoice}" untuk ${selectedCount} peserta.`,
      status: 'SUCCESS'
    });

    showBulkToast(
      `Berhasil memperbarui predikat kelulusan ${selectedCount} peserta menjadi "${targetPredicateChoice}"!`
    );
    setBulkPredicateModalOpen(false);
    setSelectedNilaiIds([]);
  };

  const handleBatchPrintTranscripts = () => {
    const selectedItems = nilais.filter((n) => selectedNilaiIds.includes(n.id));
    if (selectedItems.length === 0) return;

    const meta = getReportMeta('TRANSKRIP-BATCH');
    const combinedHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>Batch Transkrip Nilai - LPK MSR (${selectedItems.length} Peserta)</title>
      </head>
      <body>
        ${selectedItems
          .map((item) => generateIndividualTranscriptHtml(item, meta))
          .join('<div style="page-break-after: always; height: 1px;"></div>')}
      </body>
      </html>
    `;

    openPrintWindow(combinedHtml);

    onAddAuditLog?.({
      actorName: currentUser?.name || 'Administrator LPK MSR',
      actorRole: activeRole,
      actorNip: currentUser?.nip,
      division: 'Administrator LPK MSR',
      actionType: 'BULK_UPDATE_NILAI',
      targetEntity: `${selectedItems.length} Berkas Transkrip Nilai`,
      details: `Kompilasi dan cetak masal transkrip nilai resmi untuk ${selectedItems.length} peserta terpilih.`,
      status: 'INFO'
    });
  };

  // Build meta object for report
  const getReportMeta = (docPrefix = 'NIL'): ReportMeta => {
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    return {
      docNumber: `LPK-MSR/${docPrefix}/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${Math.floor(1000 + Math.random() * 9000)}`,
      generatedDate: dateFormatted,
      generatedBy: currentUser?.name || 'Administrator LPK MSR',
      role: activeRole,
      kelasTitle: selectedKelas !== 'all' ? selectedKelas : 'Semua Program Pelatihan Terdaftar',
      instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA'
    };
  };

  // Handler: Direct PDF Print/Save
  const handlePrintPdfReport = () => {
    const meta = getReportMeta('NIL-REKAP');
    const html = generateNilaiReportHtml(filteredNilai, meta);
    openPrintWindow(html);
  };

  // Handler: Download HTML File
  const handleDownloadHtml = () => {
    const meta = getReportMeta('NIL-REKAP');
    const html = generateNilaiReportHtml(filteredNilai, meta);
    const fileName = `Laporan-Nilai-MSR-${new Date().toISOString().slice(0, 10)}.html`;
    downloadHtmlAsFile(html, fileName);
  };

  // Handler: Preview PDF Modal
  const handlePreviewPdf = () => {
    const meta = getReportMeta('NIL-REKAP');
    const html = generateNilaiReportHtml(filteredNilai, meta);
    setPreviewTitle('Pratinjau Laporan Rekapitulasi Nilai & Evaluasi Akademik (PDF)');
    setPreviewHtml(html);
  };

  // Handler: Individual Transcript PDF
  const handlePrintIndividualTranscript = (nilai: NilaiPeserta) => {
    const meta = getReportMeta(`TRX-${nilai.pesertaId}`);
    const html = generateIndividualTranscriptHtml(nilai, meta);
    openPrintWindow(html);
  };

  // Handler: Preview Individual Transcript
  const handlePreviewIndividualTranscript = (nilai: NilaiPeserta) => {
    const meta = getReportMeta(`TRX-${nilai.pesertaId}`);
    const html = generateIndividualTranscriptHtml(nilai, meta);
    setPreviewTitle(`Transkrip Nilai Akademik Resmi - ${nilai.pesertaName}`);
    setPreviewHtml(html);
  };

  // Handler: Export CSV
  const handleExportCsv = () => {
    const headers = [
      'No',
      'Nama Peserta',
      'NIP/NIK',
      'Instansi / SKPD',
      'Program Pelatihan',
      'Pre-Test',
      'Post-Test CBT',
      'Tugas Praktik',
      'Nilai Akhir',
      'Predikat Kelulusan',
      'Status E-Sertifikat'
    ];
    const rows = filteredNilai.map((n, i) => [
      i + 1,
      n.pesertaName,
      n.nip,
      n.skpd,
      n.kelasTitle,
      n.preTestScore,
      n.postTestScore,
      n.assignmentScore,
      n.finalScore.toFixed(1),
      n.gradePredicate,
      n.statusSertifikat
    ]);
    exportToCsv(headers, rows, `Data-Nilai-Peserta-LPK-MSR-${new Date().toISOString().slice(0, 10)}.csv`);
  };

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <Award className="w-3.5 h-3.5" />
              Sistem Buku Nilai Akademik & BNSP
            </span>
            {canDownloadReports && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-3 h-3" />
                Akses Unduh PDF: {activeRole.toUpperCase()}
              </span>
            )}
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Transkrip Nilai & Rekapitulasi Kelulusan
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Buku nilai gabungan Pre-test, Post-test CBT, Unjuk Kerja Praktik SKKNI, dan status kelulusan peserta. Laporan dapat diunduh langsung dalam format PDF resmi ber-KOP Lembaga dan verifikasi QR digital.
          </p>
        </div>

        {/* ACTION BUTTONS (FOR ADMIN & INSTRUKTUR) */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            title="Export data nilai ke format CSV / Excel"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>CSV</span>
          </button>

          <button
            onClick={handlePreviewPdf}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            title="Pratinjau tata letak dokumen resmi PDF"
          >
            <Eye className="w-4 h-4 text-blue-500" />
            <span>Pratinjau PDF</span>
          </button>

          <button
            onClick={handlePrintPdfReport}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-md shadow-amber-500/20 transition cursor-pointer active:scale-95"
            title="Unduh dan cetak laporan nilai rekapitulasi dalam format PDF"
          >
            <Printer className="w-4 h-4" />
            <span>Unduh Laporan PDF</span>
          </button>

          <button
            onClick={handleDownloadHtml}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1 transition cursor-pointer"
            title="Unduh Berkas HTML Resmi Siap PDF"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* WHATSAPP NOTIFICATION ALERT BANNER */}
      {waToast && (
        <div className="p-4 rounded-2xl bg-emerald-950/90 text-white border border-emerald-500/50 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold shrink-0">
              <MessageSquare className="w-4 h-4" />
            </span>
            <div>
              <div className="font-extrabold text-emerald-300 flex items-center gap-1.5">
                <span>Notifikasi WhatsApp Otomatis:</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/30 text-emerald-200 font-mono">
                  TERKIRIM
                </span>
              </div>
              <div className="text-slate-300 text-[11px] mt-0.5">{waToast.msg}</div>
            </div>
          </div>
          {waToast.waLink && (
            <a
              href={waToast.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shrink-0 transition shadow-md shadow-emerald-500/20"
              title="Buka WhatsApp Web dengan pesan yang sudah terformat"
            >
              <span>Buka Chat WA Web</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      {/* KPI STATS ROW */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Total Peserta</div>
          <div className="text-xl font-black text-slate-900 dark:text-white mt-1 font-mono">{totalPeserta}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Sesuai filter</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Rata Pre-Test</div>
          <div className="text-xl font-black text-slate-700 dark:text-slate-300 mt-1 font-mono">{avgPre}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Diagnostik Awal</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-[11px] font-bold text-blue-500 uppercase">Rata Post-Test</div>
          <div className="text-xl font-black text-blue-600 dark:text-blue-400 mt-1 font-mono">{avgPost}</div>
          <div className="text-[10px] text-blue-500/80 mt-0.5">Ujian CBT Akhir</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-[11px] font-bold text-slate-400 uppercase">Rata Praktik</div>
          <div className="text-xl font-black text-slate-700 dark:text-slate-300 mt-1 font-mono">{avgTask}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Unjuk Kerja KUK</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-[11px] font-bold text-amber-500 uppercase">Rata Nilai Akhir</div>
          <div className="text-xl font-black text-amber-600 dark:text-amber-400 mt-1 font-mono">{avgFinal}</div>
          <div className="text-[10px] text-amber-500/80 mt-0.5">Skor Kumulatif</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-[11px] font-bold text-emerald-500 uppercase">Kelulusan</div>
          <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1 font-mono">{passRate}%</div>
          <div className="text-[10px] text-emerald-600/80 mt-0.5">{lulusCount} dari {totalPeserta} Lulus</div>
        </div>
      </div>

      {/* FILTER & SEARCH TOOLBAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex-1 w-full relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari berdasarkan nama peserta, NIP/NIK, instansi, atau program pelatihan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50 text-slate-900 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-bold shrink-0">
            <Filter className="w-3.5 h-3.5" /> Program:
          </div>
          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <option value="all">Semua Program Pelatihan</option>
            {classOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={selectedPredicate}
            onChange={(e) => setSelectedPredicate(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <option value="all">Semua Predikat</option>
            <option value="Sangat Memuaskan">Sangat Memuaskan</option>
            <option value="Memuaskan">Memuaskan</option>
            <option value="Cukup">Cukup</option>
            <option value="Belum Lulus">Belum Lulus</option>
          </select>
        </div>
      </div>

      {/* BULK ACTION SUCCESS TOAST */}
      {bulkToast && (
        <div className="p-4 rounded-2xl bg-slate-900 border border-amber-500/50 text-white shadow-xl flex items-center justify-between gap-3 text-xs animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">
              <Layers className="w-4 h-4" />
            </span>
            <div>
              <div className="font-extrabold text-amber-400 flex items-center gap-1.5">
                <span>Aksi Masal (Bulk Action) Berhasil Disimpan:</span>
                <span className="text-[10px] px-2 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono">
                  TERCATAT DI AUDIT LOG
                </span>
              </div>
              <div className="text-slate-300 text-[11px] mt-0.5">{bulkToast}</div>
            </div>
          </div>
          <button
            onClick={() => setBulkToast(null)}
            className="p-1 rounded-lg text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* TABLE SECTION */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
              <tr>
                {canBulkAction && (
                  <th className="p-4 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      ref={(el) => {
                        if (el) el.indeterminate = isIndeterminate;
                      }}
                      onChange={handleToggleSelectAll}
                      className="w-4 h-4 rounded text-amber-500 cursor-pointer accent-amber-500"
                      title="Pilih seluruh data peserta dalam filter ini"
                    />
                  </th>
                )}
                <th className="p-4 w-12 text-center">No</th>
                <th className="p-4">Nama Peserta & NIP/NIK</th>
                <th className="p-4">Program Pelatihan</th>
                <th className="p-4 text-center">Pre-Test</th>
                <th className="p-4 text-center">Post-Test CBT</th>
                <th className="p-4 text-center">Tugas Praktik</th>
                <th className="p-4 text-center">Nilai Akhir</th>
                <th className="p-4 text-center">Predikat</th>
                <th className="p-4 text-center">E-Sertifikat</th>
                <th className="p-4 text-right">Aksi Dokumen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
              {filteredNilai.length === 0 ? (
                <tr>
                  <td colSpan={canBulkAction ? 11 : 10} className="p-8 text-center text-slate-400">
                    Tidak ada data nilai peserta yang sesuai kriteria pencarian.
                  </td>
                </tr>
              ) : (
                filteredNilai.map((n, idx) => (
                  <tr
                    key={n.id}
                    className={`transition ${
                      selectedNilaiIds.includes(n.id)
                        ? 'bg-amber-500/10 dark:bg-amber-500/15'
                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    {canBulkAction && (
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          checked={selectedNilaiIds.includes(n.id)}
                          onChange={() => handleToggleSelectRow(n.id)}
                          className="w-4 h-4 rounded text-amber-500 cursor-pointer accent-amber-500"
                        />
                      </td>
                    )}
                    <td className="p-4 text-center text-slate-400 font-mono">{idx + 1}</td>
                    <td className="p-4">
                      <div className="font-extrabold text-slate-900 dark:text-white">{n.pesertaName}</div>
                      <div className="text-[10px] text-amber-600 dark:text-amber-400 font-mono">ID/NIP. {n.nip}</div>
                      <div className="text-[10px] text-slate-400">{n.skpd}</div>
                    </td>
                    <td className="p-4 font-bold text-slate-800 dark:text-slate-200">
                      <div className="max-w-xs">{n.kelasTitle}</div>
                    </td>
                    <td className="p-4 text-center font-mono">{n.preTestScore}</td>
                    <td className="p-4 text-center font-mono font-bold text-blue-900 dark:text-blue-400">
                      {n.postTestScore}
                    </td>
                    <td className="p-4 text-center font-mono">{n.assignmentScore}</td>
                    <td className="p-4 text-center font-mono font-extrabold text-amber-600 dark:text-amber-400 text-sm">
                      {n.finalScore.toFixed(1)}
                    </td>
                    <td className="p-4 text-center">
                      <span
                        className={`font-extrabold text-[10px] px-2.5 py-1 rounded-full ${
                          n.gradePredicate === 'Sangat Memuaskan'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300'
                            : n.gradePredicate === 'Memuaskan'
                            ? 'bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300'
                            : 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300'
                        }`}
                      >
                        {n.gradePredicate}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        {canDownloadReports && onUpdateStatusSertifikat ? (
                          <select
                            value={n.statusSertifikat}
                            onChange={(e) =>
                              onUpdateStatusSertifikat(n.id, e.target.value as 'Sudah Terbit' | 'Proses')
                            }
                            className={`font-black text-[10px] px-2.5 py-1 rounded-xl border cursor-pointer outline-none transition ${
                              n.statusSertifikat === 'Sudah Terbit'
                                ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                                : 'bg-amber-50 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                            }`}
                            title="Ubah status sertifikat. Status 'Sudah Terbit' otomatis mengirim notifikasi WhatsApp ke peserta."
                          >
                            <option value="Sudah Terbit">Sudah Terbit (Auto WA)</option>
                            <option value="Proses">Proses</option>
                          </select>
                        ) : (
                          <span
                            className={`font-extrabold text-[10px] px-2.5 py-1 rounded-lg ${
                              n.statusSertifikat === 'Sudah Terbit'
                                ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                                : 'bg-blue-50 dark:bg-blue-950 text-blue-900 dark:text-blue-300'
                            }`}
                          >
                            {n.statusSertifikat}
                          </span>
                        )}
                        {n.statusSertifikat === 'Sudah Terbit' && (
                          <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono font-bold flex items-center gap-0.5">
                            <CheckCircle2 className="w-2.5 h-2.5" /> WA Notified
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        {canDownloadReports && (
                          <button
                            onClick={() => handleSendWaNotification(n)}
                            disabled={isSendingWa === n.id}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1 transition cursor-pointer shadow-sm disabled:opacity-50"
                            title="Kirim / Kirim Ulang Notifikasi WhatsApp E-Sertifikat ke nomor peserta"
                          >
                            <MessageSquare className="w-3 h-3 text-white" />
                            <span>{isSendingWa === n.id ? 'Mengirim...' : 'Kirim WA'}</span>
                          </button>
                        )}
                        <button
                          onClick={() => handlePreviewIndividualTranscript(n)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white transition cursor-pointer"
                          title="Lihat Pratinjau Transkrip Nilai"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handlePrintIndividualTranscript(n)}
                          className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-400 font-bold text-[11px] flex items-center gap-1 transition cursor-pointer"
                          title="Cetak Transkrip Nilai Resmi Peserta dalam Format PDF"
                        >
                          <FileText className="w-3 h-3" />
                          <span>PDF</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DOCUMENT PREVIEW MODAL */}
      {previewHtml && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
            {/* MODAL HEADER */}
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">{previewTitle}</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Dokumen siap cetak dan simpan langsung ke format PDF standar arsip resmi
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openPrintWindow(previewHtml)}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs flex items-center gap-2 shadow-sm transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak / Simpan PDF</span>
                </button>
                <button
                  onClick={() =>
                    downloadHtmlAsFile(
                      previewHtml,
                      `Dokumen-MSR-${new Date().toISOString().slice(0, 10)}.html`
                    )
                  }
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition cursor-pointer"
                  title="Unduh file HTML"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPreviewHtml(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* MODAL IFRAME PREVIEW */}
            <div className="flex-1 p-2 sm:p-4 bg-slate-100 dark:bg-slate-950 overflow-hidden">
              <iframe
                title="Preview Dokumen PDF"
                srcDoc={previewHtml}
                className="w-full h-full min-h-[550px] bg-white rounded-xl border border-slate-300 dark:border-slate-800 shadow-inner"
              />
            </div>
          </div>
        </div>
      )}
      {/* FLOATING BULK ACTION TOOLBAR */}
      {canBulkAction && selectedNilaiIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-950/95 backdrop-blur-md text-white border border-amber-500/50 rounded-2xl px-5 py-3 shadow-2xl flex items-center gap-3.5 flex-wrap max-w-4xl animate-slideUp">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center font-mono">
              {selectedNilaiIds.length}
            </span>
            <span className="text-xs font-bold whitespace-nowrap">Peserta Terpilih</span>
          </div>

          <div className="h-4 w-px bg-slate-700 hidden sm:block"></div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => handleBulkUpdateStatusSertifikat('Sudah Terbit')}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-1.5 transition cursor-pointer shadow-sm active:scale-95"
              title="Terbitkan E-Sertifikat untuk seluruh peserta yang dipilih"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Terbitkan E-Sertifikat Masal</span>
            </button>

            <button
              onClick={() => handleBulkUpdateStatusSertifikat('Proses')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer border border-slate-700 active:scale-95"
              title="Kembalikan status ke Proses untuk seluruh peserta yang dipilih"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Set Proses Masal</span>
            </button>

            <button
              onClick={() => setBulkPredicateModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer active:scale-95"
              title="Ubah predikat kelulusan seluruh peserta yang dipilih"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sesuaikan Predikat ({selectedNilaiIds.length})</span>
            </button>

            <button
              onClick={handleBatchPrintTranscripts}
              className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer active:scale-95"
              title="Kompilasi dan cetak transkrip masal untuk seluruh peserta yang dipilih"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak Transkrip Masal</span>
            </button>

            <button
              onClick={() => setSelectedNilaiIds([])}
              className="px-2.5 py-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-bold transition cursor-pointer"
              title="Batalkan pilihan"
            >
              Batalkan
            </button>
          </div>
        </div>
      )}

      {/* MODAL: SESUAIKAN PREDIKAT MASAL */}
      {bulkPredicateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative text-xs animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    Ubah Predikat Kelulusan Masal
                  </h3>
                  <div className="text-[10px] text-slate-400">
                    Akan diterapkan pada {selectedNilaiIds.length} peserta terpilih
                  </div>
                </div>
              </div>
              <button
                onClick={() => setBulkPredicateModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Pilih Predikat Baru:
                </label>
                <div className="space-y-2">
                  {[
                    { val: 'Sangat Memuaskan', desc: 'Nilai >= 85 • Kompeten dengan Predikat Terbaik' },
                    { val: 'Memuaskan', desc: 'Nilai 75 - 84 • Memenuhi seluruh KUK & Rubrik SKKNI' },
                    { val: 'Cukup', desc: 'Nilai 65 - 74 • Ambang batas kelulusan standar' },
                    { val: 'Belum Lulus', desc: 'Nilai < 65 • Perlu bimbingan dan remedial diklat' }
                  ].map((item) => (
                    <label
                      key={item.val}
                      onClick={() => setTargetPredicateChoice(item.val as any)}
                      className={`flex items-start gap-2.5 p-3 rounded-2xl border cursor-pointer transition ${
                        targetPredicateChoice === item.val
                          ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-400 text-blue-900 dark:text-blue-200'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="bulk_predicate"
                        checked={targetPredicateChoice === item.val}
                        onChange={() => setTargetPredicateChoice(item.val as any)}
                        className="mt-0.5 text-blue-600 cursor-pointer"
                      />
                      <div>
                        <div className="font-extrabold text-xs">{item.val}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{item.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-[11px] leading-relaxed">
                <span className="font-bold">Informasi Kepatuhan:</span> Perubahan predikat masal ini akan tercatat dalam Audit Log Sistem dan mempengaruhi penerbitan transkrip resmi lembaga.
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setBulkPredicateModalOpen(false)}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold transition cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleBulkUpdatePredicate}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold transition cursor-pointer shadow-md shadow-blue-600/20"
              >
                Terapkan Predikat Masal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
