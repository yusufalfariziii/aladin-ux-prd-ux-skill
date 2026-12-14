# Design System — Aladin UX Prototype

Dokumen ini mendeskripsikan sistem visual yang saat ini digunakan oleh frontend React + Vite. Nilai warna diambil dari implementasi CSS yang ada; bukan klaim sebagai design token resmi Bank Aladin Syariah.

## 1. Prinsip Visual

- Menggunakan nuansa biru sebagai identitas visual utama.
- Menggunakan kartu putih dengan sudut membulat untuk mengelompokkan informasi.
- Menjaga hierarki judul, deskripsi, status, detail, dan tombol tindakan.
- Menggunakan warna status ditambah label teks/ikon, bukan warna saja.
- Mempertahankan bahasa visual yang sederhana dan berorientasi pada tugas.

## 2. Color Tokens

| Token | Nilai | Penggunaan |
|---|---|---|
| Navy | `#062766` | Warna biru tua utama. |
| Blue | `#172FC5` | Tombol utama, ikon, tautan, status aktif. |
| Blue 2 | `#0758B5` | Aksen biru. |
| Pale Blue | `#EDF2FF` | Latar kartu informasi dan elemen sekunder. |
| Text | `#172033` | Teks utama. |
| Muted | `#687386` | Teks pendukung. |
| Line | `#E5E9F0` | Border dan divider. |
| Success | `#13834A` | Status VA tersedia/umpan balik positif simulasi. |
| Danger | `#BF2929` | Status VA tidak tersedia. |
| Page background | `#EEF1F7` | Latar area di luar app shell. |
| White | `#FFFFFF` | Kartu dan konten utama. |

## 3. Typography

- Font stack: Inter, ui-sans-serif, system-ui, Segoe UI, Arial, sans-serif.
- Judul halaman utama sekitar 24 px dengan line-height 1.2.
- Judul section sekitar 18–19 px.
- Teks isi umumnya 12–14 px.
- Teks keterangan/metadata sekitar 10–11 px.
- Gunakan bobot tebal untuk judul kartu, status, dan tombol utama; jangan gunakan bold untuk seluruh isi.

## 4. Layout dan Spacing

- App shell memiliki lebar maksimum 480 px dan dirancang mobile-first.
- Konten layar menggunakan padding horizontal sekitar 20 px.
- Kartu utama menggunakan radius sekitar 17–22 px.
- Tombol utama memiliki radius sekitar 16 px dan lebar penuh.
- Navigasi bawah berada di bagian bawah layar dan berisi Beranda, QRIS, dan Keuangan.
- Breakpoint desktop dimulai sekitar 700 px; layout tetap terpusat.

## 5. Komponen

| Komponen | Aturan |
|---|---|
| Header | Gradien navy ke biru, identitas Aladin, judul halaman, dan tombol kembali jika diperlukan. |
| Wallet card | Kartu saldo simulasi dan shortcut. Saldo tidak menampilkan data finansial nyata. |
| Method card | Nama metode, deskripsi singkat, ikon, dan chevron/indikator pilihan. |
| Status card | Pesan status VA tersedia atau tidak tersedia dengan teks eksplisit. |
| Detail card | Mengelompokkan merchant, nomor VA simulasi, nominal, dan status. |
| Info banner | Memberi konteks, peringatan, atau penjelasan tambahan. |
| Primary button | Aksi utama layar, latar biru dan teks putih. |
| Secondary button | Aksi alternatif/kembali dengan border biru dan latar putih. |
| Scenario shortcut | Akses demonstrasi VA tersedia/tidak tersedia; gunakan label yang eksplisit. |
| Bottom navigation | Beranda, QRIS, Keuangan sebagai navigasi konseptual. |

## 6. Status dan Feedback

- **Tersedia:** gunakan teks “Virtual Account tersedia” serta indikator visual positif.
- **Tidak tersedia:** gunakan teks “Virtual Account tidak tersedia” serta penjelasan langkah selanjutnya.
- **Simulasi:** tampilkan kata “simulasi” pada nomor, nominal, konfirmasi, dan feedback.
- Jangan menyampaikan status real-time atau menyatakan pembayaran sungguhan berhasil.

## 7. Accessibility Baseline

- Kontras teks dan latar harus mudah dibaca.
- Kontrol interaktif harus dapat dikenali sebagai tombol/tautan.
- Focus state keyboard harus terlihat.
- Label status harus menyebutkan kondisi secara tekstual.
- Ukuran tap target dibuat nyaman pada perangkat mobile.
- Layout harus tetap terbaca pada lebar viewport 320 px ke atas.

## 8. Source of Truth

Implementasi visual berada pada `apps/web/src/styles.css`. Jika token berubah, perbarui dokumen ini dan `Changelog.md`.
