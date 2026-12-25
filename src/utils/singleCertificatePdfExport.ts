import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import QRCode from 'qrcode';
import { Sertifikat } from '../types';
import { getCertificateVerificationUrl } from './pdfReportGenerator';
import { getStoredLogo } from '../components/common/BrandLogo';
import { getStoredSignature } from '../components/common/DigitalSignature';
import {
  getUnitsForTraining,
  getTotalJpForTraining,
  TrainingUnit,
  DEFAULT_SKKNI_UNITS
} from './trainingUnitsHelper';

export interface SkkniUnit {
  no: string;
  code: string;
  title: string;
  jp?: number;
  acuan?: string;
  result?: string;
}

export const SKKNI_UNITS: SkkniUnit[] = DEFAULT_SKKNI_UNITS;

/**
 * Gambar latar belakang dekoratif, border emas ganda & sudut filigree klasik standar LPK MSR
 */
const drawCertificateCanvasBorder = (doc: jsPDF, pageWidth: number, pageHeight: number, margin = 10) => {
  // Latar belakang warm ivory / cream (#fefcf6)
  doc.setFillColor(254, 252, 246);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Border luar utama (Amber-gold #d97706)
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.9);
  doc.rect(margin, margin, pageWidth - margin * 2, pageHeight - margin * 2);

  // Border dalam halus (Gold amber-500)
  doc.setDrawColor(245, 158, 11);
  doc.setLineWidth(0.35);
  doc.rect(margin + 2.5, margin + 2.5, pageWidth - (margin + 2.5) * 2, pageHeight - (margin + 2.5) * 2);

  // Sudut dekoratif klasik (Corner filigree brackets)
  const drawCornerBracket = (x: number, y: number, dx: number, dy: number) => {
    doc.setDrawColor(217, 119, 6);
    doc.setLineWidth(1.1);
    doc.line(x, y, x + dx * 9, y);
    doc.line(x, y, x, y + dy * 9);
    // Titik aksen sudut emas
    doc.setFillColor(180, 83, 9);
    doc.circle(x + dx * 3.5, y + dy * 3.5, 0.7, 'F');
  };

  drawCornerBracket(margin + 4, margin + 4, 1, 1);
  drawCornerBracket(pageWidth - margin - 4, margin + 4, -1, 1);
  drawCornerBracket(margin + 4, pageHeight - margin - 4, 1, -1);
  drawCornerBracket(pageWidth - margin - 4, pageHeight - margin - 4, -1, -1);

  // Watermark tengah samar (MANDIRI SUKSES REPUTASI INDONESIA)
  doc.setTextColor(245, 240, 230);
  doc.setFont('times', 'bold');
  doc.setFontSize(30);
  doc.text('MANDIRI SUKSES REPUTASI INDONESIA', pageWidth / 2, pageHeight / 2 - 4, {
    align: 'center',
    angle: 12
  });
};

/**
 * Gambar logo visual LPK MSR INDONESIA di sisi kiri atas
 */
const drawLpkMsrLogo = (doc: jsPDF, x: number, y: number) => {
  const customLogo = getStoredLogo();
  if (customLogo && customLogo.startsWith('data:image')) {
    try {
      doc.addImage(customLogo, 'PNG', x, y, 15, 15);
      return;
    } catch {
      // fallback ke logo vektor
    }
  }

  // Lingkaran perisai logo resmi LPK MSR
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.6);
  doc.circle(x + 7, y + 7, 7, 'FD');

  // Grafis figur MSR
  doc.setFillColor(30, 58, 138); // Blue-900
  doc.circle(x + 5.2, y + 5.2, 2.2, 'F');
  doc.setFillColor(245, 158, 11); // Amber-500
  doc.circle(x + 8.8, y + 5.2, 2.2, 'F');

  // Pita melengkung bawah
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(1.2);
  doc.line(x + 3, y + 9.5, x + 11, y + 9.5);

  // Tulisan MSR
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5);
  doc.text('MSR', x + 7, y + 12, { align: 'center' });
};

/**
 * Menggambar kode QR matematis asli (scannable) langsung pada kanvas dokumen jsPDF
 */
