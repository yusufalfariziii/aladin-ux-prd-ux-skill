# Acceptance Criteria — Aladin UX

Dokumen ini memecah kriteria penerimaan PRD menjadi pemeriksaan yang bisa dilakukan pada prototype. Kriteria ini adalah target verifikasi, bukan hasil usability testing.

## 1. Kriteria Fungsional

| ID | Kriteria | Langkah verifikasi | Hasil yang diharapkan |
|---|---|---|---|
| AC-01 | Pengguna dapat menemukan opsi Virtual Account dari halaman Bayar & Beli. | Buka Bayar & Beli dan periksa daftar metode. | Virtual Account terlihat dan dapat dipilih. |
| AC-02 | Pengguna dapat mengenali status VA tersedia. | Buka skenario VA tersedia. | Status “Virtual Account tersedia” tampil jelas dan diberi konteks simulasi. |
| AC-03 | Pengguna dapat menuju layar konfirmasi pada skenario tersedia. | Tekan “Lanjutkan Pembayaran”. | Layar Konfirmasi Pembayaran terbuka. |
| AC-04 | Pengguna memperoleh penjelasan saat VA tidak tersedia. | Buka skenario VA tidak tersedia. | Status dan penjelasan tampil jelas. |
| AC-05 | Pengguna dapat menemukan alternatif pembayaran. | Dari layar VA Tidak Tersedia, pilih “Pilih Metode Lain”. | Pilihan QRIS, Transfer Bank, dan E-Wallet terlihat. |
| AC-06 | Pengguna dapat memilih alternatif dan menerima umpan balik simulasi. | Pilih salah satu metode dan tekan lanjutkan. | Metode terpilih ditampilkan; pesan menyatakan tidak ada transaksi nyata. |
| AC-07 | Pengguna dapat kembali ke layar sebelumnya. | Gunakan tombol Kembali pada alur utama. | Layar sebelumnya ditampilkan tanpa kehilangan konteks navigasi yang diperlukan. |
| AC-08 | Prototype tidak menimbulkan kesan pembayaran sungguhan telah dilakukan. | Periksa seluruh pesan status, nomor VA, nominal, dan konfirmasi. | Data contoh dan aksi pembayaran diberi label simulasi. |

## 2. Kriteria UX dan Aksesibilitas Dasar

| ID | Kriteria | Cara verifikasi |
|---|---|---|
| AC-09 | Bahasa mudah dipahami dan tidak menggunakan istilah teknis tanpa penjelasan. | Tinjau label, judul, dan pesan pada lima layar. |
| AC-10 | Status tidak hanya dibedakan melalui warna. | Periksa adanya teks/ikon status yang eksplisit. |
| AC-11 | Kontrol utama memiliki label yang jelas dan fokus keyboard terlihat. | Navigasikan tombol dengan keyboard dan periksa focus state. |
| AC-12 | Tata letak tetap terbaca pada layar sempit. | Uji viewport ponsel dan desktop. |

## 3. Status Verifikasi

Isi kolom ini setelah pemeriksaan dilakukan. Jangan menyatakan “Lulus” tanpa menjalankan langkah verifikasi.

| ID | Status (Lulus/Gagal/Belum diuji) | Bukti / catatan | Tanggal |
|---|---|---|---|
| AC-01 | Belum diuji | — | — |
| AC-02 | Belum diuji | — | — |
| AC-03 | Belum diuji | — | — |
| AC-04 | Belum diuji | — | — |
| AC-05 | Belum diuji | — | — |
| AC-06 | Belum diuji | — | — |
| AC-07 | Belum diuji | — | — |
| AC-08 | Belum diuji | — | — |
| AC-09 | Belum diuji | — | — |
| AC-10 | Belum diuji | — | — |
| AC-11 | Belum diuji | — | — |
| AC-12 | Belum diuji | — | — |

## 4. Batasan

- Prototype merupakan frontend konseptual React + Vite.
- Tidak ada backend, database transaksi, payment gateway, integrasi perbankan, maupun transaksi uang sungguhan.
- Status VA, merchant, nomor VA, dan nominal adalah data simulasi.
- Hasil usability testing harus dilaporkan terpisah dari pemeriksaan fungsional ini.
