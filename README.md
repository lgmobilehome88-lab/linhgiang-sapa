# Website Linh Giang Irista Hill Sapa

Website giới thiệu 4 căn hộ (501, 707, 708, 809) tại toà Irista Hill, Sa Pa, nhận đặt phòng trực tiếp qua Zalo, điện thoại, Messenger, và đăng bài cẩm nang du lịch Sa Pa.

Website là **trang tĩnh**: nhanh, an toàn, không cần máy chủ, đăng miễn phí trên GitHub Pages / Cloudflare Pages / Netlify, gắn được tên miền riêng.

## Cấu trúc thư mục

```
content/                 ← NỘI DUNG (chỉ cần sửa ở đây)
  site.json              thông tin chung: tên, địa chỉ, SĐT, Zalo, giờ nhận/trả, ưu điểm, đánh giá, hỏi đáp
  can-ho/501.json …      mỗi căn một tệp: tên, mô tả, số khách, tiện nghi, ảnh, link Airbnb/Booking/Agoda
  cam-nang/*.md          mỗi bài cẩm nang một tệp Markdown
photos-src/<thư mục>/    ảnh gốc (mỗi căn một thư mục, toa-nha/ là ảnh toà nhà)
static/                  CSS, JS, favicon và ảnh đã nén (img/, tạo bằng lệnh images)
src/lib/                 hàm dùng chung (escape HTML, ảnh responsive, đọc Markdown)
src/templates/           giao diện: layout.mjs (khung trang), pages.mjs (từng loại trang), schema.mjs (SEO)
scripts/build.mjs        dựng website ra dist/
scripts/optimize-images.py  nén ảnh WebP 800/1600 px + JPG chia sẻ
.github/workflows/deploy.yml  tự đăng lên GitHub Pages khi có thay đổi
```

## Lệnh

| Việc | Lệnh |
|---|---|
| Nén ảnh sau khi thêm/đổi ảnh trong `photos-src/` | `npm run images` (cần `pip install pillow`) |
| Dựng website ra `dist/` | `npm run build` |
| Xem trên máy tại http://localhost:8080 | `npm run serve` |

Không cần cài thư viện Node nào. Lệnh build tự kiểm tra lỗi (thiếu ảnh, thiếu tiêu đề…) và dừng nếu có lỗi.

## Quy trình cập nhật thường gặp

**Đăng bài cẩm nang mới**
1. Tạo tệp `content/cam-nang/ten-bai-khong-dau.md` (tên tệp chính là đường link bài).
2. Đầu tệp ghi:
   ```
   ---
   title: Tiêu đề bài (khoảng 50–65 ký tự cho đẹp trên Google)
   description: Mô tả ngắn 120–160 ký tự, hiện dưới tiêu đề trên Google
   date: 2027-01-05
   image: toa-nha/01-bien-may
   tags: Lễ hội, Tin hot
   ---
   ```
3. Viết nội dung bằng Markdown: `## Tiêu đề mục`, `- gạch đầu dòng`, `**chữ đậm**`, `[chữ](link)`.
4. Bài có `date` ở tương lai sẽ tự đăng đúng ngày (website tự dựng lại lúc 0:05 mỗi đêm). Thêm `draft: true` để giữ bản nháp.

**Đổi thông tin căn hộ**: sửa `content/can-ho/<số căn>.json`. Thêm link Booking/Agoda vào `channels` thì nút đặt tương ứng tự hiện.

**Đổi ảnh**: bỏ ảnh vào `photos-src/<số căn>/` (đặt tên 01.jpg, 02.jpg… theo thứ tự muốn hiện), chạy `npm run images`, rồi thêm vào mục `photos` trong tệp căn hộ kèm mô tả `alt` (mô tả ảnh giúp lên Google Hình ảnh).

**Đổi số điện thoại, Zalo, giờ nhận/trả phòng**: sửa `content/site.json`, mọi trang tự cập nhật.

## Nguyên tắc nội dung

- Không ghi giá phòng cụ thể trên web; mời khách nhắn để báo giá.
- Không nhắc ưu đãi trà nóng, gọi xe, đặt vé cáp treo (đã bỏ từ 16/12/2026).
- Nhận phòng 13:00, trả phòng 11:00.
- Đánh giá chỉ trích từ khách thật trên Airbnb, không tự viết.

## SEO đã làm sẵn

- Tiêu đề, mô tả, thẻ chia sẻ Facebook/Zalo (Open Graph) riêng cho từng trang.
- Dữ liệu có cấu trúc schema.org: `LodgingBusiness`, `Apartment`, `Article`, `FAQPage`, `BreadcrumbList`.
- `sitemap.xml`, `robots.txt`, thẻ canonical (tự tạo khi có `baseUrl`).
- Ảnh WebP có kích thước sẵn, tải lười, chữ tiếng Việt chuẩn, giao diện ưu tiên điện thoại.

## Đăng website

1. Tạo kho GitHub, đẩy code lên nhánh `main`.
2. Vào Settings → Pages → Source: **GitHub Actions**. Website tự dựng và đăng sau mỗi lần đẩy code.
3. Gắn tên miền riêng (khi đã mua): Settings → Pages → Custom domain, thêm bản ghi DNS theo hướng dẫn của GitHub, rồi đặt `"baseUrl": "https://ten-mien-cua-ban.vn"` trong `content/site.json`.
4. Khai báo website với Google Search Console và gửi `sitemap.xml`; gắn link website vào hồ sơ Google Maps và fanpage.
