import React, { useState, useEffect } from 'react';
import {
  QrCode,
  Download,
  Copy,
  Check,
  ShieldCheck,
  ExternalLink,
  X,
  Sparkles,
  Printer,
  FileText,
  Lock,
  Share2
} from 'lucide-react';
import { Sertifikat } from '../../types';
import {
  generateCertificateQrDataUrl,
  getCertificateVerificationUrl,
  downloadQrCodeImage
} from '../../utils/qrCodeHelper';
import { BrandLogo } from './BrandLogo';

interface QrGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  cert: Sertifikat | null;
  onTestVerify?: (certNumber: string) => void;
}

export const QrGeneratorModal: React.FC<QrGeneratorModalProps> = ({
  isOpen,
  onClose,
  cert,
  onTestVerify
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [qrResolution, setQrResolution] = useState<number>(512);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (isOpen && cert) {
      let isMounted = true;
      setIsGenerating(true);
      generateCertificateQrDataUrl(cert, { width: qrResolution, margin: 1 })
        .then((url) => {
          if (isMounted) {
            setQrDataUrl(url);
            setIsGenerating(false);
          }
        })
        .catch(() => {
          if (isMounted) setIsGenerating(false);
        });
      return () => {
        isMounted = false;
      };
    }
  }, [isOpen, cert, qrResolution]);

  if (!isOpen || !cert) return null;

  const verificationUrl = getCertificateVerificationUrl(cert);

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const cleanNo = cert.certNumber.replace(/[\/\\]/g, '-');
    downloadQrCodeImage(qrDataUrl, `QR-Sertifikat-${cleanNo}.png`);
  };

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(verificationUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleCopyHash = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(cert.signatureHash);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col text-slate-100 max-h-[92vh]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-white">
                Generator Kode QR Unik E-Sertifikat
              </h3>
              <p className="text-[11px] text-slate-400">
                Otentikasi Kriptografi Digital & Lisensi Terakreditasi BNSP
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* Main Card with QR Visual & Info */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            {/* QR Box with Border & Logo Accent */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center space-y-2.5">
              <div className="relative p-2 bg-white rounded-2xl shadow-xl border-4 border-amber-400/80 w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
                {isGenerating ? (
                  <div className="text-xs text-slate-500 font-bold animate-pulse">Menghasilkan QR...</div>
                ) : qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`Kode QR ${cert.certNumber}`}
                    className="w-full h-full object-contain rounded-lg"
                  />
                ) : (
                  <div className="text-xs text-slate-500">Gagal memuat QR</div>
                )}

                {/* Subtle center emblem overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-8 h-8 rounded-full bg-slate-950/90 border border-amber-400 flex items-center justify-center text-[8px] font-black text-amber-400 shadow-md">
                    MSR
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-bold text-emerald-400 font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SHA-256 ENCRYPTED</span>
              </div>
            </div>

            {/* Cert Details */}
            <div className="sm:col-span-7 space-y-3">
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Nomor Sertifikat:
                </div>
                <div className="font-mono font-black text-sm text-amber-400">
                  {cert.certNumber}
                </div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Penerima E-Sertifikat:
                </div>
                <div className="font-extrabold text-sm text-white">
                  {cert.pesertaName}
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  NIP / ID: {cert.nip || cert.pesertaId}
                </div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Program / Skema Pelatihan:
                </div>
                <div className="text-xs font-bold text-slate-200">
                  {cert.kelasTitle}
                </div>
              </div>

              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Tanggal Terbit / Masa Berlaku:
                </div>
                <div className="text-xs text-slate-300">
                  {cert.issueDate} s/d {cert.validUntil || '2029-08-01'}
                </div>
              </div>
            </div>
          </div>

          {/* Verification URL Box */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="font-bold text-slate-300">Tautan Verifikasi Langsung:</span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="text-amber-400 hover:text-amber-300 font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Tautan Tersalin!' : 'Salin Tautan'}</span>
              </button>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 font-mono text-[11px] text-blue-400 break-all select-all">
              {verificationUrl}
            </div>
          </div>

          {/* Hash SHA-256 Box */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="font-bold text-slate-300">Kriptografi Digital Hash (SHA-256):</span>
              <button
                type="button"
                onClick={handleCopyHash}
                className="text-amber-400 hover:text-amber-300 font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedHash ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedHash ? 'Hash Tersalin!' : 'Salin Hash'}</span>
              </button>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 font-mono text-[10px] text-emerald-400 break-all select-all">
              {cert.signatureHash}
            </div>
          </div>

          {/* Resolution selector */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
            <span className="text-slate-400 font-bold">Resolusi Cetak / Ekspor:</span>
            <div className="flex items-center gap-1.5">
              {[
                { label: '256 px', val: 256 },
                { label: '512 px (HD)', val: 512 },
                { label: '1024 px (UHD)', val: 1024 }
              ].map((res) => (
                <button
                  key={res.val}
                  type="button"
                  onClick={() => setQrResolution(res.val)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[10px] transition cursor-pointer ${
                    qrResolution === res.val
                      ? 'bg-amber-500 text-slate-950 font-black'
                      : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {res.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              if (onTestVerify) {
                onTestVerify(cert.certNumber);
                onClose();
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-extrabold text-xs transition flex items-center gap-2 cursor-pointer border border-slate-700"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Uji Pindai & Validasi Instan</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-xs transition flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Berkas QR (PNG)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
