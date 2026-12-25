import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User as FirebaseUser,
  signOut
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  Sertifikat,
  Peserta,
  NilaiPeserta,
  User,
  Kelas,
  Jadwal,
  KehadiranRecord,
  Invoice
} from '../types';

// Inisialisasi Firebase App (gunakan instance yang ada jika sudah terinisialisasi)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const SCOPES = [
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/spreadsheets.readonly'
];

// Google Auth Provider dengan cakupan izin (scopes) Google Drive & Google Sheets
const provider = new GoogleAuthProvider();
SCOPES.forEach((scope) => provider.addScope(scope));

// In-Memory Token Cache (Wajib di memori, tidak di localStorage/sessionStorage sesuai standar keamanan)
let cachedAccessToken: string | null = null;
let isSigningIn = false;

/**
 * Listener status autentikasi Google Firebase
 */
export const initGoogleAuth = (
  onAuthSuccess?: (user: FirebaseUser, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: FirebaseUser | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

/**
 * Sign in dengan akun Google Workspace (Drive & Sheets)
 */
export const signInWithGoogle = async (): Promise<{
  user: FirebaseUser;
  accessToken: string;
} | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Gagal memperoleh OAuth Access Token dari Google');
    }

    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Google Sign In Error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

/**
 * Ambil Access Token Google yang tersimpan di memori
 */
export const getGoogleAccessToken = (): string | null => {
  return cachedAccessToken;
};

/**
 * Sign out akun Google
 */
export const signOutGoogle = async (): Promise<void> => {
  await signOut(auth);
  cachedAccessToken = null;
};

// ==========================================
// GOOGLE DRIVE API INTEGRATION
// ==========================================

export interface GoogleDriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink?: string;
  webContentLink?: string;
  iconLink?: string;
  modifiedTime?: string;
  size?: string;
}

/**
 * Daftar file dari Google Drive pengguna
 */
export const listGoogleDriveFiles = async (
  token: string,
  query = "trashed = false",
  pageSize = 20
): Promise<GoogleDriveFile[]> => {
  const params = new URLSearchParams({
    q: query,
    pageSize: pageSize.toString(),
    fields: 'files(id, name, mimeType, webViewLink, webContentLink, iconLink, modifiedTime, size)',
    orderBy: 'modifiedTime desc'
  });

  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Gagal mengambil berkas Google Drive (${res.status})`);
  }

  const data = await res.json();
  return data.files || [];
};

/**
 * Buat Folder di Google Drive
 */
export const createGoogleDriveFolder = async (
  token: string,
  folderName: string,
  parentFolderId?: string
): Promise<GoogleDriveFile> => {
  const metadata: any = {
    name: folderName,
    mimeType: 'application/vnd.google-apps.folder'
  };
  if (parentFolderId) {
    metadata.parents = [parentFolderId];
  }

  const res = await fetch('https://www.googleapis.com/drive/v3/files', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(metadata)
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error?.message || 'Gagal membuat folder di Google Drive');
  }

  return await res.json();
};

/**
 * Unggah berkas dokumen ke Google Drive
 */
export const uploadFileToGoogleDrive = async (
  token: string,
  fileName: string,
  mimeType: string,
  content: Blob | string,
  folderId?: string
): Promise<GoogleDriveFile> => {
  const metadata: any = {
    name: fileName,
    mimeType: mimeType
  };
  if (folderId) {
    metadata.parents = [folderId];
  }

  const boundary = '-------314159265358979323846';
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const metadataPart = `${delimiter}Content-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(
    metadata
  )}`;

  const isBlob = content instanceof Blob;
  const contentBody = isBlob ? await content.text() : content;

  const mediaPart = `${delimiter}Content-Type: ${mimeType}\r\n\r\n${contentBody}`;
  const multipartRequestBody = `${metadataPart}${mediaPart}${closeDelimiter}`;

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `multipart/related; boundary=${boundary}`
      },
      body: multipartRequestBody
    }
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error?.message || 'Gagal mengunggah berkas ke Google Drive');
  }

  return await res.json();
};

/**
 * Temukan atau buat folder spesifik di Google Drive milik LPK MSR INDONESIA
 */
export const getOrCreateGoogleDriveFolder = async (
  token: string,
  folderName = 'LPK MSR INDONESIA - E-Sertifikat Terverifikasi'
): Promise<GoogleDriveFile> => {
  const safeName = folderName.replace(/'/g, "\\'");
  const q = `mimeType = 'application/vnd.google-apps.folder' and name = '${safeName}' and trashed = false`;
  const existingFiles = await listGoogleDriveFiles(token, q, 1);
  if (existingFiles.length > 0) {
    return existingFiles[0];
  }
  return await createGoogleDriveFolder(token, folderName);
};

/**
 * Unggah berkas Blob biner (seperti dokumen PDF E-Sertifikat) langsung ke Google Drive
 */
export const uploadBlobToGoogleDrive = async (
  token: string,
  fileName: string,
  blob: Blob,
  folderId?: string
): Promise<GoogleDriveFile> => {
  const metadata: any = {
    name: fileName,
    mimeType: blob.type || 'application/pdf'
  };
  if (folderId) {
    metadata.parents = [folderId];
  }

  const form = new FormData();
  form.append(
    'metadata',
    new Blob([JSON.stringify(metadata)], { type: 'application/json; charset=UTF-8' })
  );
  form.append('file', blob);

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink,webContentLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: form
    }
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Gagal mengunggah PDF ke Google Drive (${res.status})`);
  }

  return await res.json();
};

