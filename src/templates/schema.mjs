// Dữ liệu có cấu trúc (schema.org JSON-LD) giúp Google hiểu website là nơi lưu trú.
// Không đưa giá và điểm đánh giá vào schema (Google không hiển thị đánh giá tự đăng).

const address = (site) => ({
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  addressCountry: site.address.country,
});

const amenity = (name) => ({ "@type": "LocationFeatureSpecification", name, value: true });

export function lodging(ctx, units) {
  const { site, abs, ogImage } = ctx;
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": abs("#lodging") || undefined,
    name: site.name,
    alternateName: site.brand,
    description: site.description,
    url: abs("") || undefined,
    image: [ogImage(site.heroImage), ...units.map((u) => ogImage(u.photos[0].img))].filter(Boolean),
    telephone: "+84" + site.contact.hotline.slice(1),
    address: address(site),
    checkinTime: site.checkIn,
    checkoutTime: site.checkOut,
    numberOfRooms: units.length,
    amenityFeature: ["Bếp riêng", "Máy giặt", "Wi-Fi miễn phí", "Đỗ xe miễn phí", "Thang máy", "Tự nhận phòng"].map(amenity),
    sameAs: site.social.map((s) => s.url),
  };
}

export function apartment(ctx, u) {
  const { site, abs, ogImage } = ctx;
  return {
    "@context": "https://schema.org",
    "@type": "Apartment",
    name: `${u.name} – ${site.name}`,
    description: u.description.join(" "),
    url: abs(`can-ho/${u.id}/`) || undefined,
    image: u.photos.slice(0, 5).map((p) => ogImage(p.img)).filter(Boolean),
    numberOfRooms: u.bedrooms + 1,
    numberOfBedrooms: u.bedrooms,
    numberOfBathroomsTotal: u.bathrooms,
    occupancy: { "@type": "QuantitativeValue", maxValue: u.guests },
    amenityFeature: u.amenities.map(amenity),
    address: address(site),
    containedInPlace: abs("#lodging") ? { "@id": abs("#lodging") } : { "@type": "LodgingBusiness", name: site.name },
  };
}

export function article(ctx, p) {
  const { site, abs, ogImage } = ctx;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.updated || p.date,
    image: ogImage(p.image) || undefined,
    url: abs(`cam-nang/${p.slug}/`) || undefined,
    author: { "@type": "Organization", name: site.brand },
    publisher: { "@type": "Organization", name: site.brand },
    inLanguage: "vi",
  };
}

export function faq(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function website(ctx) {
  return { "@context": "https://schema.org", "@type": "WebSite", name: ctx.site.name, url: ctx.abs("") || undefined, inLanguage: "vi" };
}

export function crumbs(ctx, list) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: ctx.abs(path) || undefined })),
  };
}
