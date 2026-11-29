# Agent Instructions — Aladin UX

Dokumen ini mengatur cara AI coding agent atau kontributor bekerja di repository **PRD Only + UX Skill**. Ikuti instruksi ini sebelum mengubah dokumentasi, wireframe, atau source code.

## 1. Baca Sebelum Bekerja

Urutan membaca:
1. `README.md` — PRD, konteks riset, ruang lingkup, UX requirements, user flow, acceptance criteria, dan batasan teknis.
2. `UX-SKILL.md` — proses UX, grounding riset, requirement traceability, desain, prototype, dan evaluasi.
3. `agent.md` — instruksi repository dan workflow agent.
4. `wireframe/` — rancangan lima layar.
5. Source code pada `apps/web/` bila tugas menyentuh implementasi.

Jika ada konflik, jangan diam-diam memilih salah satu. Jelaskan konflik dan gunakan PRD serta arahan terbaru pemilik proyek sebagai dasar.

## 2. Tujuan Project

Project ini adalah prototype konseptual pengalaman pembayaran belanja online pada aplikasi Aladin dengan fokus Virtual Account (VA). Tujuannya: metode mudah ditemukan, status VA jelas, ada alternatif saat VA tidak tersedia, dan alur tetap sederhana.

Baseline requirement adalah UX-01 sampai UX-06 pada PRD. Pertahankan ID dan prioritasnya.

## 3. Batasan Wajib

- Aplikasi ini bukan aplikasi perbankan produksi.
- Tidak ada backend, database transaksi, payment gateway, atau integrasi ke sistem Aladin.
- Merchant, nomor VA, nominal, status, dan konfirmasi pembayaran merupakan data simulasi.
- Jangan mengklaim transaksi sungguhan dibuat, dikirim, atau diselesaikan.
- Jangan meminta atau menyimpan PIN, OTP, password, token, nomor rekening nyata, atau data finansial sensitif.
- Jangan menambah integrasi eksternal atau scope baru tanpa arahan pemilik proyek.
- Riset melibatkan tiga responden; R2 dan R3 merupakan pola utama kebutuhan VA. Jawaban R1 mengenai pengalaman VA tidak konsisten.
- Persona Rani adalah nama samaran/persona komposit.

## 4. Struktur Repository

```text
.
├── README.md
├── UX-SKILL.md
├── agent.md
├── changelog.md
├── .github/workflows/pages.yml
├── apps/web/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
└── wireframe/
    ├── wireframe-01.svg
    ├── wireframe-02.svg
    ├── wireframe-03.svg
    ├── wireframe-04.svg
    └── wireframe-05.svg
```

## 5. Stack dan Perintah

- React 18, Vite 6, JavaScript/JSX, CSS.
- Node.js 22 pada GitHub Actions.
- Perintah dijalankan dari direktori aplikasi:

```bash
cd apps/web
npm install
npm run dev
npm run build
npm run preview
```

Build output ada di `apps/web/dist/`. Jangan commit `node_modules/` atau folder build `dist/`.

## 6. Workflow Tugas

**Sebelum mengedit**
1. Pahami permintaan dan tentukan file terdampak.
2. Hubungkan perubahan dengan PRD/UX Skill dan requirement terkait.
3. Periksa implementasi yang sudah ada agar tidak membuat duplikasi atau merusak alur.
4. Jika sumber data tidak tersedia, nyatakan kekurangannya.

**Saat mengedit**
1. Buat perubahan sekecil mungkin yang memenuhi kebutuhan.
2. Gunakan pola React yang ada dan hindari dependency baru tanpa alasan.
3. Pertahankan konsistensi warna, komponen, istilah, dan navigasi.
4. Pastikan tombol memiliki perilaku yang jelas.
5. Beri label simulasi pada area pembayaran.
6. Buat tampilan responsif.
7. Jangan menambah scope di luar permintaan tanpa menjelaskan alasannya.

**Setelah mengedit**
1. Jalankan `npm run build` bila lingkungan memungkinkan.
2. Periksa skenario VA tersedia dan tidak tersedia.
3. Periksa tombol kembali, pemilihan alternatif, dan feedback simulasi.
4. Periksa error yang dapat diamati.
5. Perbarui `changelog.md` dengan perubahan yang benar-benar dilakukan.
6. Laporkan file berubah, tes yang dijalankan, hasil, dan batasan.

## 7. Standar Kode

- Gunakan nama komponen, fungsi, dan variabel yang deskriptif.
- Jaga komponen mudah dibaca dan hindari duplikasi.
- Gunakan semantic HTML dan label yang jelas.
- Pastikan kontrol dapat diakses dengan keyboard.
- Letakkan styling bersama di `styles.css`.
- Jangan memasukkan rahasia atau data pengguna ke repository.
- Pertahankan Vite base path `/aladin-ux-prd-ux-skill/` untuk deployment repository ini.

## 8. GitHub Pages

Workflow berada di `.github/workflows/pages.yml`. Workflow menggunakan Node.js 22, menginstal dependency di `apps/web/`, menjalankan build, mengunggah `apps/web/dist/`, lalu deploy ke GitHub Pages.

Base path Vite harus cocok dengan nama repository: `/aladin-ux-prd-ux-skill/`.

URL deployment yang direncanakan:
https://yusufalfariziii.github.io/aladin-ux-prd-ux-skill/

Verifikasi status melalui tab Actions dan URL Pages. Keberadaan workflow saja bukan bukti deployment berhasil.

## 9. Aturan Dokumentasi

- `README.md` adalah PRD utama.
- `UX-SKILL.md` memuat pedoman kerja UX.
- `agent.md` memuat instruksi agent/kontributor.
- `changelog.md` mencatat perubahan aktual, bukan rencana yang belum dilakukan.
- Wireframe harus sesuai dengan layar dan alur pada PRD.

## 10. Format Laporan

Gunakan format:
- **Dikerjakan:** ringkasan hasil.
- **File berubah:** path file yang diperbarui.
- **Validasi:** perintah/skenario dan hasil aktual.
- **Belum diverifikasi:** hal yang belum diuji.
- **Catatan:** dampak terhadap PRD/UX requirement atau batas project.

Jangan mengatakan semua fungsi berhasil hanya karena build berhasil. Build tidak menggantikan pengujian interaksi.
