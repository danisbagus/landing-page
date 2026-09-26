# Design System Reference: Danza Karya Teknik Landing

Dokumen ini merupakan acuan tunggal (*single source of truth*) untuk seluruh development dan implementasi frontend berikutnya pada proyek Danza Karya Teknik. Seluruh nilai, token, dan kelas di bawah diambil langsung dari desain yang tersedia melalui konfigurasi platform dan kode sumber proyek.

---

## 1. COLOR PALETTE

Sistem pewarnaan menggunakan pendekatan **"Steel & Signal"**: kombinasi fondasi netral bernuansa maskulin/industri (Steel) dengan aksen warna fungsional bercahaya tinggi (Signal).

### A. Primary & Brand Colors
*   **Deep Navy (Brand Base / Primary Container)**: `#0B192C` (Stitch Token) / `#0E1C2F` (Tailwind Config `primary-container`)
    *   *Konteks Penggunaan*: Background navigasi header, background bagian fungsional gelap (Pain Points Section), background footer, text utama logo/brand.
*   **True Black (Primary)**: `#000000` (Tailwind Config `primary`)
    *   *Konteks Penggunaan*: Judul section terang, teks headline utama.
*   **On Primary / Text On Dark**: `#FFFFFF` (Tailwind Config `on-primary` / `on-error` / `text-white`)
    *   *Konteks Penggunaan*: Tulisan di atas background gelap (navigasi aktif, judul dalam Pain Points, tombol request proposal).

### B. Secondary & Accent (Signal)
*   **Industrial Amber (Accent Primary / Secondary)**: `#9D4300` (Tailwind Config `secondary` / `#F97316` di Stitch override)
    *   *Konteks Penggunaan*: Background tombol CTA primer ("CHAT VIA WHATSAPP"), bullet kecil indikator tag hero, garis dekoratif kiri pada kutipan hero, garis progress bar stats.
*   **Bright Amber (Accent Container / Secondary Container)**: `#FD761A` (Tailwind Config `secondary-container`)
    *   *Konteks Penggunaan*: Background tombol CTA navigasi ("CONSULT NOW"), hover text link, aksen border atas footer.
*   **On Secondary Container (Text Neutral Dark Orange)**: `#5C2400` (Tailwind Config `on-secondary-container`)
    *   *Konteks Penggunaan*: Teks tombol navigasi di atas Bright Amber.

### C. Neutral (Steel Grays & Backgrounds)
*   **Background Canvas / Surface Base**: `#F7F9FB` (Tailwind Config `surface` / `background` / `surface-bright`)
    *   *Konteks Penggunaan*: Background utama halaman (body).
*   **Surface Bright / Lowest Container**: `#FFFFFF` (Tailwind Config `surface-container-lowest`)
    *   *Konteks Penggunaan*: Background box stats hero, background card kapabilitas solusi terpisah, background header bar.
*   **Light Steel Gray (Low Container)**: `#F2F4F6` (Tailwind Config `surface-container-low`)
    *   *Konteks Penggunaan*: Background container tingkat rendah.
*   **Medium Steel Gray (Surface Container)**: `#ECEEF0` (Tailwind Config `surface-container`)
    *   *Konteks Penggunaan*: Background tag label hero, background card section solusi, track progress bar stats.
*   **High Steel Gray (High Container)**: `#E6E8EA` (Tailwind Config `surface-container-high`)
*   **Dark Steel Gray (Highest Container)**: `#E0E3E5` (Tailwind Config `surface-container-highest` / `surface-variant`)
*   **Text Neutral Dark**: `#191C1E` (Tailwind Config `on-surface` / `on-background`)
    *   *Konteks Penggunaan*: Warna teks tulisan body utama.
*   **Text Neutral Muted / Variant**: `#44474C` (Tailwind Config `on-surface-variant`)
    *   *Konteks Penggunaan*: Deskripsi sub-headline, deskripsi data stats, teks tag label.
