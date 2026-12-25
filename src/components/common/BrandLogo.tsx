import React, { useState, useEffect, useRef } from 'react';

export const getStoredLogo = (): string | null => {
  try {
    return typeof window !== 'undefined' ? localStorage.getItem('lpk_msr_custom_logo') : null;
  } catch {
    return null;
  }
};

export const setGlobalLogo = (dataUrl: string) => {
  try {
    localStorage.setItem('lpk_msr_custom_logo', dataUrl);
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('lpk-logo-changed', { detail: dataUrl }));
  }
};

export const removeGlobalLogo = () => {
  try {
    localStorage.removeItem('lpk_msr_custom_logo');
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('lpk-logo-changed', { detail: null }));
  }
};

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showUploadTrigger?: boolean;
  alt?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showUploadTrigger = false,
  alt = 'Logo LPK MSR INDONESIA'
}) => {
  const [customLogo, setCustomLogo] = useState<string | null>(getStoredLogo);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<string | null>;
      setCustomLogo(customEvent.detail ?? getStoredLogo());
    };

    const handleStorage = () => {
      setCustomLogo(getStoredLogo());
    };

    window.addEventListener('lpk-logo-changed', handleUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('lpk-logo-changed', handleUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setGlobalLogo(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Dimensions based on size preset
  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11 sm:w-12 sm:h-12',
    lg: 'w-14 h-14',
    xl: 'w-16 h-16'
  }[size];

  return (
    <div
      className={`relative group inline-flex items-center justify-center shrink-0 select-none ${sizeClasses} ${className}`}
      title={showUploadTrigger ? "Logo LPK MSR (Klik untuk ganti logo dari file lokal)" : "LPK MSR INDONESIA"}
      onClick={() => showUploadTrigger && fileInputRef.current?.click()}
    >
      {customLogo ? (
        <img
          src={customLogo}
          alt={alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain rounded-xl p-0.5 drop-shadow-md"
        />
      ) : (
        /* OFFICIAL HIGH-FIDELITY EMBLEM LOGO LPK MSR INDONESIA */
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full drop-shadow-md transition-transform duration-200 group-hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Rich Metallic Amber & Gold Gradients */}
            <linearGradient id="msrGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="30%" stopColor="#F59E0B" />
              <stop offset="70%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>

            <linearGradient id="msrDarkShield" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="50%" stopColor="#090D16" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>

            <linearGradient id="msrAccentGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>

            <linearGradient id="msrBlueGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.1" />
            </linearGradient>

            <filter id="msrShadow" x="-10%" y="-10%" width="130%" height="130%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#F59E0B" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Outer Rounded Shield / Hexagon Frame */}
          <path
            d="M60 4 L108 20 C108 55 96 90 60 116 C24 90 12 55 12 20 Z"
            fill="url(#msrDarkShield)"
            stroke="url(#msrGoldGrad)"
            strokeWidth="3.5"
            strokeLinejoin="round"
            filter="url(#msrShadow)"
          />

          {/* Inner Golden Border Contour */}
          <path
            d="M60 11 L100 24.5 C100 52 89 83 60 106 C31 83 20 52 20 24.5 Z"
            fill="none"
            stroke="url(#msrGoldGrad)"
            strokeWidth="1.2"
            strokeOpacity="0.6"
            strokeDasharray="2 1"
          />

          {/* Background Ambient Glow */}
          <path
            d="M60 14 L98 27 C98 51 88 81 60 103 C32 81 22 51 22 27 Z"
            fill="url(#msrBlueGlow)"
          />

          {/* Top Star of Excellence (BNSP & National Accreditation) */}
          <polygon
            points="60,16 62.5,23 70,23 64,27.5 66.5,34.5 60,30 53.5,34.5 56,27.5 50,23 57.5,23"
            fill="url(#msrGoldGrad)"
          />

          {/* Laurel Wreath Flanks (Prestige & Success Reputasi) */}
          <g stroke="url(#msrGoldGrad)" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.85">
            {/* Left side leaves */}
            <path d="M30 42 C27 46 26 53 28 60 C30 67 34 74 40 80" />
            <circle cx="28" cy="46" r="1.5" fill="#FBBF24" />
            <circle cx="27" cy="54" r="1.5" fill="#FBBF24" />
            <circle cx="30" cy="62" r="1.5" fill="#FBBF24" />
            <circle cx="34" cy="71" r="1.5" fill="#FBBF24" />

            {/* Right side leaves */}
            <path d="M90 42 C93 46 94 53 92 60 C90 67 86 74 80 80" />
            <circle cx="92" cy="46" r="1.5" fill="#FBBF24" />
            <circle cx="93" cy="54" r="1.5" fill="#FBBF24" />
            <circle cx="90" cy="62" r="1.5" fill="#FBBF24" />
            <circle cx="86" cy="71" r="1.5" fill="#FBBF24" />
          </g>

          {/* Monogram "MSR" - Bold, Modern, Distinctive Institutional Typography */}
          <g id="msrTypography">
            {/* Letter 'M' */}
            <path
              d="M34 68 V43 L45 56 L56 43 V68"
              stroke="url(#msrGoldGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Letter 'S' */}
            <path
              d="M74 46 C72 43.5 68 42.5 64 43.5 C60.5 44.5 59 47 59.5 50 C60.5 54 75 54.5 75 60 C75 65 70 68 64 68 C59 68 56 65.5 55 63"
              stroke="url(#msrGoldGrad)"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Letter 'R' */}
            <path
              d="M78 68 V43 H86 C89.5 43 92 45.5 92 49 C92 52.5 89.5 55 86 55 H78 M85 55 L92 68"
              stroke="url(#msrGoldGrad)"
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>

          {/* Lower Open Book of Knowledge / SKKNI Vocational Education */}
          <path
            d="M60 84 C52 80 43 81 37 83 V92 C43 90 52 89 60 92 C68 89 77 90 83 92 V83 C77 81 68 80 60 84 Z"
            fill="url(#msrGoldGrad)"
            opacity="0.95"
          />
          <line x1="60" y1="84" x2="60" y2="92" stroke="#0F172A" strokeWidth="1.5" />

          {/* Small Institutional Banner Arch at Base */}
          <path
            d="M44 98 H76"
            stroke="url(#msrAccentGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <text
            x="60"
            y="104"
            textAnchor="middle"
            fill="#FDE68A"
            fontSize="6"
            fontWeight="800"
            letterSpacing="1.2"
            fontFamily="sans-serif"
          >
            LPK MSR
          </text>
        </svg>
      )}

      {/* Hidden File Input for Direct Local Logo Replacement (File Kedua) */}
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