const drawRealQrCode = (doc: jsPDF, cert: Sertifikat, x: number, y: number, size: number) => {
  const verificationUrl = getCertificateVerificationUrl(cert);

  try {
    const qr = QRCode.create(verificationUrl, { errorCorrectionLevel: 'H' });
    const modCount = qr.modules.size;
    const modSize = size / modCount;

    // Background kotak putih bersih
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.roundedRect(x - 1, y - 1, size + 2, size + 2, 1.5, 1.5, 'FD');

    // Gambar modul hitam QR Code presisi vektor
    doc.setFillColor(15, 23, 42); // slate-900
    for (let r = 0; r < modCount; r++) {
      for (let c = 0; c < modCount; c++) {
        if (qr.modules.get(r, c)) {
          doc.rect(x + c * modSize, y + r * modSize, modSize, modSize, 'F');
        }
      }
    }

    // Logo Monogram MSR di tengah QR Code
    const centerSize = modSize * 7.5;
    const centerX = x + (size - centerSize) / 2;
    const centerY = y + (size - centerSize) / 2;
    doc.setFillColor(15, 23, 42);
    doc.roundedRect(centerX, centerY, centerSize, centerSize, 0.6, 0.6, 'F');
    doc.setTextColor(245, 158, 11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(4.2);
    doc.text('MSR', centerX + centerSize / 2, centerY + centerSize / 2 + 1.3, { align: 'center' });
  } catch (err) {
    console.error('Error rendering real QR code in PDF:', err);
    // Fallback kotak
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(x, y, size, size, 1, 1, 'FD');
  }
};

/**
 * Gambar stempel resmi lingkaran LPK MSR dan coretan tanda tangan Direktur
 */
const drawOfficialStampAndSignature = (doc: jsPDF, centerX: number, centerY: number) => {
  // 1. Stempel Bulat Resmi LPK MSR INDONESIA (Lingkaran ganda biru tua #1e3a8a)
  doc.setDrawColor(30, 58, 138);
  doc.setLineWidth(0.6);
  doc.circle(centerX, centerY, 11, 'S');

  doc.setDrawColor(30, 58, 138);
  doc.setLineWidth(0.3);
  doc.circle(centerX, centerY, 9.2, 'S');

  // Bintang aksen stempel
  doc.setFillColor(30, 58, 138);
  doc.circle(centerX - 8, centerY, 0.45, 'F');
  doc.circle(centerX + 8, centerY, 0.45, 'F');

  // Tulisan melingkar / teks dalam stempel
  doc.setTextColor(30, 58, 138);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(4.3);
  doc.text('LEMBAGA PELATIHAN KERJA', centerX, centerY - 6.5, { align: 'center' });
  doc.setFontSize(5.5);
  doc.text('LPK MSR', centerX, centerY - 0.5, { align: 'center' });
  doc.setFontSize(4);
  doc.text('INDONESIA', centerX, centerY + 3.2, { align: 'center' });
  doc.setFontSize(3.6);
  doc.text('TERAKREDITASI BNSP', centerX, centerY + 6.8, { align: 'center' });

  // 2. Cek apakah ada contoh tanda tangan kustom yang diunggah Direktur
  const storedSig = getStoredSignature();
  if (storedSig && storedSig.startsWith('data:image')) {
    try {
      doc.addImage(storedSig, 'PNG', centerX - 8, centerY - 9, 36, 16);
      return;
    } catch {
      // fallback ke tanda tangan kaligrafi
    }
  }

  // 3. Fallback: Coretan Tanda Tangan Kaligrafi Basah (Navy slate-950)
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.75);
  doc.line(centerX - 8, centerY + 2, centerX - 4, centerY - 4);
  doc.line(centerX - 4, centerY - 4, centerX, centerY + 3);
  doc.line(centerX, centerY + 3, centerX + 4, centerY - 3);
  doc.line(centerX + 4, centerY - 3, centerX + 10, centerY + 1);

  // Garis bawah tegas tanda tangan
  doc.setLineWidth(0.6);
  doc.line(centerX - 10, centerY + 4.5, centerX + 12, centerY + 3.5);
  doc.circle(centerX + 12, centerY + 3.5, 0.5, 'F');
};

/**
 * Halaman 1 (Lembar Pertama): Halaman Muka E-Sertifikat Resmi persis seperti pada gambar
 */
