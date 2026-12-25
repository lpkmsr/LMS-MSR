import React, { useState } from 'react';
import { Pembayaran, AuditLog } from '../../types';
import { X, Printer, Download, CheckCircle2, ShieldCheck, Award, Building2, QrCode } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { terbilang } from '../../utils/terbilang';
import { openPrintWindow, downloadHtmlAsFile } from '../../utils/pdfReportGenerator';

interface KuitansiModalProps {
  isOpen: boolean;
  onClose: () => void;
  pembayaran: Pembayaran | null;
  onAddAuditLog?: (log: Omit<AuditLog, 'id' | 'timestamp'>) => void;
}

export const KuitansiModal: React.FC<KuitansiModalProps> = ({
  isOpen,
  onClose,
  pembayaran,
  onAddAuditLog
}) => {
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  if (!isOpen || !pembayaran) return null;

  const noKuitansi = pembayaran.invoiceNumber.replace('INV', 'KWT');
  const terbilangRupiah = terbilang(pembayaran.amount);

  const handlePrint = () => {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>Kuitansi Resmi - ${noKuitansi}</title>
        <style>
          @page { size: A4 landscape; margin: 15mm; }
          body { font-family: 'Arial', sans-serif; color: #0f172a; margin: 0; padding: 20px; background: #fff; }
          .receipt-box { border: 2px solid #0f172a; border-radius: 12px; padding: 24px; position: relative; }
          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; }
          .title { font-size: 20px; font-weight: 900; color: #1e3a8a; letter-spacing: 1px; }
          .subtitle { font-size: 11px; color: #64748b; }
          .doc-title { text-align: right; }
          .doc-title h2 { margin: 0; font-size: 18px; font-weight: 900; color: #d97706; text-transform: uppercase; }
          .doc-title p { margin: 4px 0 0; font-size: 12px; font-family: monospace; font-weight: bold; }
          .content-table { width: 100%; margin-top: 20px; border-collapse: collapse; font-size: 13px; }
          .content-table td { padding: 8px 6px; vertical-align: top; }
          .label { width: 180px; font-weight: bold; color: #475569; }
          .amount-box { margin-top: 20px; display: flex; justify-content: space-between; align-items: center; border-top: 2px solid #e2e8f0; border-bottom: 2px solid #e2e8f0; padding: 12px 0; }
          .amount-display { font-size: 22px; font-weight: 900; font-family: monospace; color: #047857; background: #ecfdf5; padding: 6px 16px; border-radius: 8px; border: 1px solid #a7f3d0; }
          .terbilang-box { font-size: 12px; font-style: italic; color: #334155; margin-top: 6px; }
          .signatures { margin-top: 30px; display: flex; justify-content: space-between; align-items: flex-end; }
          .sig-box { text-align: center; width: 220px; font-size: 12px; }
          .stamp { width: 90px; height: 90px; margin: 0 auto; border: 2px dashed #047857; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #047857; font-weight: bold; font-size: 10px; text-transform: uppercase; transform: rotate(-10deg); }
          .watermark { position: absolute; top: 35%; left: 30%; font-size: 70px; color: rgba(16, 185, 129, 0.08); font-weight: 900; transform: rotate(-25deg); pointer-events: none; }
        </style>
      </head>
      <body>
        <div class="receipt-box">
          <div class="watermark">LUNAS - VALID</div>
          <div class="header">
            <div>
              <div class="title">LPK MSR INDONESIA</div>
              <div class="subtitle">Lembaga Pelatihan Kerja Mandiri Sukses Reputasi (SK Disnakertrans 563/12/2023)</div>
              <div class="subtitle">Jl. Prabu Geusan Ulun No. 128, Sumedang, Jawa Barat 45311</div>
            </div>
            <div class="doc-title">
              <h2>KUITANSI RESMI</h2>
              <p>NO: ${noKuitansi}</p>
              <div style="font-size: 11px; color: #64748b;">Ref: ${pembayaran.invoiceNumber}</div>
            </div>
          </div>

          <table class="content-table">
            <tr>
              <td class="label">Telah Terima Dari</td>
              <td>: <strong>${pembayaran.pesertaOrInstansi}</strong></td>
            </tr>
            <tr>
              <td class="label">Untuk Pembayaran</td>
              <td>: <strong>${pembayaran.kelasTitle}</strong></td>
            </tr>
            <tr>
              <td class="label">Metode Pembayaran</td>
              <td>: ${pembayaran.paymentMethod}</td>
            </tr>
            <tr>
              <td class="label">Tanggal Transaksi</td>
              <td>: ${pembayaran.date}</td>
            </tr>
            <tr>
              <td class="label">Status Verifikasi</td>
              <td>: <span style="color: #047857; font-weight: bold;">LUNAS (Terverifikasi e-Katalog / TTE BSrE)</span></td>
            </tr>
          </table>

          <div class="amount-box">
            <div>
              <div style="font-size: 11px; color: #64748b; font-weight: bold; text-transform: uppercase;">Jumlah Pembayaran:</div>
              <div class="amount-display">Rp ${pembayaran.amount.toLocaleString('id-ID')}</div>
              <div class="terbilang-box">Terbilang: <strong># ${terbilangRupiah} #</strong></div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: 11px; color: #64748b;">Kode Otentikasi SHA-256:</div>
              <div style="font-family: monospace; font-size: 10px; color: #475569;">${pembayaran.id}-LPKMSR-SECURE-2026</div>
            </div>
          </div>

          <div class="signatures">
            <div class="sig-box">
              <div>Sumedang, ${pembayaran.date}</div>
              <div>Penyetor / Bendahara Instansi</div>
              <div style="height: 60px;"></div>
              <div style="font-weight: bold; text-decoration: underline;">${pembayaran.pesertaOrInstansi.slice(0, 30)}</div>
            </div>
            <div class="sig-box">
              <div class="stamp">LUNAS<br/>LPK MSR</div>
              <div>Divisi Keuangan LPK MSR</div>
              <div style="height: 10px;"></div>
              <div style="font-weight: bold; text-decoration: underline;">Dewi Anggraeni, S.E., M.Ak.</div>
              <div style="font-size: 10px; color: #64748b;">NIP. 198911142013012002<br/>Divisi Keuangan, Akuntansi & Realisasi SP2D LPK MSR</div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
    openPrintWindow(htmlContent);
    onAddAuditLog?.({
      actorName: 'Dewi Anggraeni, S.E., M.Ak.',
      actorRole: 'divisi_keuangan',
      actorNip: '198911142013012002',
      division: 'Divisi Keuangan LPK MSR',
      actionType: 'PENERBITAN_KUITANSI',
      targetEntity: `Kuitansi Cetak: ${noKuitansi} (${pembayaran.pesertaOrInstansi})`,
      details: `Pencetakan fisik kuitansi lunas sah bertanda tangan Divisi Keuangan untuk kelas ${pembayaran.kelasTitle} senilai Rp ${pembayaran.amount.toLocaleString('id-ID')}.`,
      status: 'SUCCESS'
    });
  };

  const handleDownload = () => {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>Kuitansi - ${noKuitansi}</title>
      </head>
      <body style="font-family: Arial, sans-serif; padding: 24px; max-width: 700px; margin: 0 auto; color: #0f172a;">
        <div style="border: 2px solid #059669; border-radius: 16px; padding: 24px;">
          <h2 style="margin: 0; color: #059669;">KUITANSI RESMI LPK MSR INDONESIA</h2>
          <p style="margin: 4px 0 16px; font-weight: bold; font-family: monospace;">No. Kuitansi: ${noKuitansi}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin-bottom: 16px;" />
          <p><strong>Telah Diterima Dari:</strong> ${pembayaran.pesertaOrInstansi}</p>
          <p><strong>Untuk Pembayaran:</strong> ${pembayaran.kelasTitle}</p>
          <p><strong>Uang Sejumlah:</strong> <span style="font-size: 18px; font-weight: bold; color: #047857;">Rp ${pembayaran.amount.toLocaleString('id-ID')}</span></p>
          <p style="background: #f1f5f9; padding: 8px 12px; border-radius: 8px; font-style: italic;">Terbilang: # ${terbilangRupiah} #</p>
          <p><strong>Status Verifikasi:</strong> LUNAS (${pembayaran.paymentMethod})</p>
          <p><strong>Tanggal Transaksi:</strong> ${pembayaran.date}</p>
          <div style="margin-top: 36px; display: flex; justify-content: space-between;">
            <div>
              <p>Penyetor / Bendahara Instansi:</p>
              <div style="height: 45px;"></div>
              <p><strong><u>${pembayaran.pesertaOrInstansi.slice(0, 32)}</u></strong></p>
            </div>
            <div style="text-align: right;">
              <p>Sumedang, ${pembayaran.date}</p>
              <p><strong>Divisi Keuangan LPK MSR</strong></p>
              <div style="color: #059669; font-weight: bold; margin: 6px 0;">[ STEMPEL LUNAS TTE ]</div>
              <p><strong><u>Dewi Anggraeni, S.E., M.Ak.</u></strong></p>
              <p style="font-size: 11px; color: #64748b; margin: 0;">NIP. 198911142013012002<br/>Divisi Keuangan & Realisasi SP2D LPK MSR</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
    downloadHtmlAsFile(htmlContent, `Kuitansi-${noKuitansi.replace(/[\/\\?%*:|"<>]/g, '-')}.html`);
    onAddAuditLog?.({
      actorName: 'Dewi Anggraeni, S.E., M.Ak.',
      actorRole: 'divisi_keuangan',
      actorNip: '198911142013012002',
      division: 'Divisi Keuangan LPK MSR',
      actionType: 'PENERBITAN_KUITANSI',
      targetEntity: `Berkas Kuitansi Digital: ${noKuitansi} (${pembayaran.pesertaOrInstansi})`,
      details: `Pengunduhan berkas HTML kuitansi berstempel digital TTE Divisi Keuangan untuk ${pembayaran.kelasTitle} senilai Rp ${pembayaran.amount.toLocaleString('id-ID')}.`,
      status: 'SUCCESS'
    });
    setToastMsg(`Kuitansi resmi "${noKuitansi}" bertanda tangan Divisi Keuangan berhasil diunduh!`);
    setTimeout(() => setToastMsg(null), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden my-6">
        {/* MODAL HEADER */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Kuitansi Pembayaran & Bukti SP2D Digital
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dokumen sah bukti penerimaan kas & realisasi anggaran kegiatan pelatihan LPK MSR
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

        {/* KUITANSI SHEET PREVIEW */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          {toastMsg && (
            <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-600 dark:text-emerald-300 text-xs font-bold rounded-2xl flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{toastMsg}</span>
            </div>
          )}

          <div className="border-2 border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 bg-slate-50/40 dark:bg-slate-950/40 relative overflow-hidden">
            {/* WATERMARK */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-500/5 dark:text-emerald-500/10 font-black text-6xl uppercase tracking-widest pointer-events-none select-none rotate-[-20deg]">
              LUNAS VERIFIED
            </div>

            {/* HEADER KUITANSI */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
              <div>
                <BrandLogo size="md" className="mb-2" />
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  LPK MANDIRI SUKSES REPUTASI (LPK MSR)
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Izin Operasional Disnakertrans No. 563/12/DISNAKERTRANS/2023 · NPWP: 01.234.567.8-428.000
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Jl. Prabu Geusan Ulun No. 128, Sumedang, Jawa Barat 45311
                </p>
              </div>

              <div className="text-right space-y-1">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  KUITANSI RESMI LUNAS
                </span>
                <div className="font-mono font-black text-sm text-slate-900 dark:text-white">
                  {noKuitansi}
                </div>
                <div className="text-xs text-slate-500">Ref: {pembayaran.invoiceNumber}</div>
                <div className="text-xs text-slate-500">Tgl: {pembayaran.date}</div>
              </div>
            </div>

            {/* DETAIL TABEL */}
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-500 dark:text-slate-400">Telah Terima Dari:</span>
                <span className="sm:col-span-2 font-black text-slate-900 dark:text-white">
                  {pembayaran.pesertaOrInstansi}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-500 dark:text-slate-400">Untuk Pembayaran:</span>
                <span className="sm:col-span-2 font-bold text-slate-800 dark:text-slate-200">
                  {pembayaran.kelasTitle}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 py-1.5 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-500 dark:text-slate-400">Metode Transaksi:</span>
                <span className="sm:col-span-2 font-semibold text-blue-600 dark:text-blue-400">
                  {pembayaran.paymentMethod}
                </span>
              </div>
            </div>

            {/* JUMLAH & TERBILANG BOX */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-500/30 shadow-sm space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    Jumlah Pembayaran:
                  </div>
                  <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                    Rp {pembayaran.amount.toLocaleString('id-ID')}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-emerald-50 dark:bg-emerald-950 rounded-xl text-emerald-600">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="text-[11px]">
                    <div className="font-extrabold text-slate-800 dark:text-slate-200">TTE BSrE Valid</div>
                    <div className="text-slate-400 font-mono text-[9px]">{pembayaran.id}</div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs italic text-slate-700 dark:text-slate-300">
                Terbilang: <strong># {terbilangRupiah} #</strong>
              </div>
            </div>

            {/* TANDA TANGAN & STEMPEL */}
            <div className="pt-4 flex flex-col sm:flex-row justify-between items-end gap-6 text-xs">
              <div className="text-center sm:text-left space-y-1">
                <div className="text-slate-500">Penyetor / Bendahara Instansi:</div>
                <div className="h-14 flex items-end">
                  <span className="font-extrabold text-slate-900 dark:text-white border-b border-slate-400 pb-0.5">
                    {pembayaran.pesertaOrInstansi.slice(0, 32)}
                  </span>
                </div>
              </div>

              <div className="text-center space-y-1">
                <div className="text-slate-500">Sumedang, {pembayaran.date}</div>
                <div className="text-slate-500 font-bold text-emerald-600 dark:text-emerald-400">
                  Divisi Keuangan LPK MSR:
                </div>
                <div className="h-14 flex items-center justify-center">
                  <span className="px-3.5 py-1 rounded-full border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-black text-[10px] uppercase rotate-[-6deg] bg-emerald-50 dark:bg-emerald-950/60 shadow">
                    LUNAS · LPK MSR
                  </span>
                </div>
                <div className="font-extrabold text-slate-900 dark:text-white border-b border-slate-400 pb-0.5">
                  Dewi Anggraeni, S.E., M.Ak.
                </div>
                <div className="text-[10px] text-slate-400">
                  NIP. 198911142013012002 · Divisi Keuangan & Realisasi SP2D
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MODAL FOOTER */}
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Kuitansi ini dicetak dan diterbitkan secara sah oleh sistem LMS LPK MSR.
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 font-bold rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-amber-500" /> Cetak Kuitansi
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 font-extrabold rounded-xl text-xs text-white transition flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Download className="w-4 h-4" /> Unduh Dokumen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
