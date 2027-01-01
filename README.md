# ToneSnap · V0.2

Ứng dụng web tiếng Việt chuyển ảnh mẫu thành công thức màu khởi điểm trên máy ảnh. Không yêu cầu đăng nhập, API key, server, npm, hay build frontend. Ảnh gốc không rời thiết bị.

## Chạy ngay
- Mở index.html trong trình duyệt hiện đại; hoặc tại thư mục này chạy **python -m http.server 8000** rồi mở **http://localhost:8000**.
- Thử một ảnh minh họa có sẵn hoặc ảnh JPG/PNG/WEBP của bạn.
- Chọn model chính xác, lens tùy chọn. Có thể đổi máy/hãng/tone ngay lập tức.
- Nếu chưa có máy, chọn kiểu thân máy để xem 3 gợi ý tính năng/lens. Không có giá trực tiếp.
- Hoặc mở tab **Công thức**: không cần tải ảnh, chọn model → tone mẫu → sao chép/xuất JSON. Có 10 tone, 180 cấu hình máy × tone. Các bảng màu minh họa không phải ảnh chụp đã kiểm nghiệm. Chép công thức hoặc xuất JSON; dữ liệu lịch sử được giữ ở trình duyệt này tối đa 12 lần. Tắt lưu ảnh thu nhỏ nếu không muốn giữ ảnh; xóa từng lần hoặc xóa tất cả trong tab Lịch sử.

