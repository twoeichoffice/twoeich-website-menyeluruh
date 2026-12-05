#!/usr/bin/env node
/**
 * Audit otomatis website Twoeich.
 * Pakai: node scripts/audit.mjs            (menjalankan server lokal sendiri)
 *        node scripts/audit.mjs --url=https://domain-kamu.com
 * Hasil: docs/audit-latest.md + docs/audit-latest.json + screenshot di docs/shots/
 * Exit code 1 kalau ada temuan level "kritis".
 */
import { createServer } from "node:http";
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { extname, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (k) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || "").split("=").slice(1).join("=");
const findings = []; // {level: kritis|penting|saran, area, msg}
const add = (level, area, msg) => findings.push({ level, area, msg });
const metrics = {};

/* ---------- 1. Cek data (tanpa browser) ---------- */
async function checkData() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  for (const f of ["js/config.js", "js/charms.js"]) vm.runInContext(await readFile(join(ROOT, f), "utf8"), ctx);
  const cfg = ctx.window.TWOEICH_CONFIG, charms = ctx.window.TWOEICH_CHARMS;
  metrics.charms = charms.length;
  metrics.categories = new Set(charms.map((c) => c.cat)).size;
  if (/^628?0+$/.test(cfg.whatsapp) || cfg.whatsapp.length < 10) add("kritis", "Konfigurasi", `Nomor WhatsApp masih contoh (${cfg.whatsapp}). Ganti di js/config.js agar pesanan masuk.`);
  if (!/^62\d{8,13}$/.test(cfg.whatsapp)) add("penting", "Konfigurasi", "Format nomor WhatsApp harus 62xxxxxxxxxx (tanpa +, spasi, atau 0 di depan).");
  if (cfg.instagram === "https://www.instagram.com/") add("penting", "Konfigurasi", "Link Instagram belum diisi akun Twoeich.");
  if (cfg.outlets.some((o) => /^Outlet \d/.test(o.city))) add("penting", "Konten", "Daftar outlet masih contoh. Isi kota/mall asli di js/config.js.");
  const ids = new Set();
  for (const c of charms) {
    if (ids.has(c.id)) add("kritis", "Data charm", `ID charm dobel: ${c.id}`);
    ids.add(c.id);
    if (typeof c.price !== "number" || c.price < 0) add("kritis", "Data charm", `Harga tidak valid: ${c.id}`);
    if (!c.name) add("penting", "Data charm", `Charm tanpa nama: ${c.id}`);
    if (c.img) {
      try { const s = await stat(join(ROOT, c.img)); if (s.size > 150_000) add("saran", "Performa", `Foto charm besar (${Math.round(s.size / 1024)} KB): ${c.img}. Kompres ke WebP < 60 KB.`); }
      catch { add("kritis", "Data charm", `Foto tidak ditemukan: ${c.img} (charm ${c.id})`); }
    }
  }
  const withPhoto = charms.filter((c) => c.img).length;
  metrics.charmsWithPhoto = withPhoto;
  if (withPhoto === 0) add("saran", "Konten", "Belum ada foto produk asli. Charm masih ikon. Tambah field img per charm untuk konversi lebih tinggi.");
}

