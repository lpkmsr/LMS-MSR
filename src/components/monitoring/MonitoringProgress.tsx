import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  Download,
  Printer,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  FileSpreadsheet,
  LayoutGrid,
  Table as TableIcon,
  X,
  FileText
} from 'lucide-react';
import { ProgressPeserta, User, RoleType } from '../../types';
import {
  generateProgressReportHtml,
  openPrintWindow,
  downloadHtmlAsFile,
  exportToCsv,
  ReportMeta
} from '../../utils/pdfReportGenerator';

interface MonitoringProgressProps {
  progresses: ProgressPeserta[];
  currentUser?: User | null;
  activeRole?: RoleType;
}

export const MonitoringProgress: React.FC<MonitoringProgressProps> = ({
  progresses,
  currentUser,
  activeRole = 'admin'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKelas, setSelectedKelas] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Preview Modal state
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>('');

  // Extract unique classes
  const classOptions = useMemo(() => {
    return Array.from(new Set(progresses.map((p) => p.kelasTitle)));
  }, [progresses]);

  // Filtered progresses
  const filteredProgress = useMemo(() => {
    return progresses.filter((p) => {
      // Restrict for participant
      if ((activeRole === 'peserta' || activeRole === 'peserta_umum') && currentUser) {
        const nameMatch = p.pesertaName.toLowerCase().includes(currentUser.name.toLowerCase()) ||
          currentUser.name.toLowerCase().includes(p.pesertaName.toLowerCase().split(' ')[0]);
        const nipMatch = currentUser.nip && p.nip === currentUser.nip;
        const idMatch = p.pesertaId === currentUser.id;
        if (!nameMatch && !nipMatch && !idMatch) return false;
      }

      const matchSearch =
        p.pesertaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.nip.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.skpd.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.kelasTitle.toLowerCase().includes(searchQuery.toLowerCase());

      const matchKelas = selectedKelas === 'all' || p.kelasTitle === selectedKelas;

      let matchStatus = true;
      if (selectedStatus === 'tuntas') matchStatus = p.progressPercent === 100;
      else if (selectedStatus === 'proses') matchStatus = p.progressPercent < 100;
      else if (selectedStatus === 'lulus_quiz') matchStatus = p.quizStatus === 'Lulus';
      else if (selectedStatus === 'remidial') matchStatus = p.quizStatus === 'Remidial';

      return matchSearch && matchKelas && matchStatus;
    });
  }, [progresses, searchQuery, selectedKelas, selectedStatus, activeRole, currentUser]);

  // KPI Calculations
  const totalPeserta = filteredProgress.length;
  const avgProgress =
    totalPeserta > 0
      ? (filteredProgress.reduce((a, b) => a + b.progressPercent, 0) / totalPeserta).toFixed(1)
      : '0';
  const tuntasCount = filteredProgress.filter((p) => p.progressPercent === 100).length;
  const quizPassCount = filteredProgress.filter((p) => p.quizStatus === 'Lulus').length;
  const quizPassRate = totalPeserta > 0 ? ((quizPassCount / totalPeserta) * 100).toFixed(1) : '0';

  const canDownloadReports =
    activeRole === 'admin' || activeRole === 'instruktur' || activeRole === 'manajer_pelatihan';

  // Build meta object for report
  const getReportMeta = (): ReportMeta => {
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    return {
      docNumber: `LPK-MSR/PRG-REKAP/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${Math.floor(1000 + Math.random() * 9000)}`,
      generatedDate: dateFormatted,
      generatedBy: currentUser?.name || 'Administrator LPK MSR',
      role: activeRole,
      kelasTitle: selectedKelas !== 'all' ? selectedKelas : 'Semua Program Pelatihan Terdaftar',
      instrukturName: 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA'
    };
  };

  // Handler: Direct PDF Print/Save
  const handlePrintPdfReport = () => {
    const meta = getReportMeta();
    const html = generateProgressReportHtml(filteredProgress, meta);
    openPrintWindow(html);
  };

  // Handler: Download HTML File
  const handleDownloadHtml = () => {
    const meta = getReportMeta();
    const html = generateProgressReportHtml(filteredProgress, meta);
    const fileName = `Laporan-Progres-Pelatihan-MSR-${new Date().toISOString().slice(0, 10)}.html`;
    downloadHtmlAsFile(html, fileName);
  };

  // Handler: Preview PDF Modal
  const handlePreviewPdf = () => {
    const meta = getReportMeta();
    const html = generateProgressReportHtml(filteredProgress, meta);
    setPreviewTitle('Pratinjau Laporan Monitoring Progres & Ketuntasan Pelatihan (PDF)');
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
      'Modul Selesai',
      'Total Modul',
      'Persentase Ketuntasan (%)',
      'Status Quiz CBT',
      'Aktivitas Terakhir',
      'Status Pelatihan'
    ];
    const rows = filteredProgress.map((p, i) => [
      i + 1,
      p.pesertaName,
      p.nip,
      p.skpd,
      p.kelasTitle,
      p.materiDone,
      p.materiTotal,
      p.progressPercent,
      p.quizStatus,
      p.lastActive,
      p.progressPercent === 100 ? 'Selesai' : 'Aktif Belajar'
    ]);
    exportToCsv(
      headers,
      rows,
      `Data-Progres-Peserta-LPK-MSR-${new Date().toISOString().slice(0, 10)}.csv`
    );
  };

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <BarChart3 className="w-3.5 h-3.5" />
              Sistem Monitoring LMS Real-time
            </span>
            {canDownloadReports && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-3 h-3" />
                Akses Unduh PDF: {activeRole.toUpperCase()}
              </span>
            )}
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Monitoring Progress Pembelajaran Peserta
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Pantau ketuntasan modul ajar digital, keaktifan belajar harian, dan hasil evaluasi Quiz CBT. Laporan rekapitulasi dapat diunduh langsung dalam format PDF resmi.
          </p>
        </div>

        {/* ACTION BUTTONS (FOR ADMIN & INSTRUKTUR) */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            title="Export data ke CSV"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>CSV</span>
          </button>

          <button
            onClick={handlePreviewPdf}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            title="Pratinjau PDF Laporan Resmi"
          >
            <Eye className="w-4 h-4 text-blue-500" />
            <span>Pratinjau PDF</span>
          </button>

          <button
            onClick={handlePrintPdfReport}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-md shadow-amber-500/20 transition cursor-pointer active:scale-95"
            title="Unduh dan cetak laporan progres dalam format PDF"
          >
            <Printer className="w-4 h-4" />
            <span>Unduh Laporan PDF</span>
          </button>

          <button
            onClick={handleDownloadHtml}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1 transition cursor-pointer"
            title="Unduh Berkas HTML Siap PDF"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI STATS ROW */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-xs font-bold text-slate-400 uppercase">Total Peserta</div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1 font-mono">{totalPeserta}</div>
          <div className="text-[11px] text-slate-400 mt-1">Terdaftar dalam filter</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-xs font-bold text-blue-500 uppercase">Rata-rata Ketuntasan</div>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1 font-mono">{avgProgress}%</div>
          <div className="text-[11px] text-blue-500/80 mt-1">Penyelesaian modul ajar</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-xs font-bold text-emerald-500 uppercase">Peserta Tuntas 100%</div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
            {tuntasCount} <span className="text-xs text-slate-400 font-normal">Orang</span>
          </div>
          <div className="text-[11px] text-emerald-600/80 mt-1">Siap uji kompetensi</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-xs font-bold text-amber-500 uppercase">Kelulusan Quiz CBT</div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1 font-mono">{quizPassRate}%</div>
          <div className="text-[11px] text-amber-500/80 mt-1">{quizPassCount} peserta memenuhi KKM</div>
        </div>
      </div>

      {/* FILTER & VIEW TOGGLE TOOLBAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex-1 w-full relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama peserta, NIP, atau program pelatihan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50 text-slate-900 dark:text-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-bold shrink-0">
            <Filter className="w-3.5 h-3.5" /> Filter:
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
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <option value="all">Semua Status</option>
            <option value="tuntas">Tuntas (100%)</option>
            <option value="proses">Dalam Proses Belajar</option>
            <option value="lulus_quiz">Quiz Lulus</option>
            <option value="remidial">Quiz Remidial</option>
          </select>

          <div className="border-l border-slate-200 dark:border-slate-700 pl-2 flex items-center gap-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-xl transition cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Tampilan Grid Card"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-xl transition cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Tampilan Tabel Lengkap"
            >
              <TableIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* CONTENT: GRID OR TABLE */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProgress.length === 0 ? (
            <div className="col-span-2 p-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800">
              Tidak ada data progres peserta yang sesuai kriteria filter.
            </div>
          ) : (
            filteredProgress.map((p, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
                      {p.pesertaName}
                    </h3>
                    <div className="text-[10px] text-amber-600 dark:text-amber-400 font-mono">
                      ID/NIP. {p.nip}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {p.skpd} · <strong className="text-slate-700 dark:text-slate-300">{p.kelasTitle}</strong>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-black px-3 py-1 rounded-xl border ${
                      p.progressPercent === 100
                        ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800'
                        : p.progressPercent >= 75
                        ? 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800'
                        : 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800'
                    }`}
                  >
                    {p.progressPercent}%
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span>Ketuntasan Modul Ajar</span>
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-300">
                      {p.materiDone} / {p.materiTotal} Modul
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        p.progressPercent === 100
                          ? 'bg-emerald-500'
                          : p.progressPercent >= 75
                          ? 'bg-blue-500'
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${p.progressPercent}%` }}
                    ></div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <div>
                    Quiz CBT:{' '}
                    <span
                      className={`font-bold ml-1 px-2 py-0.5 rounded text-[10px] ${
                        p.quizStatus === 'Lulus'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                          : p.quizStatus === 'Remidial'
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {p.quizStatus}
                    </span>
                  </div>
                  <div>
                    Aktif Terakhir:{' '}
                    <strong className="text-slate-800 dark:text-white font-mono text-[11px]">
                      {p.lastActive}
                    </strong>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4 w-12 text-center">No</th>
                  <th className="p-4">Nama Peserta & NIP/ID</th>
                  <th className="p-4">Program Pelatihan</th>
                  <th className="p-4 text-center">Modul Selesai</th>
                  <th className="p-4">Ketuntasan Progres</th>
                  <th className="p-4 text-center">Quiz CBT</th>
                  <th className="p-4 text-center">Terakhir Aktif</th>
                  <th className="p-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
                {filteredProgress.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-slate-400">
                      Tidak ada data yang ditemukan.
                    </td>
                  </tr>
                ) : (
                  filteredProgress.map((p, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition">
                      <td className="p-4 text-center text-slate-400 font-mono">{idx + 1}</td>
                      <td className="p-4">
                        <div className="font-extrabold text-slate-900 dark:text-white">{p.pesertaName}</div>
                        <div className="text-[10px] text-amber-600 dark:text-amber-400 font-mono">ID. {p.nip}</div>
                        <div className="text-[10px] text-slate-400">{p.skpd}</div>
                      </td>
                      <td className="p-4 font-bold text-slate-800 dark:text-slate-200">{p.kelasTitle}</td>
                      <td className="p-4 text-center font-mono font-bold">
                        {p.materiDone} / {p.materiTotal}
                      </td>
                      <td className="p-4 min-w-[160px]">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                p.progressPercent === 100
                                  ? 'bg-emerald-500'
                                  : p.progressPercent >= 75
                                  ? 'bg-blue-500'
                                  : 'bg-amber-500'
                              }`}
                              style={{ width: `${p.progressPercent}%` }}
                            ></div>
                          </div>
                          <span className="font-mono font-bold text-[11px] w-9 text-right">
                            {p.progressPercent}%
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className={`font-bold text-[10px] px-2.5 py-1 rounded-full ${
                            p.quizStatus === 'Lulus'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                              : p.quizStatus === 'Remidial'
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {p.quizStatus}
                        </span>
                      </td>
                      <td className="p-4 text-center font-mono text-slate-500 text-[11px]">
                        {p.lastActive}
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className={`font-bold text-[10px] px-2.5 py-1 rounded-full ${
                            p.progressPercent === 100
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                              : 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                          }`}
                        >
                          {p.progressPercent === 100 ? 'Selesai' : 'Aktif'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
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
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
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
                      `Laporan-Progres-${new Date().toISOString().slice(0, 10)}.html`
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
                title="Preview Dokumen Progres PDF"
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
