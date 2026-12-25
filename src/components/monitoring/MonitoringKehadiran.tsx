import React, { useState, useMemo } from 'react';
import { KehadiranRecord, Kelas, User, RoleType } from '../../types';
import { Camera, MapPin, CheckSquare, Download, QrCode, CheckCircle2, ShieldCheck } from 'lucide-react';
import { filterKehadiransForUser } from '../../utils/enrollmentHelper';

interface MonitoringKehadiranProps {
  kehadirans: KehadiranRecord[];
  openModal: (modalId: string) => void;
  currentUser?: User | null;
  activeRole?: RoleType;
  kelases?: Kelas[];
}

export const MonitoringKehadiran: React.FC<MonitoringKehadiranProps> = ({
  kehadirans,
  openModal,
  currentUser,
  activeRole = 'admin',
  kelases = []
}) => {
  const isParticipant = activeRole === 'peserta' || activeRole === 'peserta_umum';
  const [filterMyRecordsOnly, setFilterMyRecordsOnly] = useState<boolean>(isParticipant);
  const [filterClass, setFilterClass] = useState('ALL');

  const myRecords = useMemo(() => {
    return filterKehadiransForUser(kehadirans, currentUser, activeRole);
  }, [kehadirans, currentUser, activeRole]);

  const baseRecords = isParticipant && filterMyRecordsOnly ? myRecords : kehadirans;

  const filtered = filterClass === 'ALL'
    ? baseRecords
    : baseRecords.filter((k) => k.kelasTitle.toLowerCase().includes(filterClass.toLowerCase()));

  const handleExportCSV = () => {
    const headers = 'ID,Nama Peserta,NIP/NIK,Kelas,Tanggal,Jam Masuk,Koordinat GPS,Lokasi,Status,JP\n';
    const rows = filtered
      .map(
        (k) =>
          `"${k.id}","${k.pesertaName}","${k.nip}","${k.kelasTitle}","${k.sessiDate}","${k.timeIn}","${k.gpsCoords}","${k.locationName}","${k.status}",${k.jpEarned}`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `rekap-presensi-lpkmsr-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Monitoring Kehadiran Presensi Digital (GPS & Swafoto)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Verifikasi lokasi fisik geofencing, deteksi wajah kamera, dan pencatatan Jam Pelajaran (JP) peserta
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs px-3.5 py-2.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={() => openModal('presensi')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <Camera className="w-4 h-4" /> Buka Kamera Presensi GPS
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700 dark:text-slate-300">Filter Program:</span>
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 font-semibold text-slate-800 dark:text-white"
          >
            <option value="ALL">Semua Kelas ({kehadirans.length})</option>
            <option value="Digital Marketing">Digital Marketing & UMKM</option>
            <option value="SPBE">SPBE & Digital Leadership</option>
            <option value="Audit">Audit Pengadaan Barang/Jasa</option>
          </select>
        </div>
        <div className="text-slate-500 dark:text-slate-400">
          Total Kehadiran Tervalidasi: <strong className="text-emerald-600">{filtered.length} Record</strong>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Swafoto & Nama Peserta</th>
                <th className="p-4">Kelas & Sesi Tanggal</th>
                <th className="p-4">Jam Masuk (WIB)</th>
                <th className="p-4">Geofencing GPS Coords</th>
                <th className="p-4">Metode & Status</th>
                <th className="p-4 text-right">JP Diperoleh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
              {filtered.map((k) => (
                <tr key={k.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={k.selfieUrl}
                        alt={k.pesertaName}
                        className="w-10 h-10 rounded-xl object-cover border-2 border-amber-400 shadow-sm shrink-0"
                      />
                      <div>
                        <div className="font-extrabold text-slate-900 dark:text-white">{k.pesertaName}</div>
                        <div className="text-[10px] text-amber-600 dark:text-amber-400 font-mono">
                          ID. {k.nip}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-slate-800 dark:text-slate-200">{k.kelasTitle}</div>
                    <div className="text-[10px] text-slate-400">{k.sessiDate}</div>
                  </td>
                  <td className="p-4 font-mono font-bold text-slate-900 dark:text-white">{k.timeIn}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-1 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{k.gpsCoords}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 truncate max-w-[200px]" title={k.locationName}>
                      {k.locationName}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <span
                        className={`font-extrabold text-[10px] px-2.5 py-0.5 rounded-full inline-block ${
                          k.status === 'Hadir Tepat Waktu'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                            : 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300'
                        }`}
                      >
                        {k.status}
                      </span>
                      <div className="text-[10px] text-slate-400 font-medium">
                        {k.verificationMethod || 'GPS & Swafoto Kamera'}
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <span className="font-extrabold text-blue-900 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-lg">
                      +{k.jpEarned} JP
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