const renderLembarPertama = (doc: jsPDF, cert: Sertifikat) => {
  const pageWidth = 297;
  const pageHeight = 210;
  const margin = 10;

  // Latar belakang & border
  drawCertificateCanvasBorder(doc, pageWidth, pageHeight, margin);

  // -------------------------------------------------------------
  // 1. HEADER SECTION (KOP SURAT RESMI LEMBAGA)
  // -------------------------------------------------------------
  const headerTopY = margin + 6;

  // Kiri: Logo & Nama Lembaga
  drawLpkMsrLogo(doc, margin + 6, headerTopY);

  const textLeftX = margin + 25;
  doc.setTextColor(15, 23, 42); // slate-900
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('LPK MSR INDONESIA', textLeftX, headerTopY + 3.5);

  doc.setTextColor(217, 119, 6); // amber-600
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.text('LEMBAGA PELATIHAN KERJA MANDIRI SUKSES REPUTASI', textLeftX, headerTopY + 7.5);

  doc.setTextColor(71, 85, 105); // slate-600
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.text('Status Akreditasi BNSP: Akreditasi No. 333/2020 · No. Reg BNSP: 74312 2424 4 0231225', textLeftX, headerTopY + 11);

  doc.setTextColor(100, 116, 139); // slate-500
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.text('Graha Sukses Reputasi, Jl. Prabu Geusan Ulun No. 88, Sumedang - Jawa Barat | www.lpkmsr.co.id', textLeftX, headerTopY + 14.5);

  // Kanan: Nomor Sertifikat & Verifikasi SHA-256
  const rightX = pageWidth - margin - 8;
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.text('NOMOR REGISTRASI SERTIFIKAT', rightX, headerTopY + 2.5, { align: 'right' });

  doc.setTextColor(217, 119, 6); // amber-600
  doc.setFont('courier', 'bold');
  doc.setFontSize(11);
  doc.text(cert.certNumber, rightX, headerTopY + 7.2, { align: 'right' });

  // Badge Verified SHA-256
  doc.setTextColor(5, 150, 105); // emerald-600
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('[✓] TERAKREDITASI BNSP · VERIFIED SHA-256', rightX, headerTopY + 11.5, { align: 'right' });

  // Garis ganda formal kop surat
  const lineY = headerTopY + 17;
  doc.setDrawColor(15, 23, 42); // slate-900 tebal
  doc.setLineWidth(0.6);
  doc.line(margin + 6, lineY, pageWidth - margin - 6, lineY);

  doc.setDrawColor(217, 119, 6); // amber-600 tipis
  doc.setLineWidth(0.25);
  doc.line(margin + 6, lineY + 1, pageWidth - margin - 6, lineY + 1);

  // -------------------------------------------------------------
  // 2. BODY SECTION (JUDUL, RECIPIENT, STATEMENT, PROGRAM PILL)
  // -------------------------------------------------------------
  let bodyY = lineY + 11;

  // Judul Utama E-Sertifikat
  doc.setTextColor(180, 83, 9); // amber-700
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14.5);
  doc.text('SERTIFIKAT KELULUSAN & KOMPETENSI PROFESI', pageWidth / 2, bodyY, {
    align: 'center'
  });

  bodyY += 4.5;
  doc.setTextColor(148, 163, 184); // slate-400
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('CERTIFICATE OF PROFESSIONAL COMPETENCE', pageWidth / 2, bodyY, {
    align: 'center'
  });

  // Diberikan secara resmi kepada:
  bodyY += 8;
  doc.setTextColor(71, 85, 105); // slate-600
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Diberikan secara resmi kepada:', pageWidth / 2, bodyY, {
    align: 'center'
  });

  // Nama Peserta / Penerima (Besar, Bold Times/Serif, Bergaris Bawah)
  bodyY += 10.5;
  doc.setTextColor(15, 23, 42); // slate-900
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.text(cert.pesertaName, pageWidth / 2, bodyY, {
    align: 'center'
  });

  // Garis Bawah Nama
  const nameWidth = doc.getTextWidth(cert.pesertaName);
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.6);
  doc.line(pageWidth / 2 - nameWidth / 2 - 4, bodyY + 1.8, pageWidth / 2 + nameWidth / 2 + 4, bodyY + 1.8);

  // NIP / ID Registrasi
  bodyY += 7.5;
  doc.setTextColor(100, 116, 139);
  doc.setFont('courier', 'normal');
  doc.setFontSize(8.5);
  const regText = `NIP / ID Registrasi: ${cert.nip || `PST-${cert.pesertaId}`}`;
  doc.text(regText, pageWidth / 2, bodyY, {
    align: 'center'
  });

  // Pernyataan Kelulusan & Kompetensi
  bodyY += 8;
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    'Telah menyelesaikan seluruh rangkaian program pelatihan vokasi, memenuhi ketentuan jam pelajaran (JP), dan dinyatakan',
    pageWidth / 2,
    bodyY,
    { align: 'center' }
  );

  bodyY += 4.5;
  doc.text('LULUS & KOMPETEN pada evaluasi asesmen uji kompetensi:', pageWidth / 2, bodyY, {
    align: 'center'
  });

  // Kotak Pill Program Berlatar Gelap (Dark Navy Pill Box seperti pada gambar)
  bodyY += 4.5;
  const boxWidth = 165;
  const boxHeight = 18;
  const boxX = (pageWidth - boxWidth) / 2;
  const boxY = bodyY;

  // Latar belakang gelap Navy #0f172a
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(boxX, boxY, boxWidth, boxHeight, 3.5, 3.5, 'FD');

  // Judul Program di dalam Box (Amber-400)
  doc.setTextColor(245, 158, 11);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(cert.kelasTitle, pageWidth / 2, boxY + 7.5, { align: 'center' });

  // Subtitle Skema / Standar SKKNI di dalam Box
  doc.setTextColor(203, 213, 225);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  const skemaText = cert.skemaCompetency || 'Standar SKKNI No. 333 Tahun 2020 (14 Unit Kompetensi)';
  doc.text(skemaText, pageWidth / 2, boxY + 13.5, { align: 'center' });

  // -------------------------------------------------------------
  // 3. FOOTER SECTION (KIRI: QR CODE & HASH, KANAN: DIREKTUR & STEMPEL)
  // -------------------------------------------------------------
  const footerTopY = 160;

  // Garis batas atas footer tipis amber
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.35);
  doc.line(margin + 6, footerTopY - 2, pageWidth - margin - 6, footerTopY - 2);

  // --- SISI KIRI BAWAH: OTENTIKASI QR CODE & VERIFIKASI DIGITAL ---
  const leftFooterX = margin + 8;
  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('OTENTIKASI QR CODE & VERIFIKASI DIGITAL:', leftFooterX, footerTopY + 3.5);

  // Gambar Kotak & Modul QR Code Asli Matematis (Real Scannable Vector)
  const qrBoxX = leftFooterX;
  const qrBoxY = footerTopY + 6;
  const qrSize = 22;
  drawRealQrCode(doc, cert, qrBoxX, qrBoxY, qrSize);

  // Teks Rincian Otentikasi QR di sebelah kanan QR box
  const qrDetailX = qrBoxX + qrSize + 4;
  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Pindai untuk validasi dokumen:', qrDetailX, footerTopY + 8.5);

  // Kotak URL Verifikasi Biru Halus
  const verificationUrl = getCertificateVerificationUrl(cert);
  const urlBoxWidth = 85;
  doc.setFillColor(239, 246, 255); // blue-50
  doc.setDrawColor(191, 219, 254); // blue-200
  doc.roundedRect(qrDetailX, footerTopY + 10.5, urlBoxWidth, 5.2, 1, 1, 'FD');

  doc.setTextColor(37, 99, 235); // blue-600
  doc.setFont('courier', 'normal');
  doc.setFontSize(6.5);
  const truncatedUrl = verificationUrl.length > 52 ? `${verificationUrl.substring(0, 49)}...` : verificationUrl;
  doc.text(truncatedUrl, qrDetailX + 2, footerTopY + 14);

  // Hash SHA-256
  doc.setTextColor(100, 116, 139);
  doc.setFont('courier', 'normal');
  doc.setFontSize(6.2);
  const hashShort = cert.signatureHash ? `${cert.signatureHash.substring(0, 32)}...` : 'e3b0c44298fc1c149afbf4c8996fb92427...';
  doc.text(`Hash SHA-256: ${hashShort}`, qrDetailX, footerTopY + 20);

  // Validasi Langsung
  doc.setTextColor(5, 150, 105);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.text('[✓] Uji Validasi Langsung', qrDetailX, footerTopY + 25);

  // --- SISI KANAN BAWAH: TANDA TANGAN DIREKTUR & STEMPEL RESMI ---
  const rightFooterX = pageWidth - margin - 8;
  const signCenterX = rightFooterX - 35;

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`Sumedang, ${cert.issueDate || '2026-07-30'}`, rightFooterX, footerTopY + 3.5, { align: 'right' });

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('Direktur LPK MSR INDONESIA', rightFooterX, footerTopY + 8.5, { align: 'right' });

  // Gambar Stempel Resmi Lingkaran & Tanda Tangan Kaligrafi
  drawOfficialStampAndSignature(doc, signCenterX - 10, footerTopY + 17);

  // Nama Direktur dengan Garis Bawah
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('M. Sanusi Rohendi, S.P, MM, CRMO, CGRA', rightFooterX, footerTopY + 30.5, { align: 'right' });

  const dirWidth = doc.getTextWidth('M. Sanusi Rohendi, S.P, MM, CRMO, CGRA');
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.4);
  doc.line(rightFooterX - dirWidth, footerTopY + 31.8, rightFooterX, footerTopY + 31.8);
};

