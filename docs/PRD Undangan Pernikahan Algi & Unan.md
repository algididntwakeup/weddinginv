# PRD & Skenario: Website Undangan Pernikahan — Algi & Unan

*Versi draf 1 — 26 Juli 2026. Dokumen ini jadi acuan sebelum masuk tahap development.*

## 1\. Latar Belakang & Tujuan

Algi & Unan mau punya website undangan pernikahan yang simpel tapi *out of the box* — bukan template undangan digital yang pasaran. Dua pembeda utama yang diminta:

1. Ada efek **parallax** yang menampilkan ilustrasi pengantin (cewek & cowok) berjalan mendekat menuju pelaminan, sebagai storytelling visual saat tamu scroll — bukan cuma gambar statis.
2. Ada **API buku tamu (guestbook)** supaya pengunjung web bisa kirim pesan/ucapan langsung dari website, bukan cuma lewat WhatsApp/komentar Instagram.

Lokasi acara: **Green Forest Lembang** — venue outdoor bernuansa hutan pinus/garden, jadi tema visual pastel \+ nature sangat nyambung dengan konsep venue\-nya.

## 2\. Ringkasan Konsep (Elevator Pitch)

Bukan "template undangan digital" yang biasa beredar (bingkai emas/ornamen, font script klise, clip art bunga generik, musik latar lagu yang itu\-itu terus). Arahnya lebih ke **micro\-site scrollytelling ala editorial/awwwards** — satu halaman scroll dengan nuansa pastel yang lebih *moody* (bukan pastel gradient manis khas Canva), terinspirasi suasana hutan pinus Green Forest Lembang.

Saat tamu scroll, section **Love Story** akan "pin" (nempel) di layar sementara ilustrasi Algi & Unan berjalan mendekat menuju pelaminan lewat animasi karakter (walk\-cycle, bukan sekadar gambar statis yang digeser) yang dipadukan dengan parallax multi\-layer. Kesannya lebih seperti membuka mini\-cerita interaktif dibanding formulir undangan berbingkai yang biasa dipakai.

Di bagian bawah, tamu tetap bisa RSVP dan kirim ucapan yang langsung tersimpan lewat API dan tampil di dinding ucapan.

## 3\. Target Pengguna

| Peran | Kebutuhan Utama |
| --- | --- |
| Tamu undangan (mobile\-first, segala usia) | Info acara jelas & cepat ditemukan, gampang konfirmasi hadir, gampang kirim ucapan, gampang buka maps |
| Algi & Unan (pemilik acara) | Bisa pantau siapa yang konfirmasi hadir \+ jumlah tamu, baca semua ucapan, moderasi kalau ada spam |

Catatan: untuk v1, "panel admin" cukup sederhana (lihat data, bukan dashboard kompleks) — detail di bagian Open Questions.

## 4\. Skenario Pengguna (User Journey)

### 4\.1 Skenario Tamu Undangan

1. Tamu klik link undangan (WA/medsos) → website mulai dimuat, muncul **loading screen**\: teks "Algi & Unan" dalam bentuk outline yang tergambar (stroke draw\-in), lalu terisi warna (fill) begitu asset selesai dimuat — transisi ke Hero berjalan otomatis, tanpa perlu tamu klik tombol apa pun.
2. Landing di **Hero section**\: nama Algi & Unan, tanggal acara, countdown.
3. Scroll ke bawah → melihat **countdown** ke hari\-H.
4. Scroll ke **Love Story** → di sinilah efek parallax utama: section pinned dengan ilustrasi Algi & Unan berjalan mendekat menuju pelaminan, berlapis dengan latar hutan/pepohonan pastel, sinkron dengan progress cerita mereka (kenalan → dekat → lamaran → menikah).
5. Scroll ke **Galeri foto** (placeholder dulu).
6. Scroll ke **Info Acara & Lokasi** → tanggal, waktu, alamat Green Forest Lembang, embed Google Maps, tombol "Buka di Maps".
7. Scroll ke **Info Hadiah/Amplop Digital** (opsional dibuka tamu, collapsible supaya tidak terkesan "minta\-minta" di awal).
8. Scroll ke **RSVP & Ucapan**\: isi nama, konfirmasi hadir/tidak/masih ragu, jumlah orang, dan tulis pesan ucapan → submit → data terkirim ke API → pesan langsung muncul di dinding ucapan.
9. Tamu bisa scroll dinding ucapan untuk baca pesan dari tamu lain — **termasuk pesan yang baru saja dikirim tamu lain yang sedang online di saat bersamaan**, karena dinding ucapan sifatnya real\-time (lihat 9.6).