/* ---------- 2. Server statis lokal ---------- */
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".json": "application/json" };
function serve() {
  return new Promise((res) => {
    const srv = createServer(async (req, out) => {
      const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
      const file = join(ROOT, p === "/" ? "index.html" : p);
      if (!file.startsWith(ROOT)) { out.writeHead(403).end(); return; }
      try { const b = await readFile(file); out.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" }).end(b); }
      catch { out.writeHead(404).end("not found"); }
    }).listen(0, () => res(srv));
  });
}

/* ---------- 3. Cek di browser ---------- */
async function checkBrowser(url) {
  let chromium;
  try { ({ chromium } = require("playwright")); } catch { add("penting", "Audit", "Playwright tidak tersedia: cek browser dilewati."); return; }
  await mkdir(join(ROOT, "docs/shots"), { recursive: true });
  const browser = await chromium.launch();
  for (const [name, viewport] of [["desktop", { width: 1366, height: 860 }], ["mobile", { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport });
    const page = await ctx.newPage();
    const errors = [], failed = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("requestfailed", (r) => failed.push(r.url()));
    await page.addInitScript(() => { localStorage.setItem("twoeich-design-v1-sized", "1"); window.open = (u) => (window.__opened = u); });
    const t0 = Date.now();
    await page.goto(url, { waitUntil: "load", timeout: 45000 });
    metrics[`${name}LoadMs`] = Date.now() - t0;
    await page.waitForTimeout(1600);

    const realErr = errors.filter((e) => !/fonts\.(googleapis|gstatic)|ERR_FAILED|ERR_TUNNEL/.test(e));
    realErr.forEach((e) => add("kritis", `JS (${name})`, e.slice(0, 200)));
    const ext = failed.filter((u) => /supabase\.co/.test(u));
    if (ext.length) add("saran", `Jaringan (${name})`, `${ext.length} foto dari storage Twoeich OS gagal dimuat dari lingkungan audit ini (bisa karena proxy). Cek manual di browser; kalau benar rusak, perbarui URL di js/config.js > gallery.`);
    failed.filter((u) => !/fonts\.|wa\.me|supabase\.co/.test(u)).forEach((u) => add("penting", `Jaringan (${name})`, `Gagal memuat: ${u}`));


    const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (ov > 2) add("kritis", `Layout (${name})`, `Halaman melebar ${ov}px ke samping (horizontal scroll).`);

    // alur inti: tambah charm -> total berubah -> pesan WA
    const before = await page.textContent("#total");
    await page.locator("#desain").scrollIntoViewIfNeeded();
    const cards = page.locator(".charm-card");
    metrics[`${name}CharmCards`] = await cards.count();
    await cards.nth(1).click(); await cards.nth(5).click();
    const after = await page.textContent("#total");
    if (before === after) add("kritis", `Studio (${name})`, "Total harga tidak berubah setelah menambah charm.");
    await page.click("#orderBtn");
    const wa = await page.evaluate(() => window.__opened || "");
    if (!wa.startsWith("https://wa.me/")) add("kritis", `Studio (${name})`, "Tombol Pesan via WhatsApp tidak membuka wa.me.");
    else if (!decodeURIComponent(wa).includes("Link desain")) add("penting", `Studio (${name})`, "Pesan WA tidak memuat link desain.");

    // a11y dasar
    const a11y = await page.evaluate(() => {
      const r = [];
      document.querySelectorAll("button, a").forEach((el) => { if (!(el.textContent.trim() || el.getAttribute("aria-label") || el.title || el.querySelector("img[alt]:not([alt=''])"))) r.push(el.outerHTML.slice(0, 80)); });
      document.querySelectorAll("img").forEach((i) => { if (!i.hasAttribute("alt")) r.push("img tanpa alt: " + i.src); });
      return r;
    });
    a11y.slice(0, 10).forEach((x) => add("penting", `Aksesibilitas (${name})`, `Elemen tanpa label: ${x}`));
    const small = await page.evaluate(() => [...document.querySelectorAll("button, a")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.height && (b.width < 32 || b.height < 32) && getComputedStyle(e).display !== "none"; }).length);
    if (name === "mobile" && small > 0) add("saran", "Aksesibilitas (mobile)", `${small} tombol/tautan lebih kecil dari 32px: sulit diketuk di HP.`);

    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
    await page.screenshot({ path: join(ROOT, `docs/shots/${name}-hero.png`) });
    await page.locator("#desain").scrollIntoViewIfNeeded(); await page.waitForTimeout(400);
    await page.screenshot({ path: join(ROOT, `docs/shots/${name}-studio.png`) });
    await ctx.close();
  }
  await browser.close();
}

/* ---------- 4. Cek SEO/meta & ukuran file ---------- */
async function checkStatic() {
  const html = await readFile(join(ROOT, "index.html"), "utf8");
  if (!/<meta\s+name="description"/.test(html)) add("penting", "SEO", "Meta description tidak ada.");
  if (!/property="og:image"/.test(html)) add("saran", "SEO", "Belum ada og:image: preview link di WA/IG akan polos. Tambah gambar 1200x630.");
  if (!/application\/ld\+json/.test(html)) add("saran", "SEO", "Belum ada structured data (JSON-LD Store/Product).");
  let total = 0;
  for (const f of ["index.html", "css/style.css", "js/app.js", "js/charms.js", "js/config.js"]) total += (await stat(join(ROOT, f))).size;
  metrics.codeKB = Math.round(total / 1024);
  if (total > 300_000) add("saran", "Performa", `Total kode ${metrics.codeKB} KB. Pertimbangkan minify.`);
}

/* ---------- RUN ---------- */
const order = { kritis: 0, penting: 1, saran: 2 };
await checkData();
await checkStatic();
let srv, url = arg("url");
if (!url) { srv = await serve(); url = `http://localhost:${srv.address().port}/`; }
try { await checkBrowser(url); } catch (e) { add("kritis", "Audit", "Cek browser gagal: " + e.message); }
srv?.close();

findings.sort((a, b) => order[a.level] - order[b.level]);
const now = new Date().toISOString().slice(0, 16).replace("T", " ");
const count = (l) => findings.filter((f) => f.level === l).length;
const md = [
  `# Audit website Twoeich: ${now}`, "", `Target: ${url}`, "",
  `**Ringkasan:** ${count("kritis")} kritis · ${count("penting")} penting · ${count("saran")} saran`, "",
  "## Metrik", "", ...Object.entries(metrics).map(([k, v]) => `- ${k}: ${v}`), "",
  "## Temuan", "", findings.length ? "| Level | Area | Temuan |\n|---|---|---|\n" + findings.map((f) => `| ${f.level} | ${f.area} | ${f.msg.replace(/\|/g, "/")} |`).join("\n") : "Tidak ada temuan 🎉", "",
  "Screenshot: docs/shots/",
].join("\n");
await mkdir(join(ROOT, "docs"), { recursive: true });
await writeFile(join(ROOT, "docs/audit-latest.md"), md);
await writeFile(join(ROOT, "docs/audit-latest.json"), JSON.stringify({ date: now, url, metrics, findings }, null, 2));
console.log(md);
process.exit(count("kritis") ? 1 : 0);
