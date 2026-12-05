/* =========================================================
   KATALOG CHARM
   Tiap charm: id (unik), name, cat (kategori), icon (emoji / teks),
   bg (warna enamel), fg (warna ikon/teks), price (Rupiah, pricelist A: charm reguler Rp15.000),
   img (opsional: path foto produk asli, mis. "img/charms/love-01.webp";
   kalau diisi, foto dipakai menggantikan ikon).
   ========================================================= */
(function () {
  const C = [];
  // tier: reguler | timbul | premium | hanging (dipakai untuk hitung paket bundling)
  const add = (cat, price, list, extra = {}) =>
    list.forEach(([id, name, icon, bg, fg, more]) =>
      C.push(Object.assign({ id, name, cat, icon, bg, fg: fg || "#2b2420", price, tier: "reguler" }, extra, more || {})),
    );

  add("Polos", 0, [["plain-steel", "Polos", "", "metal", ""]], { tier: "polos" });

  add("Love", 15000, [
    ["love-red", "Hati Merah", "❤", "#fff4f4", "#d7263d"],
    ["love-pink", "Hati Pink", "♥", "#ffe3ec", "#e75480"],
    ["love-double", "Dua Hati", "💕", "#fff0f5"],
    ["love-letter", "Surat Cinta", "💌", "#fdf2e9"],
    ["love-infinity", "Selamanya", "∞", "#1d1d2b", "#f4d58d"],
    ["love-key", "Kunci Hati", "🗝", "#f6efe6"],
    ["love-ring", "Cincin", "💍", "#eef3fb"],
    ["love-kiss", "Kiss", "💋", "#fff"],
  ]);

  add("Hewan", 15000, [
    ["ani-cat", "Kucing", "🐱", "#fff7e0"],
    ["ani-dog", "Anjing", "🐶", "#eaf6ff"],
    ["ani-bunny", "Kelinci", "🐰", "#fdeef4"],
    ["ani-bear", "Beruang", "🐻", "#f3e7da"],
    ["ani-paw", "Jejak Kaki", "🐾", "#1f2a44", "#ffffff"],
    ["ani-fish", "Ikan", "🐠", "#e2f6f7"],
    ["ani-butterfly", "Kupu-kupu", "🦋", "#eef0ff"],
    ["ani-frog", "Katak", "🐸", "#eaf7e4"],
    ["ani-penguin", "Penguin", "🐧", "#e9f1f7"],
    ["ani-duck", "Bebek", "🐥", "#fff8d6"],
  ]);

  add("Makanan", 15000, [
    ["food-boba", "Boba", "🧋", "#f6ead9"],
    ["food-straw", "Stroberi", "🍓", "#fff1f1"],
    ["food-cherry", "Ceri", "🍒", "#fff"],
    ["food-donut", "Donat", "🍩", "#fdeaf2"],
    ["food-icecream", "Es Krim", "🍦", "#eef7ff"],
    ["food-coffee", "Kopi", "☕", "#efe4d6"],
    ["food-avocado", "Alpukat", "🥑", "#eef5e2"],
    ["food-cake", "Kue", "🍰", "#fff5ec"],
  ]);

  add("Alam & Langit", 15000, [
    ["sky-star", "Bintang", "★", "#14213d", "#fca311"],
    ["sky-moon", "Bulan", "☾", "#1b1b3a", "#f5e6a8"],
    ["sky-sun", "Matahari", "☀", "#fff3c4", "#f08a00"],
    ["sky-cloud", "Awan", "☁", "#dff0ff", "#ffffff"],
    ["sky-rainbow", "Pelangi", "🌈", "#ffffff"],
    ["sky-flower", "Bunga", "🌸", "#fff0f5"],
    ["sky-tulip", "Tulip", "🌷", "#fdf6f0"],
    ["sky-clover", "Semanggi", "🍀", "#eef8ea"],
    ["sky-wave", "Ombak", "🌊", "#e4f3fb"],
    ["sky-sparkle", "Kilau", "✨", "#2b2420"],
  ]);

  add("Hobi", 15000, [
    ["hob-music", "Musik", "♫", "#222", "#ffffff"],
    ["hob-headphone", "Headphone", "🎧", "#eef0ff"],
    ["hob-game", "Gamer", "🎮", "#e9e6ff"],
    ["hob-camera", "Kamera", "📷", "#f1f1f1"],
    ["hob-ball", "Bola", "⚽", "#e8f6ea"],
    ["hob-basket", "Basket", "🏀", "#fff1e3"],
    ["hob-book", "Buku", "📚", "#fbf3e4"],
    ["hob-art", "Seni", "🎨", "#fff8ee"],
    ["hob-plane", "Traveling", "✈", "#e6f2ff", "#2563eb"],
    ["hob-bike", "Sepeda", "🚲", "#f2f2f2"],
  ]);

  add("Cool", 15000, [
    ["st-fire", "Api", "🔥", "#111", "#ffffff"],
    ["st-bolt", "Petir", "⚡", "#111", "#ffd60a"],
    ["st-skull", "Tengkorak", "☠", "#111", "#ffffff"],
    ["st-dice", "Dadu", "🎲", "#f5f5f5"],
    ["st-8ball", "Bola 8", "🎱", "#1a7f4b"],
    ["st-checker", "Checker", "▦", "#ffffff", "#111"],
    ["st-smile", "Smiley", "☻", "#ffd60a", "#111"],
    ["st-peace", "Peace", "☮", "#111", "#ffffff"],
    ["st-yinyang", "Yin Yang", "☯", "#ffffff", "#111"],
    ["st-sk8", "Skate", "🛹", "#f2ece3"],
  ]);

  add("Indonesia", 15000, [
    ["id-flag", "Merah Putih", "🇮🇩", "#ffffff"],
    ["id-garuda", "Garuda", "🦅", "#b91c1c", "#facc15"],
    ["id-batik", "Batik", "❖", "#5a3a22", "#e8c38a"],
    ["id-wayang", "Wayang", "♛", "#3b2416", "#e5b55c"],
    ["id-volcano", "Gunung", "🌋", "#fff1e6"],
    ["id-palm", "Pantai", "🌴", "#e7f7f3"],
  ]);


  /* ---- Charm spesial (pricelist A Twoeich OS, foto acuan: Compro 2026) ---- */
  // Timbul Rp20.000: enamel timbul / kristal kecil
  add("Timbul", 20000, [
    ["tim-heart", "Hati Timbul", "♥", "#ffd1dc", "#e8336f"],
    ["tim-star", "Bintang Pink Timbul", "★", "#ffe1ea", "#ef5d8a"],
    ["tim-ladybug", "Kepik Kristal", "🐞", "#f7f7f7"],
    ["tim-planet", "Planet Pastel", "🪐", "#e9e4ff"],
    ["tim-eye", "Mata Biru", "🧿", "#f4f7ff"],
    ["tim-palm", "Palem Kristal", "🌴", "#fbf7ea"],
    ["tim-cocktail", "Koktail", "🍸", "#f4fbf8"],
    ["tim-paw", "Jejak Kristal", "🐾", "#f2f2f2", "#555"],
    ["tim-blink", "Hati Blink Merah", "♥", "#fff1f1", "#d1001f", { price: 25000 }],
  ], { tier: "timbul" });

  // Premium Rp30.000: batu kristal dengan bingkai emas
  add("Premium", 30000, [
    ["prem-heart-pink", "Hati Kristal Pink", "", "#fff6e3", "", { gem: "#f59ac0", shape: "heart" }],
    ["prem-heart-purple", "Hati Kristal Ungu", "", "#fff6e3", "", { gem: "#9b5de5", shape: "heart" }],
    ["prem-heart-red", "Hati Kristal Merah", "", "#fff6e3", "", { gem: "#e5383b", shape: "heart" }],
    ["prem-oval-blue", "Batu Oval Biru", "", "#fff6e3", "", { gem: "#2b44c4", shape: "oval" }],
    ["prem-emerald", "Emerald Persegi", "", "#fff6e3", "", { gem: "#1fa67a", shape: "rect" }],
    ["prem-pearl", "Mutiara", "", "#fff6e3", "", { gem: "#f3ede2", shape: "pearl" }],
    ["prem-moon", "Bulan Emas", "☾", "#f6dd95", "#3949ab"],
    ["prem-777", "Lucky 777", "777", "#f6dd95", "#2b2420", { font: "serif", small: true }],
  ], { tier: "premium", frame: "gold" });

  // Hanging Rp35.000: charm gantung (Hanging Premium China Rp40.000)
  add("Hanging", 35000, [
    ["hang-shell", "Kerang Mutiara", "🐚", "", ""],
    ["hang-star", "Bintang Utara", "✦", "", "#9aa3ad"],
    ["hang-ribbon", "Pita Kristal", "🎀", "", ""],
    ["hang-sneaker", "Sepatu Kets Pink", "👟", "", ""],
    ["hang-tulip", "Tulip Biru", "🌷", "", ""],
    ["hang-mermaid", "Ekor Duyung", "🧜", "", ""],
    ["hang-swan", "Angsa", "🦢", "", ""],
    ["hang-wingheart", "Hati Bersayap", "💜", "", ""],
    ["hang-beads", "Manik-manik", "📿", "", "", { name: "Manik-manik Hanging" }],
    ["hang-crystal", "Kristal Opal (Premium)", "💎", "", "", { price: 40000, premiumHang: true }],
  ], { tier: "hanging" });

  // Huruf A–Z (charm nama)
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    .split("")
    .forEach((L) =>
      C.push({
        id: "abc-" + L,
        name: "Huruf " + L,
        cat: "Huruf",
        icon: L,
        bg: "#ffffff",
        fg: "#2b2420",
        price: 15000,
        tier: "reguler",
        font: "serif",
      }),
    );
  // Angka 0–9
  "0123456789"
    .split("")
    .forEach((N) =>
      C.push({
        id: "num-" + N,
        name: "Angka " + N,
        cat: "Angka",
        icon: N,
        bg: "#2b2420",
        fg: "#f4d58d",
        price: 15000,
        tier: "reguler",
        font: "serif",
      }),
    );

  // Zodiak (12 jenis): sesuai produk ZDK-001
  [["aries","Aries","♈"],["taurus","Taurus","♉"],["gemini","Gemini","♊"],["cancer","Cancer","♋"],
   ["leo","Leo","♌"],["virgo","Virgo","♍"],["libra","Libra","♎"],["scorpio","Scorpio","♏"],
   ["sagittarius","Sagitarius","♐"],["capricorn","Capricorn","♑"],["aquarius","Aquarius","♒"],["pisces","Pisces","♓"]]
    .forEach(([id, name, sym]) => C.push({ id: "zod-" + id, name, cat: "Zodiak", icon: sym + "\uFE0E", bg: "#2b2420", fg: "#f4d58d", price: 15000, tier: "reguler" }));

  window.TWOEICH_CHARMS = C;
  window.TWOEICH_CATEGORIES = ["Semua"].concat([
    ...new Set(C.map((c) => c.cat)),
  ]);
})();
