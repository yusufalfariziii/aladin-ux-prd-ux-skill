# UX Specification — Aladin Virtual Account

## 1. Konteks dan Bukti

Proyek berangkat dari WS5–WS8. Pola kebutuhan VA yang paling konsisten muncul dari R2 dan R3: keduanya pernah membutuhkan VA untuk belanja online, pernah mencarinya di Aladin, menganggapnya lebih mudah, dan menggunakan layanan/aplikasi lain ketika VA tidak ditemukan.

Jawaban R1 pada pengalaman membutuhkan VA tidak konsisten sehingga tidak dijadikan bukti utama. Penelitian awal hanya melibatkan tiga responden dan tidak boleh digeneralisasi ke seluruh pengguna Aladin.

Persona Rani adalah nama samaran/persona komposit yang terutama merepresentasikan pola R2 dan R3.

## 2. Problem Statement

Pengguna yang membutuhkan VA untuk pembayaran belanja online perlu mengetahui apakah metode tersebut tersedia di Aladin. Ketika VA tidak ditemukan atau tidak tersedia, pengguna dapat berpindah ke aplikasi mobile banking lain. Pengalaman tersebut menunjukkan kebutuhan atas pilihan pembayaran yang jelas, kepastian status VA, dan arahan alternatif.

## 3. User Goals

1. Menemukan metode pembayaran yang sesuai dengan kebutuhan transaksi.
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
Pengguna mencari metode pembayaran → menemukan VA → memahami status tersedia → memeriksa ringkasan → mencapai konfirmasi simulasi.

### Skenario 2 — VA tidak tersedia
Pengguna mencari metode pembayaran → mendapatkan pesan VA tidak tersedia → memahami penjelasan → melihat alternatif → memilih metode alternatif.

## 6. UX Principles

- **Visibility:** status VA harus mudah ditemukan.
- **Plain language:** gunakan istilah sederhana dan pesan yang menjelaskan tindakan berikutnya.
- **User control:** sediakan tombol kembali dan pilihan alternatif.
- **Consistency:** istilah dan perilaku tombol konsisten antarlayar.
- **Feedback:** setiap aksi penting memberikan respons yang dapat dipahami.
- **Honest simulation:** jangan memberi kesan transaksi atau pengecekan real-time benar-benar terjadi.
- **Evidence-based:** setiap perubahan UX harus terhubung dengan kebutuhan atau bukti yang tersedia.

## 7. Evaluation Focus

Evaluasi UX diarahkan pada:
1. Apakah partisipan dapat menemukan metode VA?
2. Apakah partisipan memahami status VA tersedia?
3. Apakah partisipan memahami status VA tidak tersedia dan menemukan alternatif?
4. Apakah partisipan dapat menyelesaikan alur dengan sedikit kesalahan/bantuan?
5. Apakah partisipan memahami bahwa seluruh data pembayaran merupakan simulasi?

Hasil pengujian belum dinyatakan pada dokumen spesifikasi ini. Hasil aktual harus dicatat pada paket `pengujian-ux/`.

## 8. Limitations

- Data awal berasal dari tiga responden.
- Hasil wawancara awal bukan hasil usability testing prototype.
- Persona Rani adalah persona komposit.
- Prototype tidak terhubung ke sistem bank atau layanan pembayaran nyata.
