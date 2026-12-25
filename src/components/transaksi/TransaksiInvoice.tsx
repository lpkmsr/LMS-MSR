import React, { useState } from 'react';
import { Invoice } from '../../types';
import { Printer, Download, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import {
  openPrintWindow,
  downloadHtmlAsFile,
  generateInvoicePrintHtml
} from '../../utils/pdfReportGenerator';

interface TransaksiInvoiceProps {
  invoices: Invoice[];
}

export const TransaksiInvoice: React.FC<TransaksiInvoiceProps> = ({ invoices }) => {
  const [selectedInv, setSelectedInv] = useState<Invoice | null>(invoices[0] || null);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const handlePrint = () => {
    if (!selectedInv) return;
    const html = generateInvoicePrintHtml(selectedInv);
    openPrintWindow(html);
  };

  const handleDownloadPdf = () => {
    if (!selectedInv) return;
    const html = generateInvoicePrintHtml(selectedInv);
    const safeNum = selectedInv.invoiceNumber.replace(/[\/\\?%*:|"<>]/g, '-');
    const safeClient = selectedInv.clientName.replace(/\s+/g, '_');
    const filename = `Invoice-LPKMSR-${safeNum}-${safeClient}.html`;
    downloadHtmlAsFile(html, filename);
    setDownloadToast(`Berkas PDF Invoice "${selectedInv.invoiceNumber}" berhasil diunduh!`);
    setTimeout(() => setDownloadToast(null), 4000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Invoice & Rencana Anggaran Biaya (RAB)
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Penagihan resmi LPK MSR untuk kegiatan pengadaan pelatihan Pemkab Sumedang & Instansi
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* INVOICE LIST */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Pilih Dokumen Invoice:</h2>
          {invoices.map((inv) => (
            <div
              key={inv.id}
              onClick={() => setSelectedInv(inv)}
              className={`p-4 rounded-2xl border transition cursor-pointer space-y-2 ${
                selectedInv?.id === inv.id
                  ? 'bg-slate-900 text-white border-amber-500 shadow-md dark:bg-slate-800'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 text-slate-800 dark:text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-amber-500">{inv.invoiceNumber}</span>
                <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">
                  {inv.status}
                </span>
              </div>
              <h3 className="font-extrabold text-xs leading-snug">{inv.clientName}</h3>
              <div className="text-xs font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                Rp {inv.totalAmount.toLocaleString('id-ID')}
              </div>
            </div>
          ))}
        </div>

        {/* INVOICE DETAIL SHEET */}
        {selectedInv && (
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl print:p-0 print:shadow-none print:border-none">
            <div className="flex justify-between items-start border-b border-slate-200/80 dark:border-slate-800 pb-6">
              <div>
                <BrandLogo size="md" className="mb-2" />
                <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                  LPK MSR INDONESIA
                </h2>
                <div className="text-xs text-slate-500">Jl. Prabu Geusan Ulun No. 128, Sumedang</div>
                <div className="text-xs text-slate-500">NPWP: 01.234.567.8-428.000</div>
              </div>
              <div className="text-right space-y-1">
                <div className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase tracking-widest">
                  INVOICE TAGIHAN
                </div>
                <div className="text-sm font-mono font-extrabold text-slate-900 dark:text-white">
                  {selectedInv.invoiceNumber}
                </div>
                <div className="text-xs text-slate-500">Tgl Terbit: {selectedInv.issuedDate}</div>
                <div className="text-xs text-slate-500">Jatuh Tempo: {selectedInv.dueDate}</div>
              </div>
            </div>

            {/* Client Info */}
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700 text-xs space-y-1">
              <div className="text-slate-400 font-bold uppercase text-[10px]">Ditujukan Kepada:</div>
              <div className="font-extrabold text-slate-900 dark:text-white text-sm">{selectedInv.clientName}</div>
              <div className="text-slate-600 dark:text-slate-300 font-mono">
                NPWP / NIP Instansi: {selectedInv.clientNipOrNpwp}
              </div>
            </div>

            {/* Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900 text-white font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3">Uraian Kegiatan Pelatihan</th>
                    <th className="p-3">JP</th>
                    <th className="p-3">Qty Peserta</th>
                    <th className="p-3">Harga Satuan (Rp)</th>
                    <th className="p-3 text-right">Subtotal (Rp)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-800 dark:text-slate-200">
                  {selectedInv.items.map((item, idx) => {
                    const subtotal = item.qty * item.unitPrice;
                    return (
                      <tr key={idx}>
                        <td className="p-3 font-semibold text-slate-900 dark:text-white">{item.description}</td>
                        <td className="p-3 font-bold text-blue-900 dark:text-blue-400">{item.jp} JP</td>
                        <td className="p-3">{item.qty} ASN</td>
                        <td className="p-3 font-mono">Rp {item.unitPrice.toLocaleString('id-ID')}</td>
                        <td className="p-3 text-right font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          Rp {subtotal.toLocaleString('id-ID')}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Summary Totals */}
            <div className="flex justify-end pt-4 border-t border-slate-200/80 dark:border-slate-800">
              <div className="w-full max-w-xs space-y-2 text-xs">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Pajak PPN (11%):</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    Rp {selectedInv.taxAmount.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between font-extrabold text-sm text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span>Total Akhir Tagihan:</span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                    Rp {selectedInv.totalAmount.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>

            {/* Print / Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 print:hidden">
              <div>
                {downloadToast && (
                  <div className="p-2.5 px-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs font-bold flex items-center gap-1.5 animate-fadeIn">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{downloadToast}</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2.5 self-end">
                <button
                  onClick={handleDownloadPdf}
                  className="bg-slate-900 dark:bg-amber-500 dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-amber-400 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs transition flex items-center gap-1.5 shadow-md cursor-pointer"
                  title="Download File PDF Dokumen Tagihan"
                >
                  <Download className="w-4 h-4" /> Download PDF Invoice
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
