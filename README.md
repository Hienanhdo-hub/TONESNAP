# ToneSnap · V0.1

Ứng dụng web tiếng Việt chuyển ảnh mẫu thành công thức màu khởi điểm trên máy ảnh. Không yêu cầu đăng nhập, API key, server, npm, hay build frontend. Ảnh gốc không rời thiết bị.

## Chạy ngay
- Mở index.html trong trình duyệt hiện đại; hoặc tại thư mục này chạy **python -m http.server 8000** rồi mở **http://localhost:8000**.
- Thử một ảnh minh họa có sẵn hoặc ảnh JPG/PNG/WEBP của bạn.
- Chọn model chính xác, lens tùy chọn. Có thể đổi máy/hãng/tone ngay lập tức.
- Nếu chưa có máy, chọn kiểu thân máy để xem 3 gợi ý tính năng/lens. Không có giá trực tiếp.
- Chép công thức hoặc xuất JSON; dữ liệu lịch sử được giữ ở trình duyệt này tối đa 12 lần. Tắt lưu ảnh thu nhỏ nếu không muốn giữ ảnh; xóa từng lần hoặc xóa tất cả trong tab Lịch sử.

## GitHub Pages (miễn phí với repo public)
1. Repo mới riêng dành cho ToneSnap, **không đưa ảnh cá nhân, API key hay dữ liệu trình duyệt vào code**. Chỉ đẩy các file dự án này.
2. Đẩy lên nhánh main; file index.html nằm tại root.
3. Settings → Pages → Source: Deploy from a branch → main / (root) → Save.
4. Chờ Pages status thành công, mở URL do GitHub hiển thị (thường là https://hienanhdo-hub.github.io/tonesnap/ nhưng chỉ dùng khi đã deploy).
5. URL công khai và mã frontend có thể được đọc/copy; nếu nâng cấp thương mại, chuyển phần xử lý giá trị sang backend, không đẩy secret lên Pages.

## Kiến trúc
- index.html, style.css, app.js: static frontend.
- engine.js: phân tích thật từ ảnh mẫu thu nhỏ, bảng màu clustering, histogram, độ sáng, bão hòa, tương phản phân vị và mức ấm/lạnh quan sát; phân loại tone theo quy tắc, sinh recipe có kiểm tra giới hạn model.
- data/cameras.json: 4 model, cấu trúc sensor/processor/loại máy/hệ màu/lens/cài đặt/nguồn chính thức.
- data/recipes.json: 6 profiles → 24 recipe gốc khởi điểm theo từng model.
- data/catalog.js: bundle đồng bộ JSON để cả file:// cũng hoạt động, không phụ thuộc fetch.
- data/*.schema.json: schema version 1 để validate và mở rộng. **python data/sync_catalog.py** sau khi sửa JSON. data/build.py chỉ dùng để tạo lại seed gốc, không ghi đè dữ liệu tùy chỉnh một cách vô ý.
- tests/unit.cjs: kiểm tra engine, recipe compatibility, dữ liệu, trường hợp malformed, filter/recommendation. 
- docs/VISION_API.md: JSON contract và tích hợp Vision giai đoạn sau.
- docs/PRODUCT.md: hướng MVP và các quyết định sản phẩm.

## Dữ liệu và camera
Fujifilm X-S10 / X-T30 II: Film Simulation, Auto WB + R/B shift, Tone Curve Highlight/Shadow, Color, Sharpness, NR, Clarity, Grain, DR, Color Chrome; D Range Priority Off. Hai model cùng X-Trans 4 / X-Processor 4; không giả định thông số khác nhau gây màu khác một cách đã hiệu chuẩn.
Sony ZV-E10 (phiên bản đầu): Creative Style, không phải Creative Look. PP & Picture Effect Off để Creative Style hoạt động; WB fine adjustment A/B và G/M; Contrast, Saturation, Sharpness. Picture Profile được dữ liệu ghi nhận nhưng không dùng cho công thức foto JPEG hiện tại.
Canon PowerShot G7 X Mark II: Picture Style (khác My Colors trên một số đời cũ), WB Correction, Contrast/Saturation/Color tone, Sharpness Strength; giữ Fineness & Threshold mặc định. Mono không có saturation/color tone. Highlight Tone Priority D+ yêu cầu ALO Disable và chọn ISO phù hợp. Nguồn trong từng camera JSON và trang catalog.
Không thể đo chính xác màu cảm biến, WB gốc, filter, nguồn sáng, phần mềm hậu kỳ hay preset chỉ từ ảnh đã xử lý. Không gọi ước tính là AI, không hứa tái tạo 100%. Cần chụp thử cùng điều kiện ánh sáng rồi chỉnh từng nấc. Model không có tính năng nào thì recipe không sinh thông số đó. Lens tùy chọn là bối cảnh, chưa có hiệu chuẩn lens riêng.

## Quyền riêng tư
Không analytics, không SDK ngoài; không có request tải ảnh đi. Pixel được phân tích trong Canvas. Chỉ lưu số liệu, lựa chọn, thời gian, tên ảnh và ảnh thu nhỏ JPEG tùy chọn (tối đa 280 px) trong localStorage key tonesnap.anonymous_sessions.v1. Dữ liệu không đồng bộ thiết bị, có thể mất nếu trình duyệt xóa storage; người dùng có thể xóa lịch sử. JSON export không chứa ảnh gốc hoặc thumbnail.

## Kiểm thử
node tests/unit.cjs
python data/sync_catalog.py
node --check engine.js
node --check app.js
Xem docs/TESTING.md ghi rõ kiểm thử thật sự đã chạy. 
