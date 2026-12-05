# Website Twoeich: Studio Desain Gelang Charm

Website statis untuk Twoeich (Twoeicharm · Casecust). Pembeli bisa:
1. Memilih ukuran gelang (14–26 mata; ada kalkulator lingkar tangan)
2. Memilih jenis gelang (polos / glowing / pattern)
3. Menyusun charm per slot, melihat gelang dalam **3D** (bisa diputar) atau mode lurus
4. Melihat estimasi harga otomatis
5. Menyimpan gambar desain dan menyalin link desain
6. **Pesan via WhatsApp**: pesan berisi susunan charm, total, dan link desain

## Yang wajib diisi sebelum online
Buka `js/config.js`:
- `whatsapp`: nomor admin, format `628xxxxxxxxxx`
- `instagram`: link akun IG
- `bracelets`: jenis & harga gelang (pricelist A)
- `bundles`: paket bundling (pricelist A); `auto: true` dipakai otomatis di estimasi
- `outlets`: daftar outlet

## Ganti / tambah charm
Buka `js/charms.js`. Satu baris = satu charm:
```js
["love-red", "Hati Merah", "❤", "#fff4f4", "#d7263d"],
//  id unik    nama tampil   ikon  warna latar  warna ikon
```
Pakai foto asli: taruh file di `img/charms/` (WebP, rasio 9:10, ≤ 60 KB), lalu tambahkan
`img: "img/charms/nama-file.webp"` ke data charm-nya.

## Jalankan di komputer
```bash
npm run dev
```
Lalu buka http://localhost:8080

## Online gratis
Folder ini bisa langsung di-upload ke Netlify (drag & drop), Vercel, Cloudflare Pages, atau GitHub Pages.
Tidak perlu build.

## Agent perawat website
- Agent: `.claude/agents/penjaga-website.md`
- Perintah: `/rawat-website` (audit → perbaiki → catat → lapor)
- Audit manual: `npm run audit` → hasil di `docs/audit-latest.md` + screenshot `docs/shots/`
- Rencana perbaikan: `docs/BACKLOG.md` · Riwayat: `docs/CHANGELOG.md`
