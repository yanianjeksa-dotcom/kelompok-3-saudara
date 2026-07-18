import React, { useState, useEffect } from 'react';
import { DOMAINS, INDICATORS, AUDITORS } from '../data/auditData';
import { Indicator, AssessmentState, IndicatorAssessment, Domain, MockFile } from '../types';
import { 
  ShieldCheck, AlertCircle, Search, Filter, CheckSquare, Square, 
  Upload, Trash2, FileText, CheckCircle2, RefreshCw, ChevronDown, 
  ChevronUp, Printer, ArrowLeft, ArrowRight, Award, Save, Info, Sparkles
} from 'lucide-react';

interface AuditPortalProps {
  onBackToLanding: () => void;
  initialDomainId?: number;
}

const LOCAL_STORAGE_KEY = 'portal_audit_ti_jambi_state_v1';

export default function AuditPortal({ onBackToLanding, initialDomainId }: AuditPortalProps) {
  // Initialize state from local storage or default
  const [assessment, setAssessment] = useState<AssessmentState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved assessment state', e);
      }
    }
    
    // Default empty state
    const defaultState: AssessmentState = {};
    INDICATORS.forEach((ind) => {
      defaultState[ind.id] = {
        level1Met: false,
        level2Met: false,
        level3Met: false,
        notes: '',
        files: []
      };
    });
    return defaultState;
  });

  // Save state to local storage on modification
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(assessment));
  }, [assessment]);

  // View state
  const [selectedDomainId, setSelectedDomainId] = useState<number | 'all'>(initialDomainId || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'compliant' | 'partial' | 'unstarted'>('all');
  const [expandedIndicatorId, setExpandedIndicatorId] = useState<number | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [activeTab, setActiveTab] = useState<'checklist' | 'dashboard'>('checklist');

  const handlePrint = () => {
    window.print();
  };

  // Interactive mock file upload
  const [draggingId, setDraggingId] = useState<number | null>(null);

  // Compute stats
  const totalIndicators = INDICATORS.length;
  let totalLevel1 = 0;
  let totalLevel2 = 0;
  let totalLevel3 = 0;
  let pointsEarned = 0;

  // Track progress per domain
  const domainStats = DOMAINS.map((dom) => {
    const domIndicators = INDICATORS.filter(ind => ind.domainId === dom.id);
    let domPointsEarned = 0;
    let domLevel1 = 0;
    let domLevel2 = 0;
    let domLevel3 = 0;

    domIndicators.forEach((ind) => {
      const state = assessment[ind.id] || { level1Met: false, level2Met: false, level3Met: false };
      if (state.level1Met) {
        domPointsEarned += 1;
        domLevel1 += 1;
      }
      if (state.level2Met) {
        domPointsEarned += 1;
        domLevel2 += 1;
      }
      if (state.level3Met) {
        domPointsEarned += 1;
        domLevel3 += 1;
      }
    });

    const maxDomPoints = domIndicators.length * 3;
    const compliancePct = maxDomPoints > 0 ? (domPointsEarned / maxDomPoints) * 100 : 0;
    const maturityLevel = domIndicators.length > 0 ? (domPointsEarned / domIndicators.length) : 0;

    // Accumulate total metrics
    totalLevel1 += domLevel1;
    totalLevel2 += domLevel2;
    totalLevel3 += domLevel3;
    pointsEarned += domPointsEarned;

    return {
      domainId: dom.id,
      name: dom.name,
      shortName: dom.shortName,
      color: dom.color,
      pointsEarned: domPointsEarned,
      maxPoints: maxDomPoints,
      compliancePct: Math.round(compliancePct),
      maturityLevel: parseFloat(maturityLevel.toFixed(2)),
      level1Count: domLevel1,
      level2Count: domLevel2,
      level3Count: domLevel3,
      totalCount: domIndicators.length
    };
  });

  const totalMaxPoints = totalIndicators * 3;
  const overallCompliancePct = Math.round((pointsEarned / totalMaxPoints) * 100);
  const overallMaturityLevel = parseFloat((pointsEarned / totalIndicators).toFixed(2));

  // Determine maturity category
  const getMaturityCategory = (score: number) => {
    if (score >= 2.6) return { label: 'OPTIMAL (LEVEL 3)', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' };
    if (score >= 1.6) return { label: 'TERDEFINISI (LEVEL 2)', color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' };
    if (score >= 0.6) return { label: 'TERSTRUKTUR (LEVEL 1)', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
    return { label: 'BELUM TERSTRUKTUR', color: 'text-rose-400 bg-rose-500/10 border-rose-500/30' };
  };

  const maturityCategory = getMaturityCategory(overallMaturityLevel);

  // Toggle checklist levels
  const toggleLevel = (id: number, level: 1 | 2 | 3) => {
    setAssessment(prev => {
      const current = prev[id] || { level1Met: false, level2Met: false, level3Met: false, notes: '', files: [] };
      const key = level === 1 ? 'level1Met' : level === 2 ? 'level2Met' : 'level3Met';
      
      // Strict rule of cumulative evidence:
      // Can't have Level 2 without Level 1, can't have Level 3 without Level 2
      let nextState = { ...current, [key]: !current[key] };
      
      if (level === 1 && !nextState.level1Met) {
        // If unchecking Level 1, also uncheck Level 2 & 3
        nextState.level2Met = false;
        nextState.level3Met = false;
      } else if (level === 2) {
        if (nextState.level2Met) {
          // If checking Level 2, force Level 1
          nextState.level1Met = true;
        } else {
          // If unchecking Level 2, force uncheck Level 3
          nextState.level3Met = false;
        }
      } else if (level === 3 && nextState.level3Met) {
        // If checking Level 3, force Level 1 & 2
        nextState.level1Met = true;
        nextState.level2Met = true;
      }

      return { ...prev, [id]: nextState };
    });
  };

  // Update auditor notes
  const updateNotes = (id: number, text: string) => {
    setAssessment(prev => {
      const current = prev[id] || { level1Met: false, level2Met: false, level3Met: false, notes: '', files: [] };
      return {
        ...prev,
        [id]: { ...current, notes: text }
      };
    });
  };

  // Simulate upload file
  const handleFileUpload = (id: number, fileName: string, sizeBytes: number) => {
    setAssessment(prev => {
      const current = prev[id] || { level1Met: false, level2Met: false, level3Met: false, notes: '', files: [] };
      const newFile: MockFile = {
        name: fileName,
        size: sizeBytes,
        uploadedAt: new Date().toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };
      return {
        ...prev,
        [id]: { ...current, files: [...current.files, newFile] }
      };
    });
  };

  // Remove uploaded file
  const removeFile = (indicatorId: number, fileIdx: number) => {
    setAssessment(prev => {
      const current = prev[indicatorId];
      if (!current) return prev;
      const nextFiles = [...current.files];
      nextFiles.splice(fileIdx, 1);
      return {
        ...prev,
        [indicatorId]: { ...current, files: nextFiles }
      };
    });
  };

  // Reset audit state with confirmation
  const resetAudit = () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus semua kemajuan audit dan mengatur ulang skor ke 0%?')) {
      const resetState: AssessmentState = {};
      INDICATORS.forEach((ind) => {
        resetState[ind.id] = {
          level1Met: false,
          level2Met: false,
          level3Met: false,
          notes: '',
          files: []
        };
      });
      setAssessment(resetState);
      setExpandedIndicatorId(null);
    }
  };

  // Mock auto-complete for demonstration/testing
  const autoSimulateAudit = () => {
    if (window.confirm('Simulasikan penilaian audit terisi otomatis (~80% pemenuhan bukti)?')) {
      const simState: AssessmentState = {};
      INDICATORS.forEach((ind) => {
        // Generate pseudo-random realistic metrics (highly compliant, some partials)
        const rand = Math.random();
        let l1 = false;
        let l2 = false;
        let l3 = false;
        let note = '';
        let mockFiles: MockFile[] = [];

        if (rand > 0.1) {
          l1 = true;
          mockFiles.push({ name: `notulen_rapat_ind_${ind.id}.pdf`, size: 1024 * 350, uploadedAt: '18/07/2026' });
        }
        if (rand > 0.3 && l1) {
          l2 = true;
          mockFiles.push({ name: `sop_keputusan_dinas_${ind.id}.pdf`, size: 1024 * 820, uploadedAt: '18/07/2026' });
        }
        if (rand > 0.55 && l2) {
          l3 = true;
          mockFiles.push({ name: `log_implementasi_aktual_${ind.id}.zip`, size: 1024 * 4500, uploadedAt: '18/07/2026' });
          note = 'Pemenuhan bukti level 1, 2, dan 3 telah terverifikasi secara lengkap dan sahih dalam pemeriksaan fisik.';
        } else if (l1 || l2) {
          note = 'Terdapat draf kebijakan awal, namun bukti log implementasi belum diarsipkan secara berkala.';
        } else {
          note = 'Belum memiliki koordinasi formal ataupun dokumen regulasi yang mengatur sasaran indikator ini.';
        }

        simState[ind.id] = {
          level1Met: l1,
          level2Met: l2,
          level3Met: l3,
          notes: note,
          files: mockFiles
        };
      });
      setAssessment(simState);
    }
  };

  // Filter indicators
  const filteredIndicators = INDICATORS.filter((ind) => {
    // Domain match
    if (selectedDomainId !== 'all' && ind.domainId !== selectedDomainId) return false;
    
    // Text search match
    if (searchQuery) {
      const term = searchQuery.toLowerCase();
      const inText = ind.text.toLowerCase().includes(term);
      const inB1 = ind.bukti1.toLowerCase().includes(term);
      const inB2 = ind.bukti2.toLowerCase().includes(term);
      const inB3 = ind.bukti3.toLowerCase().includes(term);
      if (!inText && !inB1 && !inB2 && !inB3) return false;
    }

    // Status filter match
    const state = assessment[ind.id];
    const metCount = (state?.level1Met ? 1 : 0) + (state?.level2Met ? 1 : 0) + (state?.level3Met ? 1 : 0);
    
    if (filterType === 'compliant' && metCount !== 3) return false;
    if (filterType === 'partial' && (metCount === 0 || metCount === 3)) return false;
    if (filterType === 'unstarted' && metCount !== 0) return false;

    return true;
  });

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 flex flex-col" id="portal-audit-container">
      
      {/* Top action bar */}
      <div className="bg-slate-900 border-b border-slate-800 py-4 px-6 sticky top-20 z-40 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onBackToLanding}
            className="p-2 bg-slate-950 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
            id="btn-portal-back"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h2 className="font-sans font-black text-base text-white tracking-tight">Lembar Kerja & Assessment Interaktif</h2>
            <p className="font-sans text-[11px] text-slate-400">Inspektorat Daerah Provinsi Jambi - Dinas PUPR 2026</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Simulation Tools */}
          <button
            onClick={autoSimulateAudit}
            className="px-3.5 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 text-xs font-mono font-bold rounded-lg transition-colors flex items-center space-x-1 cursor-pointer"
            title="Isi otomatis 80% bukti"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Simulasi Cepat</span>
          </button>

          <button
            onClick={resetAudit}
            className="px-3.5 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-mono font-bold rounded-lg transition-colors flex items-center space-x-1 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Hapus Semua</span>
          </button>

          <button
            onClick={() => setShowReport(true)}
            className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 text-xs font-mono font-black rounded-lg shadow-md hover:shadow-amber-500/20 hover:scale-103 active:scale-97 transition-all flex items-center space-x-1.5 cursor-pointer"
            id="btn-generate-report"
          >
            <Printer className="h-4 w-4" />
            <span>Cetak LHA Jambi</span>
          </button>
        </div>
      </div>

      {/* PORTAL INNER MAIN LAYOUT */}
      {!showReport ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          
          {/* LEFT 4 COLS: GENERAL METRICS & RADIAL GAUGE & DOMAIN SCORES */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Overall Maturity Card */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden" id="overall-maturity-card">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-wider text-slate-400 font-extrabold uppercase">OVERALL COMPLIANCE</span>
                <span className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border ${maturityCategory.color}`}>
                  {maturityCategory.label}
                </span>
              </div>

              <div className="flex items-center space-x-6">
                {/* SVG Gauge wheel */}
                <div className="relative h-24 w-24 shrink-0 flex items-center justify-center">
                  <svg className="absolute inset-0 h-full w-full transform -rotate-90">
                    {/* Background circle */}
                    <circle cx="48" cy="48" r="42" stroke="rgba(30, 41, 59, 0.8)" strokeWidth="8" fill="transparent" />
                    {/* Compliance arc */}
                    <circle 
                      cx="48" 
                      cy="48" 
                      r="42" 
                      stroke="#F59E0B" 
                      strokeWidth="8" 
                      fill="transparent" 
                      strokeDasharray={2 * Math.PI * 42}
                      strokeDashoffset={2 * Math.PI * 42 * (1 - overallCompliancePct / 100)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="text-center">
                    <span className="font-sans font-black text-2xl text-white">{overallCompliancePct}%</span>
                    <p className="text-[9px] font-mono text-slate-500 tracking-wider">MATURITY</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[10px] font-mono text-slate-400">Skor Indeks Rata-rata</p>
                  <p className="font-sans font-black text-3xl text-amber-400">{overallMaturityLevel} <span className="text-xs text-slate-500 font-normal">/ 3.0</span></p>
                  <p className="font-sans text-[11px] text-slate-500 leading-tight">
                    {pointsEarned} dari total {totalMaxPoints} kriteria bukti fisik terpenuhi.
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Tabs (LEMBUG WORKSPACE OR COMPLIANCE CHART) */}
            <div className="bg-slate-900 p-1.5 rounded-xl border border-slate-800 flex items-center space-x-2">
              <button
                onClick={() => setActiveTab('checklist')}
                className={`flex-1 py-2 text-xs font-mono font-bold rounded-lg transition-all ${
                  activeTab === 'checklist' 
                    ? 'bg-slate-950 text-amber-400 border border-slate-800 shadow-inner' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                1. Lembar Kerja
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex-1 py-2 text-xs font-mono font-bold rounded-lg transition-all ${
                  activeTab === 'dashboard' 
                    ? 'bg-slate-950 text-amber-400 border border-slate-800 shadow-inner' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                2. Grafik Kepatuhan
              </button>
            </div>

            {/* Domain Kepatuhan List (Interactive selector) */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <h3 className="font-sans font-bold text-sm text-white">Ringkasan Domain</h3>
                <span className="text-[9px] font-mono text-slate-500">Maturity Scale 0-3.0</span>
              </div>

              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
                
                {/* "ALL" domain selector */}
                <button
                  onClick={() => setSelectedDomainId('all')}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all duration-150 ${
                    selectedDomainId === 'all'
                      ? 'bg-amber-500/10 border-amber-500/20 text-white'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="space-y-1">
                    <p className="font-sans font-bold text-xs">Semua Domain Evaluasi</p>
                    <p className="text-[10px] font-mono text-slate-400">{totalIndicators} Indikator Total</p>
                  </div>
                  <div className="text-right">
                    <p className="font-sans font-extrabold text-xs text-amber-400">{overallCompliancePct}%</p>
                    <p className="text-[9px] font-mono text-slate-500">Avg: {overallMaturityLevel}</p>
                  </div>
                </button>

                {domainStats.map((dom) => {
                  const isSelected = selectedDomainId === dom.domainId;
                  
                  const borderColors: { [key: string]: string } = {
                    emerald: 'border-emerald-500/20 hover:border-emerald-500/30 text-emerald-400',
                    blue: 'border-blue-500/20 hover:border-blue-500/30 text-blue-400',
                    indigo: 'border-indigo-500/20 hover:border-indigo-500/30 text-indigo-400',
                    rose: 'border-rose-500/20 hover:border-rose-500/30 text-rose-400',
                    amber: 'border-amber-500/20 hover:border-amber-500/30 text-amber-400',
                    violet: 'border-violet-500/20 hover:border-violet-500/30 text-violet-400',
                  };

                  const progressColors: { [key: string]: string } = {
                    emerald: 'bg-emerald-500',
                    blue: 'bg-blue-500',
                    indigo: 'bg-indigo-500',
                    rose: 'bg-rose-500',
                    amber: 'bg-amber-500',
                    violet: 'bg-violet-500',
                  };

                  return (
                    <button
                      key={dom.domainId}
                      onClick={() => setSelectedDomainId(dom.domainId)}
                      className={`w-full p-3.5 rounded-xl border text-left flex flex-col justify-between space-y-2 transition-all duration-150 ${
                        isSelected
                          ? `bg-slate-950 shadow-inner ${borderColors[dom.color] || 'border-amber-500'}`
                          : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <div className="flex justify-between items-start w-full">
                        <div className="max-w-[70%]">
                          <p className="font-sans font-black text-xs leading-tight text-white group-hover:text-amber-400 truncate">
                            {dom.shortName}
                          </p>
                          <p className="text-[9px] font-mono text-slate-500">Domain 0{dom.domainId} • {dom.totalCount} Indikator</p>
                        </div>
                        <div className="text-right">
                          <p className="font-sans font-black text-xs text-white">{dom.compliancePct}%</p>
                          <p className="text-[9px] font-mono text-slate-400">Maturity: {dom.maturityLevel}</p>
                        </div>
                      </div>

                      {/* Custom visual mini-progress bar */}
                      <div className="w-full bg-slate-850 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${progressColors[dom.color] || 'bg-amber-500'}`}
                          style={{ width: `${dom.compliancePct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT 8 COLS: WORKSPACE AREA */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 1. LEMBAR KERJA TABS WORKSPACE */}
            {activeTab === 'checklist' && (
              <div className="space-y-6">
                
                {/* Search & Filter Header Row */}
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                  {/* Search bar */}
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Cari indikator atau kata kunci bukti..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none rounded-xl text-xs font-sans placeholder-slate-500 text-white"
                    />
                  </div>

                  {/* Filter choices */}
                  <div className="flex flex-wrap items-center gap-2">
                    <Filter className="h-3.5 w-3.5 text-slate-500 mr-1 hidden sm:block" />
                    
                    {[
                      { id: 'all', label: 'Semua Status' },
                      { id: 'compliant', label: 'Lengkap (L3)' },
                      { id: 'partial', label: 'Parsial (L1-2)' },
                      { id: 'unstarted', label: 'Belum Mulai' }
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        onClick={() => setFilterType(btn.id as any)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold transition-all ${
                          filterType === btn.id
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-950 border border-slate-850 hover:border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Displaying indicators list */}
                <div className="space-y-4">
                  
                  {filteredIndicators.length === 0 ? (
                    <div className="bg-slate-900 border border-slate-800 p-12 text-center rounded-2xl flex flex-col items-center space-y-3">
                      <AlertCircle className="h-8 w-8 text-amber-500" />
                      <div>
                        <p className="font-sans font-bold text-sm text-white">Indikator tidak ditemukan</p>
                        <p className="font-sans text-xs text-slate-500 mt-1">Coba sesuaikan kata kunci pencarian atau bersihkan filter status.</p>
                      </div>
                      {searchQuery || filterType !== 'all' ? (
                        <button
                          onClick={() => { setSearchQuery(''); setFilterType('all'); }}
                          className="mt-2 py-1.5 px-3 bg-slate-950 hover:bg-slate-800 rounded-lg text-xs font-mono font-bold text-amber-500 border border-slate-800"
                        >
                          Atur Ulang Pencarian
                        </button>
                      ) : null}
                    </div>
                  ) : (
                    filteredIndicators.map((ind) => {
                      const isExpanded = expandedIndicatorId === ind.id;
                      const state = assessment[ind.id] || { level1Met: false, level2Met: false, level3Met: false, notes: '', files: [] };
                      const metCount = (state.level1Met ? 1 : 0) + (state.level2Met ? 1 : 0) + (state.level3Met ? 1 : 0);
                      const domain = DOMAINS.find(d => d.id === ind.domainId) as Domain;

                      return (
                        <div
                          key={ind.id}
                          className={`bg-slate-900 border transition-all rounded-2xl overflow-hidden ${
                            isExpanded ? 'border-amber-500/40 ring-1 ring-amber-500/10' : 'border-slate-800/80 hover:border-slate-750'
                          }`}
                          id={`indicator-workspace-item-${ind.id}`}
                        >
                          
                          {/* Row Header (Always visible) */}
                          <div
                            onClick={() => setExpandedIndicatorId(isExpanded ? null : ind.id)}
                            className="p-5 flex items-start justify-between gap-4 cursor-pointer select-none"
                          >
                            <div className="flex items-start space-x-3.5 flex-1">
                              {/* Indicator Number Badge */}
                              <span className="font-mono text-xs font-bold text-slate-500 bg-slate-950 border border-slate-850 px-2.5 py-1 rounded shrink-0">
                                {ind.id}
                              </span>
                              
                              <div className="space-y-1 text-left">
                                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-bold bg-${domain.color}-500/10 text-${domain.color}-400 border border-${domain.color}-500/20`}>
                                  {domain.shortName}
                                </span>
                                <h4 className="font-sans font-bold text-sm text-white pr-4 leading-relaxed">
                                  {ind.text}
                                </h4>
                              </div>
                            </div>

                            {/* Score & Expand Indicator */}
                            <div className="flex items-center space-x-4 shrink-0">
                              <div className="text-right">
                                <p className="font-sans font-black text-sm text-amber-400">{metCount} <span className="text-xs text-slate-500 font-normal">/ 3 Bukti</span></p>
                                <span className="text-[9px] font-mono text-slate-500">
                                  {metCount === 3 ? 'LENGKAP' : metCount === 0 ? 'BELUM MULAI' : 'PARSIAL'}
                                </span>
                              </div>
                              {isExpanded ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
                            </div>
                          </div>

                          {/* Expanded assessment card details */}
                          {isExpanded && (
                            <div className="px-5 pb-6 border-t border-slate-850 bg-slate-900/40 pt-5 space-y-6">
                              
                              {/* Evidence level checklist checkboxes */}
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                
                                {/* Level 1 */}
                                <div 
                                  onClick={() => toggleLevel(ind.id, 1)}
                                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-start space-x-3 select-none ${
                                    state.level1Met 
                                      ? 'bg-emerald-500/5 border-emerald-500/20 text-slate-100' 
                                      : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800'
                                  }`}
                                >
                                  {state.level1Met ? (
                                    <CheckSquare className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                                  ) : (
                                    <Square className="h-5 w-5 text-slate-600 shrink-0 mt-0.5" />
                                  )}
                                  <div>
                                    <p className="font-sans font-extrabold text-xs text-white">Bukti Level 1</p>
                                    <p className="text-[9px] font-mono text-amber-500 font-semibold uppercase tracking-wider mt-0.5">NOTULEN / UNDANGAN RAPAT</p>
                                    <p className="text-[11px] font-sans text-slate-400 mt-1.5 leading-snug">{ind.bukti1}</p>
                                  </div>
                                </div>

                                {/* Level 2 */}
                                <div 
                                  onClick={() => toggleLevel(ind.id, 2)}
                                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-start space-x-3 select-none ${
                                    state.level2Met 
                                      ? 'bg-emerald-500/5 border-emerald-500/20 text-slate-100' 
                                      : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800'
                                  }`}
                                >
                                  {state.level2Met ? (
                                    <CheckSquare className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                                  ) : (
                                    <Square className="h-5 w-5 text-slate-600 shrink-0 mt-0.5" />
                                  )}
                                  <div>
                                    <p className="font-sans font-extrabold text-xs text-white">Bukti Level 2</p>
                                    <p className="text-[9px] font-mono text-amber-500 font-semibold uppercase tracking-wider mt-0.5">KEBIJAKAN / SK TIM RESMI</p>
                                    <p className="text-[11px] font-sans text-slate-400 mt-1.5 leading-snug">{ind.bukti2}</p>
                                  </div>
                                </div>

                                {/* Level 3 */}
                                <div 
                                  onClick={() => toggleLevel(ind.id, 3)}
                                  className={`p-4 rounded-xl border text-left cursor-pointer transition-all flex items-start space-x-3 select-none ${
                                    state.level3Met 
                                      ? 'bg-emerald-500/5 border-emerald-500/20 text-slate-100' 
                                      : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800'
                                  }`}
                                >
                                  {state.level3Met ? (
                                    <CheckSquare className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                                  ) : (
                                    <Square className="h-5 w-5 text-slate-600 shrink-0 mt-0.5" />
                                  )}
                                  <div>
                                    <p className="font-sans font-extrabold text-xs text-white">Bukti Level 3</p>
                                    <p className="text-[9px] font-mono text-amber-500 font-semibold uppercase tracking-wider mt-0.5">LOG SYSTEM / DOK. PELAKSANAAN</p>
                                    <p className="text-[11px] font-sans text-slate-400 mt-1.5 leading-snug">{ind.bukti3}</p>
                                  </div>
                                </div>

                              </div>

                              {/* Findings Notes & Interactive Evidence Upload */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                                
                                {/* Auditor Notes */}
                                <div className="space-y-2 text-left">
                                  <label className="text-[10px] font-mono tracking-wider font-extrabold text-slate-400 uppercase">
                                    Catatan Temuan / Rekomendasi Auditor
                                  </label>
                                  <textarea
                                    value={state.notes}
                                    onChange={(e) => updateNotes(ind.id, e.target.value)}
                                    placeholder="Tulis ringkasan temuan pemeriksaan fisik, kendala, atau rekomendasi spesifik untuk Dinas PUPR..."
                                    className="w-full h-28 p-3 bg-slate-950 border border-slate-850 focus:border-amber-500 focus:outline-none rounded-xl text-xs font-sans text-white placeholder-slate-600 resize-none leading-relaxed"
                                  />
                                </div>

                                {/* Mock File Upload Box */}
                                <div className="space-y-2 text-left">
                                  <label className="text-[10px] font-mono tracking-wider font-extrabold text-slate-400 uppercase">
                                    Unggah Berkas Bukti (SOP / Notulen / Log)
                                  </label>
                                  
                                  <div
                                    onDragOver={(e) => { e.preventDefault(); setDraggingId(ind.id); }}
                                    onDragLeave={() => setDraggingId(null)}
                                    onDrop={(e) => {
                                      e.preventDefault();
                                      setDraggingId(null);
                                      if (e.dataTransfer.files.length > 0) {
                                        const file = e.dataTransfer.files[0];
                                        handleFileUpload(ind.id, file.name, file.size);
                                      }
                                    }}
                                    onClick={() => {
                                      // Click triggers mock file upload
                                      const files = [
                                        `notulen_rapat_koordinasi_ind_${ind.id}.pdf`,
                                        `sop_sk_kepala_dinas_${ind.id}.pdf`,
                                        `screenshoot_monitoring_server_ind_${ind.id}.png`,
                                        `log_backup_database_terakhir_${ind.id}.csv`
                                      ];
                                      const chosen = files[Math.floor(Math.random() * files.length)];
                                      const size = Math.floor(Math.random() * 4 * 1024 * 1024) + 200 * 1024;
                                      handleFileUpload(ind.id, chosen, size);
                                    }}
                                    className={`h-28 rounded-xl border border-dashed flex flex-col items-center justify-center p-4 cursor-pointer transition-all text-center select-none ${
                                      draggingId === ind.id
                                        ? 'border-amber-400 bg-amber-500/10'
                                        : 'border-slate-800 bg-slate-950 hover:bg-slate-900 hover:border-slate-700'
                                    }`}
                                  >
                                    <Upload className="h-6 w-6 text-slate-500 mb-1" />
                                    <p className="text-[11px] font-sans font-bold text-slate-300">Tarik Berkas Ke Sini / Klik Untuk Memilih</p>
                                    <p className="text-[9px] font-mono text-slate-600 mt-0.5">Maks. Ukuran: 10MB (PDF, PNG, ZIP, CSV)</p>
                                  </div>

                                  {/* List of uploaded files */}
                                  {state.files && state.files.length > 0 && (
                                    <div className="space-y-1.5 max-h-20 overflow-y-auto pr-1">
                                      {state.files.map((file, fIdx) => (
                                        <div key={fIdx} className="bg-slate-950 border border-slate-850 px-2.5 py-1 rounded-lg flex items-center justify-between text-[11px]">
                                          <div className="flex items-center space-x-2 truncate">
                                            <FileText className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                                            <span className="text-slate-300 font-sans truncate">{file.name}</span>
                                            <span className="text-[9px] font-mono text-slate-600">({(file.size / (1024 * 1024)).toFixed(2)} MB)</span>
                                          </div>
                                          <button
                                            onClick={(e) => { e.stopPropagation(); removeFile(ind.id, fIdx); }}
                                            className="p-1 hover:text-rose-500 text-slate-500 transition-colors"
                                            title="Hapus berkas"
                                          >
                                            <Trash2 className="h-3 w-3" />
                                          </button>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>

                              </div>

                            </div>
                          )}

                        </div>
                      );
                    })
                  )}

                </div>

              </div>
            )}

            {/* 2. COMPLIANCE CHART DASHBOARD VIEW */}
            {activeTab === 'dashboard' && (
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-8" id="compliance-charts-container">
                
                <div className="text-left space-y-1">
                  <h3 className="font-sans font-black text-lg text-white">Visualisasi Radar Kepatuhan Jambi</h3>
                  <p className="font-sans text-xs text-slate-400">Analisis sebaran skor kepatuhan dan tingkat kematangan (maturity score) di tiap domain.</p>
                </div>

                {/* Styled custom bar charts using native SVGs */}
                <div className="space-y-6">
                  {domainStats.map((dom) => {
                    
                    const barColors: { [key: string]: string } = {
                      emerald: 'fill-emerald-400',
                      blue: 'fill-blue-400',
                      indigo: 'fill-indigo-400',
                      rose: 'fill-rose-400',
                      amber: 'fill-amber-400',
                      violet: 'fill-violet-400',
                    };

                    const strokeColors: { [key: string]: string } = {
                      emerald: '#10B981',
                      blue: '#3B82F6',
                      indigo: '#6366F1',
                      rose: '#F43F5E',
                      amber: '#F59E0B',
                      violet: '#8B5CF6',
                    };

                    return (
                      <div key={dom.domainId} className="space-y-2 text-left">
                        <div className="flex items-center justify-between text-xs font-sans">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono font-bold text-slate-500">DOM 0{dom.domainId}</span>
                            <span className="font-bold text-white truncate max-w-sm">{dom.name}</span>
                          </div>
                          <div className="font-mono text-slate-400">
                            Maturity Level: <span className="font-bold text-amber-400">{dom.maturityLevel}</span> / 3.0
                          </div>
                        </div>

                        {/* Interactive SVG Bar Chart block */}
                        <div className="relative bg-slate-950 p-4 rounded-xl border border-slate-850">
                          <svg className="w-full h-10 overflow-visible" viewBox="0 0 100 10" preserveAspectRatio="none">
                            {/* Gridlines */}
                            <line x1="33.3" y1="0" x2="33.3" y2="10" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="1 1" />
                            <line x1="66.6" y1="0" x2="66.6" y2="10" stroke="#1E293B" strokeWidth="0.5" strokeDasharray="1 1" />
                            
                            {/* Total background gauge bar */}
                            <rect x="0" y="2" width="100" height="6" rx="3" fill="#0F172A" />
                            
                            {/* Fulfilled indicator level 1 fill */}
                            <rect 
                              x="0" 
                              y="2.5" 
                              width={dom.compliancePct} 
                              height="5" 
                              rx="2.5" 
                              className={barColors[dom.color] || 'fill-amber-500'} 
                              style={{ transition: 'all 1s ease-out' }}
                            />
                          </svg>

                          {/* Level indicator anchors */}
                          <div className="flex items-center justify-between mt-2 text-[9px] font-mono text-slate-500">
                            <span>Mulai (L0)</span>
                            <span>Level 1: Notulen (30%)</span>
                            <span>Level 2: SOP (70%)</span>
                            <span>Level 3: Implementasi (100%)</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Score Summary Indicator Callout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-slate-800">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left">
                    <p className="font-mono text-[10px] text-slate-500">TOTAL BUKTI LEVEL 1 MET</p>
                    <p className="font-sans font-black text-xl text-emerald-400 mt-1">{totalLevel1} / 45</p>
                    <p className="text-[10px] text-slate-500">Notulen & rapat koordinasi awal</p>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left">
                    <p className="font-mono text-[10px] text-slate-500">TOTAL BUKTI LEVEL 2 MET</p>
                    <p className="font-sans font-black text-xl text-blue-400 mt-1">{totalLevel2} / 45</p>
                    <p className="text-[10px] text-slate-500">SK Tim & Kebijakan Dinas sah</p>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 text-left">
                    <p className="font-mono text-[10px] text-slate-500">TOTAL BUKTI LEVEL 3 MET</p>
                    <p className="font-sans font-black text-xl text-rose-400 mt-1">{totalLevel3} / 45</p>
                    <p className="text-[10px] text-slate-500">Log sistem & realisasi aktual</p>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>
      ) : (
        /* DYNAMIC PRINTABLE LAPORAN HASIL AUDIT (LHA) VIEW */
        <div className="max-w-4xl mx-auto px-4 py-8 flex-1 w-full" id="laporan-hasil-audit-view">
          
          {/* Top Return navigation */}
          <div className="mb-6 flex justify-between items-center bg-slate-900 p-4 rounded-xl border border-slate-800 print:hidden">
            <button
              onClick={() => setShowReport(false)}
              className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 font-sans text-xs font-bold rounded-lg transition-colors flex items-center space-x-2 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali Ke Lembar Kerja</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-sans text-xs font-black rounded-lg transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Cetak Laporan Resmi</span>
            </button>
          </div>

          {/* LHA Paper mimic sheet */}
          <div className="bg-white text-slate-900 p-12 sm:p-16 rounded-2xl shadow-2xl border border-slate-200 select-text font-serif leading-relaxed text-sm">
            
            {/* 1. KOP SURAT (Letterhead) */}
            <div className="flex flex-col items-center text-center border-b-[3px] border-double border-slate-950 pb-4 mb-8">
              <span className="text-3xl mb-2">🇮🇩</span>
              <h1 className="font-sans font-bold text-sm tracking-wider text-slate-950 uppercase">REPUBLIK INDONESIA</h1>
              <h2 className="font-sans font-black text-lg tracking-tight text-slate-950 uppercase">INSPEKTORAT DAERAH PROVINSI JAMBI</h2>
              <p className="text-[10px] font-sans text-slate-500 uppercase mt-0.5">Jalan Jenderal Ahmad Yani No. 1, Telanaipura, Jambi | Telp: (0741) 60012</p>
            </div>

            {/* Title */}
            <div className="text-center space-y-1 mb-8">
              <h3 className="font-serif font-black text-base tracking-widest uppercase underline">LAPORAN HASIL AUDIT (LHA) TEKNOLOGI INFORMASI</h3>
              <p className="text-xs font-sans font-semibold text-slate-700">NOMOR : 01/LHA-IT/ITDA-PROV.JBI/VI/2026</p>
              <p className="text-xs font-sans text-slate-500">TENTANG: KEPATUHAN TATA KELOLA TI & JARINGAN DINAS PUPR PROVINSI JAMBI</p>
            </div>

            {/* Sections */}
            <div className="space-y-6 text-justify">
              
              {/* Ringkasan Eksekutif */}
              <div className="space-y-1.5">
                <h4 className="font-sans font-black text-xs tracking-wider text-slate-950 uppercase border-b border-slate-900 pb-0.5">I. RINGKASAN EKSEKUTIF</h4>
                <p className="text-xs indent-8">
                  Berdasarkan Surat Tugas Inspektur Daerah Provinsi Jambi Nomor 01/ST-IT/ITDA-PROV.JBI/VI/2026, Tim Auditor Inspektorat Jambi telah selesai melaksanakan kegiatan evaluasi kepatuhan pada Dinas Pekerjaan Umum dan Penataan Ruang (PUPR) Provinsi Jambi mulai tanggal 03 Juni 2026 sampai dengan 08 Juni 2026.
                </p>
                <p className="text-xs indent-8">
                  Hasil pengujian fisik, pemeriksaan log, wawancara, serta kelengkapan dokumen resmi terhadap <strong>45 Indikator Penilaian Kunci</strong> menunjukkan bahwa Dinas PUPR Provinsi Jambi memperoleh skor rata-rata kematangan tata kelola sebesar <strong className="text-slate-950">{overallMaturityLevel} dari skala 3.00</strong> dengan tingkat persentase pemenuhan kriteria bukti fisik sebesar <strong className="text-slate-950">{overallCompliancePct}%</strong>.
                </p>
              </div>

              {/* Rincian Skor per Domain */}
              <div className="space-y-2 pt-2">
                <h4 className="font-sans font-black text-xs tracking-wider text-slate-950 uppercase border-b border-slate-900 pb-0.5">II. DETAIL MATURITY LEVEL PER DOMAIN PENILAIAN</h4>
                
                <table className="w-full text-xs text-left border-collapse border border-slate-400 mt-2">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-400 p-2.5 text-center font-bold">No</th>
                      <th className="border border-slate-400 p-2.5 font-bold">Domain Pengawasan</th>
                      <th className="border border-slate-400 p-2.5 text-center font-bold">Indikator</th>
                      <th className="border border-slate-400 p-2.5 text-center font-bold">Maturity Score</th>
                      <th className="border border-slate-400 p-2.5 text-center font-bold">Kepatuhan (%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {domainStats.map((dom) => (
                      <tr key={dom.domainId}>
                        <td className="border border-slate-400 p-2 text-center">0{dom.domainId}</td>
                        <td className="border border-slate-400 p-2 font-sans font-semibold">{dom.name}</td>
                        <td className="border border-slate-400 p-2 text-center">{dom.totalCount}</td>
                        <td className="border border-slate-400 p-2 text-center font-bold">{dom.maturityLevel}</td>
                        <td className="border border-slate-400 p-2 text-center font-bold">{dom.compliancePct}%</td>
                      </tr>
                    ))}
                    <tr className="bg-slate-50 font-bold">
                      <td colSpan={3} className="border border-slate-400 p-2 text-right uppercase">Rata-rata Keseluruhan</td>
                      <td className="border border-slate-400 p-2 text-center text-amber-600 font-extrabold">{overallMaturityLevel}</td>
                      <td className="border border-slate-400 p-2 text-center text-amber-600 font-extrabold">{overallCompliancePct}%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Catatan Temuan & Rekomendasi Auditor */}
              <div className="space-y-3 pt-2">
                <h4 className="font-sans font-black text-xs tracking-wider text-slate-950 uppercase border-b border-slate-900 pb-0.5">III. TEMUAN AUDIT & REKOMENDASI SPESIFIK</h4>
                
                <div className="space-y-3">
                  {INDICATORS.some(ind => assessment[ind.id]?.notes) ? (
                    INDICATORS.filter(ind => assessment[ind.id]?.notes).map((ind, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded text-xs space-y-1">
                        <p className="font-sans font-bold text-slate-950">
                          [Indikator {ind.id}] {ind.text}
                        </p>
                        <p className="font-sans text-slate-600">
                          <strong className="text-slate-800">Temuan Auditor:</strong> {assessment[ind.id].notes}
                        </p>
                        {assessment[ind.id].files?.length > 0 && (
                          <p className="text-[10px] font-mono text-emerald-600">
                            ✓ Berkas Terlampir: {assessment[ind.id].files.map(f => f.name).join(', ')}
                          </p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500 italic">
                      Tidak ada catatan temuan atau rekomendasi khusus yang ditambahkan oleh auditor. Seluruh aspek berjalan sesuai standar minimum.
                    </p>
                  )}
                </div>
              </div>

              {/* Tanda Tangan */}
              <div className="pt-12 grid grid-cols-2 gap-12 text-xs">
                {/* Left Signature */}
                <div className="text-left space-y-1">
                  <p>Mengetahui,</p>
                  <p className="font-bold">Ketua Tim Auditor Inspektorat Jambi</p>
                  <div className="h-16" />
                  <p className="font-bold underline">Sri Muliani Nurrohmah</p>
                  <p className="font-sans">NIP. 19821015 200903 2 004</p>
                </div>

                {/* Right Signature */}
                <div className="text-right space-y-1">
                  <p>Jambi, 08 Juni 2026</p>
                  <p className="font-bold">INSPEKTUR DAERAH PROVINSI JAMBI</p>
                  <div className="h-16" />
                  <p className="font-bold underline">Dr. H. Kailani, SH, M.Hum.</p>
                  <p className="font-sans">NIP. 19680312 199403 1 002</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
