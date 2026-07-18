import React from 'react';
import { Target, Layers, Users, Clock } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      id: 'ind',
      label: '45 Indikator',
      desc: 'Pertanyaan audit rinci mencakup kepatuhan level bukti 1, 2, dan 3.',
      icon: Target,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10 border-amber-500/20'
    },
    {
      id: 'dom',
      label: '6 Domain',
      desc: 'Sub-bidang pengawasan strategis tata kelola, keamanan, data, & SPBE.',
      icon: Layers,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10 border-blue-500/20'
    },
    {
      id: 'aud',
      label: '3 Auditor',
      desc: 'Pejabat fungsional ahli pengawas bidang teknologi informasi.',
      icon: Users,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10 border-emerald-500/20'
    },
    {
      id: 'day',
      label: '6 Hari Audit',
      desc: 'Waktu pemeriksaan terstruktur dari penyusunan rencana hingga pelaporan.',
      icon: Clock,
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/10 border-rose-500/20'
    }
  ];

  return (
    <section className="py-16 bg-slate-950 text-white relative border-y border-slate-900" id="statistik">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={stat.id}
                className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl flex items-start space-x-5 hover:border-slate-700 transition-all duration-300"
                id={`stat-box-${stat.id}`}
              >
                {/* Left side: Icon */}
                <div className={`p-4 rounded-xl border shrink-0 ${stat.bgColor} ${stat.color}`}>
                  <IconComponent className="h-6 w-6 stroke-[2]" />
                </div>

                {/* Right side: Values */}
                <div className="space-y-1 text-left">
                  <p className={`font-sans font-black text-2xl sm:text-3xl tracking-tight ${stat.color}`}>
                    {stat.label}
                  </p>
                  <p className="font-sans text-slate-400 text-xs leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
