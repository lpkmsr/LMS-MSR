import React, { useState } from 'react';
import { Peserta, RoleType, User } from '../../types';
import {
  Building2,
  MapPin,
  ShoppingBag,
  Briefcase,
  FileSpreadsheet,
  Plus,
  Edit3,
  Trash2,
  Users,
  Search,
  CheckCircle2,
  Phone,
  Mail,
  ShieldCheck,
  Award,
  Clock
} from 'lucide-react';
import {
  exportCertifiedParticipantsPdf,
  mapPesertasToExportItems
} from '../../utils/participantPdfExport';
import { PesertaModal } from './PesertaModal';

interface MasterPesertaProps {
  pesertas: Peserta[];
  searchQuery: string;
  setPesertas?: React.Dispatch<React.SetStateAction<Peserta[]>>;
  activeRole?: RoleType;
  currentUser?: User | null;
}

export const MasterPeserta: React.FC<MasterPesertaProps> = ({
  pesertas,
  searchQuery,
  setPesertas,
  activeRole = 'admin',
  currentUser
}) => {
  const isAdminOrManager = activeRole === 'admin' || activeRole === 'manajer_pelatihan';
  const [selectedKategori, setSelectedKategori] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPeserta, setEditingPeserta] = useState<Peserta | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const filtered = pesertas.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.nip && p.nip.includes(searchQuery)) ||
      (p.nik && p.nik.includes(searchQuery)) ||
      p.skpd.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.kecamatan && p.kecamatan.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.jabatan && p.jabatan.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedKategori === 'all') return true;
    if (selectedKategori === 'UMKM') return p.kategoriPeserta === 'UMKM / Wirausaha';
    if (selectedKategori === 'ASN') return p.kategoriPeserta === 'ASN / PNS';
    if (selectedKategori === 'VOKASI') return p.kategoriPeserta === 'Pencari Kerja';
    if (selectedKategori === 'UMUM') return p.kategoriPeserta === 'Masyarakat Umum' || !p.kategoriPeserta;
    return true;
  });

  const handleExportPdf = () => {
    const items = mapPesertasToExportItems(filtered);
    exportCertifiedParticipantsPdf(items, {
      title: 'MASTER DATA PESERTA PELATIHAN & REKAP KELULUSAN',
      subtitle: `LPK Mandiri Sukses Reputasi — Total ${items.length} Peserta Terdata`,
      filterProgram: 'Semua Kategori (Masyarakat Umum, UMKM & ASN Pemkab)'
    });
    showToast(`Data ${items.length} peserta berhasil diekspor rapi ke format PDF!`);
  };

  const handleOpenAdd = () => {
    setEditingPeserta(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (peserta: Peserta) => {
    setEditingPeserta(peserta);
    setIsModalOpen(true);
  };

  const handleSavePeserta = (savedPeserta: Peserta) => {
    if (!setPesertas) return;

    if (editingPeserta) {
      setPesertas((prev) =>
        prev.map((p) => (p.id === savedPeserta.id ? savedPeserta : p))
      );
      showToast(`Data peserta "${savedPeserta.name}" berhasil diperbarui!`);
    } else {
      setPesertas((prev) => [savedPeserta, ...prev]);
      showToast(`Peserta baru "${savedPeserta.name}" berhasil didaftarkan ke LMS!`);
    }
  };

  const handleDeletePeserta = (id: string) => {
    if (!setPesertas) return;
    const target = pesertas.find((p) => p.id === id);
    if (!target) return;

    if (window.confirm(`Yakin ingin menghapus peserta "${target.name}" dari sistem LMS?`)) {
      setPesertas((prev) => prev.filter((p) => p.id !== id));
      showToast(`Peserta "${target.name}" telah dihapus.`);
    }
  };

  return (
    <div className="space-y-6">
      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 border border-amber-500/40 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fadeIn text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <Users className="w-3.5 h-3.5" /> Database Peserta Terpadu
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-mono">
              Total {pesertas.length} Peserta
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Master Data Peserta LMS (Masyarakat Umum, UMKM & ASN Pemkab)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pencatatan profil peserta diklat, riwayat Jam Pelajaran (JP), nomor identitas, dan status kelulusan kompetensi
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* TOMBOL TAMBAH PESERTA (KHUSUS MANAJER & ADMIN) */}
          {isAdminOrManager && (
            <button
              onClick={handleOpenAdd}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl transition shadow flex items-center gap-2 cursor-pointer shadow-amber-500/20"
              title="Tambah Peserta Baru ke Sistem LMS"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Peserta</span>
            </button>
          )}

          {/* EKSPOR PDF */}
          <button
            onClick={handleExportPdf}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition shadow flex items-center gap-2 cursor-pointer shadow-emerald-600/20"
            title="Ekspor Rekap Data Peserta ke Format PDF Resmi"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Ekspor PDF</span>
          </button>
        </div>
      </div>

      {/* QUICK CATEGORY FILTER PILLS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
        <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] shrink-0">
          Kategori:
        </span>
        {[
          { id: 'all', label: 'Semua Peserta', count: pesertas.length },
          { id: 'UMKM', label: 'UMKM & Wirausaha', count: pesertas.filter((p) => p.kategoriPeserta === 'UMKM / Wirausaha').length },
          { id: 'ASN', label: 'ASN / PNS Pemkab', count: pesertas.filter((p) => p.kategoriPeserta === 'ASN / PNS' || p.nip).length },
          { id: 'VOKASI', label: 'Pencari Kerja', count: pesertas.filter((p) => p.kategoriPeserta === 'Pencari Kerja').length },
          { id: 'UMUM', label: 'Masyarakat Umum', count: pesertas.filter((p) => p.kategoriPeserta === 'Masyarakat Umum' || (!p.kategoriPeserta && !p.nip)).length }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedKategori(item.id)}
            className={`px-3 py-1.5 rounded-xl font-bold shrink-0 transition flex items-center gap-1.5 cursor-pointer border ${
              selectedKategori === item.id
                ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-amber-500/50'
            }`}
          >
            <span>{item.label}</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                selectedKategori === item.id
                  ? 'bg-slate-950/20 text-slate-950 font-black'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
              }`}
            >
              {item.count}
            </span>
          </button>
        ))}
      </div>

      {/* TABLE CONTAINER */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Nama Peserta & Identitas</th>
                <th className="p-4">Kategori Peserta</th>
                <th className="p-4">Instansi / UMKM / Alamat</th>
                <th className="p-4">Jabatan / Profesi</th>
                <th className="p-4">Kecamatan</th>
                <th className="p-4">Jam Pelajaran (JP)</th>
                <th className="p-4">Status Kelas</th>
                {isAdminOrManager && <th className="p-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={isAdminOrManager ? 8 : 7} className="p-8 text-center text-slate-400 text-xs">
                    Tidak ditemukan peserta yang cocok dengan kriteria pencarian.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition">
                    <td className="p-4">
                      <div className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <span>{p.name}</span>
                        {p.status === 'Lulus' && (
                          <span className="p-0.5 rounded bg-emerald-500/10 text-emerald-500" title="Telah Lulus">
                            <CheckCircle2 className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      {p.nip ? (
                        <div className="text-[10px] text-blue-600 dark:text-blue-400 font-mono">
                          NIP. {p.nip}
                        </div>
                      ) : (
                        <div className="text-[10px] text-amber-600 dark:text-amber-400 font-mono">
                          NIK. {p.nik || '3211018899220001'}
                        </div>
                      )}
                      {p.phone && (
                        <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <Phone className="w-2.5 h-2.5 text-emerald-500" /> {p.phone}
                        </div>
                      )}
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1 font-bold text-[10px] px-2.5 py-1 rounded-full ${
                          p.kategoriPeserta === 'UMKM / Wirausaha'
                            ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                            : p.kategoriPeserta === 'Pencari Kerja'
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                            : 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                        }`}
                      >
                        {p.kategoriPeserta === 'UMKM / Wirausaha' && <ShoppingBag className="w-3 h-3" />}
                        {p.kategoriPeserta === 'Pencari Kerja' && <Briefcase className="w-3 h-3" />}
                        {p.kategoriPeserta === 'ASN / PNS' && <Building2 className="w-3 h-3" />}
                        <span>{p.kategoriPeserta || (p.nip ? 'ASN / PNS' : 'Masyarakat Umum')}</span>
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate max-w-[200px]">{p.skpd}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="truncate max-w-[160px] block">{p.jabatan}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                        <span>{p.kecamatan || 'Sumedang Kota'}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-extrabold text-blue-900 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-1 rounded-lg font-mono">
                        {p.totalJP} JP
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-[10px] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2.5 py-1 rounded-full whitespace-nowrap">
                        {p.completedCourses} Lulus · {p.activeCourses} Aktif
                      </span>
                    </td>

                    {/* KOLOM AKSI (KHUSUS MANAJER & ADMIN) */}
                    {isAdminOrManager && (
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(p)}
                            className="p-1.5 px-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 dark:text-blue-300 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer border border-blue-200/50"
                            title="Edit Data Peserta LMS"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDeletePeserta(p.id)}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:hover:bg-rose-900/60 dark:text-rose-300 rounded-xl text-xs font-bold transition flex items-center justify-center cursor-pointer border border-rose-200/50"
                            title="Hapus Peserta dari Database"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL TAMBAH & EDIT PESERTA */}
      <PesertaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSavePeserta}
        editingPeserta={editingPeserta}
      />
    </div>
  );
};
