// Nội dung từng loại trang. Mỗi hàm trả về { title, description, body, ogImage, jsonLd }.
import { esc, viDate } from "../lib/html.mjs";
import { icon } from "./icons.mjs";
import * as ld from "./schema.mjs";

/* ---------- Khối dùng chung ---------- */

const facts = (u) => `<ul class="facts">
  <li>${icon.user}<span>${u.guests} khách<small>${esc(u.guestsNote)}</small></span></li>
  <li>${icon.bed}<span>${u.bedrooms} phòng ngủ<small>${esc(u.beds)}</small></span></li>
  <li>${icon.bath}<span>${u.bathrooms} phòng tắm</span></li>
</ul>`;

const rating = (u) =>
  u.rating ? `<span class="rating">${icon.star}${u.rating.score} · ${u.rating.count} đánh giá ${esc(u.rating.source)}</span>` : "";

function unitCard(ctx, u) {
  return `<article class="card">
  <a href="${ctx.link(`can-ho/${u.id}/`)}" class="card-img">${ctx.img(u.photos[0].img, u.photos[0].alt, { sizes: "(min-width:900px) 45vw, 100vw" })}<span class="tag">${esc(u.type)}</span></a>
  <div class="card-body">
    <h3><a href="${ctx.link(`can-ho/${u.id}/`)}">${esc(u.name)}</a></h3>
    ${rating(u)}
    <p>${esc(u.short)}</p>
    ${facts(u)}
    <a class="btn btn-line" href="${ctx.link(`can-ho/${u.id}/`)}">Xem căn ${u.id}</a>
  </div>
</article>`;
}

function contactBlock(ctx, heading = "Đặt phòng trực tiếp, giá tốt hơn ứng dụng") {
  const c = ctx.site.contact;
  return `<section class="band band-dark" id="dat-phong">
  <div class="wrap cta">
    <div>
      <h2>${esc(heading)}</h2>
      <p>Nhắn ngày đến, ngày đi và số khách. Quản lý ${esc(c.manager)} sẽ báo giá và giữ phòng cho bạn.</p>
    </div>
    <div class="cta-btns">
      <a class="btn btn-big" href="https://zalo.me/${c.zalo}" rel="noopener" target="_blank">${icon.zalo} Zalo ${c.zaloDisplay}</a>
      <a class="btn btn-big btn-light" href="tel:${c.hotline}">${icon.phone} Gọi ${c.hotlineDisplay}</a>
      <a class="btn btn-big btn-light" href="${c.messenger}" rel="noopener" target="_blank">${icon.chat} Nhắn Messenger</a>
    </div>
  </div>
</section>`;
}

function channelButtons(u) {
  const names = { airbnb: "Airbnb", booking: "Booking.com", agoda: "Agoda" };
  const list = Object.entries(u.channels || {}).filter(([, url]) => url);
  if (!list.length) return "";
  return `<p class="muted small">Hoặc đặt qua ứng dụng:</p><div class="chips">${list
    .map(([k, url]) => `<a class="chip" href="${url}" rel="noopener nofollow" target="_blank">${names[k] || k}</a>`)
    .join("")}</div>`;
}

function postCard(ctx, p) {
  return `<article class="post">
  <a href="${ctx.link(`cam-nang/${p.slug}/`)}" class="post-img">${ctx.img(p.image, p.title, { sizes: "(min-width:900px) 30vw, 100vw" })}</a>
  <p class="meta">${esc(p.tags.join(" · "))} · ${viDate(p.date)}</p>
  <h3><a href="${ctx.link(`cam-nang/${p.slug}/`)}">${esc(p.title)}</a></h3>
  <p>${esc(p.description)}</p>
</article>`;
}

// Bản xem thử không nhúng được bản đồ Google, nên hiện ảnh toà nhà thay thế.
const mapEmbed = (site, ctx) =>
  `<div class="map">${ctx && ctx.preview
    ? ctx.img("toa-nha/02-toa-nha", "Toà Irista Hill Sa Pa", { sizes: "(min-width:900px) 50vw, 100vw", cls: "map-img" })
    : `<iframe title="Bản đồ ${esc(site.name)}" src="https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`}
  <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}" rel="noopener" target="_blank">${icon.pin} Mở Google Maps chỉ đường</a></div>`;

