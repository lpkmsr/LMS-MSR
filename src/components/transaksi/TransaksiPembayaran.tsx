import React, { useState, useMemo } from 'react';
import { Pembayaran, Kelas, User, RoleType, AuditLog } from '../../types';
import {
  CreditCard,
  CheckCircle2,
  Clock,
  Printer,
  QrCode,
  FileText,
  Plus,
  Layers,
  Search,
  Filter,
  Building2,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { getUserEnrolledClasses, getUserEnrolledClassTitles } from '../../utils/enrollmentHelper';
import { KuitansiModal } from './KuitansiModal';
import { BayarSp2dModal } from './BayarSp2dModal';
import { TambahPembayaranModal } from './TambahPembayaranModal';

interface TransaksiPembayaranProps {
  pembayarans: Pembayaran[];
  setPembayarans?: React.Dispatch<React.SetStateAction<Pembayaran[]>>;
  kelases?: Kelas[];
  currentUser?: User | null;
  activeRole?: RoleType;
  onNavigateTab?: (tab: string, classId?: string) => void;
  onAddAuditLog?: (log: Omit<AuditLog, 'id' | 'timestamp'>) => void;
}

export const TransaksiPembayaran: React.FC<TransaksiPembayaranProps> = ({
  pembayarans,
  setPembayarans,
  kelases = [],
  currentUser,
  activeRole = 'admin',
  onNavigateTab,
  onAddAuditLog
}) => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';
  const isAdminOrManager = activeRole === 'admin' || activeRole === 'manajer_pelatihan';

  // State: Filter Pelatihan Terpilih
  const [selectedKelasFilter, setSelectedKelasFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals state
  const [activeKuitansi, setActiveKuitansi] = useState<Pembayaran | null>(null);
  const [activeBayarSp2d, setActiveBayarSp2d] = useState<Pembayaran | null>(null);
  const [isTambahOpen, setIsTambahOpen] = useState<boolean>(false);
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 4000);
  };

  // Kelas yang diikuti peserta
  const enrolledClasses = useMemo(() => {
    if (!isParticipant) return kelases;
    return getUserEnrolledClasses(kelases, currentUser, activeRole);
  }, [kelases, currentUser, activeRole, isParticipant]);

  const enrolledTitles = useMemo(() => {
    if (!isParticipant) return [];
    return getUserEnrolledClassTitles(kelases, currentUser, activeRole);
  }, [kelases, currentUser, activeRole, isParticipant]);

  // Data transaksi yang disesuaikan dengan akun pelatihan yang diikuti
  const displayedPembayarans = useMemo(() => {
    let list = [...pembayarans];

    // Jika peserta, sesuaikan isi dengan pelatihan yang diikuti atau nama peserta
    if (isParticipant) {
      if (enrolledTitles.length > 0) {
        list = list.filter((p) => {
          const matchUser = currentUser?.name && p.pesertaOrInstansi.toLowerCase().includes(currentUser.name.toLowerCase());
          const matchTitle = enrolledTitles.some((t) =>
            p.kelasTitle.toLowerCase().includes(t.toLowerCase()) ||
            t.toLowerCase().includes(p.kelasTitle.toLowerCase())
          );
          return matchUser || matchTitle;
        });
      }

      // Pastikan setiap kelas yang diikuti peserta memiliki data pembayaran/tagihan
      enrolledClasses.forEach((k) => {
        const hasExisting = list.some((p) =>
          p.kelasTitle.toLowerCase().includes(k.title.toLowerCase()) ||
          k.title.toLowerCase().includes(p.kelasTitle.toLowerCase())
        );
        if (!hasExisting) {
          list.push({
            id: `TRX-${k.id}-${currentUser?.id || 'PST'}`,
            invoiceNumber: `INV/MSR/2026/08/${k.code.replace(/[^0-9]/g, '') || '100'}`,
            pesertaOrInstansi: currentUser?.name || 'Peserta Terdaftar LMS',
            kelasTitle: `${k.title} (${k.batch})`,
            amount: k.price > 0 ? k.price : 350000,
            paymentMethod: k.price > 1000000 ? 'e-Katalog SP2D' : 'QRIS',
            date: k.startDate || '2026-08-01',
            status: k.status === 'Selesai' ? 'Lunas' : 'Menunggu Konfirmasi'
          });
        }
      });
    }

    // Filter berdasarkan pelatihan yang dipilih
    if (selectedKelasFilter !== 'all') {
      const targetK = kelases.find((k) => k.id === selectedKelasFilter);
      if (targetK) {
        const tTitle = targetK.title.toLowerCase();
        list = list.filter((p) =>
          p.kelasTitle.toLowerCase().includes(tTitle) ||
          tTitle.includes(p.kelasTitle.toLowerCase())
        );
      }
    }

    // Filter berdasarkan status
    if (selectedStatusFilter !== 'all') {
      list = list.filter((p) => p.status === selectedStatusFilter);
    }

    // Filter pencarian
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.invoiceNumber.toLowerCase().includes(q) ||
          p.pesertaOrInstansi.toLowerCase().includes(q) ||
          p.kelasTitle.toLowerCase().includes(q) ||
          p.paymentMethod.toLowerCase().includes(q)
      );
    }

    return list;
  }, [pembayarans, isParticipant, enrolledTitles, enrolledClasses, currentUser, selectedKelasFilter, selectedStatusFilter, searchQuery, kelases]);

  // Statistik Ringkas
  const totalNominal = useMemo(() => {
    return displayedPembayarans.reduce((acc, curr) => acc + curr.amount, 0);
  }, [displayedPembayarans]);

  const totalLunas = useMemo(() => {
    return displayedPembayarans.filter((p) => p.status === 'Lunas').length;
  }, [displayedPembayarans]);

  const totalPending = useMemo(() => {
    return displayedPembayarans.filter((p) => p.status === 'Menunggu Konfirmasi').length;
  }, [displayedPembayarans]);

  // Handlers untuk Aksi
  const handleOpenKuitansi = (p: Pembayaran) => {
    setActiveKuitansi(p);
  };

  const handleOpenBayarSp2d = (p: Pembayaran) => {
    setActiveBayarSp2d(p);
  };

  const handleConfirmLunas = (id: string, updatedData: Partial<Pembayaran>) => {
    const target = pembayarans.find((p) => p.id === id);
    if (setPembayarans) {
      setPembayarans((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item))
      );
    }
    onAddAuditLog?.({
      actorName: currentUser?.name || 'Dewi Anggraeni, S.E., M.Ak.',
      actorRole: activeRole,
      actorNip: currentUser?.nip || '198911142013012002',
      division: 'Divisi Keuangan LPK MSR',
      actionType: 'TRANSAKSI_KEUANGAN',
      targetEntity: `SP2D / Invoice ${target?.invoiceNumber || id} (${target?.pesertaOrInstansi || 'Instansi'})`,
      details: `Verifikasi pelunasan transaksi sebesar Rp ${(target?.amount || 0).toLocaleString('id-ID')} via ${target?.paymentMethod || 'SP2D'}. Status: LUNAS.`,
      status: 'SUCCESS'
    });
    showToast(`Transaksi berhasil dilunasi & diverifikasi! Kuitansi resmi siap diunduh.`);
  };

  const handleQuickApprove = (p: Pembayaran) => {
    if (setPembayarans) {
      setPembayarans((prev) =>
        prev.map((item) => (item.id === p.id ? { ...item, status: 'Lunas', date: new Date().toISOString().split('T')[0] } : item))
      );
    }
    onAddAuditLog?.({
      actorName: currentUser?.name || 'Dewi Anggraeni, S.E., M.Ak.',
      actorRole: activeRole,
      actorNip: currentUser?.nip || '198911142013012002',
      division: 'Divisi Keuangan LPK MSR',
      actionType: 'TRANSAKSI_KEUANGAN',
      targetEntity: `SP2D APBD: ${p.invoiceNumber} (${p.pesertaOrInstansi})`,
      details: `Otorisasi persetujuan cepat (Quick Approve) pembayaran ${p.kelasTitle} sebesar Rp ${p.amount.toLocaleString('id-ID')}. Status diubah ke Lunas.`,
      status: 'SUCCESS'
    });
    showToast(`SP2D ${p.invoiceNumber} berhasil diverifikasi Lunas!`);
  };

  const handleAddPembayaran = (newP: Pembayaran) => {
    if (setPembayarans) {
      setPembayarans((prev) => [newP, ...prev]);
    }
    onAddAuditLog?.({
      actorName: currentUser?.name || 'Dewi Anggraeni, S.E., M.Ak.',
      actorRole: activeRole,
      actorNip: currentUser?.nip || '198911142013012002',
      division: 'Divisi Keuangan LPK MSR',
      actionType: 'TRANSAKSI_KEUANGAN',
      targetEntity: `Invoice Baru: ${newP.invoiceNumber} (${newP.pesertaOrInstansi})`,
      details: `Pencatatan tagihan/transaksi pembayaran baru kelas ${newP.kelasTitle} senilai Rp ${newP.amount.toLocaleString('id-ID')} via ${newP.paymentMethod}.`,
      status: 'INFO'
    });
    showToast(`Transaksi pembayaran baru "${newP.invoiceNumber}" berhasil dicatat!`);
  };

  return (
    <div className="space-y-6">
      {/* TOAST NOTICE */}
      {toastNotice && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 border border-emerald-500/40 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fadeIn text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastNotice}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <CreditCard className="w-3.5 h-3.5" /> Keuangan & SP2D Terintegrasi
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-mono">
              e-Katalog LKPP & QRIS
            </span>
            {isParticipant && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono">
                Akun: {currentUser?.name}
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Transaksi Pembayaran & Realisasi SP2D e-Katalog
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isParticipant
              ? 'Pencatatan status biaya pendaftaran, kuitansi digital sah, dan konfirmasi pembayaran kelas pelatihan Anda'
              : 'Pencatatan realisasi keuangan, pembayaran instansi pemkab, invoice tagihan, dan QRIS UMKM'}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setIsTambahOpen(true)}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl transition shadow flex items-center gap-2 cursor-pointer shadow-amber-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>{isParticipant ? 'Bayar Pelatihan Baru' : 'Catat Transaksi Baru'}</span>
          </button>
        </div>
      </div>

      {/* STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Total Realisasi Transaksi</span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white font-mono">
            Rp {totalNominal.toLocaleString('id-ID')}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold">
            {displayedPembayarans.length} Dokumen Transaksi
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Transaksi Lunas & Valid</span>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white font-mono">
            {totalLunas} Lunas
          </div>
          <div className="text-[11px] text-slate-400">Kuitansi Resmi Terbit</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Menunggu Konfirmasi</span>
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono">
            {totalPending} Menunggu
          </div>
          <div className="text-[11px] text-amber-600">Siap Dilunasi via QRIS/SP2D</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Validasi e-Katalog / TTE</span>
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white font-mono">100% Sah</div>
          <div className="text-[11px] text-purple-600 font-semibold">Standar LPSE & APBD</div>
        </div>
      </div>

      {/* FILTER & SYNCHRONIZATION ROW */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              {isParticipant ? 'Pelatihan yang Anda Ikuti:' : 'Filter Berdasarkan Program Pelatihan:'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* DROPDOWN KELAS */}
            <select
              value={selectedKelasFilter}
              onChange={(e) => setSelectedKelasFilter(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
            >
              <option value="all">
                {isParticipant
                  ? `★ Seluruh Pelatihan Saya (${enrolledClasses.length} Kelas)`
                  : `★ Seluruh Pelatihan (${kelases.length} Kelas)`}
              </option>
              {enrolledClasses.map((k) => (
                <option key={k.id} value={k.id}>
                  [{k.batch}] {k.title.slice(0, 42)}...
                </option>
              ))}
            </select>

            {/* STATUS FILTER */}
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
            >
              <option value="all">Semua Status</option>
              <option value="Lunas">Hanya Lunas</option>
              <option value="Menunggu Konfirmasi">Menunggu Konfirmasi</option>
            </select>

            {/* SEARCH INPUT */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Cari invoice / peserta..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* TABLE TRANSAKSI DENGAN TOMBOL AKSI AKTIF */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">No. Invoice & Tanggal</th>
                <th className="p-4">Instansi / Peserta</th>
                <th className="p-4">Program Pelatihan</th>
                <th className="p-4">Metode Bayar</th>
                <th className="p-4">Total Nominal</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Tombol Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
              {displayedPembayarans.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400 text-xs">
                    Tidak ada transaksi pembayaran yang ditemukan untuk kriteria ini.
                  </td>
                </tr>
              ) : (
                displayedPembayarans.map((p) => {
                  const isLunas = p.status === 'Lunas';

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition">
                      <td className="p-4">
                        <div className="font-mono font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>{p.invoiceNumber}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{p.date}</span>
                        </div>
                      </td>

                      <td className="p-4 font-bold text-slate-900 dark:text-white">
                        <div className="flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate max-w-[200px]">{p.pesertaOrInstansi}</span>
                        </div>
                      </td>

                      <td className="p-4 text-slate-700 dark:text-slate-300">
                        <span className="font-semibold block truncate max-w-[240px]" title={p.kelasTitle}>
                          {p.kelasTitle}
                        </span>
                      </td>

                      <td className="p-4">
                        <span className="inline-flex items-center gap-1 font-bold text-blue-900 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-lg text-[10px]">
                          {p.paymentMethod}
                        </span>
                      </td>

                      <td className="p-4 font-mono font-black text-emerald-700 dark:text-emerald-400 text-sm">
                        Rp {p.amount.toLocaleString('id-ID')}
                      </td>

                      <td className="p-4">
                        <span
                          className={`font-black text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1 w-max ${
                            isLunas
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                          }`}
                        >
                          {isLunas ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <Clock className="w-3 h-3 text-amber-600" />}
                          <span>{p.status}</span>
                        </span>
                      </td>

                      {/* TOMBOL AKSI AKTIF */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {isLunas ? (
                            <button
                              onClick={() => handleOpenKuitansi(p)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-3 py-1.5 rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer shadow-sm shadow-emerald-600/20"
                              title="Buka & Cetak Kuitansi Resmi LPK MSR (Lunas)"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>Kuitansi</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleOpenBayarSp2d(p)}
                              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-3.5 py-1.5 rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer shadow-sm shadow-amber-500/20"
                              title="Bayar Sekarang via QRIS / Bank Transfer atau Konfirmasi Berkas SP2D"
                            >
                              <QrCode className="w-3.5 h-3.5" />
                              <span>Bayar / SP2D</span>
                            </button>
                          )}

                          {isAdminOrManager && !isLunas && (
                            <button
                              onClick={() => handleQuickApprove(p)}
                              className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-emerald-400 font-extrabold px-2.5 py-1.5 rounded-xl text-[11px] transition cursor-pointer border border-emerald-500/30"
                              title="Verifikasi SP2D Instan (Admin)"
                            >
                              Verifikasi
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL KUITANSI RESMI */}
      <KuitansiModal
        isOpen={Boolean(activeKuitansi)}
        onClose={() => setActiveKuitansi(null)}
        pembayaran={activeKuitansi}
      />

      {/* MODAL BAYAR & KONFIRMASI SP2D */}
      <BayarSp2dModal
        isOpen={Boolean(activeBayarSp2d)}
        onClose={() => setActiveBayarSp2d(null)}
        pembayaran={activeBayarSp2d}
        onConfirmLunas={handleConfirmLunas}
      />

      {/* MODAL TAMBAH PEMBAYARAN BARU */}
      <TambahPembayaranModal
        isOpen={isTambahOpen}
        onClose={() => setIsTambahOpen(false)}
        kelases={kelases}
        onAddPembayaran={handleAddPembayaran}
        defaultKelasId={selectedKelasFilter !== 'all' ? selectedKelasFilter : undefined}
      />
    </div>
  );
};
