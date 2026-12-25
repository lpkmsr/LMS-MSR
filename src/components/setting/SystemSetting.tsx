import React, { useState, useEffect, useRef } from 'react';
import { SystemSetting, Sertifikat, User } from '../../types';
import {
  Save,
  ShieldCheck,
  CheckCircle2,
  Image as ImageIcon,
  Upload,
  RotateCcw,
  FileText,
  Clock,
  Edit2,
  ArrowRight,
  UserCheck,
  Cloud,
  ExternalLink,
  RefreshCw,
  Award,
  AlertCircle,
  PenTool,
  Trash2,
  Check,
  MessageSquare,
  Send,
  Smartphone,
  Radio,
  Sliders,
  Copy,
  Info,
  Activity,
  BarChart3,
  Target,
  Users,
  Server,
  CreditCard,
  Receipt,
  Landmark,
  Mail,
  Phone,
  Building2,
  Sparkles,
  Key,
  Layers,
  Download,
  FolderArchive,
  Terminal,
  Code2
} from 'lucide-react';
import { downloadProjectZip } from '../../utils/projectZipExporter';
import { BrandLogo, getStoredLogo, setGlobalLogo, removeGlobalLogo } from '../common/BrandLogo';
import {
  DigitalSignature,
  getStoredSignature,
  setGlobalSignature,
  removeGlobalSignature
} from '../common/DigitalSignature';
import {
  signInWithGoogle,
  getGoogleAccessToken,
  signOutGoogle
} from '../../services/googleWorkspaceService';
import {
  getDriveUploadHistory,
  syncAllCertificatesToGoogleDrive,
  DriveUploadLog
} from '../../services/certificateDriveService';
import {
  getWhatsAppConfig,
  saveWhatsAppConfig,
  getWhatsAppLogs,
  clearWhatsAppLogs,
  sendWhatsAppNotification,
  normalizeIndonesianPhone
} from '../../services/whatsappService';
import { WhatsAppNotificationConfig, WhatsAppLog, WhatsAppProvider } from '../../types';

interface SystemSettingProps {
  settings: SystemSetting;
  setSettings: React.Dispatch<React.SetStateAction<SystemSetting>>;
  sertifikats?: Sertifikat[];
  setSertifikats?: React.Dispatch<React.SetStateAction<Sertifikat[]>>;
  users?: User[];
  setUsers?: React.Dispatch<React.SetStateAction<User[]>>;
  onNavigateTab?: (tab: any) => void;
}

