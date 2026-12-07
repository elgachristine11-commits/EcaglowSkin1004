# Eca Glow – Aplikasi Penjualan Skincare Online Berbasis Cloud
Versi katalog produk **SKIN1004** (Madagascar Centella).

Teknologi: HTML, CSS, JavaScript + Supabase (Auth, PostgreSQL, Storage).

## Struktur folder
```
eca-glow/
├── index.html          Katalog produk (pelanggan)
├── login.html          Login & registrasi
├── keranjang.html      Keranjang & checkout
├── pesanan.html        Riwayat pesanan & upload bukti bayar
├── admin/
│   ├── index.html      Dashboard admin
│   ├── produk.html     CRUD produk
│   └── pesanan.html    Verifikasi pembayaran & status pesanan
├── images/             <- taruh foto produk di sini (lihat images/CARA-ISI-FOTO.txt)
├── css/style.css
├── js/config.js        <- isi URL & anon key Supabase
├── js/common.js
├── database/schema.sql <- jalankan di Supabase SQL Editor
└── perancangan/        Use Case, Flowchart, Activity, Sequence, ERD, UI
```

## Cara menjalankan (VS Code)
1. Buat project di https://supabase.com (New project).
2. Buka **SQL Editor**, tempel isi `database/schema.sql`, klik **Run**.
3. Buka **Project Settings > API**, salin *Project URL* dan *anon public key* ke `js/config.js`.
4. (Untuk uji coba) **Authentication > Providers > Email**: matikan *Confirm email*.
5. Buka folder di VS Code, pasang ekstensi **Live Server**, klik kanan `login.html` > *Open with Live Server*.
6. Jalankan `database/seed_users.sql` di SQL Editor untuk membuat akun contoh: admin / admin123 (ketik `admin` di kolom email) dan elga@gmail.com / elga123.
7. Login ulang: admin masuk ke dashboard, pelanggan ke katalog.

## Pengujian (Tahap 6)
Login, CRUD produk, checkout, upload bukti bayar, verifikasi admin, dan akses dari HP/laptop.

## Deployment (Tahap 5)
Unggah folder ke Netlify, Vercel, Cloudflare Pages, atau GitHub Pages. Tidak perlu build.
