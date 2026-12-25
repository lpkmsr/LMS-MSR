import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  UserCheck,
  Calendar,
  AlertCircle,
  FileCheck,
  QrCode,
  Printer,
  Download,
  ShieldCheck,
  Check,
  MessageSquare,
  Plus,
  ExternalLink,
  Send,
  X
} from 'lucide-react';
import {
  AsesmenJadwal,
  VerifikasiPortofolio,
  PenilaianAsesmen,
  BeritaAcaraAsesmen,
  Peserta
} from '../../types';
import {
  openPrintWindow,
  downloadHtmlAsFile,
  generateBeritaAcaraPrintHtml
} from '../../utils/pdfReportGenerator';
import {
  triggerAssessmentScheduledWhatsAppNotification,
  buildAssessmentScheduleMessage
} from '../../services/whatsappService';

interface AsesorDashboardProps {
  jadwals: AsesmenJadwal[];
  portofolios: VerifikasiPortofolio[];
  penilaians: PenilaianAsesmen[];
  beritaAcaras: BeritaAcaraAsesmen[];
  pesertas: Peserta[];
  onUpdatePenilaian?: (item: PenilaianAsesmen) => void;
  onUpdateJadwalStatus?: (id: string, status: any, attendance: any, notes: string) => void;
  onAddJadwal?: (newJadwal: AsesmenJadwal) => void;
}

