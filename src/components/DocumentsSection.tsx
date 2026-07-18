import React, { useState } from 'react';
import { FileText, FileSpreadsheet, Newspaper, Printer, Download, Eye, X, ShieldAlert } from 'lucide-react';
import { AUDITORS, DOMAINS } from '../data/auditData';

interface DocumentsSectionProps {
  onStartAudit: () => void;
}

export default function DocumentsSection({ onStartAudit }: DocumentsSectionProps) {
  const [activeDoc, setActiveDoc] = useState<string | null>(null);

  const docs = [
    {
      id: 'surat-tugas',
      title: 'Surat Tugas Inspektorat',
      no: '01/ST-IT/ITDA-PROV.JBI/VI/2026',
      desc: 'Perintah formal pelaksanaan audit TI pada Dinas PUPR Provinsi Jambi oleh Kepala Inspektur Daerah.',
      icon: Newspaper,
      badge: 'Surat Tugas Resmi',
      color: 'amber'
    },
    {
      id: 'audit-plan',
      title: 'Audit Plan & Schedule',
      no: 'AP-PUPR/PROV-JBI/2026',
      desc: 'Rencana kerja audit terperinci, timeline 6 hari, riwayat dokumen, serta pembagian peran auditor.',
      icon: FileText,
      badge: 'Program Kerja',
      color: 'blue'
    },
    {
      id: 'checklist',
      title: 'Checklist Kriteria Penilaian',
      no: 'LAMP-ST/01/2026',
      desc: 'Daftar 45 indikator pengujian teknis yang mengacu pada 3 level bukti kepatuhan.',
      icon: FileSpreadsheet,
      badge: 'Lampiran Kriteria',
      color: 'emerald'
    }
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800 text-white" id="dokumen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500">ARSIP DOKUMEN RESMI</p>
          <h2 className="font-sans font-black text-3xl sm:text-4xl mt-2 tracking-tight">
            Dokumen Acuan & Instrumen Audit
          </h2>
          <div className="h-1.5 w-24 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-slate-400 font-sans text-base leading-relaxed">
            Akses cepat ke salinan dokumen hukum formal, program kerja, dan kriteria penilaian orisinal yang melandasi pelaksanaan audit ini.
          </p>
        </div>

        {/* Document Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {docs.map((doc) => {
            const IconComponent = doc.icon;
            
            const colorClasses: { [key: string]: string } = {
              amber: 'text-amber-400 bg-amber-500/10 hover:border-amber-500/30',
              blue: 'text-blue-400 bg-blue-500/10 hover:border-blue-500/30',
              emerald: 'text-emerald-400 bg-emerald-500/10 hover:border-emerald-500/30',
            };

            return (
              <div 
                key={doc.id}
                className="bg-slate-950 border border-slate-800 p-8 rounded-2xl flex flex-col justify-between hover:border-slate-700 hover:scale-102 transition-all duration-300"
                id={`doc-card-${doc.id}`}
              >
                <div className="space-y-6">
                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest font-extrabold text-slate-500 uppercase">
                      {doc.badge}
                    </span>
                    <div className={`p-2.5 rounded-xl border border-slate-800 ${colorClasses[doc.color] || ''}`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-2">
                    <h3 className="font-sans font-black text-lg text-white">
                      {doc.title}
                    </h3>
                    <p className="text-xs font-mono text-amber-500 font-semibold uppercase">
                      {doc.no}
                    </p>
                    <p className="font-sans text-slate-400 text-xs leading-relaxed">
                      {doc.desc}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 pt-6 border-t border-slate-800/60 flex items-center space-x-3">
                  <button
                    onClick={() => setActiveDoc(doc.id)}
                    className="flex-1 py-2 px-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white text-slate-300 text-xs font-mono font-bold rounded-lg transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Lihat Salinan</span>
                  </button>
                  
                  <button
                    onClick={onStartAudit}
                    className="py-2 px-4 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-mono font-bold rounded-lg transition-all duration-150 flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <span>Gunakan</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Laporan Generator Preview Banner */}
        <div className="bg-gradient-to-r from-amber-500/10 to-yellow-500/5 p-8 rounded-2xl border border-amber-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-left max-w-2xl">
            <span className="text-[10px] font-mono tracking-widest bg-amber-500 text-slate-950 px-2 py-0.5 rounded font-extrabold uppercase">
              LAPORAN DIHASILKAN SECARA DINAMIS
            </span>
            <h3 className="font-sans font-bold text-lg text-white">Draf Laporan Hasil Audit (LHA)</h3>
            <p className="font-sans text-slate-400 text-sm leading-relaxed">
              Anda dapat mengisi checklist kepatuhan pada menu <strong className="text-amber-400">"Mulai Audit"</strong>, lalu sistem akan secara dinamis menyusun LHA resmi Provinsi Jambi lengkap dengan perhitungan skor kematangan yang siap diunduh/dicetak.
            </p>
          </div>
          <button 
            onClick={onStartAudit}
            className="px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-sans font-extrabold text-sm rounded-lg hover:shadow-lg hover:shadow-amber-500/10 transition-all cursor-pointer whitespace-nowrap"
          >
            Mulai Pengisian
          </button>
        </div>

      </div>

      {/* DOCUMENT COPY MODAL - FULL COPIES OF THE SCAN */}
      {activeDoc && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex justify-center items-start p-4 sm:p-6 lg:p-8 animate-in fade-in duration-200">
          <div className="bg-white text-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-4 relative animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="bg-slate-950 text-white px-6 py-4 flex justify-between items-center border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-amber-500" />
                <span className="font-sans font-bold text-sm tracking-wide">Pratinjau Dokumen Acuan Resmi</span>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handlePrint}
                  className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
                  title="Cetak Dokumen"
                >
                  <Printer className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setActiveDoc(null)}
                  className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Document Content Workspace (Paper mimic) */}
            <div className="p-8 sm:p-12 md:p-16 max-h-[75vh] overflow-y-auto bg-slate-50 font-sans leading-relaxed text-sm text-slate-800 shadow-inner custom-scrollbar select-text selection:bg-amber-200">
              
              {/* Kop Surat (Header) - Replica of standard Jambi official letterhead */}
              <div className="flex flex-col items-center text-center border-b-[3px] border-double border-slate-900 pb-4 mb-6">
                {/* Garuda pancasila emblem mimic */}
                <span className="text-3xl mb-2">🇮🇩</span>
                <h1 className="font-sans font-bold text-lg tracking-wider text-slate-950 uppercase">REPUBLIK INDONESIA</h1>
                <h2 className="font-sans font-black text-xl tracking-tight text-slate-950 uppercase">INSPEKTORAT DAERAH PROVINSI JAMBI</h2>
                <p className="text-[10px] font-sans text-slate-500 uppercase mt-0.5">Jalan Jenderal Ahmad Yani No. 1, Telanaipura, Jambi | Telp: (0741) 60012</p>
              </div>

              {/* SURAT TUGAS CONTENT */}
              {activeDoc === 'surat-tugas' && (
                <div className="space-y-6 font-serif max-w-2xl mx-auto text-slate-950 leading-loose">
                  <div className="text-center space-y-0.5">
                    <h3 className="font-serif font-black text-lg tracking-widest uppercase underline">SURAT TUGAS</h3>
                    <p className="text-sm font-sans font-semibold text-slate-700">NOMOR : 01/ST-IT/ITDA-PROV.JBI/VI/2026</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <span className="font-bold w-20">Dasar:</span>
                      <ol className="list-decimal pl-5 space-y-2 text-justify flex-1">
                        <li>Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah sebagaimana telah diubah beberapa kali, terakhir dengan Undang-Undang Nomor 6 Tahun 2023.</li>
                        <li>Peraturan Pemerintah Nomor 60 Tahun 2008 tentang Sistem Pengendalian Intern Pemerintah (SPIP).</li>
                        <li>Peraturan Pemerintah Nomor 12 Tahun 2017 tentang Pembinaan dan Pengawasan Penyelenggaraan Pemerintahan Daerah.</li>
                        <li>Peraturan Presiden Nomor 95 Tahun 2018 tentang Sistem Pemerintahan Berbasis Elektronik (SPBE).</li>
                        <li>Peraturan Badan Siber dan Sandi Negara Nomor 4 Tahun 2021 tentang Pedoman Manajemen Keamanan Informasi Sistem Pemerintahan Berbasis Elektronik.</li>
                        <li>Peraturan Gubernur Jambi Nomor 14 Tahun 2021 tentang Kedudukan, Susunan Organisasi, Tugas dan Fungsi Inspektorat Daerah Provinsi Jambi.</li>
                      </ol>
                    </div>

                    <div className="text-center font-bold tracking-widest my-6">MEMBERI TUGAS</div>

                    <div className="space-y-2">
                      <div className="flex">
                        <span className="font-bold w-20">Kepada:</span>
                        <ol className="list-decimal pl-5 space-y-1 flex-1 font-bold">
                          {AUDITORS.map((auditor, idx) => (
                            <li key={idx}>
                              <span>{auditor.name}</span>
                              <p className="text-xs font-sans font-normal text-slate-600">NIP. {auditor.nip}</p>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="space-y-3 pt-4">
                      <div className="flex items-start">
                        <span className="font-bold w-20">Untuk:</span>
                        <div className="space-y-3 flex-1 text-justify">
                          <p>
                            <strong>KESATU :</strong> Melaksanakan Audit Teknologi Informasi (IT Audit) pada Dinas Pekerjaan Umum dan Penataan Ruang (PUPR) Provinsi Jambi.
                          </p>
                          <p>
                            <strong>KEDUA :</strong> Ruang lingkup audit meliputi: Tata Kelola TI, Infrastruktur Jaringan, SPBE, Keamanan Informasi, Pengelolaan Data & Sistem Informasi, serta Evaluasi Efektivitas Pengelolaan TI.
                          </p>
                          <p>
                            <strong>KETIGA :</strong> Melakukan pengumpulan data, observasi, wawancara, pemeriksaan dokumen, serta menyusun laporan hasil audit dan rekomendasi perbaikan.
                          </p>
                          <p>
                            <strong>KEEMPAT :</strong> Melaksanakan tugas ini dengan penuh tanggung jawab, independen, objektif, serta mematuhi ketentuan peraturan perundang-undangan yang berlaku.
                          </p>
                          <p>
                            <strong>KELIMA :</strong> Surat Tugas ini mulai berlaku pada tanggal ditetapkan dan berakhir setelah seluruh rangkaian kegiatan audit selesai dilaksanakan.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 flex justify-end">
                    <div className="text-left w-64 space-y-1">
                      <p>Ditetapkan di : Jambi</p>
                      <p>Pada tanggal : 03 Juni 2026</p>
                      <p className="font-bold pt-4">INSPEKTUR DAERAH<br />PROVINSI JAMBI</p>
                      <p className="pt-16 font-bold underline">Dr. H. Kailani, SH, M.Hum.</p>
                      <p className="text-xs font-sans">NIP. 19680312 199403 1 002</p>
                    </div>
                  </div>
                </div>
              )}

              {/* AUDIT PLAN CONTENT */}
              {activeDoc === 'audit-plan' && (
                <div className="space-y-6 max-w-2xl mx-auto text-slate-950">
                  <div className="text-center space-y-0.5">
                    <h3 className="font-bold text-lg tracking-wide uppercase underline">AUDIT PLAN & PROGRAM KERJA</h3>
                    <p className="text-xs font-mono text-slate-600">ID: AP-PUPR/PROV-JBI/2026</p>
                  </div>

                  <div className="space-y-6 pt-4 text-justify">
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 border-b pb-1">1. PENDAHULUAN</h4>
                      <p className="text-xs leading-relaxed text-slate-700">
                        Penerapan Sistem Pemerintahan Berbasis Elektronik (SPBE) pada Dinas PUPR Provinsi Jambi memerlukan evaluasi ketat terkait tata kelola, keamanan data, dan stabilitas server. Audit ini diinisiasi oleh Inspektorat Daerah Provinsi Jambi sebagai bagian dari program kerja pengawasan tahunan.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 border-b pb-1">2. METODOLOGI DAN JADWAL PELAKSANAAN</h4>
                      <p className="text-xs text-slate-700">
                        Metode evaluasi mencakup wawancara, verifikasi bukti fisik dokumen formal, pemeriksaan langsung infrastruktur ruang server Dinas PUPR, dan pengujian log kepatuhan.
                      </p>
                      
                      <table className="w-full text-xs text-left mt-3 border-collapse border border-slate-300">
                        <thead>
                          <tr className="bg-slate-100">
                            <th className="border border-slate-300 p-2">Hari</th>
                            <th className="border border-slate-300 p-2">Uraian Kegiatan</th>
                            <th className="border border-slate-300 p-2">Waktu Pelaksanaan</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-slate-300 p-2">1</td>
                            <td className="border border-slate-300 p-2">Penyusunan Audit Plan</td>
                            <td className="border border-slate-300 p-2">03 Juni 2026</td>
                          </tr>
                          <tr>
                            <td className="border border-slate-300 p-2">2</td>
                            <td className="border border-slate-300 p-2">Pengumpulan Data & Dokumen</td>
                            <td className="border border-slate-300 p-2">04 Juni 2026</td>
                          </tr>
                          <tr>
                            <td className="border border-slate-300 p-2">3</td>
                            <td className="border border-slate-300 p-2">Observasi Lapangan & Wawancara</td>
                            <td className="border border-slate-300 p-2">05 Juni 2026</td>
                          </tr>
                          <tr>
                            <td className="border border-slate-300 p-2">4</td>
                            <td className="border border-slate-300 p-2">Pemeriksaan & Analisis Data</td>
                            <td className="border border-slate-300 p-2">06 Juni 2026</td>
                          </tr>
                          <tr>
                            <td className="border border-slate-300 p-2">5</td>
                            <td className="border border-slate-300 p-2">Penyusunan Temuan & Rekomendasi</td>
                            <td className="border border-slate-300 p-2">07 Juni 2026</td>
                          </tr>
                          <tr>
                            <td className="border border-slate-300 p-2">6</td>
                            <td className="border border-slate-300 p-2">Penyusunan Laporan Hasil Audit</td>
                            <td className="border border-slate-300 p-2">08 Juni 2026</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 border-b pb-1">3. TIM PELAKSANA (AUDITOR)</h4>
                      <ol className="list-decimal pl-5 text-xs text-slate-700 space-y-1">
                        <li><strong>Sri Muliani Nurrohmah</strong> (Ketua Tim)</li>
                        <li><strong>Resti Julia Amayani</strong> (Anggota - Tata Kelola)</li>
                        <li><strong>Astia Safitri</strong> (Anggota - Infrastruktur & Keamanan)</li>
                      </ol>
                    </div>
                  </div>
                </div>
              )}

              {/* CHECKLIST CONTENT */}
              {activeDoc === 'checklist' && (
                <div className="space-y-6 max-w-3xl mx-auto text-slate-950">
                  <div className="text-center space-y-0.5">
                    <h3 className="font-bold text-lg tracking-wide uppercase underline">INSTRUMEN CHECKLIST KRITERIA PENILAIAN</h3>
                    <p className="text-xs font-mono text-slate-600">LAMPIRAN SURAT TUGAS</p>
                  </div>

                  <div className="space-y-4 pt-4 text-xs text-justify">
                    <p>
                      Masing-masing dari <strong>45 Indikator Kunci</strong> dinilai berdasarkan tiga level pemenuhan bukti yang kumulatif:
                    </p>
                    
                    <ul className="list-disc pl-5 space-y-2 text-slate-700">
                      <li><strong>Bukti Level 1 (Undangan / Notulen Rapat):</strong> Menunjukkan bahwa koordinasi awal, rapat perencanaan, atau inisiasi inisiatif terkait telah dilaksanakan. (Bobot 30%)</li>
                      <li><strong>Bukti Level 2 (Kebijakan / Dokumen Formal):</strong> Membuktikan adanya SOP, Peraturan Kepala Dinas, SK Tim, atau dokumen cetak biru yang sah secara formal. (Bobot 40%)</li>
                      <li><strong>Bukti Level 3 (Dokumen Pelaksanaan / Log Aktual):</strong> Memverifikasi implementasi riil melalui draf log sistem, berita acara serah terima, daftar otorisasi, atau laporan periodik aktual. (Bobot 30%)</li>
                    </ul>

                    <div className="space-y-2 mt-6">
                      <h4 className="font-bold text-slate-900">Pembagian Domain Pengawasan:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                        {DOMAINS.map(dom => (
                          <div key={dom.id} className="bg-slate-100 p-2.5 rounded border">
                            <span className="font-bold text-slate-800">Domain {dom.id}: {dom.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-6 py-4 flex justify-between border-t border-slate-200">
              <span className="text-xs font-mono text-slate-500 self-center">Inspektorat Daerah Provinsi Jambi • 2026</span>
              <button
                onClick={() => setActiveDoc(null)}
                className="px-4 py-2 bg-slate-950 text-white hover:bg-slate-900 text-xs font-sans font-bold rounded-lg transition-colors cursor-pointer"
              >
                Tutup Dokumen
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