/**
 * Halaman 2 (Lembar Kedua): Transkrip Daftar Unit Kompetensi SKKNI
 */
const renderLembarKedua = (doc: jsPDF, cert: Sertifikat) => {
  const pageWidth = 297;
  const pageHeight = 210;
  const margin = 10;

  // Latar belakang & border
  drawCertificateCanvasBorder(doc, pageWidth, pageHeight, margin);

  // -------------------------------------------------------------
  // 1. KOP SURAT HALAMAN KEDUA (DAFTAR UNIT KOMPETENSI)
  // -------------------------------------------------------------
  let currentY = margin + 8;

  // Logo LPK MSR
  drawLpkMsrLogo(doc, margin + 6, currentY);

  const headerTextX = margin + 22;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('LEMBAGA PELATIHAN KERJA MANDIRI SUKSES REPUTASI (LPK MSR INDONESIA)', headerTextX, currentY + 3.5);

  const dynamicUnits = getUnitsForTraining(cert.kelasTitle);
  const totalJp = getTotalJpForTraining(dynamicUnits);

  doc.setTextColor(180, 83, 9);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('TRANSKRIP RESMI: DAFTAR UNIT PELATIHAN & JAM PELATIHAN (JP)', headerTextX, currentY + 8);

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(
    `Jenis Pelatihan: ${cert.kelasTitle} · Total Beban: ${totalJp} JP Sesuai Standar SKKNI`,
    headerTextX,
    currentY + 12
  );

  // Nomor Sertifikat di Kanan Atas Lembar 2
  const rightX = pageWidth - margin - 8;
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('LAMPIRAN SERTIFIKAT', rightX, currentY + 2.5, { align: 'right' });

  doc.setTextColor(217, 119, 6);
  doc.setFont('courier', 'bold');
  doc.setFontSize(10.5);
  doc.text(cert.certNumber, rightX, currentY + 7.5, { align: 'right' });

  doc.setTextColor(5, 150, 105);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('[✓] HALAMAN 2 DARI 2', rightX, currentY + 12, { align: 'right' });

  // Garis pemisah header lembar kedua
  const lineY = currentY + 15;
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.4);
  doc.line(margin + 6, lineY, pageWidth - margin - 6, lineY);

  // -------------------------------------------------------------
  // 2. DATA IDENTITAS PESERTA DI LEMBAR KEDUA
  // -------------------------------------------------------------
  const infoBoxY = lineY + 3.5;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin + 6, infoBoxY, pageWidth - (margin + 6) * 2, 10, 1.5, 1.5, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(`Nama Peserta: ${cert.pesertaName}`, margin + 10, infoBoxY + 6.5);

  doc.setTextColor(100, 116, 139);
  doc.setFont('courier', 'normal');
  doc.setFontSize(8);
  const idText = cert.nip ? `NIP: ${cert.nip}` : `ID: PST-${cert.pesertaId}`;
  doc.text(idText, pageWidth / 2, infoBoxY + 6.5, { align: 'center' });

  doc.setTextColor(5, 150, 105);
  doc.setFont('helvetica', 'bold');
  doc.text(`Total Durasi: ${totalJp} Jam Pelatihan (JP) · KOMPETEN`, pageWidth - margin - 10, infoBoxY + 6.5, {
    align: 'right'
  });

  // -------------------------------------------------------------
  // 3. TABEL UNIT KOMPETENSI PELATIHAN & JAM PELATIHAN (JP)
  // -------------------------------------------------------------
  const unitsData = dynamicUnits.map((u) => [u.no, u.code, u.title, `${u.jp} JP`]);
  unitsData.push(['', '', 'TOTAL JAM PELATIHAN (JP)', `${totalJp} JP`]);

  autoTable(doc, {
    startY: infoBoxY + 12.5,
    head: [['No', 'Kode Unit SKKNI', 'Daftar Unit Pelatihan yang Diikuti (Sesuai Jenis Pelatihan)', 'Jam Pelatihan (JP)']],
    body: unitsData,
    theme: 'grid',
    margin: { left: margin + 6, right: margin + 6 },
    styles: {
      font: 'helvetica',
      fontSize: 7.2,
      cellPadding: 1.5,
      lineColor: [226, 232, 240],
      lineWidth: 0.1,
      textColor: [30, 41, 59]
    },
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 7.6,
      halign: 'center'
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252]
    },
    columnStyles: {
      0: { cellWidth: 12, halign: 'center' },
      1: { cellWidth: 38, font: 'courier', fontStyle: 'bold', halign: 'center' },
      2: { cellWidth: 'auto', fontStyle: 'bold' },
      3: {
        cellWidth: 32,
        halign: 'center',
        fontStyle: 'bold',
        textColor: [15, 23, 42]
      }
    }
  });

  // Footer Pengesahan Lembar Kedua
  const endTableY = (doc as any).lastAutoTable?.finalY || 165;
  const footerPage2Y = Math.max(endTableY + 4, 175);

  // Catatan kaki
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text(
    'Catatan: Transkrip ini merupakan lampiran resmi dan satu kesatuan yang tidak terpisahkan dari Lembar Pertama E-Sertifikat.',
    margin + 6,
    footerPage2Y + 4
  );

  doc.text(
    'Diterbitkan resmi oleh LPK MANDIRI SUKSES REPUTASI INDONESIA - Terakreditasi BNSP RI & Terintegrasi SPBE.',
    margin + 6,
    footerPage2Y + 8
  );

  // Sisi kanan: Tanggal & Tanda Tangan Direktur
  const rightFooterX = pageWidth - margin - 8;
  const signCenterX = rightFooterX - 30;

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(`Sumedang, ${cert.issueDate || '2026-07-30'}`, rightFooterX, footerPage2Y + 2, { align: 'right' });

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('Direktur LPK MSR INDONESIA', rightFooterX, footerPage2Y + 6.5, { align: 'right' });

  // Stempel & TTD Lembar 2
  drawOfficialStampAndSignature(doc, signCenterX - 10, footerPage2Y + 14);

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('M. Sanusi Rohendi, S.P, MM, CRMO, CGRA', rightFooterX, footerPage2Y + 23.5, { align: 'right' });

  const dirWidth = doc.getTextWidth('M. Sanusi Rohendi, S.P, MM, CRMO, CGRA');
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.35);
  doc.line(rightFooterX - dirWidth, footerPage2Y + 24.5, rightFooterX, footerPage2Y + 24.5);
};

