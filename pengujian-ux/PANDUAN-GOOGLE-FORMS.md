# Panduan Membuat Google Forms — Kuesioner Usability Aladin

## Tujuan

Membuat form untuk menampung jawaban setelah partisipan mencoba prototype Aladin. Kuesioner lengkap ada di `KUESIONER-USABILITY.md` dan versi cetaknya bisa dibuat dari dokumen Word pendamping.

## Struktur Google Form

### Form settings
- Judul: **Kuesioner Usability Prototype Aladin**
- Deskripsi: Prototype merupakan simulasi, bukan layanan perbankan aktif. Jangan memasukkan PIN, OTP, password, nomor rekening, atau data finansial pribadi.
- Aktifkan pertanyaan wajib untuk persetujuan, kode partisipan, SUS 1–10, dan pertanyaan UX 11–15.
- Jangan meminta alamat email atau nama lengkap bila tidak diperlukan.
- Jangan mengumpulkan data identitas pribadi.

### Section 1 — Persetujuan dan profil
1. Persetujuan ikut evaluasi — pilihan ganda: Ya / Tidak. Jika Tidak, akhiri form.
2. Izin dokumentasi opsional — Ya / Tidak.
3. Kode partisipan — U1 / U2 / U3.
4. Rentang usia — di bawah 18; 18–20; 21–25; 26–30; di atas 30; memilih tidak menjawab.
5. Frekuensi belanja online — sering; kadang-kadang; belum pernah.
6. Pengalaman mobile banking — pernah; belum pernah.
7. Pengalaman VA — sering; pernah; pernah mendengar; belum pernah.
8. Perangkat/browser, tanggal dan waktu sesi.
9. Prototype yang digunakan — PRD Only / PRD + UX Skill.

### Section 2 — SUS (10 pernyataan)
Gunakan jenis pertanyaan **Linear scale 1–5**, dengan label 1 = Sangat Tidak Setuju dan 5 = Sangat Setuju.

Masukkan 10 pernyataan di Section C dalam [KUESIONER-USABILITY.md](KUESIONER-USABILITY.md). Jangan membalik item atau mengubah urutan karena perhitungan SUS bergantung pada item ganjil/genap.

### Section 3 — Penilaian khusus VA
Masukkan item 11–15 dari Section D sebagai Linear scale 1–5. Item ini tidak dimasukkan ke skor SUS.

### Section 4 — Pertanyaan terbuka
Gunakan tipe Paragraph untuk empat pertanyaan terbuka di Section E.

## Setelah form dibagikan

1. Klik Send dan bagikan link kepada partisipan yang sesuai.
2. Simpan screenshot pengiriman/penyebaran yang menunjukkan form benar-benar dibagikan. Samarkan nomor telepon dan identitas pribadi.
3. Setelah respons masuk, buka tab Responses dan ekspor ke Google Sheets/Excel.
4. Simpan respons dengan kode anonim U1, U2, U3.
5. Unggah screenshot distribusi, ringkasan respons, dan analisis ke folder pengumpulan.
