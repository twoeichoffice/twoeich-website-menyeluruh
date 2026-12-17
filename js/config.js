/* =========================================================
   KONFIGURASI TOKO: ubah bagian ini saja untuk info toko.
   Sumber data (Des 2026):
   - Harga: Twoeich OS > Produk & Harga, pricelist A (harga satuan)
   - Outlet: Rekap Omzet Twoeicharm & Casecust, outlet yang aktif Nov–Des 2026
   - Foto: storage publik Twoeich OS (bucket "products")
   ========================================================= */
window.TWOEICH_CONFIG = {
  "brand": "Twoeich",
  "tagline": "Rangkai cerita kamu, satu charm demi satu charm.",
  "whatsapp": "6285110528145",
  "instagram": "https://www.instagram.com/twoeicharm/",
  "instagramCasecust": "https://www.instagram.com/casecustt/",
  "bracelets": {
    "silver": { "name": "Gelang Polos", "label": "Polos", "price": 32000, "bundle": true },
    "glowing": { "name": "Gelang Polos Glowing", "label": "Glowing", "price": 35000 },
    "pattern": { "name": "Gelang Pattern", "label": "Pattern", "price": 80000 },
    "gold": { "name": "Gelang Polos Berwarna Gold", "label": "Gold", "price": 65000, "color": true },
    "babyblue": { "name": "Gelang Polos Berwarna Baby Blue", "label": "Baby Blue", "price": 65000, "color": true },
    "babypink": { "name": "Gelang Polos Berwarna Baby Pink", "label": "Baby Pink", "price": 65000, "color": true },
    "lilac": { "name": "Gelang Polos Berwarna Lilac", "label": "Lilac", "price": 65000, "color": true },
    "magenta": { "name": "Gelang Polos Berwarna Pink Magenta", "label": "Pink Magenta", "price": 65000, "color": true },
    "black": { "name": "Gelang Polos Berwarna Black", "label": "Black", "price": 65000, "color": true },
    "goldsilver": { "name": "Gelang Polos Berwarna Gold List Silver", "label": "Gold List Silver", "price": 65000, "color": true },
    "silvergold": { "name": "Gelang Polos Berwarna Silver List Gold", "label": "Silver List Gold", "price": 65000, "color": true }
  },
  // Paket bundling pricelist A (Twoeich OS). g = gelang polos, r = charm reguler, h = charm hanging Rp35.000.
  // auto: true = dipakai otomatis di estimasi studio (gelang tunggal). Couple & promo hanya ditampilkan.
  "shipping": {
    "note": "Estimasi ongkir, admin konfirmasi ongkir pasti sesuai alamat.",
    "reguler": [
      { "label": "Jabodetabek", "cost": 10000 },
      { "label": "Jawa (luar Jabodetabek)", "cost": 15000 },
      { "label": "Bali & Sumatera", "cost": 25000 },
      { "label": "Kalimantan & Sulawesi", "cost": 35000 },
      { "label": "NTB, NTT, Maluku & Papua", "cost": 50000 }
    ],
    "instan": [
      { "label": "Di bawah 5 km", "cost": 15000 },
      { "label": "5 – 10 km", "cost": 25000 },
      { "label": "10 – 20 km", "cost": 40000 },
      { "label": "Di atas 20 km", "cost": 60000 }
    ]
  },
  "bundles": [
    { "code": "PCRS001", "name": "Paket Charm Reguler Satuan", "g": 0, "r": 2, "h": 0, "price": 25000, "auto": true },
    { "code": "PCRS002", "name": "Paket 4 Charm Reguler", "g": 0, "r": 4, "h": 0, "price": 50000, "auto": true },
    { "code": "PCRS003", "name": "Paket Mix Favorit", "g": 0, "r": 4, "h": 1, "price": 75000, "auto": true },
    { "code": "PCRS004", "name": "Paket Best Deal", "g": 0, "r": 2, "h": 2, "price": 90000, "auto": true },
    { "code": "PBH001", "name": "Bundling Hemat 1", "g": 1, "r": 2, "h": 0, "price": 55000, "auto": true },
    { "code": "PBH002", "name": "Bundling Hemat 2", "g": 1, "r": 4, "h": 0, "price": 75000, "auto": true },
    { "code": "PBH003", "name": "Bundling Hemat 3", "g": 1, "r": 5, "h": 1, "price": 105000, "auto": true },
    { "code": "PBC001", "name": "Bundling Couple 1", "g": 2, "r": 2, "h": 0, "price": 80000, "couple": true },
    { "code": "PBC002", "name": "Bundling Couple 2", "g": 2, "r": 6, "h": 0, "price": 120000, "couple": true },
    { "code": "PBC003", "name": "Bundling Couple 3", "g": 2, "r": 8, "h": 2, "price": 180000, "couple": true }
  ],
  // Model custom case Casecust (Twoeich OS, kategori "Case iPhone")
  "caseModels": ["iPhone 17 Pro Max", "iPhone 17 Pro", "iPhone 17 Air", "iPhone 17", "iPhone 16E/17E", "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16", "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 14/15 Plus", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 13/14", "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 12/13 Mini", "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11"],
  "minLinks": 14,
  "maxLinks": 26,
  "defaultLinks": 18,
  "brands": [
    {
      "name": "Twoeicharm",
      "desc": "Italian charm bracelet: rangkai gelang sesuai cerita kamu.",
      "tag": "Gelang charm",
      "logo": "img/logo-twoeich.webp",
      "ig": "https://www.instagram.com/twoeicharm/"
    },
    {
      "name": "Casecust",
      "desc": "Casing HP custom, bisa dipasang charm & strap yang senada.",
      "tag": "Custom case",
      "logo": "img/logo-casecust.webp",
      "ig": "https://www.instagram.com/casecustt/"
    }
  ],
  "gallery": [
      {
          "name": "Gelang charm di tangan",
          "img": "img/real/real-01.webp"
      },
      {
          "name": "Pilih charm favoritmu",
          "img": "img/real/real-02.webp"
      },
      {
          "name": "Italian bracelet stainless",
          "img": "img/real/real-03.webp"
      },
      {
          "name": "Kembaran sama bestie",
          "img": "img/real/real-04.webp"
      },
      {
          "name": "Siap jadi kado",
          "img": "img/real/real-05.webp"
      },
      {
          "name": "Koleksi gelang Twoeicharm",
          "img": "img/real/real-06.webp"
      },
      {
          "name": "Ratusan charm pilihan",
          "img": "img/real/real-07.webp"
      },
      {
          "name": "Gelang couple",
          "img": "img/real/real-08.webp"
      },
      {
          "name": "Rangkai di tray Twoeich",
          "img": "img/real/real-09.webp"
      },
      {
          "name": "Detail mata gelang",
          "img": "img/real/real-10.webp"
      },
      {
          "name": "Satu gaya, dua cerita",
          "img": "img/real/real-11.webp"
      },
      {
          "name": "Charm hanging & reguler",
          "img": "img/real/real-12.webp"
      },
      {
          "name": "Packaging box pink",
          "img": "img/real/real-13.webp"
      },
      {
          "name": "Mix charm warna-warni",
          "img": "img/real/real-14.webp"
      },
      {
          "name": "Susun charm sesukamu",
          "img": "img/real/real-15.webp"
      },
      {
          "name": "Goodiebag Twoeich",
          "img": "img/real/real-16.webp"
      }
  ],
  // Katalog WhatsApp admin (Drive "Katalog WA", Des 2026). Harga katalog WA beda dari booth.
  "catalogUrl": "https://wa.me/c/6285110528145",
  "catalog": [{"name": "Contoh di Tangan", "imgs": ["img/katalog/k06.webp", "img/katalog/k06_2.webp", "img/katalog/k06_3.webp", "img/katalog/k06_4.webp"]}, {"name": "Basic Gelang", "price": 65000, "was": 75000, "imgs": ["img/katalog/k03.webp", "img/katalog/k03_2.webp", "img/katalog/k03_3.webp", "img/katalog/k03_4.webp"]}, {"name": "Pattern Bracelet", "imgs": ["img/katalog/k18.webp", "img/katalog/k18_2.webp", "img/katalog/k18_3.webp", "img/katalog/k18_4.webp"]}, {"name": "Kartun Series", "price": 15000, "was": 25000, "imgs": ["img/katalog/k14.webp", "img/katalog/k14_2.webp", "img/katalog/k14_3.webp", "img/katalog/k14_4.webp"]}, {"name": "Hanging Charm", "price": 35000, "was": 45000, "imgs": ["img/katalog/k13.webp", "img/katalog/k13_2.webp", "img/katalog/k13_3.webp", "img/katalog/k13_4.webp"]}, {"name": "Timbul Series", "price": 20000, "was": 35000, "imgs": ["img/katalog/k21.webp", "img/katalog/k21_2.webp", "img/katalog/k21_3.webp", "img/katalog/k21_4.webp"]}, {"name": "Couple Series", "price": 80000, "was": 100000, "imgs": ["img/katalog/k07.webp", "img/katalog/k07_2.webp", "img/katalog/k07_3.webp", "img/katalog/k07_4.webp"]}, {"name": "Alphabet Series", "price": 15000, "was": 25000, "imgs": ["img/katalog/k01.webp", "img/katalog/k01_2.webp", "img/katalog/k01_3.webp", "img/katalog/k01_4.webp"]}, {"name": "Animal Series", "price": 15000, "was": 25000, "imgs": ["img/katalog/k02.webp", "img/katalog/k02_2.webp", "img/katalog/k02_3.webp", "img/katalog/k02_4.webp"]}, {"name": "Cat Series", "price": 15000, "was": 25000, "imgs": ["img/katalog/k05.webp", "img/katalog/k05_2.webp", "img/katalog/k05_3.webp", "img/katalog/k05_4.webp"]}, {"name": "Dog Series", "imgs": ["img/katalog/k08.webp", "img/katalog/k08_2.webp", "img/katalog/k08_3.webp", "img/katalog/k08_4.webp"]}, {"name": "Flower Series", "price": 15000, "was": 25000, "imgs": ["img/katalog/k10.webp", "img/katalog/k10_2.webp", "img/katalog/k10_3.webp", "img/katalog/k10_4.webp"]}, {"name": "Fox Series", "imgs": ["img/katalog/k11.webp", "img/katalog/k11_2.webp", "img/katalog/k11_3.webp", "img/katalog/k11_4.webp"]}, {"name": "Fruit Series", "imgs": ["img/katalog/k12.webp", "img/katalog/k12_2.webp", "img/katalog/k12_3.webp", "img/katalog/k12_4.webp"]}, {"name": "Kids Series", "imgs": ["img/katalog/k15.webp", "img/katalog/k15_2.webp", "img/katalog/k15_3.webp", "img/katalog/k15_4.webp"]}, {"name": "Love Series", "imgs": ["img/katalog/k16.webp", "img/katalog/k16_2.webp", "img/katalog/k16_3.webp", "img/katalog/k16_4.webp"]}, {"name": "Panda Series", "imgs": ["img/katalog/k17.webp", "img/katalog/k17_2.webp", "img/katalog/k17_3.webp", "img/katalog/k17_4.webp"]}, {"name": "Rabbit Series", "imgs": ["img/katalog/k19.webp", "img/katalog/k19_2.webp", "img/katalog/k19_3.webp", "img/katalog/k19_4.webp"]}, {"name": "Superhero Series", "price": 15000, "was": 25000, "imgs": ["img/katalog/k20.webp", "img/katalog/k20_2.webp", "img/katalog/k20_3.webp", "img/katalog/k20_4.webp"]}, {"name": "Flag Series", "price": 15000, "was": 25000, "imgs": ["img/katalog/k09.webp", "img/katalog/k09_2.webp", "img/katalog/k09_3.webp", "img/katalog/k09_4.webp"]}, {"name": "Car Series", "price": 15000, "was": 25000, "imgs": ["img/katalog/k04.webp", "img/katalog/k04_2.webp", "img/katalog/k04_3.webp", "img/katalog/k04_4.webp"]}, {"name": "Warna Hijau Series", "imgs": ["img/katalog/k24.webp", "img/katalog/k24_2.webp", "img/katalog/k24_3.webp", "img/katalog/k24_4.webp"]}, {"name": "Warna Kuning Series", "imgs": ["img/katalog/k25.webp", "img/katalog/k25_2.webp", "img/katalog/k25_3.webp", "img/katalog/k25_4.webp"]}, {"name": "Warna Merah Series", "imgs": ["img/katalog/k26.webp", "img/katalog/k26_2.webp", "img/katalog/k26_3.webp", "img/katalog/k26_4.webp"]}, {"name": "Warna Pink Series", "imgs": ["img/katalog/k27.webp", "img/katalog/k27_2.webp", "img/katalog/k27_3.webp", "img/katalog/k27_4.webp"]}, {"name": "Warna Teal Series", "imgs": ["img/katalog/k28.webp", "img/katalog/k28_2.webp", "img/katalog/k28_3.webp", "img/katalog/k28_4.webp"]}, {"name": "Warna Tosca Series", "imgs": ["img/katalog/k29.webp", "img/katalog/k29_2.webp", "img/katalog/k29_3.webp", "img/katalog/k29_4.webp"]}, {"name": "Warna Ungu Series", "imgs": ["img/katalog/k30.webp", "img/katalog/k30_2.webp", "img/katalog/k30_3.webp", "img/katalog/k30_4.webp"]}, {"name": "Word Series", "price": 15000, "was": 20000, "imgs": ["img/katalog/k31.webp", "img/katalog/k31_2.webp", "img/katalog/k31_3.webp", "img/katalog/k31_4.webp"]}, {"name": "Warna Biru Series", "imgs": ["img/katalog/k23.webp", "img/katalog/k23_2.webp", "img/katalog/k23_3.webp", "img/katalog/k23_4.webp"]}, {"name": "Zodiac Series", "price": 15000, "was": 20000, "imgs": ["img/katalog/k32.webp", "img/katalog/k32_2.webp", "img/katalog/k32_3.webp", "img/katalog/k32_4.webp"]}, {"name": "Tools", "price": 25000, "was": 35000, "imgs": ["img/katalog/k22.webp", "img/katalog/k22_2.webp", "img/katalog/k22_3.webp"]}],
  "outlets": [
    {
      "name": "Cilegon Centre Mall",
      "region": "Banten",
      "city": "Cilegon",
      "brands": [
        "twoeicharm",
        "casecust"
      ]
    },
    {
      "name": "Mall Of Serang",
      "region": "Banten",
      "city": "Serang",
      "brands": [
        "twoeicharm",
        "casecust"
      ]
    },
    {
      "name": "Pakuwon Mall Jogja",
      "region": "DI Yogyakarta",
      "city": "Sleman",
      "brands": [
        "twoeicharm",
        "casecust"
      ]
    },
    {
      "name": "Blok M Square",
      "region": "DKI Jakarta",
      "city": "Jakarta Selatan",
      "brands": [
        "twoeicharm",
        "casecust"
      ]
    },
    {
      "name": "Cihampelas Walk Bandung",
      "region": "Jawa Barat",
      "city": "Bandung",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Cirebon Super Blok",
      "region": "Jawa Barat",
      "city": "Cirebon",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Citimall Cianjur",
      "region": "Jawa Barat",
      "city": "Cianjur",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Jatinangor Town Square",
      "region": "Jawa Barat",
      "city": "Sumedang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Transpark Mall Juanda Bekasi",
      "region": "Jawa Barat",
      "city": "Bekasi",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Mall Indramayu",
      "region": "Jawa Barat",
      "city": "Indramayu",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Pacific Mall Tegal",
      "region": "Jawa Tengah",
      "city": "Tegal",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Queens City Semarang",
      "region": "Jawa Tengah",
      "city": "Semarang",
      "brands": [
        "twoeicharm",
        "casecust"
      ]
    },
    {
      "name": "Rita Supermall Purwokerto",
      "region": "Jawa Tengah",
      "city": "Purwokerto",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Transmart Pekalongan",
      "region": "Jawa Tengah",
      "city": "Pekalongan",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Ramayana Salatiga",
      "region": "Jawa Tengah",
      "city": "Salatiga",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Lippo Plaza Batu",
      "region": "Jawa Timur",
      "city": "Batu",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Lippo Plaza Jember",
      "region": "Jawa Timur",
      "city": "Jember",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Lippo Plaza Sidoarjo",
      "region": "Jawa Timur",
      "city": "Sidoarjo",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Royal Plaza Surabaya",
      "region": "Jawa Timur",
      "city": "Surabaya",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Sun Rise Mojokerto",
      "region": "Jawa Timur",
      "city": "Mojokerto",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Unimas Distrik Sidoarjo",
      "region": "Jawa Timur",
      "city": "Sidoarjo",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "KDS Probolinggo",
      "region": "Jawa Timur",
      "city": "Probolinggo",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "MX Malang",
      "region": "Jawa Timur",
      "city": "Malang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "La Plaza Lamongan",
      "region": "Jawa Timur",
      "city": "Lamongan",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Ponorogo City Center",
      "region": "Jawa Timur",
      "city": "Ponorogo",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Citimall Ketapang",
      "region": "Kalimantan",
      "city": "Ketapang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Citimall Kuala Kapuas",
      "region": "Kalimantan",
      "city": "Kuala Kapuas",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Citimall Sampit",
      "region": "Kalimantan",
      "city": "Sampit",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Lippo Mall Palangkaraya",
      "region": "Kalimantan",
      "city": "Palangkaraya",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Q Mall Banjarbaru",
      "region": "Kalimantan",
      "city": "Banjarbaru",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Plaza Balikpapan",
      "region": "Kalimantan",
      "city": "Balikpapan",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Gaia Pontianak",
      "region": "Kalimantan",
      "city": "Pontianak",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Singkawang Grand Mall",
      "region": "Kalimantan",
      "city": "Singkawang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Citimall Dumai",
      "region": "Riau",
      "city": "Dumai",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Mandau City Mall",
      "region": "Riau",
      "city": "Bengkalis",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Living World Pekanbaru",
      "region": "Riau",
      "city": "Pekanbaru",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Tanjungpinang City Centre",
      "region": "Kepulauan Riau",
      "city": "Tanjungpinang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Lippo Mall Bau Bau",
      "region": "Sulawesi",
      "city": "Bau Bau",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Mall Panakukkang Makassar",
      "region": "Sulawesi",
      "city": "Makassar",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Manado Town Square",
      "region": "Sulawesi",
      "city": "Manado",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "The Park Kendari",
      "region": "Sulawesi",
      "city": "Kendari",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "City Market Palopo",
      "region": "Sulawesi",
      "city": "Palopo",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Deli Park Medan",
      "region": "Sumatera",
      "city": "Medan",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Bencoolen Mall Bengkulu",
      "region": "Sumatera",
      "city": "Bengkulu",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Plaza Mall Aceh",
      "region": "Sumatera",
      "city": "Aceh",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Suzuya Meulaboh",
      "region": "Sumatera",
      "city": "Meulaboh",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "K.Square Batam",
      "region": "Kepulauan Riau",
      "city": "Batam",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Lippo Mall Lubuklinggau",
      "region": "Sumatera",
      "city": "Lubuklinggau",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Transmart Pangkal Pinang",
      "region": "Sumatera",
      "city": "Pangkal Pinang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Basko City Mall Padang",
      "region": "Sumatera",
      "city": "Padang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Transmart Padang",
      "region": "Sumatera",
      "city": "Padang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Palembang Indah Mall",
      "region": "Sumatera",
      "city": "Palembang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Lippo Plaza Jambi",
      "region": "Sumatera",
      "city": "Jambi",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Braga City Walk Bandung",
      "region": "Jawa Barat",
      "city": "Bandung",
      "brands": [
        "casecust"
      ]
    },
    {
      "name": "Lippo Plaza Kupang",
      "region": "Nusa Tenggara Timur",
      "city": "Kupang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Transmart Kupang",
      "region": "Nusa Tenggara Timur",
      "city": "Kupang",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Mataram Mall",
      "region": "Nusa Tenggara Barat",
      "city": "Mataram",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Ambon City Center",
      "region": "Maluku",
      "city": "Ambon",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Jayapura Mall",
      "region": "Papua",
      "city": "Jayapura",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Paragon Sorong",
      "region": "Papua",
      "city": "Sorong",
      "brands": [
        "twoeicharm"
      ]
    },
    {
      "name": "Summarecon Mall Bandung",
      "region": "Jawa Barat",
      "city": "Bandung",
      "brands": [
        "casecust"
      ]
    }
  ]
};
