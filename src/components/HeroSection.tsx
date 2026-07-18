import React from 'react';
import { ShieldCheck, ArrowRight, FileText, Landmark } from 'lucide-react';

interface HeroSectionProps {
  onStartAudit: () => void;
  onNavigate: (section: string) => void;
}

export default function HeroSection({ onStartAudit, onNavigate }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white py-24 sm:py-32" id="hero-section">
      {/* Visual background engineering lines */}
      <div className="absolute inset-0 z-0 opacity-25">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(245, 158, 11, 0.15)" strokeWidth="1" />
            </pattern>
            <radialGradient id="aurora" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(245, 158, 11, 0.15)" />
              <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <circle cx="80%" cy="30%" r="600" fill="url(#aurora)" />
          <circle cx="20%" cy="80%" r="500" fill="url(#aurora)" />
        </svg>
      </div>

      {/* Decorative Jambi / PUPR geometric shapes */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full text-amber-400 font-mono text-xs tracking-wider">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              <span>ST-IT NOMOR: 01/ST-IT/ITDA-PROV.JBI/VI/2026</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-white">
                Portal Audit <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500">
                  Teknologi Informasi
                </span>
                <br />
                & SPBE Dinas PUPR
              </h1>
              
              <p className="font-sans text-slate-300 text-lg sm:text-xl max-w-2xl leading-relaxed">
                Platform penjaminan mutu tata kelola, infrastruktur jaringan, sistem data, dan keamanan siber pada Dinas Pekerjaan Umum & Penataan Ruang oleh Inspektorat Daerah Provinsi Jambi.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={onStartAudit}
                className="px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-sans font-bold text-base rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center space-x-3 group"
                id="cta-start-audit"
              >
                <ShieldCheck className="h-5 w-5" />
                <span>Mulai Audit Interaktif</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onNavigate('dokumen')}
                className="px-8 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white font-sans font-medium text-base rounded-xl transition-all duration-200 flex items-center justify-center space-x-3"
                id="cta-view-docs"
              >
                <FileText className="h-5 w-5" />
                <span>Lihat Dokumen Resmi</span>
              </button>
            </div>

            {/* Quick trust references */}
            <div className="pt-6 border-t border-slate-900 flex flex-wrap gap-x-8 gap-y-4 items-center">
              <div>
                <p className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">Objek Audit</p>
                <p className="text-sm font-sans font-bold text-slate-300">Dinas PUPR Provinsi Jambi</p>
              </div>
              <div className="h-8 w-[1px] bg-slate-800 hidden sm:block" />
              <div>
                <p className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">Regulator</p>
                <p className="text-sm font-sans font-bold text-slate-300">Inspektorat Jambi</p>
              </div>
              <div className="h-8 w-[1px] bg-slate-800 hidden sm:block" />
              <div>
                <p className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">Dasar Penilaian</p>
                <p className="text-sm font-sans font-bold text-slate-300">BSSN, MenPANRB & SPBE</p>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Column - Logo & Abstract Shield */}
          <div className="lg:col-span-5 mt-12 lg:mt-0 flex justify-center">
            <div className="relative group">
              {/* Outer soft halo */}
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl blur opacity-30 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
              
              {/* Main Visual Board */}
              <div className="relative bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-2xl flex flex-col items-center text-center space-y-6 max-w-sm">
                
                {/* PUPR & Inspektorat double circle logo visual */}
                <div className="relative flex items-center justify-center">
                  {/* Outer circle decoration */}
                  <div className="absolute w-32 h-32 border-4 border-dashed border-amber-500/20 rounded-full animate-spin [animation-duration:30s]" />
                  <div className="absolute w-28 h-28 border border-amber-500/40 rounded-full" />
                  
                  {/* Central emblem */}
                  <div className="relative bg-gradient-to-br from-slate-950 to-slate-900 p-6 rounded-full border border-amber-500/50 shadow-inner flex items-center justify-center">
                    {/* Handcrafted PU Logo style */}
                    <svg className="h-16 w-16 text-yellow-400" viewBox="0 0 100 100" fill="currentColor">
                      {/* Stylized PU Gear / Shape */}
                      <path d="M50 15 C30 15, 15 30, 15 50 C15 70, 30 85, 50 85 C70 85, 85 70, 85 50 C85 30, 70 15, 50 15 Z M50 25 C63.8 25, 75 36.2, 75 50 C75 57, 72 63.3, 67.2 67.8 L61.5 62.1 C63.7 59.2, 65 55.6, 65 51.5 C65 43.5, 58.5 37, 50.5 37 C42.5 37, 36 43.5, 36 51.5 C36 55.6, 37.3 59.2, 39.5 62.1 L33.8 67.8 C29 63.3, 26 57, 26 50 C26 36.2, 37.2 25, 50 25 Z" />
                      <circle cx="50" cy="50" r="8" fill="#F59E0B" />
                    </svg>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans font-extrabold text-xl tracking-tight text-white">IT Audit PUPR Jambi</h3>
                  <p className="font-mono text-xs text-amber-500 font-semibold uppercase tracking-wider">TAHUN ANGGARAN 2026</p>
                  <p className="font-sans text-xs text-slate-400 max-w-[240px]">
                    Evaluasi komprehensif mengacu pada 6 Domain Kepatuhan dan 45 Indikator Kunci Penilaian.
                  </p>
                </div>

                {/* Micro scorecard layout for visual interest */}
                <div className="w-full grid grid-cols-2 gap-3 pt-4 border-t border-slate-800">
                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                    <p className="font-mono text-xs text-slate-500">Maturity Level</p>
                    <p className="font-sans font-bold text-lg text-emerald-400">Target 3.0</p>
                  </div>
                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                    <p className="font-mono text-xs text-slate-500">Waktu Evaluasi</p>
                    <p className="font-sans font-bold text-lg text-blue-400">6 Hari</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
