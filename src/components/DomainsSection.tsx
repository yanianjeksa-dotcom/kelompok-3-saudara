import React from 'react';
import { DOMAINS, INDICATORS } from '../data/auditData';
import { ShieldCheck, Layers, Info } from 'lucide-react';

interface DomainsSectionProps {
  onStartAudit: (domainId?: number) => void;
}

export default function DomainsSection({ onStartAudit }: DomainsSectionProps) {
  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800 text-white" id="domain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500">RUANG LINGKUP PENILAIAN</p>
          <h2 className="font-sans font-black text-3xl sm:text-4xl mt-2 tracking-tight">
            6 Domain Evaluasi Utama
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-slate-400 font-sans text-base leading-relaxed">
            Audit dilakukan berdasarkan pembagian 6 domain komprehensif yang diuraikan menjadi total 45 Indikator Penilaian Kunci.
          </p>
        </div>

        {/* Domain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DOMAINS.map((domain) => {
            // Count indicators for this domain
            const indCount = INDICATORS.filter(ind => ind.domainId === domain.id).length;
            
            // Setup domain-specific colors in styles
            const borderColors: { [key: string]: string } = {
              emerald: 'hover:border-emerald-500/30 group-hover:text-emerald-400',
              blue: 'hover:border-blue-500/30 group-hover:text-blue-400',
              indigo: 'hover:border-indigo-500/30 group-hover:text-indigo-400',
              rose: 'hover:border-rose-500/30 group-hover:text-rose-400',
              amber: 'hover:border-amber-500/30 group-hover:text-amber-400',
              violet: 'hover:border-violet-500/30 group-hover:text-violet-400',
            };

            const textColors: { [key: string]: string } = {
              emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
              blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
              indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
              rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
              amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
              violet: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
            };

            return (
              <div
                key={domain.id}
                className={`group bg-slate-950 border border-slate-800/80 p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-950/50 ${borderColors[domain.color] || 'hover:border-amber-500/30'}`}
                id={`domain-card-${domain.id}`}
              >
                <div className="space-y-6">
                  {/* Top Bar with Number and Icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-slate-500 tracking-wider">
                      DOMAIN 0{domain.id}
                    </span>
                    <div className={`px-3 py-1 rounded-full border text-xs font-mono font-semibold ${textColors[domain.color] || 'text-amber-400'}`}>
                      {indCount} Indikator
                    </div>
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="font-sans font-black text-xl text-white group-hover:text-amber-400 transition-colors">
                      {domain.name}
                    </h3>
                    <p className="font-sans text-slate-400 text-sm leading-relaxed">
                      {domain.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Stats & Trigger */}
                <div className="mt-8 pt-6 border-t border-slate-800/60 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-slate-500">
                    <Layers className="h-4 w-4" />
                    <span className="text-xs font-sans">Kriteria 3 Level Bukti</span>
                  </div>
                  
                  <button
                    onClick={() => onStartAudit(domain.id)}
                    className="flex items-center space-x-1 text-xs font-mono font-bold text-amber-500 hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    <span>Mulai Evaluasi</span>
                    <ShieldCheck className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