/* ---------- Trang chủ ---------- */

export function home(ctx, { units, posts }) {
  const { site, img } = ctx;
  const body = `
<section class="hero">
  ${img(site.heroImage, "Cửa sổ căn hộ Linh Giang nhìn ra đồi núi Sa Pa", { eager: true, cls: "hero-img" })}
  <div class="hero-txt wrap">
    <p class="kicker">Toà Irista Hill · Sa Pa · Lào Cai</p>
    <h1>Căn hộ view núi giữa Sa Pa, ấm như ở nhà</h1>
    <p class="lead">4 căn 1 và 2 phòng ngủ có bếp riêng, máy giặt, đỗ xe miễn phí và tự nhận phòng. Đặt trực tiếp để có giá tốt hơn ứng dụng.</p>
    <div class="hero-btns">
      <a class="btn btn-big" href="#can-ho">Xem 4 căn hộ</a>
      <a class="btn btn-big btn-light" href="https://zalo.me/${site.contact.zalo}" rel="noopener" target="_blank">${icon.zalo} Hỏi phòng trống</a>
    </div>
    <ul class="hero-stats">
      <li><b>4</b> căn hộ</li><li><b>${site.checkIn}</b> nhận phòng</li><li><b>${site.checkOut}</b> trả phòng</li>
    </ul>
  </div>
</section>

<section class="band" id="can-ho">
  <div class="wrap">
    <h2>Chọn căn hợp với chuyến đi của bạn</h2>
    <p class="sub">Từ căn 1 phòng ngủ cho cặp đôi đến căn 2 phòng ngủ cho nhóm 6 người. Ảnh chụp thực tế.</p>
    <div class="grid-2">${units.map((u) => unitCard(ctx, u)).join("")}</div>
  </div>
</section>

<section class="band band-tint">
  <div class="wrap">
    <h2>Vì sao khách chọn Linh Giang</h2>
    <div class="grid-3 perks">${site.highlights.map((h) => `<div><h3>${icon.check}${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`).join("")}</div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2>Khách nói gì về chúng tôi</h2>
    <p class="sub">Trích đánh giá của khách trên Airbnb, chủ nhà siêu cấp.</p>
    <div class="grid-2 reviews">${site.reviews
      .map((r) => `<figure><blockquote>“${esc(r.text)}”</blockquote><figcaption><b>${esc(r.name)}</b> · ${esc(r.from)} · căn ${esc(r.unit)}</figcaption></figure>`)
      .join("")}</div>
  </div>
</section>

<section class="band band-tint" id="vi-tri">
  <div class="wrap split">
    <div>
      <h2>Vị trí yên tĩnh, gần trung tâm</h2>
      <p>${esc(site.address.full)}.</p>
      <ul class="dist">${site.distances.map((d) => `<li><b>${esc(d.place)}</b><span>${esc(d.time)}</span></li>`).join("")}</ul>
      <div class="strip">${site.buildingPhotos.slice(0, 4).map((p) => img(p.img, p.alt, { sizes: "25vw" })).join("")}</div>
    </div>
    ${mapEmbed(site, ctx)}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="head-row"><h2>Cẩm nang Sa Pa</h2><a href="${ctx.link("cam-nang/")}">Xem tất cả bài</a></div>
    <div class="grid-3">${posts.slice(0, 3).map((p) => postCard(ctx, p)).join("")}</div>
  </div>
</section>

<section class="band band-tint" id="hoi-dap">
  <div class="wrap narrow">
    <h2>Câu hỏi thường gặp</h2>
    ${site.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}
  </div>
</section>
${contactBlock(ctx)}`;

  return {
    title: "",
    description: site.description,
    body,
    ogImage: ctx.ogImage(site.heroImage),
    jsonLd: [ld.lodging(ctx, units), ld.faq(site.faq), ld.website(ctx)],
  };
}

/* ---------- Trang từng căn ---------- */

export function unit(ctx, u, { units }) {
  const { img, link, site } = ctx;
  const others = units.filter((x) => x.id !== u.id);
  const body = `
<nav class="crumbs wrap" aria-label="Đường dẫn"><a href="${link("")}">Trang chủ</a> › <a href="${link("#can-ho")}">Căn hộ</a> › <span>Căn ${u.id}</span></nav>
<section class="wrap unit-head">
  <h1>${esc(u.name)}</h1>
  ${rating(u)}
  <p class="lead">${esc(u.short)}</p>
</section>
<section class="wrap gallery" aria-label="Ảnh căn ${u.id}">
  <div class="slides" tabindex="0">${u.photos
    .map((p, i) => `<figure class="slide">${img(p.img, p.alt, { eager: i === 0, sizes: "(min-width:1240px) 1240px, 100vw" })}<figcaption>${i + 1}/${u.photos.length} · ${esc(p.alt)}</figcaption></figure>`)
    .join("")}</div>
  <button class="nav-btn prev" aria-label="Ảnh trước">${icon.prev}</button>
  <button class="nav-btn next" aria-label="Ảnh sau">${icon.next}</button>
</section>
<section class="wrap unit-grid">
  <div>
    ${facts(u)}
    <h2>Giới thiệu căn hộ</h2>
    ${u.description.map((p) => `<p>${esc(p)}</p>`).join("")}
    <h2>Tiện nghi</h2>
    <ul class="amen">${u.amenities.map((a) => `<li>${icon.check}${esc(a)}</li>`).join("")}</ul>
    <h2>Lưu ý</h2>
    <ul class="plain">
      <li>Nhận phòng từ ${site.checkIn}, trả phòng trước ${site.checkOut}.</li>
      <li>Phù hợp: ${esc(u.bestFor)}.</li>
      <li>Không hút thuốc trong nhà, có thể hút ở ban công.</li>
      <li>Lễ tân toà nhà hỗ trợ khai báo lưu trú khi bạn đến.</li>
    </ul>
  </div>
  <aside class="book">
    <h2>Đặt căn ${u.id}</h2>
    <p>Nhắn ngày đi và số khách để nhận giá trực tiếp, rẻ hơn đặt qua ứng dụng.</p>
    <a class="btn btn-big" href="https://zalo.me/${site.contact.zalo}" rel="noopener" target="_blank">${icon.zalo} Zalo ${site.contact.zaloDisplay}</a>
    <a class="btn btn-big btn-line" href="tel:${site.contact.hotline}">${icon.phone} ${site.contact.hotlineDisplay}</a>
    <a class="btn btn-big btn-line" href="${site.contact.messenger}" rel="noopener" target="_blank">${icon.chat} Messenger</a>
    ${channelButtons(u)}
  </aside>
</section>
<section class="band band-tint">
  <div class="wrap">
    <h2>Các căn khác</h2>
    <div class="grid-3">${others.map((o) => unitCard(ctx, o)).join("")}</div>
  </div>
</section>
${contactBlock(ctx, `Còn trống căn ${u.id} ngày bạn đi không?`)}`;

  return {
    title: `${u.name} – thuê căn hộ Sa Pa`,
    description: `${u.short} ${u.guests} khách, ${u.bedrooms} phòng ngủ, ${u.bathrooms} phòng tắm tại toà Irista Hill Sa Pa. Đặt trực tiếp giá tốt.`,
    body,
    ogImage: ctx.ogImage(u.photos[0].img),
    jsonLd: [ld.apartment(ctx, u), ld.crumbs(ctx, [["Trang chủ", ""], ["Căn hộ", "#can-ho"], [`Căn ${u.id}`, `can-ho/${u.id}/`]])],
  };
}

/* ---------- Cẩm nang ---------- */

export function guideIndex(ctx, { posts }) {
  const body = `
<nav class="crumbs wrap" aria-label="Đường dẫn"><a href="${ctx.link("")}">Trang chủ</a> › <span>Cẩm nang Sa Pa</span></nav>
<section class="wrap page-head">
  <h1>Cẩm nang du lịch Sa Pa</h1>
  <p class="lead">Kinh nghiệm, địa điểm và tin mới ở Sa Pa, viết bởi chủ nhà Linh Giang tại Irista Hill.</p>
</section>
<section class="wrap grid-3 pb">${posts.map((p) => postCard(ctx, p)).join("")}</section>
${contactBlock(ctx)}`;
  return {
    title: "Cẩm nang du lịch Sa Pa",
    description: "Kinh nghiệm du lịch Sa Pa, địa điểm nên ghé gần Irista Hill, tin lễ hội và mẹo chọn chỗ ở cho gia đình, nhóm bạn.",
    body,
    ogImage: posts[0] && ctx.ogImage(posts[0].image),
    jsonLd: [ld.crumbs(ctx, [["Trang chủ", ""], ["Cẩm nang Sa Pa", "cam-nang/"]])],
  };
}

export function article(ctx, p, { posts, units }) {
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const body = `
<nav class="crumbs wrap" aria-label="Đường dẫn"><a href="${ctx.link("")}">Trang chủ</a> › <a href="${ctx.link("cam-nang/")}">Cẩm nang</a> › <span>${esc(p.title)}</span></nav>
<article class="wrap narrow prose">
  <p class="meta">${esc(p.tags.join(" · "))} · ${viDate(p.date)} · ${p.minutes} phút đọc</p>
  <h1>${esc(p.title)}</h1>
  <p class="lead">${esc(p.description)}</p>
  ${ctx.img(p.image, p.title, { eager: true, sizes: "(min-width:760px) 760px, 100vw", cls: "cover" })}
  ${p.html}
</article>
<section class="band band-tint">
  <div class="wrap">
    <h2>Ở đâu khi đến Sa Pa?</h2>
    <div class="grid-2">${units.map((u) => unitCard(ctx, u)).join("")}</div>
  </div>
</section>
${more.length ? `<section class="band"><div class="wrap"><h2>Bài khác</h2><div class="grid-3">${more.map((m) => postCard(ctx, m)).join("")}</div></div></section>` : ""}
${contactBlock(ctx)}`;
  return {
    title: p.title,
    description: p.description,
    body,
    type: "article",
    ogImage: ctx.ogImage(p.image),
    jsonLd: [ld.article(ctx, p), ld.crumbs(ctx, [["Trang chủ", ""], ["Cẩm nang", "cam-nang/"], [p.title, `cam-nang/${p.slug}/`]])],
  };
}

/* ---------- Liên hệ & 404 ---------- */

export function contact(ctx) {
  const { site } = ctx;
  const c = site.contact;
  const body = `
<nav class="crumbs wrap" aria-label="Đường dẫn"><a href="${ctx.link("")}">Trang chủ</a> › <span>Liên hệ</span></nav>
<section class="wrap page-head">
  <h1>Liên hệ đặt phòng</h1>
  <p class="lead">Nhắn ngày đến, ngày đi và số khách, chúng tôi báo phòng trống và giá trong ít phút.</p>
</section>
<section class="wrap split pb">
  <div class="contact-list">
    <a href="https://zalo.me/${c.zalo}" rel="noopener" target="_blank">${icon.zalo}<span><b>Zalo ${c.zaloDisplay}</b><small>Quản lý ${esc(c.manager)}</small></span></a>
    <a href="tel:${c.hotline}">${icon.phone}<span><b>Hotline ${c.hotlineDisplay}</b><small>Gọi trực tiếp</small></span></a>
    <a href="${c.messenger}" rel="noopener" target="_blank">${icon.chat}<span><b>Messenger</b><small>Fanpage ${esc(site.brand)}</small></span></a>
    <p>${icon.pin} ${esc(site.address.full)}</p>
    <p>Nhận phòng ${site.checkIn} · Trả phòng ${site.checkOut}</p>
  </div>
  ${mapEmbed(site, ctx)}
</section>`;
  return {
    title: "Liên hệ đặt phòng",
    description: `Liên hệ đặt căn hộ ${site.name}: Zalo ${c.zaloDisplay}, hotline ${c.hotlineDisplay}, Messenger. ${site.address.full}.`,
    body,
    ogImage: ctx.ogImage(site.heroImage),
    jsonLd: [ld.crumbs(ctx, [["Trang chủ", ""], ["Liên hệ", "lien-he/"]])],
  };
}

export function notFound(ctx) {
  return {
    title: "Không tìm thấy trang",
    description: "Trang bạn tìm không tồn tại.",
    noindex: true,
    body: `<section class="wrap page-head pb"><h1>Không tìm thấy trang</h1><p class="lead">Trang này không tồn tại hoặc đã được chuyển.</p><a class="btn btn-big" href="${ctx.link("")}">Về trang chủ</a></section>`,
  };
}
