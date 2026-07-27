# Undangan Pernikahan — Algi & Unan

Micro-site undangan pernikahan dengan scrollytelling: satu section Love Story
yang menempel di layar sementara ilustrasi kedua mempelai berjalan mendekat
menuju pelaminan, ditambah RSVP + dinding ucapan yang tampil real-time.

Dibangun mengikuti PRD `PRD Undangan Pernikahan Algi & Unan`.

## Menjalankan pertama kali

```bash
npm install
npm run dev
```

Buka http://localhost:3000

Tanpa konfigurasi apa pun app langsung jalan: ucapan disimpan ke file JSON di
`.data/messages.json` dan dinding ucapan memakai polling 8 detik. Untuk masuk
ke panel admin di http://localhost:3000/admin, pakai kredensial development
bawaan (lihat `.env.example`): email `admin@undangan.local`, password
`rahasia123`. Salin `.env.example` jadi `.env.local` kalau ingin mengubahnya.

## Stack

| Bagian | Teknologi |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS v4 (token warna di `src/app/globals.css`) |
| Scrollytelling | GSAP + ScrollTrigger |
| Smooth scroll | Lenis |
| Database | Prisma + PostgreSQL (Supabase) — opsional saat development |
| Real-time | Supabase Realtime — fallback polling kalau belum diatur |
| Auth admin | Cookie httpOnly bertanda tangan HMAC (Web Crypto) + middleware |

## Struktur penting

```
src/
├── app/
│   ├── page.tsx                    komposisi seluruh section
│   ├── admin/                      /admin dan /admin/login
│   └── api/
│       ├── messages/               endpoint publik RSVP + ucapan
│       └── admin/                  endpoint khusus admin (butuh sesi)
├── components/
│   ├── LoadingScreen.tsx           animasi teks outline → filling
│   ├── SmoothScroll.tsx            Lenis + sinkronisasi ScrollTrigger
│   ├── illustrations/              aset SVG placeholder
│   └── sections/                   Hero, Countdown, LoveStory, dst.
├── hooks/useMessages.ts            realtime / polling dinding ucapan
├── lib/config.ts                   SEMUA data undangan (edit di sini)
└── middleware.ts                   proteksi /admin
```

## Mengganti konten

Semua teks, nama, tanggal, venue, rekening, dan milestone cerita ada di
`src/lib/config.ts`. Tanggal masih placeholder — selama `isDateConfirmed`
bernilai `false`, UI menampilkan label "Tanggal menyusul".

## Mengganti ilustrasi

`src/components/illustrations/Bride.tsx` dan `Groom.tsx` berisi ilustrasi
placeholder (mempelai wanita berhijab + gaun, mempelai pria berjas + peci).
Kalau diganti aset lain, pertahankan class hook animasi berikut karena dipakai
oleh `LoveStory.tsx`:

`js-bride-gown`, `js-bride-veil`, `js-groom-leg-a`, `js-groom-leg-b`,
`js-groom-arm-a`, `js-groom-arm-b`

Untuk upgrade ke animasi Rive/Lottie (sesuai PRD), ganti isi `<Bride />` dan
`<Groom />` dengan komponen Rive dan kendalikan state-nya dari nilai `progress`
di `LoveStory.tsx`.

## Menyiapkan database + realtime (sebelum deploy)

1. Buat project di Supabase, salin connection string ke `DATABASE_URL`.
2. `npm run db:push` untuk membuat tabel.
3. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Di Supabase: Database → Replication, aktifkan realtime untuk tabel `Message`.
5. Aktifkan Row Level Security untuk tabel `Message` dan cukup beri policy
   `SELECT` untuk anon — semua penulisan tetap lewat API route, bukan langsung
   dari browser.

> Penyimpanan file JSON hanya untuk development. Filesystem di Vercel bersifat
> read-only, jadi `DATABASE_URL` wajib diisi sebelum deploy.

## Menyiapkan admin untuk production

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"  # SESSION_SECRET
npm run hash-password -- "password-yang-kuat"                             # ADMIN_PASSWORD_HASH
```

Isi `SESSION_SECRET`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD_HASH` di environment
variable Vercel. `ADMIN_PASSWORD` polos otomatis ditolak di production.

## Yang belum dikerjakan

- Foto galeri masih kotak placeholder
- Aset ilustrasi masih generik, belum digambar menyerupai Algi & Unan
- Musik latar belum diputuskan (lihat Open Questions di PRD)
- Link undangan personal per-tamu (`?to=Nama`) belum dibuat