*   **Outline**: `#75777D`
    *   *Konteks Penggunaan*: Border input, outline border tombol sekunder.
*   **Outline Muted / Variant**: `#C5C6CD`
    *   *Konteks Penggunaan*: Border card solusi, border luar tag hero, pembatas tipis.

### D. Semantic Colors
*   **Error**: `#BA1A1A`
*   **Error Container**: `#FFDAD6`
*   **On Error**: `#FFFFFF`
*   **On Error Container**: `#93000A`

---

## 2. TYPOGRAPHY

Sistem tipografi dirancang menyerupai cetak biru (blueprint): teknis, kokoh, dan berorientasi data.

### A. Font Families
*   **Headlines & Display**: `Archivo Narrow` (sans-serif kondensasi bernuansa struktural keras).
*   **Body & Paragraph**: `Inter` (sans-serif netral dengan legibilitas tinggi untuk data dan keterangan).
*   **Technical Labels & Status**: `JetBrains Mono` (monospaced untuk nomor, data spesifikasi, dan tag).

### B. Scale & Styling
| Token Kelas | Font Family | Size (px) | Weight | Line Height | Letter Spacing | Konteks Pemakaian |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Archivo Narrow | 48px | 700 (Bold) | 1.1 | -0.02em | Judul besar hero desktop, judul section solusi |
| `display-lg-mobile` | Archivo Narrow | 32px | 700 (Bold) | 1.2 | - | Judul besar hero mobile |
| `headline-md` | Archivo Narrow | 24px | 600 (Semi-Bold) | 1.3 | - | Judul pain points, judul card, judul footer |
| `body-lg` | Inter | 18px | 400 (Regular) | 1.6 | - | Paragraf lead hero, tulisan intro pain points |
| `body-md` | Inter | 16px | 400 (Regular) | 1.5 | - | Deskripsi card solusi, deskripsi teks footer, teks body |
| `label-caps` | JetBrains Mono | 12px | 500 (Medium) | 1.0 | 0.1em | Teks tombol CTA, nomor seri card, tag header, quick links |

---

## 3. SPACING SYSTEM

Proyek ini mengadopsi sistem grid rigid berbasis kelipatan **8px** (Tailwind spacing unit = 8px).

### A. Core Metrics & Base Units
*   **Base Unit**: `8px` (`unit: 8px`)
*   **Gutter Grid**: `24px` (`gap-gutter` / `gap-6` dalam CSS)
*   **Inner Card Padding**: `p-8` (32px) / `p-10` (40px)
*   **Stats Card Padding**: `p-6` (24px)

### B. Layout Margins (Desktop vs Mobile)
*   **Desktop Horizontal Margin**: `48px` (`margin-desktop` / `lg:px-margin-desktop`)
*   **Mobile Horizontal Margin**: `16px` (`margin-mobile` / `px-margin-mobile`)

### C. Section Paddings
*   **Hero Section**: `pt-24 pb-32` (mobile) / `pt-32 pb-48` (desktop)
*   **Pain Points Section**: `py-24` (96px atas-bawah)
*   **Services / Solutions Section**: `py-24` (96px atas-bawah)
*   **CTA Section**: `py-20` (80px atas-bawah)
*   **Footer**: `py-16` (64px atas-bawah)

---

## 4. UI COMPONENTS & COMPONENT SPECIFICATIONS

Semua komponen UI dibangun dengan bentuk dasar bersudut siku/kaku (*sharp geometric*), mengikuti estetika *Modern-Industrial*.

### A. Buttons

