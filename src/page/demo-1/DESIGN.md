# DESIGN.md — PT Usaha Jaya Selalu Landing Page

## Brand Essence
- **Personality:** Presisi, Andal, Profesional
- **Aesthetic direction:** Industrial control panel / monitoring system — bukan konsumer, bukan playful
- **Audiens:** B2B lintas skala (UMKM cold chain hingga korporat/pabrik) — visual harus terasa kredibel di mata procurement/manajemen, bukan cuma "cantik"

---

## Color Tokens

| Token | Hex (contoh) | Penggunaan |
|---|---|---|
| `--color-primary` | #0B1E33 (navy gelap) | Background utama, header, footer |
| `--color-secondary` | #3A4A5C (steel gray) | Card background, section alternatif |
| `--color-accent` | #2FA8E0 (cold blue) | CTA button, highlight angka/ikon, link |
| `--color-accent-dim` | #1B6E96 | Hover state, secondary accent |
| `--color-surface` | #F4F6F8 (off-white) | Background section terang (spec table, FAQ) |
| `--color-text-primary` | #0F1B26 | Body text di atas surface terang |
| `--color-text-inverse` | #F4F6F8 | Body text di atas background gelap |
| `--color-success` | #3FA66D | Badge garansi/sertifikasi (opsional) |
| `--color-border` | #D8DEE4 | Divider, table border |

**Prinsip warna:** dominan gelap-dingin (navy/steel) untuk membangun kesan "sistem presisi", aksen biru terang dipakai *terbatas* — hanya untuk elemen yang butuh perhatian (CTA, angka kredibilitas, ikon aktif). Hindari warna hangat/pastel yang mengarah ke kesan konsumer/UMKM kasual.

---

## Typography

| Token | Font (contoh) | Penggunaan |
|---|---|---|
| `--font-heading` | Inter / IBM Plex Sans (bold, tight tracking) | H1-H3, terasa teknis-modern |
| `--font-body` | Inter / IBM Plex Sans (regular) | Paragraf, deskripsi |
| `--font-mono` | IBM Plex Mono / JetBrains Mono | Angka spesifikasi teknis, data tabel (memperkuat kesan "presisi") |

**Scale:**
- H1 (Hero headline): 40-48px, bold
- H2 (Section title): 28-32px, semibold
- H3 (Card title): 18-20px, semibold
- Body: 16px, regular, line-height 1.6
- Caption/label (spesifikasi teknis): 14px, `--font-mono`, uppercase letter-spacing untuk label

---

## Spacing & Layout

- **Grid:** 12-column, max-width container 1200px (desktop)
- **Section padding:** 80-120px vertikal (desktop), 48-64px (mobile) — beri ruang napas, hindari kesan padat
- **Card gap:** 24-32px
- **Border radius:** kecil/tegas (4-8px) — bukan rounded besar, supaya kesan teknis bukan playful

---

## Component Style Notes

**Buttons**
- Primary CTA: solid `--color-accent`, teks putih, sudut 4-6px, tanpa shadow berlebih
- Secondary CTA: outline dengan `--color-accent`, transparent background

**Cards (Services, Testimonials)**
- Background `--color-secondary` di atas navy, atau white/off-white di section terang
- Border tipis `--color-border`, tanpa shadow dramatis — kesan "panel", bukan "floating card" konsumer

**Portfolio Cards (prioritas visual tertinggi)**
- Ukuran lebih besar dari card lain, foto proyek dominan (rasio 16:9 atau 4:3)
- Overlay data teknis (kapasitas, lokasi) dengan style mirip label/badge, gunakan `--font-mono`

**Technical Specs Section**
- Format tabel atau icon-list dengan garis pemisah tegas (`--color-border`)
- Angka pakai `--font-mono` supaya terasa presisi/data-driven

**Icons**
- Line icons (outline), bukan filled/3D — konsisten dengan tone teknis-minimalis
- Warna ikon: `--color-accent` untuk yang aktif/highlight, `--color-text-primary`/`--color-text-inverse` untuk yang netral

**FAQ Accordion**
- Minimal, garis divider tipis, tanpa background card berlebih

---

## Imagery Guidelines
- Foto proyek: real, tidak stock-photo generik — kalau belum ada foto asli, gunakan placeholder yang jelas ditandai "foto proyek akan diperbarui"
- Hindari ilustrasi kartun/flat playful — kalau butuh elemen grafis, gunakan gaya diagram teknis/blueprint-style (garis, grid, dimensi)

---

## What to Avoid
- Warna pastel, gradient cerah, bentuk membulat besar (kesan playful/UMKM konsumer)
- Stock photo generik (orang tersenyum di kantor) — tidak relevan untuk B2B teknis
- Testimoni/badge fiktif sebelum data asli tersedia
- Terlalu banyak animasi/microinteraction dekoratif — fokus ke kejelasan data dan kredibilitas