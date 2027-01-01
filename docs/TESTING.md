# Kiểm thử
- Node: 768 tổ hợp dữ liệu ảnh × model × profile; 24 seed recipe hợp lệ; camera search, xếp hạng, dữ liệu lỗi, grayscale/transparency và giới hạn hãng: PASS.
- JS syntax app.js, engine.js và catalog.js: PASS.
- JSON parse và cấu trúc catalog: PASS.
- Browser: môi trường local không có Chromium binary, tải Playwright bị HTTP 403. Bản preview riêng dự kiến dùng để thử entry point; kiểm chứng browser sẽ được báo riêng, chưa khẳng định test điện thoại thật.
- Không model Vision thực, không chụp thử trên máy ảnh thật; recipe là điểm khởi đầu.