### 4\.2 Skenario Algi & Unan (Pemilik Acara / Admin)

1. Buka halaman `/admin/login` di web ini sendiri, masuk pakai kredensial admin (bukan lewat dashboard Supabase langsung — ada halaman khusus terpisah dari alur scroll tamu).
2. Masuk ke **Admin Dashboard** (`/admin`): lihat ringkasan — total konfirmasi Hadir / Tidak Hadir / Masih Ragu, estimasi total jumlah tamu, dan jumlah ucapan yang masuk.
3. Lihat daftar lengkap RSVP \+ ucapan, bisa difilter berdasarkan status kehadiran dan dicari berdasarkan nama.
4. Moderasi: sembunyikan/hapus pesan yang spam atau tidak pantas langsung dari dashboard — perubahan ini juga langsung hilang dari dinding ucapan publik (karena real\-time).
5. (Opsional nice\-to\-have) Export data RSVP ke CSV untuk keperluan checklist tamu di hari\-H.

## 5\. Ruang Lingkup (Scope)

**Masuk scope v1:**

- Loading screen animasi teks outline → filling (bukan gate klik manual)
- Hero \+ countdown
- Love story dengan efek parallax (pinned scrollytelling)
- Galeri foto (placeholder)
- Info acara \+ Maps
- Info hadiah digital (opsional/collapsible)
- RSVP \+ guestbook dengan API publik, **ucapan tampil real\-time** ke semua pengunjung yang sedang buka web
- **Halaman admin khusus** (`/admin`): login, dashboard rekap, moderasi pesan — bukan cuma lewat dashboard Supabase
- Mobile responsive penuh (mayoritas tamu buka dari HP)

**Belum masuk scope v1 (dicatat di Open Questions):**

- Multi\-bahasa (ID/EN)
- Sistem undangan personal per\-tamu (nama tamu otomatis muncul di URL, cth `?to=Budi`)
- Live streaming acara
- Multi\-admin/role permission — v1 asumsinya satu akun admin (Algi & Unan berbagi satu login)

## 6\. Struktur Halaman (Sitemap — Single Page Scroll)

0. Loading Screen (teks "Algi & Unan" outline → filling, transisi otomatis ke Hero)
1. Hero (nama pengantin, tanggal, countdown singkat)
2. Countdown
3. Love Story (parallax utama, pinned scrollytelling)
4. Galeri Foto
5. Info Acara & Lokasi (Maps)
6. Hadiah / Amplop Digital (collapsible)
7. RSVP \+ Kirim Ucapan (form)
8. Dinding Ucapan (real\-time, dari API)
9. Footer (ucapan terima kasih, credit)

Route terpisah (di luar alur scroll di atas): `/admin/login` dan `/admin` (dashboard khusus Algi & Unan).

## 7\. Konsep Efek Parallax — "Perjalanan Menuju Pelaminan"

Supaya tidak terasa seperti parallax generik (background geser pelan, foreground geser cepat — yang sudah terlalu sering dipakai), section ini dirancang sebagai **pinned scroll scene**\: section Love Story "menempel" penuh satu layar selama beberapa putaran scroll, dan yang berubah adalah *state* dari adegan di dalamnya — bukan sekadar posisi elemen.

**Karakter (aset generik dulu, mudah diganti nanti):** pengantin wanita mengenakan hijab \+ gaun pernikahan, pengantin pria mengenakan jas/beskap sederhana — dicari dari illustration pack generik yang punya varian karakter berhijab (misal dari Freepik/Storyset/Icons8, perlu dicek koleksi mana yang paling cocok gaya line\-art/paper\-cut\-nya, lihat juga bagian 15 Open Questions soal lisensi asetnya).

**Struktur adegan (di dalam satu section yang pinned):**

