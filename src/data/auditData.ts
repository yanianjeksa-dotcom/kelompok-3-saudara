import { Domain, Indicator, Auditor, TimelineStep } from '../types';

export const DOMAINS: Domain[] = [
  {
    id: 1,
    name: 'Tata Kelola Teknologi Informasi',
    shortName: 'Tata Kelola TI',
    description: 'Menilai keselarasan kebijakan, perencanaan strategis, organisasi, dan koordinasi pengelolaan TI di lingkungan Dinas.',
    color: 'emerald'
  },
  {
    id: 2,
    name: 'Infrastruktur Teknologi Informasi & Jaringan',
    shortName: 'Infrastruktur & Jaringan',
    description: 'Mengevaluasi perencanaan, pengadaan, pemeliharaan perangkat keras, ruang server, serta stabilitas jaringan internet.',
    color: 'blue'
  },
  {
    id: 3,
    name: 'Pengelolaan Sistem Pemerintahan Berbasis Elektronik (SPBE)',
    shortName: 'Pengelolaan SPBE',
    description: 'Menilai penerapan arsitektur SPBE, integrasi aplikasi, peta rencana, standar metadata, dan portal pengaduan TI.',
    color: 'indigo'
  },
  {
    id: 4,
    name: 'Keamanan Informasi & Pengendalian Akses',
    shortName: 'Keamanan & Akses',
    description: 'Menganalisis kebijakan keamanan, pengelolaan hak akses, insiden siber, enkripsi data, kesiapan BCP/DRP, dan keamanan fisik.',
    color: 'rose'
  },
  {
    id: 5,
    name: 'Pengelolaan Data & Sistem Informasi',
    shortName: 'Data & SI',
    description: 'Mengevaluasi perencanaan data, validasi, pengarsipan, jadwal backup, jaminan kualitas data, dan dokumentasi sistem.',
    color: 'amber'
  },
  {
    id: 6,
    name: 'Evaluasi Efektivitas Pengelolaan Teknologi Informasi',
    shortName: 'Evaluasi & KPI',
    description: 'Mengukur kepuasan pengguna layanan, pencapaian IKU/KPI, tindak lanjut audit sebelumnya, efisiensi anggaran, dan laporan pimpinan.',
    color: 'violet'
  }
];

export const TIMELINE: TimelineStep[] = [
  {
    day: 1,
    task: 'Penyusunan Audit Plan',
    date: '03 Juni 2026',
    description: 'Rapat awal tim auditor untuk menetapkan ruang lingkup, mengidentifikasi objek risiko, dan menyusun program kerja audit.',
    status: 'completed'
  },
  {
    day: 2,
    task: 'Pengumpulan Data dan Dokumen',
    date: '04 Juni 2026',
    description: 'Melakukan request dan kompilasi dokumen awal dari Dinas PUPR terkait tata kelola, jaringan, keamanan, dan kebijakan SPBE.',
    status: 'completed'
  },
  {
    day: 3,
    task: 'Observasi Lapangan dan Wawancara',
    date: '05 Juni 2026',
    description: 'Kunjungan fisik ke ruang server (data center), wawancara mendalam dengan pengelola TI, serta pemeriksaan kondisi riil infrastruktur.',
    status: 'completed'
  },
  {
    day: 4,
    task: 'Pemeriksaan dan Analisis Data',
    date: '06 Juni 2026',
    description: 'Pengujian kepatuhan bukti fisik level 1, 2, dan 3 terhadap 45 indikator serta analisis kesenjangan (gap analysis).',
    status: 'completed'
  },
  {
    day: 5,
    task: 'Penyusunan Temuan dan Rekomendasi',
    date: '07 Juni 2026',
    description: 'Mencatat temuan audit, menyusun daftar risiko, merumuskan rekomendasi perbaikan taktis dan strategis untuk Dinas PUPR.',
    status: 'completed'
  },
  {
    day: 6,
    task: 'Penyusunan Laporan Hasil Audit',
    date: '08 Juni 2026',
    description: 'Finalisasi Laporan Hasil Audit (LHA) untuk diserahkan kepada Inspektur Daerah Provinsi Jambi dan Kepala Dinas PUPR.',
    status: 'completed'
  }
];

