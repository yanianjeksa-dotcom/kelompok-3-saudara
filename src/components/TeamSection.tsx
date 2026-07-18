import React from 'react';
import { AUDITORS } from '../data/auditData';
import { UserCheck, Shield, Mail, CreditCard } from 'lucide-react';

export default function TeamSection() {
  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800 text-white" id="tim">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500">PENANGGUNG JAWAB UTAMA</p>
          <h2 className="font-sans font-black text-3xl sm:text-4xl mt-2 tracking-tight">
            Tim Auditor Inspektorat Jambi
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-slate-400 font-sans text-base leading-relaxed">
            Kegiatan audit ditugaskan kepada pejabat fungsional auditor berkompeten dengan rekam jejak sertifikasi keandalan tata kelola TI pemerintah.
          </p>
        </div>

        {/* Jambi Inspector General Card (Upper Level Management) */}
        <div className="max-w-xl mx-auto mb-12 bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center flex flex-col items-center relative overflow-hidden group hover:border-amber-500/30 transition-all duration-300">
          <div className="absolute top-0 right-0 p-3 opacity-5 text-amber-500">
            <Shield className="h-20 w-20" />
          </div>
          <div className="p-3.5 bg-amber-500/10 rounded-full text-amber-400 mb-4 inline-block">
            <Shield className="h-7 w-7" />
          </div>
          <h3 className="font-sans font-black text-xl text-white">Dr. H. Kailani, SH, M.Hum.</h3>
          <p className="text-amber-500 font-mono text-xs font-semibold uppercase tracking-wider mt-1">INSPEKTUR DAERAH PROVINSI JAMBI</p>
          <p className="font-sans text-slate-400 text-xs mt-3 leading-relaxed max-w-md">
            Penanggung jawab tertinggi pengawasan internal daerah, pemberi perintah resmi Surat Tugas, serta penandatangan rekomendasi akhir Laporan Hasil Audit (LHA).
          </p>
          <div className="mt-4 bg-slate-900 px-3.5 py-1.5 rounded-lg border border-slate-800 flex items-center space-x-2 text-[11px] font-mono text-slate-400">
            <CreditCard className="h-3.5 w-3.5 text-slate-500" />
            <span>NIP. 19680312 199403 1 002</span>
          </div>
        </div>

        {/* Active Auditor Panel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {AUDITORS.map((auditor, index) => {
            return (
              <div 
                key={index}
                className="bg-slate-950 border border-slate-800/80 hover:border-amber-500/30 p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 group"
                id={`auditor-card-${index}`}
              >
                <div className="space-y-6">
                  {/* Top Header: Badge */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-slate-900 rounded-xl text-slate-400 group-hover:text-amber-400 transition-colors">
                      <UserCheck className="h-6 w-6 stroke-[2]" />
                    </div>
                    <span className="font-mono text-slate-600 text-xs font-bold">AUDITOR 0{index + 1}</span>
                  </div>

                  {/* Body Info */}
                  <div className="space-y-2">
                    <h4 className="font-sans font-black text-lg text-white group-hover:text-amber-400 transition-colors">
                      {auditor.name}
                    </h4>
                    <p className="font-sans font-semibold text-xs text-amber-500 tracking-wide">
                      {auditor.role}
                    </p>
                    <p className="font-sans text-slate-400 text-xs leading-relaxed pt-2">
                      {auditor.roleDescription}
                    </p>
                  </div>
                </div>

                {/* Footer with NIP & Contact */}
                <div className="mt-8 pt-6 border-t border-slate-800/60 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
                    <CreditCard className="h-4 w-4 text-slate-500 shrink-0" />
                    <span>NIP. {auditor.nip}</span>
                  </div>
                  
                  <a 
                    href={`mailto:${auditor.email}`}
                    className="flex items-center space-x-2 text-xs font-mono text-slate-500 hover:text-amber-400 transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>{auditor.email}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