#### 1. Primary CTA Button (e.g., "CHAT VIA WHATSAPP")
*   **Style**: Solid background `bg-secondary` (Dark Orange `#9D4300`), tulisan `text-on-secondary` (`#FFFFFF`).
*   **Typography**: `font-label-caps text-label-caps` (JetBrains Mono 12px uppercase).
*   **Padding**: `px-8 py-4`
*   **Shape & Roundness**: Tanpa border-radius tambahan (sudut siku dari DEFAULT Tailwind `borderRadius` = `0.125rem` jika terkompilasi, atau flat kaku).
*   **State & Interaction**:
    *   *Hover*: Bergerak naik sedikit (`hover:-translate-y-0.5`) dan mendapatkan offset shadow tebal padat (`hover:shadow-[0_4px_0_#5c2400]`).
    *   *Active*: Turun kembali ke posisi semula (`active:translate-y-0`) dan shadow hilang (`active:shadow-none`).
    *   *Transition*: `transition-all`.

#### 2. Secondary Outline Button (e.g., "VIEW CAPABILITIES")
*   **Style**: Background transparan (`bg-transparent`), border tipis (`border border-outline` / `#75777D`), tulisan `text-primary-container` (`#0E1C2F`).
*   **Typography**: `font-label-caps text-label-caps`.
*   **Padding**: `px-8 py-4`.
*   **State & Interaction**:
    *   *Hover*: Merubah background menjadi kontainer terang (`hover:bg-surface-container` / `#ECEEF0`).
    *   *Transition*: `transition-colors`.

#### 3. Navbar Consult Button (e.g., "CONSULT NOW")
*   **Style**: Solid background `bg-secondary-container` (Bright Orange `#FD761A`), tulisan `text-on-secondary-container` (`#5C2400`), dengan aksen garis bawah transparan tebal `border-b-4 border-secondary-container/20`.
*   **Typography**: `font-label-caps text-label-caps`.
*   **Padding**: `px-6 py-3`.
*   **State & Interaction**:
    *   *Hover*: Terang sedikit (`hover:brightness-110`).
    *   *Transition*: `transition-all`.

#### 4. Proposal CTA Button (e.g., "REQUEST TECHNICAL PROPOSAL")
*   **Style**: Solid background Navy `bg-primary-container` (`#0E1C2F`), tulisan putih (`text-white`).
*   **Padding**: `px-10 py-5`.
*   **State & Interaction**:
    *   *Hover*: Bergerak naik sedikit (`hover:-translate-y-0.5`) dan bayangan padat navy (`hover:shadow-[0_4px_0_#111c2c]`).
    *   *Active*: Posisi kembali (`active:translate-y-0`) dan shadow hilang (`active:shadow-none`).

### B. Cards

#### 1. Solutions/Services Card
*   **Style**: Background abu-abu kontainer `bg-surface-container` (`#ECEEF0`), dengan border luar `border border-outline-variant` (`#C5C6CD`).
*   **Padding**: `p-10` (40px).
*   **Icon Block**: Box siku di kiri atas ukuran 16x16 (`w-16 h-16 bg-primary-container`), menampung ikon material putih berukuran font-light 32px (`text-[32px] font-light`).
*   **State & Interaction**:
    *   *Hover*: Card terangkat naik (`hover:-translate-y-1`), memunculkan drop shadow tipis (`hover:shadow-md`). Text link aksi berubah menjadi warna container oranye (`group-hover:text-secondary-container`).
    *   *Transition*: `transition-all duration-300`.

#### 2. Stats Card (e.g., Hero Stats card)
*   **Style**: Background putih murni `bg-surface-container-lowest` (`#FFFFFF`), border luar `border border-outline-variant` (`#C5C6CD`), backdrop blur `backdrop-blur-sm bg-opacity-80`, dengan drop shadow sangat halus `shadow-sm`, lebar 64 (`w-64`).
*   **Padding**: `p-6` (24px).