- Scene 0 — Kenalan: kedua karakter muncul dari sisi berlawanan, jarak masih jauh, latar hutan pinus masih samar/berkabut
- Scene 1 — Jadian: jarak makin dekat, kabut memudar, elemen dekoratif (dedaunan/kunang\-kunang pastel) mulai muncul
- Scene 2 — Lamaran: karakter berhenti sejenak, ada micro\-interaction kecil (misal karakter pria berlutut, sedikit partikel/confetti pastel halus)
- Scene 3 — Menikah: kedua karakter berjalan beriringan ke pelaminan, layer pelaminan & lengkungan bunga masuk dari depan, teks nama Algi & Unan muncul sebagai penutup adegan

Setiap perpindahan scene dan pergerakan tiap layer di\-scrub (di\-"stir" maju\-mundur) mengikuti posisi scroll secara presisi, jadi terasa seperti mengontrol sebuah film pendek dengan scroll — bukan animasi yang cuma "play once" saat section masuk viewport.

**Karakter tidak sekadar digeser posisinya**, tapi punya *walk\-cycle* (animasi jalan yang berulang, kaki & tangan bergerak, termasuk detail gerak gaun/hijab tertiup angin kalau asetnya mendukung) yang kecepatan playback\-nya juga terikat ke progress scroll — ini yang bikin terasa hidup dan beda dari parallax foto/ilustrasi statis pada umumnya.

**Penerapan parallax di section lain (tetap dijaga ringan, sesuai arahan biar keseluruhan tetap simpel):**

- Hero: elemen dekoratif (dedaunan pastel, partikel kabut tipis) bergerak halus mengikuti scroll awal — bukan full pinned scene
- Galeri foto: fade \+ slight vertical parallax antar foto saat masuk viewport
- Section lain (Info acara, RSVP) sengaja dibuat flat/static supaya fokus tetap ke Love Story sebagai "centerpiece" dan performa tetap terjaga

**Aksesibilitas:** kalau OS user aktifkan *reduce motion*, seluruh pinning & walk\-cycle otomatis diganti versi statis (gambar diam per\-scene, tanpa scroll\-jacking).

## 8\. Desain & Visual

**Hal\-hal yang sengaja dihindari** (ciri khas undangan digital pasaran yang mau di\-*counter*): bingkai/ornamen emas, clip art bunga generik ala Canva, font script kursif yang itu\-itu terus di semua undangan, layout formal "Kepada Yth. Bapak/Ibu/Saudara/i", tombol gate "Buka Undangan" yang terasa berlebihan, ikon hati generik di countdown, dan musik latar lagu mainstream yang sudah terlalu sering dipakai di undangan digital.

**Arah visual yang dipakai:**

- **Palet warna:** tetap pastel, tapi lebih *muted/moody* — sage green terinspirasi hutan pinus, terracotta dusty (bukan pink manis), cream hangat, dengan satu warna gelap kontras (forest green tua atau charcoal) untuk teks utama supaya tetap kontras & tidak "flat lembek"
- **Tipografi:** ganti dari script cursive klise → pairing serif editorial yang lebih personal (misal Fraunces atau Instrument Serif) untuk nama pengantin/judul, dipadukan sans\-serif modern (Inter atau Geist) untuk body text — kesan lebih seperti majalah/portofolio desain dibanding undangan template
- **Gaya ilustrasi karakter:** line\-art atau paper\-cut style yang lebih personal & bertekstur (bukan flat clipart generik pasaran), pengantin wanita berhijab \+ gaun pernikahan dan pengantin pria berjas/beskap sederhana — placeholder aset generik dulu, nanti bisa disesuaikan ke gaya yang dipilih Algi & Unan
- **Layout:** asymmetric, banyak white space, elemen dekoratif organik (bukan ornamen geometris/gold border) secukupnya di sudut
- **Detail interaksi kecil (micro\-details):** cursor custom halus saat hover tombol, transisi antar section yang smooth (pakai Lenis, lihat bagian stack), loading screen outline\-fill di awal, bukan cuma scroll biasa

## 9\. Spesifikasi Fitur Detail

### 9\.0 Loading Screen (Animasi Teks Outline → Filling)

