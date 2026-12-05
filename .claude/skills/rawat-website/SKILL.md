---
name: rawat-website
description: Perawatan rutin website Twoeich. Audit otomatis, perbaiki masalah teratas, catat di changelog, dan beri laporan singkat. Pakai saat pemilik bilang "rawat website", "cek website", "audit website Twoeich", atau dari tugas terjadwal mingguan.
---

# Rawat Website Twoeich

Delegasikan ke sub-agent `penjaga-website` dengan instruksi berikut, lalu teruskan
laporannya ke pemilik apa adanya (jangan dikarang).

1. Jalankan audit: `node scripts/audit.mjs` (fallback `NODE_PATH=$(npm root -g) node scripts/audit.mjs`).
2. Bereskan semua temuan **kritis** yang bisa diperbaiki tanpa data dari pemilik.
3. Kerjakan maksimal 2 item teratas dari `docs/BACKLOG.md`.
4. Audit ulang & bandingkan ringkasan sebelum → sesudah.
5. Update `docs/CHANGELOG.md` dan `docs/BACKLOG.md`.
6. Laporan ke pemilik (Bahasa Indonesia, ≤ 10 baris):
   - ✅ Yang sudah diperbaiki
   - 📊 Audit: X kritis / Y penting → X' / Y'
   - 🙋 Butuh dari kamu: (nomor WA, foto produk, info outlet, dll.)
   - 💡 Ide berikutnya (1–2)

Argumen opsional: jika pemilik menyebut tugas spesifik (mis. "tambah charm Natal"),
kerjakan itu dulu, baru langkah 1–6.
