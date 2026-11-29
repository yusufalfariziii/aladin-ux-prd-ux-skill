# UX Skill — Aladin UX

> Pedoman kerja UX untuk merancang, mengevaluasi, dan mengembangkan prototype pengalaman pembayaran Virtual Account (VA).

## 1. Tujuan dan Penggunaan

Skill ini menjadi acuan saat menganalisis kebutuhan pengguna, menyusun user flow, membuat wireframe, membangun prototype, dan mengevaluasi pengalaman pembayaran VA. Gunakan bersama PRD pada `README.md` dan instruksi repository pada `agent.md`.

Fokus desain:
- Metode pembayaran mudah ditemukan.
- Status ketersediaan VA mudah dipahami.
- Ada informasi dan pilihan langkah berikutnya saat VA tidak tersedia.
- Alur sederhana, konsisten, dan tidak membuat pengguna menebak.

## 2. Prinsip Kerja

1. **Berangkat dari bukti.** Gunakan informasi yang benar-benar ada pada wawancara, worksheet, dan PRD. Jangan mengarang kutipan, angka, atau perilaku.
2. **Bedakan fakta dan interpretasi.** Tandai temuan pengguna, kesimpulan analisis, dan asumsi yang masih perlu diuji.
3. **Jaga keterlacakan.** Keputusan desain harus terhubung dengan UX requirement, temuan, atau batasan proyek.
4. **Utamakan kebutuhan utama.** UX-01 sampai UX-03 berprioritas P1; UX-04 dan UX-05 P2; UX-06 P3.
5. **Gunakan bahasa yang jelas.** Label dan pesan harus langsung menjelaskan keadaan serta tindakan berikutnya.
6. **Jujur terhadap batas prototype.** Status VA, nomor VA, merchant, nominal, dan konfirmasi adalah simulasi, bukan data real-time.
7. **Iteratif dan terdokumentasi.** Setiap perubahan penting harus memiliki alasan dan dicatat di changelog.

## 3. Konteks Riset yang Wajib Dipertahankan

- R2 dan R3 pernah membutuhkan VA untuk belanja online, menganggap VA lebih mudah, pernah mencari VA, dan menyebut akan menggunakan aplikasi mobile banking lain ketika VA tidak tersedia.
- Jawaban R1 tentang pengalaman membutuhkan VA tidak konsisten, sehingga tidak digunakan sebagai bukti utama pola kebutuhan VA.
- Penelitian melibatkan tiga responden. Temuan tidak boleh digeneralisasi sebagai gambaran seluruh pengguna Aladin.
- Persona Rani adalah nama samaran/persona komposit yang terutama mewakili pola dari R2 dan R3, bukan identitas responden asli.

Jika sumber wawancara atau worksheet yang dibutuhkan tidak tersedia, nyatakan keterbatasannya. Jangan mengisi celah seolah-olah memiliki bukti.

## 4. Baseline UX Requirements

| ID | Requirement | Prioritas |
|---|---|---|
| UX-01 | Informasi metode pembayaran yang tersedia harus jelas agar pengguna dapat menentukan metode yang sesuai. | P1 — Tinggi |
| UX-02 | Ketersediaan VA harus jelas agar pengguna mengetahui apakah pembayaran dapat dilakukan melalui Aladin. | P1 — Tinggi |
| UX-03 | Saat VA tidak tersedia, pengguna membutuhkan informasi dan alternatif yang jelas untuk menentukan langkah berikutnya. | P1 — Tinggi |
| UX-04 | Alur pembayaran perlu sederhana dan mudah dipahami. | P2 — Sedang |
| UX-05 | Akses ke riwayat transaksi sebelumnya perlu jelas. | P2 — Sedang |
| UX-06 | Batas atau periode ketersediaan riwayat transaksi perlu dijelaskan dengan mudah. | P3 — Rendah |

Pertahankan ID dan prioritas requirement. Jika diubah, catat alasan, sumber pendukung, dampak ke layar, dan acceptance criteria.

## 5. Alur Kerja UX

### Tahap A — Pahami konteks
1. Baca PRD, skill ini, `agent.md`, serta wireframe yang relevan.
2. Pastikan tujuan pekerjaan, pengguna sasaran, platform, dan hasil yang diminta.
3. Periksa in-scope dan out-of-scope.
4. Catat pertanyaan yang belum terjawab.

