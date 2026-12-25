import React from 'react';
import { Instruktur } from '../../types';
import { Award, Star, Phone, Mail, Sparkles, BookOpen } from 'lucide-react';

interface MasterInstrukturProps {
  instrukturs: Instruktur[];
}

export const MasterInstruktur: React.FC<MasterInstrukturProps> = ({ instrukturs }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">Master Data Instruktur & Trainer BNSP</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tim pengajar terakreditasi dan fasilitator pengembangan kompetensi vokasi & ASN
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {instrukturs.map((ins) => {
          const isLead = ins.nip === '198504122010011005';
          return (
            <div
              key={ins.id}
              className={`rounded-3xl p-6 shadow-sm space-y-4 border transition relative overflow-hidden ${
                isLead
                  ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white border-amber-500/40 shadow-xl'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-white hover:shadow-md'
              }`}
            >
              {isLead && (
                <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3 h-3" /> LEAD MASTER TRAINER
                </div>
              )}
              <div className="flex items-start gap-4">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center font-black text-xl shrink-0 border-2 ${
                    isLead
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20'
                      : 'bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                  }`}
                >
                  {ins.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div className="space-y-1 pr-12">
                  <h3 className={`font-extrabold text-base ${isLead ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                    {ins.name}
                  </h3>
                  <div className={`text-xs font-semibold ${isLead ? 'text-amber-400' : 'text-blue-600 dark:text-blue-400'}`}>
                    {ins.title}
                  </div>
                  {ins.nip && (
                    <div className={`text-[10px] font-mono ${isLead ? 'text-slate-400' : 'text-slate-500'}`}>
                      NIP. {ins.nip}
                    </div>
                  )}
                </div>
              </div>
              {/* Certification Badge */}
              <div
                className={`p-3 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
                  isLead
                    ? 'bg-slate-900/80 border border-amber-500/30 text-amber-300'
                    : 'bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                }`}
              >
                <Award className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{ins.certification}</span>
              </div>
              {/* Expertise List */}
              <div className="space-y-1.5">
                <div className={`text-[11px] font-bold ${isLead ? 'text-slate-300' : 'text-slate-700 dark:text-slate-300'}`}>
                  Bidang Keahlian Utama:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ins.expertise.map((exp, idx) => (
                    <span
                      key={idx}
                      className={`text-[10px] font-semibold px-2.5 py-1 rounded-lg ${
                        isLead
                          ? 'bg-slate-800 text-slate-200 border border-slate-700'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {exp}
                    </span>
                  ))}
                </div>
              </div>
              {/* Stats Footer */}
              <div
                className={`pt-3 border-t text-xs flex items-center justify-between ${
                  isLead ? 'border-slate-800 text-slate-300' : 'border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="flex items-center gap-1 font-bold text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{ins.rating.toFixed(2)} Rating</span>
                </div>
                <div className="flex items-center gap-1 font-semibold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{ins.totalClasses} Kelas Diajar</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-3.5 h-3.5" />
                  <Mail className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
