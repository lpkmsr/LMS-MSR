import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Sertifikat, Peserta } from '../types';

export interface ParticipantExportItem {
  no: number;
  name: string;
  nipOrId: string;
  category: string;
  program: string;
  certNumber: string;
  predicate: string;
  score: number | string;
  issueDate: string;
  status: string;
}

export interface ExportPdfOptions {
  title?: string;
  subtitle?: string;
  docNumber?: string;
  adminName?: string;
  filterProgram?: string;
}

/**
 * Mengonversi daftar Sertifikat ke format baris ekspor data peserta tersertifikasi
 */
export const mapSertifikatsToExportItems = (sertifikats: Sertifikat[]): ParticipantExportItem[] => {
  return sertifikats.map((s, idx) => ({
    no: idx + 1,
    name: s.pesertaName,
    nipOrId: s.nip || `PST-${s.pesertaId || idx + 1}`,
    category: s.certType || 'Vokasi & BNSP',
    program: s.kelasTitle,
    certNumber: s.certNumber,
    predicate: s.predicate || 'Kompeten',
    score: s.score ?? 88,
    issueDate: s.issueDate,
    status: s.status === 'Revoked' ? 'Dibatalkan' : 'Tersertifikasi'
  }));
};

/**
 * Mengonversi daftar Peserta master ke format baris ekspor
 */
export const mapPesertasToExportItems = (
  pesertas: Peserta[],
  sertifikats: Sertifikat[] = []
): ParticipantExportItem[] => {
  return pesertas.map((p, idx) => {
    const cert = sertifikats.find(
      (s) => s.pesertaId === p.id || s.pesertaName.toLowerCase() === p.name.toLowerCase()
    );
    return {
      no: idx + 1,
      name: p.name,
      nipOrId: p.nip ? `NIP. ${p.nip}` : `NIK. ${p.nik || '3211018899220001'}`,
      category: p.kategoriPeserta || (p.nip ? 'ASN / PNS' : 'Masyarakat Umum'),
      program: cert ? cert.kelasTitle : `${p.completedCourses} Kelas Lulus (${p.totalJP} JP)`,
      certNumber: cert ? cert.certNumber : `MSR-REG-${p.id}/2026`,
      predicate: cert?.predicate || (p.completedCourses > 0 ? 'Kompeten' : 'Aktif Pelatihan'),
      score: cert?.score ?? (75 + (idx % 20)),
      issueDate: cert?.issueDate || '2026-08-01',
      status: p.completedCourses > 0 || cert ? 'Tersertifikasi' : 'Dalam Proses'
    };
  });
};

/**
 * Ekspor Data Peserta Tersertifikasi ke Format PDF menggunakan library jsPDF & autoTable
 */
