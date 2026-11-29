# Hanzu Studio

Situs layanan jasa pembuatan website: satu halaman, React + TypeScript + Vite.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # cek tipe lalu bangun ke dist/
npm run preview  # cek hasil build
npm run typecheck
```

## Yang perlu diganti sebelum dipakai

Semua teks, harga, dan kontak ada di `src/content.ts`.

- `studio.whatsapp` ganti dengan nomor asli, format kode negara tanpa tanda plus, contoh `6281234567890`
- `studio.email`, `studio.city`, `studio.hours`
- harga di `services.items` dan `plans.items`
- `projects` masih kosong. Begitu diisi, bagian "Kerja terpilih" otomatis muncul dan tautannya masuk navigasi

## Struktur

```
src/
  content.ts    seluruh teks, harga, kontak, beserta tipenya
  index.css     token warna, tipografi, semua gaya
  sections.tsx  hero, layanan, paket, proses, tanya jawab, kontak
  App.tsx       header, menu ponsel, footer, susunan halaman
  main.tsx      titik masuk
```

## Catatan desain

Kanvas gelap tunggal `#0a0a0a`, tinta putih, satu aksen oranye `#ff7a17` yang dipakai hemat.
Geist untuk display dan teks, Geist Mono untuk label, angka, dan harga. Semua tombol berbentuk
pil bergaris tipis, kartu memakai sudut 8px dengan garis rambut, tanpa bayangan.

## Deploy

Hasil `npm run build` adalah berkas statis di `dist/`, bisa ditaruh di nginx, Vercel, Netlify,
atau Cloudflare Pages tanpa konfigurasi tambahan.
