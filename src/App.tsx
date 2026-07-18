import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import GoalsSection from './components/GoalsSection';
import DomainsSection from './components/DomainsSection';
import TimelineSection from './components/TimelineSection';
import TeamSection from './components/TeamSection';
import StatsSection from './components/StatsSection';
import DocumentsSection from './components/DocumentsSection';
import Footer from './components/Footer';
import AuditPortal from './components/AuditPortal';

export default function App() {
  const [activeSection, setActiveSection] = useState('beranda');
  const [selectedDomainFilter, setSelectedDomainFilter] = useState<number | undefined>(undefined);

  // Handle cross-section navigation with soft scroll behaviors
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    setSelectedDomainFilter(undefined);
    
    // If navigating inside the landing page, scroll to element
    if (sectionId !== 'portal-audit') {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  // Launch direct domain audit
  const handleStartAudit = (domainId?: number) => {
    setSelectedDomainFilter(domainId);
    setActiveSection('portal-audit');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Update hash / state on scroll interaction
  useEffect(() => {
    if (activeSection === 'portal-audit') return;

    const handleScroll = () => {
      const sections = ['beranda', 'tentang', 'tujuan', 'domain', 'timeline', 'tim', 'dokumen'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* Header and navbar */}
      <Header onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Container */}
      <main className="flex-grow">
        {activeSection === 'portal-audit' ? (
          <AuditPortal 
            onBackToLanding={() => handleNavigate('beranda')} 
            initialDomainId={selectedDomainFilter}
          />
        ) : (
          <div className="animate-in fade-in duration-300">
            {/* Landing page components */}
            <div id="beranda">
              <HeroSection 
                onStartAudit={() => handleStartAudit()} 
                onNavigate={handleNavigate} 
              />
            </div>
            
            <div id="tentang">
              <AboutSection />
            </div>

            <div id="tujuan">
              <GoalsSection />
            </div>

            <div id="domain">
              <DomainsSection onStartAudit={handleStartAudit} />
            </div>

            <div id="timeline">
              <TimelineSection />
            </div>

            <StatsSection />

            <div id="tim">
              <TeamSection />
            </div>

            <div id="dokumen">
              <DocumentsSection onStartAudit={() => handleStartAudit()} />
            </div>
          </div>
        )}
      </main>

      {/* Footer controls */}
      {activeSection !== 'portal-audit' && (
        <Footer onNavigate={handleNavigate} />
      )}
    </div>
  );
}
