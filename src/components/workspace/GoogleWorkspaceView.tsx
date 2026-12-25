import React, { useState, useEffect } from 'react';
import {
  FolderKanban,
  FileSpreadsheet,
  Cloud,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Plus,
  Trash2,
  RefreshCw,
  Upload,
  HardDrive,
  Table,
  Check,
  Copy,
  FolderPlus,
  FileText,
  Sparkles,
  ShieldAlert,
  X,
  LogOut,
  Layers,
  ArrowRight
} from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';
import {
  signInWithGoogle,
  signOutGoogle,
  initGoogleAuth,
  getGoogleAccessToken,
  listGoogleDriveFiles,
  createGoogleDriveFolder,
  uploadFileToGoogleDrive,
  deleteGoogleDriveFile,
  syncPesertaToGoogleSheets,
  syncNilaiToGoogleSheets,
  syncCompleteLmsDatabaseToGoogleSheets,
  getConnectedSpreadsheetInfo,
  saveConnectedSpreadsheetInfo,
  ConnectedSpreadsheetInfo,
  readGoogleSheetValues,
  GoogleDriveFile,
  GoogleSpreadsheetResult
} from '../../services/googleWorkspaceService';
import {
  Sertifikat,
  NilaiPeserta,
  User,
  Peserta,
  Kelas,
  Jadwal,
  Invoice,
  KehadiranRecord,
  RoleType
} from '../../types';
import { initialSertifikat, initialNilai } from '../../data/mockData';

interface GoogleWorkspaceViewProps {
  sertifikats?: Sertifikat[];
  nilais?: NilaiPeserta[];
  currentUser?: User | null;
  activeRole?: RoleType;
  users?: User[];
  pesertas?: Peserta[];
  kelases?: Kelas[];
  jadwals?: Jadwal[];
  invoices?: Invoice[];
  kehadirans?: KehadiranRecord[];
}