- Begitu website dibuka, tampil full\-screen loading dengan teks "Algi & Unan" dalam bentuk outline (stroke SVG) yang tergambar progresif mengikuti progress loading asset (font, ilustrasi awal, aset animasi Rive/Lottie)
- Setelah garis outline selesai tergambar, teks berubah dari outline menjadi filled (solid color) sebagai penanda loading selesai
- Transisi otomatis (fade/slide) ke Hero section — **tidak ada tombol "Buka Undangan" yang perlu diklik tamu**
- Durasi dijaga singkat & wajar: ada minimum display time (± 1–1.5 detik) supaya animasi tetap terlihat meski asset sudah ready duluan, tapi tidak dipaksakan lama kalau koneksi lambat — progress tetap merepresentasikan loading asli, bukan animasi palsu
- Teknis: SVG `stroke-dasharray`/`stroke-dashoffset` untuk animasi outline draw, dikombinasikan dengan GSAP timeline untuk transisi fill & exit ke Hero

### 9\.1 Hero \+ Countdown

- Nama pengantin besar, tanggal acara, lokasi singkat
- Countdown real\-time (hari:jam:menit:detik) ke tanggal acara
- Musik latar: lihat Open Questions (15) — belum diputuskan karena gate "Buka Undangan" yang biasanya jadi trigger autoplay sudah ditiadakan

### 9\.2 Love Story (Parallax)

- 3\-4 milestone cerita (kenalan, jadian, lamaran, menikah) ditampilkan sebagai teks singkat yang muncul bertahap seiring parallax berjalan
- Placeholder ilustrasi bisa diganti nanti dengan style karakter Algi & Unan

### 9\.3 Galeri Foto

- Grid/masonry sederhana, placeholder image dulu, lazy\-loaded biar ringan

### 9\.4 Info Acara & Lokasi

- Tanggal & waktu acara (placeholder: *\[Tanggal Acara — TBD\]*)
- Nama venue: Green Forest Lembang \+ alamat lengkap
- Embed Google Maps \+ tombol "Buka di Google Maps"

### 9\.5 Info Hadiah/Amplop Digital

- Section collapsible ("Tampilkan Info Hadiah") berisi nomor rekening/e\-wallet — data sensitif ini **tidak** disimpan di API publik, cukup ditampilkan statis di frontend

### 9\.6 RSVP & Guestbook \+ API

- Form: Nama, Status Kehadiran (Hadir / Tidak Hadir / Masih Ragu), Jumlah Orang (kalau hadir), Pesan/Ucapan
- Submit → POST ke API → tersimpan ke database → langsung tampil di dinding ucapan pengirim sendiri (optimistic UI)
- **Real\-time ke semua pengunjung lain:** dinding ucapan subscribe ke perubahan data (via Supabase Realtime), jadi begitu ada tamu lain kirim ucapan, semua orang yang sedang buka web melihatnya muncul otomatis tanpa perlu refresh
- Dinding ucapan menampilkan pesan terbaru dulu, dengan pagination/"load more" untuk histori lama (data lama tetap diambil lewat REST GET, hanya data baru yang didorong via realtime)
- Proteksi dasar: honeypot field tersembunyi \+ rate limit per IP (cegah spam bot), karena endpoint ini publik

### 9\.7 Admin Panel (`/admin`)

- **Login** (`/admin/login`): satu akun admin (dipakai bersama oleh Algi & Unan), autentikasi via session cookie — lihat detail teknis di 10.1
- **Dashboard ringkasan:** kartu total konfirmasi Hadir / Tidak Hadir / Masih Ragu, total estimasi jumlah tamu (dari `guestCount`), total ucapan masuk
- **Daftar RSVP & ucapan:** tabel dengan filter status kehadiran \+ pencarian nama
- **Moderasi:** tombol sembunyikan/hapus per pesan — begitu dihapus/disembunyikan, langsung hilang dari dinding ucapan publik (efek dari flag `isApproved` \+ realtime broadcast)
- **(Opsional nice\-to\-have)** export data RSVP ke CSV
- Semua endpoint di halaman ini butuh sesi admin yang valid — tidak ada data sensitif yang diekspos ke endpoint publik

## 10\. Arsitektur Teknis

### 10\.1 Stack (sesuai arahan: Next.js full\-stack \+ library kekinian untuk animasi)

