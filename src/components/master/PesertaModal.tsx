import React, { useState, useEffect } from 'react';
import { Peserta } from '../../types';
import { X, User, Building2, Briefcase, MapPin, Mail, Phone, Award, ShieldCheck, Check } from 'lucide-react';

interface PesertaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (peserta: Peserta) => void;
  editingPeserta?: Peserta | null;
}

export const PesertaModal: React.FC<PesertaModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingPeserta
}) => {
  const [formData, setFormData] = useState<Partial<Peserta>>({
    name: '',
    nip: '',
    nik: '',
    email: '',
    phone: '',
    skpd: '',
    jabatan: '',
    kategoriPeserta: 'UMKM / Wirausaha',
    kecamatan: 'Sumedang Kota',
    totalJP: 24,
    completedCourses: 0,
    activeCourses: 1,
    status: 'Aktif'
  });

  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (editingPeserta) {
      setFormData({
        ...editingPeserta,
        kategoriPeserta: editingPeserta.kategoriPeserta || (editingPeserta.nip ? 'ASN / PNS' : 'Masyarakat Umum'),
        kecamatan: editingPeserta.kecamatan || 'Sumedang Kota'
      });
    } else {
      setFormData({
        name: '',
        nip: '',
        nik: '321101' + Math.floor(1000000000 + Math.random() * 9000000000),
        email: '',
        phone: '0812' + Math.floor(10000000 + Math.random() * 90000000),
        skpd: '',
        jabatan: '',
        kategoriPeserta: 'UMKM / Wirausaha',
        kecamatan: 'Sumedang Kota',
        totalJP: 32,
        completedCourses: 0,
        activeCourses: 1,
        status: 'Aktif'
      });
    }
    setFormError(null);
  }, [editingPeserta, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) {
      setFormError('Nama lengkap peserta wajib diisi');
      return;
    }
    if (!formData.skpd?.trim()) {
      setFormError('Instansi / SKPD / Nama Usaha wajib diisi');
      return;
    }

    const payload: Peserta = {
      id: editingPeserta?.id || `PST-${Date.now().toString().slice(-4)}`,
      name: formData.name.trim(),
      nip: formData.kategoriPeserta === 'ASN / PNS' ? formData.nip?.trim() || '' : undefined,
      nik: formData.kategoriPeserta !== 'ASN / PNS' ? formData.nik?.trim() || '' : undefined,
      email: formData.email?.trim() || `${formData.name.toLowerCase().replace(/\s+/g, '.')}@gmail.com`,
      phone: formData.phone?.trim() || '081214700501',
      skpd: formData.skpd.trim(),
      jabatan: formData.jabatan?.trim() || (formData.kategoriPeserta === 'UMKM / Wirausaha' ? 'Pemilik Usaha / Owner' : 'Peserta Diklat'),
      kategoriPeserta: formData.kategoriPeserta,
      kecamatan: formData.kecamatan || 'Sumedang Kota',
      totalJP: Number(formData.totalJP) || 24,
      completedCourses: Number(formData.completedCourses) || 0,
      activeCourses: Number(formData.activeCourses) || 1,
      status: formData.status || 'Aktif'
    };

    onSave(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
        {/* HEADER */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {editingPeserta ? 'Edit Data Peserta LMS' : 'Tambah Peserta LMS Baru'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {editingPeserta ? 'Perbarui informasi identitas & keikutsertaan peserta diklat' : 'Daftarkan peserta baru untuk masyarakat umum, UMKM, atau ASN Pemkab'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {formError && (
            <div className="p-3 bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-bold rounded-xl flex items-center gap-2">
              <X className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {/* KATEGORI PESERTA */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Kategori Peserta Diklat <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {(['UMKM / Wirausaha', 'ASN / PNS', 'Pencari Kerja', 'Masyarakat Umum'] as const).map((kat) => (
                <button
                  type="button"
                  key={kat}
                  onClick={() => setFormData({ ...formData, kategoriPeserta: kat })}
                  className={`p-2.5 rounded-xl border font-bold text-center transition cursor-pointer ${
                    formData.kategoriPeserta === kat
                      ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-amber-500/40'
                  }`}
                >
                  {kat}
                </button>
              ))}
            </div>
          </div>

          {/* NAMA LENGKAP */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nama Lengkap Peserta (Gelar) <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Contoh: Budi Santoso, S.Kom / Hj. Siti Maryam"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
            </div>
          </div>

          {/* IDENTITAS (NIP / NIK) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {formData.kategoriPeserta === 'ASN / PNS' ? (
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nomor Induk Pegawai (NIP) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="198501012010011005"
                  value={formData.nip || ''}
                  onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nomor Induk Kependudukan (NIK) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="3211012508900003"
                  value={formData.nik || ''}
                  onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Kecamatan (Kab. Sumedang)
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Contoh: Sumedang Selatan / Jatinangor"
                  value={formData.kecamatan || ''}
                  onChange={(e) => setFormData({ ...formData, kecamatan: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
          </div>

          {/* INSTANSI / USAHA & JABATAN */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Instansi / Usaha / SKPD <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Contoh: BKPSDM / UMKM Tahu Geusan Ulun"
                  value={formData.skpd || ''}
                  onChange={(e) => setFormData({ ...formData, skpd: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Jabatan / Profesi
              </label>
              <div className="relative">
                <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Contoh: Pemilik UMKM / Pranata Komputer"
                  value={formData.jabatan || ''}
                  onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
          </div>

          {/* KONTAK: EMAIL & NO WHATSAPP */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Email Aktif Peserta
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="peserta@domain.com"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nomor WhatsApp / HP
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  placeholder="08123456789"
                  value={formData.phone || ''}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
          </div>

          {/* AKADEMIK: JP, KELAS LULUS & AKTIF */}
          <div className="grid grid-cols-3 gap-3 p-3.5 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                Total JP
              </label>
              <input
                type="number"
                min="0"
                value={formData.totalJP || 0}
                onChange={(e) => setFormData({ ...formData, totalJP: parseInt(e.target.value) || 0 })}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-900 dark:text-white font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                Kelas Lulus
              </label>
              <input
                type="number"
                min="0"
                value={formData.completedCourses || 0}
                onChange={(e) => setFormData({ ...formData, completedCourses: parseInt(e.target.value) || 0 })}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-900 dark:text-white font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                Kelas Aktif
              </label>
              <input
                type="number"
                min="0"
                value={formData.activeCourses || 0}
                onChange={(e) => setFormData({ ...formData, activeCourses: parseInt(e.target.value) || 0 })}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-900 dark:text-white font-mono font-bold"
              />
            </div>
          </div>

          {/* STATUS */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Status Peserta di LMS
            </label>
            <select
              value={formData.status || 'Aktif'}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-bold"
            >
              <option value="Aktif">Aktif (Sedang Mengikuti Pelatihan)</option>
              <option value="Lulus">Lulus (Telah Menyelesaikan Program)</option>
              <option value="Non-Aktif">Non-Aktif / Cuti</option>
            </select>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-slate-800 transition cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-extrabold bg-amber-500 hover:bg-amber-600 text-slate-950 transition shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{editingPeserta ? 'Simpan Perubahan' : 'Daftarkan Peserta'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
