# Perbandingan Project PRD Only dan PRD + UX Skill

## 1. Tujuan Perbandingan

Dokumen ini menjelaskan perbedaan pendekatan pengembangan antara dua repository project Vibe Code. Perbandingan dibuat berdasarkan artefak dan source code yang tersedia di repository, bukan klaim hasil usability yang belum diukur.

## 2. Identitas Project

| Aspek | PRD Only | PRD + UX Skill |
|---|---|---|
| Repository | [aladin-ux-vibe-code](https://github.com/yusufalfariziii/aladin-ux-vibe-code) | [aladin-ux-prd-ux-skill](https://github.com/yusufalfariziii/aladin-ux-prd-ux-skill) |
| Website | [Prototype PRD Only](https://yusufalfariziii.github.io/aladin-ux-vibe-code/) | [Prototype PRD + UX Skill](https://yusufalfariziii.github.io/aladin-ux-prd-ux-skill/) |
| Acuan utama | PRD pada README | PRD pada README ditambah UX Skill dan spesifikasi UX/UI/interaksi |
| Instruksi agent | Tidak memiliki paket dokumen spesifikasi UX terpisah yang diwajibkan | AGENTS.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md |
| Dokumentasi proses | PRD dan Changelog | PRD, Changelog, UX Skill, spesifikasi, acceptance criteria, dan instruksi agent |

## 3. Perbedaan Pendekatan

| Area | PRD Only | PRD + UX Skill |
|---|---|---|
| Dasar kebutuhan | Menggunakan kebutuhan dan batasan dalam PRD. | Menggunakan PRD serta pedoman UX untuk menerjemahkan kebutuhan ke keputusan desain. |
| Konsistensi visual | Mengandalkan arahan visual di PRD dan implementasi. | Memiliki DESIGN-SYSTEM.md sebagai rujukan token, komponen, dan aksesibilitas dasar. |
| Perilaku interaksi | Dijelaskan pada PRD/user flow dan source code. | Dirinci dalam INTERACTION-SPEC.md per layar dan alur. |
| Kriteria verifikasi | Acceptance criteria tercantum di PRD. | Kriteria dipisah dalam ACCEPTANCE-CRITERIA.md agar mudah diperiksa. |
| Instruksi coding agent | Mengikuti PRD dan kebutuhan task. | Mengikuti AGENTS.md, PRD, UX-SPEC, design system, interaction spec, dan acceptance criteria. |
| Traceability | Requirement dihubungkan dengan fitur dalam PRD. | Requirement ditelusuri sampai spesifikasi, interaksi, dan kriteria verifikasi. |

## 4. Kondisi Implementasi Saat Ini

Kedua prototype frontend pada awal pemisahan repository berasal dari baseline source code React + Vite yang sama. Keduanya kemudian diberi shortcut skenario VA tersedia/tidak tersedia pada halaman Beranda dan Bayar & Beli.

Karena itu, pada versi yang dibandingkan sekarang, perbedaan yang dapat dipastikan terutama berada pada **kelengkapan dokumentasi dan pedoman pengembangan**, bukan pada bukti bahwa satu prototype menghasilkan usability yang lebih tinggi daripada prototype lainnya.

## 5. Kesimpulan yang Dapat Dipertanggungjawabkan

- PRD Only menunjukkan pendekatan Vibe Coding dengan PRD sebagai dokumen kebutuhan utama.
- PRD + UX Skill menambahkan pedoman UX, design system, spesifikasi interaksi, instruksi agent, dan acceptance criteria untuk membuat proses pengembangan lebih terarah serta dapat diperiksa.
- Belum dapat disimpulkan bahwa PRD + UX Skill menghasilkan prototype yang lebih usable sebelum keduanya diuji dengan metode dan partisipan yang sebanding.
- Perbandingan kualitas UX perlu dilanjutkan dengan pengujian pengguna dan analisis hasil pada folder `pengujian-ux/`.

## 6. Rujukan

- [Repository PRD Only](https://github.com/yusufalfariziii/aladin-ux-vibe-code)
- [Repository PRD + UX Skill](https://github.com/yusufalfariziii/aladin-ux-prd-ux-skill)
- [Pengujian UX](./pengujian-ux/README.md)
