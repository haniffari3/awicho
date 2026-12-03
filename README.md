# Awicho Website

Website penjualan produk Awicho (oleh-oleh khas Ngawi). React 18 (via CDN), parallax scroll, glassmorphism, tombol CTA WhatsApp.

## Struktur
```
public/awicho/
  index.html        halaman utama
  css/style.css     gaya (palet Opsi C, glassmorphism)
  js/app.js         komponen React (data produk, nomor WA)
  images/           logo dan foto produk
routes/web.php.snippet   route untuk Laravel
docs/point.md            catatan diskusi dan spesifikasi
```

## Pasang di Laravel
1. Salin folder `public/awicho` ke folder `public/` proyek Laravel.
2. Buka `routes/web.php`, ganti route `/` dengan isi `routes/web.php.snippet`.
3. Jalankan `php artisan serve`, lalu buka `http://localhost:8000`.

Tidak perlu `npm install` atau build. Halaman memakai React dan font dari CDN, jadi pengunjung perlu koneksi internet.

## Ubah isi
- Nomor WhatsApp: variabel `NO` di `js/app.js` (format 62..., tanpa tanda + dan spasi). Saat ini 628953666649097.
- Produk dan harga: array `P` di `js/app.js`. Format: [nama, badge, harga, keterangan harga, kunci foto].
- Foto: ganti file di `images/` dengan nama yang sama (persegi 1:1, 640 px ke atas).
- Warna: variabel di bagian atas `css/style.css`.

## Palet (Opsi C)
Sunny Mango #FFB703 · Fresh Pandan Teal #2A9D8F (teal tua #1F7A6F untuk tombol dan teks) · Warm Berry Coral #E76F51 · Cocoa Roast #4A2C2A · Crisp Milk White #FFFFFF.
Teks tombol coral memakai #2B1716 agar kontras cukup.

## Catatan
- Harga "Tempe Chocolate Bar" ditulis Rp 10.000/pcs dan Rp 90.000/pack; konfirmasi ke owner.
- Menu Paket Hampers, Lokasi Toko, dan marketplace belum ada karena datanya belum dikirim.
- Foto bisa disimpan dengan ukuran asli bila ingin lebih tajam; file di sini sudah diperkecil.
