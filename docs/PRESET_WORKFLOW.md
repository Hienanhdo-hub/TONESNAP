# ToneSnap — Thư viện công thức V0.2

18 máy × 10 phong cách = 180 bộ thiết lập khởi điểm. Bốn tone mới mở rộng lựa chọn sáng tạo độc lập, chưa được hiệu chuẩn, không được tuyên bố là công thức đã đo từ một tệp ảnh nào. Tất cả swatch là màu minh họa gốc của ToneSnap, không dùng ảnh người khác.

Luồng không có ảnh: tab Công thức → chọn máy → tìm tên hoặc lọc nhóm tone → xem thông số theo model, sao chép/tải JSON → mở hướng dẫn, chụp thử. Không có histogram giả và không ghi lịch sử phân tích nếu chưa tải ảnh. Lựa chọn thư viện lưu riêng ở trình duyệt; khi reload, phục hồi máy và tone.

## Thêm ảnh mẫu thật sau này
1. Người cung cấp ảnh cần có quyền sử dụng và nếu có người trong ảnh cần kiểm tra phạm vi chia sẻ. Repo GitHub hiện public: không đẩy ảnh riêng tư hoặc có metadata nhạy cảm lên repo; chỉ đưa ảnh đã được cho phép vào bản công khai.
2. Tách dữ liệu ảnh mẫu khỏi camera/recipes. Tối thiểu: sample_id, profile_id, camera_id, lens, source_kind (reference hoặc verified_camera_jpeg), consent_scope, approved asset path, observed palette và notes. Nếu ảnh chỉ là reference, không gọi là JPEG do máy đó chụp.
3. Dùng chức năng phân tích để quan sát màu; tạo điểm khởi đầu, chụp tại nguồn sáng tương tự, kiểm histogram/da/vùng trắng, tinh chỉnh từng tham số. Ghi model, firmware, lens, điều kiện ánh sáng, recipe, file JPEG gốc nếu được phép. Chỉ sau thử thực tế mới ghi trạng thái verified.
4. Để ảnh minh họa đơn thuần, ghi example_status=illustration; không thay bằng ảnh người dùng nếu chưa có quyền chia sẻ. Sau này có thể thêm file examples.json riêng, không thay lịch sử cục bộ.
5. Data model mới: thêm cameras.json, profile (nếu cần) và seed recipes.json theo ID, chạy python data/sync_catalog.py, node tests/unit.cjs, validate JSON schemas. Không giả định camera khác đời có cùng menu.

## Phân biệt hệ màu
Film Simulation (Fuji) H/S tăng làm sắc độ cứng hơn; Sony Creative Look Highlights/Shadows tăng làm sáng hơn. Sony Creative Style đời trước không có Fade/H/S độc lập. Canon Picture Style không có Film Simulation. Nikon Quick sharp điều chỉnh nhóm sharpen, không ghi đè thêm các trường thuộc nhóm. 
