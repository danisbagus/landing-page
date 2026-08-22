# Implementation Plan: Astro + Tailwind CSS Conversion (demo-2)

Rencana konversi komponen React (`.tsx`) yang sudah dibuat sebelumnya menjadi arsitektur Astro yang *production-ready*. Fokus utamanya adalah memindahkan semua elemen statis menjadi komponen `.astro` murni (Zero-JS) demi menunjang performa (Core Web Vitals) yang maksimal, lalu mempertahankan `.tsx` (sebagai "React Island") hanya di tempat dengan kebutuhan event interaktif.

## 1. Analisis Interaktivitas komponen (Astro vs React)

Berdasarkan *design system* dan komponen yang baru saja dibuat:

- **`.astro` murni (Static, Zero-JS)**: `Hero`, `ProblemSection`, `SolutionSection`, `FeaturesSection`, `PortfolioSection`, `SocialProofSection`, `ProcessSection`, `CTASection`.
  *Alasan*: Komponen ini hanya sebatas visual, grid, typography, dan Anchor Tags CTA untuk WhatsApp. Render 100% sisi server akan memastikan halaman termuat sangat cepat.

- **`.tsx` (React Island - Client-side JS)**: `FAQSection.tsx`
  *Alasan*: Versi sebelumnya untuk FAQ bersifat statis rata (seluruh jawaban terbuka). Untuk ukuran landing page production, biasanya konten panjang di-*collapse* ke format **Accordion/Dropdown** UI.
  *Directive*: `<FAQSection client:visible />` 
  *Penjelasan Directive*: Menggunakan `client:visible` agar beban interaktivitas FAQ (React runtime) tidak di-*parse* oleh browser sampai user tiba / menggulir (scroll) hingga memandang section tersebut.

- **`.tsx` (Mobile Menu - Opsional/Nantinya)**: Jika akan dibuat `Navbar.tsx` (tidak dibuat pada siklus komponen kemarin), maka memakai `<Navbar client:load />` karena butuh *toggle event* navigasi yang paling pertama tampak di layar.

## 2. Rencana Struktur Direktori Project

```text
src/
├── layouts/
│   └── Demo2Layout.astro            <-- (Baru) Memuat Google Fonts & <head> Metadata
├── pages/
│   └── demo-2/
│       └── index.astro              <-- (Diubah) Titik masuk yang mengimpor & merender bagian A-Z
└── components/
    └── demo-2/
        ├── Hero.astro               <-- (Portingan dari TSX ke Astro)
        ├── ProblemSection.astro     <-- (Portingan dari TSX ke Astro)
        ├── SolutionSection.astro    <-- (Portingan dari TSX ke Astro)
        ├── FeaturesSection.astro    <-- (Portingan dari TSX ke Astro)
        ├── PortfolioSection.astro   <-- (Portingan dari TSX ke Astro)
        ├── SocialProofSection.astro <-- (Portingan dari TSX ke Astro)
        ├── ProcessSection.astro     <-- (Portingan dari TSX ke Astro)
        ├── FAQSection.tsx           <-- (Akan direvisi menggunakan React state "isOpen")
        └── CTASection.astro         <-- (Portingan dari TSX ke Astro)
```

## 3. Detail Eksekusi & Isi Komponen

### A. Setup Font Loading & Layout (`src/layouts/Demo2Layout.astro`)
Menggunakan font `Hanken Grotesk`, `Inter`, dan `JetBrains Mono` sesuai panduan `DESIGN.md`.
```astro
---
// Setup Layout Component
export interface Props {
  title: string;
}
const { title } = Astro.props;
---
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title}</title>
    
    <!-- Fast Google Fonts Preconnection -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@600;700&family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  </head>
  <body class="bg-[#f5f5f7] font-['Inter'] antialiased">
    <slot />
  </body>
</html>
```

### B. Setup Landing Page Utama (`src/pages/demo-2/index.astro`)
Mengimpor semua komponen (Astro & TSX) yang dipetakan secara sekuesial menjadi sebuah Landing Page utuh.
```astro
---
import Demo2Layout from '../../../layouts/Demo2Layout.astro';
import Hero from '../../../components/demo-2/Hero.astro';
import ProblemSection from '../../../components/demo-2/ProblemSection.astro';
import SolutionSection from '../../../components/demo-2/SolutionSection.astro';
import FeaturesSection from '../../../components/demo-2/FeaturesSection.astro';
import PortfolioSection from '../../../components/demo-2/PortfolioSection.astro';
import SocialProofSection from '../../../components/demo-2/SocialProofSection.astro';
import ProcessSection from '../../../components/demo-2/ProcessSection.astro';
// React component dipanggil khusus
import FAQSection from '../../../components/demo-2/FAQSection';
import CTASection from '../../../components/demo-2/CTASection.astro';
---

<Demo2Layout title="Shoecare.Sub | Cuci Sepatu Profesional">
  <Hero />
  <ProblemSection />
  <SolutionSection />
  <FeaturesSection />
  <PortfolioSection />
  <SocialProofSection />
  <ProcessSection />
  
  <!-- Interactive React Island: Only load JS when FAQ enters viewport -->
  <FAQSection client:visible />
  
  <CTASection />
</Demo2Layout>
```

### C. Anatomi Konversi `.astro` (Berlaku untuk 8 komponen statis murni)
Metode standarisasi pemindahan kode dari React ke Astro melibatkan:
1. Membuang deklarasi fungsional `const ComponentName = () => { return (...) }`
2. Menghapus line `import React from 'react'`
3. Seluruh variabel konstanta JS seperti `const WA_NUMBER` maupun array data `.map()` akan dilokalisir ke bagian atas antara sekat Frontmatter (`---`) Astro.
4. Ekspresi `className=` di `.tsx` diganti murni menjadi `class=` biasa pada HTML Astro. KECUALI di dalam file `.tsx` yang dipertahankan.

*Contoh Ringkas (Hero.astro):*
```astro
---
const WA_NUMBER = "6280000000000"; 
const WA_MESSAGE = encodeURIComponent("Halo Shoecare.Sub, saya mau tanya-tanya soal cuci sepatu 🙏");
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;
---
<section class="w-full bg-[#f5f5f7] py-[80px] lg:py-[120px] px-[16px] lg:px-[64px] font-['Inter']">
  <!-- HTML yang sama persis namun merubah "className" menjadi "class" -->
</section>
```

### D. Interaktivitas FAQ (`src/components/demo-2/FAQSection.tsx`)
Struktur FAQ akan dirombak tipis untuk memasang elemen HTML `<button>` dan *state tracking* `activeIndex` menggunakan *React Hooks* (memungkinkan pengguna membuka panel klik per klik), namun warna desain tidak berbenturan dengan parameter dari `DESIGN.md`. 
```tsx
import React, { useState } from 'react';

// Konten komponen persis sedia kala, dengan implementasi state...
```
