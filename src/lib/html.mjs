// Hàm tiện ích dựng HTML: escape văn bản, thẻ ảnh responsive, định dạng ngày.

export const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** Ngữ cảnh đường dẫn của một trang: tính đường dẫn tương đối về gốc site. */
export function makeCtx({ site, manifest, page, preview }) {
  const depth = page ? page.split("/").filter(Boolean).length : 0;
  const root = "../".repeat(depth);
  // Bản xem thử (artifact) không tự mở index.html trong thư mục, nên thêm vào.
  const link = (p = "") => {
    const [path, hash] = p.split("#");
    let url = root + path;
    if (preview && (path === "" || path.endsWith("/"))) url += "index.html";
    if (!url) url = "./";
    return hash ? `${url}#${hash}` : url;
  };
  const asset = (p) => root + p;
  const abs = (p = "") => (site.baseUrl ? site.baseUrl.replace(/\/$/, "") + "/" + p : "");

  /** Ảnh responsive webp 800/1600 có width/height để tránh giật bố cục. */
  const img = (key, alt, { sizes = "100vw", eager = false, cls = "" } = {}) => {
    const dim = manifest[key] || { w: 1600, h: 1067 };
    const h = Math.round((dim.h * 1600) / dim.w);
    const base = asset(`img/${key}`);
    return `<img src="${base}-800.webp" srcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" sizes="${sizes}" width="1600" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ""}>`;
  };
  const ogImage = (key) => abs(`img/${key}-1200.jpg`);
  return { site, page, root, link, asset, abs, img, ogImage, preview };
}

export function viDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}/${m}/${y}`;
}
