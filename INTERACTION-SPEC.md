# Interaction Specification — Aladin UX

## 1. Tujuan

Dokumen ini mendefinisikan perilaku layar dan transisi utama pada prototype pembayaran VA.

## 2. Daftar Layar dan Perilaku

| ID | Layar | Tujuan | Interaksi |
|---|---|---|---|
| INT-01 | Beranda | Menjadi titik awal dan pintu demonstrasi. | Shortcut Bayar & Beli; pintasan skenario VA tersedia/tidak tersedia. |
| INT-02 | Bayar & Beli | Menampilkan pilihan metode. | Virtual Account membuka skenario VA tersedia; pintasan membuka skenario VA tidak tersedia; metode lain membuka pilihan alternatif. |
| INT-03 | Virtual Account | Menampilkan informasi VA tersedia. | Salin nomor VA contoh; lanjutkan ke konfirmasi; buka skenario tidak tersedia untuk demonstrasi. |
| INT-04 | Konfirmasi Pembayaran | Memeriksa detail sebelum aksi akhir simulasi. | Konfirmasi (Simulasi) hanya menampilkan feedback; tombol kembali kembali ke VA. |
| INT-05 | VA Tidak Tersedia | Menjelaskan status tidak tersedia dan alternatif. | Pilih Metode Lain membuka daftar pilihan. |
| INT-06 | Metode Pembayaran | Memilih alternatif saat VA tidak tersedia. | Pilih QRIS/Transfer Bank/E-Wallet; lanjutkan menampilkan feedback simulasi; kembali ke layar sebelumnya. |

## 3. Alur Utama

### A. VA tersedia
Beranda → Bayar & Beli → Virtual Account → Konfirmasi Pembayaran → Feedback simulasi.

Expected behavior:
1. Pengguna dapat mengenali status VA tersedia.
2. Nomor VA dan nominal diberi label data simulasi.
3. Pengguna memeriksa detail sebelum konfirmasi.
4. Konfirmasi tidak mengirim pembayaran dan menampilkan penjelasan simulasi.

### B. VA tidak tersedia
Beranda atau Bayar & Beli → VA Tidak Tersedia → Metode Pembayaran → Feedback pemilihan simulasi.

Expected behavior:
1. Status tidak tersedia dinyatakan secara eksplisit.
2. Penjelasan menyatakan bahwa kondisi tersebut hanya skenario prototype.
3. Pengguna dapat menemukan pilihan alternatif.
4. Pemilihan metode tidak mengeksekusi transaksi nyata.

## 4. Navigation and State

- Navigasi layar dikelola melalui state React lokal.
- Tombol kembali mengikuti riwayat layar sebelumnya.
- Shortcut Beranda mengembalikan layar ke halaman awal.
- Setiap pergantian layar mengembalikan scroll ke bagian atas.
- State pilihan metode alternatif hanya berlaku selama sesi prototype.
- Refresh browser mengembalikan prototype ke state awal; tidak ada persistensi backend.

## 5. Error, Empty, and Feedback States

- Jika pengguna masuk ke VA tidak tersedia, tampilkan pesan status dan pilihan langkah berikutnya.
- Jika metode alternatif dipilih, tampilkan metode yang dipilih dan penjelasan bahwa aksi hanya simulasi.
- Jangan menampilkan loading atau status jaringan yang mengesankan pemeriksaan bank real-time.
- Tidak ada pembayaran atau penyimpanan transaksi sesungguhnya.

## 6. Microcopy Baseline

| Kondisi | Copy |
|---|---|
| VA tersedia | “Virtual Account tersedia” |
| VA tidak tersedia | “Virtual Account tidak tersedia” |
| Penjelasan | “Pada skenario ini, metode Virtual Account belum dapat digunakan. Kamu masih dapat melihat pilihan pembayaran lain.” |
| Aksi alternatif | “Pilih Metode Lain” |
| Konfirmasi | “Konfirmasi (Simulasi)” |
| Feedback | “Ini hanya simulasi dan belum melakukan transaksi.” |

## 7. Known Limitations

- Data transaksi, merchant, nomor VA, dan nominal merupakan data contoh.
- Tidak ada backend, database, pembayaran, atau integrasi pihak ketiga.
- Beberapa elemen navigasi hanya bersifat konseptual.
