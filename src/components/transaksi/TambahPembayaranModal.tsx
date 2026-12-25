import React, { useState } from 'react';
import { Pembayaran, Kelas } from '../../types';
import { X, Plus, CreditCard, Building2, Layers, Check } from 'lucide-react';

interface TambahPembayaranModalProps {
  isOpen: boolean;
  onClose: () => void;
  kelases: Kelas[];
  onAddPembayaran: (newP: Pembayaran) => void;
  defaultKelasId?: string;
}

export const TambahPembayaranModal: React.FC<TambahPembayaranModalProps> = ({
  isOpen,
  onClose,
  kelases,
  onAddPembayaran,
  defaultKelasId
}) => {
  const [selectedKelasId, setSelectedKelasId] = useState<string>(defaultKelasId || (kelases[0]?.id || ''));
  const [pesertaOrInstansi, setPesertaOrInstansi] = useState('');
  const [amount, setAmount] = useState<number>(350000);
  const [paymentMethod, setPaymentMethod] = useState<Pembayaran['paymentMethod']>('QRIS');
  const [status, setStatus] = useState<Pembayaran['status']>('Lunas');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  React.useEffect(() => {
    if (defaultKelasId) {
      setSelectedKelasId(defaultKelasId);
      const k = kelases.find((item) => item.id === defaultKelasId);
      if (k) setAmount(k.price || 350000);
    }
  }, [defaultKelasId, kelases]);

  if (!isOpen) return null;

  const handleKelasChange = (kId: string) => {
    setSelectedKelasId(kId);
    const k = kelases.find((item) => item.id === kId);
    if (k) {
      setAmount(k.price > 0 ? k.price : 350000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pesertaOrInstansi.trim()) {
      setErrorMsg('Nama Peserta atau Instansi wajib diisi');
      return;
    }

    const targetK = kelases.find((k) => k.id === selectedKelasId);
    const kelasTitle = targetK ? `${targetK.title} (${targetK.batch})` : 'Pelatihan LMS LPK MSR';

    const newPayment: Pembayaran = {
      id: `TRX-${Date.now().toString().slice(-4)}`,
      invoiceNumber: `INV/MSR/2026/08/${Math.floor(100 + Math.random() * 900)}`,
      pesertaOrInstansi: pesertaOrInstansi.trim(),
      kelasTitle,
      amount: Number(amount) || 350000,
      paymentMethod,
      date: new Date().toISOString().split('T')[0],
      status
    };

    onAddPembayaran(newPayment);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden my-6">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Catat Transaksi Pembayaran / SP2D
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pencatatan realisasi dana pelatihan peserta atau pembiayaan APBD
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

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {errorMsg && (
            <div className="p-3 bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 font-bold rounded-xl">
              {errorMsg}
            </div>
          )}

          {/* PILIH KELAS PELATIHAN */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Program Pelatihan Terkait:
            </label>
            <select
              value={selectedKelasId}
              onChange={(e) => handleKelasChange(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold"
            >
              {kelases.map((k) => (
                <option key={k.id} value={k.id}>
                  [{k.batch}] {k.title.slice(0, 50)}... (Rp {k.price.toLocaleString('id-ID')})
                </option>
              ))}
            </select>
          </div>

          {/* PESERTA OR INSTANSI */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nama Peserta / Instansi Penyetor:
            </label>
            <input
              type="text"
              placeholder="Contoh: Budi Santoso / BKPSDM Kab. Sumedang"
              value={pesertaOrInstansi}
              onChange={(e) => setPesertaOrInstansi(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold"
              required
            />
          </div>

          {/* NOMINAL & METODE BAYAR */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nominal (Rp):
              </label>
              <input
                type="number"
                min="0"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value) || 0)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-mono font-bold"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Metode Pembayaran:
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold"
              >
                <option value="QRIS">QRIS</option>
                <option value="Transfer Bank BDG">Transfer Bank BDG / BJB</option>
                <option value="e-Katalog SP2D">e-Katalog SP2D</option>
                <option value="E-Wallet">E-Wallet</option>
              </select>
            </div>
          </div>

          {/* STATUS */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Status Transaksi:
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold"
            >
              <option value="Lunas">Lunas (Langsung Terverifikasi & Terbit Kuitansi)</option>
              <option value="Menunggu Konfirmasi">Menunggu Konfirmasi / Pending</option>
            </select>
          </div>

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
              <span>Simpan Transaksi</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
