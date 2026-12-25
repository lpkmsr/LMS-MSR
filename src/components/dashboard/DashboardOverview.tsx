import React, { useState } from 'react';
import {
  Users,
  BookOpen,
  GraduationCap,
  CreditCard,
  TrendingUp,
  Award,
  Calculator,
  PlayCircle,
  QrCode,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  FileText,
  Printer,
  CheckCircle2
} from 'lucide-react';
import { Kelas, Peserta, Instruktur, RoleType, User } from '../../types';
import { getUserEnrolledClasses } from '../../utils/enrollmentHelper';

interface DashboardOverviewProps {
  kelases: Kelas[];
  pesertas: Peserta[];
  instrukturs: Instruktur[];
  activeRole: RoleType;
  openModal: (modalId: string) => void;
  setActiveTab: (tab: any) => void;
  currentUser?: User | null;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  kelases,
  pesertas,
  instrukturs,
  activeRole,
  openModal,
  setActiveTab,
  currentUser
}) => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';
  const isExecutiveOrAdmin = activeRole === 'admin' || activeRole === 'executive';
  const displayedClasses = isParticipant
    ? getUserEnrolledClasses(kelases, currentUser, activeRole)
    : kelases.slice(0, 4);
  // ROTI Calculator local state
  const [rotiCost, setRotiCost] = useState<number>(37500000);
  const [rotiBenefit, setRotiBenefit] = useState<number>(175000000);
  const [rotiIsolation, setRotiIsolation] = useState<number>(45);

  const netBenefit = Math.max(0, rotiBenefit * (rotiIsolation / 100) - rotiCost);
  const rotiPercentage = rotiCost > 0 ? (netBenefit / rotiCost) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* WELCOME BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 text-white p-6 sm:p-8 border border-slate-800 shadow-xl">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> LPK MSR INDONESIA
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Dashboard LMS & Sistem Pelaporan Kompetensi Vokasi & ASN
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Mendukung Pengembangan UMKM Digital, Akselerasi SPBE, E-Audit Inspektorat, dan Standardisasi Instruktur BNSP Level 6.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {(activeRole === 'admin' || activeRole === 'instruktur' || activeRole === 'manajer_pelatihan') && (
              <button
                onClick={() => setActiveTab('monitoring-nilai')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-lg shadow-blue-600/20 flex items-center gap-2 cursor-pointer"
                title="Unduh Laporan Nilai & Progres Resmi PDF"
              >
                <Printer className="w-4 h-4 text-amber-300" /> Unduh Laporan PDF
              </button>
            )}
            <button
              onClick={() => openModal('presensi')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-lg shadow-emerald-600/20 flex items-center gap-2 cursor-pointer"
            >
              <Award className="w-4 h-4" /> Presensi Swafoto/GPS
            </button>
            <button
              onClick={() => openModal('cert')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl transition shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
            >
              <QrCode className="w-4 h-4" /> Validasi QR Sertifikat
            </button>
          </div>
        </div>
      </div>

      {/* METRIC STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Total Peserta */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Peserta LMS</span>
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-900 dark:text-blue-300">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
            {pesertas.length * 90}+ Peserta
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> UMKM, Vokasi & ASN Aktif
          </div>
        </div>

        {/* Stat 2: Kelas Pelatihan */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Kelas & Batch Aktif</span>
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-300">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
            {kelases.length} Program
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">KBLI Vokasi & Metodologi BNSP</div>
        </div>

        {/* Stat 3: Master Trainer */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Instruktur BNSP</span>
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
            {instrukturs.length} Master Trainer
          </div>
          <div className="text-[11px] text-amber-600 dark:text-amber-400 font-bold">
            Lead: M. Sanusi Rohendi (Level 6)
          </div>
        </div>

        {/* Stat 4: Revenue & SP2D */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Omset Transaksi SP2D</span>
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-300">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">Rp 207.9 M</div>
          <div className="text-[11px] text-emerald-600 font-semibold">100% e-Katalog Validated</div>
        </div>
      </div>

      {/* ROTI CALCULATOR & ACTIVE CLASSES ROW */}
      <div className={`grid grid-cols-1 ${isExecutiveOrAdmin ? 'lg:grid-cols-3' : 'lg:grid-cols-1'} gap-6`}>
        {/* ACTIVE CLASSES LIST */}
        <div className={`${isExecutiveOrAdmin ? 'lg:col-span-2' : 'w-full'} bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-5 shadow-sm`}>
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {isParticipant ? 'Kelas Pelatihan yang Anda Ikuti' : 'Kelas Pelatihan Berjalan (Real-time Progress)'}
                </h2>
                {isParticipant && (
                  <span className="text-[10px] font-extrabold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    {displayedClasses.length} Terdaftar
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isParticipant
                  ? 'Akses eksklusif Anda ke modul materi, jadwal Zoom, dan evaluasi CBT pada kelas yang diikuti'
                  : 'Monitoring peserta UMKM, Vokasi dan pemenuhan standar Jam Pelajaran (JP)'}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('pelatihan-kelas')}
              className="text-xs font-bold text-blue-900 dark:text-amber-400 hover:text-amber-600 flex items-center gap-1 transition cursor-pointer"
            >
              Lihat Semua <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-4">
            {displayedClasses.map((kls) => (
              <div
                key={kls.id}
                className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-500 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-2 py-0.5 rounded">
                        {kls.batch}
                      </span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{kls.kategoriName}</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">{kls.title}</h3>
                  </div>
                  <span
                    className={`self-start sm:self-center text-xs font-bold px-3 py-1 rounded-xl ${
                      kls.status === 'Berjalan'
                        ? 'bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300'
                        : kls.status === 'Selesai'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300'
                    }`}
                  >
                    {kls.status}
                  </span>
                </div>
                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span>Enrolled: {kls.enrolled}/{kls.quota} Peserta</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {Math.round((kls.enrolled / kls.quota) * 100)}% Kuota Terisi
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-900 via-amber-500 to-emerald-500 rounded-full"
                      style={{ width: `${(kls.enrolled / kls.quota) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between text-xs pt-2 border-t border-slate-200/60 dark:border-slate-800 text-slate-500 dark:text-slate-400 gap-2">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-amber-500" />
                    <span>
                      Instruktur: <strong className="text-slate-800 dark:text-slate-200">{kls.instrukturName}</strong>
                    </span>
                  </div>
                  <div className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                    {kls.jpTotal} JP · {kls.price === 0 ? 'GRATIS' : `Rp ${kls.price.toLocaleString('id-ID')}`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT 1 COL: ROTI CALCULATOR (Hanya untuk Eksekutif & Admin) */}
        {isExecutiveOrAdmin && (
          <div className="bg-slate-950 text-white rounded-3xl p-6 space-y-5 shadow-2xl border border-slate-800 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Kalkulator ROTI Real-time</h3>
                    <p className="text-[10px] text-slate-400">Model Level 6 Master Trainer MSR</p>
                  </div>
                </div>
                <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase font-mono">
                  BNSP L6
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Hitung Return on Training Investment (ROTI) untuk menguji efisiensi ekonomi dan manfaat finansial murni pelatihan.
              </p>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 text-[10px] font-semibold mb-1">
                    1. Total Biaya Investasi Pelatihan (Rp):
                  </label>
                  <input
                    type="number"
                    value={rotiCost}
                    onChange={(e) => setRotiCost(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-900 border border-slate-800 text-amber-400 px-3 py-2 rounded-xl font-mono text-xs focus:ring-1 focus:ring-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] font-semibold mb-1">
                    2. Estimasi Manfaat Finansial Efisiensi (Rp):
                  </label>
                  <input
                    type="number"
                    value={rotiBenefit}
                    onChange={(e) => setRotiBenefit(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-900 border border-slate-800 text-emerald-400 px-3 py-2 rounded-xl font-mono text-xs focus:ring-1 focus:ring-amber-500 outline-none"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold mb-1">
                    <span>3. Isolation Effect (Dampak Murni Pelatihan):</span>
                    <span className="text-amber-400 font-bold">{rotiIsolation}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={rotiIsolation}
                    onChange={(e) => setRotiIsolation(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
            {/* CALCULATED RESULT BOX */}
            <div className="bg-slate-900 p-4 rounded-2xl border border-amber-500/30 space-y-2 mt-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-slate-400">Net Financial Benefit</span>
                <span className="text-sm font-extrabold text-emerald-400 font-mono">
                  Rp {netBenefit.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                <span className="text-xs font-bold text-white">Nilai ROTI (%)</span>
                <span className="text-2xl font-black text-amber-400 font-mono">
                  +{rotiPercentage.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* QUICK SKPD DISTRIBUTION & RECENT AUDIT ACTIVITIES */}
      <div className={`grid grid-cols-1 ${isExecutiveOrAdmin ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-6`}>
        {/* DISTRIBUSI PESERTA PER SEKTOR (Hanya untuk Eksekutif & Admin) */}
        {isExecutiveOrAdmin && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Distribusi Peserta per Sektor
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 font-medium mb-1">
                  <span>Pelaku UMKM & Wirausaha Kreatif</span>
                  <span className="font-bold text-slate-900 dark:text-white">120 Pelaku Usaha (95% Tuntas)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 font-medium mb-1">
                  <span>Alumni SMK / Pencari Kerja Vokasi</span>
                  <span className="font-bold text-slate-900 dark:text-white">85 Peserta (90% Tuntas)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 font-medium mb-1">
                  <span>Aparatur Sipil Negara (ASN) Pemkab</span>
                  <span className="font-bold text-slate-900 dark:text-white">145 ASN (98% Tuntas)</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '98%' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            <PlayCircle className="w-4 h-4 text-amber-500" /> Akses Cepat Simulasi CBT & Modul
          </h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <button
              onClick={() => openModal('cbt')}
              className="p-3 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-950/70 border border-amber-200 dark:border-amber-800 rounded-2xl text-left space-y-1 transition cursor-pointer"
            >
              <div className="font-bold text-slate-900 dark:text-white">Simulasi CBT Post-Test</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                Uji Kompetensi & Auto-Sertifikasi
              </div>
            </button>
            <button
              onClick={() => openModal('video')}
              className="p-3 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-950/70 border border-blue-200 dark:border-blue-800 rounded-2xl text-left space-y-1 transition cursor-pointer"
            >
              <div className="font-bold text-slate-900 dark:text-white">Putar Video HLS Stream</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                M. Sanusi Rohendi Master Trainer
              </div>
            </button>
            <button
              onClick={() => setActiveTab('monitoring-nilai')}
              className="p-3 bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-950/70 border border-purple-200 dark:border-purple-800 rounded-2xl text-left space-y-1 transition cursor-pointer"
            >
              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Printer className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                Laporan Nilai (PDF)
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                Cetak & Unduh Rekap Nilai Resmi
              </div>
            </button>
            <button
              onClick={() => setActiveTab('monitoring-progress')}
              className="p-3 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-left space-y-1 transition cursor-pointer"
            >
              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                Laporan Progres (PDF)
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                Monitoring Ketuntasan Modul Ajar
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
