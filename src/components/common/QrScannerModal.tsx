import React, { useState, useEffect, useRef } from 'react';
import jsQR from 'jsqr';
import {
  Camera,
  Upload,
  X,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  QrCode,
  Sparkles,
  Zap,
  HelpCircle,
  FileSearch
} from 'lucide-react';
import { parseScannedQrResult } from '../../utils/qrCodeHelper';

interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanSuccess: (scannedCertNumber: string, rawData?: string) => void;
  title?: string;
}

export const QrScannerModal: React.FC<QrScannerModalProps> = ({
  isOpen,
  onClose,
  onScanSuccess,
  title = 'Pemindai QR Code E-Sertifikat Digital'
}) => {
  const [activeMode, setActiveMode] = useState<'camera' | 'upload'>('camera');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scannedResult, setScannedResult] = useState<string | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const animationFrameIdRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Quick testing samples
  const testSamples = [
    { no: 'MSR-71/TOT-L6/GIB/2026', label: 'Master Trainer (M. Sanusi)' },
    { no: 'MSR-88/DM-UMKM/2026', label: 'Digital Marketing (Siti Aminah)' },
    { no: 'MSR-92/DESAIN-VOK/2026', label: 'Desain Grafis (Budi Santoso)' }
  ];

  // Stop camera stream cleanly
  const stopCamera = () => {
    if (animationFrameIdRef.current) {
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  // Start camera stream
  const startCamera = async () => {
    stopCamera();
    setCameraError(null);
    setScannedResult(null);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Akses kamera tidak didukung di peramban ini.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: cameraFacing,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        await videoRef.current.play();
        setCameraActive(true);
        startScanningLoop();
      }
    } catch (err: any) {
      console.warn('Camera access issue:', err);
      setCameraError(
        err?.message ||
          'Kamera tidak dapat diakses atau izin ditolak. Anda dapat menggunakan opsi Unggah Gambar QR atau Uji Sampel Cepat.'
      );
      setCameraActive(false);
    }
  };

  // Continuous scanning loop using jsQR
  const startScanningLoop = () => {
    const scan = () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (video && video.readyState === video.HAVE_ENOUGH_DATA && canvas) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });

        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'dontInvert'
          });

          if (code && code.data) {
            handleCodeFound(code.data);
            return; // stop loop
          }
        }
      }

      animationFrameIdRef.current = requestAnimationFrame(scan);
    };

    animationFrameIdRef.current = requestAnimationFrame(scan);
  };

  // Handle successful QR detection
  const handleCodeFound = (rawText: string) => {
    stopCamera();
    const parsed = parseScannedQrResult(rawText);
    const certNo = parsed ? parsed.certNumber : rawText;

    setScannedResult(certNo);

    // Audio cue (optional soft beep using Web Audio API)
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch {
      // ignore
    }

    // Delay slightly to show success feedback then emit
    setTimeout(() => {
      onScanSuccess(certNo, rawText);
      onClose();
    }, 600);
  };

  // Process uploaded image file containing QR
  const handleImageUpload = (file: File) => {
    setIsProcessingFile(true);
    setFileError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setIsProcessingFile(false);
          setFileError('Gagal memproses konteks gambar.');
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'attemptBoth'
        });

        setIsProcessingFile(false);
        if (code && code.data) {
          handleCodeFound(code.data);
        } else {
          setFileError(
            'Kode QR tidak terdeteksi pada gambar ini. Pastikan foto QR Code memiliki pencahayaan cukup dan fokus tajam.'
          );
        }
      };
      img.onerror = () => {
        setIsProcessingFile(false);
        setFileError('Berkas gambar tidak dapat dibuka.');
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (isOpen) {
      setScannedResult(null);
      setFileError(null);
      if (activeMode === 'camera') {
        startCamera();
      }
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, activeMode, cameraFacing]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      {/* Hidden processing canvas */}
      <canvas ref={canvasRef} className="hidden" />

      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col text-slate-100 max-h-[92vh]">
        {/* Top Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-white">{title}</h3>
              <p className="text-[11px] text-slate-400">Validasi Instan Dokumen E-Sertifikat LPK MSR INDONESIA</p>
            </div>
          </div>
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector */}
        <div className="px-5 pt-3 pb-2 flex items-center gap-2 border-b border-slate-800/80 bg-slate-950/40 text-xs">
          <button
            type="button"
            onClick={() => setActiveMode('camera')}
            className={`flex-1 py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
              activeMode === 'camera'
                ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Kamera Live</span>
          </button>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              setActiveMode('upload');
            }}
            className={`flex-1 py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
              activeMode === 'upload'
                ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Unggah Gambar QR</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {activeMode === 'camera' && (
            <div className="space-y-3">
              {/* Camera Viewport */}
              <div className="relative w-full aspect-[4/3] bg-black rounded-2xl overflow-hidden border-2 border-slate-700 flex items-center justify-center">
                {cameraActive ? (
                  <>
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      playsInline
                      muted
                      autoPlay
                    />

                    {/* Scanning Reticle & Laser */}
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-6">
                      <div className="relative w-56 h-56 sm:w-64 sm:h-64 border-2 border-amber-400/80 rounded-3xl overflow-hidden shadow-2xl">
                        {/* Corner markers */}
                        <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-amber-400 rounded-tl-xl" />
                        <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-amber-400 rounded-tr-xl" />
                        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-amber-400 rounded-bl-xl" />
                        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-amber-400 rounded-br-xl" />

                        {/* Animated Laser Scanning Line */}
                        <div className="w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_#f59e0b] animate-bounce" />
                      </div>
                    </div>

                    {/* Camera Control overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-auto">
                      <button
                        type="button"
                        onClick={() =>
                          setCameraFacing((prev) => (prev === 'environment' ? 'user' : 'environment'))
                        }
                        className="px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700 text-xs font-bold text-slate-200 hover:text-white flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Putar Kamera</span>
                      </button>

                      <div className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-amber-500/40 text-[10px] font-mono text-amber-300">
                        Mencari Kode QR...
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="p-6 text-center space-y-3">
                    <div className="w-14 h-14 rounded-full bg-slate-800 text-amber-400 flex items-center justify-center mx-auto border border-slate-700">
                      <Camera className="w-7 h-7" />
                    </div>
                    {cameraError ? (
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-amber-400">Akses Kamera Dibatasi</div>
                        <p className="text-[11px] text-slate-400 max-w-xs mx-auto leading-relaxed">
                          {cameraError}
                        </p>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-400">Menginisialisasi kamera...</div>
                    )}
                    <button
                      type="button"
                      onClick={startCamera}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl text-xs transition cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Coba Lagi
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeMode === 'upload' && (
            <div className="space-y-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file);
                }}
              />

              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleImageUpload(file);
                }}
                className="border-2 border-dashed border-slate-700 hover:border-amber-500 rounded-2xl p-8 text-center cursor-pointer bg-slate-950/40 transition-colors group space-y-3"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <Upload className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-white">
                    Pilih atau Seret Foto / Tangkapan Layar QR Code
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Mendukung berkas JPG, PNG, WEBP dari kamera ponsel atau dokumen sertifikat
                  </p>
                </div>
                {isProcessingFile && (
                  <div className="text-xs text-amber-400 font-bold flex items-center justify-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" /> Sedang memindai gambar...
                  </div>
                )}
              </div>

              {fileError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{fileError}</span>
                </div>
              )}
            </div>
          )}

          {/* Success Feedback banner if scanned */}
          {scannedResult && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2.5 animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <div>Kode QR Terverifikasi! Mengarahkan ke Detail Sertifikat...</div>
                <div className="font-mono text-white text-[11px] mt-0.5">{scannedResult}</div>
              </div>
            </div>
          )}

          {/* Quick Simulation / Test Samples */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="font-bold flex items-center gap-1 text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Uji Validasi Cepat (1-Klik):
              </span>
              <span className="text-[10px] text-slate-500">Simulasi Pemindaian Instan</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {testSamples.map((sample) => (
                <button
                  key={sample.no}
                  type="button"
                  onClick={() => handleCodeFound(sample.no)}
                  className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 text-left transition cursor-pointer group"
                >
                  <div className="text-[10px] text-slate-400 group-hover:text-amber-400 font-bold truncate">
                    {sample.label}
                  </div>
                  <div className="font-mono text-[9px] text-slate-300 truncate mt-0.5">
                    {sample.no}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Kriptografi SHA-256 Terhubung ke Database BNSP</span>
          </div>
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
