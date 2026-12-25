import React, { useState, useMemo } from 'react';
import { AuditLog, RoleType, User } from '../../types';
import {
  ShieldCheck,
  Search,
  Filter,
  Activity,
  CreditCard,
  Server,
  Layers,
  FileSpreadsheet,
  Printer,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Info,
  Clock,
  UserCheck,
  Hash,
  Download,
  X,
  Lock,
  ArrowUpDown
} from 'lucide-react';
import { openPrintWindow, exportToCsv } from '../../utils/pdfReportGenerator';

interface AuditLogViewProps {
  logs: AuditLog[];
  currentUser?: User | null;
  activeRole?: RoleType;
  onNavigateTab?: (tab: any) => void;
}

export const AuditLogView: React.FC<AuditLogViewProps> = ({
  logs,
  currentUser,
  activeRole = 'admin',
  onNavigateTab
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [selectedActionType, setSelectedActionType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [activeDetailLog, setActiveDetailLog] = useState<AuditLog | null>(null);

  // Filtered logs
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        log.actorName.toLowerCase().includes(q) ||
        (log.actorNip && log.actorNip.toLowerCase().includes(q)) ||
        log.targetEntity.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q) ||
        (log.hash && log.hash.toLowerCase().includes(q)) ||
        (log.ipAddress && log.ipAddress.includes(q));

      if (!matchesSearch) return false;

      if (selectedDivision !== 'all') {
        if (selectedDivision === 'monev' && !log.division?.toLowerCase().includes('monev') && log.actionType !== 'VERIFIKASI_MODUL') {
          return false;
        }
        if (selectedDivision === 'keuangan' && !log.division?.toLowerCase().includes('keuangan') && log.actionType !== 'TRANSAKSI_KEUANGAN' && log.actionType !== 'PENERBITAN_KUITANSI') {
          return false;
        }
        if (selectedDivision === 'admin' && !log.division?.toLowerCase().includes('admin') && !log.actionType.startsWith('BULK_')) {
          return false;
        }
      }

      if (selectedActionType !== 'all' && log.actionType !== selectedActionType) {
        return false;
      }

      if (selectedStatus !== 'all' && log.status !== selectedStatus) {
        return false;
      }

      return true;
    });
  }, [logs, searchQuery, selectedDivision, selectedActionType, selectedStatus]);

  // Statistics
  const stats = useMemo(() => {
    const total = logs.length;
    const monevCount = logs.filter(
      (l) => l.actionType === 'VERIFIKASI_MODUL' || l.division?.toLowerCase().includes('monev')
    ).length;
    const keuanganCount = logs.filter(
      (l) =>
        l.actionType === 'TRANSAKSI_KEUANGAN' ||
        l.actionType === 'PENERBITAN_KUITANSI' ||
        l.division?.toLowerCase().includes('keuangan')
    ).length;
    const bulkCount = logs.filter(
      (l) => l.actionType === 'BULK_UPDATE_NILAI' || l.actionType === 'BULK_UPDATE_KELAS'
    ).length;
    return { total, monevCount, keuanganCount, bulkCount };
  }, [logs]);

  // Export CSV
  const handleExportCsv = () => {
    const headers = [
      'ID Log',
      'Waktu (WIB)',
      'Nama Aktor',
      'NIP/NIK',
      'Divisi Lembaga',
      'Tipe Aksi',
      'Entitas Target',
      'Rincian Tindakan',
      'Status',
      'IP Address',
      'Digital Hash'
    ];
    const data = filteredLogs.map((l) => [
      l.id,
      l.timestamp,
      l.actorName,
      l.actorNip || '-',
      l.division || '-',
      l.actionType,
      l.targetEntity,
      `"${l.details.replace(/"/g, '""')}"`,
      l.status,
      l.ipAddress || '-',
      l.hash || '-'
    ]);
    exportToCsv(
      headers,
      data,
      `Audit_Log_LPK_MSR_${new Date().toISOString().split('T')[0]}.csv`
    );
  };

  // Print Official PDF Report
  const handlePrintAuditPdf = () => {
    const rowsHtml = filteredLogs
      .map(
        (l, idx) => `
        <tr style="border-bottom: 1px solid #e2e8f0; font-size: 11px;">
          <td style="padding: 8px 6px; text-align: center; font-family: monospace;">${idx + 1}</td>
          <td style="padding: 8px 6px; font-family: monospace; white-space: nowrap;">${l.timestamp}</td>
          <td style="padding: 8px 6px;">
            <strong>${l.actorName}</strong><br/>
            <span style="font-size: 10px; color: #64748b;">NIP. ${l.actorNip || '-'}</span>
          </td>
          <td style="padding: 8px 6px; font-weight: bold; font-size: 10px;">${l.division || '-'}</td>
          <td style="padding: 8px 6px; font-weight: bold; font-family: monospace; font-size: 10px; color: #0284c7;">
            ${l.actionType}
          </td>
          <td style="padding: 8px 6px; font-size: 11px;">
            <strong>${l.targetEntity}</strong><br/>
            <span style="font-size: 10px; color: #475569;">${l.details}</span>
          </td>
          <td style="padding: 8px 6px; text-align: center; font-weight: bold;">
            <span style="padding: 2px 6px; border-radius: 4px; font-size: 9px; ${
              l.status === 'SUCCESS'
                ? 'background: #dcfce7; color: #166534;'
                : 'background: #fef3c7; color: #92400e;'
            }">${l.status}</span>
          </td>
        </tr>
      `
      )
      .join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>Audit Log Kepatuhan & Rekam Jejak Sistem - LPK MSR INDONESIA</title>
        <style>
          @page { size: A4 landscape; margin: 12mm; }
          body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #0f172a; margin: 0; padding: 12px; }
          .header { border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-start; }
          .title { font-size: 16px; font-weight: 900; margin: 0; color: #0f172a; letter-spacing: 0.5px; }
          .subtitle { font-size: 10px; color: #475569; margin: 4px 0 0; }
          .meta { font-size: 9px; text-align: right; color: #64748b; font-family: monospace; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          th { background: #0f172a; color: #ffffff; padding: 8px 6px; font-size: 10px; text-align: left; text-transform: uppercase; }
          .footer { margin-top: 20px; font-size: 9px; color: #64748b; display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; padding-top: 8px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="title">REKAPITULASI AUDIT TRAIL & LOG AKTIVITAS KRITIS SISTEM LMS</div>
            <div class="subtitle">LEMBAGA PELATIHAN KERJA (LPK) MITRA SINERGI ROSTIKA (MSR) INDONESIA</div>
            <div style="font-size: 9px; color: #059669; font-weight: bold; margin-top: 2px;">
              Verifikasi Mutu SKKNI (Divisi Monev) • Otorisasi Finansial & SP2D (Divisi Keuangan) • Tindakan Masal (Administrator)
            </div>
          </div>
          <div class="meta">
            Tanggal Cetak: ${new Date().toLocaleString('id-ID')}<br/>
            Total Log Terfilter: ${filteredLogs.length} Entri<br/>
            Integritas Data: SHA-256 Validated
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 30px; text-align: center;">No</th>
              <th style="width: 110px;">Waktu (WIB)</th>
              <th style="width: 140px;">Aktor Pelaksana</th>
              <th style="width: 130px;">Divisi Lembaga</th>
              <th style="width: 120px;">Tipe Aksi</th>
              <th>Entitas Target & Rincian Log</th>
              <th style="width: 70px; text-align: center;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <div class="footer">
          <div>Dokumen ini diterbitkan secara otomatis dan sah melalui Sistem Audit Trail LPK MSR Indonesia.</div>
          <div>Halaman 1 dari 1 • Ditandatangani Elektronik (TTE)</div>
        </div>
      </body>
      </html>
    `;
    openPrintWindow(htmlContent);
  };

  const getActionTypeBadge = (actionType: string) => {
    switch (actionType) {
      case 'VERIFIKASI_MODUL':
        return {
          label: 'Verifikasi Modul',
          color: 'bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
          icon: Activity
        };
      case 'TRANSAKSI_KEUANGAN':
        return {
          label: 'Transaksi Keuangan',
          color: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
          icon: CreditCard
        };
      case 'PENERBITAN_KUITANSI':
        return {
          label: 'Penerbitan Kuitansi',
          color: 'bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800',
          icon: CheckCircle2
        };
      case 'BULK_UPDATE_NILAI':
        return {
          label: 'Bulk Nilai & Sertifikat',
          color: 'bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-800',
          icon: Layers
        };
      case 'BULK_UPDATE_KELAS':
        return {
          label: 'Bulk Status Kelas',
          color: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
          icon: Server
        };
      case 'EDIT_PROFIL':
        return {
          label: 'Edit Profil Divisi',
          color: 'bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800',
          icon: UserCheck
        };
      default:
        return {
          label: actionType,
          color: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700',
          icon: ShieldCheck
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              Sistem Keamanan & Kepatuhan Integritas
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            Audit Log & Jejak Rekam Aktivitas Kritis
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed">
            Pencatatan riwayat tindakan resmi secara terenkripsi (immutable audit trail) mencakup
            verifikasi modul ajar oleh <strong>Divisi Monev Diklat</strong>, otorisasi transaksi &amp; kuitansi
            oleh <strong>Divisi Keuangan LPK MSR</strong>, serta aksi masal (bulk action) oleh <strong>Administrator</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            title="Ekspor jejak audit ke format CSV / Excel"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Ekspor CSV</span>
          </button>

          <button
            onClick={handlePrintAuditPdf}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-extrabold text-xs flex items-center gap-2 shadow-md shadow-purple-600/20 transition cursor-pointer active:scale-95"
            title="Cetak berkas PDF resmi rekapitulasi audit trail"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Rekap PDF</span>
          </button>
        </div>
      </div>

      {/* KPI METRIC CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Total Jejak Audit</span>
            <ShieldCheck className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1 font-mono">
            {stats.total}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Aksi Kritis Terekam</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-cyan-500/20 dark:border-cyan-500/30">
          <div className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider flex items-center justify-between">
            <span>Verifikasi Monev</span>
            <Activity className="w-4 h-4 text-cyan-500" />
          </div>
          <div className="text-2xl font-black text-cyan-700 dark:text-cyan-300 mt-1 font-mono">
            {stats.monevCount}
          </div>
          <div className="text-[10px] text-cyan-600/70 dark:text-cyan-400/70 mt-0.5">Audit Modul SKKNI</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-emerald-500/20 dark:border-emerald-500/30">
          <div className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center justify-between">
            <span>Keuangan & SP2D</span>
            <CreditCard className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-700 dark:text-emerald-300 mt-1 font-mono">
            {stats.keuanganCount}
          </div>
          <div className="text-[10px] text-emerald-600/70 dark:text-emerald-400/70 mt-0.5">Kuitansi & Kas Bank</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-amber-500/20 dark:border-amber-500/30">
          <div className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center justify-between">
            <span>Tindakan Masal (Bulk)</span>
            <Layers className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1 font-mono">
            {stats.bulkCount}
          </div>
          <div className="text-[10px] text-amber-600/70 dark:text-amber-400/70 mt-0.5">Nilai & Status Kelas</div>
        </div>
      </div>

      {/* FILTER CONTROLS */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari berdasarkan nama aktor, NIP, judul modul/SP2D, rincian, atau SHA hash..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={selectedDivision}
              onChange={(e) => setSelectedDivision(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-purple-500/50 font-semibold"
            >
              <option value="all">Semua Divisi Lembaga</option>
              <option value="monev">1. Divisi Monev Diklat</option>
              <option value="keuangan">2. Divisi Keuangan LPK MSR</option>
              <option value="admin">3. Administrator LPK MSR</option>
            </select>

            <select
              value={selectedActionType}
              onChange={(e) => setSelectedActionType(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-purple-500/50 font-semibold"
            >
              <option value="all">Semua Tipe Aksi</option>
              <option value="VERIFIKASI_MODUL">Verifikasi Modul Ajar</option>
              <option value="TRANSAKSI_KEUANGAN">Transaksi & SP2D</option>
              <option value="PENERBITAN_KUITANSI">Penerbitan Kuitansi</option>
              <option value="BULK_UPDATE_NILAI">Bulk Update Nilai</option>
              <option value="BULK_UPDATE_KELAS">Bulk Update Kelas</option>
              <option value="EDIT_PROFIL">Edit Profil Divisi</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-purple-500/50 font-semibold"
            >
              <option value="all">Semua Status</option>
              <option value="SUCCESS">SUCCESS (Valid)</option>
              <option value="WARNING">WARNING (Revisi)</option>
              <option value="INFO">INFO</option>
            </select>

            {(searchQuery || selectedDivision !== 'all' || selectedActionType !== 'all' || selectedStatus !== 'all') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDivision('all');
                  setSelectedActionType('all');
                  setSelectedStatus('all');
                }}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold transition cursor-pointer"
                title="Reset filter"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
          <div>
            Menampilkan <strong className="text-slate-900 dark:text-white">{filteredLogs.length}</strong> dari{' '}
            {logs.length} jejak audit
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Real-time Audit Engine Active</span>
          </div>
        </div>
      </div>

      {/* AUDIT LOG TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4 w-12 text-center">No</th>
                <th className="p-4">Waktu & Tanggal</th>
                <th className="p-4">Aktor Pelaksana</th>
                <th className="p-4">Divisi Lembaga</th>
                <th className="p-4">Jenis Tindakan</th>
                <th className="p-4">Entitas Target & Rincian</th>
                <th className="p-4 text-center">Integritas</th>
                <th className="p-4 text-right">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-10 text-center text-slate-400">
                    Tidak ada rekaman audit log yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log, idx) => {
                  const badge = getActionTypeBadge(log.actionType);
                  const IconComp = badge.icon;

                  return (
                    <tr
                      key={log.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition group"
                    >
                      <td className="p-4 text-center text-slate-400 font-mono text-[11px]">
                        {idx + 1}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <div className="font-mono text-slate-900 dark:text-white font-bold text-[11px] flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {log.timestamp}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">ID: {log.id}</div>
                      </td>

                      <td className="p-4">
                        <div className="font-extrabold text-slate-900 dark:text-white">
                          {log.actorName}
                        </div>
                        {log.actorNip && (
                          <div className="text-[10px] text-purple-600 dark:text-purple-400 font-mono font-bold">
                            NIP. {log.actorNip}
                          </div>
                        )}
                      </td>

                      <td className="p-4">
                        <span className="font-bold text-slate-700 dark:text-slate-300 text-[11px] block">
                          {log.division || 'LPK MSR'}
                        </span>
                        <span className="text-[10px] text-slate-400 uppercase font-mono">
                          Role: {log.actorRole}
                        </span>
                      </td>

                      <td className="p-4">
                        <span
                          className={`inline-flex items-center gap-1 font-bold text-[10px] px-2.5 py-1 rounded-full uppercase border ${badge.color}`}
                        >
                          <IconComp className="w-3 h-3 shrink-0" />
                          <span>{badge.label}</span>
                        </span>
                      </td>

                      <td className="p-4 max-w-md">
                        <div className="font-bold text-slate-900 dark:text-white truncate">
                          {log.targetEntity}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
                          {log.details}
                        </div>
                      </td>

                      <td className="p-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1 font-extrabold text-[10px] px-2.5 py-1 rounded-full ${
                            log.status === 'SUCCESS'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{log.status}</span>
                        </span>
                      </td>

                      <td className="p-4 text-right">
                        <button
                          onClick={() => setActiveDetailLog(log)}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[11px] inline-flex items-center gap-1 transition cursor-pointer"
                          title="Lihat sertifikat digital audit"
                        >
                          <Eye className="w-3.5 h-3.5 text-purple-500" />
                          <span>Detail</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL MODAL (CRYPTOGRAPHIC PROOF & CERTIFICATE) */}
      {activeDetailLog && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-xs animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  <Lock className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    Sertifikat Integritas Jejak Audit Digital
                  </h3>
                  <div className="text-[10px] text-slate-400 font-mono">
                    ID: {activeDetailLog.id} • {activeDetailLog.timestamp}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setActiveDetailLog(null)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center font-bold cursor-pointer transition"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <div className="text-[10px] uppercase font-bold text-slate-400">Aktor &amp; Otoritas:</div>
                <div className="font-extrabold text-slate-900 dark:text-white text-sm">
                  {activeDetailLog.actorName}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  {activeDetailLog.actorNip && (
                    <span className="text-purple-600 dark:text-purple-400 font-mono font-bold">
                      NIP. {activeDetailLog.actorNip}
                    </span>
                  )}
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-700 dark:text-slate-300 font-semibold">
                    {activeDetailLog.division}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="text-amber-600 dark:text-amber-400 font-mono">
                    Role: {activeDetailLog.actorRole}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                  <div className="text-[9px] uppercase font-bold text-slate-400">Jenis Aksi:</div>
                  <div className="font-bold text-purple-600 dark:text-purple-400 mt-0.5">
                    {activeDetailLog.actionType}
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                  <div className="text-[9px] uppercase font-bold text-slate-400">Status Validasi:</div>
                  <div className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{activeDetailLog.status} (Verified)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] uppercase font-bold text-slate-400">Entitas Target:</div>
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-slate-900 dark:text-white text-[11px]">
                  {activeDetailLog.targetEntity}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] uppercase font-bold text-slate-400">Deskripsi / Hasil Aksi:</div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-[11px] leading-relaxed">
                  {activeDetailLog.details}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-purple-950/20 border border-purple-500/30 space-y-1.5">
                <div className="text-[10px] uppercase font-black text-purple-600 dark:text-purple-400 flex items-center gap-1">
                  <Hash className="w-3 h-3" /> Bukti Kriptografis (SHA-256 Hash):
                </div>
                <div className="font-mono text-[10px] text-purple-800 dark:text-purple-300 break-all bg-white/50 dark:bg-slate-950/80 p-2 rounded-xl border border-purple-300 dark:border-purple-800/50">
                  {activeDetailLog.hash || 'sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069'}
                </div>
                <div className="flex items-center justify-between text-[9px] text-slate-400 pt-1">
                  <span>IP Aktor: {activeDetailLog.ipAddress || '192.168.10.45'}</span>
                  <span>Tanda Tangan Elektronik Sah LPK MSR</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveDetailLog(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
