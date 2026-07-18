import React from 'react';
import { Landmark, Mail, Phone, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = 2026;

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans border-t border-slate-900 py-12 md:py-16" id="footer-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1: Jambi Government Branding */}
          <div className="space-y-4 md:col-span-2 text-left">
            <div className="flex items-center space-x-3 text-white">
              <div className="p-2 bg-amber-500 rounded-lg">
                <Landmark className="h-5 w-5 text-slate-900 stroke-[2.5]" />
              </div>
              <span className="font-sans font-black text-base tracking-widest text-amber-400">INSPEKTORAT JAMBI</span>
            </div>
            
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              Portal Pengawasan Mandiri Teknologi Informasi dan SPBE Dinas Pekerjaan Umum dan Penataan Ruang (PUPR) Provinsi Jambi. Dibangun guna meningkatkan transparansi, tata kelola, serta integritas data siber.
            </p>

            <div className="flex items-center space-x-2 text-xs text-slate-600 font-mono">
              <ShieldCheck className="h-4 w-4 text-slate-500" />
              <span>Sistem Evaluasi Mandiri Pemerintah Daerah</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="text-left space-y-4">
            <h4 className="font-sans font-bold text-xs text-white tracking-widest uppercase">NAVIGASI SITUS</h4>
            <ul className="space-y-2 text-xs font-medium">
              {[
                { id: 'beranda', label: 'Beranda' },
                { id: 'tentang', label: 'Tentang & Dasar Hukum' },
                { id: 'tujuan', label: 'Tujuan Audit' },
                { id: 'domain', label: '6 Domain Utama' },
                { id: 'timeline', label: 'Timeline Kerja' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div className="text-left space-y-4">
            <h4 className="font-sans font-bold text-xs text-white tracking-widest uppercase">KONTAK & LAYANAN</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  Jl. Jenderal Ahmad Yani No.1, Telanaipura, Kec. Telanaipura, Kota Jambi, Jambi 36122.
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                <span>(0741) 60012 / Fax: (0741) 60015</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                <span>inspektorat@jambiprov.go.id</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-600 font-mono">
            © {currentYear} Inspektorat Daerah Provinsi Jambi. Hak Cipta Dilindungi Undang-Undang.
          </p>
          
          <div className="flex items-center space-x-4">
            <a 
              href="https://jambiprov.go.id" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-amber-400 transition-colors flex items-center space-x-1 font-mono text-[10px]"
            >
              <span>Portal Provinsi Jambi</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