export const GoogleWorkspaceView: React.FC<GoogleWorkspaceViewProps> = ({
  sertifikats = initialSertifikat,
  nilais = initialNilai,
  currentUser,
  activeRole = 'admin',
  users = [],
  pesertas = [],
  kelases = [],
  jadwals = [],
  invoices = [],
  kehadirans = []
}) => {
  // Google Auth state
  const [googleUser, setGoogleUser] = useState<FirebaseUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Active workspace tab
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<'drive' | 'sheets' | 'overview'>('overview');

  // Drive state
  const [driveFiles, setDriveFiles] = useState<GoogleDriveFile[]>([]);
  const [isLoadingDrive, setIsLoadingDrive] = useState(false);
  const [driveMessage, setDriveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [newFolderName, setNewFolderName] = useState('LPK MSR LMS - Arsip');
  const [showFolderModal, setShowFolderModal] = useState(false);

  // Sheets state
  const [isSyncingSheets, setIsSyncingSheets] = useState(false);
  const [lastCreatedSheet, setLastCreatedSheet] = useState<GoogleSpreadsheetResult | null>(null);
  const [sheetMessage, setSheetMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [previewSheetId, setPreviewSheetId] = useState('');
  const [previewRange, setPreviewRange] = useState('Data Sertifikasi!A1:G15');
  const [previewRows, setPreviewRows] = useState<string[][]>([]);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);

  // Destructive Confirmation Dialog Modal State (MANDATORY per skill guidelines)
  const [deleteConfirmTarget, setDeleteConfirmTarget] = useState<GoogleDriveFile | null>(null);
  const [isDeletingFile, setIsDeletingFile] = useState(false);

  // Initialize listener on load
  useEffect(() => {
    const unsubscribe = initGoogleAuth(
      (user, token) => {
        setGoogleUser(user);
        setAccessToken(token);
        setAuthError(null);
      },
      () => {
        setGoogleUser(null);
        setAccessToken(null);
      }
    );
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // Fetch Drive files when user is authenticated and enters Drive tab
  useEffect(() => {
    if (accessToken && activeWorkspaceTab === 'drive') {
      fetchDriveFiles(accessToken);
    }
  }, [accessToken, activeWorkspaceTab]);

  const fetchDriveFiles = async (token: string) => {
    setIsLoadingDrive(true);
    setDriveMessage(null);
    try {
      const files = await listGoogleDriveFiles(token);
      setDriveFiles(files);
    } catch (err: any) {
      setDriveMessage({ type: 'error', text: err.message || 'Gagal memuat berkas Google Drive.' });
    } finally {
      setIsLoadingDrive(false);
    }
  };

  const handleSignIn = async () => {
    setIsLoadingAuth(true);
    setAuthError(null);
    try {
      const result = await signInWithGoogle();
      if (result) {
        setGoogleUser(result.user);
        setAccessToken(result.accessToken);
        fetchDriveFiles(result.accessToken);
      }
    } catch (err: any) {
      setAuthError(err.message || 'Gagal masuk dengan Google. Pastikan popup tidak diblokir browser.');
    } finally {
      setIsLoadingAuth(false);
    }
  };

  const handleSignOut = async () => {
    await signOutGoogle();
    setGoogleUser(null);
    setAccessToken(null);
    setDriveFiles([]);
    setLastCreatedSheet(null);
  };

  // Handler: Create Folder in Drive
  const handleCreateFolder = async () => {
    if (!accessToken || !newFolderName.trim()) return;
    setIsLoadingDrive(true);
    try {
      const folder = await createGoogleDriveFolder(accessToken, newFolderName.trim());
      setDriveMessage({ type: 'success', text: `Folder "${folder.name}" berhasil dibuat di Google Drive!` });
      setShowFolderModal(false);
      setNewFolderName('LPK MSR LMS - Arsip');
      fetchDriveFiles(accessToken);
    } catch (err: any) {
      setDriveMessage({ type: 'error', text: err.message });
    } finally {
      setIsLoadingDrive(false);
    }
  };

  // Handler: Backup Certificates JSON to Drive
  const handleBackupCertsToDrive = async () => {
    if (!accessToken) return;
    setIsLoadingDrive(true);
    try {
      const jsonContent = JSON.stringify(sertifikats, null, 2);
      const now = new Date().toISOString().slice(0, 10);
      const fileName = `Backup-Sertifikat-LPK-MSR-${now}.json`;
      const uploaded = await uploadFileToGoogleDrive(
        accessToken,
        fileName,
        'application/json',
        jsonContent
      );
      setDriveMessage({
        type: 'success',
        text: `Berkas "${uploaded.name}" berhasil disimpan ke Google Drive Anda!`
      });
      fetchDriveFiles(accessToken);
    } catch (err: any) {
      setDriveMessage({ type: 'error', text: err.message });
    } finally {
      setIsLoadingDrive(false);
    }
  };

  // Handler: Confirmed File Deletion
  const handleExecuteDeleteFile = async () => {
    if (!accessToken || !deleteConfirmTarget) return;
    setIsDeletingFile(true);
    try {
      await deleteGoogleDriveFile(accessToken, deleteConfirmTarget.id);
      setDriveMessage({
        type: 'success',
        text: `Berkas "${deleteConfirmTarget.name}" berhasil dihapus dari Google Drive.`
      });
      setDeleteConfirmTarget(null);
      fetchDriveFiles(accessToken);
    } catch (err: any) {
      setDriveMessage({ type: 'error', text: err.message });
    } finally {
      setIsDeletingFile(false);
    }
  };

  // Handler: Sync Participants to Google Sheets
  const handleSyncParticipantsToSheets = async () => {
    if (!accessToken) return;
    setIsSyncingSheets(true);
    setSheetMessage(null);
    try {
      const result = await syncPesertaToGoogleSheets(accessToken, sertifikats);
      setLastCreatedSheet(result);
      setPreviewSheetId(result.spreadsheetId);
      setSheetMessage({
        type: 'success',
        text: `Google Spreadsheet "${result.title}" berhasil dibuat dengan ${sertifikats.length} data peserta!`
      });
    } catch (err: any) {
      setSheetMessage({ type: 'error', text: err.message });
    } finally {
      setIsSyncingSheets(false);
    }
  };

  // Handler: Sync Nilai to Google Sheets
  const handleSyncNilaiToSheets = async () => {
    if (!accessToken) return;
    setIsSyncingSheets(true);
    setSheetMessage(null);
    try {
      const result = await syncNilaiToGoogleSheets(accessToken, nilais);
      setLastCreatedSheet(result);
      setPreviewSheetId(result.spreadsheetId);
      setSheetMessage({
        type: 'success',
        text: `Google Spreadsheet "${result.title}" berhasil dibuat dengan ${nilais.length} rekap nilai akademik!`
      });
    } catch (err: any) {
      setSheetMessage({ type: 'error', text: err.message });
    } finally {
      setIsSyncingSheets(false);
    }
  };

  // Handler: Sync Complete 8-Table LMS Database to Google Sheets
  const handleSyncCompleteLmsDatabase = async () => {
    if (!accessToken) return;
    setIsSyncingSheets(true);
    setSheetMessage(null);
    try {
      const existingInfo = getConnectedSpreadsheetInfo();
      const payload = {
        users,
        pesertas,
        kelases,
        jadwals,
        nilais,
        sertifikats,
        kehadirans,
        invoices
      };
      const result = await syncCompleteLmsDatabaseToGoogleSheets(
        accessToken,
        payload,
        existingInfo?.id || undefined
      );
      saveConnectedSpreadsheetInfo(result);
      setLastCreatedSheet({
        spreadsheetId: result.id,
        spreadsheetUrl: result.url,
        title: result.title
      });
      setPreviewSheetId(result.id);
      setSheetMessage({
        type: 'success',
        text: `Sukses! Seluruh Database LMS (8 Lembar Kerja: Keterangan, Pengguna/Peserta, Kelas, Jadwal, Nilai, Sertifikat, Presensi, Transaksi) berhasil disinkronkan ke Google Sheets "${result.title}"!`
      });
    } catch (err: any) {
      setSheetMessage({ type: 'error', text: err.message || 'Gagal menyinkronkan database lengkap ke Google Sheets.' });
    } finally {
      setIsSyncingSheets(false);
    }
  };

  // Handler: Read preview values from a sheet
  const handleReadSheetPreview = async () => {
    if (!accessToken || !previewSheetId) return;
    setIsLoadingPreview(true);
    try {
      const rows = await readGoogleSheetValues(accessToken, previewSheetId, previewRange);
      setPreviewRows(rows);
    } catch (err: any) {
      setSheetMessage({ type: 'error', text: err.message });
    } finally {
      setIsLoadingPreview(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER & AUTH STATUS BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 text-white p-6 sm:p-8 border border-slate-800 shadow-xl">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-400 border border-blue-500/30 px-3.5 py-1 rounded-full text-xs font-bold">
              <Cloud className="w-3.5 h-3.5" />
              <span>Google Workspace Integration (Drive & Sheets)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Sinkronisasi Cloud Google Drive & Google Sheets
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Hubungkan akun Google resmi Anda untuk mengekspor data peserta & nilai langsung ke Google Sheets secara real-time, serta mencadangkan berkas sertifikat ke Google Drive Anda.
            </p>
          </div>

          {/* AUTH STATUS & SIGN-IN BUTTON */}
          <div className="shrink-0 flex flex-col items-start lg:items-end gap-3">
            {googleUser && accessToken ? (
              <div className="p-3 bg-slate-900/90 rounded-2xl border border-emerald-500/30 space-y-2.5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  {googleUser.photoURL ? (
                    <img
                      src={googleUser.photoURL}
                      alt={googleUser.displayName || 'Google User'}
                      className="w-10 h-10 rounded-full border-2 border-emerald-500"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center">
                      {googleUser.email?.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-white">{googleUser.displayName || 'Pengguna Google'}</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">{googleUser.email}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800 text-[10px]">
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Token OAuth Aktif
                  </span>
                  <button
                    onClick={handleSignOut}
                    className="text-slate-400 hover:text-rose-400 transition flex items-center gap-1 cursor-pointer font-semibold"
                  >
                    <LogOut className="w-3 h-3" /> Putuskan
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                {/* Official Material Style Sign in with Google Button */}
                <button
                  onClick={handleSignIn}
                  disabled={isLoadingAuth}
                  className="bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm px-5 py-3 rounded-2xl transition shadow-lg flex items-center gap-3 cursor-pointer hover:shadow-xl active:scale-98 disabled:opacity-50"
                >
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5 shrink-0">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    <path fill="none" d="M0 0h48v48H0z" />
                  </svg>
                  <span>{isLoadingAuth ? 'Menghubungkan...' : 'Hubungkan Akun Google Workspace'}</span>
                </button>
                <div className="text-[10px] text-slate-400 text-center">
                  Aman & Terenkripsi · Izin Terbatas ke Drive & Sheets
                </div>
              </div>
            )}
          </div>
        </div>

        {authError && (
          <div className="mt-4 p-3 bg-rose-500/20 border border-rose-500/40 rounded-xl text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{authError}</span>
          </div>
        )}
      </div>

      {/* 2. SUB NAVIGATION TABS */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-bold overflow-x-auto">
        <button
          onClick={() => setActiveWorkspaceTab('overview')}
          className={`px-4 py-2.5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
            activeWorkspaceTab === 'overview'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Ringkasan Integrasi</span>
        </button>

        <button
          onClick={() => setActiveWorkspaceTab('sheets')}
          className={`px-4 py-2.5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
            activeWorkspaceTab === 'sheets'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Google Sheets (Live Sync)</span>
        </button>

        <button
          onClick={() => setActiveWorkspaceTab('drive')}
          className={`px-4 py-2.5 rounded-xl transition flex items-center gap-2 shrink-0 cursor-pointer ${
            activeWorkspaceTab === 'drive'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FolderKanban className="w-4 h-4" />
          <span>Google Drive (Backup & File Explorer)</span>
        </button>
      </div>

      {/* 3. TAB CONTENT */}

      {/* TAB A: OVERVIEW */}
      {activeWorkspaceTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Google Sheets Capabilities */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Google Sheets Synchronizer
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Ekspor otomatis rekapitulasi data peserta tersertifikasi dan transkrip nilai akademik ke lembar kerja Google Spreadsheet yang dapat dibagikan secara kolaboratif.
                </p>
              </div>

              <div className="space-y-2 pt-2 text-xs">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Sinkronisasi otomatis header, styling warna, & data tabular</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Langsung terhubung dengan Google Spreadsheet akun Anda</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Membaca dan meninjau range sel spreadsheet secara instan</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setActiveWorkspaceTab('sheets')}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>Buka Google Sheets Panel</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 2: Google Drive Capabilities */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <FolderKanban className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Google Drive Cloud Vault
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Penyimpanan cloud aman untuk mencadangkan e-sertifikat, modul ajar digital, serta berkas portofolio uji kompetensi peserta langsung ke Google Drive.
                </p>
              </div>

              <div className="space-y-2 pt-2 text-xs">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />
                  <span>Pencadangan berkas sertifikat & data asesmen otomatis</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />
                  <span>Pembuatan folder terstruktur khusus LMS LPK MSR</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />
                  <span>Penjelajah berkas Drive dengan tautan langsung</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setActiveWorkspaceTab('drive')}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>Buka Google Drive Panel</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB B: GOOGLE SHEETS */}
      {activeWorkspaceTab === 'sheets' && (
        <div className="space-y-6">
          {/* Action triggers */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  Sinkronisasi Data ke Google Spreadsheet
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pilih data yang ingin Anda ekspor langsung menjadi lembar kerja Google Sheets baru di Google Drive Anda.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={handleSyncCompleteLmsDatabase}
                  disabled={!accessToken || isSyncingSheets}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 text-white font-extrabold text-xs transition flex items-center gap-2 cursor-pointer shadow-md shadow-emerald-600/30"
                  title="Sinkronkan seluruh 8 tabel database LMS (Keterangan, Pengguna/Peserta, Kelas, Jadwal, Nilai, Sertifikat, Presensi, Transaksi)"
                >
                  <RefreshCw className={`w-4 h-4 ${isSyncingSheets ? 'animate-spin' : ''}`} />
                  <span>{isSyncingSheets ? 'Menyinkronkan...' : '⚡ Sinkronkan Seluruh Database (8 Tabel)'}</span>
                </button>

                <button
                  onClick={handleSyncParticipantsToSheets}
                  disabled={!accessToken || isSyncingSheets}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-xs transition flex items-center gap-2 cursor-pointer shadow-md shadow-emerald-600/20"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>{isSyncingSheets ? 'Menyinkronkan...' : 'Sinkronkan Data Peserta'}</span>
                </button>

                <button
                  onClick={handleSyncNilaiToSheets}
                  disabled={!accessToken || isSyncingSheets}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs transition flex items-center gap-2 cursor-pointer shadow-md shadow-blue-600/20"
                >
                  <Table className="w-4 h-4" />
                  <span>{isSyncingSheets ? 'Menyinkronkan...' : 'Sinkronkan Rekap Nilai'}</span>
                </button>
              </div>
            </div>

            {!accessToken && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs text-amber-700 dark:text-amber-400 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Anda perlu menghubungkan akun Google Workspace terlebih dahulu untuk membuat Spreadsheet.</span>
                </div>
                <button
                  onClick={handleSignIn}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition cursor-pointer shrink-0"
                >
                  Hubungkan Sekarang
                </button>
              </div>
            )}

            {sheetMessage && (
              <div
                className={`p-3.5 rounded-2xl text-xs flex items-center gap-2 ${
                  sheetMessage.type === 'success'
                    ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
                    : 'bg-rose-500/15 border border-rose-500/30 text-rose-400'
                }`}
              >
                {sheetMessage.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{sheetMessage.text}</span>
              </div>
            )}

            {/* Last Created Spreadsheet Card with Direct Google Sheets Link */}
            {lastCreatedSheet && (
              <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/40 text-white space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-400 font-extrabold text-xs uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Spreadsheet Berhasil Dibuat di Akun Google Anda</span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">ID: {lastCreatedSheet.spreadsheetId}</span>
                </div>

                <div className="text-sm font-extrabold text-white">{lastCreatedSheet.title}</div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={lastCreatedSheet.spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition flex items-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>Buka di Google Sheets</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(lastCreatedSheet.spreadsheetUrl);
                      setSheetMessage({ type: 'success', text: 'Tautan Google Spreadsheet berhasil disalin!' });
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Salin Tautan</span>
                  </button>
                </div>
              </div>
            )}

            {/* Live Sheets Reader Section */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <h4 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
                <Table className="w-4 h-4 text-emerald-500" />
                <span>Baca & Pratinjau Lembar Kerja Google Sheets</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
                <div className="sm:col-span-6">
                  <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">Spreadsheet ID:</label>
                  <input
                    type="text"
                    value={previewSheetId}
                    onChange={(e) => setPreviewSheetId(e.target.value)}
                    placeholder="Contoh: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">Range Sel:</label>
                  <input
                    type="text"
                    value={previewRange}
                    onChange={(e) => setPreviewRange(e.target.value)}
                    placeholder="Data Sertifikasi!A1:G15"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-2 flex items-end">
                  <button
                    onClick={handleReadSheetPreview}
                    disabled={!accessToken || !previewSheetId || isLoadingPreview}
                    className="w-full py-2 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingPreview ? 'animate-spin' : ''}`} />
                    <span>Baca Data</span>
                  </button>
                </div>
              </div>

              {/* Table preview */}
              {previewRows.length > 0 && (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 mt-3">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-900 text-white font-bold text-[10px] uppercase">
                      <tr>
                        {previewRows[0]?.map((cell, idx) => (
                          <th key={idx} className="p-3 border-r border-slate-800 last:border-none">
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                      {previewRows.slice(1).map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="p-2.5 text-slate-800 dark:text-slate-200">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB C: GOOGLE DRIVE */}
      {activeWorkspaceTab === 'drive' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <HardDrive className="w-5 h-5 text-amber-500" />
                  <span>Google Drive File Manager</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Cadangkan data pelatihan dan kelola arsip dokumen langsung di penyimpanan cloud Google Drive Anda.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => setShowFolderModal(true)}
                  disabled={!accessToken}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-bold text-xs transition flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-sm"
                >
                  <FolderPlus className="w-4 h-4 text-amber-400" />
                  <span>Buat Folder Baru</span>
                </button>

                <button
                  onClick={handleBackupCertsToDrive}
                  disabled={!accessToken || isLoadingDrive}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-black text-xs transition flex items-center gap-2 cursor-pointer shadow-md shadow-amber-500/20"
                >
                  <Upload className="w-4 h-4" />
                  <span>Backup Sertifikat ke Drive</span>
                </button>

                <button
                  onClick={() => accessToken && fetchDriveFiles(accessToken)}
                  disabled={!accessToken || isLoadingDrive}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition cursor-pointer"
                  title="Muat Ulang Berkas"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoadingDrive ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {!accessToken && (
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs text-amber-700 dark:text-amber-400 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Hubungkan akun Google Workspace Anda untuk menjelajahi berkas Google Drive.</span>
                </div>
                <button
                  onClick={handleSignIn}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition cursor-pointer shrink-0"
                >
                  Hubungkan Sekarang
                </button>
              </div>
            )}

            {driveMessage && (
              <div
                className={`p-3.5 rounded-2xl text-xs flex items-center gap-2 ${
                  driveMessage.type === 'success'
                    ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
                    : 'bg-rose-500/15 border border-rose-500/30 text-rose-400'
                }`}
              >
                {driveMessage.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{driveMessage.text}</span>
              </div>
            )}

            {/* File List Table */}
            {isLoadingDrive ? (
              <div className="py-12 text-center text-xs text-slate-400 space-y-2">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto text-amber-500" />
                <div>Memuat daftar berkas dari Google Drive...</div>
              </div>
            ) : driveFiles.length > 0 ? (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-900 text-white font-bold text-[10px] uppercase">
                    <tr>
                      <th className="p-3">Nama Berkas</th>
                      <th className="p-3">Tipe Dokumen</th>
                      <th className="p-3">Waktu Diubah</th>
                      <th className="p-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                    {driveFiles.map((file) => {
                      const isFolder = file.mimeType.includes('folder');
                      const isSheet = file.mimeType.includes('spreadsheet');
                      return (
                        <tr key={file.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-3">
                            <div className="flex items-center gap-2.5">
                              {isFolder ? (
                                <FolderKanban className="w-4 h-4 text-amber-500 shrink-0" />
                              ) : isSheet ? (
                                <FileSpreadsheet className="w-4 h-4 text-emerald-500 shrink-0" />
                              ) : (
                                <FileText className="w-4 h-4 text-blue-500 shrink-0" />
                              )}
                              <span className="font-extrabold text-slate-900 dark:text-white truncate max-w-xs">
                                {file.name}
                              </span>
                            </div>
                          </td>
                          <td className="p-3 text-slate-500 dark:text-slate-400 font-mono text-[10px]">
                            {isFolder ? 'Folder Drive' : isSheet ? 'Google Sheets' : file.mimeType.split('.').pop()}
                          </td>
                          <td className="p-3 text-slate-500 dark:text-slate-400 text-[11px]">
                            {file.modifiedTime ? new Date(file.modifiedTime).toLocaleDateString('id-ID') : '-'}
                          </td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {file.webViewLink && (
                                <a
                                  href={file.webViewLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition cursor-pointer"
                                  title="Buka Berkas di Google Drive"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                              <button
                                onClick={() => setDeleteConfirmTarget(file)}
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/40 text-rose-600 dark:text-rose-400 transition cursor-pointer"
                                title="Hapus Berkas dari Google Drive"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : accessToken ? (
              <div className="py-10 text-center text-xs text-slate-400 space-y-1">
                <div>Belum ada berkas yang ditemukan di Google Drive akun ini.</div>
                <div className="text-[11px] text-slate-500">Gunakan tombol di atas untuk mencadangkan data pertama Anda.</div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* MODAL: CREATE FOLDER */}
      {showFolderModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-800 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setShowFolderModal(false)}
              className="absolute top-4 right-4 p-1 rounded-xl text-slate-400 hover:text-slate-600 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center">
                <FolderPlus className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Buat Folder Google Drive</h4>
                <p className="text-[11px] text-slate-400">Atur direktori untuk arsip LMS LPK MSR</p>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Nama Folder:</label>
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Contoh: LPK MSR LMS - Arsip Sertifikat"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                onClick={() => setShowFolderModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-700 transition cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleCreateFolder}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition cursor-pointer shadow-md"
              >
                Buat Folder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MANDATORY CONFIRMATION DIALOG FOR DESTRUCTIVE OPERATIONS */}
      {deleteConfirmTarget && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 max-w-md w-full border-2 border-rose-500/40 space-y-4 shadow-2xl relative animate-fadeIn">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-500 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1">
              <h4 className="font-black text-base text-slate-900 dark:text-white">Konfirmasi Penghapusan Berkas</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Apakah Anda yakin ingin menghapus berkas berikut dari Google Drive Anda secara permanen?
              </p>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs space-y-1 font-mono">
              <div className="text-slate-400 text-[10px]">Nama Berkas:</div>
              <div className="font-extrabold text-rose-500 break-all">{deleteConfirmTarget.name}</div>
              <div className="text-[10px] text-slate-400 pt-1">ID: {deleteConfirmTarget.id}</div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmTarget(null)}
                disabled={isDeletingFile}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleExecuteDeleteFile}
                disabled={isDeletingFile}
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs transition cursor-pointer shadow-md shadow-rose-600/20 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>{isDeletingFile ? 'Menghapus...' : 'Ya, Hapus Berkas'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
