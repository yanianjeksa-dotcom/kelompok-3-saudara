import React from 'react';
import { TIMELINE } from '../data/auditData';
import { Calendar, CheckCircle2, ChevronRight } from 'lucide-react';

export default function TimelineSection() {
  return (
    <section className="py-20 bg-slate-950 text-white relative" id="timeline">
      {/* Decorative center line for desktop */}
      <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-800 hidden lg:block z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500">SIKLUS PELAKSANAAN</p>
          <h2 className="font-sans font-black text-3xl sm:text-4xl mt-2 tracking-tight">
            Timeline Kegiatan Audit
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-slate-400 font-sans text-base leading-relaxed">
            Rangkaian kegiatan IT Audit berlangsung efektif selama 6 hari kerja sesuai Surat Tugas, mencakup perencanaan hingga penyerahan rekomendasi.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-6 lg:gap-6 relative">
          
          {TIMELINE.map((step, index) => {
            return (
              <div 
                key={step.day} 
                className="relative bg-slate-900 border border-slate-800 hover:border-amber-500/30 p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 group"
                id={`timeline-step-${step.day}`}
              >
                {/* Visual Connector Arrow for desktop */}
                {index < TIMELINE.length - 1 && (
                  <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 text-slate-800 hover:text-amber-500 hidden lg:block z-20">
                    <ChevronRight className="h-6 w-6 stroke-[3]" />
                  </div>
                )}

                {/* Card Top: Number & Date */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] font-bold bg-slate-950 px-2.5 py-1 rounded border border-slate-800 text-slate-500">
                    HARI {step.day}
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs text-amber-400 font-sans font-semibold">
                    <Calendar className="h-3.5 w-3.5 shrink-0" />
                    <span>{step.date}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="space-y-2 mb-6">
                  <h3 className="font-sans font-extrabold text-base text-white group-hover:text-amber-400 transition-colors">
                    {step.task}
                  </h3>
                  <p className="font-sans text-slate-400 text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Card Status footer */}
                <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono tracking-widest uppercase">
                  <span className="text-slate-500">STATUS</span>
                  <div className="flex items-center space-x-1 text-emerald-400 font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>SELESAI</span>
                  </div>
                </div>
              </div>
            );
          })}

        </div>

        {/* Micro footer-note for timeline */}
        <div className="mt-16 text-center">
          <p className="text-xs font-mono text-slate-500">
            * Jadwal di atas bersifat mengikat sesuai keputusan bersama Kepala Inspektorat Daerah Provinsi Jambi.
          </p>
        </div>

      </div>
    </section>
  );
}
