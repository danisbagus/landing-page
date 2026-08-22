# Design System: Stitch Shoecare Landing Page (Atelier Technical)

Dokumen ini adalah acuan tunggal untuk panduan visual dan antarmuka (Design System) yang digunakan dalam pengembangan "Stitch Shoecare Landing Page" (Konsep: Professional Workshop / Atelier Technical).

## 1. COLOR PALETTE

Desain ini menggunakan skema tonal yang profesional dan terkesan industrial/teknis, menghindari kesan laundry kasual dan lebih mengarah pada restorasi high-end.

**Primary Colors (Dominan/Struktural)**
- **Workshop Dark (`#1a1a1d`)**: Warna utama (heavy authoritative base) untuk background prioritas, elemen struktural berat, navigasi utama, dan teks heading.
- **Surface Base / Canvas (`#f5f5f7`)**: Warna dasar background keseluruhan (Level 0) untuk efek modern dan bersih.
- **Surface Bright (`#ffffff`)**: Digunakan untuk surface komponen (Level 1 seperti Card).

**Secondary & Accent Colors**
- **Signal Orange (`#ff6b35`)**: Warna khusus aksi (Urgent/CTA, "Book Now", "Emergency"), marker urgensi, atau indikator status "Active".
- **Technical Cyan (`#00b4d8`)**: Aksen informasi, indikator spesifikasi teknis, divider slider, dan interaksi sekunder (focus input, border CTA ghost).

**Neutral Colors (Borders & Layers)**
- **Border Muted (`#d1d1d6`)**: Digunakan secara ekstensif pada batas elemen dan layout struktur (Line/Border) untuk lingkungan ala "clean-room".
- **Surface Varian (`#e2e2e4`, `#f3f3f5`, `#eeeef0`)**: Varian lapisan abu-abu sejuk untuk pemisahan seksi jika dibutuhkan.

**Semantic Colors**
- **Error (`#ba1a1a`)**: Warna error/peringatan.
- **On-Error (`#ffffff`)**: Teks atau ikon di atas elemen error.

---

## 2. TYPOGRAPHY

Skema font menggunakan tiga keluarga font yang berbeda untuk membentuk hierarki bernuansa "mesin/teknis".

**Heading Font: Hanken Grotesk**
(Memberikan kesan presisi, tajam, dan kontemporer)
- **headline-xl (H1)**: 48px, Weight: Bold (700), Line-Height: 56px, Letter-Spacing: -0.02em
- **headline-lg (H2)**: 32px, Weight: Semi-Bold (600), Line-Height: 40px, Letter-Spacing: -0.01em
- **headline-lg-mobile**: 28px, Weight: Semi-Bold (600), Line-Height: 34px

**Body Font: Inter**
(Prioritas utama untuk deskripsi layanan dan panduan karena tingkat keterbacaannya yang tinggi)
- **body-md (Body Utama)**: 16px, Weight: Regular (400), Line-Height: 24px
- **body-sm (Body Kecil)**: 14px, Weight: Regular (400), Line-Height: 20px

**Label / Technical Font: JetBrains Mono**
(Mirip label industrial, struk, atau panel kontrol teknis)
- **label-caps**: 12px, Weight: Medium (500), Line-Height: 16px, Letter-Spacing: 0.05em (Untuk tag kategori/header pada service cards; disajikan dengan kapitalisasi).
- **label-technical**: 13px, Weight: Regular (400), Line-Height: 18px (Untuk data numerik/spesifikasi teknis, harga, durasi waktu mesin).

---

## 3. SPACING SYSTEM

Layout bersifat terencana (Fixed Grid) berbasis skala modular yang kuat ("Grounded feeling").

- **Base Unit**: 8px. Padding dan jarak antar komponen kecil berada di kelipatan 8 (8px, 16px).
- **Gutter (Desktop/Tablet)**: 24px (Mobile: 16px)
- **Margin Sections (Desktop)**: 64px
- **Margin Sections (Mobile)**: 16px
- **Rhythim Antar Seksi (Vertical Gap)**: Ekstra luas (80px - 120px) memberi ruang elemen berat untuk bernafas.
- **Rhythim Internal Komponen (Group Gap)**: Padat dan terikat (8px - 16px) untuk konsistensi nuansa kepadatan visual benda teknis.

---

## 4. KOMPONEN UI & ELEVATION

Prinsip hierarki kedalaman menggunakan **Tonal Layers** dan **Low-Contrast Outlines**. Desain menghindari bayangan besar.

- **Base Corner Radius (Shapes)**: Secara bawaan adalah "Soft". Standar pinggiran yaitu **4px (0.25rem)** untuk antarmuka mesin/perkakas akurat.
- **Elevation Level**:
  1. Base (Background): `#F5F5F7`
  2. Level 1 (Cards): `#FFFFFF` dengan Outline 1px solid `#D1D1D6`. Tanpa drop-shadow.
  3. Level 2 (Hover): Elemen mungkin ditambahkan bayangan super halus namun tajam 4px atau border berubah menonjol.

**Komponen Spesifik:**
- **Buttons (Radius 4px)**:
  - *Primary*: Background Workshop Dark (`#1a1a1d`), Teks Putih (`#ffffff`). Tampilan tajam berwibawa.
  - *Urgent/CTA*: Background Signal Orange (`#ff6b35`).
  - *Ghost (Secondary)*: Border dan teks Technical Cyan (`#00b4d8`).
- **Service Cards (Radius 8px)**:
  - Background putih murni, outline 1px `#d1d1d6` (tanpa shadow default).
  - Susunan: Gambar hi-res (Top), `label-caps` kategori layanan (Middle), dan tarif / waktu dengan `label-technical` (Bottom).
- **Inputs (Radius 4px)**:
  - Menyerupai label, putih dengan outline 1px border `#d1d1d6`.
  - State Focus: Border berganti warna menjadi Technical Cyan (`#00b4d8`) dengan glow inset 1px.
- **Status Chips**:
  - Tanda panjang/persegi kecil, warna background monochromatic padat untuk merepresentasikan fungsi mesin ("Drying", "Ready").
- **Overlay & Modals**: Background tebal Dark Navy / Workshop Dark demi memfokuskan atensi.
- **Before/After Slider**: Indikator "Divider" pemisah berupa garis vertikal Technical Cyan.

---

## 5. LAYOUT & GRID

Menggunakan kerangka terikat yang kaku pada layar besar, fleksibel untuk perangkat genggam.
- **Max-Width Container (Desktop)**: 1280px (Centred).
- **Desktop Grid**: 12-column, margin antar kolom (Gutter) 24px.
- **Tablet Grid**: 8-column, Gutter 20px.
- **Mobile Grid**: 4-column, Gutter 16px, Margin tepi 16px.

---

## 6. ASET VISUAL (FOTOGRAFI & IKON)

- **Gaya Fotografi**: Bertema "High-Contrast". Objek ditangkap pada background netral studio workshop. Diutamakan teknik tangkap "Macro" untuk menampilkan kejelasan ragam tekstur (serat fiber, pori-pori kulit/suede) menonjolkan esensi restorasi teknis.
- **Ikonografi & Bentuk Pengecualian**: Seluruh objek mematuhi rasio geometris tajam-lembut, KECUALI **Ikon atau titik status** yang merupakan satu-satunya bagian UI yang mutlak diperbolehkan berbentuk sepenuhnya bulat (circle/rounded-full).