/**
 * Hasilkan Dokumen jsPDF 2 Lembar Lengkap:
 * - Lembar Pertama: Muka Sertifikat Resmi persis seperti pada gambar
 * - Lembar Kedua: Lampiran Transkrip Daftar 14 Unit Kompetensi SKKNI
 */
export const generateSingleCertificatePdfDoc = (cert: Sertifikat): jsPDF => {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: true
  });

  // 1. RENDER LEMBAR PERTAMA (HALAMAN MUKA RESMI)
  renderLembarPertama(doc, cert);

  // 2. RENDER LEMBAR KEDUA (TRANSKRIP UNIT KOMPETENSI)
  doc.addPage('a4', 'landscape');
  renderLembarKedua(doc, cert);

  return doc;
};

/**
 * Dapatkan nama file PDF yang bersih dan aman
 */
export const getSingleCertificateFileName = (cert: Sertifikat): string => {
  const safeDocNum = cert.certNumber.replace(/[\/\\?%*:|"<>]/g, '-');
  const safeName = cert.pesertaName.replace(/\s+/g, '_');
  return `E-Sertifikat-LPKMSR-${safeDocNum}-${safeName}.pdf`;
};

/**
 * Hasilkan Binary Blob PDF 2 Lembar untuk unggah ke Google Drive atau penyimpanan cloud
 */
export const generateSingleCertificatePdfBlob = (cert: Sertifikat): Blob => {
  const doc = generateSingleCertificatePdfDoc(cert);
  return doc.output('blob');
};

/**
 * Unduh / simpan dokumen PDF sertifikat 2 lembar lengkap langsung ke perangkat lokal
 */
export const exportSingleCertificatePdf = (cert: Sertifikat) => {
  const doc = generateSingleCertificatePdfDoc(cert);
  const filename = getSingleCertificateFileName(cert);
  doc.save(filename);
};
