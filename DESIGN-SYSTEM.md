# Design System — Aladin UX Prototype B

Nilai visual diambil dari implementasi CSS project dan bukan klaim sebagai design token resmi Bank Aladin Syariah.

## 1. Prinsip

- Mobile-first dengan nuansa biru, kartu putih, dan sudut membulat.
- Hierarki informasi berurutan: status → penjelasan → langkah → pilihan → feedback.
- Status menggunakan label/ikon dan warna; tidak hanya mengandalkan warna.
- CTA utama menyebutkan tujuan tindakan secara eksplisit.
- Status simulasi selalu terlihat pada konteks pembayaran.

## 2. Tokens

| Token | Nilai | Penggunaan |
|---|---|---|
| Navy | `#062766` | Header |
| Blue | `#172FC5` | CTA utama, ikon |
| Blue 2 | `#0758B5` | Aksen |
| Pale blue | `#EDF2FF` | Informasi/selection |
| Text | `#172033` | Teks utama |
| Muted | `#687386` | Teks sekunder |
| Line | `#E5E9F0` | Border |
| Success | `#13834A` | Feedback positif simulasi |
| Danger | `#BF2929` | Status VA tidak tersedia |
| White | `#FFFFFF` | Kartu |

## 3. Komponen B

| Komponen | Peran |
|---|---|
| Prototype version label | Menandai versi B di header agar sesi uji dapat dicatat dengan benar. |
| Unavailable explanation panel | Menampilkan status, arti kondisi, dan keterangan simulasi. |
| Next step card | Memberi urutan tindakan berikutnya. |
| Alternative preview | Memperlihatkan tiga pilihan sebelum masuk seleksi. |
| Method choice card | Menjelaskan fungsi dan persiapan setiap metode. |
| Disabled CTA | Mencegah lanjut tanpa pilihan. |
| Selected method summary | Menunjukkan pilihan sementara dan memberi opsi membatalkan. |
| Alternative feedback panel | Merangkum pilihan, langkah, dan batas simulasi. |
| Contextual return link | Memungkinkan kembali ke layar VA tidak tersedia. |

## 4. Typography dan Layout

- Font stack: Inter, system-ui, Segoe UI, Arial.
- App shell maksimum 480 px.
- Konten layar menggunakan padding horizontal sekitar 20 px.
- Kartu menggunakan radius 12–18 px.
- Judul layar 18–24 px; isi 11–14 px; keterangan 10–11 px.
- Breakpoint desktop sekitar 700 px.

## 5. Accessibility

- Focus state keyboard harus terlihat.
- Button memiliki label yang menjelaskan aksi.
- Pilihan metode menggunakan status terpilih yang dapat dikenali.
- CTA nonaktif mempunyai penjelasan mengapa belum aktif.
- Kontras teks dan latar diperhatikan.
- Status menggunakan teks eksplisit selain warna.

## 6. Source of Truth

Token dan komponen diimplementasikan pada `apps/web/src/styles.css`; struktur dan perilaku komponen berada pada `apps/web/src/App.jsx`.
