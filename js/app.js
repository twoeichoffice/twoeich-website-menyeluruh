/* Twoeich — studio desain gelang Italian charm */
(function () {
  "use strict";
  const CFG = window.TWOEICH_CONFIG;
  const CHARMS = window.TWOEICH_CHARMS;
  const CATS = window.TWOEICH_CATEGORIES;
  const BY_ID = Object.fromEntries(CHARMS.map((c) => [c.id, c]));
  const PLAIN = "plain-steel";
  const STORE_KEY = "twoeich-design-v1";
  const METAL_NAME = Object.fromEntries(
    Object.entries(CFG.bracelets).map(([k, v]) => [k, v.label || v.name]),
  );

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rp = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------------- STATE ---------------- */
  const state = {
    size: CFG.defaultLinks,
    metal: "silver",
    slots: [],
    sel: 0,
    view: "ring",
    rot: 0,
    cat: "Semua",
    q: "",
  };

  function setSize(n, keep = true) {
    n = clamp(n, CFG.minLinks, CFG.maxLinks);
    const old = keep ? state.slots.filter(Boolean) : [];
    state.size = n;
    state.slots = Array(n).fill(null);
    // pertahankan charm lama, ditaruh di tengah
    placeCentered(old.slice(0, n));
    state.sel = clamp(state.sel, 0, n - 1);
  }
  function placeCentered(list) {
    const n = state.size;
    state.slots = Array(n).fill(null);
    const start = Math.floor((n - list.length) / 2);
    list.forEach((id, i) => (state.slots[start + i] = id));
  }

  /* ---------------- PERSISTENCE ---------------- */
  function encode() {
    const data = {
      s: state.size,
      m: state.metal,
      c: state.slots.map((x) => x || ""),
    };
    return btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(
      /=+$/,
      "",
    );
  }
  function decode(str) {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob(str))));
      if (!d || !d.s || !Array.isArray(d.c)) return false;
      state.size = clamp(+d.s, CFG.minLinks, CFG.maxLinks);
      state.metal = METAL_NAME[d.m] ? d.m : "silver";
      state.slots = Array(state.size)
        .fill(null)
        .map((_, i) => (BY_ID[d.c[i]] ? d.c[i] : null));
      return true;
    } catch (e) {
      return false;
    }
  }
  function save() {
    try {
      localStorage.setItem(STORE_KEY, encode());
    } catch (e) {}
  }
  function load() {
    const m = location.hash.match(/d=([A-Za-z0-9+/_-]+)/);
    if (m && decode(m[1])) return "link";
    try {
      const s = localStorage.getItem(STORE_KEY);
      if (s && decode(s)) return "store";
    } catch (e) {}
    setSize(CFG.defaultLinks, false);
    return null;
  }
  const shareUrl = () => location.origin + location.pathname + "#d=" + encode();

  /* ---------------- CHARM ELEMENT ---------------- */
  function linkEl(id, extra = "") {
    const el = document.createElement("div");
    const c = id && BY_ID[id];
    el.className =
      "link" +
      (c && c.id !== PLAIN ? "" : " empty") +
      (extra ? " " + extra : "");
    const face = document.createElement("div");
    face.className = "face";
    if (c && c.id !== PLAIN) {
      if (c.tier === "hanging") {
        // charm gantung: ikon di dalam mata + cincin kecil penanda "hanging"
        el.classList.add("hang");
        face.classList.add("hang-face");
        face.style.background = c.bg || "#fdf7f9";
        face.style.color = c.fg;
        face.textContent = c.icon;
        el.title = c.name;
        el.appendChild(face);
        return el;
      }
      if (c.frame) face.classList.add("frame-" + c.frame);
      face.style.background = c.bg;
      face.style.color = c.fg;
      if (c.img) {
        const im = new Image();
        im.src = c.img;
        im.alt = c.name;
        im.loading = "lazy";
        face.appendChild(im);
      } else if (c.gem) {
        face.classList.add("gem");
        if (c.shape) face.classList.add("gem-" + c.shape);
        face.style.setProperty("--gem", c.gem);
        face.appendChild(document.createElement("i"));
      } else {
        if (c.font === "serif") face.classList.add("serif");
        if (c.small) face.classList.add("small");
        face.textContent = c.icon;
      }
      el.title = c.name;
    }
    el.appendChild(face);
    return el;
  }

  /* ---------------- RING ---------------- */
  function buildRing(ringEl, slots, { interactive = false } = {}) {
    ringEl.innerHTML = "";
    const n = slots.length;
    const lw =
      parseFloat(getComputedStyle(ringEl).getPropertyValue("--lw")) || 46;
    const r = (lw + 1) / (2 * Math.tan(Math.PI / n));
    ringEl.dataset.r = r;
    slots.forEach((id, i) => {
      const s = document.createElement("div");
      s.className = "slot";
      s.dataset.i = i;
      s.style.transform = `rotateY(${(360 / n) * i}deg) translateZ(${r}px)`;
      const l = linkEl(id, interactive && i === state.sel ? "selected" : "");
      s.appendChild(l);
      const b = document.createElement("div");
      b.className = "back";
      b.innerHTML = "<span>STAINLESS<br>STEEL</span>";
      s.appendChild(b);
      ringEl.appendChild(s);
    });
    return r;
  }
  function fitRing(ringEl, stageEl, rot, tilt = -16) {
    const r = +ringEl.dataset.r || 150;
    const lw =
      parseFloat(getComputedStyle(ringEl).getPropertyValue("--lw")) || 46;
    const w = stageEl.clientWidth,
      h = stageEl.clientHeight;
    const s = Math.min(
      1.25,
      (w * 0.86) / (2 * r + lw),
      (h * 1.5) / (2 * r + lw),
    );
    ringEl.style.transform = `scale(${s}) rotateX(${tilt}deg) rotateY(${rot}deg)`;
  }

  // drag-to-rotate; returns controller
  function makeSpinner(stageEl, onRot, onTap) {
    let down = false,
      sx = 0,
      start = 0,
      moved = false,
      rot = 0;
    const api = {
      get rot() {
        return rot;
      },
      set(v) {
        rot = v;
        onRot(rot);
      },
    };
    stageEl.addEventListener("pointerdown", (e) => {
      down = true;
      moved = false;
      sx = e.clientX;
      start = rot;
      stageEl.setPointerCapture(e.pointerId);
    });
    stageEl.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 4) moved = true;
      if (moved) {
        rot = start + dx * 0.45;
        onRot(rot, true);
      }
    });
    const up = (e) => {
      if (!down) return;
      down = false;
      if (!moved && onTap) {
        stageEl.releasePointerCapture(e.pointerId);
        const t = document.elementFromPoint(e.clientX, e.clientY);
        const slot = t && t.closest(".slot");
        if (slot) onTap(+slot.dataset.i);
      }
    };
    stageEl.addEventListener("pointerup", up);
    stageEl.addEventListener("pointercancel", () => (down = false));
    return api;
  }

  /* ---------------- BUILDER RENDER ---------------- */
  const ring = $("#ring"),
    ringStage = $("#ringStage"),
    lineStage = $("#lineStage"),
    builderRoot = $(".builder");
  let spinner;

  function renderStage() {
    document.documentElement.dataset.metal = state.metal;
    if (state.view === "ring") {
      buildRing(ring, state.slots, { interactive: true });
      fitRing(ring, ringStage, state.rot);
    } else {
      lineStage.innerHTML = "";
      state.slots.forEach((id, i) => {
        const l = linkEl(id, i === state.sel ? "selected" : "");
        l.tabIndex = 0;
        l.setAttribute("role", "button");
        l.setAttribute(
          "aria-label",
          `Slot ${i + 1}: ${id ? BY_ID[id].name : "kosong"}`,
        );
        l.addEventListener("click", () => select(i));
        l.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            select(i);
          }
        });
        lineStage.appendChild(l);
      });
    }
    renderSlotInfo();
    renderSummary();
    save();
  }
  function renderSlotInfo() {
    const id = state.slots[state.sel];
    $("#slotInfo").innerHTML =
      `Slot <b>${state.sel + 1}</b> / ${state.size} · ${id ? BY_ID[id].name : "kosong (pilih charm)"}`;
    $$("#slotActions .icon-btn").forEach(
      (b) =>
        (b.disabled =
          !id && b.dataset.act !== "right" && b.dataset.act !== "left"),
    );
  }
  /* Harga termurah: charm satuan vs paket bundling pricelist A.
     Hanya charm reguler, hanging Rp35.000, dan gelang polos (silver) yang ikut paket. */
  function pricing() {
    const used = state.slots.filter(Boolean).map((id) => BY_ID[id]);
    const B = CFG.bracelets[state.metal];
    const normal = B.price + used.reduce((s, c) => s + c.price, 0);
    const R = used.filter((c) => c.tier === "reguler").length;
    const Hs = used.filter((c) => c.tier === "hanging" && c.price === 35000).length;
    const G = B.bundle ? 1 : 0;
    const packs = (CFG.bundles || []).filter((b) => b.auto);
    const singleR = 15000, singleH = 35000;
    const memo = new Map();
    // biaya termurah untuk menutup g gelang, r reguler, h hanging (sisanya satuan)
    const best = (g, r, h) => {
      const key = g + "," + r + "," + h;
      if (memo.has(key)) return memo.get(key);
      let res = { cost: g * B.price + r * singleR + h * singleH, list: [] };
      for (const p of packs) {
        if (p.g <= g && p.r <= r && p.h <= h && p.r + p.h + p.g > 0) {
          const sub = best(g - p.g, r - p.r, h - p.h);
          if (sub.cost + p.price < res.cost)
            res = { cost: sub.cost + p.price, list: sub.list.concat(p) };
        }
      }
      memo.set(key, res);
      return res;
    };
    const covered = best(G, R, Hs);
    const plain = G * B.price + R * singleR + Hs * singleH;
    const total = normal - plain + covered.cost;
    const names = {};
    covered.list.forEach((p) => (names[p.name] = (names[p.name] || 0) + 1));
    return {
      normal,
      total,
      packs: Object.entries(names).map(([n, k]) => (k > 1 ? k + "× " : "") + n),
    };
  }

  function renderSummary() {
    const used = state.slots.filter(Boolean);
    const P = pricing();
    const total = P.total;
    $("#total").textContent = rp(total); $("#mbTotal").textContent = rp(total); state.subtotal = total; if (window.__coUpdate) window.__coUpdate();
    const sn = $("#saveNote");
    if (sn) {
      if (P.normal > P.total) {
        sn.hidden = false;
        sn.innerHTML = `<s>${rp(P.normal)}</s> Hemat ${rp(P.normal - P.total)} pakai ${P.packs.join(" + ")}`;
      } else sn.hidden = true;
    }
    $("#totalDetail").textContent =
      `${state.size} mata ${METAL_NAME[state.metal]} · ${used.length} charm`;
    $("#sizeLabel").textContent = state.size + " mata";
    const ol = $("#summaryList");
    ol.innerHTML = "";
    if (!used.length) {
      ol.innerHTML = "<li>Belum ada charm. Pilih dari daftar di samping.</li>";
      return;
    }
    state.slots.forEach((id, i) => {
      if (id) {
        const li = document.createElement("li");
        li.value = i + 1;
        li.textContent = `${BY_ID[id].name} (${rp(BY_ID[id].price)})`;
        ol.appendChild(li);
      }
    });
  }

  function select(i, spin = true) {
    state.sel = clamp(i, 0, state.size - 1);
    if (state.view === "ring" && spin) {
      // putar supaya slot terpilih menghadap depan (jalur terpendek)
      const target = -(360 / state.size) * state.sel;
      let d = ((((target - state.rot) % 360) + 540) % 360) - 180;
      state.rot += d;
      ring.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1)";
      setTimeout(() => (ring.style.transition = ""), 520);
    }
    renderStage();
  }

  function putCharm(id) {
    state.slots[state.sel] = id === PLAIN ? null : id;
    // lompat ke slot kosong berikutnya
    let next = state.sel;
    for (let k = 1; k <= state.size; k++) {
      const j = (state.sel + k) % state.size;
      if (!state.slots[j]) {
        next = j;
        break;
      }
    }
    if (id !== PLAIN && next !== state.sel) select(next);
    else renderStage();
    if (id !== PLAIN) toast(`${BY_ID[id].name} ditambahkan ✓`);
  }

  /* ---------------- PICKER ---------------- */
  function renderCats() {
    const box = $("#cats");
    box.innerHTML = "";
    CATS.forEach((c) => {
      const b = document.createElement("button");
      b.className = "cat" + (c === state.cat ? " active" : "");
      b.textContent = c;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", c === state.cat);
      b.onclick = () => {
        state.cat = c;
        renderCats();
        renderGrid();
      };
      box.appendChild(b);
    });
  }
  function renderGrid() {
    const g = $("#grid");
    g.innerHTML = "";
    const q = state.q.trim().toLowerCase();
    const list = CHARMS.filter(
      (c) =>
        (state.cat === "Semua" || c.cat === state.cat) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.cat.toLowerCase().includes(q) ||
          (c.icon && c.icon.toLowerCase() === q)),
    );
    if (!list.length) {
      g.innerHTML = `<p class="grid-empty">Charm “${state.q}” belum ada. Coba kata lain ya.</p>`;
      return;
    }
    const frag = document.createDocumentFragment();
    list.forEach((c) => {
      const b = document.createElement("button");
      b.className = "charm-card";
      b.type = "button";
      b.setAttribute("aria-label", `Tambah ${c.name}`);
      b.appendChild(linkEl(c.id));
      b.insertAdjacentHTML(
        "beforeend",
        `<span class="nm">${c.name}</span><span class="pr">${c.price ? "+" + rp(c.price) : "Termasuk"}</span>`,
      );
      b.onclick = () => putCharm(c.id);
      frag.appendChild(b);
    });
    g.appendChild(frag);
  }

  /* ---------------- ACTIONS ---------------- */
  function act(a) {
    const i = state.sel,
      n = state.size,
      s = state.slots;
    if (a === "left" || a === "right") {
      const j = (i + (a === "left" ? -1 : 1) + n) % n;
      if (s[i]) {
        [s[i], s[j]] = [s[j], s[i]];
      }
      select(j);
    } else if (a === "del") {
      s[i] = null;
      renderStage();
    } else if (a === "dup" && s[i]) {
      const j = (i + 1) % n;
      s.splice(j, 0, s[i]);
      // jaga panjang: buang slot kosong terdekat dari ujung
      const k = s.lastIndexOf(null);
      if (k >= 0) s.splice(k, 1);
      else s.pop();
      select(j);
    }
  }
  function randomize() {
    const pool = CHARMS.filter((c) => c.id !== PLAIN && c.cat !== "Angka");
    const theme = pool[Math.floor(Math.random() * pool.length)].cat;
    const themed = pool.filter((c) => c.cat === theme),
      others = pool.filter((c) => c.cat !== theme);
    const k = 5 + Math.floor(Math.random() * 5);
    const pick = [];
    for (let x = 0; x < k; x++) {
      const src = Math.random() < 0.65 ? themed : others;
      pick.push(src[Math.floor(Math.random() * src.length)].id);
    }
    placeCentered(pick);
    state.sel = Math.floor(state.size / 2);
    state.rot = -(360 / state.size) * state.sel;
    renderStage();
    toast("Inspirasi tema " + theme + " ✦");
  }

  function waUrl(text) {
    return `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;
  }
  function orderMessage() {
    const lines = [
      `Halo ${CFG.brand}! Saya mau pesan gelang charm 😊`,
      "",
      `• Ukuran: ${state.size} mata`,
      `• Gelang: ${CFG.bracelets[state.metal].name} (${rp(CFG.bracelets[state.metal].price)})`,
      "• Susunan charm (dari slot 1):",
    ];
    for (let i = 0; i < state.size; ) {
      let j = i;
      while (j + 1 < state.size && state.slots[j + 1] === state.slots[i]) j++;
      const nm = state.slots[i] ? BY_ID[state.slots[i]].name : "polos";
      lines.push(`  ${i === j ? i + 1 : i + 1 + "–" + (j + 1)}. ${nm}${i === j ? "" : " (" + (j - i + 1) + "x)"}`);
      i = j + 1;
    }
    lines.push(
      "",
      `Estimasi: ${$("#total").textContent}` +
        (pricing().packs.length ? ` (pakai ${pricing().packs.join(" + ")})` : ""),
      `Link desain: ${shareUrl()}`,
      "",
      "Mohon info stok & ongkirnya ya, terima kasih!",
    );
    const sh = document.querySelector("input[name=ship]:checked"), py = document.querySelector("input[name=pay]:checked");
    if (sh) lines.push("", `Pengiriman: ${sh.value}`);
    if (py) lines.push(`Pembayaran: ${py.value}`);
    return lines.join("\n");
  }

  /* ---------------- CHECKOUT FORM ---------------- */
  function initCheckout() {
    const box = $("#checkout");
    if (!box || !CFG.shipping) return;
    const S = CFG.shipping;
    const fill = (sel, list) => {
      sel.innerHTML = list.map((o, i) => `<option value="${i}">${o.label} · ${rp(o.cost)}</option>`).join("");
    };
    fill($("#coZone"), S.reguler);
    fill($("#coDist"), S.instan);
    const mode = () => {
      const v = (document.querySelector("input[name=ship]:checked") || {}).value || "";
      return v.startsWith("Ambil") ? "pickup" : v.startsWith("Instan") ? "instan" : "reguler";
    };
    const ongkir = () => {
      const m = mode();
      if (m === "pickup") return 0;
      if (m === "instan") return S.instan[+$("#coDist").value].cost;
      return S.reguler[+$("#coZone").value].cost;
    };
    const calc = () => {
      const m = mode();
      box.querySelectorAll(".co-ship").forEach((el) => (el.hidden = m === "pickup"));
      $(".co-zone").hidden = m !== "reguler";
      $(".co-dist").hidden = m !== "instan";
      $(".co-pick").hidden = m !== "pickup";
      const sub = state.subtotal || 0, sh = ongkir();
      $("#coSub").textContent = rp(sub);
      $("#coShip").textContent = m === "pickup" ? "Gratis" : rp(sh);
      $("#coShipLbl").textContent = m === "pickup" ? "(ambil di outlet)" : m === "instan" ? "(estimasi GoSend/Grab)" : "(estimasi reguler)";
      $("#coTotal").textContent = rp(sub + sh);
      return { m, sub, sh };
    };
    window.__coUpdate = calc;
    box.addEventListener("input", calc);
    box.addEventListener("change", calc);
    $$("input[name=ship]").forEach((r) => r.addEventListener("change", calc));
    $("#coHelp").href = waUrl(`Halo ${CFG.brand}! Saya mau tanya soal pesanan, ongkir & cara bayarnya ya 😊`);
    $("#coOrder").addEventListener("click", () => {
      const { m, sub, sh } = calc();
      const val = (id) => $(id).value.trim();
      const need = [["#coName", "nama penerima"], ["#coPhone", "nomor WhatsApp"]];
      if (m !== "pickup") need.push(["#coAddr", "alamat lengkap"], ["#coCity", "kecamatan & kota"]);
      const miss = need.find(([id]) => !val(id));
      if (miss) {
        toast(`Isi ${miss[1]} dulu ya`);
        $(miss[0]).focus();
        return;
      }
      const L = [
        orderMessage().replace("\n\nMohon info stok & ongkirnya ya, terima kasih!", ""),
        "",
        "— Data penerima —",
        `Nama: ${val("#coName")}`,
        `No. WA: ${val("#coPhone")}`,
      ];
      if (m === "pickup") L.push(`Ambil di outlet: ${val("#coOutlet") || "(mohon info outlet terdekat)"}`);
      else {
        L.push(`Alamat: ${val("#coAddr")}`, `Kecamatan/kota: ${val("#coCity")}`);
        L.push(m === "instan" ? `Jarak: ${S.instan[+$("#coDist").value].label}` : `Wilayah: ${S.reguler[+$("#coZone").value].label}`);
      }
      if (val("#coNote")) L.push(`Catatan: ${val("#coNote")}`);
      L.push(
        "",
        "— Rincian bayar (estimasi) —",
        `Subtotal: ${rp(sub)}`,
        `Ongkir: ${m === "pickup" ? "Rp0 (ambil di outlet)" : rp(sh) + " (estimasi)"}`,
        `Total: ${rp(sub + sh)}`,
        "",
        "Mohon konfirmasi stok, ongkir pasti & info pembayarannya ya, terima kasih!",
      );
      window.open(waUrl(L.join("\n")), "_blank", "noopener");
    });
    calc();
  }

  /* ---------------- SAVE IMAGE ---------------- */
  function saveImage() {
    const n = state.size,
      perRow = n > 18 ? Math.ceil(n / 2) : n;
    const rows = Math.ceil(n / perRow);
    const W = 60,
      H = 68,
      G = 3,
      pad = 48,
      sc = 2;
    const cw = pad * 2 + perRow * (W + G),
      ch = 150 + rows * (H + 18) + 90;
    const cv = document.createElement("canvas");
    cv.width = cw * sc;
    cv.height = ch * sc;
    const x = cv.getContext("2d");
    x.scale(sc, sc);
    const cs = getComputedStyle(document.documentElement);
    const m = ["--m1", "--m4", "--m2", "--m3"].map((v) =>
      cs.getPropertyValue(v).trim(),
    );
    x.fillStyle = "#fde8ee";
    x.fillRect(0, 0, cw, ch);
    x.fillStyle = "#2b2420";
    x.font = "700 30px Fraunces, Georgia, serif";
    x.textAlign = "center";
    x.fillText("twoeich", cw / 2, 58);
    x.fillStyle = "#6d625a";
    x.font = "500 14px 'Plus Jakarta Sans', sans-serif";
    x.fillText(
      `Desain gelangku · ${n} mata ${METAL_NAME[state.metal]}`,
      cw / 2,
      86,
    );
    const rr = (X, Y, w, h, r) => {
      x.beginPath();
      x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h);
    };
    state.slots.forEach((id, i) => {
      const row = Math.floor(i / perRow),
        col = i % perRow;
      const inRow = Math.min(perRow, n - row * perRow);
      const X = (cw - inRow * (W + G)) / 2 + col * (W + G),
        Y = 120 + row * (H + 18);
      const gr = x.createLinearGradient(X, Y, X + W, Y + H);
      gr.addColorStop(0, m[0]);
      gr.addColorStop(0.3, m[1]);
      gr.addColorStop(0.62, m[2]);
      gr.addColorStop(1, m[3]);
      x.fillStyle = gr;
      rr(X, Y, W, H, 7);
      x.fill();
      const c = id && BY_ID[id];
      const fx = X + W * 0.12,
        fy = Y + H * 0.14,
        fw = W * 0.76,
        fh = H * 0.72;
      if (c) {
        if (c.bg) {
          x.fillStyle = c.bg;
          rr(fx, fy, fw, fh, 4);
          x.fill();
        }
        if (c.gem) {
          x.save();
          x.translate(X + W / 2, Y + H / 2);
          x.rotate(Math.PI / 4);
          x.fillStyle = c.gem;
          x.fillRect(-11, -11, 22, 22);
          x.restore();
        } else {
          x.fillStyle = c.fg;
          x.textBaseline = "middle";
          x.font =
            c.font === "serif"
              ? `700 ${c.small ? 17 : 28}px Fraunces, Georgia, serif`
              : "26px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
          x.fillText(c.icon, X + W / 2, Y + H / 2 + 2);
          x.textBaseline = "alphabetic";
        }
      }
    });
    x.fillStyle = "#b4233b";
    x.font = "700 22px Fraunces, Georgia, serif";
    x.fillText($("#total").textContent, cw / 2, ch - 46);
    x.fillStyle = "#6d625a";
    x.font = "500 12px 'Plus Jakarta Sans', sans-serif";
    x.fillText("Pesan via WhatsApp di website Twoeich", cw / 2, ch - 22);
    const a = document.createElement("a");
    a.download = "desain-gelang-twoeich.png";
    a.href = cv.toDataURL("image/png");
    a.click();
    toast("Gambar tersimpan 📸");
  }

  /* ---------------- SIZE DIALOG ---------------- */
  function openSize() {
    const dlg = $("#sizeDialog"),
      grid = $("#sizeGrid"),
      inp = $("#wristInput");
    const draw = (suggest) => {
      grid.innerHTML = "";
      for (let n = CFG.minLinks; n <= CFG.maxLinks; n++) {
        const b = document.createElement("button");
        b.value = n;
        b.innerHTML = `${n}<small>mata · ±${n} cm</small>`;
        if (n === state.size) b.classList.add("current");
        if (n === suggest) b.classList.add("suggest");
        b.onclick = (e) => {
          e.preventDefault();
          setSize(n);
          state.rot = 0;
          dlg.close();
          renderStage();
          toast(`Ukuran ${n} mata dipilih`);
        };
        grid.appendChild(b);
      }
    };
    inp.oninput = () => {
      const v = parseFloat(inp.value);
      if (v >= 10 && v <= 30) {
        const s = clamp(Math.round(v + 1), CFG.minLinks, CFG.maxLinks);
        $("#wristSuggest").textContent =
          `Saran: ${s} mata (sudah termasuk kelonggaran ±1 cm)`;
        draw(s);
      } else {
        $("#wristSuggest").textContent = "";
        draw();
      }
    };
    draw();
    dlg.showModal();
  }

  /* ---------------- MISC UI ---------------- */
  let tt;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove("show"), 1800);
  }

  const LOOKS = [
    {
      name: "Sweet Valentine",
      desc: "Merah-pink romantis untuk pasangan.",
      c: [
        "love-pink",
        "love-red",
        "abc-I",
        "love-infinity",
        "abc-U",
        "love-red",
        "love-pink",
      ],
    },
    {
      name: "Cat Mom",
      desc: "Untuk pencinta anabul garis keras.",
      c: ["ani-paw", "ani-cat", "food-straw", "ani-cat", "ani-paw"],
    },
    {
      name: "Night Sky",
      desc: "Bulan, bintang, dan kilau malam.",
      c: [
        "sky-star",
        "sky-moon",
        "sky-sparkle",
        "sky-moon",
        "sky-star",
        "sky-sparkle",
      ],
    },
    {
      name: "Cool Mode",
      desc: "Tegas, playful, dan beda dari yang lain.",
      c: [
        "st-checker",
        "st-bolt",
        "st-skull",
        "st-fire",
        "st-smile",
        "st-checker",
      ],
    },
    {
      name: "Bestie Initials",
      desc: "Inisial + bulan lahir sahabatmu.",
      c: ["zod-leo", "abc-B", "abc-F", "abc-F", "zod-libra"],
    },
    {
      name: "Bangga Indonesia",
      desc: "Merah putih, batik, dan Garuda.",
      c: ["id-batik", "id-flag", "id-garuda", "id-flag", "id-batik"],
    },
  ];
  function renderLooks() {
    const box = $("#looks");
    LOOKS.forEach((L) => {
      const b = document.createElement("button");
      b.className = "look";
      b.type = "button";
      const row = document.createElement("div");
      row.className = "look-row";
      const pad = Math.max(0, Math.floor((9 - L.c.length) / 2));
      const shown = Array(pad)
        .fill(null)
        .concat(L.c)
        .concat(Array(pad).fill(null));
      shown.forEach((id) => row.appendChild(linkEl(id)));
      b.appendChild(row);
      const price =
        L.c.reduce((s, id) => s + BY_ID[id].price, 0) +
        CFG.bracelets.silver.price;
      b.insertAdjacentHTML(
        "beforeend",
        `<h3>${L.name}</h3><p>${L.desc}</p><div class="meta"><span>Mulai ${rp(price)}</span><span>Pakai desain →</span></div>`,
      );
      b.onclick = () => {
        placeCentered(L.c.slice(0, state.size));
        state.sel = Math.floor(state.size / 2);
        state.rot = -(360 / state.size) * state.sel;
        renderStage();
        $("#desain").scrollIntoView({ behavior: "smooth" });
        toast(`Desain “${L.name}” dimuat`);
      };
      box.appendChild(b);
    });
  }
  function renderPackages() {
    const box = $("#packages");
    if (!box) return;
    const part = (n, w) => (n ? `${n} ${w}` : "");
    (CFG.bundles || []).forEach((b) => {
      const items = [
        part(b.g, "gelang polos"),
        part(b.r, "charm reguler"),
        part(b.h, "charm hanging"),
      ].filter(Boolean);
      const normal =
        b.g * CFG.bracelets.silver.price + b.r * 15000 + b.h * 35000;
      const el = document.createElement("article");
      el.className = "pack" + (b.couple ? " couple" : "") + (b.promo ? " promo" : "");
      el.innerHTML =
        `<p class="pack-tag">${b.promo ? "Promo" : b.couple ? "Couple" : b.g ? "Gelang + charm" : "Paket charm"}</p>` +
        `<h3>${b.name}</h3><p class="pack-items">${items.join(" + ")}</p>` +
        `<p class="pack-price">${rp(b.price)}${normal > b.price ? ` <s>${rp(normal)}</s>` : ""}</p>`;
      box.appendChild(el);
    });
  }

  /* ---------------- CASECUST: studio mini custom case ---------------- */
  const STICKERS = [
    ["🍒", "Ceri"], ["⭐", "Bintang"], ["🎀", "Pita"], ["🌸", "Bunga"], ["🍓", "Stroberi"],
    ["🧸", "Beruang"], ["🦋", "Kupu-kupu"], ["💖", "Hati"], ["🌻", "Bunga Matahari"],
    ["🐱", "Kucing"], ["🐸", "Katak"], ["🥐", "Croissant"], ["🎸", "Gitar"], ["📼", "Kaset"],
    ["🪩", "Disco"], ["🔘", "Kancing"], ["🫧", "Gelembung"], ["✨", "Glitter"], ["🍀", "Semanggi"],
    ["🌈", "Pelangi"], ["💌", "Surat"], ["☕", "Kopi"], ["🧿", "Mata Biru"], ["🦄", "Unicorn"],
  ];
  const CASE_BG = [
    ["clear", "Bening"], ["pink", "Pink Glitter"], ["check", "Kotak-kotak"],
    ["blue", "Baby Blue"], ["mint", "Mint"], ["black", "Hitam"],
  ];
  const caseState = { model: "", bg: "clear", items: [] };
  function initCase() {
    const ph = $("#casePhone");
    if (!ph) return;
    const sel = $("#caseModel");
    (CFG.caseModels || []).forEach((m) => sel.add(new Option(m, m)));
    caseState.model = sel.value;
    sel.onchange = () => (caseState.model = sel.value);
    const bgBox = $("#caseBgs");
    CASE_BG.forEach(([k, n], i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "case-bg" + (i === 0 ? " active" : "");
      b.dataset.bg = k;
      b.title = n;
      b.setAttribute("aria-label", "Warna resin " + n);
      b.onclick = () => {
        caseState.bg = k;
        ph.dataset.bg = k;
        $$(".case-bg").forEach((x) => x.classList.toggle("active", x === b));
      };
      bgBox.appendChild(b);
    });
    const stBox = $("#caseStickers");
    STICKERS.forEach(([e, n]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "case-st";
      b.textContent = e;
      b.title = n;
      b.setAttribute("aria-label", "Tempel " + n);
      b.onclick = () => addSticker(e, n);
      stBox.appendChild(b);
    });
    $("#caseClear").onclick = () => {
      caseState.items = [];
      $$(".case-item", ph).forEach((x) => x.remove());
    };
    $("#caseRandom").onclick = () => {
      $("#caseClear").onclick();
      for (let k = 0; k < 7; k++) {
        const [e, n] = STICKERS[Math.floor(Math.random() * STICKERS.length)];
        addSticker(e, n);
      }
      const bgs = $$(".case-bg");
      bgs[Math.floor(Math.random() * bgs.length)].click();
    };
    $("#caseOrder").onclick = () => {
      const names = {};
      caseState.items.forEach((it) => (names[it.n] = (names[it.n] || 0) + 1));
      const list = Object.entries(names).map(([n, k]) => `  • ${n}${k > 1 ? " ×" + k : ""}`);
      const bgName = CASE_BG.find((x) => x[0] === caseState.bg)[1];
      const text = [
        "Halo Casecust! Saya mau custom case 😊",
        "",
        `• HP: ${caseState.model}`,
        `• Warna resin: ${bgName}`,
        "• Dekorasi:",
        ...(list.length ? list : ["  (belum pilih, minta rekomendasi admin)"]),
        "",
        "Mohon info harga & estimasi jadinya ya, terima kasih!",
      ].join("\n");
      window.open(waUrl(text), "_blank", "noopener");
    };
    // geser stiker di dalam case
    let drag = null;
    ph.addEventListener("pointerdown", (e) => {
      const it = e.target.closest(".case-item");
      if (!it) return;
      e.preventDefault();
      const r = ph.getBoundingClientRect();
      drag = { it, r };
      it.setPointerCapture(e.pointerId);
    });
    ph.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const { it, r } = drag;
      const x = clamp(((e.clientX - r.left) / r.width) * 100, 6, 94);
      const y = clamp(((e.clientY - r.top) / r.height) * 100, 22, 95);
      it.style.left = x + "%";
      it.style.top = y + "%";
    });
    const end = () => (drag = null);
    ph.addEventListener("pointerup", end);
    ph.addEventListener("pointercancel", end);
    ph.addEventListener("dblclick", (e) => {
      const it = e.target.closest(".case-item");
      if (!it) return;
      caseState.items = caseState.items.filter((x) => x.el !== it);
      it.remove();
    });
  }
  function addSticker(e, n) {
    const ph = $("#casePhone");
    if (caseState.items.length >= 16) return toast("Maksimal 16 dekorasi ya");
    const el = document.createElement("span");
    el.className = "case-item";
    el.textContent = e;
    el.title = n + " (geser untuk pindah, ketuk 2x untuk hapus)";
    el.style.left = 14 + Math.random() * 72 + "%";
    el.style.top = 30 + Math.random() * 62 + "%";
    el.style.setProperty("--rot", Math.round(Math.random() * 50 - 25) + "deg");
    el.style.setProperty("--sz", (0.8 + Math.random() * 0.6).toFixed(2));
    ph.appendChild(el);
    caseState.items.push({ el, n });
  }


  function renderOutlets(esc) {
    const O = CFG.outlets || [];
    const cities = new Set(O.map((o) => o.city));
    const regions = {};
    O.forEach((o) => (regions[o.region] = regions[o.region] || []).push(o));
    const count = (el, n) => {
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 900);
        el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const stats = [
      ["#statOutlet", O.length],
      ["#statCity", cities.size],
      ["#statRegion", Object.keys(regions).length],
      ["#statCc", O.filter((o) => o.brands.includes("casecust")).length],
    ];
    $("#cityCount").textContent = cities.size;
    const box = $(".outlet-stats");
    new IntersectionObserver((e, ob) => {
      if (!e[0].isIntersecting) return;
      stats.forEach(([s, n]) => count($(s), n));
      ob.disconnect();
    }).observe(box);
    stats.forEach(([s, n]) => ($(s).textContent = n));
    // urut wilayah dari outlet terbanyak
    const order = Object.keys(regions).sort((x, y) => regions[y].length - regions[x].length);
    const grid = $("#regionGrid");
    order.forEach((r) => {
      const list = regions[r];
      const byCity = {};
      list.forEach((o) => (byCity[o.city] = byCity[o.city] || []).push(o));
      const chips = Object.keys(byCity).sort().map((c) =>
        `<span class="city-chip" title="${esc(byCity[c].map((o) => o.name).join(", "))}">${esc(c)}${byCity[c].length > 1 ? ` <i>${byCity[c].length}</i>` : ""}</span>`).join("");
      const malls = list.map((o) =>
        `<li data-q="${esc((o.name + " " + o.city + " " + r).toLowerCase())}"><b>${esc(o.name)}</b><span>${esc(o.city)}</span>${o.brands.includes("casecust") ? '<em class="cc-tag">+ Casecust</em>' : ""}</li>`).join("");
      grid.insertAdjacentHTML("beforeend",
        `<article class="region-card" data-q="${esc((r + " " + list.map((o) => o.name + " " + o.city).join(" ")).toLowerCase())}">
          <header><h3>${esc(r)}</h3><span class="region-n">${list.length} outlet · ${Object.keys(byCity).length} kota</span></header>
          <div class="city-chips">${chips}</div>
          <details><summary>Lihat nama mall</summary><ul class="mall-list">${malls}</ul></details>
        </article>`);
    });
    $("#outletSearch").addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      let any = false;
      $$(".region-card", grid).forEach((card) => {
        const hit = !q || card.dataset.q.includes(q);
        card.hidden = !hit;
        any = any || hit;
        const det = $("details", card);
        $$(".mall-list li", card).forEach((li) => (li.hidden = q && !li.dataset.q.includes(q)));
        det.open = !!q && hit;
      });
      $("#outletEmpty").hidden = any;
    });
  }


  function renderCatalog() {
    const g = $("#katGrid");
    if (!g || !CFG.catalog) return;
    $("#katAll").href = CFG.catalogUrl;
    CFG.catalog.forEach((c) => {
      const msg = `Halo admin Twoeich! Saya mau lihat/beli dari katalog WA: ${c.name}. ${c.price ? `Harga katalog Rp${c.price.toLocaleString("id-ID")}, ` : ""}boleh info ${c.price ? "" : "harga & "}stoknya?`;
      g.insertAdjacentHTML("beforeend", `<article class="kat-card"><div class="kat-imgs">${c.imgs.map((src) => `<img src="${src}" alt="${c.name}" loading="lazy" />`).join("")}</div><div class="kat-body"><b>${c.name}</b>${c.price ? `<span class="kat-price">Rp${c.price.toLocaleString("id-ID")} <s>Rp${c.was.toLocaleString("id-ID")}</s></span>` : ""}<span>${c.imgs.length > 1 ? "Geser untuk lihat contoh" : ""}</span><a href="${waUrl(msg)}" target="_blank" rel="noopener">${c.price ? "Pesan via WA" : "Tanya harga via WA"}</a></div></article>`);
    });
  }

  function renderBrands() {
    const decoIds = [
      ["love-red", "abc-T", "love-pink"],
      ["sky-sparkle", "food-boba", "sky-star"],
    ];
    CFG.brands.forEach((B, i) => {
      const d = document.createElement("article");
      d.className = "brand";
      d.innerHTML = `<span class="tag">${B.tag}</span><div class="deco"></div>${B.logo ? `<img class="brand-logo" src="${B.logo}" alt="${B.name}" />` : ""}<h3>${B.name}</h3><p>${B.desc}</p>`;
      if (B.name.toLowerCase().includes("casecust")) {
        $(".deco", d).classList.add("deco-case");
        $(".deco", d).innerHTML = ["01", "05", "10"].map((n) => `<span class="mini-case"><img src="img/casecust/case-${n}.webp" alt="" loading="lazy" /><i></i></span>`).join("");
      } else (decoIds[i] || []).forEach((id) => $(".deco", d).appendChild(linkEl(id)));
      $("#brands").appendChild(d);
    });
    // outlet: ringkasan + kartu per wilayah + pencarian kota
    const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    renderOutlets(esc);
    renderCatalog();
    // galeri foto produk asli
    (CFG.gallery || []).forEach((g) => $("#gallery").insertAdjacentHTML("beforeend", `<figure><img src="${esc(g.img)}" alt="${esc(g.name)}" loading="lazy" /><figcaption>${esc(g.name)}</figcaption></figure>`));
  }

  function initHero() {
    const heroIds = [
      "love-red",
      null,
      "sky-star",
      "ani-cat",
      "abc-T",
      "abc-W",
      "abc-O",
      "love-pink",
      "food-boba",
      null,
      "st-bolt",
      "sky-moon",
      "zod-leo",
      "ani-bunny",
      "sky-flower",
      null,
      "id-flag",
      "hob-music",
    ];
    const hr = $("#heroRing"),
      hs = $(".hero-stage");
    buildRing(hr, heroIds);
    let rot = 0,
      last = performance.now(),
      dragging = false;
    const sp = makeSpinner(hs, (r, isDrag) => {
      rot = r;
      if (isDrag) { dragging = true; clearTimeout(hs._t); hs._t = setTimeout(() => (dragging = false), 1200); }
    });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (t) => {
      const dt = t - last;
      last = t;
      if (!dragging && !reduce) {
        rot -= dt * 0.012;
        sp.set(rot);
      }
      fitRing(hr, hs, rot, -20);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function initMarquee() {
    const ids = CHARMS.filter(
      (c) => c.cat !== "Huruf" && c.cat !== "Angka" && c.id !== PLAIN,
    ).map((c) => c.id);
    const m = $("#marquee");
    for (let k = 0; k < 2; k++) ids.forEach((id) => m.appendChild(linkEl(id)));
  }
  function initLoader() {
    const row = $("#loaderRow"),
      pct = $("#loaderPct"),
      L = $("#loader");
    const ids = [
      "love-red",
      "abc-T",
      "abc-W",
      "abc-O",
      "sky-star",
      "food-boba",
      "ani-cat",
    ];
    ids.forEach((id) => row.appendChild(linkEl(id)));
    const links = $$(".link", row);
    let p = 0;
    const iv = setInterval(() => {
      p = Math.min(100, p + 7 + Math.random() * 12);
      pct.textContent = Math.round(p);
      links.forEach((l, i) =>
        l.classList.toggle("on", p >= ((i + 1) / links.length) * 100 - 8),
      );
      if (p >= 100) {
        clearInterval(iv);
        setTimeout(() => L.classList.add("done"), 200);
      }
    }, 70);
  }

  /* ---------------- BOOT ---------------- */
  function boot() {
    initLoader();
    const from = load();
    if (!state.slots.length) setSize(CFG.defaultLinks, false);

    // config-driven text/links
    $$("[data-config]").forEach(
      (el) => (el.textContent = CFG[el.dataset.config] || el.textContent),
    );
    const wa = waUrl(`Halo ${CFG.brand}! Saya mau tanya soal gelang charm 😊`);
    $("#fab").href = wa;
    $("#waLink").href = wa;
    $("#igLink").href = CFG.instagram; $("#igCcLink").href = CFG.instagramCasecust;
    $("#year").textContent = new Date().getFullYear();

    initHero();
    initMarquee();
    renderCats();
    renderGrid();
    renderLooks();
    renderPackages();
    renderBrands();
    initCase();

    spinner = makeSpinner(
      ringStage,
      (r) => {
        state.rot = r;
        fitRing(ring, ringStage, r);
      },
      (i) => select(i, false),
    );
    spinner.set(state.rot);
    renderStage();

    // toolbar
    $$(".seg-btn").forEach(
      (b) =>
        (b.onclick = () => {
          state.view = b.dataset.view;
          $$(".seg-btn").forEach((x) => {
            x.classList.toggle("active", x === b);
            x.setAttribute("aria-selected", x === b);
          });
          ringStage.hidden = state.view !== "ring";
          lineStage.hidden = state.view !== "line";
          $("#stageHint").textContent =
            state.view === "ring"
              ? "Geser untuk memutar · ketuk slot untuk memilih"
              : "Ketuk slot untuk memilih";
          renderStage();
        }),
    );
    const syncMetal = () => {
      const isColor = !!CFG.bracelets[state.metal].color;
      $$(".metal-btn").forEach((x) =>
        x.classList.toggle("active", x.dataset.metal === (isColor ? "color" : state.metal)),
      );
      $$(".swatch").forEach((x) => x.classList.toggle("active", x.dataset.metal === state.metal));
      $("#swatches").hidden = !isColor;
    };
    $$(".metal-btn, .swatch").forEach((b) => {
      b.onclick = () => {
        const m = b.dataset.metal;
        if (m === "color") {
          if (!CFG.bracelets[state.metal].color) state.metal = "gold";
        } else state.metal = m;
        syncMetal();
        renderStage();
      };
    });
    syncMetal();
    $$("#slotActions .icon-btn").forEach(
      (b) => (b.onclick = () => act(b.dataset.act)),
    );
    $("#sizeBtn").onclick = openSize;
    $("#centerBtn").onclick = () => {
      placeCentered(state.slots.filter(Boolean));
      state.sel = Math.floor(state.size / 2);
      state.rot = -(360 / state.size) * state.sel;
      renderStage();
      toast("Charm dirapikan ke tengah");
    };
    $("#randomBtn").onclick = randomize;
    $("#clearBtn").onclick = () => {
      if (state.slots.some(Boolean) && !confirm("Kosongkan semua charm?"))
        return;
      state.slots = Array(state.size).fill(null);
      renderStage();
    };
    $("#shareBtn").onclick = async () => {
      const u = shareUrl();
      try {
        await navigator.clipboard.writeText(u);
        toast("Link desain disalin 🔗");
      } catch (e) {
        prompt("Salin link ini:", u);
      }
    };
    $("#saveBtn").onclick = saveImage;
    initCheckout();
    $("#mbOrder").onclick = () => $("#orderBtn").click();
    const mb = $("#mobilebar");
    new IntersectionObserver((e) => mb.classList.toggle("show", e[0].isIntersecting), { rootMargin: "0px 0px -30% 0px" }).observe(builderRoot);
    $("#orderBtn").onclick = () => {
      if (
        !state.slots.some(Boolean) &&
        !confirm("Belum ada charm. Tetap pesan gelang polos?")
      )
        return;
      window.open(waUrl(orderMessage()), "_blank", "noopener");
    };
    let qt;
    $("#search").addEventListener("input", (e) => {
      clearTimeout(qt);
      qt = setTimeout(() => {
        state.q = e.target.value;
        if (state.q) {
          state.cat = "Semua";
          renderCats();
        }
        renderGrid();
      }, 120);
    });

    // keyboard shortcuts di studio
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea") || $("#sizeDialog").open) return;
      const r = builderRoot.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        select(state.sel - 1);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        select(state.sel + 1);
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        act("del");
      }
    });

    // nav state
    const nav = $("#nav");
    addEventListener(
      "scroll",
      () => nav.classList.toggle("scrolled", scrollY > 10),
      { passive: true },
    );
    const links = $$(".nav-links a");
    const io = new IntersectionObserver(
      (ents) =>
        ents.forEach((en) => {
          if (en.isIntersecting)
            links.forEach((a) =>
              a.classList.toggle(
                "active",
                a.getAttribute("href") === "#" + en.target.id,
              ),
            );
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    $$("main section[id]").forEach((s) => io.observe(s));

    addEventListener("resize", () => {
      if (state.view === "ring") fitRing(ring, ringStage, state.rot);
    });

    if (from === "link") {
      setTimeout(() => {
        $("#desain").scrollIntoView();
        toast("Desain dari link dimuat ✓");
      }, 900);
      history.replaceState(null, "", location.pathname);
    } else if (!from)
      setTimeout(() => {
        // tampilkan dialog ukuran saat pertama kali membuka studio
        const io2 = new IntersectionObserver(
          (e) => {
            if (e[0].isIntersecting) {
              io2.disconnect();
              if (!localStorage.getItem(STORE_KEY + "-sized") && !state.slots.some(Boolean)) {
                localStorage.setItem(STORE_KEY + "-sized", "1");
                openSize();
              }
            }
          },
          { threshold: 0.4 },
        );
        io2.observe($(".stage-card"));
      }, 1200);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

// Versi ringkas untuk perbandingan: buka index.html?ringkas
(function () {
  if (!window.RINGKAS && !/[?&]ringkas/.test(location.search)) return;
  document.body.classList.add("ringkas");
  const keep = ["#desain", "#koleksi", "#casecust", "#katalog", "#outlet", "#pembeli", "#faq"];
  document.querySelectorAll("nav a[href^='#']").forEach((a) => { if (!keep.includes(a.getAttribute("href"))) a.style.display = "none"; });
  const g = document.querySelector("#katGrid");
  if (g) {
    const b = document.createElement("button");
    b.className = "btn kat-more-btn"; b.textContent = "Lihat semua 32 seri";
    b.onclick = () => { g.classList.add("open"); b.remove(); };
    g.after(b);
  }
})();

// Pilihan bahasa ID / EN: semua teks diterjemahkan dari js/i18n-en.js
(function () {
  const D = window.I18N_EN;
  if (!D) return;
  const orig = new WeakMap();
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  function tr(s) {
    const k = norm(s);
    if (!k) return null;
    if (D.exact[k]) return D.exact[k];
    for (const [p, v] of D.prefix) if (k.startsWith(p)) return v;
    for (const [re, v] of D.rules) if (re.test(k)) return k.replace(re, v);
    return null;
  }
  let lang = "id", busy = false;
  function walk(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      if (n.parentElement && n.parentElement.closest("script,style")) continue;
      if (lang === "en") {
        if (orig.has(n) && n.nodeValue === orig.get(n).en) continue;
        const t = tr(n.nodeValue);
        if (t) { const lead = n.nodeValue.match(/^\s*/)[0], tail = n.nodeValue.match(/\s*$/)[0]; orig.set(n, { id: n.nodeValue, en: lead + t + tail }); n.nodeValue = lead + t + tail; }
      } else if (orig.has(n)) { n.nodeValue = orig.get(n).id; orig.delete(n); }
    }
    root.querySelectorAll && root.querySelectorAll("[placeholder]").forEach((el) => {
      if (lang === "en") { const t = tr(el.placeholder); if (t) { el.dataset.phId = el.dataset.phId || el.placeholder; el.placeholder = t; } }
      else if (el.dataset.phId) el.placeholder = el.dataset.phId;
    });
  }
  function apply(l) {
    lang = l; busy = true; walk(document.body); busy = false;
    document.documentElement.lang = l;
    btn.textContent = l === "en" ? "ID" : "EN";
    localStorage.setItem("lang", l);
  }
  new MutationObserver((ms) => {
    if (busy || lang !== "en") return;
    busy = true;
    ms.forEach((m) => m.addedNodes.forEach((x) => { if (x.nodeType === 1) walk(x); else if (x.nodeType === 3 && x.parentElement) walk(x.parentElement); }));
    ms.forEach((m) => { if (m.type === "characterData" && m.target.parentElement) walk(m.target.parentElement); });
    busy = false;
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  const btn = document.createElement("button");
  btn.className = "lang-btn"; btn.type = "button"; btn.setAttribute("aria-label", "Ganti bahasa / Change language"); btn.textContent = "EN";
  (document.querySelector(".nav-links") || document.body).after(btn);
  btn.onclick = () => apply(lang === "en" ? "id" : "en");
  if (localStorage.getItem("lang") === "en") setTimeout(() => apply("en"), 300);
})();