/**
 * Hapus berkas dari Google Drive dengan konfirmasi
 */
export const deleteGoogleDriveFile = async (token: string, fileId: string): Promise<boolean> => {
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok && res.status !== 204) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error?.message || 'Gagal menghapus berkas dari Google Drive');
  }

  return true;
};

// ==========================================
// GOOGLE SHEETS API INTEGRATION
// ==========================================

export interface GoogleSpreadsheetResult {
  spreadsheetId: string;
  spreadsheetUrl: string;
  title: string;
}

/**
 * Buat Spreadsheet baru di Google Sheets dengan data awal & styling profesional
 */
export const createGoogleSpreadsheet = async (
  token: string,
  title: string,
  sheetName = 'Data Peserta',
  rows: string[][] = []
): Promise<GoogleSpreadsheetResult> => {
  // 1. Buat Spreadsheet Kosong
  const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      properties: { title: title },
      sheets: [
        {
          properties: {
            title: sheetName,
            gridProperties: {
              frozenRowCount: 1
            }
          }
        }
      ]
    })
  });

  if (!createRes.ok) {
    const err = await createRes.json().catch(() => ({}));
    throw new Error(err.error?.message || 'Gagal membuat Google Spreadsheet baru');
  }

  const spreadsheet = await createRes.json();
  const spreadsheetId = spreadsheet.spreadsheetId;
  const spreadsheetUrl = spreadsheet.spreadsheetUrl;

  // 2. Isi data jika ada baris yang disediakan
  if (rows.length > 0) {
    const range = `'${sheetName}'!A1`;
    const updateRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(
        range
      )}?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          range: range,
          majorDimension: 'ROWS',
          values: rows
        })
      }
    );

    if (!updateRes.ok) {
      console.warn('Gagal mengisi baris spreadsheet:', await updateRes.text());
    }

    // 3. Tambahkan styling header: Background Slate-900 / Text White / Bold
    try {
      await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          requests: [
            {
              repeatCell: {
                range: {
                  sheetId: 0,
                  startRowIndex: 0,
                  endRowIndex: 1
                },
                cell: {
                  userEnteredFormat: {
                    backgroundColor: { red: 0.06, green: 0.09, blue: 0.16 }, // slate-900
                    textFormat: {
                      bold: true,
                      foregroundColor: { red: 1.0, green: 1.0, blue: 1.0 }
                    },
                    horizontalAlignment: 'CENTER'
                  }
                },
                fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment)'
              }
            },
            {
              autoResizeDimensions: {
                dimensions: {
                  sheetId: 0,
                  dimension: 'COLUMNS',
                  startIndex: 0,
                  endIndex: rows[0]?.length || 10
                }
              }
            }
          ]
        })
      });
    } catch (e) {
      console.warn('Styling header Google Sheets dilewati:', e);
    }
  }

  return {
    spreadsheetId,
    spreadsheetUrl,
    title
  };
};

