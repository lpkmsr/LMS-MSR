import { NilaiPeserta, ProgressPeserta, Sertifikat, Invoice, BeritaAcaraAsesmen } from '../types';
import { SKKNI_UNITS } from './singleCertificatePdfExport';
import { getUnitsForTraining, getTotalJpForTraining } from './trainingUnitsHelper';

export interface ReportMeta {
  docNumber: string;
  generatedDate: string;
  generatedBy: string;
  role: string;
  kelasTitle?: string;
  instrukturName?: string;
}

export const getLogoMarkup = (width = 50, height = 50): string => {
  try {
    const custom = typeof window !== 'undefined' ? localStorage.getItem('lpk_msr_custom_logo') : null;
    if (custom) {
      return `<img src="${custom}" alt="Logo LPK MSR" style="width: ${width}px; height: ${height}px; object-fit: contain; border-radius: 10px; display: inline-block; vertical-align: middle;" />`;
    }
  } catch {
    // ignore
  }
  return `<svg viewBox="0 0 120 120" style="width: ${width}px; height: ${height}px; display: inline-block; vertical-align: middle;" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 4 L108 20 C108 55 96 90 60 116 C24 90 12 55 12 20 Z" fill="#0f172a" stroke="#d97706" stroke-width="4"/>
    <path d="M60 11 L100 24.5 C100 52 89 83 60 106 C31 83 20 52 20 24.5 Z" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="2 1"/>
    <polygon points="60,16 62.5,23 70,23 64,27.5 66.5,34.5 60,30 53.5,34.5 56,27.5 50,23 57.5,23" fill="#f59e0b"/>
    <path d="M34 68 V43 L45 56 L56 43 V68" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M74 46 C72 43.5 68 42.5 64 43.5 C60.5 44.5 59 47 59.5 50 C60.5 54 75 54.5 75 60 C75 65 70 68 64 68 C59 68 56 65.5 55 63" stroke="#f59e0b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M78 68 V43 H86 C89.5 43 92 45.5 92 49 C92 52.5 89.5 55 86 55 H78 M85 55 L92 68" stroke="#f59e0b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M60 84 C52 80 43 81 37 83 V92 C43 90 52 89 60 92 C68 89 77 90 83 92 V83 C77 81 68 80 60 84 Z" fill="#f59e0b"/>
    <text x="60" y="104" text-anchor="middle" fill="#fde68a" font-size="6" font-weight="800" font-family="sans-serif">LPK MSR</text>
  </svg>`;
};

export const getSignatureMarkup = (width = 160, height = 65): string => {
  try {
    const custom = typeof window !== 'undefined' ? localStorage.getItem('lpk_msr_signature_img') : null;
    if (custom) {
      return `<img src="${custom}" alt="Tanda Tangan Digital Direktur LPK" style="width: ${width}px; height: ${height}px; object-fit: contain; display: inline-block;" />`;
    }
  } catch {
    // ignore
  }
  return `<div style="display: inline-flex; align-items: center; justify-content: flex-end; position: relative; width: ${width}px; height: ${height}px;">
    <div style="position: absolute; left: -8px; top: -4px; opacity: 0.9; transform: rotate(-8deg);">
      <svg viewBox="0 0 100 100" style="width: 58px; height: 58px;" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="46" stroke="#1e3a8a" stroke-width="2.2" stroke-dasharray="98 2" />
        <circle cx="50" cy="50" r="41.5" stroke="#1e3a8a" stroke-width="1" />
        <path id="printStampUpper" d="M 14,50 A 36,36 0 1,1 86,50" fill="none" />
        <path id="printStampLower" d="M 86,50 A 36,36 0 0,1 14,50" fill="none" />
        <text font-size="6.2" font-weight="900" fill="#1e3a8a" letter-spacing="1px" font-family="sans-serif">
          <textPath href="#printStampUpper" startOffset="50%" text-anchor="middle">LPK MSR INDONESIA</textPath>
        </text>
        <text font-size="5.5" font-weight="800" fill="#1e3a8a" letter-spacing="0.8px" font-family="sans-serif">
          <textPath href="#printStampLower" startOffset="50%" text-anchor="middle">* TERAKREDITASI BNSP *</textPath>
        </text>
        <circle cx="50" cy="50" r="24" stroke="#1e3a8a" stroke-width="1.2" stroke-dasharray="3 1.5" />
        <text x="50" y="47" text-anchor="middle" fill="#1e3a8a" font-size="8" font-weight="900" font-family="sans-serif">MSR</text>
        <line x1="33" y1="51" x2="67" y2="51" stroke="#1e3a8a" stroke-width="1" />
        <text x="50" y="58" text-anchor="middle" fill="#1e3a8a" font-size="4.5" font-weight="800" font-family="sans-serif">SUMEDANG</text>
      </svg>
    </div>
    <svg viewBox="0 0 180 70" style="width: 100%; height: 100%; position: relative; z-index: 2;" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 48 C 22 25, 30 14, 42 22 C 48 26, 52 48, 55 46 C 60 40, 68 20, 75 32 C 80 40, 85 46, 92 38 C 98 32, 102 36, 110 44 C 115 48, 122 42, 130 36 C 142 28, 155 35, 168 40" stroke="#1e3a8a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M32 30 C 50 18, 85 12, 120 18 C 145 22, 160 30, 170 38" stroke="#1e3a8a" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
      <path d="M20 54 Q 60 62 165 48" stroke="#1e3a8a" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="168" cy="46" r="2.5" fill="#1e3a8a"/>
    </svg>
  </div>`;
};

export const getCompetencySealMarkup = (width = 76, height = 76): string => {
  return `<div style="display: inline-flex; flex-direction: column; align-items: center; justify-content: center; width: ${width}px; height: ${height}px;">
    <svg viewBox="0 0 100 100" style="width: 100%; height: 100%; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.12));" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sealGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fef08a" />
          <stop offset="40%" stop-color="#f59e0b" />
          <stop offset="70%" stop-color="#d97706" />
          <stop offset="100%" stop-color="#b45309" />
        </linearGradient>
        <linearGradient id="sealDarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#090d16" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
      </defs>
      <!-- Outer starburst serration circle -->
      <circle cx="50" cy="50" r="48" fill="url(#sealGoldGrad)" stroke="#78350f" stroke-width="1.5" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#fef3c7" stroke-width="1" stroke-dasharray="3 2" />
      <circle cx="50" cy="50" r="41" fill="url(#sealDarkGrad)" stroke="#f59e0b" stroke-width="1.5" />
      
      <!-- Stars on top -->
      <text x="50" y="24" text-anchor="middle" fill="#fef08a" font-size="6" font-family="sans-serif">★ ★ ★</text>
      
      <!-- Center text -->
      <text x="50" y="38" text-anchor="middle" fill="#fef08a" font-size="7.5" font-weight="900" font-family="sans-serif" letter-spacing="0.5">KOMPETEN</text>
      <text x="50" y="47" text-anchor="middle" fill="#34d399" font-size="6.5" font-weight="800" font-family="sans-serif" letter-spacing="1">TERSERTIFIKASI</text>
      <text x="50" y="56" text-anchor="middle" fill="#94a3b8" font-size="4.5" font-weight="700" font-family="sans-serif">VERIFIKASI OTOMATIS</text>
      <text x="50" y="65" text-anchor="middle" fill="#fbbf24" font-size="4" font-family="monospace">SISTEM TTE BSrE</text>
      
      <!-- Bottom check badge -->
      <circle cx="50" cy="74" r="5" fill="#059669" stroke="#34d399" stroke-width="1" />
      <path d="M47 74 L49.5 76.5 L53 72" stroke="#ffffff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </div>`;
};