#### 3. Pain Points List Layout (Grid Cells)
*   **Style**: 3 kolom menyatu kaku tanpa gap (`gap-0`), dibungkus dengan border luar tipis transparan `border border-outline-variant/30` dan background kaca navy redup `bg-surface-container-lowest/5 backdrop-blur-md`.
*   **Cell Style**: Padding `p-8` (32px), dipisah satu sama lain dengan divider kanan/bawah `border-b md:border-b-0 md:border-r border-outline-variant/30`.
*   **Interaction**: Hover pada area cell memicu peningkatan opacity prefix angka dari 70% menjadi 100% (`opacity-70 group-hover:opacity-100 transition-opacity`).

### C. Badges / Tag Indicators
*   **Hero Label Tag ("INDUSTRIAL CONTRACTORS")**:
    *   *Style*: Background abu-abu `bg-surface-container` (`#ECEEF0`), border keliling `border border-outline-variant` (`#C5C6CD`), padding samping-atas `px-3 py-1`, display `inline-flex`.
    *   *Decorator*: Fitur penunjuk visual kotak padat di kiri teks (`w-2 h-2 rounded-none bg-secondary` / `#9D4300`).
    *   *Typography*: Teks huruf kapital monospaced `text-label-caps font-label-caps tracking-widest text-on-surface-variant`.

### D. Progress Bars
*   **Stats Progress Bar**:
    *   *Track/Jalur*: Tinggi `h-1` lebar penuh `w-full`, background `bg-surface-container` (`#ECEEF0`).
    *   *Fill/Isi*: Tinggi penuh `h-full`, warna oranye `bg-secondary` (`#9D4300`), lebar spesifik (misal `w-[95%]`). Tanpa ujung melengkung (*flat edges*).

---

## 5. LAYOUT & GRID

Penyusunan halaman menggunakan grid 12-kolom terstruktur kaku yang bersumbu ke tengah halaman (*centered layout*).

*   **Max Container Width**: `1280px` (`max-w-[1280px]`).
*   **Horizontal Layout Padding**:
    *   Desktop (`>= 1024px`): `px-margin-desktop` (48px) di kiri-kanan.
    *   Mobile (`< 1024px`): `px-margin-mobile` (16px) di kiri-kanan.
*   **Breakpoints**:
    *   `sm`: `640px` (Tombol "CONSULT NOW" mulai terlihat).
    *   `md`: `768px` (Grid Pain points dari 1 kolom bertumpuk berubah menjadi 3 kolom mendatar).
    *   `lg`: `1024px` (Navigasi header muncul, hero stats muncul, grid layout 12 kolom aktif).
*   **Section Grid Implementations**:
    *   *Hero Section*: `grid grid-cols-1 lg:grid-cols-12 gap-gutter`. Kolom teks spans 8 kolom (`lg:col-span-8`), area stats spans 4 kolom mendatar di kanan (`lg:col-span-4`).
    *   *Pain Points Grid Header*: `grid grid-cols-1 lg:grid-cols-12 gap-gutter`. Judul utama mengambil 5 kolom (`lg:col-span-5`), teks intro deskripsi mengambil 7 kolom (`lg:col-span-7`).
    *   *Solutions Grid layout*: `grid grid-cols-1 lg:grid-cols-3 gap-gutter` (3 kolom sejajar dengan jarak gutter 24px).
    *   *Footer Layout*: `grid grid-cols-1 md:grid-cols-12 gap-12`. Terdiri dari 3 kolom deskripsi besar masing-masing spans 4 kolom (`md:col-span-4`).

---

## 6. ASET VISUAL (VISUAL STYLES)

Gaya visual menekankan sifat mekanis, bersih, dan industrial presisi tanpa adanya elemen dekoratif organik atau ilustrasi coretan tangan.

