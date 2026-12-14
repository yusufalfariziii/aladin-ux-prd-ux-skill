# AGENTS.md — Instruksi Pengembangan Aladin UX

## 1. Baca Dokumen Sebelum Mengubah Project

Urutan acuan:
1. `README.md` — Product Requirements Document (PRD).
2. `UX-SPEC.md` — konteks pengguna, kebutuhan, dan prinsip UX.
3. `DESIGN-SYSTEM.md` — token dan aturan visual.
4. `INTERACTION-SPEC.md` — alur dan perilaku interaksi.
5. `ACCEPTANCE-CRITERIA.md` — kriteria yang harus diverifikasi.
6. Dokumen ini — aturan agent dan alur kerja.
7. `UX-SKILL.md` — proses kerja UX terperinci.

Jika instruksi bertentangan, jangan menebak. Pertahankan batasan PRD dan minta keputusan pemilik project.

## 2. Tujuan Project

Membuat prototype konseptual pengalaman pembayaran belanja online pada Aladin, khususnya:
- menemukan metode pembayaran;
- memahami apakah VA tersedia;
- memahami arahan ketika VA tidak tersedia;
- memilih alternatif dan menavigasi alur dengan mudah.

## 3. Aturan Data dan Riset

- Gunakan hanya temuan yang benar-benar tercatat pada WS5–WS8.
- Pola kebutuhan VA terutama berasal dari R2 dan R3.
- Jawaban R1 mengenai pengalaman membutuhkan VA tidak konsisten; jangan menjadikannya bukti utama.
- Persona Rani adalah nama samaran/persona komposit.
- Jangan mengarang hasil usability testing, angka, kutipan, profil, atau komentar partisipan.
- Bedakan dengan jelas antara temuan wawancara, asumsi desain, hasil inspeksi, dan hasil usability testing.

## 4. Batasan Produk dan Keamanan

- Prototype bukan aplikasi perbankan produksi.
- Jangan menambahkan pembayaran nyata, payment gateway, koneksi rekening, autentikasi, backend transaksi, atau database transaksi tanpa persetujuan perubahan scope.
- Jangan meminta atau menyimpan PIN, OTP, kata sandi, token, atau data finansial pribadi.
- Seluruh merchant, nomor VA, nominal, dan status pembayaran harus tetap ditandai sebagai simulasi.
- Jangan menyatakan transaksi berhasil; prototype hanya memberikan umpan balik simulasi.

## 5. Stack dan Struktur

- React 18, Vite 6, JavaScript/JSX, CSS.
- Aplikasi berada pada `apps/web/`.
- Jalankan perintah dari `apps/web/`:

```bash
npm install
npm run dev
npm run build
npm run preview
```

Jangan commit `node_modules/` atau `dist/`. Pertahankan base path GitHub Pages `/aladin-ux-prd-ux-skill/`.

## 6. Alur Kerja Agent

### Sebelum perubahan
1. Identifikasi kebutuhan pengguna dan requirement terkait.
2. Baca spesifikasi layar/interaksi yang relevan.
3. Periksa struktur dan pola kode yang sudah ada.
4. Tentukan file terdampak dan risiko regresi.

### Saat perubahan
1. Implementasikan perubahan sekecil mungkin.
2. Gunakan komponen dan pola React yang konsisten.
3. Pertahankan bahasa Indonesia dan terminologi VA.
4. Pastikan setiap tombol memiliki aksi yang nyata dalam prototype.
5. Pertahankan akses keyboard, focus state, kontras, dan responsivitas.
6. Jangan menambah fitur yang tidak diminta atau tidak punya dasar kebutuhan.

### Setelah perubahan
1. Jalankan `npm run build`.
2. Uji alur VA tersedia dan VA tidak tersedia.
3. Uji tombol kembali, pemilihan metode, dan pesan simulasi.
4. Cocokkan hasil dengan `ACCEPTANCE-CRITERIA.md`.
5. Perbarui `Changelog.md`.
6. Laporkan perubahan dan bukti yang benar-benar diperoleh.

## 7. Format Laporan

- **Tujuan perubahan**
- **Requirement terkait**
- **File yang diubah**
- **Validasi yang dijalankan dan hasilnya**
- **Hal yang belum diuji**
- **Dampak atau batasan**

Build yang berhasil tidak otomatis berarti seluruh usability telah terbukti.
