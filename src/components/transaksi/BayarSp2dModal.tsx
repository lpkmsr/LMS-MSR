import React, { useState } from 'react';
import { Pembayaran } from '../../types';
import { X, QrCode, CreditCard, Building2, Check, Copy, CheckCircle2, AlertCircle } from 'lucide-react';

interface BayarSp2dModalProps {
  isOpen: boolean;
  onClose: () => void;
  pembayaran: Pembayaran | null;
  onConfirmLunas: (id: string, updatedData: Partial<Pembayaran>) => void;
}

export const BayarSp2dModal: React.FC<BayarSp2dModalProps> = ({
  isOpen,
  onClose,
  pembayaran,
  onConfirmLunas
}) => {
  const [activeMethod, setActiveMethod] = useState<'qris' | 'transfer' | 'sp2d'>('qris');
  const [sp2dNo, setSp2dNo] = useState<string>('');
  const [copiedAccount, setCopiedAccount] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  if (!isOpen || !pembayaran) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2500);
  };

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      let finalMethod: any = 'QRIS';
      if (activeMethod === 'transfer') finalMethod = 'Transfer Bank BDG';
      if (activeMethod === 'sp2d') finalMethod = 'e-Katalog SP2D';

      onConfirmLunas(pembayaran.id, {
        status: 'Lunas',
        paymentMethod: finalMethod,
        date: new Date().toISOString().split('T')[0]
      });
      setIsProcessing(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden my-6">
        {/* MODAL HEADER */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Pembayaran Pelatihan & Konfirmasi SP2D
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Selesaikan transaksi biaya pendaftaran atau verifikasi berkas SP2D Pemda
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

        {/* MODAL BODY */}
        <div className="p-6 space-y-5">
          {/* INVOICE SUMMARY CARD */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-amber-500">
                {pembayaran.invoiceNumber}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                {pembayaran.status}
              </span>
            </div>
            <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
              {pembayaran.kelasTitle}
            </h4>
            <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-800">
              <span className="text-xs text-slate-500">Total Nominal Pembayaran:</span>
              <span className="font-mono text-base font-black text-emerald-600 dark:text-emerald-400">
                Rp {pembayaran.amount.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          {/* METHOD SELECTION TABS */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Pilih Kanal Pembayaran / Verifikasi:
            </label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setActiveMethod('qris')}
                className={`p-2.5 rounded-xl border font-bold flex flex-col items-center gap-1 transition cursor-pointer ${
                  activeMethod === 'qris'
                    ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>QRIS Instan</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveMethod('transfer')}
                className={`p-2.5 rounded-xl border font-bold flex flex-col items-center gap-1 transition cursor-pointer ${
                  activeMethod === 'transfer'
                    ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Transfer Bank</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveMethod('sp2d')}
                className={`p-2.5 rounded-xl border font-bold flex flex-col items-center gap-1 transition cursor-pointer ${
                  activeMethod === 'sp2d'
                    ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>SP2D Pemkab</span>
              </button>
            </div>
          </div>

          {/* TAB 1: QRIS */}
          {activeMethod === 'qris' && (
            <div className="p-4 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <div className="w-44 h-44 mx-auto bg-white p-3 rounded-2xl shadow-md border border-slate-200 flex flex-col items-center justify-center">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=00020101021226670014ID.LINKAJA.WWW01189360001400000000005204581253033605802ID5917LPK+MSR+INDONESIA6008SUMEDANG62210517MSR-LMS-2026-PAY6304D1B9"
                  alt="QRIS LPK MSR INDONESIA"
                  className="w-36 h-36 object-contain"
                />
                <span className="text-[9px] font-black tracking-widest text-slate-700 mt-1 uppercase">
                  NMID: ID1020038891002
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Scan kode QRIS menggunakan GoPay, OVO, Dana, BCA Mobile, Livin' Mandiri, atau BJB Digi.
              </p>
            </div>
          )}

          {/* TAB 2: TRANSFER BANK */}
          {activeMethod === 'transfer' && (
            <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Rekening Resmi LPK:</span>
                <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Bank BJB / Mandiri Cabang Sumedang
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-[10px] text-slate-400">Nomor Rekening / Virtual Account:</div>
                  <div className="font-mono font-black text-base text-slate-900 dark:text-white">
                    130-00-9988776-1
                  </div>
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                    a.n. LPK MANDIRI SUKSES REPUTASI
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('130-00-9988776-1')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg font-bold flex items-center gap-1 cursor-pointer transition text-xs"
                >
                  {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedAccount ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: SP2D PEMKAB */}
          {activeMethod === 'sp2d' && (
            <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300">
                  Nomor Dokumen SP2D e-Katalog:
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 900/1244/SP2D-LS/BKPSDM/2026"
                  value={sp2dNo}
                  onChange={(e) => setSp2dNo(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Realisasi anggaran belanja langsung (LS) melalui e-Katalog LKPP / LPSE Sumedang telah terintegrasi dengan kode pengadaan LPK MSR.
              </div>
            </div>
          )}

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
              type="button"
              disabled={isProcessing}
              onClick={handleConfirm}
              className="px-5 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isProcessing ? 'Memproses...' : 'Konfirmasi Pelunasan Transaksi'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
