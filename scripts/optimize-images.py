#!/usr/bin/env python3
"""Tối ưu ảnh cho website.

Đọc ảnh gốc trong photos-src/<thư mục>/*.jpg|jpeg|png và tạo:
  static/img/<thư mục>/<tên>-800.webp   (ảnh nhỏ cho điện thoại, thẻ danh sách)
  static/img/<thư mục>/<tên>-1600.webp  (ảnh lớn cho màn hình rộng)
  static/img/<thư mục>/<tên>-1200.jpg   (ảnh chia sẻ Facebook/Zalo)
và ghi kích thước vào static/img/manifest.json để trang web đặt width/height
(tránh giật bố cục, tốt cho điểm Google PageSpeed).

Chạy:  python3 scripts/optimize-images.py
Cần:   pip install pillow
"""
import json
import pathlib
import sys

from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "photos-src"
OUT = ROOT / "static" / "img"
WIDTHS = (800, 1600)
EXTS = {".jpg", ".jpeg", ".png", ".webp"}


def resize(im, w):
    if im.width <= w:
        return im.copy()
    h = round(im.height * w / im.width)
    return im.resize((w, h), Image.LANCZOS)


def main():
    if not SRC.is_dir():
        sys.exit(f"Không thấy thư mục ảnh gốc: {SRC}")
    manifest = {}
    for folder in sorted(p for p in SRC.iterdir() if p.is_dir()):
        files = sorted(f for f in folder.iterdir() if f.suffix.lower() in EXTS)
        dest = OUT / folder.name
        dest.mkdir(parents=True, exist_ok=True)
        for f in files:
            im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
            key = f"{folder.name}/{f.stem}"
            manifest[key] = {"w": im.width, "h": im.height}
            for w in WIDTHS:
                resize(im, w).save(dest / f"{f.stem}-{w}.webp", "WEBP", quality=80, method=6)
            resize(im, 1200).save(dest / f"{f.stem}-1200.jpg", "JPEG", quality=82, optimize=True, progressive=True)
            print("✓", key)
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=1, ensure_ascii=False), encoding="utf-8")
    print(f"Xong {len(manifest)} ảnh → {OUT}")


if __name__ == "__main__":
    main()
