# Kiểm thử V0.2
- Node: 6.480 tổ hợp dữ liệu ảnh × model × profile; 180 công thức mẫu độc lập; camera search, xếp hạng theo loại máy, dữ liệu lỗi, grayscale/transparency và giới hạn hãng: PASS.
- JS syntax app.js, engine.js và catalog.js: PASS.
- JSON parse và schema catalog: PASS.
- Chrome qua entry point preview: thư viện 10 tone không cần ảnh; Sony α6700 Creative Look/PP Off; Nikon Z fc monochrome không saturation; X100VI DR200 ngưỡng ISO250; tìm không dấu; reload giữ camera/tone; lọc Canon compact và alias G7XIII; Studio ảnh minh họa ZV-E10 II Creative Look; gợi ý 3 compact đúng loại: PASS. Chưa kiểm thử upload ảnh thật hoặc máy iPhone vật lý ở bản này.
- Không model Vision thực, không chụp thử trên máy ảnh thật. Mọi recipe là điểm khởi đầu; bảng màu trong thư viện là minh họa.

# V0.3
- Existing 6,480 analysis/model/tone cases and 180 preset checks: PASS.
- 2,880 localized context plans and validated settings; synthetic JPEG EXIF LE/BE, truncation and private-tag omission; flash sync limits, lens bounds, context WB and English search: PASS.
- Managed Chrome preview: X-S10 portrait + 18–55 zoom, direct backlight, flash on/off; WB Auto vs Daylight; sync warning; six reference studies with exact incomplete flash-on example; open preset without image; VI→EN→VI, EN search, reload retention, history, desktop width 1363px no overflow: PASS. No app console exceptions observed (browser extension reported its own log errors).
- Actual camera colors, physical phone and browser-upload EXIF path not verified in this run; EXIF reader exercised on synthetic bytes. No public/private user photos bundled.
