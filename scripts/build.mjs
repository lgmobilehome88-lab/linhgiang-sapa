#!/usr/bin/env node
// Dựng website tĩnh từ thư mục content/ ra dist/. Không cần cài thư viện.
//   node scripts/build.mjs             → bản chính thức (đường dẫn đẹp /can-ho/809/)
//   node scripts/build.mjs --preview   → bản xem thử (thêm index.html vào liên kết)
//   SITE_URL=https://ten-mien.vn node scripts/build.mjs   → ghi đè baseUrl trong site.json
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { makeCtx } from "../src/lib/html.mjs";
import { parseFrontMatter, markdown, readingTime } from "../src/lib/markdown.mjs";
import { layout } from "../src/templates/layout.mjs";
import * as pages from "../src/templates/pages.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "dist");
const preview = process.argv.includes("--preview");

const readJson = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));

// ---------- Đọc nội dung ----------
const site = readJson("content/site.json");
if (process.env.SITE_URL) site.baseUrl = process.env.SITE_URL;
const manifest = readJson("static/img/manifest.json");

const units = fs
  .readdirSync(path.join(ROOT, "content/can-ho"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => readJson(`content/can-ho/${f}`))
  .sort((a, b) => a.order - b.order);

const today = new Date().toISOString().slice(0, 10);
const posts = fs
  .readdirSync(path.join(ROOT, "content/cam-nang"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const { data, body } = parseFrontMatter(fs.readFileSync(path.join(ROOT, "content/cam-nang", f), "utf8"));
    return {
      slug: f.replace(/\.md$/, ""),
      title: data.title,
      description: data.description,
      date: data.date,
      updated: data.updated,
      image: data.image || site.heroImage,
      tags: (data.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
      draft: data.draft === "true",
      html: markdown(body),
      minutes: readingTime(body),
    };
  })
  .filter((p) => !p.draft && p.date <= today) // bài hẹn ngày sau chưa đăng
  .sort((a, b) => b.date.localeCompare(a.date));

// ---------- Kiểm tra lỗi nội dung ----------
const problems = [];
for (const u of units) {
  for (const p of u.photos) if (!manifest[p.img]) problems.push(`Căn ${u.id}: thiếu ảnh ${p.img}`);
  for (const k of ["id", "name", "short", "guests", "bedrooms", "bathrooms"]) if (u[k] == null) problems.push(`Căn ${u.id}: thiếu trường ${k}`);
}
for (const p of posts) {
  if (!p.title || !p.description || !p.date) problems.push(`Bài ${p.slug}: thiếu title/description/date`);
  if (!manifest[p.image]) problems.push(`Bài ${p.slug}: thiếu ảnh ${p.image}`);
  if (p.description && p.description.length > 170) console.warn(`! Bài ${p.slug}: description dài ${p.description.length} ký tự (nên ≤ 160)`);
}
if (problems.length) {
  console.error("Lỗi nội dung:\n- " + problems.join("\n- "));
  process.exit(1);
}
if (!site.baseUrl && !preview) console.warn("! Chưa có baseUrl trong content/site.json: sitemap và thẻ canonical sẽ bị bỏ qua.");

// ---------- Xuất trang ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, "static"), OUT, { recursive: true });
fs.rmSync(path.join(OUT, "img/manifest.json"));

const written = [];
function render(pagePath, fn, ...args) {
  const ctx = makeCtx({ site, manifest, page: pagePath, preview });
  const data = fn(ctx, ...args);
  const html = layout(ctx, data);
  const file = pagePath.endsWith(".html") ? pagePath : path.join(pagePath, "index.html");
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), html);
  if (!data.noindex) written.push(pagePath);
}

render("", pages.home, { units, posts });
for (const u of units) render(`can-ho/${u.id}/`, pages.unit, u, { units });
render("cam-nang/", pages.guideIndex, { posts });
for (const p of posts) render(`cam-nang/${p.slug}/`, pages.article, p, { posts, units });
render("lien-he/", pages.contact);
render("404.html", pages.notFound);

// ---------- SEO: sitemap.xml, robots.txt ----------
if (site.baseUrl) {
  const base = site.baseUrl.replace(/\/$/, "");
  const urls = written.map((p) => `  <url><loc>${base}/${p}</loc><lastmod>${today}</lastmod></url>`).join("\n");
  fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
} else {
  fs.writeFileSync(path.join(OUT, "robots.txt"), "User-agent: *\nAllow: /\n");
}

console.log(`✓ Đã dựng ${written.length + 1} trang vào dist/ (${preview ? "bản xem thử" : "bản chính thức"})`);
