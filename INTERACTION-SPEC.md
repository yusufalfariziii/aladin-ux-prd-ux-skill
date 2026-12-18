# Interaction Specification — Prototype B (PRD + UX Skill)

## 1. Tujuan

Mendefinisikan perilaku Prototype B yang dikembangkan sebagai versi peningkatan di atas baseline Prototype A.

## 2. Identitas

- Prototype A: PRD Only — baseline.
- Prototype B: PRD + UX Skill — versi peningkatan kejelasan status VA, alternatif, CTA, feedback, dan navigasi.

## 3. Daftar Layar

| ID | Layar | Perilaku Prototype B |
|---|---|---|
| INT-01 | Beranda | Menampilkan label Prototype B dan shortcut skenario VA tersedia/tidak tersedia. |
| INT-02 | Bayar & Beli | Menyediakan akses ke VA serta shortcut yang jelas menuju skenario tidak tersedia. |
| INT-03 | Virtual Account | Memperlihatkan status tersedia serta data contoh/simulasi. |
| INT-04 | Konfirmasi Pembayaran | Menunjukkan ringkasan dan feedback konfirmasi simulasi; tidak memproses transaksi. |
| INT-05 | VA Tidak Tersedia | Menampilkan status, arti kondisi, konsekuensi, langkah berikutnya, dan preview tiga alternatif. |
| INT-06 | Metode Pembayaran | Menjelaskan fungsi dan kebutuhan QRIS, Transfer Bank, dan E-Wallet; pengguna harus memilih satu metode. |
| INT-07 | Feedback Pilihan | Menampilkan ringkasan metode terpilih, data pesanan contoh, langkah berikutnya, dan disclaimer. |

## 4. Alur VA Tidak Tersedia

Beranda/Bayar & Beli → VA Tidak Tersedia → Lihat dan Pilih Metode Alternatif → pilih metode → Lanjutkan dengan metode terpilih → Ringkasan Pilihan Simulasi.

Pada layar VA Tidak Tersedia, Prototype B menjelaskan:
1. Keadaan: Virtual Account belum dapat digunakan pada skenario ini.
2. Arti: pengguna belum dapat melanjutkan dengan VA untuk pesanan contoh.
3. Tindakan: lihat alternatif, pilih metode, periksa ringkasan.
4. Batasan: ini skenario prototype, bukan pemeriksaan layanan bank real-time.

## 5. Pilihan Alternatif

- QRIS: pembayaran nyata memerlukan kode QR dari merchant; prototype tidak membuat atau memindai kode QR.
- Transfer Bank: pembayaran nyata memerlukan pemeriksaan bank, nomor rekening, dan nama penerima; prototype tidak menyediakan detail rekening nyata.
- E-Wallet: pembayaran nyata bergantung pada dukungan merchant; prototype tidak membuka atau menghubungkan aplikasi e-wallet.

Tidak ada metode yang dipilih secara default. Tombol lanjut tetap nonaktif sampai pengguna memilih metode.

## 6. Feedback dan Navigasi

Setelah pengguna melanjutkan:
- nama metode terpilih ditampilkan;
- ringkasan pesanan dan nominal ditandai sebagai simulasi;
- langkah berikutnya dijelaskan secara konseptual;
- pesan menyatakan tidak ada saldo yang dipotong, rekening yang diakses, atau transaksi yang dikirim;
- pengguna dapat mengubah pilihan atau kembali ke informasi VA tidak tersedia.

Navigasi dikelola oleh state React lokal. Refresh mengembalikan prototype ke state awal.

## 7. Microcopy Baseline

| Kondisi | Copy |
|---|---|
| Status | “Virtual Account belum dapat digunakan” |
| Arti kondisi | “Kamu belum bisa melanjutkan pembayaran dengan VA pada skenario ini.” |
| Konteks | “Ini adalah kondisi simulasi pada prototype, bukan pemeriksaan layanan bank secara langsung.” |
| CTA | “Lihat dan Pilih Metode Alternatif” |
| CTA terpilih | “Lanjutkan dengan [metode]” |
| Feedback | “[Metode] menjadi pilihanmu. Ini hanya simulasi dan tidak ada transaksi yang diproses.” |
| Kembali | “Kembali ke informasi VA tidak tersedia” |

## 8. Batasan

Semua status, merchant, nomor VA, nominal, dan metode hanya data demonstrasi. Tidak ada backend transaksi, integrasi bank/payment gateway, rekening nyata, atau pembayaran sungguhan.
