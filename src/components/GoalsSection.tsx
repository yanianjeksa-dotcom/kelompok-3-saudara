import React from 'react';
import { Network, Database, ShieldAlert, Cpu, Settings } from 'lucide-react';

export default function GoalsSection() {
  const goals = [
    {
      id: 'gov',
      title: 'Tata Kelola TI',
      desc: 'Menilai efektivitas kepemimpinan, kepatuhan prosedur internal, serta keselarasan rencana induk TI dengan sasaran kerja Dinas PUPR.',
      icon: Settings,
      color: 'from-emerald-500/20 to-emerald-600/5',
      textColor: 'text-emerald-400',
      borderColor: 'group-hover:border-emerald-500/30'
    },
    {
      id: 'infra',
      title: 'Infrastruktur & Jaringan',
      desc: 'Mengevaluasi keandalan perangkat keras, keamanan fisik server room (data center), kestabilan jaringan internet, dan skema pemeliharaan rutin.',
      icon: Cpu,
      color: 'from-blue-500/20 to-blue-600/5',
      textColor: 'text-blue-400',
      borderColor: 'group-hover:border-blue-500/30'
    },
    {
      id: 'spbe',
      title: 'Sistem Pemerintahan (SPBE)',
      desc: 'Menguji penerapan arsitektur SPBE, integrasi API lintas OPD, implementasi Peta Rencana, serta kepatuhan pemanfaatan portal SPLP nasional.',
      icon: Network,
      color: 'from-indigo-500/20 to-indigo-600/5',
      textColor: 'text-indigo-400',
      borderColor: 'group-hover:border-indigo-500/30'
    },
    {
      id: 'sec',
      title: 'Keamanan Informasi',
      desc: 'Menganalisis pengamanan hak akses user, pengelolaan insiden keamanan siber, ketangguhan backup, enkripsi data pribadi, dan kesiapan BCP/DRP.',
      icon: ShieldAlert,
      color: 'from-rose-500/20 to-rose-600/5',
      textColor: 'text-rose-400',
      borderColor: 'group-hover:border-rose-500/30'
    },
    {
      id: 'data',
      title: 'Pengelolaan Data & SI',
      desc: 'Memastikan integritas basis data, kepatuhan skema pengarsipan digital, kualitas data prioritas, serta transparansi portal data eksternal.',
      icon: Database,
      color: 'from-amber-500/20 to-amber-600/5',
      textColor: 'text-amber-400',
      borderColor: 'group-hover:border-amber-500/30'
    }
  ];

  return (
    <section className="py-20 bg-slate-950 text-white" id="tujuan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500">OBJEKTIF UTAMA</p>
          <h2 className="font-sans font-black text-3xl sm:text-4xl mt-2 tracking-tight">
            Tujuan & Sasaran Audit
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto mt-4 rounded-full" id="tujuan-decor-bar" />
          <p className="mt-4 text-slate-400 font-sans text-base leading-relaxed">
            Kegiatan pengawasan diarahkan pada lima pilar pendorong efisiensi digital guna menghasilkan rekomendasi strategis yang aplikatif demi kelancaran tugas pelayanan umum.
          </p>
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {goals.map((goal) => {
            const IconComponent = goal.icon;
            return (
              <div
                key={goal.id}
                className="group relative bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:scale-102 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-slate-950"
                id={`goal-card-${goal.id}`}
              >
                {/* Glowing light overlay */}
                <div className={`absolute inset-0 bg-gradient-to-b ${goal.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />

                <div className="relative z-10 space-y-4">
                  {/* Icon */}
                  <div className={`p-3 bg-slate-950/80 rounded-xl inline-block border border-slate-800 ${goal.textColor}`}>
                    <IconComponent className="h-6 w-6 stroke-[2]" />
                  </div>
                  
                  {/* Title & Desc */}
                  <div>
                    <h3 className="font-sans font-bold text-lg text-white group-hover:text-amber-400 transition-colors">
                      {goal.title}
                    </h3>
                    <p className="mt-2 text-slate-400 text-xs leading-relaxed font-sans">
                      {goal.desc}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-slate-500 group-hover:text-amber-400 text-[10px] font-mono tracking-wider uppercase">
                  <span>Sasaran TI</span>
                  <span>AKTIF</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