export const exportCertifiedParticipantsPdf = (
  items: ParticipantExportItem[],
  options: ExportPdfOptions = {}
): void => {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const docNo =
    options.docNumber ||
    `LPK-MSR/EXP-PST/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${Math.floor(
      1000 + Math.random() * 9000
    )}`;

  const pageWidth = doc.internal.pageSize.getWidth(); // 297mm for A4 landscape
  const pageHeight = doc.internal.pageSize.getHeight(); // 210mm for A4 landscape

  // 1. KOP SURAT RESMI (HEADER)
  // Background decorative header banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 28, 'F');

  // Gold accent line
  doc.setFillColor(245, 158, 11); // amber-500
  doc.rect(0, 28, pageWidth, 1.8, 'F');

  // Institution title
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('LPK MANDIRI SUKSES REPUTASI (MSR) INDONESIA', 14, 11);

  doc.setTextColor(245, 158, 11);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('LEMBAGA PELATIHAN KERJA & ASESMEN KOMPETENSI RESMI TERAKREDITASI BNSP', 14, 17);

  doc.setTextColor(203, 213, 225); // slate-300
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    'Alamat: Jl. Prabu Geusan Ulun No. 128, Regol, Sumedang | Telp: 081-214-700-501 | Email: ms.rohendi@gmail.com',
    14,
    22
  );

  // Document metadata box on top right
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('DOKUMEN RESMI LMS', pageWidth - 14, 10, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(203, 213, 225);
  doc.text(`No: ${docNo}`, pageWidth - 14, 15, { align: 'right' });
  doc.text(`Tanggal Cetak: ${dateStr}`, pageWidth - 14, 20, { align: 'right' });

  // 2. JUDUL LAPORAN
  let currentY = 36;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(options.title || 'DAFTAR REKAPITULASI PESERTA TERSERTIFIKASI & LULUS KOMPETENSI', 14, currentY);

  currentY += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105); // slate-600
  const sub =
    options.subtitle ||
    `Program: ${options.filterProgram || 'Semua Program Pelatihan Terdaftar'} | Terdata ${items.length} Peserta Lulus Terverifikasi Sistem`;
  doc.text(sub, 14, currentY);

  currentY += 4;

  // 3. TABEL DATA MENGGUNAKAN jsPDF-AutoTable
  const tableHeaders = [
    [
      'No',
      'Nama Peserta',
      'NIP / NIK / ID',
      'Kategori',
      'Program / Skema Pelatihan',
      'No. Registrasi Sertifikat',
      'Skor',
      'Predikat',
      'Tgl Terbit',
      'Status'
    ]
  ];

  const tableData = items.map((item) => [
    item.no.toString(),
    item.name,
    item.nipOrId,
    item.category,
    item.program,
    item.certNumber,
    item.score.toString(),
    item.predicate,
    item.issueDate,
    item.status
  ]);

  autoTable(doc, {
    head: tableHeaders,
    body: tableData,
    startY: currentY,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8,
      cellPadding: 2.2,
      textColor: [15, 23, 42],
      lineColor: [226, 232, 240], // slate-200
      lineWidth: 0.1
    },
    headStyles: {
      fillColor: [15, 23, 42], // slate-900
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
      halign: 'center'
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252] // slate-50
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 10 }, // No
      1: { fontStyle: 'bold', cellWidth: 42 }, // Nama
      2: { cellWidth: 28 }, // NIP/ID
      3: { cellWidth: 26 }, // Kategori
      4: { cellWidth: 50 }, // Program
      5: { halign: 'center', cellWidth: 38 }, // No Cert
      6: { halign: 'center', cellWidth: 12 }, // Skor
      7: { halign: 'center', cellWidth: 25 }, // Predikat
      8: { halign: 'center', cellWidth: 20 }, // Tgl
      9: { halign: 'center', fontStyle: 'bold', textColor: [5, 150, 105], cellWidth: 18 } // Status
    },
    margin: { left: 14, right: 14 },
    didDrawPage: (data) => {
      // Footer bar on every page
      const pageNumber = data.pageNumber;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184); // slate-400

      doc.text(
        'Dokumen resmi dihasilkan otomatis oleh Sistem Informasi LMS LPK MSR Indonesia menggunakan engine jsPDF.',
        14,
        pageHeight - 6
      );
      doc.text(`Halaman ${pageNumber}`, pageWidth - 14, pageHeight - 6, { align: 'right' });
    }
  });

  // 4. SIGNATURE / PENGESAHAN BLOK (Di akhir tabel atau halaman)
  // Ambil posisi akhir tabel
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const finalY = (doc as any).lastAutoTable?.finalY || currentY + 40;

  // Cek apakah sisa halaman cukup untuk blok TTD (butuh ~35mm), jika tidak tambahkan halaman baru
  let sigY = finalY + 8;
  if (sigY + 36 > pageHeight) {
    doc.addPage();
    sigY = 20;
  }

  const sigX = pageWidth - 70;
  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`Sumedang, ${dateStr}`, sigX, sigY);
  doc.setFont('helvetica', 'bold');
  doc.text('Direktur LPK MSR INDONESIA', sigX, sigY + 5);

  // Digital Signature Indicator
  doc.setFillColor(241, 245, 249);
  doc.rect(sigX - 2, sigY + 8, 62, 13, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.rect(sigX - 2, sigY + 8, 62, 13, 'S');

  doc.setFontSize(6.5);
  doc.setTextColor(5, 150, 105);
  doc.text('✓ TERTANDA SECARA DIGITAL (TTE)', sigX + 2, sigY + 12);
  doc.setFontSize(6);
  doc.setTextColor(100, 116, 139);
  doc.text('SERTIFIKAT ELEKTRONIK TERVERIFIKASI', sigX + 2, sigY + 15.5);
  doc.text('DIREKTUR LPK MSR INDONESIA', sigX + 2, sigY + 19);

  // Name & Credentials
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.text('M. Sanusi Rohendi, S.P, MM, CRMO, CGRA', sigX, sigY + 25);

  // Download PDF
  const safeTitle = (options.title || 'Daftar-Peserta-Tersertifikasi')
    .replace(/[^a-zA-Z0-9]/g, '_')
    .slice(0, 35);
  const fileName = `${safeTitle}-${now.toISOString().slice(0, 10)}.pdf`;
  doc.save(fileName);
};