export const AUDITORS: Auditor[] = [
  {
    name: 'Sri Muliani Nurrohmah',
    role: 'Ketua Tim Auditor',
    nip: '19821015 200903 2 004',
    roleDescription: 'Bertanggung jawab memimpin koordinasi audit, validasi kriteria penilaian, dan menyusun draf Laporan Hasil Audit (LHA).',
    email: 'sri.muliani@jambiprov.go.id'
  },
  {
    name: 'Resti Julia Amayani',
    role: 'Anggota Auditor (Spesialis Tata Kelola & SPBE)',
    nip: '19890422 201402 2 001',
    roleDescription: 'Fokus pada evaluasi arsitektur SPBE, keselarasan kebijakan strategis, standar data, metadata, dan kepuasan pengguna.',
    email: 'resti.julia@jambiprov.go.id'
  },
  {
    name: 'Astia Safitri',
    role: 'Anggota Auditor (Spesialis Infrastruktur & Keamanan)',
    nip: '19930708 201903 2 009',
    roleDescription: 'Bertanggung jawab memeriksa topologi jaringan, keandalan server, sistem backup, enkripsi, dan pengujian log keamanan.',
    email: 'astia.safitri@jambiprov.go.id'
  }
];

export const INDICATORS: Indicator[] = [
  // DOMAIN 1: TATA KELOLA TEKNOLOGI INFORMASI (1 s.d. 6)
  {
    id: 1,
    domainId: 1,
    text: 'Bagaimana Dinas menetapkan kebijakan dan arsitektur pengelolaan Teknologi Informasi?',
    bukti1: 'Surat Undangan / Notulen rapat penyusunan kebijakan dan arsitektur TI',
    bukti2: 'Kebijakan/Peraturan Kepala Dinas tentang tata kelola TI dan arsitektur TI',
    bukti3: 'Dokumen pelaksanaan pengelolaan TI sesuai kebijakan dan arsitektur yang ditetapkan'
  },
  {
    id: 2,
    domainId: 1,
    text: 'Bagaimana Dinas menyusun perencanaan strategis TI (Rencana Induk/Master Plan TI)?',
    bukti1: 'Surat Undangan / Notulen rapat penyusunan rencana strategis TI',
    bukti2: 'Dokumen Rencana Induk/Master Plan TI Dinas PUPR',
    bukti3: 'Realisasi program kerja TI sesuai Rencana Induk yang ditetapkan'
  },
  {
    id: 3,
    domainId: 1,
    text: 'Bagaimana Dinas melaksanakan evaluasi/audit internal terhadap sumber daya TI?',
    bukti1: 'Surat Undangan / Notulen rapat evaluasi sumber daya TI',
    bukti2: 'Kebijakan/SOP audit internal sumber daya TI',
    bukti3: 'Laporan hasil evaluasi/audit internal sumber daya TI'
  },
  {
    id: 4,
    domainId: 1,
    text: 'Bagaimana Dinas menetapkan tugas dan wewenang pengelolaan TI pada unit kerja?',
    bukti1: 'Surat Undangan / Notulen rapat penetapan tugas dan wewenang TI',
    bukti2: 'SK Tim Pengelola TI / Uraian Tugas Pengelola TI',
    bukti3: 'Dokumen pelaksanaan tugas dan wewenang pengelolaan TI'
  },
  {
    id: 5,
    domainId: 1,
    text: 'Bagaimana Dinas berkoordinasi dengan pemangku kepentingan terkait pengelolaan TI (Diskominfo, OPD lain)?',
    bukti1: 'Surat Undangan / Notulen rapat koordinasi lintas OPD',
    bukti2: 'Nota Kesepahaman/Kebijakan kolaborasi TI antar OPD',
    bukti3: 'Dokumen pelaksanaan koordinasi dan kolaborasi TI lintas OPD'
  },
  {
    id: 6,
    domainId: 1,
    text: 'Bagaimana Dinas melakukan pengendalian internal terhadap target dan kinerja TI?',
    bukti1: 'Surat Undangan / Notulen rapat pengendalian internal kinerja TI',
    bukti2: 'Kebijakan Sistem Pengendalian Internal Pemerintah (SPIP) bidang TI',
    bukti3: 'Dokumen pelaksanaan pengendalian internal kinerja TI sesuai kebijakan'
  },

  // DOMAIN 2: INFRASTRUKTUR TEKNOLOGI INFORMASI DAN JARINGAN (7 s.d. 16)
  {
    id: 7,
    domainId: 2,
    text: 'Bagaimana perencanaan kebutuhan infrastruktur TI (perangkat keras dan jaringan) dilakukan?',
    bukti1: 'Notulen rapat perencanaan kebutuhan infrastruktur TI',
    bukti2: 'Kebijakan/Rencana Kebutuhan Infrastruktur TI',
    bukti3: 'Dokumen perencanaan kebutuhan infrastruktur TI'
  },
  {
    id: 8,
    domainId: 2,
    text: 'Bagaimana proses pengadaan infrastruktur TI dilaksanakan?',
    bukti1: 'Notulen rapat pengadaan infrastruktur TI',
    bukti2: 'Kebijakan/SOP pengadaan infrastruktur TI',
    bukti3: 'Dokumen pengadaan infrastruktur TI (kontrak, BAST)'
  },
  {
    id: 9,
    domainId: 2,
    text: 'Bagaimana pengelolaan dan pemeliharaan perangkat keras dilakukan?',
    bukti1: 'Notulen rapat pengelolaan perangkat keras',
    bukti2: 'SOP pemeliharaan perangkat keras',
    bukti3: 'Log/jadwal pemeliharaan perangkat keras'
  },
  {
    id: 10,
    domainId: 2,
    text: 'Bagaimana pengelolaan pusat data (data center/server room) dilakukan?',
    bukti1: 'Notulen rapat pengelolaan pusat data',
    bukti2: 'Kebijakan/SOP pengelolaan pusat data',
    bukti3: 'Dokumentasi kondisi dan pengelolaan ruang server'
  },
  {
    id: 11,
    domainId: 2,
    text: 'Bagaimana pengelolaan jaringan intra pemerintah dilakukan?',
    bukti1: 'Notulen rapat pengelolaan jaringan',
    bukti2: 'Kebijakan Arsitektur Jaringan/Topologi Jaringan',
    bukti3: 'Dokumen topologi jaringan dan konektivitas aktual'
  },
  {
    id: 12,
    domainId: 2,
    text: 'Bagaimana pemantauan kinerja jaringan (network monitoring) dilakukan?',
    bukti1: 'Notulen rapat pemantauan kinerja jaringan',
    bukti2: 'SOP pemantauan jaringan',
    bukti3: 'Laporan/log hasil pemantauan kinerja jaringan'
  },
  {
    id: 13,
    domainId: 2,
    text: 'Bagaimana prosedur penanganan gangguan infrastruktur dan jaringan?',
    bukti1: 'Notulen rapat penanganan gangguan jaringan',
    bukti2: 'SOP penanganan gangguan infrastruktur/jaringan',
    bukti3: 'Log/riwayat penanganan gangguan jaringan'
  },
  {
    id: 14,
    domainId: 2,
    text: 'Bagaimana pengelolaan kapasitas dan skalabilitas infrastruktur TI dilakukan?',
    bukti1: 'Notulen rapat evaluasi kapasitas infrastruktur',
    bukti2: 'Kebijakan/Rencana peningkatan kapasitas infrastruktur',
    bukti3: 'Laporan evaluasi kapasitas dan pemanfaatan infrastruktur'
  },
  {
    id: 15,
    domainId: 2,
    text: 'Bagaimana pengelolaan lisensi perangkat lunak infrastruktur dilakukan?',
    bukti1: 'Notulen rapat pengelolaan lisensi perangkat lunak',
    bukti2: 'Daftar/Kebijakan lisensi perangkat lunak',
    bukti3: 'Dokumen bukti kepemipilan dan masa berlaku lisensi'
  },
  {
    id: 16,
    domainId: 2,
    text: 'Bagaimana prosedur penghapusan (disposal) aset TI dilakukan?',
    bukti1: 'Notulen rapat penghapusan aset TI',
    bukti2: 'Kebijakan/SOP penghapusan aset TI',
    bukti3: 'Berita Acara penghapusan aset TI'
  },

  // DOMAIN 3: PENGELOLAAN SISTEM PEMERINTAHAN BERBASIS ELEKTRONIK / SPBE (17 s.d. 24)
  {
    id: 17,
    domainId: 3,
    text: 'Bagaimana penerapan Arsitektur SPBE pada Dinas PUPR?',
    bukti1: 'Notulen rapat penerapan Arsitektur SPBE',
    bukti2: 'Kebijakan internal Arsitektur SPBE mengacu Perpres 95/2018',
    bukti3: 'Dokumen pelaksanaan Arsitektur SPBE pada Dinas PUPR'
  },
  {
    id: 18,
    domainId: 3,
    text: 'Bagaimana pengelolaan aplikasi layanan SPBE Dinas PUPR (mis. aplikasi perizinan/pelaporan proyek)?',
    bukti1: 'Notulen rapat pengelolaan aplikasi layanan',
    bukti2: 'SOP/Kebijakan pengelolaan aplikasi layanan',
    bukti3: 'Dokumen pengelolaan dan operasional aplikasi layanan'
  },
  {
    id: 19,
    domainId: 3,
    text: 'Bagaimana integrasi dan interoperabilitas layanan SPBE dengan sistem OPD lain?',
    bukti1: 'Notulen rapat integrasi layanan SPBE',
    bukti2: 'Kebijakan Interoperabilitas Data dan Layanan',
    bukti3: 'Dokumentasi integrasi API/pertukaran data antar sistem'
  },
  {
    id: 20,
    domainId: 3,
    text: 'Bagaimana penyusunan Peta Rencana (roadmap) SPBE pada Dinas PUPR?',
    bukti1: 'Notulen rapat penyusunan Peta Rencana SPBE',
    bukti2: 'Dokumen Peta Rencana SPBE Dinas PUPR',
    bukti3: 'Realisasi program sesuai Peta Rencana SPBE'
  },
  {
    id: 21,
    domainId: 3,
    text: 'Bagaimana pemenuhan Standar Data dan Metadata pada sistem SPBE Dinas PUPR?',
    bukti1: 'Notulen rapat pembahasan Standar Data dan Metadata',
    bukti2: 'Kebijakan Standar Data dan Metadata',
    bukti3: 'Penerapan Standar Data dan Metadata pada sistem'
  },
  {
    id: 22,
    domainId: 3,
    text: 'Bagaimana evaluasi indeks kematangan SPBE dilakukan secara internal?',
    bukti1: 'Notulen rapat evaluasi indeks SPBE',
    bukti2: 'Kebijakan/Pedoman evaluasi internal SPBE',
    bukti3: 'Laporan hasil evaluasi indeks SPBE Dinas PUPR'
  },
  {
    id: 23,
    domainId: 3,
    text: 'Bagaimana pengelolaan layanan permintaan dan pengaduan terkait TI dilakukan?',
    bukti1: 'Notulen rapat pengelolaan layanan permintaan/pengaduan',
    bukti2: 'SOP penanganan permintaan dan pengaduan layanan TI',
    bukti3: 'Log/formulir penanganan permintaan dan pengaduan'
  },
  {
    id: 24,
    domainId: 3,
    text: 'Bagaimana penerapan Sistem Penghubung Layanan Pemerintah (SPLP) pada Dinas PUPR?',
    bukti1: 'Notulen rapat penerapan SPLP',
    bukti2: 'Kebijakan penerapan SPLP sesuai SE MenPANRB No.18/2022',
    bukti3: 'Dokumentasi konektivitas dan penggunaan SPLP'
  },

  // DOMAIN 4: KEAMANAN INFORMASI DAN PENGENDALIAN AKSES (25 s.d. 32)
  {
    id: 25,
    domainId: 4,
    text: 'Bagaimana kebijakan keamanan informasi (Information Security Policy) diterapkan?',
    bukti1: 'Notulen rapat penyusunan kebijakan keamanan informasi',
    bukti2: 'Kebijakan/Peraturan Keamanan Informasi mengacu BSSN No.4/2021',
    bukti3: 'Dokumen pelaksanaan kebijakan keamanan informasi'
  },
  {
    id: 26,
    domainId: 4,
    text: 'Bagaimana pengelolaan hak akses pengguna (user access management) dilakukan?',
    bukti1: 'Notulen rapat pengelolaan hak akses pengguna',
    bukti2: 'SOP/Kebijakan pengelolaan hak akses pengguna',
    bukti3: 'Daftar hak akses pengguna dan riwayat perubahannya'
  },
  {
    id: 27,
    domainId: 4,
    text: 'Bagaimana penerapan otentikasi dan otorisasi pada sistem informasi Dinas?',
    bukti1: 'Notulen rapat penerapan otentikasi dan otorisasi',
    bukti2: 'Kebijakan/SOP otentikasi dan otorisasi sistem',
    bukti3: 'Dokumentasi mekanisme login dan hak otorisasi sistem'
  },
  {
    id: 28,
    domainId: 4,
    text: 'Bagaimana pengelolaan insiden keamanan informasi dilakukan?',
    bukti1: 'Notulen rapat penanganan insiden keamanan informasi',
    bukti2: 'SOP penanganan insiden keamanan informasi',
    bukti3: 'Log/laporan penanganan insiden keamanan informasi'
  },
  {
    id: 29,
    domainId: 4,
    text: 'Bagaimana penerapan enkripsi dan perlindungan data pribadi pada sistem?',
    bukti1: 'Notulen rapat pembahasan perlindungan data pribadi',
    bukti2: 'Kebijakan perlindungan data pribadi mengacu UU No.27/2022',
    bukti3: 'Dokumentasi penerapan enkripsi dan perlindungan data'
  },
  {
    id: 30,
    domainId: 4,
    text: 'Bagaimana pelaksanaan audit log dan pemantauan keamanan sistem?',
    bukti1: 'Notulen rapat pemantauan keamanan sistem',
    bukti2: 'SOP audit log dan pemantauan keamanan',
    bukti3: 'Laporan/log hasil pemantauan keamanan sistem'
  },
  {
    id: 31,
    domainId: 4,
    text: 'Bagaimana kesiapan Business Continuity Plan (BCP) dan Disaster Recovery Plan (DRP)?',
    bukti1: 'Notulen rapat penyusunan BCP dan DRP',
    bukti2: 'Dokumen BCP dan DRP Dinas PUPR',
    bukti3: 'Laporan simulasi/uji coba BCP dan DRP'
  },
  {
    id: 32,
    domainId: 4,
    text: 'Bagaimana pengelolaan keamanan fisik ruang server/pusat data dilakukan?',
    bukti1: 'Notulen rapat pengelolaan keamanan fisik ruang server',
    bukti2: 'SOP keamanan fisik ruang server (akses, CCTV, APAR)',
    bukti3: 'Dokumentasi penerapan keamanan fisik ruang server'
  },

  // DOMAIN 5: PENGELOLAAN DATA DAN SISTEM INFORMASI (33 s.d. 40)
  {
    id: 33,
    domainId: 5,
    text: 'Bagaimana perencanaan data (daftar data dan data prioritas) disusun?',
    bukti1: 'Notulen rapat perencanaan data',
    bukti2: 'Kebijakan/Dokumen Perencanaan Data',
    bukti3: 'Daftar Data dan Daftar Data Prioritas Dinas PUPR'
  },
  {
    id: 34,
    domainId: 5,
    text: 'Bagaimana pengumpulan dan validasi data pada sistem informasi dilakukan?',
    bukti1: 'Notulen rapat pengumpulan dan validasi data',
    bukti2: 'SOP pengumpulan dan validasi data',
    bukti3: 'Dokumen hasil pengumpulan dan validasi data'
  },
  {
    id: 35,
    domainId: 5,
    text: 'Bagaimana penyimpanan dan pengarsipan data dilakukan?',
    bukti1: 'Notulen rapat pengelolaan penyimpanan data',
    bukti2: 'Kebijakan/SOP penyimpanan dan pengarsipan data',
    bukti3: 'Dokumentasi sistem penyimpanan dan arsip data'
  },
  {
    id: 36,
    domainId: 5,
    text: 'Bagaimana proses backup dan restore data dilaksanakan?',
    bukti1: 'Notulen rapat pembahasan backup data',
    bukti2: 'SOP backup dan restore data',
    bukti3: 'Jadwal dan log pelaksanaan backup data'
  },
  {
    id: 37,
    domainId: 5,
    text: 'Bagaimana pengelolaan kualitas data (akurasi dan konsistensi) dilakukan?',
    bukti1: 'Notulen rapat pengelolaan kualitas data',
    bukti2: 'Kebijakan Manajemen Kualitas Data',
    bukti3: 'Laporan evaluasi kualitas data'
  },
  {
    id: 38,
    domainId: 5,
    text: 'Bagaimana penyebarluasan/publikasi data dilakukan melalui portal data?',
    bukti1: 'Notulen rapat penyebarluasan data',
    bukti2: 'Kebijakan penyebarluasan/publikasi data',
    bukti3: 'Dokumentasi publikasi data pada portal/website'
  },
  {
    id: 39,
    domainId: 5,
    text: 'Bagaimana pengelolaan basis data (database) sistem informasi Dinas PUPR?',
    bukti1: 'Notulen rapat pengelolaan basis data',
    bukti2: 'Kebijakan/SOP manajemen basis data',
    bukti3: 'Dokumentasi struktur dan pengelolaan basis data'
  },
  {
    id: 40,
    domainId: 5,
    text: 'Bagaimana dokumentasi sistem informasi (SOP, manual pengguna) dikelola?',
    bukti1: 'Notulen rapat penyusunan dokumentasi sistem',
    bukti2: 'SOP dan Manual Pengguna/Administrator sistem',
    bukti3: 'Dokumen SOP dan manual yang tersedia dan mutakhir'
  },

  // DOMAIN 6: EVALUASI EFEKTIVITAS PENGELOLAAN TEKNOLOGI INFORMASI (41 s.d. 45)
  {
    id: 41,
    domainId: 6,
    text: 'Bagaimana evaluasi kepuasan pengguna terhadap layanan TI dilakukan?',
    bukti1: 'Notulen rapat evaluasi kepuasan pengguna',
    bukti2: 'Kebijakan/Instrumen survei kepuasan pengguna',
    bukti3: 'Laporan hasil survei kepuasan pengguna layanan TI'
  },
  {
    id: 42,
    domainId: 6,
    text: 'Bagaimana pengukuran capaian kinerja (KPI) pengelolaan TI dilakukan?',
    bukti1: 'Notulen rapat pengukuran capaian kinerja TI',
    bukti2: 'Dokumen Indikator Kinerja Utama (IKU) bidang TI',
    bukti3: 'Laporan capaian kinerja TI dibandingkan target'
  },
  {
    id: 43,
    domainId: 6,
    text: 'Bagaimana tindak lanjut atas rekomendasi audit/evaluasi TI sebelumnya dilakukan?',
    bukti1: 'Notulen rapat tindak lanjut rekomendasi audit',
    bukti2: 'Kebijakan/SOP tindak lanjut hasil audit',
    bukti3: 'Laporan status tindak lanjut rekomendasi audit sebelumnya'
  },
  {
    id: 44,
    domainId: 6,
    text: 'Bagaimana evaluasi efisiensi anggaran dan pemanfaatan sumber daya TI dilakukan?',
    bukti1: 'Notulen rapat evaluasi efisiensi anggaran TI',
    bukti2: 'Dokumen perencanaan dan realisasi anggaran TI',
    bukti3: 'Laporan evaluasi efisiensi pemanfaatan anggaran dan sumber daya TI'
  },
  {
    id: 45,
    domainId: 6,
    text: 'Bagaimana pelaporan dan pertanggungjawaban pengelolaan TI kepada pimpinan dilakukan?',
    bukti1: 'Notulen rapat pelaporan pengelolaan TI',
    bukti2: 'Kebijakan/SOP pelaporan berkala pengelolaan TI',
    bukti3: 'Laporan berkala pengelolaan TI kepada pimpinan Dinas'
  }
];
