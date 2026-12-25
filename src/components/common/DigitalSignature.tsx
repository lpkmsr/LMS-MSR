import React, { useState, useEffect, useRef } from 'react';
import { PenTool, CheckCircle2, Upload, Trash2 } from 'lucide-react';

interface DigitalSignatureProps {
  className?: string;
  showUploadTrigger?: boolean;
  signerName?: string;
  showStamp?: boolean;
}

export const getStoredSignature = (): string | null => {
  try {
    return typeof window !== 'undefined' ? localStorage.getItem('lpk_msr_signature_img') : null;
  } catch {
    return null;
  }
};

export const setGlobalSignature = (dataUrl: string) => {
  try {
    localStorage.setItem('lpk_msr_signature_img', dataUrl);
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('lpk-signature-changed', { detail: dataUrl }));
  }
};

export const removeGlobalSignature = () => {
  try {
    localStorage.removeItem('lpk_msr_signature_img');
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('lpk-signature-changed', { detail: null }));
  }
};

export const DigitalSignature: React.FC<DigitalSignatureProps> = ({
  className = '',
  showUploadTrigger = true,
  signerName = 'M. Sanusi Rohendi, S.P, MM, CRMO, CGRA',
  showStamp = true
}) => {
  const [signatureImg, setSignatureImg] = useState<string | null>(getStoredSignature);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<string | null>;
      setSignatureImg(customEvent.detail ?? getStoredSignature());
    };
    window.addEventListener('lpk-signature-changed', handleUpdate);
    return () => window.removeEventListener('lpk-signature-changed', handleUpdate);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setGlobalSignature(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      className={`relative group inline-flex items-center justify-end select-none cursor-pointer ${className}`}
      title={
        showUploadTrigger
          ? 'Klik untuk mengganti gambar tanda tangan digital Direktur LPK'
          : 'Tanda Tangan Digital & Stempel Resmi Direktur LPK'
      }
      onClick={() => showUploadTrigger && fileInputRef.current?.click()}
    >
      <div className="relative w-44 h-20 sm:w-52 sm:h-22 flex items-center justify-center p-1 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-dashed border-amber-500/40 hover:border-amber-500 transition-colors">
        {/* OFFICIAL CIRCULAR STEMPEL BASAH RESMI LPK MSR (INK STAMP) OVERLAY */}
        {showStamp && (
          <div className="absolute -left-3 -top-2 w-20 h-20 sm:w-22 sm:h-22 pointer-events-none opacity-90 select-none -rotate-6">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full text-blue-800/85 dark:text-blue-400/90 drop-shadow-sm"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Double Stamped Ring */}
              <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.2" strokeDasharray="98 2" />
              <circle cx="50" cy="50" r="41.5" stroke="currentColor" strokeWidth="1" />

              {/* Star Accents */}
              <polygon points="12,50 14,46 18,48 15,51 16,55 13,52 9,54 11,50" fill="currentColor" />
              <polygon points="88,50 86,46 82,48 85,51 84,55 87,52 91,54 89,50" fill="currentColor" />

              {/* Curved Top & Bottom Text using SVG textPath */}
              <path id="stampUpperArc" d="M 14,50 A 36,36 0 1,1 86,50" fill="none" />
              <path id="stampLowerArc" d="M 86,50 A 36,36 0 0,1 14,50" fill="none" />

              <text fontSize="6.2" fontWeight="900" fill="currentColor" letterSpacing="1px">
                <textPath href="#stampUpperArc" startOffset="50%" textAnchor="middle">
                  LPK MSR INDONESIA
                </textPath>
              </text>

              <text fontSize="5.5" fontWeight="800" fill="currentColor" letterSpacing="0.8px">
                <textPath href="#stampLowerArc" startOffset="50%" textAnchor="middle">
                  * TERAKREDITASI BNSP *
                </textPath>
              </text>

              {/* Inner Shield / Seal Details */}
              <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 1.5" />
              <text x="50" y="47" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="900" letterSpacing="0.5px">
                MSR
              </text>
              <line x1="33" y1="51" x2="67" y2="51" stroke="currentColor" strokeWidth="1" />
              <text x="50" y="58" textAnchor="middle" fill="currentColor" fontSize="4.5" fontWeight="800">
                SUMEDANG
              </text>
            </svg>
          </div>
        )}

        {signatureImg ? (
          <img
            src={signatureImg}
            alt={`Tanda Tangan Digital ${signerName}`}
            className="w-full h-full object-contain relative z-10"
          />
        ) : (
          /* OFFICIAL DIGITAL CALLIGRAPHIC SIGNATURE GRAPHIC */
          <div className="relative w-full h-full flex items-center justify-center z-10">
            <svg
              viewBox="0 0 180 70"
              className="w-full h-full text-blue-950 dark:text-blue-200 drop-shadow"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Artistic Calligraphic Strokes for M. Sanusi Rohendi */}
              <path
                d="M16 48 C 22 24, 30 12, 42 20 C 48 24, 52 46, 56 44 C 62 38, 70 18, 76 30 C 82 38, 88 44, 94 36 C 100 30, 104 34, 112 42 C 118 46, 124 40, 132 34 C 144 26, 156 32, 168 38"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M28 28 C 48 16, 85 10, 122 16 C 146 20, 160 28, 170 36"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.85"
              />
              <path
                d="M18 52 Q 62 60 164 46"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="166" cy="45" r="2.5" fill="currentColor" />
            </svg>
          </div>
        )}

        {/* Small hover upload badge */}
        {showUploadTrigger && (
          <div className="absolute -top-2 -right-2 bg-amber-500 text-slate-950 p-1 rounded-full opacity-0 group-hover:opacity-100 transition shadow text-[9px] flex items-center gap-1 font-bold z-20">
            <Upload className="w-2.5 h-2.5" />
          </div>
        )}
      </div>

      {showUploadTrigger && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      )}
    </div>
  );
};