## GitHub Pages (miễn phí với repo public)
1. Repo mới riêng dành cho ToneSnap, **không đưa ảnh cá nhân, API key hay dữ liệu trình duyệt vào code**. Chỉ đẩy các file dự án này.
2. Đẩy lên nhánh main; file index.html nằm tại root.
3. Settings → Pages → Source: Deploy from a branch → main / (root) → Save.
4. Chờ Pages status thành công, mở URL do GitHub hiển thị (thường là https://hienanhdo-hub.github.io/TONESNAP/ nhưng chỉ dùng khi đã deploy).
5. URL công khai và mã frontend có thể được đọc/copy; nếu nâng cấp thương mại, chuyển phần xử lý giá trị sang backend, không đẩy secret lên Pages.

## Kiến trúc
- index.html, style.css, app.js: static frontend.
- engine.js: phân tích thật từ ảnh mẫu thu nhỏ, bảng màu clustering, histogram, độ sáng, bão hòa, tương phản phân vị và mức ấm/lạnh quan sát; phân loại tone theo quy tắc, sinh recipe có kiểm tra giới hạn model.
- data/cameras.json: 18 model, cấu trúc sensor/processor/loại máy/hệ màu/lens/cài đặt/nguồn chính thức.
- data/recipes.json: 10 profiles → 180 recipe gốc khởi điểm theo từng model.
- data/catalog.js: bundle đồng bộ JSON để cả file:// cũng hoạt động, không phụ thuộc fetch.
- data/*.schema.json: schema version 1 để validate và mở rộng. **python data/sync_catalog.py** sau khi sửa JSON. data/build.py và data/expand_catalog.py chỉ dùng để tái tạo seed gốc (chạy theo thứ tự), không ghi đè dữ liệu tùy chỉnh một cách vô ý.
- tests/unit.cjs: kiểm tra engine, recipe compatibility, dữ liệu, trường hợp malformed, filter/recommendation. 
- docs/VISION_API.md: JSON contract và tích hợp Vision giai đoạn sau.
- docs/PRODUCT.md: hướng MVP và các quyết định sản phẩm.

## Dữ liệu và camera
V0.2: 18 model đại diện nhiều phân khúc (không phải bảng xếp hạng bán chạy), được đối chiếu tài liệu model cụ thể:
- Fujifilm X-S10, X-T30 II, X100V, X100VI, X-T5, X-T50, X-M5: Film Simulation, WB Shift, Tone Curve H/S, Color, Sharpness, NR, Clarity, Grain, DR. Model X-Trans 4 dùng ngưỡng DR200/400 ISO 320/640; X100VI, X-T5, X-T50 dùng 250/500. X-T50/X-M5 có núm Film Simulation; đặt FS1/2/3 và gán mô phỏng cần thiết. Chọn JPEG (không HEIF nếu cần Clarity).
- Sony ZV-E10, α6000, α6400: Creative Style; α6000 không có tham số Picture Profile trong công thức. Sony α6700 và ZV-E10 II: Creative Look, Fade, Highlights/Shadows, Sharpness Range; PP Off. Các hãng/máy có mức chỉnh khác nhau không được gộp như nhau.
- Canon G7 X Mark II/III, EOS R50, EOS M50 Mark II: Picture Style, WB Correction, Contrast/Saturation/Color tone và Sharpness. HTP khác ký hiệu/ISO theo model; Monochrome bỏ saturation/color tone.
- Nikon Z fc, Z 30: Picture Control, Quick sharp, Contrast, Brightness, Saturation/Hue và WB Fine-tuning; không ghi đè nhóm sharpening sau Quick sharp. 
- Các ống kính gợi ý theo đúng loại ngàm; máy compact X100 và G7X có lens liền thân. Không tuyên bố công thức cùng hãng cho ra màu giống nhau giữa cảm biến khác thế hệ.
- Mỗi model có đường dẫn manual và nguồn thông số trong data/cameras.json; catalogue cũng hiển thị các nguồn đó.
Không thể đo chính xác màu cảm biến, WB gốc, filter, nguồn sáng, phần mềm hậu kỳ hay preset chỉ từ ảnh đã xử lý. Không gọi ước tính là AI, không hứa tái tạo 100%. Cần chụp thử cùng điều kiện ánh sáng rồi chỉnh từng nấc. Model không có tính năng nào thì recipe không sinh thông số đó. Lens tùy chọn là bối cảnh, chưa có hiệu chuẩn lens riêng.

## Công thức mẫu
10 tone: Film ấm, Moody trầm, Trong trẻo, Cổ điển dịu, Sắc màu rực, Đen trắng, Nắng chiều vàng, Flash retro 2000s, Hồng đào dịu, Rừng xanh matte. 
Chọn hãng/model, search tone hoặc lọc nhóm, sao chép/xuất JSON và mở hướng dẫn cài máy. Preset không yêu cầu ảnh; JSON xuất có analysis=null và recipe.method=curated-preset-v1. Lưu lựa chọn preset riêng trong localStorage tonesnap.preset_library.v1, không tạo lịch sử giả.
Ảnh minh họa hiển thị bảng màu gốc, không phải JPEG từ máy thật. Bốn tone mới là lựa chọn thủ công (auto_detect=false); bộ phân tích pixel giữ 6 nhóm gốc. Khi có ảnh mẫu được quyền sử dụng, kiểm nghiệm trên đúng máy/lens rồi gắn nhãn verified sample; không tự đưa ảnh cá nhân lên GitHub. Xem docs/PRESET_WORKFLOW.md.

## Quyền riêng tư
Không analytics, không SDK ngoài; không có request tải ảnh đi. Pixel được phân tích trong Canvas. Chỉ lưu số liệu, lựa chọn, thời gian, tên ảnh và ảnh thu nhỏ JPEG tùy chọn (tối đa 280 px) trong localStorage key tonesnap.anonymous_sessions.v1. Dữ liệu không đồng bộ thiết bị, có thể mất nếu trình duyệt xóa storage; người dùng có thể xóa lịch sử. JSON export không chứa ảnh gốc hoặc thumbnail.

## Kiểm thử
node tests/unit.cjs
python data/sync_catalog.py
node --check engine.js
node --check app.js
Xem docs/TESTING.md ghi rõ kiểm thử thật sự đã chạy. 

## V0.3: Capture conditions / Bối cảnh chụp
ToneSnap now includes local JPEG EXIF reading, a reference-evidence section and a separate target shoot questionnaire. Change lighting, flash, lens aperture, focal length, blur, subject motion and reference editing status; the resulting in-camera recipe and shooting plan react within model limits. Switch VI/EN at the top. Six illustrative reference studies use original palette swatches rather than third-party photos.

See [capture context documentation](docs/CAPTURE_CONTEXT.md), [context schema](data/capture-context.schema.json), and run `node tests/context.cjs`.

## V0.4: Color Workbench redesign
Original editorial photo workspace, dark/light themes, quick step navigation, collapsible capture context, keyboard-accessible recipe/shooting inspector, and visual mood previews (not camera output). VI/EN, 18 camera models, 180 model-specific presets, EXIF/context and local history remain available. See [design and OSS review](docs/DESIGN.md).