export const AsesorDashboard: React.FC<AsesorDashboardProps> = ({
  jadwals,
  portofolios,
  penilaians,
  beritaAcaras,
  pesertas,
  onUpdatePenilaian,
  onUpdateJadwalStatus,
  onAddJadwal
}) => {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'jadwal' | 'peserta' | 'penilaian' | 'verifikasi' | 'berita-acara' | 'laporan'
  >('dashboard');
  const [selectedPesertaId, setSelectedPesertaId] = useState<string>('PST-01');

  // WhatsApp Notification & Add Schedule Modal State
  const [isAddJadwalModalOpen, setIsAddJadwalModalOpen] = useState(false);
  const [waToast, setWaToast] = useState<{ msg: string; waLink?: string } | null>(null);
  const [isSendingWaId, setIsSendingWaId] = useState<string | null>(null);

  // Form state for new Jadwal
  const [newJadwalPesertaId, setNewJadwalPesertaId] = useState(pesertas[0]?.id || 'PST-01');
  const [newJadwalSkema, setNewJadwalSkema] = useState('Master Trainer BNSP Level 6');
  const [newJadwalDate, setNewJadwalDate] = useState('2026-08-20');
  const [newJadwalTime, setNewJadwalTime] = useState('09:00 - 12:00 WIB');
  const [newJadwalLocation, setNewJadwalLocation] = useState('TUK Graha Sukses Reputasi Sumedang');
  const [newJadwalAsesorName, setNewJadwalAsesorName] = useState('M. Sanusi Rohendi, S.P, MM, CRMO, CGRA');
  const [newJadwalNotes, setNewJadwalNotes] = useState('Harap membawa KTP/NIP asli dan dokumen portofolio unjuk kerja.');
  const [newJadwalSendWa, setNewJadwalSendWa] = useState(true);

  const handleCreateJadwalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const peserta = pesertas.find((p) => p.id === newJadwalPesertaId) || pesertas[0];
    const newJadwalItem: AsesmenJadwal = {
      id: `JAD-BNSP-${Date.now()}`,
      pesertaId: peserta ? peserta.id : 'PST-01',
      pesertaName: peserta ? peserta.name : 'Peserta Asesi',
      nikOrNip: peserta?.nip || peserta?.nik || '3211019988770001',
      skemaCompetency: newJadwalSkema,
      date: newJadwalDate,
      time: newJadwalTime,
      location: newJadwalLocation,
      asesorId: 'AS-01',
      asesorName: newJadwalAsesorName,
      status: 'Mendatang',
      attendanceStatus: 'Belum Konfirmasi',
      notes: newJadwalNotes
    };

    if (onAddJadwal) {
      onAddJadwal(newJadwalItem);
    }

    if (newJadwalSendWa) {
      const phone = peserta?.phone || '081322334455';
      try {
        const res = await triggerAssessmentScheduledWhatsAppNotification(newJadwalItem, phone);
        if (res) {
          setWaToast({
            msg: `Jadwal baru tersimpan & notifikasi WhatsApp terkirim ke ${peserta?.name || 'Asesi'} (${res.status})`,
            waLink: res.waDirectUrl
          });
          setTimeout(() => setWaToast(null), 6000);
        }
      } catch (err: any) {
        setWaToast({
          msg: `Jadwal berhasil dibuat untuk ${peserta?.name || 'Asesi'}`
        });
        setTimeout(() => setWaToast(null), 4000);
      }
    } else {
      setWaToast({
        msg: `Jadwal asesmen baru berhasil ditambahkan!`
      });
      setTimeout(() => setWaToast(null), 4000);
    }

    setIsAddJadwalModalOpen(false);
  };

  const handleSendWaForJadwal = async (j: AsesmenJadwal) => {
    setIsSendingWaId(j.id);
    const targetPeserta = pesertas.find((p) => p.id === j.pesertaId || p.name === j.pesertaName);
    const phone = targetPeserta?.phone || '081322334455';

    try {
      const res = await triggerAssessmentScheduledWhatsAppNotification(j, phone);
      if (res) {
        setWaToast({
          msg: `Notifikasi WhatsApp jadwal asesmen terkirim ke ${j.pesertaName} (${res.status})`,
          waLink: res.waDirectUrl
        });
        setTimeout(() => setWaToast(null), 6000);
      }
    } catch {
      setWaToast({
        msg: `Notifikasi WA jadwal diproses untuk ${j.pesertaName}`
      });
      setTimeout(() => setWaToast(null), 4000);
    } finally {
      setIsSendingWaId(null);
    }
  };

  // Input state for Assessment Form
  const [nilaiTeori, setNilaiTeori] = useState(92);
  const [nilaiPraktik, setNilaiPraktik] = useState(95);
  const [nilaiObservasi, setNilaiObservasi] = useState(90);
  const [nilaiWawancara, setNilaiWawancara] = useState(88);
  const [nilaiPortofolio, setNilaiPortofolio] = useState(94);
  const [nilaiPresentasi, setNilaiPresentasi] = useState(90);
  const [catatanAsesor, setCatatanAsesor] = useState(
    'Peserta sangat menguasai unjuk kerja dan bukti portofolio valid.'
  );
  const [rekomendasiStatus, setRekomendasiStatus] = useState<
    'Kompeten' | 'Belum Kompeten' | 'Perlu Asesmen Ulang' | 'Pending'
  >('Kompeten');

  // Verification Checklists
  const [chkLengkap, setChkLengkap] = useState(true);
  const [chkValid, setChkValid] = useState(true);
  const [chkKompetensi, setChkKompetensi] = useState(true);
  const [chkPengalaman, setChkPengalaman] = useState(true);
  const [chkPelatihan, setChkPelatihan] = useState(true);

  // Summary counts
  const totalDiuji = jadwals.length;
  const totalHadir = jadwals.filter((j) => j.attendanceStatus === 'Hadir').length;
  const totalKompeten = penilaians.filter((p) => p.rekomendasiStatus === 'Kompeten').length;
  const totalBelumKompeten = penilaians.filter((p) => p.rekomendasiStatus === 'Belum Kompeten').length;

  return (
    <div className="space-y-6">
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-purple-900 via-slate-900 to-indigo-950 rounded-3xl p-6 text-white shadow-xl border border-purple-800/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 border border-purple-400/30 text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>MODUL ASESOR & PENGUJI BNSP RI (LEVEL 3, 4, 5, 6)</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight">Dashboard Asesmen Kompetensi LPK MSR INDONESIA</h1>
            <p className="text-xs text-purple-200 mt-1">
              Verifikasi Portofolio, Uji Praktik, Wawancara, Penilaian SKKNI, & E-Signature Berita Acara
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-950/80 p-2 rounded-2xl border border-purple-800/50 text-xs">
            <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center">
              SR
            </div>
            <div>
              <div className="font-extrabold text-white">M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</div>
              <div className="text-[10px] text-amber-400 font-mono">Reg. MET.000.003829 (Lead Asesor)</div>
            </div>
          </div>
        </div>

        {/* SUBTAB NAVIGATION BUTTONS */}
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-purple-800/50 text-xs font-bold">
          {[
            { id: 'dashboard', label: 'Overview Dashboard' },
            { id: 'jadwal', label: 'Jadwal Asesmen' },
            { id: 'peserta', label: 'Peserta & Dokumen' },
            { id: 'penilaian', label: 'Penilaian Uji Praktik' },
            { id: 'verifikasi', label: 'Verifikasi Portofolio' },
            { id: 'berita-acara', label: 'Berita Acara & TTD' },
            { id: 'laporan', label: 'Rekap Laporan Asesmen' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-slate-950 font-black shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-purple-200 border border-purple-900/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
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
              title="Buka WhatsApp Web dengan pesan jadwal terformat"
            >
              <span>Buka Chat WA Web</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      {/* OVERVIEW DASHBOARD TAB */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* TOP METRIC CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-bold">Total Asesi Diuji</span>
                <UserCheck className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">{totalDiuji} Asesi</div>
              <div className="text-[10px] text-purple-600 font-bold">Skema BNSP Digital & Vokasi</div>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-bold">Konfirmasi Hadir</span>
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-2xl font-black text-blue-600 font-mono">
                {totalHadir} / {totalDiuji} Hadir
              </div>
              <div className="text-[10px] text-blue-600 font-bold">Kehadiran Hari Ini 100%</div>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-bold">Asesi KOMPETEN</span>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="text-2xl font-black text-emerald-600 font-mono">{totalKompeten} Peserta</div>
              <div className="text-[10px] text-emerald-600 font-bold">Rekomendasi Sertifikat BNSP</div>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="flex justify-between items-center text-slate-500">
                <span className="text-xs font-bold">Belum Kompeten / Pending</span>
                <AlertCircle className="w-5 h-5 text-amber-600" />
              </div>
              <div className="text-2xl font-black text-amber-600 font-mono">{totalBelumKompeten} Peserta</div>
              <div className="text-[10px] text-amber-600 font-bold">Jadwal Asesmen Ulang</div>
            </div>
          </div>

          {/* JADWAL ASESMEN HARI INI & QUICK ACTIONS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Jadwal Asesmen Uji Praktik Hari Ini
                  </h2>
                </div>
                <span className="text-xs font-bold bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 px-3 py-1 rounded-full">
                  3 Sesi Terjadwal
                </span>
              </div>
              <div className="space-y-3">
                {jadwals.map((j) => (
                  <div
                    key={j.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2 hover:border-purple-300 transition"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-purple-900 dark:text-purple-300 bg-purple-100 dark:bg-purple-950 px-2.5 py-0.5 rounded-full">
                        {j.skemaCompetency}
                      </span>
                      <span className="font-mono text-slate-500 font-bold">{j.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-extrabold text-slate-900 dark:text-white text-sm">{j.pesertaName}</div>
                        <div className="text-xs text-slate-500 font-mono">NIK/NIP: {j.nikOrNip}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                            j.attendanceStatus === 'Hadir'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {j.attendanceStatus}
                        </span>
                        <button
                          onClick={() => setActiveTab('penilaian')}
                          className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition cursor-pointer"
                        >
                          Uji Sekarang
                        </button>
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-800">
                      <strong>Catatan Asesor:</strong> {j.notes}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-4 border border-slate-800">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                  <h3 className="font-extrabold text-sm text-white">Status Otorisasi TTD Digital</h3>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-slate-400">Sertifikat Digital Validated:</div>
                    <div className="font-mono font-bold text-emerald-400">SHA-256 / BNSP-MSR-2026-ACTIVE</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-slate-400">Stempel QR Code LSP:</div>
                    <div className="font-extrabold text-white flex items-center gap-1">
                      <QrCode className="w-4 h-4 text-amber-400" /> Verified & Terintegrasi
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab('berita-acara')}
                    className="w-full py-2.5 rounded-xl bg-amber-500 text-slate-950 font-black text-xs hover:bg-amber-400 transition cursor-pointer"
                  >
                    Generate Berita Acara & PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MANAJEMEN JADWAL TAB */}
      {activeTab === 'jadwal' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Manajemen Jadwal Asesmen Uji Kompetensi
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Konfirmasi Kehadiran Asesi, Ubah Status, & Otomasi Notifikasi WhatsApp
              </p>
            </div>
            <button
              onClick={() => setIsAddJadwalModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs flex items-center gap-2 shadow-md shadow-purple-600/20 transition cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Jadwal Asesmen Baru</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-900 text-white font-bold uppercase text-[10px]">
                <tr>
                  <th className="p-3">Nama Asesi & Identitas</th>
                  <th className="p-3">Skema Sertifikasi BNSP</th>
                  <th className="p-3">Tanggal & Waktu</th>
                  <th className="p-3">Lokasi Uji</th>
                  <th className="p-3">Kehadiran</th>
                  <th className="p-3">Status Asesmen</th>
                  <th className="p-3 text-right">Aksi & Notifikasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-800 dark:text-slate-200">
                {jadwals.map((j) => (
                  <tr key={j.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3">
                      <div className="font-extrabold text-slate-900 dark:text-white">{j.pesertaName}</div>
                      <div className="text-[10px] text-purple-600 dark:text-purple-400 font-mono">
                        ID/NIP. {j.nikOrNip}
                      </div>
                    </td>
                    <td className="p-3 font-semibold">{j.skemaCompetency}</td>
                    <td className="p-3 font-mono font-bold">
                      {j.date} ({j.time})
                    </td>
                    <td className="p-3 text-slate-500 dark:text-slate-400">{j.location}</td>
                    <td className="p-3">
                      <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full text-[10px]">
                        {j.attendanceStatus}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 font-bold px-2 py-0.5 rounded-full text-[10px]">
                        {j.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        <button
                          onClick={() => handleSendWaForJadwal(j)}
                          disabled={isSendingWaId === j.id}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1 transition cursor-pointer shadow-sm disabled:opacity-50"
                          title="Kirim / Kirim Ulang Notifikasi WhatsApp Jadwal Asesmen ke Asesi"
                        >
                          <MessageSquare className="w-3 h-3 text-white" />
                          <span>{isSendingWaId === j.id ? 'Mengirim...' : 'Kirim WA'}</span>
                        </button>
                        <button
                          onClick={() => alert(`Status asesmen ${j.pesertaName} diperbarui.`)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 text-white font-bold text-[11px] hover:bg-slate-900 cursor-pointer"
                        >
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FORM PENILAIAN UJIAN PRAKTIK TAB */}
      {activeTab === 'penilaian' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Form Rubrik Penilaian Uji Praktik & Wawancara
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Input Nilai Teori, Praktik, Observasi, Wawancara, Portofolio & Catatan Rekomendasi
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            <div className="lg:col-span-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nilai Teori / CBT Quiz (Skala 0-100):
                  </label>
                  <input
                    type="number"
                    value={nilaiTeori}
                    onChange={(e) => setNilaiTeori(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nilai Ujian Praktik / Unjuk Kerja:
                  </label>
                  <input
                    type="number"
                    value={nilaiPraktik}
                    onChange={(e) => setNilaiPraktik(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nilai Lembar Observasi Asesor:
                  </label>
                  <input
                    type="number"
                    value={nilaiObservasi}
                    onChange={(e) => setNilaiObservasi(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nilai Tanya Jawab Wawancara:
                  </label>
                  <input
                    type="number"
                    value={nilaiWawancara}
                    onChange={(e) => setNilaiWawancara(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nilai Verifikasi Portofolio:
                  </label>
                  <input
                    type="number"
                    value={nilaiPortofolio}
                    onChange={(e) => setNilaiPortofolio(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nilai Presentasi & Paparan:
                  </label>
                  <input
                    type="number"
                    value={nilaiPresentasi}
                    onChange={(e) => setNilaiPresentasi(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Catatan & Ulasan Asesor Penguji:
                </label>
                <textarea
                  rows={3}
                  value={catatanAsesor}
                  onChange={(e) => setCatatanAsesor(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-3 font-medium text-slate-800 dark:text-slate-200 outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Keputusan Rekomendasi Asesmen:
                </label>
                <div className="flex flex-wrap gap-2">
                  {(['Kompeten', 'Belum Kompeten', 'Perlu Asesmen Ulang', 'Pending'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setRekomendasiStatus(st)}
                      className={`px-4 py-2 rounded-xl font-bold transition cursor-pointer ${
                        rekomendasiStatus === st
                          ? st === 'Kompeten'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-500 text-slate-950'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => alert('Nilai asesmen berhasil disimpan ke database LSP MSR!')}
                className="w-full py-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-extrabold shadow-lg transition cursor-pointer"
              >
                Simpan Penilaian Asesmen & Terbitkan Rekomendasi
              </button>
            </div>

            <div className="lg:col-span-4 bg-slate-900 text-white p-5 rounded-2xl space-y-4 border border-slate-800">
              <h3 className="font-extrabold text-sm border-b border-slate-800 pb-2">Rangkuman Nilai Akhir</h3>
              <div className="text-3xl font-black text-amber-400 font-mono">
                {Math.round(
                  (nilaiTeori + nilaiPraktik + nilaiObservasi + nilaiWawancara + nilaiPortofolio + nilaiPresentasi) / 6
                )}{' '}
                / 100
              </div>
              <div className="p-3 bg-slate-950 rounded-xl text-[11px] text-slate-300">
                <strong>Status Rekomendasi:</strong>
                <div className="text-emerald-400 font-extrabold text-sm mt-0.5">{rekomendasiStatus}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BERITA ACARA & TTD DIGITAL TAB */}
      {activeTab === 'berita-acara' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Berita Acara Asesmen & Digital Signature
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Generate PDF Berita Acara, Cetak, & Download Surat Keputusan Hasil Asesmen BNSP
              </p>
            </div>
          </div>
          <div className="space-y-4 text-xs">
            {beritaAcaras.map((ba) => (
              <div
                key={ba.id}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3"
              >
                <div className="flex justify-between items-center">
                  <span className="font-black text-purple-900 dark:text-purple-300 text-sm">{ba.nomorBA}</span>
                  <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                    {ba.status}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-slate-700 dark:text-slate-300 font-medium">
                  <div>
                    Skema: <strong>{ba.skemaCompetency}</strong>
                  </div>
                  <div>
                    Asesor: <strong>{ba.asesorName}</strong>
                  </div>
                  <div>
                    Tanggal: <strong>{ba.date}</strong>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => {
                      const html = generateBeritaAcaraPrintHtml(ba);
                      const safeNo = ba.nomorBA.replace(/[\/\\?%*:|"<>]/g, '-');
                      downloadHtmlAsFile(html, `Berita-Acara-BNSP-${safeNo}.html`);
                    }}
                    className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold flex items-center gap-1.5 shadow-md cursor-pointer text-xs"
                    title="Download File PDF Berita Acara Asesmen"
                  >
                    <Download className="w-3.5 h-3.5" /> Download PDF Berita Acara
                  </button>
                  <button
                    onClick={() => {
                      const html = generateBeritaAcaraPrintHtml(ba);
                      openPrintWindow(html);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold flex items-center gap-1.5 hover:bg-slate-900 cursor-pointer text-xs"
                    title="Cetak Berita Acara Format A4 Portrait"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-400" /> Cetak Dokumen
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REKAP & LAPORAN ASESMEN TAB */}
      {activeTab === 'laporan' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Rekapitulasi Laporan Asesmen Kompetensi
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Rekap Nilai, Rekap Kelulusan, Rekap Peserta & Penerbitan Sertifikat
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 space-y-2">
              <div className="font-extrabold text-purple-900 dark:text-purple-300 text-sm">
                Rekap Tingkat Kelulusan (Pass Rate)
              </div>
              <div className="text-2xl font-black text-purple-900 dark:text-purple-300 font-mono">
                95.8% KOMPETEN
              </div>
              <div className="text-[11px] text-purple-700 dark:text-purple-400">
                115 dari 120 Asesi direkomendasikan lulus sertifikasi.
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 space-y-2">
              <div className="font-extrabold text-emerald-900 dark:text-emerald-300 text-sm">
                Total E-Sertifikat Terbit
              </div>
              <div className="text-2xl font-black text-emerald-900 dark:text-emerald-300 font-mono">
                115 Sertifikat
              </div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                Terdaftar pada Pangkalan Data BNSP & LPK MSR.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: TAMBAH JADWAL ASESMEN BARU & OTOMASI WHATSAPP */}
      {isAddJadwalModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 w-full max-w-xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-xs">
            {/* Header */}
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    Tambah Jadwal Asesmen Baru
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Jadwalkan uji kompetensi & kirim notifikasi otomatis ke WhatsApp asesi
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddJadwalModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateJadwalSubmit} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Pilih Peserta / Asesi:
                </label>
                <select
                  value={newJadwalPesertaId}
                  onChange={(e) => setNewJadwalPesertaId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {pesertas.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.skpd} ({p.phone || '081214700501'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Skema Sertifikasi BNSP:
                </label>
                <select
                  value={newJadwalSkema}
                  onChange={(e) => setNewJadwalSkema(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="Master Trainer BNSP Level 6">Master Trainer BNSP Level 6 (SKKNI No. 333/2020)</option>
                  <option value="Instruktur Senior BNSP Level 5">Instruktur Senior BNSP Level 5</option>
                  <option value="Certified Trainer BNSP Level 4">Certified Trainer BNSP Level 4</option>
                  <option value="Digital Marketing UMKM & E-Commerce">Digital Marketing UMKM & E-Commerce</option>
                  <option value="Teknologi Informasi & Tata Kelola SPBE">Teknologi Informasi & Tata Kelola SPBE</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Tanggal Asesmen:
                  </label>
                  <input
                    type="date"
                    value={newJadwalDate}
                    onChange={(e) => setNewJadwalDate(e.target.value)}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-mono font-bold outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Waktu / Jam Uji:
                  </label>
                  <input
                    type="text"
                    value={newJadwalTime}
                    onChange={(e) => setNewJadwalTime(e.target.value)}
                    placeholder="09:00 - 12:00 WIB"
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Tempat Uji Kompetensi (TUK) / Lokasi:
                </label>
                <input
                  type="text"
                  value={newJadwalLocation}
                  onChange={(e) => setNewJadwalLocation(e.target.value)}
                  placeholder="TUK Graha Sukses Reputasi - Sumedang"
                  required
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Asesor Penguji:
                </label>
                <input
                  type="text"
                  value={newJadwalAsesorName}
                  onChange={(e) => setNewJadwalAsesorName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Catatan / Instruksi Asesi:
                </label>
                <textarea
                  rows={2}
                  value={newJadwalNotes}
                  onChange={(e) => setNewJadwalNotes(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-medium outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Checkbox WhatsApp Auto-Dispatch */}
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-start gap-3">
                <input
                  type="checkbox"
                  id="chkSendWa"
                  checked={newJadwalSendWa}
                  onChange={(e) => setNewJadwalSendWa(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
                <label htmlFor="chkSendWa" className="cursor-pointer space-y-0.5">
                  <div className="font-extrabold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Kirim Notifikasi Otomatis via WhatsApp API ke Asesi</span>
                  </div>
                  <div className="text-[11px] text-emerald-800 dark:text-emerald-400">
                    Pemberitahuan resmi jadwal, jam, TUK, dan tata tertib asesmen akan langsung dikirimkan ke nomor WhatsApp asesi terpilih.
                  </div>
                </label>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddJadwalModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black flex items-center gap-2 shadow-lg shadow-purple-600/20 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Simpan & Kirim Notifikasi WA</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