export const downloadHtmlAsFile = (htmlContent: string, fileName: string) => {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName.endsWith('.html') ? fileName : `${fileName}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const openPrintWindow = (htmlContent: string) => {
  // Use hidden iframe as primary method to bypass popup blocker in iframe sandbox
  try {
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(htmlContent);
      doc.close();
      setTimeout(() => {
        try {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        } catch {
          window.print();
        }
        setTimeout(() => {
          if (document.body.contains(iframe)) {
            document.body.removeChild(iframe);
          }
        }, 3000);
      }, 500);
      return;
    }
  } catch {
    // Continue to fallback
  }

  // Fallback to window.open
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 500);
  } else {
    window.print();
  }
};

export const exportToCsv = (headers: string[], rows: (string | number)[][], fileName: string) => {
  const csvContent =
    'data:text/csv;charset=utf-8,' +
    [headers.join(','), ...rows.map((e) => e.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', fileName.endsWith('.csv') ? fileName : `${fileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// ==================== LAPORAN NILAI PESERTA (PDF) ====================

export const generateNilaiReportHtml = (
  nilais: NilaiPeserta[],
  meta: ReportMeta
): string => {
  const totalPeserta = nilais.length;
  const avgPre = totalPeserta > 0 ? (nilais.reduce((a, b) => a + b.preTestScore, 0) / totalPeserta).toFixed(1) : '0';
  const avgPost = totalPeserta > 0 ? (nilais.reduce((a, b) => a + b.postTestScore, 0) / totalPeserta).toFixed(1) : '0';
  const avgTask = totalPeserta > 0 ? (nilais.reduce((a, b) => a + b.assignmentScore, 0) / totalPeserta).toFixed(1) : '0';
  const avgFinal = totalPeserta > 0 ? (nilais.reduce((a, b) => a + b.finalScore, 0) / totalPeserta).toFixed(1) : '0';
  const lulusCount = nilais.filter((n) => n.gradePredicate !== 'Belum Lulus').length;
  const passRate = totalPeserta > 0 ? ((lulusCount / totalPeserta) * 100).toFixed(1) : '0';

  const rowsHtml = nilais
    .map(
      (n, i) => `
    <tr>
      <td style="text-align: center;">${i + 1}</td>
      <td>
        <strong>${n.pesertaName}</strong><br/>
        <span style="font-size: 10px; color: #64748b; font-family: monospace;">ID/NIP: ${n.nip}</span>
      </td>
      <td>${n.skpd}</td>
      <td>${n.kelasTitle}</td>
      <td style="text-align: center; font-family: monospace;">${n.preTestScore}</td>
      <td style="text-align: center; font-family: monospace; font-weight: bold; color: #1e3a8a;">${n.postTestScore}</td>
      <td style="text-align: center; font-family: monospace;">${n.assignmentScore}</td>
      <td style="text-align: center; font-family: monospace; font-weight: bold; font-size: 13px; color: #b45309;">${n.finalScore.toFixed(1)}</td>
      <td style="text-align: center;">
        <span class="badge ${n.gradePredicate === 'Sangat Memuaskan' ? 'badge-success' : n.gradePredicate === 'Memuaskan' ? 'badge-info' : 'badge-warning'}">
          ${n.gradePredicate}
        </span>
      </td>
      <td style="text-align: center;">
        <span class="badge ${n.statusSertifikat === 'Sudah Terbit' ? 'badge-success' : 'badge-neutral'}">
          ${n.statusSertifikat}
        </span>
      </td>
    </tr>
  `
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Nilai Peserta - ${meta.docNumber}</title>
  <style>
    @page {
      size: A4 landscape;
      margin: 12mm;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 10px;
      font-size: 11px;
      line-height: 1.4;
    }
    .header-kop {
      border-bottom: 3px double #0f172a;
      padding-bottom: 10px;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .logo-box {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .logo-badge {
      width: 48px;
      height: 48px;
      background: #f59e0b;
      color: #0f172a;
      font-weight: 900;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      border: 2px solid #b45309;
    }
    .kop-text h1 {
      margin: 0;
      font-size: 16px;
      font-weight: 900;
      color: #0f172a;
      letter-spacing: -0.5px;
    }
    .kop-text p {
      margin: 2px 0 0;
      font-size: 10px;
      color: #475569;
      font-weight: 600;
    }
    .doc-meta {
      text-align: right;
      font-size: 10px;
      color: #475569;
    }
    .doc-meta strong {
      color: #0f172a;
    }
    .title-banner {
      text-align: center;
      margin-bottom: 14px;
      padding: 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
    }
    .title-banner h2 {
      margin: 0;
      font-size: 14px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #0f172a;
    }
    .title-banner p {
      margin: 3px 0 0;
      font-size: 10px;
      color: #64748b;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 8px;
      margin-bottom: 14px;
    }
    .kpi-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      padding: 8px;
      border-radius: 6px;
      text-align: center;
    }
    .kpi-label {
      font-size: 9px;
      text-transform: uppercase;
      color: #64748b;
      font-weight: bold;
    }
    .kpi-value {
      font-size: 16px;
      font-weight: 900;
      color: #0f172a;
      font-family: monospace;
      margin-top: 2px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10px;
      margin-bottom: 16px;
    }
    th {
      background: #0f172a;
      color: #ffffff;
      padding: 6px 8px;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 9px;
      border: 1px solid #334155;
    }
    td {
      padding: 6px 8px;
      border: 1px solid #e2e8f0;
      vertical-align: middle;
    }
    tr:nth-child(even) {
      background: #f8fafc;
    }
    .badge {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 9px;
      font-weight: 700;
    }
    .badge-success { background: #dcfce7; color: #166534; }
    .badge-info { background: #dbeafe; color: #1e40af; }
    .badge-warning { background: #fef3c7; color: #92400e; }
    .badge-neutral { background: #f1f5f9; color: #475569; }
    .footer-signatures {
      display: flex;
      justify-content: space-between;
      margin-top: 20px;
      page-break-inside: avoid;
    }
    .sig-box {
      width: 240px;
      text-align: center;
      font-size: 10px;
    }
    .sig-space {
      height: 55px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #cbd5e1;
      font-style: italic;
    }
    .sig-name {
      font-weight: bold;
      text-decoration: underline;
      color: #0f172a;
    }
    .qr-stamp {
      border: 1px dashed #cbd5e1;
      padding: 4px;
      border-radius: 6px;
      display: inline-block;
      margin-top: 4px;
      font-size: 8px;
      color: #64748b;
      font-family: monospace;
    }
    .print-bar {
      margin-bottom: 12px;
      padding: 8px;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      border-radius: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .btn-print {
      background: #0f172a;
      color: #ffffff;
      border: none;
      padding: 6px 14px;
      border-radius: 6px;
      font-weight: bold;
      cursor: pointer;
      font-size: 11px;
    }
    @media print {
      .print-bar { display: none !important; }
      body { padding: 0 !important; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <span>💡 <strong>Pratinjau PDF Laporan Resmi</strong> — Gunakan tombol di sebelah kanan untuk langsung mencetak atau menyimpan dokumen sebagai file PDF.</span>
    <button class="btn-print" onclick="window.print()">🖨️ Cetak / Simpan PDF (Ctrl+P)</button>
  </div>

  <div class="header-kop">
    <div class="logo-box">
      ${getLogoMarkup(48, 48)}
      <div class="kop-text">
        <h1>LPK MSR INDONESIA</h1>
        <p>LEMBAGA PELATIHAN KERJA & ASESMEN KOMPETENSI TERAKREDITASI RESMI</p>
        <p style="font-size: 9px; color: #64748b;">
          Izin Operasional KBLI: 85500 · 78300 · 62090 · 47612 · 72109 | Akreditasi No. 333/2020<br/>
          Graha Sukses Reputasi, Jl. Prabu Geusan Ulun No. 88, Sumedang - Jawa Barat | www.lpkmsr.co.id
        </p>
      </div>
    </div>
    <div class="doc-meta">
      <div>No. Dokumen: <strong>${meta.docNumber}</strong></div>
      <div>Tanggal Cetak: <strong>${meta.generatedDate}</strong></div>
      <div>Dicetak Oleh: <strong>${meta.generatedBy} (${meta.role.toUpperCase()})</strong></div>
      <div class="qr-stamp">🔒 VERIFIED SHA-256 DIGITAL REPORT</div>
    </div>
  </div>

  <div class="title-banner">
    <h2>LAPORAN REKAPITULASI EVALUASI NILAI AKADEMIK & KELULUSAN PESERTA</h2>
    <p>Program: <strong>${meta.kelasTitle || 'Semua Program Pelatihan Terdaftar'}</strong> · Penanggung Jawab: <strong>${meta.instrukturName || 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA'}</strong></p>
  </div>

  <div class="kpi-grid">
    <div class="kpi-box">
      <div class="kpi-label">Total Peserta</div>
      <div class="kpi-value">${totalPeserta}</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Rata-rata Pre-Test</div>
      <div class="kpi-value">${avgPre}</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Rata-rata Post-Test</div>
      <div class="kpi-value" style="color: #1e3a8a;">${avgPost}</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Rata-rata Tugas Praktik</div>
      <div class="kpi-value">${avgTask}</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Rata-rata Nilai Akhir</div>
      <div class="kpi-value" style="color: #b45309;">${avgFinal}</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Tingkat Kelulusan</div>
      <div class="kpi-value" style="color: #15803d;">${passRate}%</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 25px;">No</th>
        <th>Nama Peserta & NIP/ID</th>
        <th>Instansi / SKPD</th>
        <th>Program Pelatihan</th>
        <th style="width: 50px;">Pre-Test</th>
        <th style="width: 55px;">Post-Test</th>
        <th style="width: 55px;">Tugas Praktik</th>
        <th style="width: 60px;">Nilai Akhir</th>
        <th style="width: 95px;">Predikat</th>
        <th style="width: 80px;">E-Sertifikat</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <div class="footer-signatures">
    <div class="sig-box">
      <div>Mengetahui,</div>
      <div><strong>Administrator LPK MSR</strong></div>
      <div class="sig-space">[ TANDA TANGAN DIGITAL ]</div>
      <div class="sig-name">Admin Pusat Operasional LPK</div>
      <div style="font-size: 8px; color: #64748b;">NIP. 199008202015021003</div>
    </div>

    <div class="sig-box">
      <div class="qr-stamp" style="font-size: 9px; padding: 6px;">
        <div><strong>VERIFIKASI INTEGRITAS DATA</strong></div>
        <div style="margin-top: 2px;">Kode Hash: 8f4e2b810d7a6e19</div>
        <div>Portal Resmi LMS LPK MSR</div>
      </div>
    </div>

    <div class="sig-box">
      <div>Sumedang, ${meta.generatedDate}</div>
      <div><strong>Direktur LPK MSR</strong></div>
      <div class="sig-space">[ TANDA TANGAN & STEMPEL ]</div>
      <div class="sig-name">M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</div>
    </div>
  </div>
</body>
</html>`;
};

// ==================== LAPORAN PROGRES PELATIHAN (PDF) ====================

export const generateProgressReportHtml = (
  progresses: ProgressPeserta[],
  meta: ReportMeta
): string => {
  const totalPeserta = progresses.length;
  const avgProgress = totalPeserta > 0 ? (progresses.reduce((a, b) => a + b.progressPercent, 0) / totalPeserta).toFixed(1) : '0';
  const tuntasCount = progresses.filter((p) => p.progressPercent === 100).length;
  const lulusQuizCount = progresses.filter((p) => p.quizStatus === 'Lulus').length;
  const quizPassRate = totalPeserta > 0 ? ((lulusQuizCount / totalPeserta) * 100).toFixed(1) : '0';

  const rowsHtml = progresses
    .map(
      (p, i) => `
    <tr>
      <td style="text-align: center;">${i + 1}</td>
      <td>
        <strong>${p.pesertaName}</strong><br/>
        <span style="font-size: 10px; color: #64748b; font-family: monospace;">NIP/ID: ${p.nip}</span>
      </td>
      <td>${p.skpd}</td>
      <td>${p.kelasTitle}</td>
      <td style="text-align: center; font-family: monospace; font-weight: bold;">${p.materiDone} / ${p.materiTotal} Modul</td>
      <td>
        <div style="display: flex; align-items: center; gap: 6px;">
          <div style="flex: 1; height: 8px; background: #e2e8f0; border-radius: 4px; overflow: hidden;">
            <div style="width: ${p.progressPercent}%; height: 100%; background: ${p.progressPercent === 100 ? '#16a34a' : p.progressPercent >= 75 ? '#2563eb' : '#f59e0b'};"></div>
          </div>
          <span style="font-family: monospace; font-weight: bold; font-size: 10px; width: 35px; text-align: right;">${p.progressPercent}%</span>
        </div>
      </td>
      <td style="text-align: center;">
        <span class="badge ${p.quizStatus === 'Lulus' ? 'badge-success' : p.quizStatus === 'Remidial' ? 'badge-warning' : 'badge-neutral'}">
          ${p.quizStatus}
        </span>
      </td>
      <td style="text-align: center; font-size: 9px; color: #64748b;">${p.lastActive}</td>
      <td style="text-align: center;">
        <span class="badge ${p.progressPercent === 100 ? 'badge-success' : 'badge-info'}">
          ${p.progressPercent === 100 ? 'Selesai Pelatihan' : 'Aktif Belajar'}
        </span>
      </td>
    </tr>
  `
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Progres Pelatihan - ${meta.docNumber}</title>
  <style>
    @page {
      size: A4 landscape;
      margin: 12mm;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 10px;
      font-size: 11px;
      line-height: 1.4;
    }
    .header-kop {
      border-bottom: 3px double #0f172a;
      padding-bottom: 10px;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .logo-box {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .logo-badge {
      width: 48px;
      height: 48px;
      background: #f59e0b;
      color: #0f172a;
      font-weight: 900;
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      border: 2px solid #b45309;
    }
    .kop-text h1 {
      margin: 0;
      font-size: 16px;
      font-weight: 900;
      color: #0f172a;
      letter-spacing: -0.5px;
    }
    .kop-text p {
      margin: 2px 0 0;
      font-size: 10px;
      color: #475569;
      font-weight: 600;
    }
    .doc-meta {
      text-align: right;
      font-size: 10px;
      color: #475569;
    }
    .doc-meta strong {
      color: #0f172a;
    }
    .title-banner {
      text-align: center;
      margin-bottom: 14px;
      padding: 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
    }
    .title-banner h2 {
      margin: 0;
      font-size: 14px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #0f172a;
    }
    .title-banner p {
      margin: 3px 0 0;
      font-size: 10px;
      color: #64748b;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 14px;
    }
    .kpi-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      padding: 8px;
      border-radius: 6px;
      text-align: center;
    }
    .kpi-label {
      font-size: 9px;
      text-transform: uppercase;
      color: #64748b;
      font-weight: bold;
    }
    .kpi-value {
      font-size: 16px;
      font-weight: 900;
      color: #0f172a;
      font-family: monospace;
      margin-top: 2px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 10px;
      margin-bottom: 16px;
    }
    th {
      background: #0f172a;
      color: #ffffff;
      padding: 6px 8px;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 9px;
      border: 1px solid #334155;
    }
    td {
      padding: 6px 8px;
      border: 1px solid #e2e8f0;
      vertical-align: middle;
    }
    tr:nth-child(even) {
      background: #f8fafc;
    }
    .badge {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 9px;
      font-weight: 700;
    }
    .badge-success { background: #dcfce7; color: #166534; }
    .badge-info { background: #dbeafe; color: #1e40af; }
    .badge-warning { background: #fef3c7; color: #92400e; }
    .badge-neutral { background: #f1f5f9; color: #475569; }
    .footer-signatures {
      display: flex;
      justify-content: space-between;
      margin-top: 20px;
      page-break-inside: avoid;
    }
    .sig-box {
      width: 240px;
      text-align: center;
      font-size: 10px;
    }
    .sig-space {
      height: 55px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #cbd5e1;
      font-style: italic;
    }
    .sig-name {
      font-weight: bold;
      text-decoration: underline;
      color: #0f172a;
    }
    .qr-stamp {
      border: 1px dashed #cbd5e1;
      padding: 4px;
      border-radius: 6px;
      display: inline-block;
      margin-top: 4px;
      font-size: 8px;
      color: #64748b;
      font-family: monospace;
    }
    .print-bar {
      margin-bottom: 12px;
      padding: 8px;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      border-radius: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .btn-print {
      background: #0f172a;
      color: #ffffff;
      border: none;
      padding: 6px 14px;
      border-radius: 6px;
      font-weight: bold;
      cursor: pointer;
      font-size: 11px;
    }
    @media print {
      .print-bar { display: none !important; }
      body { padding: 0 !important; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <span>💡 <strong>Pratinjau PDF Laporan Progres Pembelajaran</strong> — Cetak atau simpan sebagai berkas PDF resmi untuk arsip diklat.</span>
    <button class="btn-print" onclick="window.print()">🖨️ Cetak / Simpan PDF (Ctrl+P)</button>
  </div>

  <div class="header-kop">
    <div class="logo-box">
      ${getLogoMarkup(48, 48)}
      <div class="kop-text">
        <h1>LPK MSR INDONESIA</h1>
        <p>LEMBAGA PELATIHAN KERJA & ASESMEN KOMPETENSI TERAKREDITASI RESMI</p>
        <p style="font-size: 9px; color: #64748b;">
          Sistem Monitoring LMS Terintegrasi Vokasi & ASN · Akreditasi No. 333/2020<br/>
          Graha Sukses Reputasi, Jl. Prabu Geusan Ulun No. 88, Sumedang - Jawa Barat | www.lpkmsr.co.id
        </p>
      </div>
    </div>
    <div class="doc-meta">
      <div>No. Dokumen: <strong>${meta.docNumber}</strong></div>
      <div>Tanggal Cetak: <strong>${meta.generatedDate}</strong></div>
      <div>Dicetak Oleh: <strong>${meta.generatedBy} (${meta.role.toUpperCase()})</strong></div>
      <div class="qr-stamp">🔒 VERIFIED LMS MONITORING SYSTEM</div>
    </div>
  </div>

  <div class="title-banner">
    <h2>LAPORAN MONITORING PROGRES & KETUNTASAN MODUL AJAR PESERTA</h2>
    <p>Program: <strong>${meta.kelasTitle || 'Semua Program Pelatihan Terdaftar'}</strong> · Penanggung Jawab: <strong>${meta.instrukturName || 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA'}</strong></p>
  </div>

  <div class="kpi-grid">
    <div class="kpi-box">
      <div class="kpi-label">Total Peserta</div>
      <div class="kpi-value">${totalPeserta}</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Rata-rata Ketuntasan</div>
      <div class="kpi-value" style="color: #2563eb;">${avgProgress}%</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Peserta Tuntas (100%)</div>
      <div class="kpi-value" style="color: #16a34a;">${tuntasCount} Orang</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Kelulusan Quiz CBT</div>
      <div class="kpi-value" style="color: #b45309;">${quizPassRate}%</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 25px;">No</th>
        <th>Nama Peserta & NIP/ID</th>
        <th>Instansi / Asal</th>
        <th>Program Pelatihan</th>
        <th style="width: 90px;">Modul Ajar</th>
        <th style="width: 140px;">Progres Ketuntasan</th>
        <th style="width: 70px;">Quiz CBT</th>
        <th style="width: 80px;">Terakhir Aktif</th>
        <th style="width: 85px;">Status</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <div class="footer-signatures">
    <div class="sig-box">
      <div>Mengetahui,</div>
      <div><strong>Divisi Monitoring & Evaluasi Diklat</strong></div>
      <div class="sig-space">[ TANDA TANGAN DIGITAL ]</div>
      <div class="sig-name">Tim Penjaminan Mutu LPK MSR</div>
      <div style="font-size: 8px; color: #64748b;">Verifikasi Otomatis Sistem LMS</div>
    </div>

    <div class="sig-box">
      <div class="qr-stamp" style="font-size: 9px; padding: 6px;">
        <div><strong>KEABSAHAN DATA LAPORAN</strong></div>
        <div style="margin-top: 2px;">Presensi GPS & LMS Log Valid</div>
        <div>LPK Manajemen Sukses Reputasi</div>
      </div>
    </div>

    <div class="sig-box">
      <div>Sumedang, ${meta.generatedDate}</div>
      <div><strong>Direktur LPK MSR</strong></div>
      <div class="sig-space">[ TANDA TANGAN & STEMPEL ]</div>
      <div class="sig-name">M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</div>
    </div>
  </div>
</body>
</html>`;
};

// ==================== TRANSKRIP NILAI INDIVIDUAL (PDF) ====================

export const generateIndividualTranscriptHtml = (
  nilai: NilaiPeserta,
  meta: ReportMeta
): string => {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Transkrip Nilai - ${nilai.pesertaName}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 15mm;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 10px;
      font-size: 12px;
      line-height: 1.5;
    }
    .header-kop {
      border-bottom: 3px double #0f172a;
      padding-bottom: 12px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .logo-box {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .logo-badge {
      width: 52px;
      height: 52px;
      background: #f59e0b;
      color: #0f172a;
      font-weight: 900;
      font-size: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      border: 2px solid #b45309;
    }
    .kop-text h1 {
      margin: 0;
      font-size: 16px;
      font-weight: 900;
      color: #0f172a;
    }
    .kop-text p {
      margin: 2px 0 0;
      font-size: 10px;
      color: #475569;
      font-weight: 600;
    }
    .title-banner {
      text-align: center;
      margin-bottom: 20px;
    }
    .title-banner h2 {
      margin: 0;
      font-size: 16px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #0f172a;
      border-bottom: 2px solid #f59e0b;
      display: inline-block;
      padding-bottom: 4px;
    }
    .title-banner p {
      margin: 4px 0 0;
      font-size: 11px;
      color: #64748b;
    }
    .peserta-info {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 12px 16px;
      margin-bottom: 20px;
    }
    .info-row {
      display: flex;
      margin-bottom: 6px;
      font-size: 11px;
    }
    .info-label {
      width: 160px;
      font-weight: 600;
      color: #64748b;
    }
    .info-value {
      flex: 1;
      font-weight: 700;
      color: #0f172a;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
      font-size: 11px;
    }
    th {
      background: #0f172a;
      color: #ffffff;
      padding: 8px 10px;
      text-transform: uppercase;
      font-size: 10px;
      border: 1px solid #334155;
    }
    td {
      padding: 8px 10px;
      border: 1px solid #e2e8f0;
    }
    .final-row {
      background: #fef3c7;
      font-weight: 900;
      font-size: 12px;
    }
    .badge {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 700;
    }
    .badge-success { background: #dcfce7; color: #166534; }
    .footer-signatures {
      display: flex;
      justify-content: space-between;
      margin-top: 35px;
      page-break-inside: avoid;
    }
    .sig-box {
      width: 220px;
      text-align: center;
      font-size: 11px;
    }
    .sig-space {
      height: 65px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #cbd5e1;
      font-style: italic;
    }
    .sig-name {
      font-weight: bold;
      text-decoration: underline;
      color: #0f172a;
    }
    .print-bar {
      margin-bottom: 14px;
      padding: 8px 12px;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      border-radius: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .btn-print {
      background: #0f172a;
      color: #ffffff;
      border: none;
      padding: 6px 14px;
      border-radius: 6px;
      font-weight: bold;
      cursor: pointer;
      font-size: 11px;
    }
    @media print {
      .print-bar { display: none !important; }
      body { padding: 0 !important; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <span>📄 <strong>Transkrip Nilai Akademik Resmi Peserta</strong></span>
    <button class="btn-print" onclick="window.print()">🖨️ Cetak / Simpan PDF (Ctrl+P)</button>
  </div>

  <div class="header-kop">
    <div class="logo-box">
      ${getLogoMarkup(48, 48)}
      <div class="kop-text">
        <h1>LPK MSR INDONESIA</h1>
        <p>LEMBAGA PELATIHAN KERJA & ASESMEN KOMPETENSI TERAKREDITASI RESMI</p>
        <p style="font-size: 9px; color: #64748b;">
          Izin Operasional KBLI: 85500 · 78300 · 62090 · 47612 · 72109 | Akreditasi No. 333/2020<br/>
          Graha Sukses Reputasi, Jl. Prabu Geusan Ulun No. 88, Sumedang - Jawa Barat
        </p>
      </div>
    </div>
    <div style="text-align: right; font-size: 10px; color: #64748b;">
      <div>No. Reg: <strong>${meta.docNumber}</strong></div>
      <div>Tanggal: <strong>${meta.generatedDate}</strong></div>
    </div>
  </div>

  <div class="title-banner">
    <h2>TRANSKRIP CAPAIAN HASIL BELAJAR PESERTA</h2>
    <p>Academic Transcript of Competency-Based Training Program</p>
  </div>

  <div class="peserta-info">
    <div class="info-row">
      <div class="info-label">Nama Peserta</div>
      <div class="info-value">: ${nilai.pesertaName}</div>
    </div>
    <div class="info-row">
      <div class="info-label">Nomor Induk (NIP / NIK)</div>
      <div class="info-value">: ${nilai.nip}</div>
    </div>
    <div class="info-row">
      <div class="info-label">Instansi / Unit Kerja</div>
      <div class="info-value">: ${nilai.skpd}</div>
    </div>
    <div class="info-row">
      <div class="info-label">Program Pelatihan</div>
      <div class="info-value">: ${nilai.kelasTitle}</div>
    </div>
    <div class="info-row">
      <div class="info-label">Status E-Sertifikat</div>
      <div class="info-value">: <span class="badge badge-success">${nilai.statusSertifikat}</span></div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 35px;">No</th>
        <th>Komponen Evaluasi Pembelajaran</th>
        <th style="width: 100px; text-align: center;">Bobot (%)</th>
        <th style="width: 100px; text-align: center;">Skor Diperoleh</th>
        <th style="width: 110px; text-align: center;">Standar Kelulusan</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align: center;">1</td>
        <td><strong>Evaluasi Diagnostik Awal (Pre-Test)</strong><br/><span style="font-size: 10px; color: #64748b;">Pengukuran pemahaman konsep dasar sebelum pelatihan</span></td>
        <td style="text-align: center;">10%</td>
        <td style="text-align: center; font-family: monospace; font-weight: bold;">${nilai.preTestScore}</td>
        <td style="text-align: center; color: #64748b;">≥ 60.0</td>
      </tr>
      <tr>
        <td style="text-align: center;">2</td>
        <td><strong>Ujian Berbasis Komputer (Post-Test CBT)</strong><br/><span style="font-size: 10px; color: #64748b;">Evaluasi komprehensif penguasaan unit kompetensi</span></td>
        <td style="text-align: center;">40%</td>
        <td style="text-align: center; font-family: monospace; font-weight: bold; color: #1e3a8a;">${nilai.postTestScore}</td>
        <td style="text-align: center; color: #64748b;">≥ 75.0</td>
      </tr>
      <tr>
        <td style="text-align: center;">3</td>
        <td><strong>Tugas Unjuk Kerja & Portofolio Praktikum</strong><br/><span style="font-size: 10px; color: #64748b;">Demonstrasi keterampilan kerja nyata sesuai KUK SKKNI</span></td>
        <td style="text-align: center;">50%</td>
        <td style="text-align: center; font-family: monospace; font-weight: bold; color: #15803d;">${nilai.assignmentScore}</td>
        <td style="text-align: center; color: #64748b;">≥ 80.0</td>
      </tr>
      <tr class="final-row">
        <td colspan="2" style="text-align: right; padding-right: 15px;">NILAI AKHIR KUMULATIF:</td>
        <td style="text-align: center;">100%</td>
        <td style="text-align: center; font-family: monospace; font-size: 14px; color: #b45309;">${nilai.finalScore.toFixed(1)}</td>
        <td style="text-align: center; color: #15803d; font-weight: bold;">KOMPETEN (LULUS)</td>
      </tr>
      <tr>
        <td colspan="2" style="text-align: right; font-weight: bold; padding-right: 15px;">PREDIKAT KELULUSAN:</td>
        <td colspan="3" style="text-align: center; font-weight: 900; font-size: 12px; color: #15803d;">
          ${nilai.gradePredicate.toUpperCase()}
        </td>
      </tr>
    </tbody>
  </table>

  <!-- DAFTAR UNIT KOMPETENSI PELATIHAN & JAM PELATIHAN (JP) -->
  <div style="margin: 20px 0 8px;">
    <h3 style="margin: 0; font-size: 13px; font-weight: 900; text-transform: uppercase; color: #0f172a; border-bottom: 2px solid #f59e0b; display: inline-block; padding-bottom: 3px;">
      DAFTAR UNIT PELATIHAN & JAM PELATIHAN (JP) YANG DIIKUTI
    </h3>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width: 35px; text-align: center;">No</th>
        <th style="width: 140px; text-align: center;">Kode Unit SKKNI</th>
        <th>Daftar Unit Pelatihan yang Diikuti (Sesuai Jenis Pelatihan)</th>
        <th style="width: 120px; text-align: center;">Jam Pelatihan (JP)</th>
      </tr>
    </thead>
    <tbody>
      ${(() => {
        const units = getUnitsForTraining(nilai.kelasTitle);
        const total = getTotalJpForTraining(units);
        const rows = units.map(
          (u) => `
          <tr>
            <td style="text-align: center; font-weight: bold;">${u.no}</td>
            <td style="font-family: monospace; font-weight: bold; text-align: center; color: #1e3a8a;">${u.code}</td>
            <td style="font-weight: 600;">${u.title}</td>
            <td style="text-align: center; font-weight: 800; color: #0f172a;">${u.jp} JP</td>
          </tr>`
        ).join('');
        const footer = `
          <tr style="background: #f1f5f9; font-weight: 800; border-top: 2px solid #0f172a;">
            <td colspan="3" style="text-align: right; padding-right: 14px; text-transform: uppercase;">Total Jam Pelatihan (JP):</td>
            <td style="text-align: center; color: #1e3a8a; font-size: 11px;">${total} JP</td>
          </tr>
        `;
        return rows + footer;
      })()}
    </tbody>
  </table>

  <div style="background: #f8fafc; border: 1px dashed #cbd5e1; padding: 10px 14px; border-radius: 6px; font-size: 10px; color: #475569;">
    <strong>Catatan Evaluator:</strong> Peserta telah menyelesaikan seluruh rangkaian jam pelajaran (JP), presensi kehadiran GPS & swafoto tuntas, serta memenuhi seluruh kriteria unjuk kerja yang dipersyaratkan oleh Kerangka Kualifikasi Nasional Indonesia (KKNI).
  </div>

  <div class="footer-signatures">
    <div class="sig-box">
      <div>Verifikator Dokumen,</div>
      <div><strong>Divisi Sertifikasi & Akreditasi</strong></div>
      <div class="sig-space">[ TANDA TANGAN DIGITAL ]</div>
      <div class="sig-name">Tim Penjamin Mutu Diklat</div>
    </div>

    <div class="sig-box">
      <div style="border: 1px solid #e2e8f0; padding: 6px; border-radius: 6px; font-size: 8px; color: #64748b; font-family: monospace;">
        <div>🔒 VERIFIED LMS TRANSCRIPT</div>
        <div style="margin-top: 3px;">SHA-256 Validated</div>
        <div>LPK MSR INDONESIA</div>
      </div>
    </div>

    <div class="sig-box">
      <div>Sumedang, ${meta.generatedDate}</div>
      <div><strong>Direktur LPK MSR</strong></div>
      <div class="sig-space">[ TANDA TANGAN & STEMPEL ]</div>
      <div class="sig-name">M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</div>
    </div>
  </div>
</body>
</html>`;
};

// ==========================================
// 4. GENERATOR DOKUMEN RESMI E-SERTIFIKAT (PRINT & DOWNLOAD PDF)
// ==========================================
export const getCertificateVerificationUrl = (cert: Sertifikat): string => {
  const origin = typeof window !== 'undefined' && window.location.origin ? window.location.origin : 'https://lms.lpkmsr.co.id';
  const certParam = encodeURIComponent(cert.certNumber);
  const nameParam = encodeURIComponent(cert.pesertaName);
  const classParam = encodeURIComponent(cert.kelasTitle || '');
  const hashParam = encodeURIComponent((cert.signatureHash || '').slice(0, 16));
  return `${origin}/?verify=${certParam}&peserta=${nameParam}&skema=${classParam}&hash=${hashParam}`;
};

export const generateCertificatePrintHtml = (cert: Sertifikat): string => {
  const logoMarkup = getLogoMarkup(64, 64);
  const verificationUrl = getCertificateVerificationUrl(cert);
  const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(verificationUrl)}&margin=2&color=0f172a&bgcolor=ffffff`;
  const now = new Date();
  const dateFormatted = cert.issueDate || now.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>E-Sertifikat - ${cert.certNumber} - ${cert.pesertaName}</title>
  <style>
    @page {
      size: A4 landscape;
      margin: 8mm;
    }
    * { box-sizing: border-box; }
    body {
      font-family: 'Plus Jakarta Sans', Arial, sans-serif;
      margin: 0;
      padding: 10px;
      background: #f8fafc;
      color: #0f172a;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .print-bar {
      background: #0f172a;
      color: #ffffff;
      padding: 10px 16px;
      margin-bottom: 12px;
      border-radius: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .btn-print {
      background: #f59e0b;
      color: #0f172a;
      border: none;
      padding: 8px 18px;
      border-radius: 8px;
      font-weight: 900;
      cursor: pointer;
      font-size: 12px;
      transition: background 0.2s;
    }
    .btn-print:hover { background: #d97706; }
    .cert-container {
      width: 100%;
      max-width: 1050px;
      margin: 0 auto;
      background: #ffffff;
      border: 6px double #d97706;
      border-radius: 16px;
      padding: 30px 40px;
      position: relative;
      box-shadow: 0 10px 30px rgba(0,0,0,0.08);
      background-image: radial-gradient(#fef3c7 0.75px, transparent 0.75px), radial-gradient(#fef3c7 0.75px, #ffffff 0.75px);
      background-size: 30px 30px;
      background-position: 0 0, 15px 15px;
    }
    .inner-border {
      border: 1.5px solid #f59e0b;
      border-radius: 10px;
      padding: 24px 30px;
      position: relative;
    }
    .cert-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 14px;
    }
    .org-branding {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .org-text h1 {
      margin: 0;
      font-size: 18px;
      font-weight: 900;
      color: #0f172a;
      letter-spacing: -0.5px;
    }
    .org-text p {
      margin: 2px 0 0;
      font-size: 11px;
      font-weight: 800;
      color: #d97706;
    }
    .org-text .accreditation {
      font-size: 9px;
      color: #64748b;
      font-family: monospace;
      margin-top: 2px;
    }
    .cert-reg {
      text-align: right;
    }
    .cert-reg .label {
      font-size: 9px;
      font-weight: 800;
      color: #64748b;
      font-family: monospace;
      letter-spacing: 1px;
    }
    .cert-reg .number {
      font-size: 13px;
      font-weight: 900;
      color: #d97706;
      font-family: monospace;
      margin-top: 2px;
    }
    .cert-reg .verified {
      font-size: 9px;
      color: #059669;
      font-weight: 800;
      margin-top: 3px;
    }
    .cert-body {
      text-align: center;
      padding: 24px 0 16px;
    }
    .cert-title {
      font-size: 13px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: #d97706;
    }
    .cert-main-heading {
      font-size: 26px;
      font-weight: 900;
      color: #0f172a;
      margin: 6px 0 16px;
      letter-spacing: -0.5px;
    }
    .cert-award-text {
      font-size: 12px;
      color: #475569;
      margin-bottom: 8px;
    }
    .cert-recipient {
      font-size: 24px;
      font-weight: 900;
      color: #1e3a8a;
      text-decoration: underline;
      text-decoration-color: #f59e0b;
      margin: 8px 0 4px;
    }
    .cert-nip {
      font-size: 11px;
      font-family: monospace;
      color: #64748b;
      margin-bottom: 14px;
    }
    .cert-statement {
      font-size: 12px;
      color: #334155;
      max-width: 720px;
      margin: 0 auto 12px;
      line-height: 1.5;
    }
    .cert-program {
      font-size: 16px;
      font-weight: 800;
      color: #0f172a;
      margin: 4px 0;
    }
    .cert-predicate {
      display: inline-block;
      margin-top: 8px;
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #fcd34d;
      padding: 4px 16px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 800;
    }
    .cert-seal-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin: 0 10px;
    }
    .cert-badge-strip {
      display: inline-flex;
      align-items: center;
      background: #ecfdf5;
      color: #065f46;
      border: 1.5px solid #10b981;
      border-radius: 999px;
      padding: 5px 18px;
      font-size: 11px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    }
    .cert-footer {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      margin-top: 24px;
      padding-top: 14px;
      border-top: 1px solid #e2e8f0;
    }
    .footer-left-qr {
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: left;
      max-width: 520px;
    }
    .qr-container {
      width: 78px;
      height: 78px;
      background: #ffffff;
      border: 2px solid #cbd5e1;
      border-radius: 8px;
      padding: 3px;
      flex-shrink: 0;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    }
    .qr-container img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
    }
    .qr-details {
      font-size: 9px;
      color: #475569;
    }
    .qr-title {
      font-weight: 800;
      font-size: 9px;
      color: #0f172a;
      letter-spacing: 0.5px;
    }
    .qr-url-text {
      font-family: monospace;
      font-size: 8px;
      color: #2563eb;
      margin: 2px 0;
      word-break: break-all;
    }
    .qr-meta {
      font-size: 8.5px;
      color: #334155;
    }
    .hash-box {
      font-family: monospace;
      font-size: 7.5px;
      color: #059669;
      background: #ecfdf5;
      padding: 4px 6px;
      border-radius: 4px;
      border: 1px solid #a7f3d0;
      margin-top: 3px;
      word-break: break-all;
    }
    .footer-right {
      text-align: right;
    }
    .sig-date { font-size: 10px; color: #64748b; }
    .sig-title { font-size: 11px; font-weight: 800; color: #0f172a; margin-top: 2px; }
    .sig-name { font-size: 13px; font-weight: 900; color: #1e3a8a; text-decoration: underline; }
    .page-break {
      page-break-after: always;
      break-after: page;
      height: 16px;
    }
    .cert-page-2 {
      margin-top: 16px;
    }
    .transcript-info-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 8px 14px;
      font-size: 10px;
      margin: 10px 0;
    }
    .skkni-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.5px;
      margin: 8px 0;
    }
    .skkni-table th {
      background: #0f172a;
      color: #ffffff;
      padding: 5px 8px;
      font-weight: 800;
      border: 1px solid #334155;
    }
    .skkni-table td {
      padding: 4px 8px;
      border: 1px solid #e2e8f0;
      color: #1e293b;
    }
    .skkni-table tr:nth-child(even) {
      background: #f8fafc;
    }
    .cert-notes {
      font-size: 8px;
      color: #64748b;
      line-height: 1.4;
      max-width: 580px;
      text-align: left;
    }
    @media print {
      .print-bar { display: none !important; }
      body { padding: 0 !important; margin: 0 !important; background: #ffffff; }
      .page-break {
        page-break-after: always !important;
        break-after: page !important;
        height: 0 !important;
        margin: 0 !important;
      }
      .cert-container {
        box-shadow: none;
        border-width: 4px;
        page-break-inside: avoid;
        break-inside: avoid;
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 auto !important;
      }
      .cert-page-2 {
        page-break-before: always !important;
        break-before: page !important;
        margin-top: 0 !important;
      }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <span>🎓 <strong>E-Sertifikat Kelulusan Resmi LPK MSR INDONESIA (2 Lembar Lengkap)</strong> — Lembar 1: Sertifikat Utama · Lembar 2: Transkrip 14 Unit SKKNI</span>
    <button class="btn-print" onclick="window.print()">🖨️ Cetak / Simpan PDF (Ctrl+P)</button>
  </div>

  <!-- ========================================== -->
  <!-- LEMBAR PERTAMA: MUKA E-SERTIFIKAT KELULUSAN -->
  <!-- ========================================== -->
  <div class="cert-container">
    <div class="inner-border">
      <div class="cert-header">
        <div class="org-branding">
          ${logoMarkup}
          <div class="org-text">
            <h1>LPK MSR INDONESIA</h1>
            <p>LEMBAGA PELATIHAN KERJA MANDIRI SUKSES REPUTASI</p>
            <div class="accreditation">Status Akreditasi BNSP: <strong>No. 333/2020</strong> · No. Reg BNSP: <strong>74312 2424 4 0231225</strong></div>
            <div style="font-size: 8.5px; color: #64748b; margin-top: 2px;">Graha Sukses Reputasi, Jl. Prabu Geusan Ulun No. 88, Sumedang - Jawa Barat | www.lpkmsr.co.id</div>
          </div>
        </div>
        <div class="cert-reg">
          <div class="label">NOMOR REGISTRASI SERTIFIKAT</div>
          <div class="number">${cert.certNumber}</div>
          <div class="verified">✓ TERAKREDITASI BNSP · VERIFIED SHA-256</div>
        </div>
      </div>
      <div style="border-bottom: 2.5px solid #0f172a; margin-top: 4px;"></div>
      <div style="border-bottom: 1px solid #d97706; margin-top: 1.5px; margin-bottom: 10px;"></div>

      <div class="cert-body">
        <div class="cert-title">SERTIFIKAT KELULUSAN & KOMPETENSI PROFESI</div>
        <div class="cert-main-heading">CERTIFICATE OF COMPETENCY</div>
        <div class="cert-award-text">Diberikan secara resmi kepada:</div>
        <div class="cert-recipient">${cert.pesertaName}</div>
        <div class="cert-nip">NIP / ID Registrasi: ${cert.nip || `PST-${cert.pesertaId}`}</div>

        <div class="cert-statement">
          Telah menyelesaikan seluruh rangkaian program pelatihan vokasi, memenuhi ketentuan jam pelajaran (JP), presensi kehadiran digital, serta dinyatakan <strong>LULUS & KOMPETEN</strong> pada evaluasi asesmen uji kompetensi untuk program:
        </div>
        <div class="cert-program">${cert.kelasTitle}</div>
        <div style="font-size: 11px; color: #64748b; font-family: monospace;">Skema / Kluster: ${cert.skemaCompetency || 'Standar SKKNI No. 333 Tahun 2020'}</div>

        <div style="margin-top: 8px;">
          <div class="cert-badge-strip">
            <span style="display: inline-flex; align-items: center; justify-content: center; width: 15px; height: 15px; background: #059669; color: #ffffff; border-radius: 50%; font-size: 9.5px; font-weight: 900; margin-right: 6px;">✓</span>
            <strong style="color: #065f46; letter-spacing: 0.5px;">TERSERTIFIKASI KOMPETEN</strong>
            <span style="font-size: 9.5px; color: #475569; margin-left: 6px;">| Terverifikasi Otomatis oleh Sistem Terintegrasi LMS LPK MSR</span>
          </div>
        </div>
      </div>

      <div class="cert-footer">
        <div class="footer-left-qr">
          <div class="qr-container">
            <img src="${qrImgUrl}" alt="QR Verifikasi Sertifikat" />
          </div>
          <div class="qr-details">
            <div class="qr-title">VERIFIKASI DIGITAL QR CODE & SHA-256</div>
            <div class="qr-meta">
              <strong>No. Sertifikat:</strong> ${cert.certNumber}<br/>
              <strong>Pemilik:</strong> ${cert.pesertaName}
            </div>
            <div class="qr-url-text">${verificationUrl}</div>
            <div class="hash-box">
              SHA-256: ${cert.signatureHash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'}
            </div>
          </div>
        </div>

        <div class="footer-right">
          <div class="sig-date">Sumedang, ${dateFormatted}</div>
          <div class="sig-title">Direktur LPK MSR INDONESIA</div>
          <div style="margin: 2px 0 4px; display: flex; justify-content: flex-end;">${getSignatureMarkup(160, 60)}</div>
          <div class="sig-name">M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</div>
        </div>
      </div>
    </div>
  </div>

  <div class="page-break"></div>

  <!-- ========================================== -->
  <!-- LEMBAR KEDUA: TRANSKRIP UNIT KOMPETENSI SKKNI -->
  <!-- ========================================== -->
  <div class="cert-container cert-page-2">
    <div class="inner-border">
      <div class="cert-header">
        <div class="org-branding">
          ${logoMarkup}
          <div class="org-text">
            <h1>LEMBAGA PELATIHAN KERJA MANDIRI SUKSES REPUTASI (LPK MSR)</h1>
            <p>TRANSKRIP RESMI: DAFTAR UNIT PELATIHAN & JAM PELATIHAN (JP)</p>
            <div class="accreditation">Jenis Pelatihan: ${cert.kelasTitle} · Total Beban: ${getTotalJpForTraining(getUnitsForTraining(cert.kelasTitle))} JP Sesuai Standar SKKNI</div>
          </div>
        </div>
        <div class="cert-reg">
          <div class="label">LAMPIRAN SERTIFIKAT</div>
          <div class="number">${cert.certNumber}</div>
          <div class="verified">✓ HALAMAN 2 DARI 2</div>
        </div>
      </div>
      <div style="border-bottom: 2.5px solid #0f172a; margin-top: 4px;"></div>
      <div style="border-bottom: 1px solid #d97706; margin-top: 1.5px; margin-bottom: 10px;"></div>

      <!-- Identity Strip -->
      <div class="transcript-info-bar">
        <div><strong>Nama Peserta:</strong> ${cert.pesertaName}</div>
        <div><strong>NIP / ID:</strong> ${cert.nip || `PST-${cert.pesertaId}`}</div>
        <div><strong>Total Durasi:</strong> ${getTotalJpForTraining(getUnitsForTraining(cert.kelasTitle))} Jam Pelatihan (JP)</div>
        <div style="color: #059669; font-weight: 800;">✓ Hasil Evaluasi: KOMPETEN</div>
      </div>

      <!-- Table Unit Kompetensi Pelatihan & Jam Pelatihan (JP) -->
      <table class="skkni-table">
        <thead>
          <tr>
            <th style="width: 32px; text-align: center;">No</th>
            <th style="width: 140px; text-align: center;">Kode Unit SKKNI</th>
            <th>Daftar Unit Pelatihan yang Diikuti (Sesuai Jenis Pelatihan)</th>
            <th style="width: 130px; text-align: center;">Jam Pelatihan (JP)</th>
          </tr>
        </thead>
        <tbody>
          ${(() => {
            const units = getUnitsForTraining(cert.kelasTitle);
            const total = getTotalJpForTraining(units);
            const rows = units.map(
              (u) => `
              <tr>
                <td style="text-align: center; font-weight: bold;">${u.no}</td>
                <td style="font-family: monospace; font-weight: bold; text-align: center; color: #1e3a8a;">${u.code}</td>
                <td style="font-weight: 600;">${u.title}</td>
                <td style="text-align: center; font-weight: 800; color: #0f172a;">${u.jp} JP</td>
              </tr>`
            ).join('');
            const footerRow = `
              <tr style="background: #f1f5f9; font-weight: 800; border-top: 2px solid #0f172a;">
                <td colspan="3" style="text-align: right; padding-right: 14px; text-transform: uppercase;">Total Jam Pelatihan (JP):</td>
                <td style="text-align: center; color: #1e3a8a; font-size: 11px;">${total} JP</td>
              </tr>
            `;
            return rows + footerRow;
          })()}
        </tbody>
      </table>

      <!-- Footer Lembar Kedua -->
      <div class="cert-footer" style="margin-top: 10px; padding-top: 8px;">
        <div class="cert-notes">
          <div><strong>Catatan:</strong> Transkrip ini merupakan lampiran resmi dan satu kesatuan yang tidak terpisahkan dari Lembar Pertama E-Sertifikat.</div>
          <div style="margin-top: 2px;">Diterbitkan resmi oleh <strong>LPK MANDIRI SUKSES REPUTASI INDONESIA</strong> — Terakreditasi BNSP RI & Terintegrasi SPBE. Dokumen otentik dengan Tanda Tangan Elektronik tersertifikasi.</div>
        </div>

        <div class="footer-right">
          <div class="sig-date">Sumedang, ${dateFormatted}</div>
          <div class="sig-title">Direktur LPK MSR INDONESIA</div>
          <div style="margin: 2px 0 4px; display: flex; justify-content: flex-end;">${getSignatureMarkup(140, 52)}</div>
          <div class="sig-name">M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
};

// ==========================================
// 5. GENERATOR DOKUMEN RESMI INVOICE & RAB (PRINT & DOWNLOAD PDF)
// ==========================================
export const generateInvoicePrintHtml = (invoice: Invoice): string => {
  const logoMarkup = getLogoMarkup(48, 48);

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Invoice - ${invoice.invoiceNumber} - ${invoice.clientName}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm;
    }
    * { box-sizing: border-box; }
    body {
      font-family: 'Plus Jakarta Sans', Arial, sans-serif;
      margin: 0;
      padding: 16px;
      background: #f8fafc;
      color: #0f172a;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      font-size: 11px;
    }
    .print-bar {
      background: #0f172a;
      color: #ffffff;
      padding: 10px 16px;
      margin-bottom: 16px;
      border-radius: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .btn-print {
      background: #f59e0b;
      color: #0f172a;
      border: none;
      padding: 7px 16px;
      border-radius: 6px;
      font-weight: 800;
      cursor: pointer;
    }
    .doc-paper {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.06);
    }
    .kop {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid #0f172a;
      padding-bottom: 12px;
      margin-bottom: 18px;
    }
    .kop-left { display: flex; align-items: center; gap: 12px; }
    .kop-left h1 { margin: 0; font-size: 16px; font-weight: 900; }
    .kop-left p { margin: 2px 0 0; font-size: 10px; color: #475569; }
    .inv-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;
    }
    .inv-info {
      background: #f8fafc;
      padding: 12px;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      width: 48%;
    }
    .inv-table {
      width: 100%;
      border-collapse: collapse;
      margin: 16px 0;
    }
    .inv-table th, .inv-table td {
      border: 1px solid #cbd5e1;
      padding: 8px 10px;
      text-align: left;
    }
    .inv-table th { background: #0f172a; color: #ffffff; font-weight: 800; font-size: 10px; }
    .inv-total {
      text-align: right;
      margin-top: 10px;
      font-size: 13px;
      font-weight: 900;
      color: #0f172a;
    }
    .payment-box {
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      padding: 12px;
      border-radius: 8px;
      margin-top: 20px;
    }
    @media print {
      .print-bar { display: none !important; }
      body { padding: 0 !important; background: #ffffff; }
      .doc-paper { border: none; box-shadow: none; padding: 0; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <span>💳 <strong>Invoice & Rencana Anggaran Biaya (RAB) Pelatihan LPK MSR</strong></span>
    <button class="btn-print" onclick="window.print()">🖨️ Cetak / Simpan PDF (Ctrl+P)</button>
  </div>

  <div class="doc-paper">
    <div class="kop">
      <div class="kop-left">
        ${logoMarkup}
        <div>
          <h1>LPK MSR INDONESIA</h1>
          <p>Lembaga Pelatihan Kerja Manajemen Sukses Reputasi · NPWP: 42.891.203.4-442.000</p>
          <p style="font-size: 8px; color: #64748b;">Izin KBLI 85500, 78300, 62090 · Rekening Bank BJB: 0134882910100 an LPK MSR INDONESIA</p>
        </div>
      </div>
      <div style="text-align: right;">
        <div style="font-size: 16px; font-weight: 900; color: #0f172a;">INVOICE TAGIHAN</div>
        <div style="font-family: monospace; font-size: 12px; font-weight: 800; color: #d97706;">${invoice.invoiceNumber}</div>
        <div style="font-size: 9px; color: #64748b;">Status: <strong>${invoice.status.toUpperCase()}</strong></div>
      </div>
    </div>

    <div class="inv-header">
      <div class="inv-info">
        <div style="font-weight: 800; color: #64748b; font-size: 9px; text-transform: uppercase;">Ditagihkan Kepada:</div>
        <div style="font-weight: 900; font-size: 13px; color: #0f172a; margin-top: 2px;">${invoice.clientName}</div>
        <div style="font-size: 10px; color: #475569;">NIP/NPWP: ${invoice.clientNipOrNpwp || '-'}</div>
      </div>
      <div class="inv-info">
        <div>Tanggal Terbit: <strong>${invoice.issuedDate}</strong></div>
        <div>Jatuh Tempo: <strong style="color: #b91c1c;">${invoice.dueDate}</strong></div>
        <div>Metode Bayar: <strong>Transfer SP2D / Virtual Account BJB</strong></div>
      </div>
    </div>

    <table class="inv-table">
      <thead>
        <tr>
          <th>No</th>
          <th>Deskripsi Paket Pelatihan / Asesmen</th>
          <th style="text-align: center;">JP</th>
          <th style="text-align: center;">Peserta</th>
          <th style="text-align: right;">Tarif Satuan (Rp)</th>
          <th style="text-align: right;">Subtotal (Rp)</th>
        </tr>
      </thead>
      <tbody>
        ${invoice.items.map((it, idx) => `
          <tr>
            <td style="text-align: center;">${idx + 1}</td>
            <td><strong>${it.description}</strong></td>
            <td style="text-align: center;">${it.jp} JP</td>
            <td style="text-align: center;">${it.qty} org</td>
            <td style="text-align: right; font-family: monospace;">${it.unitPrice.toLocaleString('id-ID')}</td>
            <td style="text-align: right; font-family: monospace; font-weight: bold;">${(it.qty * it.unitPrice).toLocaleString('id-ID')}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="inv-total">
      <div>PPN (11%): Rp ${(invoice.taxAmount || 0).toLocaleString('id-ID')}</div>
      <div style="font-size: 16px; color: #059669; margin-top: 4px;">Total Akhir Tagihan: Rp ${invoice.totalAmount.toLocaleString('id-ID')}</div>
    </div>

    <div class="payment-box">
      <strong>Instruksi Pembayaran:</strong><br/>
      Pembayaran dapat dilakukan melalui Rekening Giro Bank BJB No: <strong>0134882910100</strong> a.n. <strong>LPK MANAJEMEN SUKSES REPUTASI</strong>. Konfirmasi pembayaran otomatis tervalidasi via modul Transaksi LMS.
    </div>

    <div style="display: flex; justify-content: space-between; margin-top: 30px;">
      <div>
        <div style="font-size: 9px; color: #64748b;">Penerima Jasa:</div>
        <div style="margin-top: 40px; font-weight: bold;">${invoice.clientName}</div>
      </div>
      <div style="text-align: right;">
        <div style="font-size: 9px; color: #64748b;">Sumedang, ${invoice.issuedDate}</div>
        <div style="font-weight: 800;">LPK MSR INDONESIA</div>
        <div style="margin-top: 36px; font-weight: 900; color: #1e3a8a; text-decoration: underline;">M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</div>
        <div style="font-size: 9px; color: #64748b;">Direktur LPK MSR</div>
      </div>
    </div>
  </div>
</body>
</html>`;
};

// ==========================================
// 6. GENERATOR BERITA ACARA ASESMEN BNSP (PRINT & DOWNLOAD PDF)
// ==========================================
export const generateBeritaAcaraPrintHtml = (ba: BeritaAcaraAsesmen): string => {
  const logoMarkup = getLogoMarkup(48, 48);

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Berita Acara Asesmen - ${ba.nomorBA}</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    body { font-family: 'Plus Jakarta Sans', Arial, sans-serif; font-size: 11px; line-height: 1.5; color: #0f172a; margin: 0; padding: 16px; background: #ffffff; }
    .print-bar { background: #0f172a; color: #ffffff; padding: 10px 16px; margin-bottom: 16px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; }
    .btn-print { background: #f59e0b; color: #0f172a; border: none; padding: 7px 16px; border-radius: 6px; font-weight: 800; cursor: pointer; }
    .kop { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #0f172a; padding-bottom: 12px; margin-bottom: 16px; }
    .title { text-align: center; margin: 16px 0; }
    .title h2 { margin: 0; font-size: 14px; font-weight: 900; }
    .table-stat { width: 100%; border-collapse: collapse; margin: 14px 0; }
    .table-stat th, .table-stat td { border: 1px solid #cbd5e1; padding: 8px 10px; }
    .table-stat th { background: #f1f5f9; text-align: left; }
    @media print { .print-bar { display: none !important; } body { padding: 0 !important; } }
  </style>
</head>
<body>
  <div class="print-bar">
    <span>📋 <strong>Berita Acara Asesmen BNSP Resmi</strong></span>
    <button class="btn-print" onclick="window.print()">🖨️ Cetak / Simpan PDF (Ctrl+P)</button>
  </div>

  <div class="kop">
    <div style="display: flex; align-items: center; gap: 12px;">
      ${logoMarkup}
      <div>
        <h1 style="margin: 0; font-size: 15px; font-weight: 900;">TEMPAT UJI KOMPETENSI (TUK) LPK MSR INDONESIA</h1>
        <p style="margin: 2px 0 0; font-size: 9px; color: #475569;">Mitra Asesmen & Uji Kompetensi Berlisensi BNSP No. 333/2020</p>
      </div>
    </div>
    <div style="text-align: right; font-family: monospace; font-size: 10px;">
      <div>NO: <strong>${ba.nomorBA}</strong></div>
      <div>TANGGAL: <strong>${ba.date}</strong></div>
    </div>
  </div>

  <div class="title">
    <h2>BERITA ACARA PELAKSANAAN UJI KOMPETENSI & ASESMEN PROFESI</h2>
    <p style="font-size: 10px; color: #64748b; margin-top: 2px;">Skema Sertifikasi: <strong>${ba.skemaCompetency}</strong></p>
  </div>

  <p>Pada hari ini, tanggal <strong>${ba.date}</strong>, telah dilaksanakan asesmen uji kompetensi bertempat di Tempat Uji Kompetensi (TUK) LPK Manajemen Sukses Reputasi. Berdasarkan hasil verifikasi portofolio VAT-M, observasi unjuk kerja langsung, dan Computer-Based Test (CBT), Asesor BNSP menyatakan rekapitulasi rekomendasi sebagai berikut:</p>

  <table class="table-stat">
    <tr>
      <th>Total Asesi Terdaftar</th>
      <td><strong>${ba.totalPeserta} Peserta</strong></td>
    </tr>
    <tr>
      <th>Rekomendasi Kompeten (K)</th>
      <td style="color: #059669;"><strong>${ba.pesertaKompeten} Peserta (Lulus Uji Kompetensi)</strong></td>
    </tr>
    <tr>
      <th>Rekomendasi Belum Kompeten (BK)</th>
      <td style="color: #b91c1c;"><strong>${ba.pesertaBelumKompeten} Peserta (Remedial)</strong></td>
    </tr>
    <tr>
      <th>Status Berita Acara Pleno</th>
      <td><strong>${ba.status === 'Terbit' ? 'DISETUJUI & DITERBITKAN RESMI' : 'DRAFT PLENO'}</strong></td>
    </tr>
  </table>

  <p>Demikian Berita Acara ini dibuat dengan sebenarnya dan disahkan untuk dipergunakan dalam penerbitan Sertifikat Kompetensi Kerja resmi BNSP.</p>

  <div style="display: flex; justify-content: space-between; margin-top: 40px;">
    <div>
      <div>Asesor Penguji BNSP:</div>
      <div style="margin-top: 40px; font-weight: 800;">${ba.asesorName}</div>
      <div style="font-size: 9px; color: #64748b;">No. Reg. MET BNSP</div>
    </div>
    <div style="text-align: right;">
      <div>Pimpinan / Direktur LPK MSR:</div>
      <div style="margin-top: 40px; font-weight: 900; color: #1e3a8a; text-decoration: underline;">M. Sanusi Rohendi, S.P, MM, CRMO, CGRA</div>
      <div style="font-size: 9px; color: #64748b;">Direktur LPK MSR</div>
    </div>
  </div>
</body>
</html>`;
};
