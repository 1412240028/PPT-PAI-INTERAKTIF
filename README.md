# Sholatku, Kewajibanku! — Website PPT Interaktif Anak SD

Website presentasi interaktif (berjalan **100% offline**, **tanpa emoji**, dengan **ikon vektor SVG duotone & animasi interaktif**) untuk membantu mengajar anak-anak SD mengenai topik laporan UAS Pendidikan Agama Islam:

> **Sholatku, Kewajibanku: Edukasi Hukum Sholat bagi Masyarakat**  
> Tema: *Hukum Islam: Konsep, Sumber, dan Tujuan* (Mazhab Syafi’i)  
> Dosen Pembimbing: Sita Isna Malyuna, M.Pd.  
> Program Studi Teknik Informatika, Fakultas Teknik, Universitas PGRI Ronggolawe Tuban · 2026

## Cara Membuka
1. Cukup **klik dua kali** file `index.html` menggunakan browser modern (Chrome, Edge, atau Firefox).
2. Tekan tombol **⛶** atau tombol keyboard **`F`** untuk mode layar penuh di proyektor kelas.
3. Tidak butuh koneksi internet untuk seluruh fitur, efek suara, animasi, dan gambar ilustrasi! *(Google Fonts otomatis memakai font sistem yang rapi bila sedang offline.)*

## Pintasan Keyboard Pengajar
- `→` : Slide berikutnya
- `←` : Slide sebelumnya
- `M` : Peta Belajar (Menu)
- `H` : Beranda (Cover)
- `F` : Layar Penuh (Fullscreen)

## Fitur & Isi 15 Slide
1. **Beranda**: Cover ilustrasi cerita anak SD + tombol *Info Kelompok*.
2. **Peta Belajar (Menu Interaktif)**: 12 kotak warna-warni bertanda progres.
3. **Kenalan dengan Sholat & Sumber Hukum**: Kartu cerita klik-buka (termasuk HR. Abu Dawud no. 495 tentang usia 7 tahun), 4 sumber hukum (Al-Qur’an, Sunnah, Ijma’, Qiyas), & pemilih dalil interaktif.
4. **4 Tingkatan Hukum Sholat**: Fardhu ’Ain, Fardhu Kifayah, Sunnah Muakkad *(catatan mazhab Syafi’i & Hanafi untuk Witir)*, dan Sunnah + tebak cepat.
5. **5 Waktu Sholat & Jumlah Rakaat**: Panorama langit interaktif dari Subuh sampai Isya (`2+4+4+3+4 = 17 rakaat`) & ceklis harian.
6. **9 Langkah Wudhu**: Penanda **Rukun** vs **Sunnah**, progres tetes air, & modal Doa Setelah Wudhu.
7. **Syarat Sah, Rukun & Pembatal Sholat**: 3 tab interaktif + kotak *Bukan Pembatal*.
8. **8 Urutan Gerakan Sholat**: Ilustrasi SVG khusus tiap gerakan + bacaan + **Demo Otomatis** untuk praktik bersama kelas.
9. **Keringanan (Rukhsah)**: Sholat saat sakit (HR. Bukhari no. 1117) + **Simulator Jamak & Qashar** untuk musafir.
10. **Game 1 — Tebak-Tebakan**: 6 kartu flip 3D berhadiah bintang.
11. **Game 2 — Urutkan Gerakan**: Mode susun puzzle 8 urutan + tantangan cepat 4 soal.
12. **Game 3 — Pilah Cepat**: 2 ronde klasifikasi (Hukum Sholat & Syarat/Rukun/Pembatal).
13. **Kuis Utama (10 Soal Laporan UAS)**: Sama persis dengan *Lampiran Instrumen Tes* di laporan! Mendukung **Mode Latihan**, **Pre-Test (Tes Awal)**, dan **Post-Test (Tes Akhir)** dengan rumus `Skor = Benar × 10` serta perbandingan kenaikan skor (target `+20 poin`).
14. **Game 4 — Detektif Sholat (Lucu & Interaktif)**: 8 kasus komik sehari-hari (*Buru-Buru Main Layangan, Bisik-Bisik PR, Sandal Tertukar, Perut Bunyi Kruyuk, Permen Misterius*, dll.) dengan maskot SVG berekspresi dinamis, stempel animasi **SAH! / BATAL!**, dan efek suara lucu (*stamp, gavel, boing*).
15. **Penutup & Daftar Pustaka**: Pertanyaan diskusi, data konteks survei Alvara (2019), susunan tim kelompok, & daftar pustaka lengkap.

## Struktur File
```text
PAI/
├── index.html          # Struktur 15 slide interaktif
├── modul.html          # Modul pengajar cetak A4 / PDF (interaktif + kunci jawaban)
├── MODUL_PENGAJAR.md   # Naskah bicara & panduan mengajar (Markdown)
├── css/styles.css      # Desain 2 warna (Emerald & Amber), bold & animasi
├── js/
│   ├── icons.js        # Library ikon vektor SVG duotone (tanpa emoji)
│   ├── data.js         # Materi ringkas SD, dalil, game & 10 soal laporan
│   ├── audio.js        # Efek suara Web Audio API (tanpa MP3 eksternal)
│   ├── illustrations.js# Ilustrasi vektor SVG 8 gerakan sholat
│   └── app.js          # Mesin slide, animasi, game, kuis, skor & konfeti
└── assets/             # Ilustrasi storybook anak SD
    ├── cover_kids.jpg
    ├── prayer_sky.jpg
    ├── wudhu_boy.jpg
    └── rukhsah_scene.jpg
```
