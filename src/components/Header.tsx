import React, { useState } from 'react';
import { ShieldCheck, Menu, X, Landmark, FileCheck } from 'lucide-react';

interface HeaderProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export default function Header({ onNavigate, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'tujuan', label: 'Tujuan' },
    { id: 'domain', label: 'Domain' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'tim', label: 'Tim Auditor' },
    { id: 'dokumen', label: 'Dokumen' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('beranda')}>
            <div className="p-2.5 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg shadow-md shadow-amber-500/10 flex items-center justify-center">
              <Landmark className="h-6 w-6 text-slate-900 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-sans font-extrabold text-lg tracking-wider text-amber-400">INSPEKTORAT</span>
                <span className="text-xs bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 font-mono">PROV. JAMBI</span>
              </div>
              <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">Sistem Audit TI & SPBE PUPR</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-amber-500/10 text-amber-400 shadow-sm border border-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent'
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('portal-audit')}
              className="ml-4 px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-sans font-bold text-sm rounded-lg hover:shadow-lg hover:shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center space-x-2"
              id="nav-btn-portal"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Mulai Audit</span>
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200" id="mobile-nav-container">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg font-sans text-base font-medium transition-all duration-150 ${
                activeSection === item.id
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-800">
            <button
              onClick={() => handleNavClick('portal-audit')}
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-sans font-bold text-center rounded-lg flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/10"
            >
              <ShieldCheck className="h-5 w-5" />
              <span>Mulai Audit Interaktif</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