export const SystemSettingView: React.FC<SystemSettingProps> = ({
  settings,
  setSettings,
  sertifikats = [],
  setSertifikats,
  users = [],
  setUsers,
  onNavigateTab
}) => {
  const [formData, setFormData] = useState<SystemSetting>(settings);
  const [activeTab, setActiveTab] = useState<
    'sys' | 'profile' | 'profile-monev' | 'profile-admin' | 'profile-keuangan' | 'whatsapp' | 'export-project'
  >('sys');

  // Official Profiles State (Direktur & 3 Divisi Resmi)
  const directorUser = users.find((u) => u.id === 'U1' || u.name.includes('Sanusi'));
  const monevUser = users.find((u) => u.id === 'U10' || u.userCategory?.includes('Monev'));
  const adminUser = users.find((u) => u.id === 'U11' || u.userCategory?.includes('Administrator'));
  const finUser = users.find((u) => u.id === 'U12' || u.userCategory?.includes('Keuangan'));

  const [profileDirector, setProfileDirector] = useState({
    name: formData.ownerName || directorUser?.name || 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
    nip: formData.masterTrainerNip || directorUser?.nip || '198504122010011005',
    title: 'Master Trainer BNSP Level 6 & Lead Asesor Metodologi',
    email: directorUser?.email || formData.email || 'ms.rohendi75@gmail.com',
    phone: formData.phone || directorUser?.phone || '081-214-700-501',
    jabatan: 'DIREKTUR LPK MSR INDONESIA',
    ruang: 'Ruang Direktur & Pimpinan Lembaga Lt. 2',
    lokasi: 'Graha Kampus Terpadu LPK MSR Sumedang'
  });

  const [profileMonev, setProfileMonev] = useState({
    name: monevUser?.name || 'Fajar Pratama, S.Pd., M.Ed.',
    nip: monevUser?.nip || '198706152011011003',
    title: 'Lead Auditor Mutu Pelatihan Vokasi & ROTI',
    email: monevUser?.email || 'monev@lpkmsr.co.id',
    phone: monevUser?.phone || '0812-2244-6688',
    ruang: 'Ruang Monev & Mutu Akademik Lt. 2',
    lokasi: 'Kampus Terpadu LPK MSR Sumedang'
  });

  const [profileAdmin, setProfileAdmin] = useState({
    name: adminUser?.name || 'Bambang Trianto, S.Kom.',
    nip: adminUser?.nip || '199003252014021001',
    title: 'Certified Systems & Cloud Administrator BNSP',
    email: adminUser?.email || 'admin.lms@lpkmsr.co.id',
    phone: adminUser?.phone || '0812-3355-7799',
    ruang: 'Ruang NOC & Server LPK MSR',
    lokasi: 'Cloud Host & Backup Gateway'
  });

  const [profileKeuangan, setProfileKeuangan] = useState({
    name: finUser?.name || 'Dewi Anggraeni, S.E., M.Ak.',
    nip: finUser?.nip || '198911142013012002',
    title: 'Certified Financial Officer & Ahli Pengadaan APBD/e-Katalog',
    email: finUser?.email || 'keuangan@lpkmsr.co.id',
    phone: finUser?.phone || '0812-4466-8800',
    ruang: 'Ruang Kas & Perbendaharaan Lt. 1',
    lokasi: 'Loket Layanan Keuangan Resmi LPK MSR',
    bank: 'Bank BJB / Mandiri Cabang Sumedang',
    rekening: '130-00-9988776-1',
    atasNama: 'LPK MANDIRI SUKSES REPUTASI',
    npwp: '01.234.567.8-428.000'
  });

  const [editingDivision, setEditingDivision] = useState<'director' | 'monev' | 'admin' | 'keuangan' | null>(null);
  const [divisionFormData, setDivisionFormData] = useState<any>({});
  const [divisionSavedToast, setDivisionSavedToast] = useState<string | null>(null);

  const handleOpenEditDivision = (div: 'director' | 'monev' | 'admin' | 'keuangan') => {
    setEditingDivision(div);
    if (div === 'director') setDivisionFormData({ ...profileDirector });
    else if (div === 'monev') setDivisionFormData({ ...profileMonev });
    else if (div === 'admin') setDivisionFormData({ ...profileAdmin });
    else setDivisionFormData({ ...profileKeuangan });
  };

  const handleSaveDivisionProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDivision === 'director') {
      setProfileDirector(divisionFormData);
      setFormData((prev) => ({
        ...prev,
        ownerName: divisionFormData.name,
        masterTrainerNip: divisionFormData.nip,
        email: divisionFormData.email,
        phone: divisionFormData.phone
      }));
      setSettings((prev) => ({
        ...prev,
        ownerName: divisionFormData.name,
        masterTrainerNip: divisionFormData.nip,
        email: divisionFormData.email,
        phone: divisionFormData.phone
      }));
      if (setUsers) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === 'U1' || u.name.includes('Sanusi')
              ? {
                  ...u,
                  name: divisionFormData.name,
                  nip: divisionFormData.nip,
                  email: divisionFormData.email,
                  phone: divisionFormData.phone
                }
              : u
          )
        );
      }
      setDivisionSavedToast('Profil Direktur LPK MSR berhasil diperbarui & disinkronkan ke Pengaturan Lembaga!');
    } else if (editingDivision === 'monev') {
      setProfileMonev(divisionFormData);
      if (setUsers) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === 'U10' || u.userCategory?.includes('Monev')
              ? { ...u, name: divisionFormData.name, nip: divisionFormData.nip, email: divisionFormData.email, phone: divisionFormData.phone }
              : u
          )
        );
      }
      setDivisionSavedToast('Profil Divisi Monitoring & Evaluasi Diklat berhasil diperbarui & disinkronkan ke Master User!');
    } else if (editingDivision === 'admin') {
      setProfileAdmin(divisionFormData);
      if (setUsers) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === 'U11' || u.userCategory?.includes('Administrator')
              ? { ...u, name: divisionFormData.name, nip: divisionFormData.nip, email: divisionFormData.email, phone: divisionFormData.phone }
              : u
          )
        );
      }
      setDivisionSavedToast('Profil Administrator LPK MSR berhasil diperbarui & disinkronkan ke Master User!');
    } else if (editingDivision === 'keuangan') {
      setProfileKeuangan(divisionFormData);
      if (setUsers) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === 'U12' || u.userCategory?.includes('Keuangan')
              ? { ...u, name: divisionFormData.name, nip: divisionFormData.nip, email: divisionFormData.email, phone: divisionFormData.phone }
              : u
          )
        );
      }
      setDivisionSavedToast('Profil Divisi Keuangan LPK MSR berhasil diperbarui & disinkronkan ke Master User!');
    }
    setEditingDivision(null);
    setTimeout(() => setDivisionSavedToast(null), 4000);
  };

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string | null>(getStoredLogo);

  // WhatsApp Gateway State
  const [waConfig, setWaConfig] = useState<WhatsAppNotificationConfig>(getWhatsAppConfig());
  const [waLogs, setWaLogs] = useState<WhatsAppLog[]>(getWhatsAppLogs());
  const [testRecipientPhone, setTestRecipientPhone] = useState('081214700501');
  const [testRecipientName, setTestRecipientName] = useState('Muhamad Sanusi Rohendi');
  const [testEventType, setTestEventType] = useState<'SERTIFIKAT_TERBIT' | 'JADWAL_ASESMEN_BARU' | 'UJI_COBA'>('SERTIFIKAT_TERBIT');
  const [isTestingWa, setIsTestingWa] = useState(false);
  const [waTestToast, setWaTestToast] = useState<{ msg: string; status: string; waLink?: string } | null>(null);
  const [waSavedSuccess, setWaSavedSuccess] = useState(false);

  // Export to Antigravity & Project ZIP State
  const [isExportingSysZip, setIsExportingSysZip] = useState(false);
  const [exportSysToast, setExportSysToast] = useState<string | null>(null);
  const [copiedSysCmd, setCopiedSysCmd] = useState<string | null>(null);

  // Google Drive Connection State
  const [isGoogleConnected, setIsGoogleConnected] = useState(false);
  const [googleUserEmail, setGoogleUserEmail] = useState<string | null>(null);
  const [isConnectingGoogle, setIsConnectingGoogle] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState({ current: 0, total: 0 });
  const [syncToast, setSyncToast] = useState<string | null>(null);
  const [uploadLogs, setUploadLogs] = useState<DriveUploadLog[]>([]);

  // Check token status and load history
  useEffect(() => {
    const token = getGoogleAccessToken();
    setIsGoogleConnected(!!token);
    setUploadLogs(getDriveUploadHistory());

    const handleUploadEvent = () => {
      setUploadLogs(getDriveUploadHistory());
    };
    window.addEventListener('lpk-cert-drive-uploaded', handleUploadEvent);
    return () => window.removeEventListener('lpk-cert-drive-uploaded', handleUploadEvent);
  }, []);

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<string | null>;
      setLogoPreview(customEvent.detail ?? getStoredLogo());
    };
    window.addEventListener('lpk-logo-changed', handleUpdate);
    return () => window.removeEventListener('lpk-logo-changed', handleUpdate);
  }, []);

  // WhatsApp Gateway Listeners
  useEffect(() => {
    const handleLogAdded = () => {
      setWaLogs(getWhatsAppLogs());
    };
    const handleLogsCleared = () => {
      setWaLogs([]);
    };
    const handleConfigUpdated = (e: any) => {
      if (e.detail) setWaConfig(e.detail);
    };
    window.addEventListener('lpk-whatsapp-log-added', handleLogAdded);
    window.addEventListener('lpk-whatsapp-logs-cleared', handleLogsCleared);
    window.addEventListener('lpk-whatsapp-config-updated', handleConfigUpdated);
    return () => {
      window.removeEventListener('lpk-whatsapp-log-added', handleLogAdded);
      window.removeEventListener('lpk-whatsapp-logs-cleared', handleLogsCleared);
      window.removeEventListener('lpk-whatsapp-config-updated', handleConfigUpdated);
    };
  }, []);

  const handleSaveWaConfig = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    saveWhatsAppConfig(waConfig);
    setWaSavedSuccess(true);
    setTimeout(() => setWaSavedSuccess(false), 3500);
  };

  const handleClearAllWaLogs = () => {
    if (window.confirm('Yakin ingin mengosongkan seluruh riwayat log notifikasi WhatsApp?')) {
      clearWhatsAppLogs();
      setWaLogs([]);
    }
  };

  const handleSendTestWa = async () => {
    setIsTestingWa(true);
    try {
      if (testEventType === 'SERTIFIKAT_TERBIT') {
        const dummyCert: Sertifikat = sertifikats[0] || {
          id: 'CERT-DEMO',
          certNumber: 'MSR-71/TOT-L6/GIB/2026',
          pesertaId: 'PST-01',
          pesertaName: testRecipientName,
          nip: '198705122011011002',
          kelasTitle: 'Master Trainer & Metodologi Pelatihan Kerja (BNSP Level 6)',
          skemaCompetency: 'Standar Kompetensi Kerja Nasional Indonesia (SKKNI)',
          issueDate: new Date().toISOString().slice(0, 10),
          signatureHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
          status: 'Valid'
        };
        const res = await sendWhatsAppNotification({
          recipientPhone: testRecipientPhone,
          recipientName: testRecipientName,
          message: `*LPK MANDIRI SUKSES REPUTASI (MSR INDONESIA)*\n*UJI COBA NOTIFIKASI E-SERTIFIKAT KELULUSAN* 🎓\n\nYth. Sdr/i *${testRecipientName}*,\n\nSelamat! E-Sertifikat Kelulusan Anda telah berstatus *Sudah Terbit* dengan No. Registrasi: *${dummyCert.certNumber}*.\n\nVerifikasi dokumen resmi:\n${typeof window !== 'undefined' ? window.location.origin : 'https://lms.lpkmsr.co.id'}/?verify=${encodeURIComponent(dummyCert.certNumber)}\n\n_Pesan otomatis dikirim via WhatsApp Gateway LPK MSR._`,
          eventType: 'SERTIFIKAT_TERBIT',
          configOverride: waConfig
        });
        setWaTestToast({
          msg: `Uji coba WhatsApp E-Sertifikat berhasil diproses (${res.status})!`,
          status: res.status,
          waLink: res.waDirectUrl
        });
      } else if (testEventType === 'JADWAL_ASESMEN_BARU') {
        const res = await sendWhatsAppNotification({
          recipientPhone: testRecipientPhone,
          recipientName: testRecipientName,
          message: `*LPK MANDIRI SUKSES REPUTASI (MSR INDONESIA)*\n*UJI COBA PEMBERITAHUAN JADWAL ASESMEN BNSP* 📋\n\nYth. Sdr/i *${testRecipientName}*,\n\nJadwal asesmen kompetensi Anda telah ditetapkan untuk tanggal ${new Date().toISOString().slice(0, 10)} pukul 09:00 WIB di TUK Graha MSR.\n\nSilakan hadir tepat waktu dengan membawa bukti portofolio unjuk kerja.\n\n_Pesan otomatis dikirim melalui WhatsApp API Gateway LPK MSR._`,
          eventType: 'JADWAL_ASESMEN_BARU',
          configOverride: waConfig
        });
        setWaTestToast({
          msg: `Uji coba WhatsApp Jadwal Asesmen berhasil diproses (${res.status})!`,
          status: res.status,
          waLink: res.waDirectUrl
        });
      } else {
        const res = await sendWhatsAppNotification({
          recipientPhone: testRecipientPhone,
          recipientName: testRecipientName,
          message: `*LPK MANDIRI SUKSES REPUTASI (MSR INDONESIA)*\n*TES INTEGRASI WHATSAPP GATEWAY* ⚡\n\nKoneksi WhatsApp Gateway (${waConfig.provider.toUpperCase()}) aktif dan berfungsi normal.\nTimestamp: ${new Date().toLocaleString('id-ID')}`,
          eventType: 'UJI_COBA',
          configOverride: waConfig
        });
        setWaTestToast({
          msg: `Tes koneksi WhatsApp Gateway berhasil (${res.status})!`,
          status: res.status,
          waLink: res.waDirectUrl
        });
      }
      setWaLogs(getWhatsAppLogs());
      setTimeout(() => setWaTestToast(null), 8000);
    } catch (err: any) {
      setWaTestToast({
        msg: `Gagal mengirim tes WhatsApp: ${err.message || 'Error'}`,
        status: 'Gagal'
      });
      setTimeout(() => setWaTestToast(null), 5000);
    } finally {
      setIsTestingWa(false);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setLogoPreview(result);
          setGlobalLogo(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetLogo = () => {
    removeGlobalLogo();
    setLogoPreview(null);
  };

  // Signature management state & handlers
  const [signaturePreview, setSignaturePreview] = useState<string | null>(getStoredSignature);
  const [signatureMode, setSignatureMode] = useState<'upload' | 'draw'>('upload');
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const signatureCanvasRef = useRef<HTMLCanvasElement>(null);
  const signatureFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleSigUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<string | null>;
      setSignaturePreview(customEvent.detail ?? getStoredSignature());
    };
    window.addEventListener('lpk-signature-changed', handleSigUpdate);
    return () => window.removeEventListener('lpk-signature-changed', handleSigUpdate);
  }, []);

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setSignaturePreview(result);
          setGlobalSignature(result);
          setSyncToast('Contoh tanda tangan Direktur berhasil diunggah & diterapkan ke seluruh E-Sertifikat!');
          setTimeout(() => setSyncToast(null), 3500);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetSignature = () => {
    removeGlobalSignature();
    setSignaturePreview(null);
    setSyncToast('Tanda tangan dikembalikan ke format kaligrafi resmi standar LPK MSR.');
    setTimeout(() => setSyncToast(null), 3500);
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    setHasDrawn(true);
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1e3a8a';
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const handleClearCanvas = () => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleSaveDrawnSignature = () => {
    const canvas = signatureCanvasRef.current;
    if (!canvas || !hasDrawn) return;
    const dataUrl = canvas.toDataURL('image/png');
    setSignaturePreview(dataUrl);
    setGlobalSignature(dataUrl);
    setSyncToast('Goresan tanda tangan digital Direktur berhasil disimpan & diterapkan!');
    setTimeout(() => setSyncToast(null), 3500);
  };

  const handleConnectGoogle = async () => {
    setIsConnectingGoogle(true);
    try {
      const result = await signInWithGoogle();
      if (result) {
        setIsGoogleConnected(true);
        setGoogleUserEmail(result.user.email);
        setSyncToast('Akun Google Drive LPK MSR berhasil terhubung!');
        setTimeout(() => setSyncToast(null), 4000);
      }
    } catch (err: any) {
      alert(`Gagal menghubungkan Google Drive: ${err?.message || 'Error otentikasi'}`);
    } finally {
      setIsConnectingGoogle(false);
    }
  };

  const handleDisconnectGoogle = async () => {
    await signOutGoogle();
    setIsGoogleConnected(false);
    setGoogleUserEmail(null);
  };

  const handleBatchSyncToDrive = async () => {
    if (!isGoogleConnected) {
      await handleConnectGoogle();
      const token = await getGoogleAccessToken();
      if (!token) return;
    }

    if (sertifikats.length === 0) {
      alert('Belum ada sertifikat terbit di sistem untuk diunggah.');
      return;
    }

    setIsSyncing(true);
    setSyncProgress({ current: 0, total: sertifikats.length });

    try {
      const folderName =
        formData.driveCertificatesFolderName || 'LPK MSR INDONESIA - E-Sertifikat Terverifikasi';
      const result = await syncAllCertificatesToGoogleDrive(sertifikats, {
        folderName,
        onProgress: (current, total) => {
          setSyncProgress({ current, total });
        }
      });

      setUploadLogs(getDriveUploadHistory());
      setSyncToast(
        `Berhasil menyinkronkan ${result.successCount} file PDF sertifikat ke folder "${folderName}" di Google Drive!`
      );
      setTimeout(() => setSyncToast(null), 5000);

      // Refresh sertifikats in state if setSertifikats is provided
      if (setSertifikats) {
        setSertifikats((prev) => [...prev]);
      }
    } catch (err: any) {
      alert(`Sinkronisasi Google Drive gagal: ${err?.message}`);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Setting System & Profile Management
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Konfigurasi parameter LPK MSR, Kop Surat Resmi Lembaga, integrasi Google Drive, dan profil Direktur LPK MSR
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Pengaturan Sistem & Konfigurasi Organisasi Berhasil Disimpan!</span>
        </div>
      )}

      {syncToast && (
        <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <Cloud className="w-4 h-4 text-blue-600" />
          <span>{syncToast}</span>
        </div>
      )}

      {waSavedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Konfigurasi WhatsApp Gateway & Otomasi Notifikasi Berhasil Disimpan!</span>
        </div>
      )}

      {waTestToast && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{waTestToast.msg}</span>
          </div>
          {waTestToast.waLink && (
            <a
              href={waTestToast.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[11px] flex items-center gap-1.5 transition shrink-0 cursor-pointer shadow-sm"
            >
              <span>Buka di WhatsApp Web</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      )}

      {/* SETTING & PROFILES TABS */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-bold flex-wrap">
        <button
          onClick={() => setActiveTab('sys')}
          className={`px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'sys'
              ? 'bg-amber-500 text-slate-950 shadow font-black'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Konfigurasi Lembaga</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'profile'
              ? 'bg-amber-500 text-slate-950 shadow font-black'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Profil Direktur</span>
        </button>

        <button
          onClick={() => setActiveTab('profile-monev')}
          className={`px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'profile-monev'
              ? 'bg-cyan-500 text-slate-950 shadow font-black'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>1. Profil Divisi Monitoring & Evaluasi Diklat</span>
        </button>

        <button
          onClick={() => setActiveTab('profile-admin')}
          className={`px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'profile-admin'
              ? 'bg-purple-500 text-white shadow font-black'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Server className="w-3.5 h-3.5" />
          <span>2. Profil Administrator LPK MSR</span>
        </button>

        <button
          onClick={() => setActiveTab('profile-keuangan')}
          className={`px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'profile-keuangan'
              ? 'bg-emerald-500 text-slate-950 shadow font-black'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>3. Profil Divisi Keuangan LPK MSR</span>
        </button>

        <button
          onClick={() => setActiveTab('whatsapp')}
          className={`px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'whatsapp'
              ? 'bg-emerald-600 text-white shadow font-black'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp API</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        </button>

        <button
          onClick={() => setActiveTab('export-project')}
          className={`px-3.5 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'export-project'
              ? 'bg-indigo-600 text-white shadow font-black'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FolderArchive className="w-3.5 h-3.5" />
          <span>Export Antigravity (ZIP)</span>
          <span className="text-[9px] bg-indigo-500/30 text-indigo-200 px-1.5 py-0.2 rounded font-mono font-bold">
            NEW
          </span>
        </button>
      </div>

      {activeTab === 'sys' ? (
        <form
          onSubmit={handleSave}
          className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-6 shadow-sm text-xs"
        >
          {/* 1. INFORMASI UTAMA LEMBAGA & LOGO */}
          <div className="space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-2">
              <h2 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Identitas Lembaga & Logo Resmi
              </h2>
              <p className="text-[11px] text-slate-500">
                Nama resmi instansi dan logo utama untuk seluruh modul aplikasi
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Nama Aplikasi LMS:
                </label>
                <input
                  type="text"
                  value={formData.appName}
                  onChange={(e) => setFormData({ ...formData, appName: e.target.value })}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-bold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Nama Lembaga Pelatihan (LPK):
                </label>
                <input
                  type="text"
                  value={formData.organizationName}
                  onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-bold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
            </div>

            {/* LOGO INSTANSI / FILE KEDUA */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-amber-500/30 flex items-center justify-center p-1 shrink-0">
                  <BrandLogo size="md" />
                </div>
                <div>
                  <div className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-amber-500" />
                    <span>Logo Resmi Lembaga LPK MSR (File Logo)</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Logo resmi ditampilkan di Kop Surat Resmi, Navbar, Sidebar, E-Sertifikat, dan Dokumen Formal.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <label className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition cursor-pointer flex items-center gap-1.5 shadow">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Logo Lembaga</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />
                </label>
                {logoPreview && (
                  <button
                    type="button"
                    onClick={handleResetLogo}
                    className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold text-xs transition flex items-center gap-1 cursor-pointer"
                    title="Kembalikan ke Logo Default LPK MSR"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Default</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* 2. SECTION KOP SURAT LEMBAGA RESMI                        */}
          {/* ======================================================== */}
          <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    Kop Surat Lembaga: Identitas LPK MSR INDONESIA & Akreditasi BNSP
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Konfigurasi kop surat resmi: Memuat identitas LPK MANDIRI SUKSES REPUTASI (MSR INDONESIA), status akreditasi resmi BNSP, alamat resmi, kontak, dan nomor registrasi dokumen resmi.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold self-start sm:self-auto">
                Format Standar BNSP
              </span>
            </div>

            {/* Form Fields Kop Surat */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Identitas Lembaga (Nama Resmi Baris 1):
                </label>
                <input
                  type="text"
                  value={formData.kopSuratTitle || 'LEMBAGA PELATIHAN KERJA MANDIRI SUKSES REPUTASI'}
                  onChange={(e) => setFormData({ ...formData, kopSuratTitle: e.target.value })}
                  placeholder="LEMBAGA PELATIHAN KERJA MANDIRI SUKSES REPUTASI"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-black text-slate-900 dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Sub-Identitas Lembaga (Baris 2):
                </label>
                <input
                  type="text"
                  value={
                    formData.kopSuratSubtitle ||
                    'LPK MSR INDONESIA — PUSAT PENGEMBANGAN KOMPETENSI VOKASI & SPBE'
                  }
                  onChange={(e) => setFormData({ ...formData, kopSuratSubtitle: e.target.value })}
                  placeholder="LPK MSR INDONESIA — PUSAT PENGEMBANGAN KOMPETENSI VOKASI & SPBE"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-semibold"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Status Akreditasi Resmi BNSP:
                </label>
                <input
                  type="text"
                  value={formData.bnspAccreditation}
                  onChange={(e) => setFormData({ ...formData, bnspAccreditation: e.target.value })}
                  placeholder="MET.000.003829 / 74312 2424 4 0231225"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold text-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Nomor Registrasi BNSP:
                </label>
                <input
                  type="text"
                  value={formData.bnspRegisterNo}
                  onChange={(e) => setFormData({ ...formData, bnspRegisterNo: e.target.value })}
                  placeholder="74312 2424 4 0231225"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold text-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Nomor Registrasi Dokumen Resmi:
                </label>
                <input
                  type="text"
                  value={formData.kopSuratDocRegNo || 'MSR-BNSP/SERT/2026/001'}
                  onChange={(e) => setFormData({ ...formData, kopSuratDocRegNo: e.target.value })}
                  placeholder="MSR-BNSP/SERT/2026/001"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono font-bold text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Website Resmi / Portal:
                </label>
                <input
                  type="text"
                  value={formData.kopSuratWebsite || 'https://msr-learning.id'}
                  onChange={(e) => setFormData({ ...formData, kopSuratWebsite: e.target.value })}
                  placeholder="https://msr-learning.id"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono text-slate-900 dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Alamat Resmi Lembaga:
                </label>
                <input
                  type="text"
                  value={formData.kopSuratAddress || formData.address}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      kopSuratAddress: e.target.value,
                      address: e.target.value
                    })
                  }
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Kontak Resmi (Telepon / WhatsApp / Email):
                </label>
                <input
                  type="text"
                  value={formData.kopSuratContact || `${formData.phone} | ${formData.email}`}
                  onChange={(e) => setFormData({ ...formData, kopSuratContact: e.target.value })}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {/* PRATINJAU LANGSUNG (LIVE PREVIEW) KOP SURAT FORMAL */}
            <div className="pt-3">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Pratinjau Visual Kop Surat Lembaga (Live Formal Preview):</span>
                <span className="text-amber-500 font-bold font-mono">Standar A4 Formal Dokumen Diklat</span>
              </div>

              <div className="bg-white text-slate-900 p-6 sm:p-7 rounded-2xl border-2 border-slate-300 dark:border-slate-600 shadow-md select-none font-sans">
                <div className="flex items-center gap-4 pb-2.5">
                  <div className="w-16 h-16 rounded-xl bg-slate-900 border border-amber-500/40 flex items-center justify-center p-1.5 shrink-0 shadow-sm">
                    <BrandLogo size="md" />
                  </div>
                  <div className="flex-1 text-center">
                    <h2 className="text-base sm:text-lg font-black tracking-tight text-slate-950 uppercase leading-snug font-serif">
                      {formData.kopSuratTitle || 'LEMBAGA PELATIHAN KERJA MANDIRI SUKSES REPUTASI'}
                    </h2>
                    <div className="text-xs font-black text-amber-700 tracking-wider mt-0.5 uppercase">
                      {formData.kopSuratSubtitle ||
                        'LPK MSR INDONESIA — PUSAT PENGEMBANGAN KOMPETENSI VOKASI & SPBE'}
                    </div>
                    <div className="text-[10px] font-bold text-slate-700 mt-1">
                      Status Akreditasi BNSP RI:{' '}
                      <span className="font-mono text-slate-900 font-extrabold">
                        {formData.bnspAccreditation || 'MET.000.003829 / 74312 2424 4 0231225'}
                      </span>{' '}
                      • No. Register:{' '}
                      <span className="font-mono text-slate-900 font-extrabold">
                        {formData.bnspRegisterNo || '74312 2424 4 0231225'}
                      </span>
                    </div>
                    <div className="text-[9.5px] text-slate-600 leading-snug mt-0.5">
                      Alamat: {formData.kopSuratAddress || formData.address}
                    </div>
                    <div className="text-[9px] text-slate-500 mt-0.5">
                      {formData.kopSuratContact || `${formData.phone} | Email: ${formData.email}`} • Website:{' '}
                      {formData.kopSuratWebsite || 'https://msr-learning.id'}
                    </div>
                  </div>
                </div>

                {/* GARIS GANDA FORMAL KOP SURAT (GARIS TEBAL & GARIS TIPIS) */}
                <div className="border-b-[2.5px] border-slate-900"></div>
                <div className="border-b border-slate-900 pt-0.5 mb-2.5"></div>

                <div className="flex items-center justify-between text-[10px] text-slate-600 font-mono">
                  <div>
                    Nomor Registrasi Dokumen:{' '}
                    <span className="font-black text-slate-900">
                      {formData.kopSuratDocRegNo || 'MSR-BNSP/SERT/2026/001'}
                    </span>
                  </div>
                  <div>Status: Dokumen Resmi Terverifikasi Digital TTE</div>
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* 3. SECTION GOOGLE DRIVE API & BACKGROUND SERVICE          */}
          {/* ======================================================== */}
          <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-700 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-500 flex items-center justify-center shrink-0">
                  <Cloud className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <span>Layanan Background Google Drive: Otomatisasi Unggah E-Sertifikat</span>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-mono font-bold border border-blue-500/20">
                      Google Drive API v3
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Otomatis mengunggah file PDF sertifikat yang baru diterbitkan ke folder khusus di Google Drive milik LPK MSR INDONESIA.
                  </p>
                </div>
              </div>

              {/* Status Koneksi Akun Google Drive */}
              <div className="flex items-center gap-2">
                {isGoogleConnected ? (
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Google Drive Terhubung ({googleUserEmail || 'LPK MSR'})</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleDisconnectGoogle}
                      className="px-2 py-1 text-[11px] text-slate-400 hover:text-rose-400 transition cursor-pointer"
                    >
                      Putus
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleConnectGoogle}
                    disabled={isConnectingGoogle}
                    className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs transition flex items-center gap-1.5 shadow cursor-pointer"
                  >
                    <Cloud className="w-3.5 h-3.5" />
                    <span>
                      {isConnectingGoogle ? 'Menghubungkan...' : 'Hubungkan Akun Google Drive'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Pengaturan Folder & Toggle Background Upload */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Nama Folder Spesifik di Google Drive:
                </label>
                <input
                  type="text"
                  value={
                    formData.driveCertificatesFolderName ||
                    'LPK MSR INDONESIA - E-Sertifikat Terverifikasi'
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      driveCertificatesFolderName: e.target.value
                    })
                  }
                  className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white font-bold"
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Folder ini otomatis dibuat/ditemukan di Google Drive saat sertifikat pertama kali diunggah.
                </p>
              </div>

              <div className="flex flex-col justify-center space-y-2 p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.autoUploadCertToDrive !== false}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        autoUploadCertToDrive: e.target.checked
                      })
                    }
                    className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                  />
                  <div>
                    <span className="font-extrabold text-slate-900 dark:text-white text-xs block">
                      Otomatis Unggah File PDF Sertifikat Baru ke Google Drive
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      Layanan di background langsung memproses pembuatan PDF dan menyimpannya ke folder Google Drive LPK MSR secara instan.
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {/* Tombol Aksi Sinkronisasi Massal Seluruh Sertifikat */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-white">
                  Total E-Sertifikat Terbit di Sistem:{' '}
                  <span className="text-amber-500 font-mono font-black">
                    {sertifikats.length} Dokumen Resmi
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Sinkronkan seluruh arsip berkas sertifikat yang telah terbit ke folder khusus Google Drive milik LPK MSR INDONESIA.
                </p>
              </div>

              <button
                type="button"
                onClick={handleBatchSyncToDrive}
                disabled={isSyncing}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs transition flex items-center gap-2 shadow-md shadow-blue-600/20 cursor-pointer disabled:opacity-50 shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>
                  {isSyncing
                    ? `Mengunggah (${syncProgress.current}/${syncProgress.total})...`
                    : 'Sinkronkan & Unggah Seluruh Sertifikat (PDF)'}
                </span>
              </button>
            </div>

            {/* Riwayat Log Unggahan Otomatis Google Drive */}
            {uploadLogs.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                  <span>Log Aktivitas Unggahan Background Google Drive:</span>
                  <span className="text-blue-500 font-mono text-[10px]">
                    {uploadLogs.length} Entri Terakhir
                  </span>
                </div>
                <div className="overflow-x-auto max-h-48 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                      <tr>
                        <th className="p-2">Waktu</th>
                        <th className="p-2">No. Sertifikat</th>
                        <th className="p-2">Nama Peserta</th>
                        <th className="p-2">Nama Berkas PDF</th>
                        <th className="p-2 text-center">Status</th>
                        <th className="p-2 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                      {uploadLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                          <td className="p-2 font-mono text-slate-500">{log.uploadedAt}</td>
                          <td className="p-2 font-mono font-bold text-amber-500">{log.certNumber}</td>
                          <td className="p-2 font-bold text-slate-900 dark:text-white">
                            {log.pesertaName}
                          </td>
                          <td className="p-2 font-mono text-slate-600 dark:text-slate-400 truncate max-w-[200px]">
                            {log.fileName}
                          </td>
                          <td className="p-2 text-center">
                            {log.status === 'success' ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-500">
                                Berhasil
                              </span>
                            ) : log.status === 'in_progress' ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-500">
                                Mengunggah...
                              </span>
                            ) : (
                              <span
                                className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-500"
                                title={log.errorMessage}
                              >
                                Gagal
                              </span>
                            )}
                          </td>
                          <td className="p-2 text-right">
                            {log.webViewLink ? (
                              <a
                                href={log.webViewLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-blue-500 hover:text-blue-400 font-bold text-[10px]"
                              >
                                <span>Buka Drive</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <span className="text-slate-400">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* 4. INTEGRASI SPBE & SWITCH UMUM */}
          <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                Endpoint Integrasi SPBE Pemkab:
              </label>
              <input
                type="text"
                value={formData.spbeIntegrationUrl}
                onChange={(e) => setFormData({ ...formData, spbeIntegrationUrl: e.target.value })}
                className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div className="space-y-2 pt-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.enableGpsVerification}
                  onChange={(e) =>
                    setFormData({ ...formData, enableGpsVerification: e.target.checked })
                  }
                  className="w-4 h-4 text-amber-500 rounded border-slate-300 focus:ring-amber-500"
                />
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Aktifkan Verifikasi Geofencing GPS & Swafoto Presensi
                </span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.enableAutoCertificate}
                  onChange={(e) =>
                    setFormData({ ...formData, enableAutoCertificate: e.target.checked })
                  }
                  className="w-4 h-4 text-amber-500 rounded border-slate-300 focus:ring-amber-500"
                />
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Aktifkan Penerbitan Otomatis E-Sertifikat dengan SHA-256
                </span>
              </label>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-6 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Konfigurasi Organisasi</span>
            </button>
          </div>
        </form>
      ) : activeTab === 'profile' ? (
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800 text-xs">
          {/* Director Header Card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-black text-2xl flex items-center justify-center border-2 border-amber-300 shadow-lg shrink-0">
                SR
              </div>
              <div>
                <div className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full inline-block uppercase tracking-wider">
                  {profileDirector.jabatan || 'DIREKTUR LPK MSR INDONESIA'}
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                  {profileDirector.name}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-amber-400 font-mono text-xs font-bold">NIP. {profileDirector.nip}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-emerald-400 font-bold text-xs">{profileDirector.title}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" /> Pejabat Penandatangan Sah
              </span>
              <button
                type="button"
                onClick={() => handleOpenEditDivision('director')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer shadow-md transition"
                title="Edit data profil Direktur LPK MSR"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Profil</span>
              </button>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('master-user')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-slate-700 cursor-pointer"
                  title="Lihat akun Direktur di Master Data Pengguna System"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Master Data User</span>
                </button>
              )}
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Mail className="w-3 h-3 text-amber-400" /> Email Kedinasan:
              </div>
              <div className="font-mono text-white text-xs font-bold">{profileDirector.email}</div>
              <div className="text-[10px] text-slate-500">Kanal Resmi Surat & Dokumen Direktur</div>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Phone className="w-3 h-3 text-emerald-400" /> WhatsApp / Kontak Resmi:
              </div>
              <div className="font-mono text-amber-400 text-xs font-bold">{profileDirector.phone}</div>
              <div className="text-[10px] text-slate-500">Hotline Kepemimpinan Lembaga</div>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Building2 className="w-3 h-3 text-purple-400" /> Ruang Kerja Kedinasan:
              </div>
              <div className="text-white text-xs font-bold">{profileDirector.ruang}</div>
              <div className="text-[10px] text-slate-500">{profileDirector.lokasi}</div>
            </div>
          </div>

          {/* SIGNATURE CONFIGURATION & UPLOAD SECTION */}
          <div className="p-5 sm:p-6 bg-slate-950 rounded-3xl border border-amber-500/40 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <PenTool className="w-4 h-4 text-amber-400" />
                  <span>Manajemen Contoh Tanda Tangan & Stempel Resmi Direktur</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Tanda tangan ini otomatis disematkan pada seluruh E-Sertifikat, Transkrip 14 Unit SKKNI, dan Berkas PDF Cetak LPK MSR INDONESIA.
                </p>
              </div>

              {signaturePreview && (
                <button
                  type="button"
                  onClick={handleResetSignature}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer self-start sm:self-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                  <span>Reset ke Standar Resmi</span>
                </button>
              )}
            </div>

            {/* Current Signature Display */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-5 bg-white text-slate-950 p-4 rounded-2xl border-2 border-amber-400/80 shadow-md flex flex-col items-center justify-center space-y-2 text-center">
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                  Pratinjau Tanda Tangan & Stempel Aktif:
                </div>
                <div className="py-2">
                  <DigitalSignature showUploadTrigger={false} />
                </div>
                <div className="border-t border-slate-200 pt-2 w-full">
                  <div className="font-serif font-black text-xs text-blue-950 underline decoration-amber-500">
                    M. Sanusi Rohendi, S.P, MM, CRMO, CGRA
                  </div>
                  <div className="text-[9px] text-slate-500 font-bold mt-0.5">
                    Direktur LPK MSR INDONESIA
                  </div>
                </div>
              </div>

              {/* Upload or Draw Control */}
              <div className="md:col-span-7 space-y-4">
                {/* Mode Selector */}
                <div className="flex items-center gap-2 p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs">
                  <button
                    type="button"
                    onClick={() => setSignatureMode('upload')}
                    className={`flex-1 py-1.5 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      signatureMode === 'upload'
                        ? 'bg-amber-500 text-slate-950 font-black shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Unggah Berkas Gambar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSignatureMode('draw')}
                    className={`flex-1 py-1.5 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      signatureMode === 'draw'
                        ? 'bg-amber-500 text-slate-950 font-black shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Gambar Langsung (Drawing Pad)</span>
                  </button>
                </div>

                {signatureMode === 'upload' ? (
                  <div className="space-y-3">
                    <input
                      ref={signatureFileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleSignatureUpload}
                    />
                    <div
                      onClick={() => signatureFileInputRef.current?.click()}
                      className="border-2 border-dashed border-slate-700 hover:border-amber-400 rounded-2xl p-6 text-center cursor-pointer bg-slate-900/50 hover:bg-slate-900 transition-colors group space-y-2"
                    >
                      <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto group-hover:scale-105 transition-transform">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div className="text-xs font-bold text-white">
                        Klik untuk Memilih File Gambar Tanda Tangan
                      </div>
                      <p className="text-[10px] text-slate-400 max-w-sm mx-auto">
                        Format disarankan: PNG transparan (background bening) atau JPG bersih berlatar putih dengan resolusi minimal 600x300 px.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>Goreskan tanda tangan Anda pada kanvas di bawah:</span>
                        <button
                          type="button"
                          onClick={handleClearCanvas}
                          className="text-rose-400 hover:text-rose-300 font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus Kanvas</span>
                        </button>
                      </div>
                      <div className="bg-white rounded-2xl border-2 border-slate-700 overflow-hidden relative shadow-inner">
                        <canvas
                          ref={signatureCanvasRef}
                          width={480}
                          height={160}
                          className="w-full h-36 bg-white cursor-crosshair touch-none"
                          onMouseDown={startDrawing}
                          onMouseMove={draw}
                          onMouseUp={stopDrawing}
                          onMouseLeave={stopDrawing}
                          onTouchStart={startDrawing}
                          onTouchMove={draw}
                          onTouchEnd={stopDrawing}
                        />
                        {!hasDrawn && (
                          <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-slate-400 text-xs font-semibold">
                            ✍️ Silakan tanda tangani di sini menggunakan mouse atau layar sentuh
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={handleSaveDrawnSignature}
                        disabled={!hasDrawn}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-2 ${
                          hasDrawn
                            ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md cursor-pointer'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                        <span>Terapkan Goresan Tanda Tangan</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Security & Validation Notice */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/30 space-y-2">
            <div className="font-bold text-amber-400 text-xs flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Otentikasi Tanda Tangan Terhubung Kriptografi SHA-256 (BSrE BSSN Ready)</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Setiap kali dokumen E-Sertifikat diterbitkan, tanda tangan Direktur LPK MSR dipadukan dengan stempel resmi berhologram dan kode hash SHA-256 unik yang tersimpan permanen di database verifikasi publik.
            </p>
          </div>
        </div>
      ) : activeTab === 'profile-monev' ? (
        /* 1. PROFIL DIVISI MONITORING & EVALUASI DIKLAT */
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800 text-xs">
          {/* Header Card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 font-black text-2xl flex items-center justify-center border-2 border-cyan-300 shadow-lg shrink-0">
                ME
              </div>
              <div>
                <div className="bg-cyan-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full inline-block uppercase tracking-wider">
                  DIVISI PENJAMINAN MUTU, MONITORING & EVALUASI DIKLAT
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                  {profileMonev.name}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-cyan-400 font-mono text-xs font-bold">NIP. {profileMonev.nip}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-emerald-400 font-bold text-xs">{profileMonev.title}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-mono">
                Akun Master: U10 (Monev)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Aktif
              </span>
              <button
                onClick={() => handleOpenEditDivision('monev')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs cursor-pointer shadow transition"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Profil</span>
              </button>
              {onNavigateTab && (
                <button
                  onClick={() => onNavigateTab('master-user')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-bold border border-slate-700 cursor-pointer"
                  title="Buka akun ini di Master Data Pengguna System"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Master Data User</span>
                </button>
              )}
            </div>
          </div>

          {/* Contact & Desk Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Mail className="w-3 h-3 text-cyan-400" /> Email Kedinasan:
              </div>
              <div className="font-mono text-white text-xs font-bold">{profileMonev.email}</div>
              <div className="text-[10px] text-slate-500">Kanal Laporan Evaluasi Mutu</div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Phone className="w-3 h-3 text-emerald-400" /> WhatsApp / Kontak Hotline:
              </div>
              <div className="font-mono text-amber-400 text-xs font-bold">{profileMonev.phone}</div>
              <div className="text-[10px] text-slate-500">Layanan Konsultasi Peserta & Instansi</div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Building2 className="w-3 h-3 text-purple-400" /> Ruang Kerja Kedinasan:
              </div>
              <div className="text-white text-xs font-bold">{profileMonev.ruang}</div>
              <div className="text-[10px] text-slate-500">{profileMonev.lokasi}</div>
            </div>
          </div>

          {/* TUPOKSI & LINGKUP TANGGUNG JAWAB */}
          <div className="p-5 sm:p-6 bg-slate-950 rounded-3xl border border-cyan-500/40 space-y-4">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span>Tugas Pokok & Fungsi (Tupoksi) Divisi Monitoring & Evaluasi</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Pengawasan siklus penjaminan mutu belajar, kehadiran GPS, evaluasi ujian CBT, dan analisis ROTI Jack Phillips
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 px-2.5 py-1 rounded-xl">
                SOP-MSR-MONEV-01
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs font-black">
                    1
                  </div>
                  <span>Monitoring Presensi & Kehadiran Peserta</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Memvalidasi swafoto (selfie) dan koordinat GPS peserta diklat dengan toleransi radius 50 meter dari titik pelaksanaan kelas tatap muka atau kehadiran sesi synchronous Zoom.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs font-black">
                    2
                  </div>
                  <span>Evaluasi Ketuntasan Modul & Video Ajar</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Mengukur persentase ketuntasan (progress rate) modul digital SKKNI dan durasi tonton video HLS peserta sebelum diberikan rekomendasi mengikuti Computer Based Test (CBT).
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs font-black">
                    3
                  </div>
                  <span>Audit Nilai CBT & Berita Acara Kelulusan</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Memverifikasi ambang batas kelulusan (passing grade minimal 75 poin), rekapitulasi transkrip nilai 14 unit kompetensi, dan penandatanganan berita acara kelulusan diklat resmi.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs font-black">
                    4
                  </div>
                  <span>Kalkulasi ROTI Model Jack Phillips Level 5</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Mengisolasi dampak murni pelatihan (isolation rate) dan menghitung nilai Return on Training Investment finansial untuk laporan pertanggungjawaban Pemkab dan perusahaan mitra.
                </p>
              </div>
            </div>
          </div>

          {/* KPI & TARGET MUTU */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-cyan-400" /> Target Kompeten
              </div>
              <div className="text-xl font-black text-cyan-400 font-mono">≥ 95%</div>
              <div className="text-[10px] text-slate-500">Kelulusan Peserta Diklat</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <BarChart3 className="w-3.5 h-3.5 text-emerald-400" /> Kepatuhan JP
              </div>
              <div className="text-xl font-black text-emerald-400 font-mono">100%</div>
              <div className="text-[10px] text-slate-500">Sesuai Kurikulum SKKNI</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> SLA Verifikasi Nilai
              </div>
              <div className="text-xl font-black text-amber-400 font-mono">&lt; 24 Jam</div>
              <div className="text-[10px] text-slate-500">Pasca Selesai Ujian CBT</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-purple-400" /> Laporan Evaluasi
              </div>
              <div className="text-xl font-black text-purple-400 font-mono">Auditable</div>
              <div className="text-[10px] text-slate-500">Format PDF Resmi Disnakertrans</div>
            </div>
          </div>
        </div>
      ) : activeTab === 'profile-admin' ? (
        /* 2. PROFIL ADMINISTRATOR LPK MSR */
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800 text-xs">
          {/* Header Card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white font-black text-2xl flex items-center justify-center border-2 border-purple-300 shadow-lg shrink-0">
                AD
              </div>
              <div>
                <div className="bg-purple-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full inline-block uppercase tracking-wider">
                  TIM ADMINISTRATOR SISTEM & TATA KELOLA IT LPK MSR
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                  {profileAdmin.name}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-purple-300 font-mono text-xs font-bold">NIP. {profileAdmin.nip}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-emerald-400 font-bold text-xs">{profileAdmin.title}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold font-mono">
                Akun Master: U11 (Admin)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Super Admin
              </span>
              <button
                onClick={() => handleOpenEditDivision('admin')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs cursor-pointer shadow transition"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Profil</span>
              </button>
              {onNavigateTab && (
                <button
                  onClick={() => onNavigateTab('master-user')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 text-xs font-bold border border-slate-700 cursor-pointer"
                  title="Buka akun ini di Master Data Pengguna System"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Master Data User</span>
                </button>
              )}
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Mail className="w-3 h-3 text-purple-400" /> Email Kedinasan:
              </div>
              <div className="font-mono text-white text-xs font-bold">{profileAdmin.email}</div>
              <div className="text-[10px] text-slate-500">Akses Root & Manajemen Server</div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Phone className="w-3 h-3 text-emerald-400" /> WhatsApp Hotline IT:
              </div>
              <div className="font-mono text-amber-400 text-xs font-bold">{profileAdmin.phone}</div>
              <div className="text-[10px] text-slate-500">Pusat Bantuan Teknis LMS 24/7</div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Server className="w-3 h-3 text-cyan-400" /> Network Operations Center:
              </div>
              <div className="text-white text-xs font-bold">{profileAdmin.ruang}</div>
              <div className="text-[10px] text-slate-500">{profileAdmin.lokasi}</div>
            </div>
          </div>

          {/* TUPOKSI & LINGKUP ADMINISTRATOR */}
          <div className="p-5 sm:p-6 bg-slate-950 rounded-3xl border border-purple-500/40 space-y-4">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Server className="w-4 h-4 text-purple-400" />
                  <span>Tugas Pokok & Tanggung Jawab Administrator Sistem LPK MSR</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Tata kelola RBAC pengguna, keandalan server LMS, auto-sync Google Drive, dan keamanan kriptografi QR
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold bg-purple-950 text-purple-300 border border-purple-800 px-2.5 py-1 rounded-xl">
                SOP-MSR-ADMIN-02
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-black">
                    1
                  </div>
                  <span>Tata Kelola Master Data & Role Based Access Control (RBAC)</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Mengelola otorisasi akun Admin, Instruktur BNSP, Asesor, Peserta ASN, dan Peserta UMKM sesuai hak akses menu yang telah dikonfigurasi pada sistem RBAC v2.6.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-black">
                    2
                  </div>
                  <span>Integrasi Google Workspace & Cloud Backup E-Sertifikat</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Menjaga integrasi OAuth client-side dengan Google Drive API, sinkronisasi otomatis backup sertifikat PDF ke folder cloud terpusat LPK MSR INDONESIA.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-black">
                    3
                  </div>
                  <span>Manajemen Gateway WhatsApp API & Otomasi Notifikasi</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Mengonfigurasi provider WhatsApp Gateway (Wablas, Fonnte, WhatsApp Cloud API), templating pesan dinamis, dan pemantauan delivery log notifikasi peserta.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center text-xs font-black">
                    4
                  </div>
                  <span>Keamanan Siber & Integritas Kriptografi SHA-256</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Memelihara integritas hash SHA-256 pada QR Code E-Sertifikat digital agar tidak dapat dipalsukan, serta memastikan kompatibilitas standar TTE BSrE BSSN.
                </p>
              </div>
            </div>
          </div>

          {/* SLA & METRIK IT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Server className="w-3.5 h-3.5 text-purple-400" /> Uptime LMS
              </div>
              <div className="text-xl font-black text-purple-400 font-mono">99.98%</div>
              <div className="text-[10px] text-slate-500">Ketersediaan Sistem 24/7</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Cloud className="w-3.5 h-3.5 text-emerald-400" /> Auto-Sync Cloud
              </div>
              <div className="text-xl font-black text-emerald-400 font-mono">Real-time</div>
              <div className="text-[10px] text-slate-500">Google Drive & Database</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> Response Helpdesk
              </div>
              <div className="text-xl font-black text-amber-400 font-mono">&lt; 15 Menit</div>
              <div className="text-[10px] text-slate-500">Tiket Dukungan Pengguna</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Keamanan Cyber
              </div>
              <div className="text-xl font-black text-cyan-400 font-mono">CSIRT Ready</div>
              <div className="text-[10px] text-slate-500">Enkripsi SHA-256 Terverifikasi</div>
            </div>
          </div>
        </div>
      ) : activeTab === 'profile-keuangan' ? (
        /* 3. PROFIL DIVISI KEUANGAN LPK MSR */
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800 text-xs">
          {/* Header Card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-slate-950 font-black text-2xl flex items-center justify-center border-2 border-emerald-300 shadow-lg shrink-0">
                KE
              </div>
              <div>
                <div className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full inline-block uppercase tracking-wider">
                  DIVISI KEUANGAN, AKUNTANSI & REALISASI SP2D LPK MSR
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                  {profileKeuangan.name}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-emerald-400 font-mono text-xs font-bold">NIP. {profileKeuangan.nip}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-amber-400 font-bold text-xs">{profileKeuangan.title}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold font-mono">
                Akun Master: U12 (Keuangan)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Finance Admin
              </span>
              <button
                type="button"
                onClick={() => handleOpenEditDivision('keuangan')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer shadow-md transition"
                title="Edit data profil Divisi Keuangan & Rekening Lembaga"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Profil</span>
              </button>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab('master-user')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-bold border border-slate-700 cursor-pointer"
                  title="Buka akun ini di Master Data Pengguna System"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Master Data User</span>
                </button>
              )}
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Mail className="w-3 h-3 text-emerald-400" /> Email Perbendaharaan:
              </div>
              <div className="font-mono text-white text-xs font-bold">{profileKeuangan.email}</div>
              <div className="text-[10px] text-slate-500">Faktur Pajak & Tagihan Invoice</div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Phone className="w-3 h-3 text-amber-400" /> WhatsApp Hotline Pembayaran:
              </div>
              <div className="font-mono text-amber-400 text-xs font-bold">{profileKeuangan.phone}</div>
              <div className="text-[10px] text-slate-500">Konfirmasi Transfer & Bukti SP2D</div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                <Building2 className="w-3 h-3 text-cyan-400" /> Ruang Perbendaharaan:
              </div>
              <div className="text-white text-xs font-bold">{profileKeuangan.ruang}</div>
              <div className="text-[10px] text-slate-500">{profileKeuangan.lokasi}</div>
            </div>
          </div>

          {/* DATA FINANSIAL & REKENING RESMI LEMBAGA */}
          <div className="p-5 sm:p-6 bg-slate-950 rounded-3xl border border-emerald-500/40 space-y-4">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-emerald-400" />
                  <span>Rekening Bank & Legalitas Pajak Lembaga Pelatihan</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Rekening operasional resmi berbadan hukum LPK Mandiri Sukses Reputasi untuk penerimaan dana APBD, SP2D, dan umum
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2.5 py-1 rounded-xl">
                TERVERIFIKASI LKPP
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Rekening Giro Bank Resmi:
                </span>
                <div className="font-extrabold text-white text-sm">
                  {profileKeuangan.bank}
                </div>
                <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="font-mono font-black text-amber-400 text-sm">
                    {profileKeuangan.rekening}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold">a.n. {profileKeuangan.atasNama}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Nomor Pokok Wajib Pajak (NPWP):
                </span>
                <div className="font-extrabold text-white text-sm">
                  KPP Pratama Sumedang
                </div>
                <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="font-mono font-black text-emerald-400 text-sm">
                    {profileKeuangan.npwp}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">Wajib Pajak Badan Terdaftar</span>
                </div>
              </div>
            </div>
          </div>

          {/* TUPOKSI DIVISI KEUANGAN */}
          <div className="p-5 sm:p-6 bg-slate-950 rounded-3xl border border-emerald-500/40 space-y-4">
            <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-400" />
                  <span>Tugas Pokok & Tanggung Jawab Divisi Keuangan & SP2D</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Verifikasi berkas SP2D APBD, rekonsiliasi kas, penerbitan invoice penagihan resmi, dan kuitansi lunas sah
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2.5 py-1 rounded-xl">
                SOP-MSR-FIN-03
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-black">
                    1
                  </div>
                  <span>Verifikasi & Rekonsiliasi SP2D Langsung (LS) Pemkab</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Memvalidasi nomor dokumen Surat Perintah Pencairan Dana (SP2D) dari Badan Pengelolaan Keuangan dan Pendapatan Daerah (BPKAD) atas pengadaan paket pelatihan aparatur sipil negara.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-black">
                    2
                  </div>
                  <span>Penerbitan Invoice Resmi & Rencana Anggaran Biaya (RAB)</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Menerbitkan lembar invoice tagihan resmi ber-QR Code dengan rincian jumlah peserta diklat, tarif JP, biaya uji kompetensi, dan kalkulasi PPN 11% sesuai ketentuan perpajakan negara.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-black">
                    3
                  </div>
                  <span>Penerbitan Kuitansi Digital Lunas Ber-TTE Sah</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Menerbitkan dokumen kuitansi sah dengan kalimat nominal Terbilang Rupiah lengkap, stempel basah digital LPK MSR, dan tanda tangan bendahara yang siap diunduh PDF oleh bendahara instansi.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="font-extrabold text-white flex items-center gap-2 text-xs">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-black">
                    4
                  </div>
                  <span>Monitoring Pembayaran QRIS & Peserta Mandiri/UMKM</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Memantau arus masuk dana registrasi pelatihan mandiri masyarakat umum dan pelaku usaha UMKM melalui kanal QRIS instan dan transfer antarbank secara real-time.
                </p>
              </div>
            </div>
          </div>

          {/* KPI DIVISI KEUANGAN */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Rekonsiliasi Kas
              </div>
              <div className="text-xl font-black text-emerald-400 font-mono">100% Cocok</div>
              <div className="text-[10px] text-slate-500">Nol Selisih Saldo Bank</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Receipt className="w-3.5 h-3.5 text-amber-400" /> Terbit Kuitansi
              </div>
              <div className="text-xl font-black text-amber-400 font-mono">&lt; 30 Menit</div>
              <div className="text-[10px] text-slate-500">Pasca Konfirmasi Lunas</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Kepatuhan Pajak
              </div>
              <div className="text-xl font-black text-cyan-400 font-mono">100% Tertib</div>
              <div className="text-[10px] text-slate-500">Faktur Pajak Elektronik DJP</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-purple-400" /> Opini Audit
              </div>
              <div className="text-xl font-black text-purple-400 font-mono">WTP Ready</div>
              <div className="text-[10px] text-slate-500">Transparan & Auditable</div>
            </div>
          </div>
        </div>
      ) : activeTab === 'whatsapp' ? (
        /* WHATSAPP GATEWAY & AUTOMATION PANEL */
        <div className="space-y-6 text-xs">
          {/* Master Gateway Header & Status */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0 shadow-inner">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-black tracking-tight">WhatsApp API Gateway & Otomasi Notifikasi</h2>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                      waConfig.enabled
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    }`}>
                      {waConfig.enabled ? '● Gateway Aktif' : '○ Non-Aktif'}
                    </span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Modul pengiriman otomatis pesan WhatsApp resmi ke peserta saat E-Sertifikat terbit atau jadwal asesmen baru ditetapkan.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-slate-800/80 px-3.5 py-2 rounded-2xl border border-slate-700/60">
                <span className="text-[11px] font-bold text-slate-300">Status Gateway:</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={waConfig.enabled}
                    onChange={(e) => setWaConfig({ ...waConfig, enabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Aturan Otomasi Pengiriman (Automated Event Triggers) */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-emerald-500" />
                  <span>Pemicu Pengiriman Otomatis (Event Automation Triggers)</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Tentukan kondisi di mana sistem akan secara otomatis mengirimkan notifikasi ke nomor WhatsApp peserta.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Trigger 1: Sertifikat Terbit */}
              <div className={`p-4 rounded-2xl border transition-all ${
                waConfig.autoNotifyOnCertIssued
                  ? 'bg-emerald-500/5 border-emerald-500/40 dark:bg-emerald-950/20'
                  : 'bg-slate-50 border-slate-200 dark:bg-slate-850 dark:border-slate-800 opacity-70'
              }`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900 dark:text-white">
                        Status Sertifikat 'Sudah Terbit'
                      </span>
                      {waConfig.autoNotifyOnCertIssued && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-500 text-slate-950 font-black text-[9px] uppercase">
                          Auto Send ON
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Ketika status nilai peserta diubah menjadi <strong>'Sudah Terbit'</strong> atau sertifikat baru diterbitkan, sistem otomatis merakit pesan resmi lengkap dengan nomor sertifikat, NIP, skema kompetensi, hash SHA-256 BSrE, dan tautan verifikasi online ke WhatsApp peserta.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={waConfig.autoNotifyOnCertIssued}
                    onChange={(e) => setWaConfig({ ...waConfig, autoNotifyOnCertIssued: e.target.checked })}
                    className="w-5 h-5 accent-emerald-500 cursor-pointer rounded shrink-0 mt-0.5"
                  />
                </div>
              </div>

              {/* Trigger 2: Jadwal Asesmen Baru */}
              <div className={`p-4 rounded-2xl border transition-all ${
                waConfig.autoNotifyOnAssessmentScheduled
                  ? 'bg-blue-500/5 border-blue-500/40 dark:bg-blue-950/20'
                  : 'bg-slate-50 border-slate-200 dark:bg-slate-850 dark:border-slate-800 opacity-70'
              }`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900 dark:text-white">
                        Jadwal Asesmen Baru Dibuat
                      </span>
                      {waConfig.autoNotifyOnAssessmentScheduled && (
                        <span className="px-2 py-0.5 rounded-md bg-blue-500 text-slate-950 font-black text-[9px] uppercase">
                          Auto Send ON
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      Ketika jadwal uji kompetensi baru ditambahkan pada modul Asesor Dashboard, sistem otomatis mengirimkan jadwal lengkap, waktu (WIB), lokasi TUK Graha MSR, nama Lead Asesor, dan tata tertib asesi ke nomor WhatsApp asesi terkait.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={waConfig.autoNotifyOnAssessmentScheduled}
                    onChange={(e) => setWaConfig({ ...waConfig, autoNotifyOnAssessmentScheduled: e.target.checked })}
                    className="w-5 h-5 accent-blue-500 cursor-pointer rounded shrink-0 mt-0.5"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pemilihan Penyedia Layanan (Gateway Provider) */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-5">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Radio className="w-4 h-4 text-amber-500" />
                <span>Pilih Penyedia Layanan WhatsApp (API Provider)</span>
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Sistem mendukung integrasi dengan provider lokal Indonesia (Fonnte, Wablas) dan cloud global (Twilio WhatsApp API).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Provider 1: Fonnte */}
              <button
                type="button"
                onClick={() => setWaConfig({ ...waConfig, provider: 'fonnte', gatewayEndpointUrl: 'https://api.fonnte.com/send' })}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  waConfig.provider === 'fonnte'
                    ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-850/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>Fonnte</span>
                    <span className="text-xs">🇮🇩</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-emerald-500 text-slate-950">
                    Rekomendasi
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-normal">
                  Penyedia lokal Indonesia terbaik. Pengiriman instan ke nomor WhatsApp 08... tanpa perlu pendaftaran template Facebook yang rumit.
                </p>
              </button>

              {/* Provider 2: Twilio */}
              <button
                type="button"
                onClick={() => setWaConfig({ ...waConfig, provider: 'twilio' })}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  waConfig.provider === 'twilio'
                    ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-850/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>Twilio WhatsApp</span>
                    <span className="text-xs">☁️</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-blue-500 text-white">
                    Cloud BSP
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-normal">
                  WhatsApp Business Solution Provider resmi. Menggunakan Account SID, Auth Token, dan nomor WhatsApp sender terverifikasi.
                </p>
              </button>

              {/* Provider 3: Wablas / Local REST */}
              <button
                type="button"
                onClick={() => setWaConfig({ ...waConfig, provider: 'wablas' })}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  waConfig.provider === 'wablas'
                    ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-850/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>Wablas / Local Gateway</span>
                    <span className="text-xs">⚡</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-purple-500 text-white">
                    Custom API
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-normal">
                  Hubungkan dengan server WhatsApp Gateway internal mandiri (Wablas, Baileys, MPWA) via Custom REST endpoint.
                </p>
              </button>
            </div>

            {/* Form Parameter Kredensial Provider */}
            <form onSubmit={handleSaveWaConfig} className="pt-3 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Sender Name */}
                <div className="sm:col-span-2">
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                    Nama Pengirim Resmi WhatsApp (Official Sender Name):
                  </label>
                  <input
                    type="text"
                    value={waConfig.senderName || ''}
                    onChange={(e) => setWaConfig({ ...waConfig, senderName: e.target.value })}
                    placeholder="LPK MANDIRI SUKSES REPUTASI (MSR INDONESIA)"
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none focus:border-emerald-500"
                  />
                  <span className="text-[10px] text-slate-500 mt-0.5 block">
                    Nama identitas resmi lembaga yang dicantumkan pada baris pembuka pesan notifikasi.
                  </span>
                </div>

                {waConfig.provider === 'twilio' ? (
                  <>
                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Twilio Account SID:
                      </label>
                      <input
                        type="text"
                        value={waConfig.twilioAccountSid || ''}
                        onChange={(e) => setWaConfig({ ...waConfig, twilioAccountSid: e.target.value })}
                        placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                        className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Twilio Auth Token:
                      </label>
                      <input
                        type="password"
                        value={waConfig.twilioAuthToken || ''}
                        onChange={(e) => setWaConfig({ ...waConfig, twilioAuthToken: e.target.value })}
                        placeholder="••••••••••••••••••••••••••••••••"
                        className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Twilio Sender WhatsApp Number (From):
                      </label>
                      <input
                        type="text"
                        value={waConfig.twilioFromNumber || ''}
                        onChange={(e) => setWaConfig({ ...waConfig, twilioFromNumber: e.target.value })}
                        placeholder="whatsapp:+14155238886"
                        className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono outline-none focus:border-emerald-500"
                      />
                      <span className="text-[10px] text-slate-500 mt-0.5 block">
                        Gunakan nomor Twilio Sandbox resmi (<code>whatsapp:+14155238886</code>) atau nomor WhatsApp Business Twilio Anda.
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Gateway API Endpoint URL:
                      </label>
                      <input
                        type="text"
                        value={waConfig.gatewayEndpointUrl || ''}
                        onChange={(e) => setWaConfig({ ...waConfig, gatewayEndpointUrl: e.target.value })}
                        placeholder={waConfig.provider === 'fonnte' ? 'https://api.fonnte.com/send' : 'https://api.wablas.com/api/send-message'}
                        className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        API Token / Secret Key:
                      </label>
                      <input
                        type="text"
                        value={waConfig.gatewayApiToken || ''}
                        onChange={(e) => setWaConfig({ ...waConfig, gatewayApiToken: e.target.value })}
                        placeholder="FONNTE_DEMO_LPK_MSR_TOKEN_2026"
                        className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                        Device Key / Instance ID (Opsional):
                      </label>
                      <input
                        type="text"
                        value={waConfig.gatewayDeviceKey || ''}
                        onChange={(e) => setWaConfig({ ...waConfig, gatewayDeviceKey: e.target.value })}
                        placeholder="device-msr-indonesia-01"
                        className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono outline-none focus:border-emerald-500"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-2 transition shadow-md cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Konfigurasi WhatsApp Gateway</span>
                </button>
              </div>
            </form>
          </div>

          {/* Panel Uji Coba Pengiriman Langsung (Interactive Live Tester) */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Send className="w-4 h-4 text-emerald-500" />
                  <span>Uji Coba Pengiriman Notifikasi WhatsApp (Interactive Simulator)</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Kirimkan contoh pesan WhatsApp dengan template resmi untuk menguji koneksi API gateway atau preview langsung via tautan wa.me.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Nama Penerima Uji Coba:
                </label>
                <input
                  type="text"
                  value={testRecipientName}
                  onChange={(e) => setTestRecipientName(e.target.value)}
                  placeholder="Nama Peserta Asesi"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Nomor HP / WhatsApp Penerima:
                </label>
                <input
                  type="text"
                  value={testRecipientPhone}
                  onChange={(e) => setTestRecipientPhone(e.target.value)}
                  placeholder="081214700501"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono outline-none focus:border-emerald-500"
                />
                <div className="text-[10px] text-slate-500 mt-1 font-mono">
                  Standar Terbaca: <span className="text-emerald-600 dark:text-emerald-400 font-bold">{normalizeIndonesianPhone(testRecipientPhone).e164}</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Pilih Template Notifikasi:
                </label>
                <select
                  value={testEventType}
                  onChange={(e) => setTestEventType(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="SERTIFIKAT_TERBIT">🎓 E-Sertifikat 'Sudah Terbit' (Lengkap + Link QR)</option>
                  <option value="JADWAL_ASESMEN_BARU">📋 Pemberitahuan Jadwal Asesmen BNSP</option>
                  <option value="UJI_COBA">⚡ Tes Koneksi Ping WhatsApp Gateway</option>
                </select>
              </div>
            </div>

            {/* Tombol Eksekusi Pengiriman */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-[11px]">
                <Smartphone className="w-4 h-4 text-emerald-500" />
                <span>
                  Menggunakan provider: <strong className="text-slate-900 dark:text-white uppercase font-black">{waConfig.provider}</strong> | Format: E.164 Internasional
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/${normalizeIndonesianPhone(testRecipientPhone).clean}?text=${encodeURIComponent(
                    testEventType === 'SERTIFIKAT_TERBIT'
                      ? `*LPK MSR INDONESIA - NOTIFIKASI SERTIFIKAT TERBIT*\nYth. Sdr/i ${testRecipientName}, sertifikat Anda telah terbit resmi: ${typeof window !== 'undefined' ? window.location.origin : ''}/?verify=MSR-71/TOT-L6/GIB/2026`
                      : testEventType === 'JADWAL_ASESMEN_BARU'
                      ? `*LPK MSR INDONESIA - JADWAL ASESMEN BNSP*\nYth. Sdr/i ${testRecipientName}, jadwal asesmen Anda telah ditetapkan di TUK Graha MSR.`
                      : `*LPK MSR INDONESIA - TES WHATSAPP GATEWAY*`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                  title="Buka WhatsApp Web langsung di tab baru"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Preview di WhatsApp Web</span>
                </a>

                <button
                  type="button"
                  onClick={handleSendTestWa}
                  disabled={isTestingWa}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-2 transition cursor-pointer shadow-md disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isTestingWa ? 'Mengirim Notifikasi...' : 'Kirim Uji Coba Sekarang'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Riwayat Log Pengiriman Notifikasi WhatsApp (Audit Trail Logs) */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" />
                  <span>Riwayat Pengiriman Notifikasi WhatsApp ({waLogs.length} Log)</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Daftar seluruh notifikasi yang terpicu secara otomatis atau manual melalui WhatsApp API Gateway.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWaLogs(getWhatsAppLogs())}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Muat Ulang</span>
                </button>
                <button
                  type="button"
                  onClick={handleClearAllWaLogs}
                  className="px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900/60 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Kosongkan Log</span>
                </button>
              </div>
            </div>

            {waLogs.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 dark:bg-slate-850 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-500">
                <MessageSquare className="w-8 h-8 mx-auto mb-2 text-slate-400 opacity-50" />
                <p className="font-bold">Belum ada riwayat pengiriman notifikasi WhatsApp</p>
                <p className="text-[11px] mt-1">Notifikasi akan otomatis tercatat ketika sertifikat diterbitkan atau jadwal asesmen baru dibuat.</p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-[10px] uppercase font-black text-slate-500 dark:text-slate-400 tracking-wider">
                      <th className="p-3">Waktu (WIB)</th>
                      <th className="p-3">Penerima & No. WA</th>
                      <th className="p-3">Jenis Notifikasi</th>
                      <th className="p-3">Provider</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Cuplikan Pesan & Keterangan</th>
                      <th className="p-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                    {waLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-850/50 transition">
                        <td className="p-3 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                          {log.timestamp}
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <div className="font-bold text-slate-900 dark:text-white">{log.recipientName}</div>
                          <div className="text-[10px] text-slate-500 font-mono">+{log.recipientPhone}</div>
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                            log.eventType === 'SERTIFIKAT_TERBIT'
                              ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                              : log.eventType === 'JADWAL_ASESMEN_BARU'
                              ? 'bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300'
                              : 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300'
                          }`}>
                            {log.eventType === 'SERTIFIKAT_TERBIT'
                              ? '🎓 Sertifikat Terbit'
                              : log.eventType === 'JADWAL_ASESMEN_BARU'
                              ? '📋 Jadwal Asesmen'
                              : '⚡ Tes Sistem'}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-[11px] uppercase text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {log.provider}
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            log.status === 'Terkirim'
                              ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                              : log.status === 'Simulasi Sukses'
                              ? 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-500/30'
                              : 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30'
                          }`}>
                            {log.status === 'Terkirim' ? '✓ Terkirim' : log.status === 'Simulasi Sukses' ? '✓ Siap / Simulasi' : '✗ Gagal'}
                          </span>
                        </td>
                        <td className="p-3 max-w-xs">
                          <div className="text-[11px] text-slate-700 dark:text-slate-300 line-clamp-1">
                            {log.messagePreview}
                          </div>
                          {log.details && (
                            <div className="text-[9px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                              {log.details}
                            </div>
                          )}
                        </td>
                        <td className="p-3 text-right whitespace-nowrap">
                          {log.waDirectUrl && (
                            <a
                              href={log.waDirectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-lg bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-700 dark:text-emerald-300 font-bold text-[10px] inline-flex items-center gap-1 transition"
                              title="Buka pesan di WhatsApp Web"
                            >
                              <span>Buka WA</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* EXPORT TO ANTIGRAVITY & PROJECT SOURCE CODE ZIP PANEL */
        <div className="space-y-6 text-xs">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border border-indigo-500/40 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center shrink-0 shadow-inner">
                  <FolderArchive className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-black tracking-tight">Export Proyek ke Antigravity & Unduh Source Code (ZIP)</h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      ● Status: Siap Diekspor
                    </span>
                  </div>
                  <p className="text-slate-300 text-[11px] mt-0.5">
                    Modul backup dan unduh source code lengkap LMS LPK MSR Indonesia untuk Google Antigravity IDE, Cursor, dan VS Code.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={isExportingSysZip}
                onClick={async () => {
                  setIsExportingSysZip(true);
                  try {
                    await downloadProjectZip({
                      projectName: 'lpk-msr-indonesia',
                      includeAntigravityConfig: true
                    });
                    setExportSysToast('✓ Berkas "lpk-msr-indonesia-antigravity-source.zip" berhasil diunduh ke perangkat Anda!');
                    setTimeout(() => setExportSysToast(null), 5000);
                  } catch (err: any) {
                    setExportSysToast(`Gagal mengunduh ZIP: ${err.message || 'Error tidak terduga'}`);
                  } finally {
                    setIsExportingSysZip(false);
                  }
                }}
                className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 cursor-pointer active:scale-95 shrink-0"
              >
                {isExportingSysZip ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Sedang Membuat ZIP...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Unduh ZIP Proyek Sekarang</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Toast feedback */}
          {exportSysToast && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2.5 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{exportSysToast}</span>
            </div>
          )}

          {/* Cards explanation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-extrabold text-sm">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Penyebab Error 400 Bad Request & Pemulihan</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                Error <code className="bg-amber-100 dark:bg-amber-900/60 px-1.5 py-0.5 rounded font-mono text-amber-900 dark:text-amber-200">HTTP 400 Bad Request (Error ID: 13a50c97488d45f0913444cbd5127ac0)</code> saat mengunduh zip terjadi karena konflik dependensi <code className="font-mono">esbuild</code> dengan <code className="font-mono">vite@8</code> serta ketiadaan lockfile resmi npm.
              </p>
              <div className="space-y-2 text-[11px]">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Konflik Dependency Dihapus:</strong> Dependensi bentrok di package.json telah diselesaikan.
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Lockfile Standar Dibuat:</strong> Berkas package-lock.json resmi telah diaudit dan digenerate.
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Generator ZIP Terpasang:</strong> Tersedia tombol unduh langsung yang membundel seluruh file tanpa bergantung pada backend AI Studio.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-extrabold text-sm">
                <Terminal className="w-4 h-4 text-amber-500" />
                <span>Petunjuk Menjalankan Proyek</span>
              </div>
              <div className="space-y-2 text-[11px] text-slate-600 dark:text-slate-300">
                <p>1. Ekstrak file <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">lpk-msr-indonesia-antigravity-source.zip</code> yang telah diunduh.</p>
                <p>2. Buka folder hasil ekstrak di <strong>Google Antigravity IDE</strong> atau <strong>VS Code</strong>.</p>
                <p>3. Jalankan perintah instalasi dan server lokal di terminal:</p>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 font-mono text-[11px] text-slate-300 flex items-center justify-between gap-3">
                <div className="overflow-x-auto">
                  <span className="text-slate-500 select-none">$ </span>
                  <span className="text-emerald-400">npm install</span>
                  <span className="text-slate-500 select-none"> && </span>
                  <span className="text-amber-400">npm run dev</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText('npm install && npm run dev');
                    setCopiedSysCmd('npm install && npm run dev');
                    setTimeout(() => setCopiedSysCmd(null), 3000);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold flex items-center gap-1 transition shrink-0 cursor-pointer"
                >
                  {copiedSysCmd ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedSysCmd ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>

              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-[11px] text-amber-800 dark:text-amber-300">
                <strong>Ingin Menggunakan Tombol Export Bawaan AI Studio?</strong> Lakukan <em>Hard Refresh</em> (Ctrl + Shift + R) pada browser, lalu klik kembali menu Export di pojok kanan atas AI Studio.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION FOR DIVISION PROFILES */}
      {divisionSavedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-emerald-500/60 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-semibold">{divisionSavedToast}</span>
        </div>
      )}

      {/* EDIT MODAL FOR PROFIL DIREKTUR & PROFIL DIVISI KEUANGAN / MONEV / ADMIN */}
      {editingDivision && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl p-6 space-y-4 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                    editingDivision === 'director'
                      ? 'bg-amber-500 text-slate-950'
                      : editingDivision === 'keuangan'
                      ? 'bg-emerald-500 text-slate-950'
                      : editingDivision === 'monev'
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-purple-600 text-white'
                  }`}
                >
                  <Edit2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    {editingDivision === 'director'
                      ? 'Edit Profil Direktur LPK MSR'
                      : editingDivision === 'keuangan'
                      ? 'Edit Profil Divisi Keuangan & SP2D LPK MSR'
                      : editingDivision === 'monev'
                      ? 'Edit Profil Divisi Monitoring & Evaluasi Diklat'
                      : 'Edit Profil Administrator LPK MSR'}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Perubahan data profil akan disinkronkan ke Master Pengguna System
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingDivision(null)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveDivisionProfile} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Nama Lengkap & Gelar Resmi:
                </label>
                <input
                  type="text"
                  required
                  value={divisionFormData.name || ''}
                  onChange={(e) => setDivisionFormData({ ...divisionFormData, name: e.target.value })}
                  placeholder="Nama Lengkap dengan Gelar"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    NIP / NIK / NIDN:
                  </label>
                  <input
                    type="text"
                    value={divisionFormData.nip || ''}
                    onChange={(e) => setDivisionFormData({ ...divisionFormData, nip: e.target.value })}
                    placeholder="1985xxxx / NIK"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-mono outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    No. WhatsApp / Telepon:
                  </label>
                  <input
                    type="text"
                    required
                    value={divisionFormData.phone || ''}
                    onChange={(e) => setDivisionFormData({ ...divisionFormData, phone: e.target.value })}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Email Kedinasan / Resmi:
                </label>
                <input
                  type="email"
                  required
                  value={divisionFormData.email || ''}
                  onChange={(e) => setDivisionFormData({ ...divisionFormData, email: e.target.value })}
                  placeholder="email@lpkmsr.co.id"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                  Kualifikasi / Sertifikasi BNSP / Kompetensi:
                </label>
                <input
                  type="text"
                  value={divisionFormData.title || ''}
                  onChange={(e) => setDivisionFormData({ ...divisionFormData, title: e.target.value })}
                  placeholder="Contoh: Certified Financial Officer & Ahli Pengadaan"
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Ruang Kerja Kedinasan:
                  </label>
                  <input
                    type="text"
                    value={divisionFormData.ruang || ''}
                    onChange={(e) => setDivisionFormData({ ...divisionFormData, ruang: e.target.value })}
                    placeholder="Contoh: Ruang Kas Lt. 1"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-300 font-semibold mb-1">
                    Lokasi Kampus / Gedung:
                  </label>
                  <input
                    type="text"
                    value={divisionFormData.lokasi || ''}
                    onChange={(e) => setDivisionFormData({ ...divisionFormData, lokasi: e.target.value })}
                    placeholder="Contoh: Kampus Terpadu LPK MSR Sumedang"
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              {/* KHUSUS PROFIL KEUANGAN */}
              {editingDivision === 'keuangan' && (
                <div className="p-3.5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-emerald-500/30 space-y-3">
                  <div className="font-extrabold text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5" />
                    <span>Data Rekening Resmi Bank & Pajak Lembaga</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] text-slate-600 dark:text-slate-300 font-semibold mb-1">
                        Bank Operasional:
                      </label>
                      <input
                        type="text"
                        value={divisionFormData.bank || ''}
                        onChange={(e) => setDivisionFormData({ ...divisionFormData, bank: e.target.value })}
                        placeholder="Bank BJB / Mandiri Sumedang"
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-600 dark:text-slate-300 font-semibold mb-1">
                        Nomor Rekening Giro:
                      </label>
                      <input
                        type="text"
                        value={divisionFormData.rekening || ''}
                        onChange={(e) => setDivisionFormData({ ...divisionFormData, rekening: e.target.value })}
                        placeholder="130-00-9988776-1"
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-2.5 py-1.5 font-mono text-xs outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] text-slate-600 dark:text-slate-300 font-semibold mb-1">
                        Atas Nama Rekening:
                      </label>
                      <input
                        type="text"
                        value={divisionFormData.atasNama || ''}
                        onChange={(e) => setDivisionFormData({ ...divisionFormData, atasNama: e.target.value })}
                        placeholder="LPK MANDIRI SUKSES REPUTASI"
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-600 dark:text-slate-300 font-semibold mb-1">
                        NPWP Badan:
                      </label>
                      <input
                        type="text"
                        value={divisionFormData.npwp || ''}
                        onChange={(e) => setDivisionFormData({ ...divisionFormData, npwp: e.target.value })}
                        placeholder="01.234.567.8-428.000"
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-2.5 py-1.5 font-mono text-xs outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingDivision(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl text-slate-950 font-bold shadow-md cursor-pointer flex items-center gap-1.5 ${
                    editingDivision === 'director'
                      ? 'bg-amber-500 hover:bg-amber-400'
                      : editingDivision === 'keuangan'
                      ? 'bg-emerald-500 hover:bg-emerald-400'
                      : editingDivision === 'monev'
                      ? 'bg-cyan-500 hover:bg-cyan-400'
                      : 'bg-purple-600 hover:bg-purple-500 text-white'
                  }`}
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan Profil</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