- **Framework:** Next.js (App Router) — satu project untuk frontend \+ API routes \+ halaman admin
- **Styling:** Tailwind CSS
- **Scroll storytelling & pinning:** **GSAP \+ ScrollTrigger** — dipakai untuk pinned scene di Love Story (scrub timeline mengikuti scroll) dan animasi loading screen (outline → fill)
- **Smooth scroll:** **Lenis** — biar keseluruhan scroll terasa lebih premium/cinematic, cocok dipasangkan dengan GSAP ScrollTrigger
- **Animasi karakter (walk\-cycle):** **Rive** (atau **Lottie** sebagai alternatif yang lebih ringan/familiar) — animasi vector interaktif yang state/progress\-nya bisa dikontrol langsung dari scroll progress
- **Micro\-interactions non\-scroll:** Framer Motion tetap dipakai untuk animasi ringan di luar scene utama (hover, fade\-in form, dsb.)
- **Komponen UI (form RSVP, tabel admin, dsb.):** **shadcn/ui** \+ Radix — komponen aksesibel & gampang di\-custom sesuai palet
- **Autentikasi admin:** Auth.js (NextAuth) Credentials Provider dengan satu akun admin (kredensial disimpan sebagai hash di environment/database), sesi dilindungi lewat Next.js middleware yang mem\-block akses `/admin/*` tanpa sesi valid
- **Database:** PostgreSQL via Supabase (free tier)
- **Real\-time guestbook:** **Supabase Realtime** — client subscribe ke perubahan tabel `Message` (insert/update/delete), sehingga dinding ucapan ter\-update otomatis di semua browser yang sedang terbuka tanpa perlu polling manual
- **ORM:** Prisma
- **Hosting:** Vercel
- **Anti\-spam:** rate limiting (Upstash Redis atau in\-memory untuk skala kecil) \+ honeypot field
- **(Opsional/nice\-to\-have, kalau mau lebih jauh lagi):** subtle depth WebGL di background Hero pakai **React Three Fiber** — tetap opt\-in supaya kompleksitas & bundle size terkontrol

### 10\.2 Data Model (draf)

```
Message
- id            : uuid (primary key)
- name          : string
- attendance    : enum ("hadir" | "tidak_hadir" | "masih_ragu")
- guestCount    : int, nullable
- message       : text
- isApproved    : boolean, default true
- createdAt     : datetime
```

```
AdminUser
- id            : uuid (primary key)
- email         : string, unique
- passwordHash  : string
```

Catatan: `AdminUser` sengaja dibuat minimal (satu baris data untuk satu akun bersama Algi & Unan) — tidak perlu sistem role/permission kompleks untuk v1 (lihat 5. Ruang Lingkup).

### 10\.3 API Endpoint Spec (draf)

**Publik:**

**POST `/api/messages`** — kirim ucapan \+ RSVP baru

```
Request body:
{
  "name": "string",
  "attendance": "hadir" | "tidak_hadir" | "masih_ragu",
  "guestCount": number | null,
  "message": "string",
  "honeypot": ""   // harus kosong, kalau terisi = bot, request ditolak
}

Response 201:
{
  "id": "uuid",
  "name": "...",
  "attendance": "...",
  "guestCount": ...,
  "message": "...",
  "createdAt": "..."
}
```

**GET `/api/messages?page=1&limit=20`** — ambil daftar ucapan (untuk dinding ucapan, initial load/histori lama), terbaru dulu, hanya yang `isApproved = true`. Update baru setelah initial load didorong lewat **Supabase Realtime subscription** langsung dari client, bukan lewat endpoint ini.

**Khusus admin (butuh sesi login valid, dilindungi middleware — bukan header key statis):**

**POST `/api/admin/login`** — login admin (email \+ password) → set session cookie

**GET `/api/admin/messages`** — ambil semua data RSVP \+ ucapan (termasuk yang `isApproved = false`), dengan filter `?attendance=` dan `?search=`

**PATCH `/api/admin/messages/:id`** — update `isApproved` (dipakai untuk sembunyikan/tampilkan lagi pesan)

**DELETE `/api/admin/messages/:id`** — hapus permanen pesan

## 11\. Non\-Functional Requirements

- **Mobile\-first & responsive** — mayoritas tamu buka via HP
- **Performa:** gambar lazy\-load, animasi parallax tetap ringan (target skor Lighthouse performance \> 85 di mobile)
- **Aksesibilitas:** hormati `prefers-reduced-motion`, kontras warna tetap terbaca meski palet pastel
- **Keamanan API:** validasi input di server, rate limiting, honeypot, endpoint hapus data diproteksi API key
- **SEO/share preview:** meta tag Open Graph biar preview link di WhatsApp terlihat rapi (nama pengantin \+ gambar cover)

