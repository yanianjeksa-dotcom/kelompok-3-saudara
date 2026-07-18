import React from 'react';
import { Gavel, Target, Eye, ShieldAlert, CheckCircle } from 'lucide-react';

export default function AboutSection() {
  const dasarHukum = [
    {
      no: '1',
      title: 'Undang-Undang Nomor 23 Tahun 2014',
      desc: 'Tentang Pemerintahan Daerah (sebagaimana diubah terakhir dengan UU No. 6 Tahun 2023).'
    },
    {
      no: '2',
      title: 'Peraturan Pemerintah Nomor 60 Tahun 2008',
      desc: 'Tentang Sistem Pengendalian Intern Pemerintah (SPIP).'
    },
    {
      no: '3',
      title: 'Peraturan Pemerintah Nomor 12 Tahun 2017',
      desc: 'Tentang Pembinaan dan Pengawasan Penyelenggaraan Pemerintahan Daerah.'
    },
    {
      no: '4',
      title: 'Peraturan Presiden Nomor 95 Tahun 2018',
      desc: 'Tentang Sistem Pemerintahan Berbasis Elektronik (SPBE).'
    },
    {
      no: '5',
      title: 'Peraturan Badan Siber dan Sandi Negara Nomor 4 Tahun 2021',
      desc: 'Tentang Pedoman Manajemen Keamanan Informasi Sistem Pemerintahan Berbasis Elektronik.'
    },
    {
      no: '6',
      title: 'Peraturan Gubernur Jambi Nomor 14 Tahun 2021',
      desc: 'Tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi Inspektorat Daerah Provinsi Jambi.'
    }
  ];

  const etikaAuditor = [
    'Menjunjung tinggi integritas, independensi, dan objektivitas.',
    'Menjaga kerahasiaan seluruh data dan informasi yang diperoleh selama proses audit.',
    'Melaksanakan audit secara profesional sesuai standar audit pemerintah.',
    'Menghindari konflik kepentingan dalam pelaksanaan tugas.',
    'Menyampaikan hasil audit secara jujur, akurat, dan dapat dipertanggungjawabkan.'
  ];

  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800 text-slate-100" id="tentang">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500">PENDAHULUAN & ACUAN</p>
          <h2 className="font-sans font-black text-3xl sm:text-4xl mt-2 tracking-tight">
            Mengenal Audit Teknologi Informasi
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-slate-400 font-sans text-base leading-relaxed">
            Perkembangan TI dalam penyelenggaraan pemerintahan mendorong Dinas PUPR Provinsi Jambi menerapkan SPBE secara efektif, aman, dan terintegrasi. Inspektorat Jambi hadir memastikan tata kelola, infrastruktur, dan keamanan TI berjalan optimal.
          </p>
        </div>

        {/* Bento-like Grid details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Visi & Etika */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            {/* Visi Audit Card */}
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-amber-500/30 transition-all duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-amber-500">
                <Eye className="h-24 w-24" />
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
                  <Eye className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-white">Visi & Fungsi Pengawasan</h3>
                  <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                    Mewujudkan transparansi digital, efisiensi layanan publik fisik, dan keandalan sistem administrasi Dinas PUPR Provinsi Jambi melalui audit tata kelola mandiri berbasis standar nasional.
                  </p>
                </div>
              </div>
            </div>

            {/* Etika Audit Card */}
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 relative overflow-hidden flex-1 group hover:border-amber-500/30 transition-all duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-amber-500">
                <ShieldAlert className="h-24 w-24" />
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <div className="w-full">
                  <h3 className="font-sans font-bold text-lg text-white">Etika Tim Auditor</h3>
                  <p className="text-slate-500 text-xs font-mono tracking-wider mt-0.5">KODE PERILAKU MANDATORI</p>
                  
                  <ul className="mt-4 space-y-2.5">
                    {etikaAuditor.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-slate-300">
                        <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dasar Hukum List */}
          <div className="lg:col-span-7 bg-slate-950 p-8 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
                  <Gavel className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-white">Dasar Hukum Audit</h3>
                  <p className="text-slate-500 text-xs font-mono tracking-wider">REGULASI NASIONAL & PROVINSI JAMBI</p>
                </div>
              </div>

              <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
                {dasarHukum.map((item) => (
                  <div key={item.no} className="flex items-start space-x-4 p-4 rounded-xl bg-slate-900/50 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all duration-150">
                    <span className="font-mono text-xs bg-slate-800 text-amber-400 h-6 w-6 rounded-full flex items-center justify-center shrink-0">
                      {item.no}
                    </span>
                    <div>
                      <h4 className="font-sans font-bold text-sm text-white">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
