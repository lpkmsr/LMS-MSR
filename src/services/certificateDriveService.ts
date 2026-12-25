import { Sertifikat } from '../types';
import {
  getGoogleAccessToken,
  getOrCreateGoogleDriveFolder,
  uploadBlobToGoogleDrive,
  GoogleDriveFile
} from './googleWorkspaceService';
import {
  generateSingleCertificatePdfBlob,
  getSingleCertificateFileName
} from '../utils/singleCertificatePdfExport';

export interface DriveUploadLog {
  id: string;
  certId: string;
  certNumber: string;
  pesertaName: string;
  fileName: string;
  folderName: string;
  driveFileId?: string;
  webViewLink?: string;
  uploadedAt: string;
  status: 'success' | 'failed' | 'in_progress';
  errorMessage?: string;
}

export interface DriveUploadResult {
  success: boolean;
  file?: GoogleDriveFile;
  folderId?: string;
  folderName?: string;
  error?: string;
}

// In-memory history cache of certificate uploads to Google Drive
let uploadHistory: DriveUploadLog[] = [];

/**
 * Ambil riwayat log unggahan otomatis sertifikat ke Google Drive
 */
export const getDriveUploadHistory = (): DriveUploadLog[] => {
  return [...uploadHistory];
};

/**
 * Bersihkan riwayat log
 */
export const clearDriveUploadHistory = () => {
  uploadHistory = [];
};

/**
 * Layanan Background: Mengunggah file PDF sertifikat yang baru diterbitkan secara otomatis
 * ke folder spesifik di Google Drive milik LPK MSR INDONESIA menggunakan Google Drive API.
 */
export const autoUploadCertificateToDrive = async (
  cert: Sertifikat,
  options?: {
    folderName?: string;
    customFolderId?: string;
  }
): Promise<DriveUploadResult> => {
  const folderName = options?.folderName || 'LPK MSR INDONESIA - E-Sertifikat Terverifikasi';
  const fileName = getSingleCertificateFileName(cert);
  const logId = `LOG-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;

  // Catat status awal di log history
  const logEntry: DriveUploadLog = {
    id: logId,
    certId: cert.id,
    certNumber: cert.certNumber,
    pesertaName: cert.pesertaName,
    fileName,
    folderName,
    uploadedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    status: 'in_progress'
  };
  uploadHistory = [logEntry, ...uploadHistory.slice(0, 49)];

  try {
    // 1. Cek Google Access Token di memori
    const token = await getGoogleAccessToken();
    if (!token) {
      const errMsg = 'Akun Google Drive LPK MSR belum terhubung / sesi login Google belum aktif.';
      logEntry.status = 'failed';
      logEntry.errorMessage = errMsg;
      return { success: false, error: errMsg, folderName };
    }

    // 2. Temukan atau buat folder spesifik di Google Drive
    let targetFolderId = options?.customFolderId;
    if (!targetFolderId) {
      const folder = await getOrCreateGoogleDriveFolder(token, folderName);
      targetFolderId = folder.id;
    }

    // 3. Generate Binary PDF Blob langsung dari engine jsPDF
    const pdfBlob = generateSingleCertificatePdfBlob(cert);

    // 4. Unggah file PDF langsung ke Google Drive API (Multipart Upload)
    const uploadedFile = await uploadBlobToGoogleDrive(
      token,
      fileName,
      pdfBlob,
      targetFolderId
    );

    // 5. Perbarui riwayat log
    logEntry.status = 'success';
    logEntry.driveFileId = uploadedFile.id;
    logEntry.webViewLink = uploadedFile.webViewLink;

    // 6. Simpan referensi ke objek sertifikat
    cert.driveFileId = uploadedFile.id;
    cert.driveWebViewLink = uploadedFile.webViewLink;
    cert.driveUploadedAt = new Date().toISOString();

    // 7. Dispatch event kustom agar UI/Navbar/Toast mengetahui status unggah otomatis
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('lpk-cert-drive-uploaded', {
          detail: {
            certNumber: cert.certNumber,
            pesertaName: cert.pesertaName,
            fileName,
            driveLink: uploadedFile.webViewLink,
            folderName
          }
        })
      );
    }

    return {
      success: true,
      file: uploadedFile,
      folderId: targetFolderId,
      folderName
    };
  } catch (error: any) {
    const errorMsg = error?.message || 'Terjadi kesalahan saat mengunggah sertifikat ke Google Drive';
    logEntry.status = 'failed';
    logEntry.errorMessage = errorMsg;
    console.error('[CertificateDriveService] Error:', error);
    return {
      success: false,
      error: errorMsg,
      folderName
    };
  }
};

/**
 * Sinkronisasi Massal: Unggah seluruh sertifikat yang terbit ke folder Google Drive
 */
export const syncAllCertificatesToGoogleDrive = async (
  sertifikats: Sertifikat[],
  options?: {
    folderName?: string;
    onProgress?: (completed: number, total: number, currentCert: Sertifikat) => void;
  }
): Promise<{ successCount: number; failureCount: number; errors: string[] }> => {
  const token = await getGoogleAccessToken();
  if (!token) {
    throw new Error('Silakan login terlebih dahulu dengan akun Google Workspace LPK MSR.');
  }

  const folderName = options?.folderName || 'LPK MSR INDONESIA - E-Sertifikat Terverifikasi';
  const folder = await getOrCreateGoogleDriveFolder(token, folderName);

  let successCount = 0;
  let failureCount = 0;
  const errors: string[] = [];

  for (let i = 0; i < sertifikats.length; i++) {
    const cert = sertifikats[i];
    try {
      const res = await autoUploadCertificateToDrive(cert, {
        folderName,
        customFolderId: folder.id
      });
      if (res.success) {
        successCount++;
      } else {
        failureCount++;
        if (res.error) errors.push(`${cert.certNumber}: ${res.error}`);
      }
    } catch (err: any) {
      failureCount++;
      errors.push(`${cert.certNumber}: ${err.message || 'Gagal'}`);
    }

    if (options?.onProgress) {
      options.onProgress(i + 1, sertifikats.length, cert);
    }
  }

  return { successCount, failureCount, errors };
};
