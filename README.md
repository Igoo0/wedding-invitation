# Undangan Pernikahan Digital — Abednego & Resta

Undangan pernikahan digital dibangun dengan **Next.js 14 (App Router)**,
**Tailwind CSS**, dan **Framer Motion**. Termasuk fitur **AI Wish Formulir**
yang menggunakan **Gemini API** untuk merapikan dan memperindah bahasa
ucapan tamu secara otomatis sebelum tampil di wishlist.

## Fitur

- Halaman sampul dengan nama tamu otomatis dari URL (`?to=Nama+Tamu`)
- Hero section dengan animasi halus (Framer Motion)
- Hitung mundur (countdown) real-time menuju hari-H
- Profil mempelai
- **Our Story**: timeline perjalanan cinta dari pertama bertemu, dekat,
  pacaran, lamaran, prewedding, sampai hari pernikahan — masing-masing
  dengan foto
- **Galeri foto** dengan lightbox (klik foto untuk memperbesar)
- Detail acara (akad & resepsi) dengan integrasi peta lokasi (embed Google Maps
  + tombol "Buka di Google Maps" + salin alamat)
- Formulir RSVP modern (konfirmasi kehadiran, jumlah tamu, ucapan)
- **AI Wish Formulir**: tombol "Percantik dengan AI" yang memanggil Gemini API
  untuk merapikan ejaan & memperindah bahasa ucapan tamu agar terasa lebih
  hangat dan puitis — tamu bisa membandingkan/mengembalikan ke teks asli
  sebelum mengirim
- Wishlist yang menampilkan seluruh ucapan yang masuk
- Desain responsif penuh, tipografi bersih (Marcellus + Jost + Parisienne)

## Cara menjalankan

1. Install dependencies:
   ```bash
   npm install
   ```

2. Salin file environment lalu isi API key Gemini kamu:
   ```bash
   cp .env.local.example .env.local
   ```
   Dapatkan `GEMINI_API_KEY` gratis di https://aistudio.google.com/app/apikey
   dan tempel ke dalam `.env.local`.

3. Jalankan mode development:
   ```bash
   npm run dev
   ```
   Buka http://localhost:3000?to=Nama+Tamu

4. Build untuk produksi:
   ```bash
   npm run build && npm run start
   ```

## Kustomisasi konten

Semua data (nama mempelai, tanggal, lokasi, quote, dsb) diatur di satu
tempat: **`lib/weddingData.ts`**. Tidak perlu menyentuh komponen lain untuk
mengganti konten dasar.

### Mengganti foto

Semua foto saat ini adalah **foto stok gratis dari Pexels** (boleh dipakai
komersial, tanpa perlu atribusi) sebagai placeholder sementara. Untuk
memakai foto asli kalian:

1. Taruh foto di folder `public/images/` (mis. `public/images/hero.jpg`)
2. Buka `lib/weddingData.ts`, ganti nilai berikut dengan path foto kalian:
   - `heroPhoto` — foto bulat di hero section
   - `coverPhoto` — foto latar di halaman sampul
   - `gallery` — array foto untuk section Galeri (foto pertama otomatis
     tampil lebih besar)
   - `ourStory[].image` — foto untuk tiap tahap di timeline "Our Story"
3. Contoh path lokal: `"/images/hero.jpg"` (tanpa perlu URL penuh)

Untuk lokasi acara, ganti nilai berikut di `lib/weddingData.ts`:
- `mapEmbedSrc` — URL embed Google Maps (klik "Bagikan" → "Sematkan peta" di
  Google Maps, lalu ambil URL dari atribut `src` pada kode iframe)
- `mapDirectionUrl` — link Google Maps biasa untuk tombol navigasi

## Wishlist & data tamu

Demo ini menyimpan ucapan tamu di `localStorage` browser masing-masing agar
bisa langsung dicoba tanpa database. Untuk penggunaan nyata (ucapan yang
sama terlihat oleh semua tamu), sambungkan `onAddWish` di
`components/InvitationApp.tsx` ke API/database kamu sendiri (mis. Supabase,
Firebase, atau endpoint API buatan sendiri) menggantikan `localStorage`.

## Struktur proyek

```
app/
  api/wish/route.ts     → endpoint server yang memanggil Gemini API
  layout.tsx            → font & metadata
  page.tsx              → entry point (Suspense wrapper)
  globals.css
components/
  InvitationApp.tsx     → merangkai seluruh section + state
  CoverScreen.tsx        Hero.tsx        Countdown.tsx
  CoupleSection.tsx      EventDetails.tsx
  RSVPForm.tsx           WishList.tsx    Footer.tsx
  BotanicalDivider.tsx  → elemen visual signature (garis botani animasi)
lib/
  weddingData.ts        → SEMUA konten diatur di sini
```

## Deploy

Paling mudah deploy ke [Vercel](https://vercel.com):
1. Push folder ini ke repo GitHub.
2. Import ke Vercel, tambahkan environment variable `GEMINI_API_KEY` di
   pengaturan project.
3. Deploy — selesai.