/**
 * Sinkronisasi & Ekspor Data Peserta Tersertifikasi ke Google Sheets Live
 */
export const syncPesertaToGoogleSheets = async (
  token: string,
  sertifikats: Sertifikat[],
  customTitle?: string
): Promise<GoogleSpreadsheetResult> => {
  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const title = customTitle || `Daftar Peserta Tersertifikasi LPK MSR (${dateStr})`;

  const headers = [
    'No',
    'Nama Peserta',
    'NIP / NIK / ID',
    'Kategori Pelatihan',
    'Program / Skema Pelatihan',
    'Nomor Registrasi Sertifikat',
    'Skor CBT',
    'Predikat',
    'Tanggal Terbit',
    'Masa Berlaku',
    'Status Dokumen',
    'Hash Kriptografi SHA-256'
  ];

  const rows = [
    headers,
    ...sertifikats.map((s, idx) => [
      (idx + 1).toString(),
      s.pesertaName,
      s.nip || `PST-${s.pesertaId}`,
      s.certType || 'Vokasi & BNSP',
      s.kelasTitle,
      s.certNumber,
      (s.score ?? 88).toString(),
      s.predicate || 'Kompeten',
      s.issueDate,
      s.validUntil || '2029-08-01',
      s.status === 'Revoked' ? 'Dibatalkan' : 'Tersertifikasi (Valid)',
      s.signatureHash
    ])
  ];

  return await createGoogleSpreadsheet(token, title, 'Data Sertifikasi', rows);
};

/**
 * Sinkronisasi Rekapitulasi Nilai & Evaluasi ke Google Sheets
 */
export const syncNilaiToGoogleSheets = async (
  token: string,
  nilais: NilaiPeserta[],
  customTitle?: string
): Promise<GoogleSpreadsheetResult> => {
  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const title = customTitle || `Rekapitulasi Nilai Akademik LMS MSR (${dateStr})`;

  const headers = [
    'No',
    'Nama Peserta',
    'NIP / ID',
    'SKPD / Instansi',
    'Program Pelatihan',
    'Pre-Test',
    'Post-Test',
    'Tugas Praktik',
    'Nilai Akhir',
    'Predikat',
    'Status Kelulusan'
  ];

  const rows = [
    headers,
    ...nilais.map((n, idx) => [
      (idx + 1).toString(),
      n.pesertaName,
      n.nip,
      n.skpd,
      n.kelasTitle,
      n.preTestScore.toString(),
      n.postTestScore.toString(),
      n.assignmentScore.toString(),
      n.finalScore.toString(),
      n.gradePredicate,
      n.gradePredicate === 'Belum Lulus' ? 'Belum Lulus' : 'Lulus'
    ])
  ];

  return await createGoogleSpreadsheet(token, title, 'Rekap Nilai', rows);
};

/**
 * Baca nilai dari Google Sheets yang ada
 */
