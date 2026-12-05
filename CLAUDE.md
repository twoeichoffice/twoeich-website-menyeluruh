# Website Twoeich

Website statis (HTML/CSS/JS, tanpa build) untuk Twoeich: brand Twoeicharm (Italian charm
bracelet) dan Casecust. Fitur utama: **studio desain gelang**. Pembeli memilih
jumlah mata, menyusun charm, melihat pratinjau 3D, menyimpan gambar, lalu pesan via WhatsApp.

## Jalankan
- Lokal: `npm run dev` lalu buka http://localhost:8080
- Audit: `npm run audit` (butuh Playwright; laporan di `docs/audit-latest.md`)
- Perawatan: perintah `/rawat-website` atau agent `penjaga-website`

## Peta file
- `js/config.js`: info toko (WA, IG, harga dasar per mata, outlet, brand)
- `js/charms.js`: katalog charm
- `js/app.js`: logika studio · `css/style.css`: tampilan · `index.html`: struktur
- `docs/BACKLOG.md` · `docs/CHANGELOG.md` · `docs/audit-latest.md`

## Aturan brand
- Nuansa: hangat, personal, playful-elegan. Bahasa Indonesia santai ("kamu"), bukan kaku.
- Warna: baby pink `#fde8ee`, tinta `#2b2420`, aksen cherry `#b4233b`, emas `#c9a35b`.
- Logo: `img/logo-twoeich.webp` (hitam), `img/logo-casecust.webp` (pink #ff0a6c).
- Font: Fraunces (judul), Plus Jakarta Sans (teks).
- Semua aset orisinal milik Twoeich. Jangan pakai karakter berlisensi atau aset brand lain.
- Mobile-first (pembeli dari Instagram). Selalu cek lebar 390px.
- Harga = estimasi; admin mengonfirmasi via WhatsApp.
- Street Charm JANGAN ditampilkan di website sampai pemilik minta.

## Sumber data asli
- Harga: Supabase `twoeich-os` → tabel `docs`, path `config/master` → `products` (field `price` = pricelist A; `pl` = pricelist B/C). Harga satuan untuk charm/gelang; paket BUNDLING disimpan terpisah di `CFG.bundles`. Rantai gold/rose lama TIDAK dijual; yang dijual: Polos, Glowing, Pattern, dan Polos Berwarna Rp65.000 (8 warna, lihat `CFG.bracelets`).
- Outlet: Google Sheets `Rekap_Omzet_Twoeicharm` & `Casecust_Rekap_Omzet_v2` → tab `Rekap Outlet` (outlet dengan omzet bulan berjalan/sebelumnya).
- Foto: field `img` produk di Twoeich OS; foto per charm di Drive `COMPRO TWOEICH 2026.pdf`.
