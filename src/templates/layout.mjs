// Khung chung cho mọi trang: <head> chuẩn SEO, đầu trang, chân trang, thanh liên hệ nhanh.
import { esc } from "../lib/html.mjs";
import { icon } from "./icons.mjs";

export function layout(ctx, { title, description, body, ogImage, jsonLd = [], type = "website", noindex = false }) {
  const { site, link, asset, abs, page } = ctx;
  const canonical = abs(page);
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} · ${site.tagline}`;
  const c = site.contact;
  const nav = site.nav
    .map((n) => `<a href="${link(n.page + (n.href || ""))}">${esc(n.label)}</a>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="${site.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
${ctx.preview ? `<meta name="claude:search" content="Bản xem thử website giới thiệu và nhận đặt phòng 4 căn hộ view núi tại toà Irista Hill, Sa Pa. Trang có ảnh từng căn, tiện nghi, vị trí, cẩm nang du lịch Sa Pa và nút liên hệ Zalo, điện thoại, Messenger. Giao diện xanh rừng thông với điểm nhấn đỏ thổ cẩm.">` : ""}
<meta name="description" content="${esc(description || site.description)}">
${canonical ? `<link rel="canonical" href="${canonical}">` : ""}
${noindex ? '<meta name="robots" content="noindex">' : ""}
<meta property="og:type" content="${type}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title || site.name)}">
<meta property="og:description" content="${esc(description || site.description)}">
${canonical ? `<meta property="og:url" content="${canonical}">` : ""}
${ogImage ? `<meta property="og:image" content="${ogImage}"><meta property="og:image:width" content="1200">` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#16332a">
<link rel="icon" href="${asset("favicon.svg")}" type="image/svg+xml">
<link rel="manifest" href="${asset("site.webmanifest")}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;800&display=swap">
<link rel="stylesheet" href="${asset("css/style.css")}">
${jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>
<body>
<a class="skip" href="#main">Bỏ qua tới nội dung</a>
<header class="top">
  <div class="wrap top-in">
    <a class="logo" href="${link("")}" aria-label="${esc(site.name)} – Trang chủ">
      <svg viewBox="0 0 40 28" width="40" height="28" aria-hidden="true"><path d="M2 26 14 8l7 9 5-6 12 15Z" fill="currentColor"/><path d="m14 8 4 5-4-1-3 3Z" fill="#fff" opacity=".85"/></svg>
      <span><b>Linh Giang</b><small>Irista Hill Sapa</small></span>
    </a>
    <button class="menu-btn" aria-expanded="false" aria-controls="nav">${icon.menu}<span class="sr">Mở menu</span></button>
    <nav id="nav" class="nav">${nav}<a class="btn btn-sm" href="https://zalo.me/${c.zalo}" rel="noopener" target="_blank">Đặt phòng</a></nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="wrap foot-in">
    <div>
      <p class="foot-name">${esc(site.name)}</p>
      <p>${esc(site.address.full)}</p>
      <p>Nhận phòng ${site.checkIn} · Trả phòng ${site.checkOut}</p>
    </div>
    <div>
      <p class="foot-h">Liên hệ đặt phòng</p>
      <p>Quản lý: ${esc(c.manager)}</p>
      <p>Zalo: <a href="https://zalo.me/${c.zalo}" rel="noopener" target="_blank">${c.zaloDisplay}</a></p>
      <p>Hotline: <a href="tel:${c.hotline}">${c.hotlineDisplay}</a></p>
      <p><a href="${c.messenger}" rel="noopener" target="_blank">Nhắn Messenger fanpage ${esc(site.brand)}</a></p>
    </div>
    <div>
      <p class="foot-h">Khám phá</p>
      <p><a href="${link("#can-ho")}">Các căn hộ</a></p>
      <p><a href="${link("cam-nang/")}">Cẩm nang Sa Pa</a></p>
      <p><a href="${link("lien-he/")}">Liên hệ và chỉ đường</a></p>
      ${site.social.map((s) => `<p><a href="${s.url}" rel="noopener" target="_blank">${esc(s.name)}</a></p>`).join("")}
    </div>
  </div>
  <p class="wrap copy">© ${new Date().getFullYear()} ${esc(site.brand)}. Ảnh chụp thực tế tại căn hộ.</p>
</footer>
<div class="quick" aria-label="Liên hệ nhanh">
  <a href="tel:${c.hotline}">${icon.phone}<span>Gọi</span></a>
  <a href="https://zalo.me/${c.zalo}" rel="noopener" target="_blank">${icon.zalo}<span>Zalo</span></a>
  <a href="${c.messenger}" rel="noopener" target="_blank">${icon.chat}<span>Messenger</span></a>
</div>
<script src="${asset("js/main.js")}" defer></script>
</body>
</html>`;
}