**Output:** ringkasan konteks, tujuan, batasan, dan pertanyaan terbuka.

### Tahap B — Analisis pengguna dan masalah
1. Baca sumber wawancara/worksheet yang tersedia.
2. Kelompokkan temuan berdasarkan tujuan, kebutuhan, hambatan, dan perilaku.
3. Catat kode responden atau sumber yang mendukung setiap temuan.
4. Pisahkan pola konsisten dari jawaban yang tidak konsisten.
5. Rumuskan problem statement secara netral dan berpusat pada pengguna.

**Output:** ringkasan bukti, problem statement, dan kebutuhan pengguna yang dapat ditelusuri.

### Tahap C — Definisikan pengalaman
1. Gunakan UX-01–UX-06 sebagai baseline.
2. Tentukan tugas utama dan informasi yang harus dipahami pengguna.
3. Susun user flow untuk kondisi VA tersedia dan VA tidak tersedia.
4. Tampilkan titik keputusan, respons sistem, dan jalur kembali.
5. Tampilkan alternatif sebagai pilihan konseptual, bukan klaim integrasi layanan.

**Output:** user flow dan pemetaan requirement ke langkah pengguna.

### Tahap D — Rancang struktur dan wireframe
1. Susun informasi menurut urutan keputusan pengguna.
2. Tempatkan metode pembayaran pada area yang mudah ditemukan.
3. Buat status VA jelas dan tidak ambigu.
4. Saat VA tidak tersedia, jelaskan kondisinya dan berikan langkah berikutnya.
5. Gunakan label tombol yang menjelaskan hasil tindakannya.
6. Jaga konsistensi header, kartu, ikon, warna, navigasi, dan tombol.
7. Tandai data contoh dan simulasi pada layar terkait.

**Output:** wireframe, daftar komponen, dan hubungan layar terhadap requirement.

### Tahap E — Bangun prototype
1. Gunakan React dan Vite di folder `apps/web/`.
2. Pertahankan komponen dan state agar mudah dipahami serta dirawat.
3. Implementasikan navigasi dan interaksi sesuai PRD.
4. Jangan menambah backend, API pembayaran, autentikasi nyata, atau penyimpanan data sensitif.
5. Tampilkan pesan simulasi pada data dan tindakan yang berpotensi disangka transaksi nyata.
6. Periksa tampilan di layar ponsel dan desktop.

**Output:** prototype yang bisa dijalankan, source code, dan catatan implementasi.

### Tahap F — Evaluasi dan iterasi
1. Siapkan tugas uji untuk mencari VA, membaca status, dan memilih alternatif.
2. Amati apakah pengguna menyelesaikan tugas tanpa bantuan.
3. Catat kesalahan, keraguan, pertanyaan, dan komentar secara terpisah.
4. Jangan mengklaim hasil usability sebelum pengujian benar-benar dilakukan.
5. Kelompokkan masalah berdasarkan dampak dan frekuensi.
6. Prioritaskan perbaikan, lalu uji ulang.
7. Catat perubahan dan alasan pada `changelog.md`.

**Output:** catatan evaluasi, daftar perbaikan, dan status acceptance criteria.

## 6. Panduan User Flow

### VA tersedia
Bayar & Beli → Virtual Account → Konfirmasi Pembayaran → Umpan balik konfirmasi simulasi.

Pengguna harus dapat menemukan VA, memahami status pada skenario prototype, memeriksa detail, dan menerima umpan balik yang menyebut tindakan hanya simulasi.

### VA tidak tersedia
Bayar & Beli → VA Tidak Tersedia → Metode Pembayaran → Pilih metode alternatif → Umpan balik pemilihan simulasi.

Pengguna harus memahami kondisi, melihat pilihan alternatif, mengetahui langkah selanjutnya, dan dapat kembali.

## 7. Panduan Konten dan Microcopy

- Gunakan Bahasa Indonesia yang singkat, langsung, dan mudah dipahami.
- Judul menyatakan keadaan layar.
- Pesan status menjelaskan keadaan dan konsekuensinya.
- Tombol menggunakan kata kerja dan hasil yang jelas.
- Hindari pesan umum seperti "Terjadi kesalahan" tanpa arahan.
- Jangan gunakan klaim "berhasil membayar" atau "transaksi berhasil" untuk aksi simulasi.
- Jangan menyatakan ketersediaan metode secara real-time.

