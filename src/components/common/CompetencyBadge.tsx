import React from 'react';
import { Award, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';

interface CompetencyBadgeProps {
  variant?: 'seal' | 'banner' | 'pill' | 'compact';
  label?: 'Tersertifikasi' | 'Kompeten' | 'Tersertifikasi Kompeten';
  systemVerified?: boolean;
  className?: string;
}

export const CompetencyBadge: React.FC<CompetencyBadgeProps> = ({
  variant = 'banner',
  label = 'Tersertifikasi Kompeten',
  systemVerified = true,
  className = ''
}) => {
  if (variant === 'seal') {
    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        {/* Outer Golden Medallion with Serrated / Dual-Ring Embossing */}
        <div className="relative group">
          {/* Animated Sheen / Glow */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-amber-500 opacity-40 blur-sm group-hover:opacity-60 transition duration-300"></div>

          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 p-[3px] shadow-xl border-2 border-amber-200">
            {/* Inner Ring */}
            <div className="w-full h-full rounded-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center p-1 text-center relative overflow-hidden border border-amber-400/60 shadow-inner">
              {/* Radial Pattern */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:8px_8px] pointer-events-none"></div>

              {/* Star Top */}
              <div className="flex items-center gap-0.5 text-amber-300 mb-0.5">
                <span className="text-[7px]">★</span>
                <span className="text-[9px]">★</span>
                <span className="text-[7px]">★</span>
              </div>

              {/* Badge Main Word */}
              <div className="text-[8px] sm:text-[9.5px] font-black uppercase tracking-wider text-amber-300 leading-none">
                {label === 'Kompeten' ? 'KOMPETEN' : 'TERSERTIFIKASI'}
              </div>

              {/* Sub Word */}
              <div className="text-[6.5px] sm:text-[7.5px] font-extrabold uppercase tracking-widest text-emerald-400 leading-none mt-0.5">
                {label === 'Kompeten' ? 'TERSERTIFIKASI' : 'KOMPETEN'}
              </div>

              {/* Verified check badge */}
              <div className="mt-1 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[6px] font-mono font-bold text-emerald-300">
                <CheckCircle2 className="w-2 h-2 text-emerald-400" />
                <span>SISTEM</span>
              </div>
            </div>
          </div>

          {/* Hanging Ribbon Tails */}
          <div className="flex justify-center -mt-2 relative z-0">
            <div className="w-4 h-5 bg-gradient-to-b from-amber-600 to-amber-700 shadow-sm transform -rotate-12 rounded-b-sm border-r border-amber-800"></div>
            <div className="w-4 h-5 bg-gradient-to-b from-amber-600 to-amber-700 shadow-sm transform rotate-12 rounded-b-sm border-l border-amber-800"></div>
          </div>
        </div>

        {/* Caption */}
        <span className="text-[8px] font-black uppercase text-amber-600 dark:text-amber-400 tracking-wider mt-1 font-mono text-center">
          VERIFIKASI OTOMATIS
        </span>
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <div
        className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-slate-900 to-emerald-950/80 border-2 border-emerald-500/60 shadow-lg text-white select-none ${className}`}
      >
        <div className="w-6 h-6 rounded-xl bg-gradient-to-tr from-emerald-500 to-emerald-400 text-slate-950 flex items-center justify-center font-black shrink-0 shadow-sm border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5 text-slate-950" />
        </div>
        <div className="text-left leading-tight pr-1">
          <div className="flex items-center gap-1.5">
            <span className="text-xs sm:text-sm font-black tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-300 to-emerald-200">
              {label}
            </span>
            <span className="px-1.5 py-0.2 rounded bg-emerald-500 text-slate-950 font-black text-[9px] uppercase tracking-wider font-mono">
              VALID
            </span>
          </div>
          <div className="text-[9px] text-emerald-400/90 font-medium flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-amber-400" />
            <span>Terverifikasi Otomatis oleh Sistem Terintegrasi LMS</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'pill') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black tracking-wide uppercase bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 shadow-sm ${className}`}
      >
        <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
        <span>{label}</span>
        {systemVerified && (
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
        )}
      </span>
    );
  }

  // compact
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[9px] font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 ${className}`}
      title="Sertifikat telah diverifikasi otomatis oleh sistem"
    >
      <ShieldCheck className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
      <span>{label}</span>
    </span>
  );
};