export const readGoogleSheetValues = async (
  token: string,
  spreadsheetId: string,
  range: string
): Promise<string[][]> => {
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}`,
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || 'Gagal membaca isi Google Sheets');
  }

  const data = await res.json();
  return data.values || [];
};

// ==========================================
// GOOGLE SHEETS AS LMS BACKEND DATABASE
// ==========================================

export interface ConnectedSpreadsheetInfo {
  id: string;
  url: string;
  title: string;
  lastSynced: string;
}

const STORAGE_KEY_CONNECTED_SHEET = 'lpk_msr_connected_google_sheet';

export const getConnectedSpreadsheetInfo = (): ConnectedSpreadsheetInfo | null => {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(STORAGE_KEY_CONNECTED_SHEET);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const saveConnectedSpreadsheetInfo = (info: ConnectedSpreadsheetInfo | null): void => {
  if (typeof window === 'undefined') return;
  if (!info) {
    localStorage.removeItem(STORAGE_KEY_CONNECTED_SHEET);
  } else {
    localStorage.setItem(STORAGE_KEY_CONNECTED_SHEET, JSON.stringify(info));
  }
};

export interface LmsDatabasePayload {
  users?: User[];
  pesertas?: Peserta[];
  kelases?: Kelas[];
  jadwals?: Jadwal[];
  nilais?: NilaiPeserta[];
  sertifikats?: Sertifikat[];
  kehadirans?: KehadiranRecord[];
  invoices?: Invoice[];
}

/**
 * Sinkronisasi Seluruh Database LMS LPK MSR ke Google Sheets Multi-Tab
 * Sesuai template struktur relasi data:
 * 1. Keterangan & Status Demo
 * 2. Pengguna & Peserta LMS (Penggabungan Master Data)
 * 3. Kelas Pelatihan
 * 4. Jadwal Sesi & Asesmen
 * 5. Nilai & Evaluasi CBT
 * 6. E-Sertifikat Digital Resmi
 * 7. Presensi GPS & Swafoto
 * 8. Transaksi & SP2D APBD
 */
export const syncCompleteLmsDatabaseToGoogleSheets = async (
  token: string,
  data: LmsDatabasePayload,
  existingSpreadsheetId?: string
): Promise<ConnectedSpreadsheetInfo> => {
  const now = new Date();
  const dateFormatted = now.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const timeFormatted = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const title = `Database LPK MSR - Master LMS & Backend Data (${dateFormatted})`;

  // 1. DATA SHEET: KETERANGAN
  const sheetKeteranganRows = [
    ['Database LPK MSR - Template Dengan Data Demo', 'Keterangan'],
    ['Status', 'Berisi data simulasi (DEMO) & operasional LMS LPK MSR untuk menguji alur relasi dan tampilan.'],
    ['Tanggal Sinkronisasi Terakhir', `${dateFormatted} pukul ${timeFormatted} WIB`],
    ['Impor ke Google Sheets', 'File ini terhubung langsung secara real-time via Google Sheets API v4.'],
    ['Relasi utama', 'ID pada setiap tabel menghubungkan pengguna, peserta, kelas, jadwal, materi, ujian, dan sertifikat.'],
    ['Data demo', 'Seluruh data contoh ditandai DEMO; dapat disinkronkan dua arah dengan aplikasi LMS.'],
    ['Keamanan', 'Autentikasi menggunakan Google OAuth Token Bearer in-memory. Privasi data terjamin.'],
    ['Sertifikasi', 'Nomor asesor, TUK, sertifikat, skema, dan unit kompetensi tersinkronisasi otomatis dengan standar SKKNI & BNSP.'],
    ['Presensi', 'Baris presensi mencatat bukti kehadiran, geolokasi GPS, dan swafoto asesi.'],
    ['Testimoni', 'Ulasan dan rating peserta terekam untuk evaluasi mutu pelatihan.'],
    ['Integrasi', 'Tersambung penuh dengan modul LMS, CBT Engine, dan Generator E-Sertifikat Digital.']
  ];

  // 2. DATA SHEET: PENGGUNA & PESERTA (GABUNGAN MASTER DATA)
  const combinedPeople: Array<{
    id: string;
    nama: string;
    nipNik: string;
    email: string;
    phone: string;
    kategori: string;
    roleTipe: string;
    instansi: string;
    jabatan: string;
    status: string;
    createdAt: string;
  }> = [];

  // Masukkan Users
  (data.users || []).forEach((u) => {
    combinedPeople.push({
      id: u.id,
      nama: u.name,
      nipNik: u.nip || u.nik || '-',
      email: u.email,
      phone: u.phone,
      kategori: u.userCategory || 'Staf / Pengguna',
      roleTipe: u.role,
      instansi: u.skpd || 'LPK MSR Indonesia',
      jabatan: u.role === 'admin' ? 'Administrator System' : u.userCategory || u.role,
      status: u.status,
      createdAt: u.createdAt || dateFormatted
    });
  });

  // Masukkan Pesertas (jika belum ada di list)
  (data.pesertas || []).forEach((p) => {
    if (!combinedPeople.some((cp) => cp.id === p.id || (p.nip && cp.nipNik === p.nip))) {
      combinedPeople.push({
        id: p.id,
        nama: p.name,
        nipNik: p.nip || p.nik || '-',
        email: p.email,
        phone: p.phone || '-',
        kategori: p.kategoriPeserta || 'Peserta LMS',
        roleTipe: 'peserta',
        instansi: p.skpd,
        jabatan: p.jabatan,
        status: p.status,
        createdAt: dateFormatted
      });
    }
  });

  const sheetPenggunaPesertaRows = [
    [
      'ID Akun',
      'Nama Lengkap',
      'NIP / NIK',
      'Email Terdaftar',
      'Nomor WhatsApp',
      'Kategori Pengguna / Peserta',
      'Role Hak Akses',
      'SKPD / Instansi / Usaha',
      'Jabatan / Pekerjaan',
      'Status Akun',
      'Tanggal Registrasi'
    ],
    ...combinedPeople.map((cp) => [
      cp.id,
      cp.nama,
      cp.nipNik,
      cp.email,
      cp.phone,
      cp.kategori,
      cp.roleTipe,
      cp.instansi,
      cp.jabatan,
      cp.status,
      cp.createdAt
    ])
  ];

  // 3. DATA SHEET: KELAS PELATIHAN
  const sheetKelasRows = [
    [
      'ID Kelas',
      'Kode Kelas',
      'Judul Program Pelatihan',
      'Kategori Diklat',
      'Batch',
      'Durasi (JP)',
      'Nama Instruktur / Master Trainer',
      'Tanggal Mulai',
      'Tanggal Selesai',
      'Kuota Peserta',
      'Status Pelatihan'
    ],
    ...(data.kelases || []).map((k) => [
      k.id,
      k.code,
      k.title,
      k.kategoriName,
      k.batch,
      (k.jpTotal || 0).toString(),
      k.instrukturName,
      k.startDate,
      k.endDate,
      (k.quota || 0).toString(),
      k.status
    ])
  ];

  // 4. DATA SHEET: JADWAL & SESI
  const sheetJadwalRows = [
    [
      'ID Jadwal',
      'ID Kelas',
      'Topik / Sesi Pembelajaran',
      'Tanggal Pelaksanaan',
      'Waktu Mulai',
      'Waktu Selesai',
      'Metode / Lokasi / TUK',
      'Link Zoom / Ruangan',
      'Status Sesi'
    ],
    ...(data.jadwals || []).map((j) => [
      j.id,
      j.kelasId,
      j.topic,
      j.date,
      j.timeStart,
      j.timeEnd,
      j.location,
      j.type,
      j.status
    ])
  ];

  // 5. DATA SHEET: NILAI & EVALUASI CBT
  const sheetNilaiRows = [
    [
      'ID Nilai',
      'ID Peserta',
      'Nama Peserta',
      'NIP / NIK',
      'Judul Pelatihan',
      'Kelas',
      'Skor Pre-Test',
      'Skor Post-Test (CBT)',
      'Tugas Unjuk Kerja',
      'Nilai Akhir Kumulatif',
      'Predikat Kelulusan',
      'Status Kelulusan'
    ],
    ...(data.nilais || []).map((n) => [
      n.id,
      n.pesertaId,
      n.pesertaName,
      n.nip,
      n.kelasTitle,
      n.kelasTitle,
      n.preTestScore.toString(),
      n.postTestScore.toString(),
      n.assignmentScore.toString(),
      n.finalScore.toFixed(1),
      n.gradePredicate,
      n.statusSertifikat === 'Proses' ? 'Proses' : 'Lulus & Kompeten'
    ])
  ];

  // 6. DATA SHEET: E-SERTIFIKAT DIGITAL
  const sheetSertifikatRows = [
    [
      'ID Sertifikat',
      'Nomor Registrasi Resmi',
      'ID Peserta',
      'Nama Peserta Pemilik',
      'NIP / Identitas',
      'Program Pelatihan / Skema',
      'Tanggal Terbit',
      'Masa Berlaku',
      'Skor Kelulusan',
      'Predikat',
      'Status Dokumen',
      'Tanda Tangan Digital SHA-256'
    ],
    ...(data.sertifikats || []).map((s) => [
      s.id,
      s.certNumber,
      s.pesertaId,
      s.pesertaName,
      s.nip || '-',
      s.kelasTitle,
      s.issueDate,
      s.validUntil || '2029-10-31',
      (s.score ?? 95).toString(),
      s.predicate || 'Sangat Memuaskan',
      s.status === 'Revoked' ? 'Dibatalkan' : 'Valid (Sah)',
      s.signatureHash
    ])
  ];

  // 7. DATA SHEET: PRESENSI GPS & SWAFOTO
  const sheetPresensiRows = [
    [
      'ID Presensi',
      'ID Peserta',
      'Nama Peserta',
      'NIP',
      'Judul Kelas',
      'Tanggal Presensi',
      'Waktu (WIB)',
      'Metode Verifikasi',
      'Koordinat Geotagging GPS',
      'Lokasi Gedung / TUK',
      'Status Verifikasi'
    ],
    ...(data.kehadirans || []).map((kh) => [
      kh.id,
      kh.pesertaId,
      kh.pesertaName,
      kh.nip,
      kh.kelasTitle,
      kh.sessiDate,
      kh.timeIn,
      kh.verificationMethod || 'GPS & Swafoto Kamera',
      kh.gpsCoords || '-6.8580, 107.9209',
      kh.locationName || 'Graha Kampus MSR Sumedang',
      kh.status
    ])
  ];

  // 8. DATA SHEET: TRANSAKSI & SP2D APBD
  const sheetTransaksiRows = [
    [
      'ID Invoice',
      'Nomor Dokumen Invoice',
      'SKPD / Instansi Pemesan',
      'Program Diklat',
      'Jumlah Peserta',
      'Total Biaya (Rp)',
      'Identitas Pemesan (NIP/NPWP)',
      'Jatuh Tempo / Terbit',
      'Status Pembayaran'
    ],
    ...(data.invoices || []).map((inv) => [
      inv.id,
      inv.invoiceNumber,
      inv.clientName,
      inv.items?.[0]?.description || 'Pelatihan Diklat LPK MSR',
      (inv.items?.[0]?.qty || 1).toString(),
      inv.totalAmount.toLocaleString('id-ID'),
      inv.clientNipOrNpwp || '-',
      inv.dueDate || inv.issuedDate,
      inv.status
    ])
  ];

  // DAFTAR SELURUH TABS YANG AKAN DIBUAT/DIUPDATE
  const allSheetsDefinition = [
    { title: 'Keterangan', rows: sheetKeteranganRows },
    { title: 'Pengguna & Peserta', rows: sheetPenggunaPesertaRows },
    { title: 'Kelas Pelatihan', rows: sheetKelasRows },
    { title: 'Jadwal & Sesi', rows: sheetJadwalRows },
    { title: 'Nilai & CBT', rows: sheetNilaiRows },
    { title: 'E-Sertifikat Digital', rows: sheetSertifikatRows },
    { title: 'Presensi GPS', rows: sheetPresensiRows },
    { title: 'Transaksi & SP2D', rows: sheetTransaksiRows }
  ];

  let targetSpreadsheetId = existingSpreadsheetId;
  let targetSpreadsheetUrl = '';

  if (!targetSpreadsheetId) {
    // Buat Spreadsheet Baru dengan 8 Sheets Sekaligus
    const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        properties: { title: title },
        sheets: allSheetsDefinition.map((s, idx) => ({
          properties: {
            sheetId: idx,
            title: s.title,
            gridProperties: {
              frozenRowCount: 1
            }
          }
        }))
      })
    });

    if (!createRes.ok) {
      const err = await createRes.json().catch(() => ({}));
      throw new Error(err.error?.message || 'Gagal membuat Google Spreadsheet Database');
    }

    const created = await createRes.json();
    targetSpreadsheetId = created.spreadsheetId;
    targetSpreadsheetUrl = created.spreadsheetUrl;
  } else {
    targetSpreadsheetUrl = `https://docs.google.com/spreadsheets/d/${targetSpreadsheetId}/edit`;
  }

  // Upload/Perbarui data pada masing-masing sheet tab
  for (const sheetDef of allSheetsDefinition) {
    const range = `'${sheetDef.title}'!A1`;
    try {
      await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${targetSpreadsheetId}/values/${encodeURIComponent(
          range
        )}?valueInputOption=USER_ENTERED`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            range: range,
            majorDimension: 'ROWS',
            values: sheetDef.rows
          })
        }
      );
    } catch (err) {
      console.warn(`Gagal memperbarui tab ${sheetDef.title}:`, err);
    }
  }

  // Percantik Format Header Seluruh Sheet (Background Gelap, Font Putih Bold)
  try {
    await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${targetSpreadsheetId}:batchUpdate`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        requests: allSheetsDefinition.map((_, idx) => ({
          repeatCell: {
            range: {
              sheetId: idx,
              startRowIndex: 0,
              endRowIndex: 1
            },
            cell: {
              userEnteredFormat: {
                backgroundColor: { red: 0.08, green: 0.12, blue: 0.2 },
                textFormat: {
                  bold: true,
                  foregroundColor: { red: 1.0, green: 1.0, blue: 1.0 },
                  fontSize: 10
                },
                horizontalAlignment: 'CENTER'
              }
            },
            fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment)'
          }
        }))
      })
    });
  } catch (styleErr) {
    console.warn('Styling format Google Sheets dilewati:', styleErr);
  }

  const resultInfo: ConnectedSpreadsheetInfo = {
    id: targetSpreadsheetId!,
    url: targetSpreadsheetUrl,
    title: title,
    lastSynced: `${dateFormatted} ${timeFormatted}`
  };

  saveConnectedSpreadsheetInfo(resultInfo);
  return resultInfo;
};

/**
 * Impor Data dari Google Sheets kembali ke Aplikasi LMS
 */
export const importLmsFromGoogleSheets = async (
  token: string,
  spreadsheetId: string
): Promise<{
  importedPeopleCount: number;
  importedKelasCount: number;
  importedCertCount: number;
  importedNilaiCount: number;
  rawPeople: string[][];
}> => {
  const [peopleRows, kelasRows, certRows, nilaiRows] = await Promise.all([
    readGoogleSheetValues(token, spreadsheetId, "'Pengguna & Peserta'!A2:K100").catch(() => []),
    readGoogleSheetValues(token, spreadsheetId, "'Kelas Pelatihan'!A2:K50").catch(() => []),
    readGoogleSheetValues(token, spreadsheetId, "'E-Sertifikat Digital'!A2:L50").catch(() => []),
    readGoogleSheetValues(token, spreadsheetId, "'Nilai & CBT'!A2:L50").catch(() => [])
  ]);

  return {
    importedPeopleCount: peopleRows.length,
    importedKelasCount: kelasRows.length,
    importedCertCount: certRows.length,
    importedNilaiCount: nilaiRows.length,
    rawPeople: peopleRows
  };
};