Contoh microcopy:
- **Status:** "Virtual Account tidak tersedia pada simulasi ini."
- **Penjelasan:** "Kamu masih dapat melihat pilihan metode pembayaran lain."
- **Aksi:** "Pilih Metode Lain"

Contoh ini merupakan pola bahasa prototype, bukan informasi aktual tentang layanan Aladin.

## 8. Panduan UI dan Aksesibilitas Dasar

- Ikuti arah visual PRD: nuansa biru, kartu putih bersudut membulat, ikon layanan, dan navigasi bawah konseptual.
- Jaga hierarki visual antara judul, status, rincian, dan aksi utama.
- Gunakan teks yang terbaca dan kontras memadai.
- Jangan mengandalkan warna saja untuk membedakan status; sertakan label atau ikon.
- Beri label yang jelas pada kontrol interaktif.
- Pastikan urutan fokus keyboard logis dan indikator fokus terlihat.
- Gunakan struktur heading yang masuk akal dan teks alternatif untuk gambar informatif.
- Periksa viewport kecil agar teks dan tombol tidak terpotong.
- Hormati preferensi reduced motion bila memakai animasi.

## 9. Standar Prototype dan Teknis

- Framework: React.
- Build tool: Vite.
- Bahasa: JavaScript/JSX.
- Styling: CSS responsif.
- Lokasi aplikasi: `apps/web/`.
- Entry point: `apps/web/src/main.jsx`.
- Komponen utama: `apps/web/src/App.jsx`.
- Styles: `apps/web/src/styles.css`.
- Build output: `apps/web/dist/`.

Perintah dijalankan dari folder aplikasi: `npm install`, `npm run dev`, `npm run build`, dan `npm run preview`.

Kualitas minimum:
- Build tidak menghasilkan error.
- Navigasi utama dapat digunakan.
- State yang ditampilkan sesuai pilihan pengguna.
- Setiap tombol memiliki aksi yang jelas.
- Data transaksi diberi label simulasi.
- Tidak ada kredensial, PIN, OTP, token, atau data rekening nyata.
- Dependency baru hanya ditambahkan bila ada kebutuhan yang jelas.

## 10. Acceptance Criteria Baseline

| ID | Kriteria |
|---|---|
| AC-01 | Pengguna dapat menemukan opsi Virtual Account dari halaman Bayar & Beli. |
| AC-02 | Pengguna dapat mengenali status VA tersedia pada skenario prototype. |
| AC-03 | Pengguna dapat melanjutkan dari VA tersedia ke layar konfirmasi. |
| AC-04 | Pengguna memperoleh informasi yang jelas ketika VA tidak tersedia. |
| AC-05 | Pengguna dapat menemukan alternatif setelah membaca pesan VA tidak tersedia. |
| AC-06 | Pengguna dapat memilih metode alternatif dan melihat umpan balik simulasi. |
| AC-07 | Navigasi kembali dapat digunakan. |
| AC-08 | Prototype tidak memberi kesan bahwa pembayaran sungguhan telah dilakukan. |

Verifikasi kriteria melalui pemeriksaan kode atau pengujian langsung. Tandai yang belum diuji sebagai belum terverifikasi.

## 11. Format Hasil Kerja

Setiap perubahan UX atau aplikasi harus mencatat:
1. **Tujuan:** kebutuhan atau masalah yang ditangani.
2. **Dasar:** requirement dan sumber bukti.
3. **Perubahan:** layar, alur, komponen, atau kode.
4. **Validasi:** cara pemeriksaan dan hasil aktual.
5. **Batasan:** hal yang belum diuji atau belum termasuk.
6. **Changelog:** ringkasan perubahan yang dapat ditelusuri.

## 12. Larangan

- Mengarang temuan, kutipan wawancara, responden, angka, atau hasil usability.
- Mengubah persona komposit menjadi seolah pengguna nyata.
- Menganggap jawaban R1 sebagai bukti utama kebutuhan VA.
- Menggeneralisasi tiga responden sebagai seluruh pengguna Aladin.
- Mengklaim integrasi Aladin/bank/payment gateway atau transaksi nyata.
- Mengumpulkan PIN, OTP, password, token, atau data finansial sensitif.
- Mengubah prioritas UX tanpa alasan.
- Menghapus alur penting tanpa menjelaskan dampaknya.
- Mengklaim build, deployment, atau evaluasi berhasil sebelum memeriksa hasilnya.