### A. Icons
*   **Icon Library**: Google Material Symbols Outlined (`Material Symbols Outlined`), tautan stylesheet eksternal tersedia.
*   **Stroke Style**: Gaya garis tipis (`font-light`), ukuran default `text-[24px]` di navigasi/footer, dan `text-[32px]` pada kartu solusi utama.
*   **Specific Icons**:
    *   *Branding & Logo*: `engineering` (roda gerigi dengan penggaris siku)
    *   *Interaction / Navigation*: `person` (akun), `chat` (primer CTA), `arrow_forward` (sekunder CTA), `chevron_right` (tombol link spek).
    *   *Services/Capabilities Icons*: `precision_manufacturing` (mesin las presisi), `settings_applications` (aksesoris sistem gerigi/mesin), `architecture` (jangka gambar/drafting).
    *   *Action / Footer*: `description` (proposal), `share` (bagikan), `public` (web), `mail` (surel), `location_on` (lokasi pin), `call` (telepon/hubungi).

### B. Photography / Ilustrasi
*   **Style**: Fotografi industri B2B tingkat tinggi (*high-quality professional*). Tone pencahayaan diatur dingin (*cool industrial lighting*) didominasi warna biru tua (*deep navy*) dan abu-abu besi (*steel gray*).
*   **Composition**:
    *   Fokus tajam (*sharp focus*), lingkungan kerja bersih/immaculate, menyiratkan keteraturan dan kebersihan skala teknik modern.
    *   **Tidak boleh ada orang / figur manusia** di dalam foto produk utama untuk menjaga kesan blueprint kaku dan kebersihan instrumen.
    *   Contoh aset yang dipakai:
        1.  *Background Hero*: Pabrik fabrikasi baja dengan struktur atap tinggi, derek jembatan berat (*overhead crane*), dengan pencahayaan blend biru gelap luminasi (`mix-blend-luminosity opacity-40`).
        2.  *High Quality Facility*: Tumpukan silo baja besar dan tangki penyimpanan industri berpresisi tinggi.
        3.  *Structural Fabrication Interior*: Kerangka struktural baja fabrikasi dan perlengkapan kontruksi di dalam pabrik bersih berskala besar.

---

## 7. QUIRKS & DESIGN INCONSISTENCIES (CATATAN KHUSUS FRONTEND)

Adapun pola teknis yang tidak selaras atau memerlukan perhatian ekstra saat diimplementasikan ke dalam production-ready Astro components:

1.  **Tailwind `borderRadius.full` Override**:
    *   *Kelainan*: Di dalam konfigurasi `tailwind-config`, token `"full"` dipetakan ke nilai `"0.75rem"` (12px). Ini akan merusak elemen yang secara bawaan memerlukan border melingkar penuh (seperti ikon profile bulat `w-8 h-8 rounded-full` di pojok kanan header). Jika default Tailwind `rounded-full` (9999px) tertimpa oleh token ini secara total, profil tersebut akan merender bentuk persegi berikatan bulat (rounded rectangle) alih-alih lingkaran sempurna.
    *   *Acuan*: Gunakan nilai manual `style="border-radius: 9999px;"` atau kelas kustom di luar override config untuk elemen sirkular sempurna.
2.  **Perbedaan Kode Warna Navy**:
    *   *Kelainan*: Di dalam metadata `designMd` tertulis Deep Navy menggunakan Hex `#0B192C`. Namun, di dalam daftar `colors` Tailwind konfigurasi pada halaman HTML, warna Navy primer didefinisikan sebagai `"primary-container": "#0e1c2f"` (RGB sedikit lebih terang). Hal ini menyebabkan adanya dua varian warna Navy yang dipakai secara berdampingan.
3.  **Duplikasi Skema Warna Aksen Oranye (Amber)**:
    *   *Kelainan*: Konfigurasi warna Stitch menyebut satu nama tunggal "Industrial Amber (#F97316)". Namun, pada konfigurasi warna Tailwind dan implementasi UI di halaman, warna oranye dipecah menjadi dua properti: `"secondary": "#9d4300"` (warna oranye gelap/bata untuk CTA primer) dan `"secondary-container": "#fd761a"` (warna oranye terang menyala untuk navbar CTA). Nilai asli `#F97316` justru tidak terpakai secara langsung dalam styling kode CSS.
