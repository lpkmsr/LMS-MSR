import QRCode from 'qrcode';
import { Sertifikat } from '../types';

/**
 * Mendapatkan URL Verifikasi Sertifikat Resmi yang unik untuk setiap sertifikat
 */
export const getCertificateVerificationUrl = (cert: Sertifikat): string => {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://lms.lpkmsr.co.id';
  const certParam = encodeURIComponent(cert.certNumber);
  const nameParam = encodeURIComponent(cert.pesertaName || '');
  const classParam = encodeURIComponent(cert.kelasTitle || '');
  const hashParam = encodeURIComponent((cert.signatureHash || '').slice(0, 16));
  return `${origin}/?verify=${certParam}&peserta=${nameParam}&skema=${classParam}&hash=${hashParam}`;
};

/**
 * Menghasilkan Data URL gambar QR Code beresolusi tinggi (PNG) untuk sebuah sertifikat
 */
export const generateCertificateQrDataUrl = async (
  cert: Sertifikat,
  options?: {
    width?: number;
    margin?: number;
    darkColor?: string;
    lightColor?: string;
    errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
  }
): Promise<string> => {
  const verificationUrl = getCertificateVerificationUrl(cert);
  const width = options?.width || 512;
  const margin = options?.margin ?? 1;
  const darkColor = options?.darkColor || '#0f172a'; // slate-900
  const lightColor = options?.lightColor || '#ffffff';
  const errorCorrectionLevel = options?.errorCorrectionLevel || 'H';

  try {
    const dataUrl = await QRCode.toDataURL(verificationUrl, {
      width,
      margin,
      color: {
        dark: darkColor,
        light: lightColor
      },
      errorCorrectionLevel
    });
    return dataUrl;
  } catch (err) {
    console.error('Gagal menghasilkan QR Code via library:', err);
    // Fallback ke API QR server publik
    return `https://api.qrserver.com/v1/create-qr-code/?size=${width}x${width}&data=${encodeURIComponent(
      verificationUrl
    )}&margin=${margin}&color=${darkColor.replace('#', '')}&bgcolor=${lightColor.replace('#', '')}`;
  }
};

/**
 * Menghasilkan SVG string QR Code
 */
export const generateCertificateQrSvg = async (
  cert: Sertifikat,
  options?: {
    width?: number;
    margin?: number;
  }
): Promise<string> => {
  const verificationUrl = getCertificateVerificationUrl(cert);
  return await QRCode.toString(verificationUrl, {
    type: 'svg',
    width: options?.width || 300,
    margin: options?.margin ?? 1,
    errorCorrectionLevel: 'H'
  });
};

/**
 * Mengurai (parse) hasil pemindaian QR Code menjadi nomor registrasi sertifikat
 * Mendukung format:
 * - URL penuh: https://.../?verify=MSR-71/TOT-L6/GIB/2026
 * - Query string: ?verify=MSR-71...
 * - String nomor sertifikat langsung: MSR-71/TOT-L6/GIB/2026
 * - Format legacy: VALID-KOMPETEN-MSR-71...
 */
export const parseScannedQrResult = (
  rawText: string
): { certNumber: string; isUrl: boolean; raw: string } | null => {
  if (!rawText || typeof rawText !== 'string') return null;
  const trimmed = rawText.trim();

  // 1. Coba parse sebagai URL
  try {
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.includes('/?')) {
      const url = new URL(trimmed.startsWith('http') ? trimmed : `https://dummy.local/${trimmed}`);
      const verifyParam = url.searchParams.get('verify') || url.searchParams.get('cert') || url.searchParams.get('no');
      if (verifyParam) {
        return {
          certNumber: decodeURIComponent(verifyParam).trim(),
          isUrl: true,
          raw: trimmed
        };
      }
    }
  } catch {
    // bukan URL standar, lanjut regex/string
  }

  // 2. Cek apakah mengandung pola verify=...
  const verifyMatch = trimmed.match(/[?&]verify=([^&]+)/i);
  if (verifyMatch && verifyMatch[1]) {
    return {
      certNumber: decodeURIComponent(verifyMatch[1]).trim(),
      isUrl: true,
      raw: trimmed
    };
  }

  // 3. Cek apakah ada format nomor sertifikat MSR-...
  const msrMatch = trimmed.match(/MSR-[A-Za-z0-9\-\/]+/i);
  if (msrMatch) {
    return {
      certNumber: msrMatch[0].trim(),
      isUrl: false,
      raw: trimmed
    };
  }

  // 4. Fallback jika string adalah nomor sertifikat langsung
  if (trimmed.length >= 5) {
    return {
      certNumber: trimmed,
      isUrl: false,
      raw: trimmed
    };
  }

  return null;
};

/**
 * Mengunduh QR Code sebagai berkas gambar PNG ke komputer pengguna
 */
export const downloadQrCodeImage = (dataUrl: string, filename: string) => {
  if (typeof window === 'undefined') return;
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename.endsWith('.png') ? filename : `${filename}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