## 12\. Metrik Keberhasilan

- Jumlah tamu yang submit RSVP dibanding jumlah undangan yang dikirim
- Jumlah ucapan yang masuk lewat guestbook
- Tidak ada keluhan soal loading lambat / animasi patah\-patah di HP low\-end

## 13\. Milestone / Rencana Kerja (Usulan)

1. **Setup & Skeleton** — struktur project Next.js, palet warna moody\-pastel, tipografi editorial, komponen dasar tiap section (masih statis)
2. **Loading Screen & Scrollytelling Love Story** — animasi outline→fill loading screen, setup GSAP ScrollTrigger (pinning \+ scrubbed timeline per scene) \+ Lenis smooth scroll, integrasi walk\-cycle karakter (Rive/Lottie) dengan aset generik berhijab
3. **API, Database & Real\-time** — setup Supabase \+ Prisma, endpoint publik RSVP/ucapan, integrasi Supabase Realtime supaya dinding ucapan live untuk semua pengunjung
4. **Admin Panel** — setup Auth.js untuk login admin, dashboard rekap, tabel RSVP \+ moderasi (approve/hide/hapus)
5. **Polish & Responsif** — rapikan tampilan mobile (termasuk fallback non\-pinned untuk layar kecil/reduce motion), tambahkan galeri, info acara, maps
6. **Testing & Deploy** — cek performa (dampak GSAP/Rive ke bundle size & FPS di HP low\-end), aksesibilitas, keamanan halaman admin, deploy ke Vercel, tes end\-to\-end kirim ucapan \+ realtime

## 14\. Risiko & Asumsi

- Pendekatan pinned scrollytelling (GSAP ScrollTrigger) \+ animasi karakter (Rive/Lottie) lebih kompleks dibanding parallax translate biasa — perlu dijaga supaya tetap ringan di HP low\-end (budget performa jadi prioritas sejak awal, bukan belakangan)
- Efek parallax custom (walk\-cycle karakter) butuh effort desain lebih dari parallax foto biasa — di awal pakai placeholder ilustrasi generik dulu
- Karena API publik, perlu extra perhatian di anti\-spam supaya dinding ucapan tidak dibanjiri bot/spam
- Tanggal acara & data pribadi lain masih placeholder — perlu difinalisasi sebelum go\-live
- Arah desain "anti\-mainstream" ini asumsinya disukai Algi & Unan — kalau nanti pas lihat prototipe ternyata pengen sentuhan yang lebih familiar/tradisional di beberapa bagian, gampang di\-adjust karena struktur kontennya tetap sama

## 15\. Open Questions / Yang Perlu Diputuskan

**Sudah diputuskan (dicatat di sini biar jelas riwayatnya):**

- ~~Tanggal & jam pasti acara~~ → sengaja dibiarkan placeholder dulu, diisi belakangan menjelang finalisasi konten
- ~~Gate "Buka Undangan"~~ → tidak dipakai, diganti loading screen animasi outline→fill
- ~~Halaman admin~~ → dibuat sendiri di web (`/admin`), bukan cuma lewat dashboard Supabase
- ~~Real\-time guestbook~~ → ya, ucapan tampil real\-time ke semua pengunjung yang sedang online
- ~~Ilustrasi parallax~~ → aset generik dulu, karakter wanita berhijab \+ gaun pengantin, pria berjas/beskap

**Masih perlu diputuskan:**

- Musik latar: karena gate "Buka Undangan" (yang biasanya jadi trigger autoplay) sudah dihilangkan, apakah tetap mau ada musik latar dengan tombol toggle mute/unmute manual di pojok layar, atau tidak usah sama sekali?
- Sumber aset ilustrasi generik berhijab: dari illustration pack mana (perlu dicek koleksi & lisensi yang sesuai gaya line\-art/paper\-cut yang diinginkan)?
- Mau ada halaman/link personal per\-tamu (nama otomatis muncul) atau cukup link generik untuk semua?
- Kredensial admin: satu email\+password yang dipakai bersama Algi & Unan, atau masing\-masing punya akun sendiri?
