# UX Specification — Aladin Virtual Account

## 1. Konteks dan Bukti

Proyek berangkat dari WS5–WS8. Pola kebutuhan VA yang paling konsisten muncul dari R2 dan R3: keduanya pernah membutuhkan VA untuk belanja online, pernah mencarinya di Aladin, menganggapnya lebih mudah, dan menggunakan layanan/aplikasi lain ketika VA tidak ditemukan.

Jawaban R1 mengenai pengalaman membutuhkan VA tidak konsisten sehingga tidak dijadikan bukti utama. Penelitian awal hanya melibatkan tiga responden dan tidak boleh digeneralisasi ke seluruh pengguna Aladin.

Persona Rani adalah nama samaran/persona komposit yang terutama merepresentasikan pola R2 dan R3.

## 2. Problem Statement

Pengguna yang membutuhkan VA untuk pembayaran belanja online perlu mengetahui apakah metode tersebut tersedia di Aladin. Ketika VA tidak ditemukan atau tidak tersedia, pengguna dapat berpindah ke aplikasi mobile banking lain. Hal ini menunjukkan kebutuhan atas pilihan pembayaran yang jelas, kepastian status VA, dan arahan alternatif.

## 3. User Goals

1. Menemukan metode pembayaran yang sesuai.
2. Mengetahui apakah VA tersedia.
3. Memahami tindakan berikutnya ketika VA tidak tersedia.
4. Menyelesaikan alur dengan informasi yang jelas dan mudah dipahami.

## 4. UX Requirements

| ID | User need / requirement | Priority | Fokus UX |
|---|---|---|---|
| UX-01 | Informasi metode pembayaran yang tersedia harus jelas. | P1 | Findability dan information clarity. |
| UX-02 | Pengguna membutuhkan kepastian ketersediaan VA. | P1 | Status visibility dan clarity. |
| UX-03 | Pengguna membutuhkan informasi dan alternatif saat VA tidak tersedia. | P1 | Recovery path dan next-step guidance. |
| UX-04 | Alur pembayaran perlu sederhana dan mudah dipahami. | P2 | Simplicity, consistency, and navigation. |
| UX-05 | Akses riwayat transaksi harus jelas. | P2 | Secondary need; not in core prototype. |
| UX-06 | Batas periode ketersediaan riwayat perlu dijelaskan. | P3 | Secondary need; not in core prototype. |

## 5. Target Scenario

### Skenario 1 — VA tersedia
Pengguna mencari metode → menemukan VA → memahami status tersedia → memeriksa ringkasan → mencapai konfirmasi simulasi.

### Skenario 2 — VA tidak tersedia
Pengguna mencari metode → mendapatkan pesan status → memahami konsekuensi → melihat alternatif → memilih satu metode → menerima ringkasan pilihan simulasi.

## 6. UX Principles

- **Visibility:** status VA mudah ditemukan.
- **Plain language:** pesan menjelaskan keadaan dan tindakan berikutnya.
- **User control:** sediakan pilihan, ubah pilihan, dan tombol kembali.
- **Consistency:** istilah dan perilaku tombol konsisten.
- **Feedback:** setiap aksi penting memberi respons yang jelas.
- **Honest simulation:** tidak memberi kesan pemeriksaan real-time atau pembayaran nyata.
- **Evidence-based:** keputusan desain ditautkan dengan kebutuhan dan bukti.

## 7. Peningkatan UX pada Prototype B

Prototype B memperkuat recovery path ketika VA tidak tersedia:
1. Menyatakan status secara eksplisit.
2. Menjelaskan arti status bagi pengguna.
3. Menyebutkan bahwa status adalah kondisi simulasi, bukan pemeriksaan bank real-time.
4. Menampilkan urutan tiga langkah selanjutnya.
5. Memperlihatkan preview QRIS, Transfer Bank, dan E-Wallet.
6. Menjelaskan fungsi serta kebutuhan setiap metode alternatif.
7. Menonaktifkan CTA sampai pengguna memilih satu metode.
8. Menampilkan ringkasan pilihan, langkah konseptual, dan disclaimer setelah pengguna melanjutkan.
9. Menyediakan aksi mengubah pilihan dan kembali.

Perubahan ini terutama menargetkan UX-03 dan UX-04 serta mendukung UX-01. Efektivitasnya belum terbukti sampai pengujian pengguna dilakukan.

## 8. Evaluation Focus

1. Apakah pengguna menemukan metode VA?
2. Apakah pengguna memahami status VA tersedia?
3. Apakah pengguna memahami status tidak tersedia dan langkah berikutnya?
4. Apakah pengguna dapat membedakan serta memilih alternatif?
5. Apakah feedback pilihan metode jelas?
6. Apakah pengguna memahami bahwa transaksi hanya simulasi?

Hasil pengujian belum dinyatakan di spesifikasi ini. Hasil aktual dicatat pada folder `pengujian-ux/`.

## 9. Limitations

- Data awal berasal dari tiga responden.
- Hasil wawancara awal bukan hasil usability testing.
- Persona Rani adalah persona komposit.
- Prototype tidak terhubung ke sistem bank atau layanan pembayaran nyata.
- Keunggulan usability Prototype B belum dapat diklaim tanpa pengujian komparatif.
