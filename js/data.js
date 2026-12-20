// Concise, visual-first content for SD Interactive PPT: "Sholatku, Kewajibanku!"
// Zero emojis · SVG icon keys · Faithful to UAS PAI Report (Mazhab Syafi'i)

const APP_DATA = {
  projectInfo: {
    reportTitle: 'Sholatku, Kewajibanku: Edukasi Hukum Sholat bagi Masyarakat',
    theme: 'Hukum Islam: Konsep, Sumber, dan Tujuan',
    lecturer: 'Sita Isna Malyuna, M.Pd.',
    campus: 'Teknik Informatika · Universitas PGRI Ronggolawe Tuban · 2026',
    mazhabNote: 'Fikih mengikuti mazhab Syafi’i dengan tetap menghormati perbedaan pendapat.',
    surveyNote: 'Survei Alvara Research Center (2019): 38,9% responden mengaku selalu sholat 5 waktu (mengukur kebiasaan nasional, bukan pemahaman hukum sholat).',
    targetNote: 'Target kenaikan rata-rata tes: +20 poin (skala 100).',
    team: [
      { name: 'Dhoni Prasetya', nim: '1412240028', role: 'Pembuat Projek' },
      { name: 'Cipta Lucky Efendi', nim: '1412240026', role: 'Penyuluhan Masyarakat' },
      { name: 'Achmad Fikri Saputra', nim: '1412240004', role: 'Penyuluhan Masyarakat' },
      { name: 'Achmad Alfin Muzakky', nim: '1412240003', role: 'PPT & Evaluasi' },
      { name: 'Mohammad Hilal Musthofa', nim: '1412240055', role: 'PPT & Evaluasi' },
      { name: 'Ahmad Hasan Fajrud Dhuha', nim: '1412240008', role: 'Laporan' }
    ],
    references: [
      'Arpin, M., Tike, A., & Tajibu, K. (2023). Jurnal Mercusuar, 4(2), 199–209.',
      'Aswad, M., dkk. (2023). Malaqbiq: Jurnal Pengabdian kepada Masyarakat, 2(2).',
      'detikHikmah. (2026). Survei Alvara Research Center (2019) tentang sholat 5 waktu.',
      'Ula, M., Nashir, A., & Miro, A. B. (2025). Poros Onim, 6(2).',
      'Dalil: QS. Al-Baqarah [2]: 43 · An-Nisa [4]: 103 · Al-Ankabut [29]: 45 · Thaha [20]: 132 · HR. Bukhari 8, 631, 1117 · Muslim 16 · Abu Dawud 495.'
    ]
  },

  slides: [
    { id: 0, label: 'Beranda', tip: 'Sapa siswa dengan ceria, lalu tekan Mulai.' },
    { id: 1, label: 'Peta Belajar', tip: 'Boleh urut atau pilih kotak sesuai minat kelas.' },
    { id: 2, label: 'Kenalan', tip: 'Tekankan usia 7 tahun sudah mulai berlatih sholat (HR. Abu Dawud 495).' },
    { id: 3, label: 'Hukum Sholat', tip: 'Bandingkan 4 tingkat hukum, lalu klik tebak cepat di bawah.' },
    { id: 4, label: '5 Waktu', tip: 'Sebutkan rakaat bersama sampai total 17 rakaat.' },
    { id: 5, label: 'Wudhu', tip: 'Soroti langkah RUKUN yang tidak boleh terlewat.' },
    { id: 6, label: 'Syarat & Rukun', tip: 'Buka tab Pembatal dan jelaskan kotak Bukan Pembatal.' },
    { id: 7, label: 'Gerakan', tip: 'Jalankan Demo Otomatis sambil praktik berdiri bareng!' },
    { id: 8, label: 'Keringanan', tip: 'Uji simulator Qashar & Jamak bersama siswa.' },
    { id: 9, label: 'Tebak-Tebakan', tip: 'Tebak bareng dulu sebelum membalik kartu.' },
    { id: 10, label: 'Urutkan', tip: 'Panggil siswa bergantian menyusun urutan 1–8.' },
    { id: 11, label: 'Pilah Cepat', tip: 'Bagi 2 tim dan adu cepat menebak keranjang!' },
    { id: 12, label: 'Kuis 10 Soal', tip: 'Pakai Pre-Test sebelum belajar & Post-Test sesudah belajar.' },
    { id: 13, label: 'Detektif Sholat', tip: 'Bacakan cerita lucu Budi dengan ekspresif! Minta kelas teriak SAH atau BATAL lalu ketuk palu bersama.' },
    { id: 14, label: 'Penutup', tip: 'Tutup dengan pesan utama dan doa bersama.' }
  ],

  menuItems: [
    { slide: 2, title: 'Kenalan Sholat', desc: 'Arti & dalil', icon: 'book', color: 'emerald', badge: 'Materi 1' },
    { slide: 3, title: 'Hukum Sholat', desc: 'Fardhu & sunnah', icon: 'scale', color: 'amber', badge: 'Materi 2' },
    { slide: 4, title: '5 Waktu & Rakaat', desc: '17 rakaat sehari', icon: 'mosque', color: 'emerald', badge: 'Materi 3' },
    { slide: 5, title: 'Belajar Wudhu', desc: '9 langkah bersih', icon: 'droplet', color: 'amber', badge: 'Materi 4' },
    { slide: 6, title: 'Syarat & Rukun', desc: 'Sah atau batal?', icon: 'shield', color: 'amber', badge: 'Materi 5' },
    { slide: 7, title: 'Gerakan Sholat', desc: 'Praktik 8 urutan', icon: 'pray', color: 'emerald', badge: 'Materi 6' },
    { slide: 8, title: 'Keringanan', desc: 'Sakit & safar', icon: 'heart', color: 'amber', badge: 'Materi 7' },
    { slide: 9, title: 'Tebak-Tebakan', desc: '6 kartu flip', icon: 'search', color: 'emerald', badge: 'Game 1' },
    { slide: 10, title: 'Urutkan Gerakan', desc: 'Puzzle 8 langkah', icon: 'puzzle', color: 'emerald', badge: 'Game 2' },
    { slide: 11, title: 'Pilah Cepat', desc: 'Adu 2 tim seru', icon: 'bolt', color: 'amber', badge: 'Game 3' },
    { slide: 12, title: 'Kuis 10 Soal', desc: 'Pre & Post-Test', icon: 'star', color: 'emerald', badge: 'Evaluasi' },
    { slide: 13, title: 'Detektif Sholat', desc: 'Tebak sah atau batal!', icon: 'smile', color: 'amber', badge: 'Game Lucu' }
  ],

  kenalanCards: [
    {
      icon: 'hands',
      tag: 'Rukun Islam ke-2',
      title: 'Ibadah kepada Allah',
      front: 'Berdoa & bersyukur 5 kali sehari.',
      detail: 'Menjaga agama (hifz ad-din).'
    },
    {
      icon: 'kid',
      tag: 'HR. Abu Dawud 495',
      title: 'Mulai Usia 7 Tahun',
      front: 'Anak SD sudah siap berlatih sholat!',
      detail: 'Biasakan bersama ayah, ibu & guru.'
    },
    {
      icon: 'shield',
      tag: 'QS. Al-Ankabut: 45',
      title: 'Cegah Perbuatan Buruk',
      front: 'Melatih jujur, sabar & sopan.',
      detail: 'Mencegah keji dan mungkar.'
    }
  ],

  dalilList: [
    { ref: 'An-Nisa: 103', text: 'Sholat wajib pada waktu yang ditentukan.' },
    { ref: 'Al-Baqarah: 43', text: 'Dirikan sholat, zakat & berjamaah.' },
    { ref: 'Thaha: 132', text: 'Ajak keluarga sholat dengan sabar.' },
    { ref: 'HR. Bukhari 8', text: 'Salah satu dari 5 dasar Islam.' },
    { ref: 'HR. Bukhari 631', text: 'Ikuti cara sholat Nabi SAW.' },
    { ref: 'HR. Bukhari 1117', text: 'Berdiri; tak kuat duduk; tak kuat berbaring.' }
  ],

  sumberHukum: [
    { name: 'Al-Qur’an', desc: 'Firman Allah', icon: 'book' },
    { name: 'Sunnah', desc: 'Teladan Nabi SAW', icon: 'mosque' },
    { name: 'Ijma’', desc: 'Sepakat ulama', icon: 'users' },
    { name: 'Qiyas', desc: 'Perbandingan dalil', icon: 'bulb' }
  ],

  hukumTiers: [
    {
      id: 'fardhu-ain',
      name: 'Fardhu ’Ain',
      short: 'Wajib tiap orang',
      color: 'emerald',
      icon: 'star',
      meaning: 'Ditinggalkan berdosa.',
      examples: ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya']
    },
    {
      id: 'fardhu-kifayah',
      name: 'Fardhu Kifayah',
      short: 'Wajib bersama',
      color: 'amber',
      icon: 'users',
      meaning: 'Terwakili sebagian warga.',
      examples: ['Sholat Jenazah']
    },
    {
      id: 'sunnah-muakkad',
      name: 'Sunnah Muakkad',
      short: 'Sangat dianjurkan',
      color: 'emerald',
      icon: 'moon',
      meaning: 'Rutin dikerjakan Nabi.',
      examples: ['Idul Fitri', 'Idul Adha', 'Witir*'],
      note: '*Hanafi: Witir wajib'
    },
    {
      id: 'sunnah',
      name: 'Sunnah',
      short: 'Dapat pahala',
      color: 'amber',
      icon: 'sparkle',
      meaning: 'Boleh dikerjakan.',
      examples: ['Dhuha', 'Tahajud', 'Rawatib']
    }
  ],

  miniHukumChecks: [
    { prompt: 'Sholat 5 waktu', label: 'Fardhu ’Ain' },
    { prompt: 'Sholat Jenazah', label: 'Fardhu Kifayah' },
    { prompt: 'Idul Fitri & Adha', label: 'Sunnah Muakkad' },
    { prompt: 'Sholat Dhuha', label: 'Sunnah' }
  ],

  prayerTimes: [
    { id: 'subuh', name: 'Subuh', rakaat: 2, time: 'Fajar', approx: '04.00–05.30', icon: 'sunrise', desc: 'Awali pagi dengan segar!', pos: 10 },
    { id: 'dzuhur', name: 'Dzuhur', rakaat: 4, time: 'Siang', approx: '11.45–14.45', icon: 'sun', desc: 'Istirahat siang penuh tenang.', pos: 30 },
    { id: 'ashar', name: 'Ashar', rakaat: 4, time: 'Sore', approx: '15.00–17.30', icon: 'cloudSun', desc: 'Jangan lupa saat bermain.', pos: 50 },
    { id: 'maghrib', name: 'Maghrib', rakaat: 3, time: 'Senja', approx: '17.45–18.45', icon: 'sunset', desc: 'Saat matahari terbenam.', pos: 70 },
    { id: 'isya', name: 'Isya', rakaat: 4, time: 'Malam', approx: '18.55–Subuh', icon: 'moon', desc: 'Penutup hari penuh syukur.', pos: 90 }
  ],

  wudhuSteps: [
    { num: 1, title: 'Bismillah', icon: 'hands', status: 'Sunnah', tip: 'Awali dengan menyebut nama Allah.' },
    { num: 2, title: 'Telapak Tangan', icon: 'wash', status: 'Sunnah', tip: 'Cuci bersih sela jari 3×.' },
    { num: 3, title: 'Berkumur', icon: 'droplet', status: 'Sunnah', tip: 'Bersihkan mulut 3×.' },
    { num: 4, title: 'Basuh Hidung', icon: 'nose', status: 'Sunnah', tip: 'Hirup & keluarkan air 3×.' },
    { num: 5, title: 'Niat & Wajah', icon: 'face', status: 'Rukun', tip: 'Wajib! Niat bersamaan basuh wajah.' },
    { num: 6, title: 'Tangan ke Siku', icon: 'arm', status: 'Rukun', tip: 'Wajib! Kanan dulu lalu kiri.' },
    { num: 7, title: 'Usap Kepala', icon: 'head', status: 'Rukun', tip: 'Wajib! Usap sebagian kepala.' },
    { num: 8, title: 'Usap Telinga', icon: 'ear', status: 'Sunnah', tip: 'Dalam & luar secara lembut.' },
    { num: 9, title: 'Kaki ke Mata Kaki', icon: 'foot', status: 'Rukun', tip: 'Wajib & dikerjakan berurutan (tertib).' }
  ],

  syaratRukunBatal: {
    syarat: {
      title: 'Syarat Sah',
      subtitle: 'Siap SEBELUM sholat',
      color: 'sky',
      items: [
        { icon: 'compass', text: 'Menghadap Kiblat', note: 'Arah Ka’bah' },
        { icon: 'droplet', text: 'Suci Hadas & Najis', note: 'Sudah berwudhu' },
        { icon: 'shirt', text: 'Menutup Aurat', note: 'Rapi & bersih' },
        { icon: 'clock', text: 'Masuk Waktu', note: 'Sesudah adzan' },
        { icon: 'book', text: 'Tahu Caranya', note: 'Paham rukun' }
      ]
    },
    rukun: {
      title: 'Rukun Sholat',
      subtitle: 'WAJIB DI DALAM sholat',
      color: 'emerald',
      items: [
        { icon: 'heart', text: 'Niat', note: 'Dalam hati' },
        { icon: 'hands', text: 'Takbiratul Ihram', note: 'Allahu Akbar' },
        { icon: 'stand', text: 'Berdiri', note: 'Bagi yang mampu' },
        { icon: 'scroll', text: 'Al-Fatihah', note: 'Tiap rakaat' },
        { icon: 'pray', text: 'Rukuk & I’tidal', note: 'Tenang (tuma’ninah)' },
        { icon: 'checkCircle', text: 'Sujud 2× & Duduk', note: 'Rapi & tenang' },
        { icon: 'book', text: 'Tasyahud Akhir', note: '+ Shalawat Nabi' },
        { icon: 'sparkle', text: 'Salam & Tertib', note: 'Berurutan' }
      ]
    },
    batal: {
      title: 'Pembatal Sholat',
      subtitle: 'Harus diulang bila terjadi',
      color: 'rose',
      items: [
        { icon: 'chat', text: 'Bicara Sengaja', note: 'Mengobrol' },
        { icon: 'wind', text: 'Hadas / Kentut', note: 'Batal wudhu' },
        { icon: 'smile', text: 'Tertawa Keras', note: 'Bersuara' },
        { icon: 'utensils', text: 'Makan & Minum', note: 'Sengaja' },
        { icon: 'move', text: 'Banyak Bergerak', note: '3× berturut' },
        { icon: 'uturn', text: 'Belakangi Kiblat', note: 'Sengaja' }
      ],
      mythBuster: 'Lupa tasbih rukuk / tidak angkat tangan saat takbir tetap SAH.'
    }
  },

  prayerPoses: [
    { key: 'takbir', num: 1, title: 'Berdiri & Takbir', bacaan: 'Allahu Akbar', arti: 'Allah Maha Besar', tip: 'Angkat tangan sejajar bahu.' },
    { key: 'rukuk', num: 2, title: 'Rukuk', bacaan: 'Subhana rabbiyal ‘azhimi wa bihamdih', arti: 'Maha Suci Tuhanku yang Agung', tip: 'Punggung rata, tangan di lutut.' },
    { key: 'itidal', num: 3, title: 'I’tidal', bacaan: 'Sami‘allahu liman hamidah', arti: 'Allah mendengar pujian', tip: 'Berdiri tegak tenang.' },
    { key: 'sujud1', num: 4, title: 'Sujud Pertama', bacaan: 'Subhana rabbiyal a‘la wa bihamdih', arti: 'Maha Suci Tuhanku yang Tinggi', tip: 'Dahi menyentuh sajadah.' },
    { key: 'duduk_antara', num: 5, title: 'Duduk 2 Sujud', bacaan: 'Rabbighfirli warhamni…', arti: 'Ampuni & sayangilah aku', tip: 'Duduk tenang sejenak.' },
    { key: 'sujud2', num: 6, title: 'Sujud Kedua', bacaan: 'Subhana rabbiyal a‘la wa bihamdih', arti: 'Maha Suci Tuhanku yang Tinggi', tip: 'Sujud tenang lagi.' },
    { key: 'tahiyat', num: 7, title: 'Tahiyat', bacaan: 'Attahiyyatul mubarakatush…', arti: 'Penghormatan bagi Allah', tip: 'Telunjuk terangkat.' },
    { key: 'salam', num: 8, title: 'Salam', bacaan: 'Assalamu‘alaikum warahmatullah', arti: 'Semoga damai & rahmat', tip: 'Menoleh kanan lalu kiri.' }
  ],

  tebakCards: [
    { num: 1, clue: 'Memakai air bersih sebelum sholat.', answer: 'Wudhu', icon: 'droplet', explain: 'Menghilangkan hadas kecil.' },
    { num: 2, clue: 'Saat matahari terbenam · 3 rakaat.', answer: 'Maghrib', icon: 'sunset', explain: 'Tidak bisa diqashar.' },
    { num: 3, clue: 'Paling pagi sebelum terbit · 2 rakaat.', answer: 'Subuh', icon: 'sunrise', explain: 'Wajib tiap muslim.' },
    { num: 4, clue: 'Surah wajib di tiap rakaat sholat.', answer: 'Al-Fatihah', icon: 'scroll', explain: 'Termasuk rukun sholat.' },
    { num: 5, clue: 'Hukumnya Fardhu Kifayah.', answer: 'Sholat Jenazah', icon: 'users', explain: 'Cukup terwakili sebagian.' },
    { num: 6, clue: 'Sakit tak kuat berdiri, sholatnya…', answer: 'Sambil Duduk', icon: 'chair', explain: 'HR. Bukhari no. 1117.' }
  ],

  quickOrderQuiz: [
    { q: 'Gerakan PERTAMA sholat?', options: ['Sujud', 'Berdiri & Takbir', 'Salam'], answer: 1 },
    { q: 'Setelah berdiri & baca Al-Fatihah?', options: ['Rukuk', 'Salam', 'Tahiyat'], answer: 0 },
    { q: 'Setelah I’tidal (berdiri tegak)?', options: ['Takbir', 'Sujud', 'Berbaring'], answer: 1 },
    { q: 'Gerakan TERAKHIR sholat?', options: ['Rukuk', 'Berdiri', 'Salam'], answer: 2 }
  ],

  sortingRounds: [
    {
      title: 'Ronde 1: Hukum Sholat',
      subtitle: 'Pilih keranjang yang tepat!',
      buckets: [
        { id: 'ain', label: 'Fardhu ’Ain', color: 'emerald' },
        { id: 'kifayah', label: 'Fardhu Kifayah', color: 'sky' },
        { id: 'sunnah', label: 'Sunnah', color: 'amber' }
      ],
      items: [
        { text: 'Sholat Dzuhur', answer: 'ain', why: 'Wajib tiap muslim.' },
        { text: 'Sholat Jenazah', answer: 'kifayah', why: 'Wajib bersama.' },
        { text: 'Sholat Dhuha', answer: 'sunnah', why: 'Berpahala di pagi hari.' },
        { text: 'Sholat Maghrib', answer: 'ain', why: 'Termasuk 5 waktu.' },
        { text: 'Sholat Tahajud', answer: 'sunnah', why: 'Sunnah malam hari.' }
      ]
    },
    {
      title: 'Ronde 2: Syarat, Rukun, Batal',
      subtitle: 'Masuk ke keranjang mana?',
      buckets: [
        { id: 'syarat', label: 'Syarat Sah', color: 'sky' },
        { id: 'rukun', label: 'Rukun', color: 'emerald' },
        { id: 'batal', label: 'Pembatal', color: 'rose' }
      ],
      items: [
        { text: 'Menghadap kiblat', answer: 'syarat', why: 'Wajib sebelum sholat.' },
        { text: 'Membaca Al-Fatihah', answer: 'rukun', why: 'Wajib tiap rakaat.' },
        { text: 'Bicara sengaja', answer: 'batal', why: 'Membatalkan sholat.' },
        { text: 'Menutup aurat', answer: 'syarat', why: 'Siap sebelum mulai.' },
        { text: 'Tertawa keras', answer: 'batal', why: 'Sholat harus diulang.' },
        { text: 'Rukuk tenang', answer: 'rukun', why: 'Gerakan wajib sholat.' }
      ]
    }
  ],

  // Slide 14: Funny Detective Game — "Detektif Sholat: Sah atau Batal?"
  detectiveCases: [
    {
      num: 1,
      who: 'Budi',
      scene: 'think',
      title: 'Buru-Buru Main Layangan',
      story: 'Budi lupa baca doa iftitah karena kepikiran layangannya nyangkut di pohon.',
      answer: 'sah',
      punch: 'Tetap SAH! Doa iftitah itu sunnah, tapi lain kali fokus dulu ya, Budi.',
      tag: 'Sunnah vs Rukun'
    },
    {
      num: 2,
      who: 'Rani',
      scene: 'chat',
      title: 'Bisik-Bisik PR',
      story: 'Di tengah rakaat pertama, Rani berbisik: “Eh, besok PR matematika halaman berapa?”',
      answer: 'batal',
      punch: 'BATAL! Nanya PR boleh pas istirahat, bukan pas sholat.',
      tag: 'Pembatal Sholat'
    },
    {
      num: 3,
      who: 'Ali',
      scene: 'sit',
      title: 'Lagi Flu Berat',
      story: 'Kaki Ali lemas karena demam, jadi ia sholat sambil duduk rapi di kursi.',
      answer: 'sah',
      punch: 'SAH! Allah Maha Penyayang, saat sakit boleh duduk (HR. Bukhari 1117).',
      tag: 'Keringanan (Rukhsah)'
    },
    {
      num: 4,
      who: 'Dika',
      scene: 'laugh',
      title: 'Sandal Tertukar',
      story: 'Dika ketawa terbahak-bahak karena melihat sandal temannya beda warna.',
      answer: 'batal',
      punch: 'BATAL! Ketawa keluar suara bikin sholat harus diulang dari takbir.',
      tag: 'Pembatal Sholat'
    },
    {
      num: 5,
      who: 'Siti',
      scene: 'hungry',
      title: 'Perut Bunyi Kruyuk',
      story: 'Gara-gara perutnya bunyi keras, Siti lupa baca tasbih saat rukuk.',
      answer: 'sah',
      punch: 'Tetap SAH! Tasbih rukuk itu sunnah, yang penting rukuknya tenang.',
      tag: 'Bukan Pembatal'
    },
    {
      num: 6,
      who: 'Budi',
      scene: 'snack',
      title: 'Permen Misterius',
      story: 'Budi diam-diam mengunyah permen sisa jajan di tengah rakaat kedua.',
      answer: 'batal',
      punch: 'BATAL! Makan atau minum sengaja saat sholat bikin sholatnya batal.',
      tag: 'Pembatal Sholat'
    },
    {
      num: 7,
      who: 'Tono',
      scene: 'car',
      title: 'Mudik ke Rumah Nenek',
      story: 'Saat perjalanan jauh, keluarga Tono menjamak sholat Dzuhur dengan Ashar.',
      answer: 'sah',
      punch: 'SAH! Dzuhur dan Ashar adalah pasangan jamak yang benar saat safar.',
      tag: 'Jamak Safar'
    },
    {
      num: 8,
      who: 'Rafi',
      scene: 'oops',
      title: 'Hemat Rakaat Subuh',
      story: 'Rafi mau cepat sampai, jadi ia mengqashar sholat Subuh dari 2 jadi 1 rakaat!',
      answer: 'batal',
      punch: 'BATAL! Sholat Subuh (2) dan Maghrib (3) tidak boleh diqashar.',
      tag: 'Aturan Qashar'
    }
  ],

  // EXACT 10 questions & answer key from Lampiran Instrumen Tes of the PDF Report
  reportQuiz: [
    { num: 1, q: 'Hukum sholat lima waktu bagi muslim yang memenuhi syarat adalah …', options: ['Sunnah', 'Fardhu ’ain', 'Fardhu kifayah'], answer: 1, explain: 'Fardhu ’ain: wajib tiap muslim.' },
    { num: 2, q: 'Hukum sholat jenazah adalah …', options: ['Fardhu kifayah', 'Fardhu ’ain', 'Mubah'], answer: 0, explain: 'Fardhu kifayah: wajib bersama.' },
    { num: 3, q: 'Sholat Dhuha hukumnya …', options: ['Wajib', 'Makruh', 'Sunnah'], answer: 2, explain: 'Sunnah: berpahala bila dikerjakan.' },
    { num: 4, q: 'Yang termasuk syarat sah sholat adalah …', options: ['Menghadap kiblat', 'Membaca doa qunut', 'Memakai peci'], answer: 0, explain: 'Menghadap kiblat adalah syarat sah.' },
    { num: 5, q: 'Yang termasuk rukun sholat adalah …', options: ['Doa iftitah', 'Membaca Al-Fatihah', 'Membaca surah pendek'], answer: 1, explain: 'Al-Fatihah wajib di tiap rakaat.' },
    { num: 6, q: 'Yang membatalkan sholat adalah …', options: ['Berbicara dengan sengaja', 'Lupa membaca tasbih rukuk', 'Tidak mengangkat tangan saat takbir'], answer: 0, explain: 'Berbicara sengaja membatalkan sholat.' },
    { num: 7, q: 'Orang sakit yang tidak mampu berdiri …', options: ['Boleh meninggalkan sholat', 'Sholat sambil duduk', 'Cukup berdoa'], answer: 1, explain: 'HR. Bukhari 1117: boleh duduk.' },
    { num: 8, q: 'Sholat yang dapat diqashar oleh musafir yang memenuhi syarat adalah …', options: ['Subuh', 'Maghrib', 'Zuhur'], answer: 2, explain: 'Hanya 4 rakaat (Dzuhur, Ashar, Isya).' },
    { num: 9, q: 'Sholat yang dapat dijamak adalah …', options: ['Zuhur dengan Asar', 'Asar dengan Maghrib', 'Isya dengan Subuh'], answer: 0, explain: 'Pasangan sah: Dzuhur–Ashar & Maghrib–Isya.' },
    { num: 10, q: 'Sumber utama hukum sholat adalah …', options: ['Adat kebiasaan', 'Al-Qur’an dan Sunnah', 'Pendapat pribadi'], answer: 1, explain: 'Al-Qur’an & Sunnah (plus Ijma’ & Qiyas).' }
  ]
};
