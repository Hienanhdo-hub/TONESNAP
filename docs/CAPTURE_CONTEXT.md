# V0.3 — Capture context / Bối cảnh chụp
## Luồng / workflow
1. Tải JPG/PNG/WEBP hoặc thử ảnh minh họa; phân tích pixel chạy cục bộ.
2. Chọn máy và lens. Khu vực **Bối cảnh chụp** chia hai phần: dữ liệu ảnh tham khảo (EXIF, thông tin tự khai) và điều kiện bạn muốn chụp (chủ thể, ánh sáng, hướng sáng, flash, xóa phông, chuyển động, tiêu cự và khẩu tối đa tại tiêu cự).
3. Công thức màu theo model và kế hoạch chụp là hai đầu ra riêng. Ánh sáng đích điều chỉnh WB/highlight trong giới hạn catalog khi phù hợp. Kế hoạch đề xuất khẩu, khoảng tốc độ/ISO, ánh sáng và flash, bố trí lens/nền, hậu kỳ và cảnh báo. Các giá trị là mục tiêu thử nghiệm; đồng hồ đo sáng/histogram và điều kiện thật quyết định kết quả.
4. Sáu nghiên cứu tình huống chỉ dùng bảng màu minh họa gốc, mô tả chất ảnh và hai công thức chữ từ ảnh ví dụ do người dùng đưa. Không có ảnh ví dụ của người khác trong repository hay deployment. Hai recipe Classic Chrome giữ nguyên thông số ghi trên ví dụ, nhưng thiếu Kelvin, khẩu, model; chúng không được áp nguyên xi.
5. Chọn VI/EN ở đầu trang. Lựa chọn ngôn ngữ lưu cục bộ. JSON giữ key và giá trị menu máy chuẩn; phần shooting plan/ghi chú hiển thị ngôn ngữ đang chọn. History V0.1/V0.2 vẫn đọc được; context là trường tùy chọn trong schema v1.

## Privacy and evidence
The JPEG reader inspects at most the first 1 MiB; it reads only whitelisted technical tags (camera/lens, aperture, focal length, ISO, shutter, flash-fired bit, EV, software-tag presence). It ignores GPS, serials, thumbnails, owner identification, maker notes. Missing or malformed fields return unknown. PNG/WebP pixel analysis remains supported, but metadata is not decoded from those containers. EXIF can be changed or stripped; software-tag presence does not prove editing. User-stated reference flash and EXIF flash remain separate; manual statement has precedence for an auto suggestion and mismatch is surfaced. No image is sent to any API or CDN.

A reference image does not uniquely determine scene lighting, camera setup, focal length, depth of field, or editing. A lens' widest available aperture depends on zoom position. A shutter target is not a guaranteed exposure; metering, ND or moving the light may be needed. Flash follows body/actual flash limitations; X-S10 normal sync is 1/180 s or slower, HSS only with compatible equipment. The historical 1/800 example is explicitly flagged, never used as X-S10 universal value.

## Technical references
- CIPA Exif 3.0 overview: https://www.cipa.jp/std/documents/e/Exif3.0-Overview_E.pdf
- CIPA Exif 2.3 tag standard: https://www.cipa.jp/std/documents/e/DC-008-2012_E.pdf
- Fujifilm X-S10 flash: https://fujifilm-dsc.com/en-int/manual/x-s10/taking_photo/flash/index.html and https://fujifilm-dsc.com/en/manual/x-s10/peripherals_and_options/external_flash_units/
- Nikon aperture / DOF: https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/what-is-aperture
- Sony portrait lighting / depth: https://www.sony.com/electronics/support/articles/00206555
- Canon G7X II/III lens and ISO: https://www.usa.canon.com/support/p/powershot-g7-x-mark-ii ; https://www.usa.canon.com/support/p/powershot-g7-x-mark-iii
- Fujifilm X-M5 native ISO: https://app.fujifilm-dsc.com/en/manual/x-m5/taking_photo/iso/
- Catalog's existing per-model official manual URLs remain in data/cameras.json.
- Evaluated https://github.com/MikeKovarik/exifr (MIT, multi-format); no dependency added because the current need fits a small bounded allowlist reader. Consider vendoring a vetted pinned release when widening format support; do not import remote scripts at runtime.

## Verification
Run `node tests/unit.cjs` and `node tests/context.cjs`. No real camera test or color-calibrated comparison was performed.
