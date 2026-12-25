import React, { useState } from 'react';
import {
  Download,
  Printer,
  FileText,
  BarChart3,
  Award,
  Eye,
  CheckCircle2,
  FileSpreadsheet,
  TrendingUp,
  CreditCard,
  X,
  Sparkles
} from 'lucide-react';
import { NilaiPeserta, ProgressPeserta, User, RoleType } from '../../types';
import { initialNilai, initialProgress } from '../../data/mockData';
import {
  generateNilaiReportHtml,
  generateProgressReportHtml,
  openPrintWindow,
  downloadHtmlAsFile,
  exportToCsv,
  ReportMeta
} from '../../utils/pdfReportGenerator';
import {
  exportCertifiedParticipantsPdf,
  mapSertifikatsToExportItems
} from '../../utils/participantPdfExport';
import { initialSertifikat } from '../../data/mockData';

interface LaporanOverviewProps {
  nilais?: NilaiPeserta[];
  progresses?: ProgressPeserta[];
  currentUser?: User | null;
  activeRole?: RoleType;
}

export const LaporanOverview: React.FC<LaporanOverviewProps> = ({
  nilais = initialNilai,
  progresses = initialProgress,
  currentUser,
  activeRole = 'admin'
}) => {
  const [reportType, setReportType] = useState<'nilai' | 'progress' | 'roti' | 'jp' | 'keuangan'>('nilai');
  const [selectedFilterKelas, setSelectedFilterKelas] = useState<string>('all');

  // Preview Modal
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>('');

  // Unique classes for filtering
  const classList = Array.from(new Set(nilais.map((n) => n.kelasTitle)));

  // Filtered dataset
  const filteredNilais =
    selectedFilterKelas === 'all'
      ? nilais
      : nilais.filter((n) => n.kelasTitle === selectedFilterKelas);

  const filteredProgresses =
    selectedFilterKelas === 'all'
      ? progresses
      : progresses.filter((p) => p.kelasTitle === selectedFilterKelas);

  const getReportMeta = (prefix: string): ReportMeta => {
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    return {
      docNumber: `LPK-MSR/${prefix}/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${Math.floor(1000 + Math.random() * 9000)}`,
      generatedDate: dateFormatted,
      generatedBy: currentUser?.name || 'Administrator LPK MSR',
      role: activeRole,
      kelasTitle: selectedFilterKelas !== 'all' ? selectedFilterKelas : 'Semua Program Pelatihan Terdaftar',
      instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA'
    };
  };

  // Handlers for Nilai PDF
  const handlePrintNilaiPdf = () => {
    const meta = getReportMeta('LAP-NIL');
    const html = generateNilaiReportHtml(filteredNilais, meta);
    openPrintWindow(html);
  };

  const handlePreviewNilaiPdf = () => {
    const meta = getReportMeta('LAP-NIL');
    const html = generateNilaiReportHtml(filteredNilais, meta);
    setPreviewTitle('Pratinjau Laporan Rekapitulasi Nilai & Evaluasi Akademik (PDF)');
    setPreviewHtml(html);
  };

  // Handlers for Progress PDF
  const handlePrintProgressPdf = () => {
    const meta = getReportMeta('LAP-PRG');
    const html = generateProgressReportHtml(filteredProgresses, meta);
    openPrintWindow(html);
  };

  const handlePreviewProgressPdf = () => {
    const meta = getReportMeta('LAP-PRG');
    const html = generateProgressReportHtml(filteredProgresses, meta);
    setPreviewTitle('Pratinjau Laporan Monitoring Progres & Ketuntasan Pelatihan (PDF)');
    setPreviewHtml(html);
  };

  // Export CSV
  const handleExportCsvNilai = () => {
    const headers = [
      'No',
      'Nama Peserta',
      'NIP/NIK',
      'Instansi',
      'Kelas',
      'Pre-Test',
      'Post-Test',
      'Tugas',
      'Nilai Akhir',
      'Predikat',
      'Status Sertifikat'
    ];
    const rows = filteredNilais.map((n, i) => [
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
    exportToCsv(headers, rows, `Laporan-Nilai-MSR-${new Date().toISOString().slice(0, 10)}.csv`);
  };

  const handleExportCsvProgress = () => {
    const headers = [
      'No',
      'Nama Peserta',
      'NIP/NIK',
      'Instansi',
      'Kelas',
      'Modul Selesai',
      'Total Modul',
      'Persentase Progres (%)',
      'Status Quiz',
      'Aktivitas Terakhir'
    ];
    const rows = filteredProgresses.map((p, i) => [
      i + 1,
      p.pesertaName,
      p.nip,
      p.skpd,
      p.kelasTitle,
      p.materiDone,
      p.materiTotal,
      p.progressPercent,
      p.quizStatus,
      p.lastActive
    ]);
    exportToCsv(headers, rows, `Laporan-Progres-MSR-${new Date().toISOString().slice(0, 10)}.csv`);
  };

  const handleExportPesertaPdf = () => {
    const items = mapSertifikatsToExportItems(initialSertifikat);
    exportCertifiedParticipantsPdf(items, {
      title: 'DAFTAR REKAPITULASI PESERTA TERSERTIFIKASI & LULUS KOMPETENSI',
      subtitle: `LPK Mandiri Sukses Reputasi — Pusat Dokumen & Laporan Kelulusan`,
      filterProgram: selectedFilterKelas !== 'all' ? selectedFilterKelas : 'Semua Program Pelatihan'
    });
  };

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              Pusat Dokumen Resmi & Ekspor PDF
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="w-3 h-3" />
              Admin & Instruktur
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Pusat Laporan Pelatihan & Ekspor PDF
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Unduh laporan rekapitulasi nilai akademik, ketuntasan progres modul ajar, analisis dampak ekonomi ROTI Level 6, dan realisasi anggaran e-Katalog dalam format PDF berstandar akreditasi.
          </p>
        </div>

        {/* QUICK DOWNLOAD BUTTONS */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={handleExportPesertaPdf}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center gap-2 transition cursor-pointer shadow-md shadow-emerald-600/20"
            title="Ekspor Rekapitulasi Data Peserta Tersertifikasi ke Format PDF menggunakan jsPDF"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Ekspor Data Peserta (PDF)</span>
          </button>
          <button
            onClick={handlePrintNilaiPdf}
            className="px-3.5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer shadow-sm"
            title="Cetak Laporan Nilai PDF"
          >
            <Printer className="w-4 h-4 text-amber-400" />
            <span>PDF Nilai</span>
          </button>
          <button
            onClick={handlePrintProgressPdf}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs flex items-center gap-2 transition cursor-pointer shadow-md shadow-amber-500/20"
            title="Cetak Laporan Progres PDF"
          >
            <Printer className="w-4 h-4" />
            <span>PDF Progres</span>
          </button>
        </div>
      </div>

      {/* FILTER PROGRAM */}
      <div className="flex items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-bold">
          <span>Filter Program Pelatihan:</span>
          <select
            value={selectedFilterKelas}
            onChange={(e) => setSelectedFilterKelas(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <option value="all">Semua Program Pelatihan (Gabungan)</option>
            {classList.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
          Terdata: <strong className="text-slate-800 dark:text-white">{filteredNilais.length} Nilai</strong> ·{' '}
          <strong className="text-slate-800 dark:text-white">{filteredProgresses.length} Peserta Aktif</strong>
        </div>
      </div>

      {/* REPORT TYPE SELECTOR TABS */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-bold overflow-x-auto custom-scrollbar">
        <button
          onClick={() => setReportType('nilai')}
          className={`px-4 py-2.5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
            reportType === 'nilai'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Laporan Nilai & Kelulusan (PDF)</span>
        </button>

        <button
          onClick={() => setReportType('progress')}
          className={`px-4 py-2.5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
            reportType === 'progress'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Laporan Progres Pembelajaran (PDF)</span>
        </button>

        <button
          onClick={() => setReportType('roti')}
          className={`px-4 py-2.5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
            reportType === 'roti'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Laporan ROTI Level 6</span>
        </button>

        <button
          onClick={() => setReportType('jp')}
          className={`px-4 py-2.5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
            reportType === 'jp'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Rekapitulasi Jam Pelajaran (JP)</span>
        </button>

        <button
          onClick={() => setReportType('keuangan')}
          className={`px-4 py-2.5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
            reportType === 'keuangan'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Realisasi Anggaran e-Katalog</span>
        </button>
      </div>

      {/* ================= TAB 1: LAPORAN NILAI ================= */}
      {reportType === 'nilai' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase">
                  DOKUMEN RESMI FORMAT A4 LANDSCAPE
                </span>
                <span className="text-xs text-slate-400">Total {filteredNilais.length} Data Nilai</span>
              </div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white mt-2">
                Laporan Rekapitulasi Evaluasi Nilai Akademik & Kelulusan Peserta
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Memuat KOP Lembaga Terakreditasi, QR Code verifikasi SHA-256, rincian skor Pre/Post-Test CBT, Unjuk Kerja Praktik, Nilai Akhir, dan Tanda Tangan Digital Master Trainer BNSP.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleExportCsvNilai}
                className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>Export CSV</span>
              </button>
              <button
                onClick={handlePreviewNilaiPdf}
                className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Eye className="w-4 h-4 text-blue-500" />
                <span>Pratinjau PDF</span>
              </button>
              <button
                onClick={handlePrintNilaiPdf}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs flex items-center gap-2 shadow-sm transition cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Unduh Dokumen PDF</span>
              </button>
            </div>
          </div>

          {/* PREVIEW MINI TABLE */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold text-[10px] uppercase">
                <tr>
                  <th className="p-3 w-10 text-center">No</th>
                  <th className="p-3">Nama Peserta & ID</th>
                  <th className="p-3">Program Pelatihan</th>
                  <th className="p-3 text-center">Pre-Test</th>
                  <th className="p-3 text-center">Post-Test CBT</th>
                  <th className="p-3 text-center">Tugas</th>
                  <th className="p-3 text-center">Nilai Akhir</th>
                  <th className="p-3 text-center">Predikat</th>
                  <th className="p-3 text-center">E-Sertifikat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {filteredNilais.slice(0, 5).map((n, idx) => (
                  <tr key={n.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 text-center text-slate-400 font-mono">{idx + 1}</td>
                    <td className="p-3">
                      <div className="font-bold text-slate-900 dark:text-white">{n.pesertaName}</div>
                      <div className="text-[10px] text-slate-400">{n.nip} · {n.skpd}</div>
                    </td>
                    <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">{n.kelasTitle}</td>
                    <td className="p-3 text-center font-mono">{n.preTestScore}</td>
                    <td className="p-3 text-center font-mono font-bold text-blue-600 dark:text-blue-400">
                      {n.postTestScore}
                    </td>
                    <td className="p-3 text-center font-mono">{n.assignmentScore}</td>
                    <td className="p-3 text-center font-mono font-black text-amber-600 dark:text-amber-400">
                      {n.finalScore.toFixed(1)}
                    </td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                        {n.gradePredicate}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">
                        {n.statusSertifikat}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
            <span>
              Menampilkan sampel 5 data dari total <strong>{filteredNilais.length} peserta</strong>. Seluruh data tercakup saat dokumen PDF dicetak atau diunduh.
            </span>
            <button
              onClick={handlePrintNilaiPdf}
              className="text-amber-600 dark:text-amber-400 font-extrabold hover:underline cursor-pointer"
            >
              Unduh Lengkap (PDF) &rarr;
            </button>
          </div>
        </div>
      )}

      {/* ================= TAB 2: LAPORAN PROGRES ================= */}
      {reportType === 'progress' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase">
                  MONITORING LMS FORM A4 LANDSCAPE
                </span>
                <span className="text-xs text-slate-400">Total {filteredProgresses.length} Peserta</span>
              </div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white mt-2">
                Laporan Monitoring Progres & Ketuntasan Modul Ajar Peserta
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Rekapitulasi resmi persentase ketuntasan modul ajar digital interaktif, status kelulusan kuis evaluasi berkala (CBT), serta catatan keaktifan belajar peserta.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleExportCsvProgress}
                className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>Export CSV</span>
              </button>
              <button
                onClick={handlePreviewProgressPdf}
                className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Eye className="w-4 h-4 text-blue-500" />
                <span>Pratinjau PDF</span>
              </button>
              <button
                onClick={handlePrintProgressPdf}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs flex items-center gap-2 shadow-sm transition cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Unduh Dokumen PDF</span>
              </button>
            </div>
          </div>

          {/* PREVIEW MINI TABLE */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold text-[10px] uppercase">
                <tr>
                  <th className="p-3 w-10 text-center">No</th>
                  <th className="p-3">Nama Peserta & ID</th>
                  <th className="p-3">Program Pelatihan</th>
                  <th className="p-3 text-center">Modul Ajar</th>
                  <th className="p-3">Ketuntasan Progres</th>
                  <th className="p-3 text-center">Quiz CBT</th>
                  <th className="p-3 text-center">Aktif Terakhir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                {filteredProgresses.slice(0, 5).map((p, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 text-center text-slate-400 font-mono">{idx + 1}</td>
                    <td className="p-3">
                      <div className="font-bold text-slate-900 dark:text-white">{p.pesertaName}</div>
                      <div className="text-[10px] text-slate-400">{p.nip} · {p.skpd}</div>
                    </td>
                    <td className="p-3 font-semibold text-slate-700 dark:text-slate-300">{p.kelasTitle}</td>
                    <td className="p-3 text-center font-mono font-bold">
                      {p.materiDone} / {p.materiTotal}
                    </td>
                    <td className="p-3 min-w-[140px]">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              p.progressPercent === 100 ? 'bg-emerald-500' : 'bg-blue-500'
                            }`}
                            style={{ width: `${p.progressPercent}%` }}
                          ></div>
                        </div>
                        <span className="font-mono font-bold text-[11px]">{p.progressPercent}%</span>
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                        {p.quizStatus}
                      </span>
                    </td>
                    <td className="p-3 text-center font-mono text-[11px] text-slate-400">{p.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
            <span>
              Menampilkan sampel 5 data dari total <strong>{filteredProgresses.length} peserta</strong>. Dokumen PDF lengkap berisi seluruh peserta dan tanda tangan verifikasi.
            </span>
            <button
              onClick={handlePrintProgressPdf}
              className="text-amber-600 dark:text-amber-400 font-extrabold hover:underline cursor-pointer"
            >
              Unduh Lengkap (PDF) &rarr;
            </button>
          </div>
        </div>
      )}

      {/* ================= TAB 3: LAPORAN ROTI ================= */}
      {reportType === 'roti' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <span className="bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase">
                ANALISIS DAMPAK EKONOMI LEVEL 6
              </span>
              <h2 className="text-lg font-black text-slate-900 dark:text-white mt-2">
                Ringkasan Evaluasi ROTI Pelatihan SPBE & E-Audit Sumedang
              </h2>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Rata-Rata ROTI Regional</div>
              <div className="text-2xl font-black text-emerald-600 font-mono">+118.5%</div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/60 dark:border-slate-700 space-y-1">
              <div className="text-slate-400 font-bold">Investasi Pelatihan (RAB)</div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono">Rp 37.500.000</div>
              <div className="text-[10px] text-slate-500">Program SPBE Batch 1</div>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/60 dark:border-slate-700 space-y-1">
              <div className="text-slate-400 font-bold">Total Efisiensi Finansial</div>
              <div className="text-lg font-extrabold text-blue-900 dark:text-blue-400 font-mono">Rp 175.000.000</div>
              <div className="text-[10px] text-slate-500">Reduksi Biaya Operasional Paperless</div>
            </div>
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/60 rounded-2xl border border-emerald-200 dark:border-emerald-800 space-y-1">
              <div className="text-emerald-800 dark:text-emerald-300 font-bold">Manfaat Bersih Murni (Net)</div>
              <div className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">Rp 41.250.000</div>
              <div className="text-[10px] text-emerald-800 dark:text-emerald-400 font-semibold">
                Isolation Factor 45% Applied
              </div>
            </div>
          </div>
          <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-2 text-xs">
            <div className="font-bold text-amber-400">
              Catatan Metodologi Master Trainer (M. Sanusi Rohendi, S.P, MM, CRMO, CGRA):
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Metodologi Jack Phillips Level 6 mengisolasi faktor pengaruh eksternal seperti peningkatan infrastruktur perangkat keras dan kebijakan umum daerah. Dengan isolation factor 45%, pelatihan ini terbukti secara ilmiah memberikan keuntungan finansial positif bagi Kas Daerah Kabupaten Sumedang.
            </p>
          </div>
        </div>
      )}

      {/* ================= TAB 4: JP ================= */}
      {reportType === 'jp' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Rekapitulasi Pemenuhan Jam Pelajaran (JP) Minimal 20 JP/Tahun
          </h2>
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between items-center">
              <div>
                <div className="font-extrabold text-slate-900 dark:text-white">Diskominfo Kabupaten Sumedang</div>
                <div className="text-[10px] text-slate-500">48 ASN Peserta · Rata-rata 48 JP/Orang</div>
              </div>
              <span className="font-extrabold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
                100% Tuntas
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between items-center">
              <div>
                <div className="font-extrabold text-slate-900 dark:text-white">Inspektorat Daerah Sumedang</div>
                <div className="text-[10px] text-slate-500">32 Auditor · Rata-rata 32 JP/Orang</div>
              </div>
              <span className="font-extrabold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
                100% Tuntas
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between items-center">
              <div>
                <div className="font-extrabold text-slate-900 dark:text-white">BKPSDM Kabupaten Sumedang</div>
                <div className="text-[10px] text-slate-500">65 ASN Peserta · Rata-rata 40 JP/Orang</div>
              </div>
              <span className="font-extrabold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full">
                100% Tuntas
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 5: KEUANGAN ================= */}
      {reportType === 'keuangan' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Laporan Realisasi Transaksi e-Katalog Lokal LPK MSR
          </h2>
          <div className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
            <div className="flex justify-between p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
              <span>SP2D E-Katalog BKPSDM Sumedang</span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                Rp 139.860.000 (Lunas)
              </span>
            </div>
            <div className="flex justify-between p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl">
              <span>Transfer Bank Inspektorat Sumedang</span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                Rp 87.024.000 (Lunas)
              </span>
            </div>
          </div>
        </div>
      )}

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
                      `Dokumen-Laporan-MSR-${new Date().toISOString().slice(0, 10)}.html`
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
    </div>
  );
};
