/* ToneSnap bilingual UI, explicit translations. Canonical data stays Vietnamese. */
(function (g) {
"use strict";
const dictionary = new Map();
function add(entries){
  if(typeof entries==="string"){
    for(const line of entries.trim().split("\n")){
      const i=line.indexOf("|"); if(i>0)dictionary.set(line.slice(0,i),line.slice(i+1));
    }
  } else for(const [key,val] of Object.entries(entries||{}))dictionary.set(key,val);
}
add(`
ToneSnap — Bắt màu ảnh, chụp theo cách của bạn|ToneSnap — Find a tone, shoot your own way
Phân tích màu ảnh mẫu và tạo công thức màu tương ứng theo máy ảnh của bạn.|Analyze reference colors and create a recipe for your camera.
Đến nội dung|Skip to content
Điều hướng|Navigation
Studio màu|Color Studio
Công thức|Recipes
Lịch sử|History
Máy ảnh|Camera
BẮT MÀU THEO CẢM HỨNG|INSPIRED BY COLOR
Thấy màu đẹp?|See a tone you love?
Chụp lại màu ấy.|Make it your own.
Một ảnh mẫu, một chiếc máy ảnh, một công thức để bắt đầu.|One reference, one camera, one recipe to get started.
Ảnh mẫu|Reference
Ảnh truyền cảm hứng|Reference inspiration
Chọn một ảnh bạn muốn tái tạo tông màu.|Choose a photo whose colors you want to recreate.
Xóa ảnh đang chọn|Remove selected photo
Xóa ảnh|Remove photo
Thả ảnh vào đây|Drop your photo here
hoặc chọn ảnh từ thư viện|or choose from your library
JPG / PNG / WEBP · tối đa 25 MB|JPG / PNG / WEBP · up to 25 MB
Ảnh mẫu đang phân tích|Reference photo being analyzed
Đổi ảnh|Change photo
Chưa có ảnh?|No photo yet?
Thử ảnh minh họa|Try a demo image
Mở thư viện công thức (không cần ảnh)|Browse recipes (no photo needed)
Ảnh không rời khỏi thiết bị.|Photos stay on your device.
Chỉ phân tích pixel ngay trong trình duyệt. Có thể tắt lưu ảnh thu nhỏ trong lịch sử.|Pixel analysis runs in your browser. Thumbnail history is optional.
Chiếc máy của bạn|Your camera
Đổi máy để nhận công thức phù hợp từng hãng.|Switch cameras to get brand-specific settings.
Tình trạng máy ảnh|Camera ownership
Tôi có máy ảnh|I have a camera
Tạo công thức|Create a recipe
Tôi chưa có máy|I don't have a camera
Gợi ý thiết bị|Suggest equipment
Tìm máy ảnh|Find a camera
VD: Fujifilm X-S10|E.g. Fujifilm X-S10
Lọc hãng|Filter brands
Máy ảnh khả dụng|Supported cameras
Ống kính|Lens
(không bắt buộc)|(optional)
Ưu tiên của bạn|Your priorities
Tất cả · khám phá|All · explore
Mirrorless · thay ống kính|Mirrorless · interchangeable lens
Compact · bỏ túi|Compact · pocketable
Chọn bằng khả năng màu, không chỉ tên hãng.|Choose by color capabilities, not simply the brand.
Gợi ý 2–3 máy trong danh mục mẫu dựa vào điều khiển JPEG, nhu cầu thân máy và ống kính; không xếp hạng theo giá hoặc đo màu cảm biến.|Get 2–3 suggestions based on JPEG controls, body type and lens needs; not ranked by price or measured sensor color.
Danh mục hỗ trợ|Catalog covers
model được đối chiếu tài liệu hãng. Không chọn nhầm phiên bản đời khác.|models checked against manufacturers' manuals. Choose the exact generation.
Bản đồ màu|Color map
Những màu và sắc độ quan sát được trong ảnh.|The observed colors and tonal values in your photo.
CHỜ ẢNH|AWAITING PHOTO
Màu sắc đang chờ được khám phá.|A world of color awaits.
Chọn ảnh ở bước 01 để xem bảng màu, histogram và nhận diện phong cách.|Choose a photo in step 01 to view its palette, histogram and estimated style.
TONE ƯỚC TÍNH|ESTIMATED TONE
Độ sáng|Brightness
Bão hòa màu|Saturation
Tương phản|Contrast
Sắc ấm/lạnh|Warmth
HISTOGRAM · ĐỘ SÁNG|HISTOGRAM · LUMINANCE
Histogram độ sáng|Luminance histogram
Phong cách muốn hướng tới|Desired style
(tùy chọn)|(optional)
Theo ảnh mẫu (tự động)|Match reference (automatic)
Công thức trên máy|In-camera recipe
Nhập các thông số gợi ý trực tiếp vào menu máy.|Enter the suggested settings directly in your camera menus.
Công thức sẽ hiện ở đây.|Your recipe will appear here.
Chọn ảnh mẫu. Nếu chưa có máy, ToneSnap sẽ gợi ý thiết bị phù hợp thay vì thông số.|Choose a reference. If you don't have a camera, ToneSnap will suggest equipment instead.
Công thức khởi điểm dựa vào màu quan sát, không phải preset chính xác của ảnh gốc.|A starting recipe based on observed colors, not the exact preset of the original.
Sao chép công thức|Copy recipe
Tải JSON|Download JSON
Cài trên máy thế nào?|How to set up your camera
Đây là gợi ý theo tính năng chỉnh màu, không phải độ trùng màu đã đo, và không có báo giá trực tiếp.|Suggestions reflect available color controls, not measured color accuracy or live prices.
Ghi nhớ lần phân tích này trong trình duyệt.|Keep this analysis in your browser.
Lưu ảnh thu nhỏ|Save thumbnails
THƯ VIỆN TONE|TONE LIBRARY
Chọn một|Choose a
màu yêu thích.|color to love.
Không cần ảnh tham chiếu. Chọn máy và một phong cách, rồi áp dụng công thức mẫu trên máy.|No reference needed. Choose a camera and a style, then apply the sample recipe.
Chọn chiếc máy|Choose a camera
Mỗi model sử dụng đúng bộ setting của hãng.|Each model uses its own brand-specific controls.
Khám phá tone màu|Explore color tones
10 phong cách gốc, tìm theo tên hoặc nhóm màu.|10 original styles; search by name or color group.
Tìm công thức|Find a recipe
VD: film, hồng đào, nắng chiều…|E.g. film, peach, golden hour…
Nhóm phong cách|Style group
Màu minh họa, chưa phải ảnh chụp thật.|Illustrative colors, not camera photographs.
Các bảng màu do ToneSnap tạo. Ảnh thực nghiệm sẽ được thêm khi có ảnh và máy kiểm chứng.|Palettes are created by ToneSnap. Real-world samples will be added after camera testing.
Công thức mẫu|Sample recipe
Nhập trực tiếp theo menu máy, chụp thử rồi tinh chỉnh.|Enter the settings, take a test photo and fine-tune.
Bảng màu minh họa · không phải kết quả đã đo.|Illustrative palette · not a measured result.
Đây là công thức khởi điểm độc lập do ToneSnap xây dựng, chưa kiểm nghiệm trực tiếp trên máy ảnh. Màu thực phụ thuộc ánh sáng, lens và phơi sáng.|An independent starting recipe by ToneSnap, not yet verified on a real camera. Results depend on lighting, lens and exposure.
Tải JSON công thức mẫu|Download sample recipe JSON
Cách cài & chụp thử|Setup and test shot
SỔ TAY CÁ NHÂN|PERSONAL NOTEBOOK
màu.|of color.
Mở lại công thức, đổi máy bất kỳ lúc nào. Dữ liệu chỉ ở trình duyệt này.|Reopen recipes and switch cameras anytime. Data stays in this browser.
Xóa tất cả|Clear all
Tối đa 12 lần, lưu ảnh thu nhỏ tùy chọn. Không có tài khoản hoặc đồng bộ đám mây.|Up to 12 analyses, with optional thumbnails. No accounts or cloud sync.
DANH MỤC MODEL|CAMERA CATALOG
Hiểu từng|Get to know
chiếc máy.|each camera.
Không dùng chung setting cho mọi hãng. Khả năng điều chỉnh được đối chiếu theo tài liệu chính thức.|Settings differ by brand. Supported controls are checked against official manuals.
Tìm trong danh mục máy ảnh|Search the camera catalog
Tìm model, ví dụ X100VI, R50…|Search model, e.g. X100VI, R50…
Lọc loại máy|Filter camera type
Tất cả loại máy|All camera types
Phần mềm độc lập, không liên kết chính thức với Fujifilm, Sony, Canon hoặc Nikon.|Independent software, not affiliated with Fujifilm, Sony, Canon or Nikon.
· Công cụ thử nghiệm màu ảnh.|· Experimental color tool.
Điều hướng điện thoại|Mobile navigation
Chưa chọn|Not selected
Không thể đọc bản lưu; vẫn có thể sử dụng trong phiên này.|Could not read saved data; you can still use this session.
Bộ nhớ trình duyệt bị chặn/đầy. Dữ liệu chỉ giữ trong phiên này.|Browser storage is unavailable or full. Data stays in this session.
Máy ảnh gợi ý|Suggested cameras
Các lựa chọn theo hệ màu và kiểu thân máy.|Options based on color features and body type.
Chưa hỗ trợ model này. Tìm theo model hoặc từ khóa; thử X-S10, X100VI, α6400, G7 X Mark III, R50 hoặc Z fc.|This model is not supported yet. Search by model or try X-S10, X100VI, α6400, G7 X Mark III, R50 or Z fc.
Tất cả|All
Đã xóa ảnh thu nhỏ đã lưu. Số liệu phân tích vẫn còn.|Saved thumbnails removed. Your analysis data is still available.
Kết quả phân tích không hợp lệ.|Invalid analysis result.
Kết quả được khôi phục. Ảnh thu nhỏ không được lưu; chọn lại ảnh nếu muốn xem ảnh mẫu.|Analysis restored. No thumbnail was saved; reselect your photo to view it.
Minh họa ·|Demo ·
Đã phân tích ảnh minh họa.|Demo image analyzed.
Ảnh vượt 25 MB. Hãy xuất JPEG nhỏ hơn.|Photo exceeds 25 MB. Export a smaller JPEG.
Chưa hỗ trợ RAW/RAF/HEIC. Chuyển sang JPG, PNG hoặc WEBP.|RAW/RAF/HEIC is not supported. Convert to JPG, PNG or WEBP.
Đang đọc màu trên thiết bị…|Reading colors on device…
Không đọc được ảnh. Hãy thử JPG hoặc PNG.|Unable to read the photo. Try JPG or PNG.
Ảnh trên 50 megapixel. Hãy xuất bản nhỏ hơn.|Photo exceeds 50 megapixels. Export a smaller copy.
Phân tích xong, công thức đã cập nhật.|Analysis complete. Recipe updated.
Không thể phân tích ảnh.|Could not analyze the photo.
Sao chép|Copy
Sao chép mã màu|Copy color code
Đã sao chép|Copied
Không sao chép được.|Could not copy.
Nghiêng ấm|Leaning warm
Nghiêng lạnh|Leaning cool
Trung tính|Neutral
Tối|Dark
· sáng|· bright
· Màu trội:|· Dominant color:
Mức ấm/lạnh là cảm nhận của pixel, không phải Kelvin đã đo.|Warmth and coolness describe pixels, not measured Kelvin.
Ảnh ít điểm trung tính; không suy ra chính xác ánh sáng.|Few neutral pixels; lighting cannot be inferred precisely.
Có vùng ít bão hòa để tham khảo; màu vật thể vẫn có thể ảnh hưởng.|Low-saturation areas are available for reference; object colors can still affect the estimate.
HỆ MÀU|COLOR SYSTEM
CÂN BẰNG TRẮNG|WHITE BALANCE
ĐỘ SÁNG / PHƠI SÁNG|TONE / EXPOSURE
MÀU SẮC & CHI TIẾT|COLOR & DETAIL
KHÁC|OTHER
Tài liệu hãng|Manufacturer manual
Ống kính:|Lens:
Xem công thức máy này|View recipe for this camera
Đã sao chép công thức.|Recipe copied.
Đã chuẩn bị tệp JSON.|JSON file ready.
ĐÃ LƯU / THUMBNAIL|SAVED / THUMBNAIL
Chưa có lần phân tích nào.|No analyses yet.
Mở Studio màu và chọn ảnh để bắt đầu.|Open Color Studio and choose a photo to begin.
Ảnh thu nhỏ đã phân tích|Analyzed photo thumbnail
ĐÃ LƯU|SAVED
Mở lại →|Reopen →
Xóa|Delete
Đã xóa lần phân tích.|Analysis deleted.
Xóa toàn bộ lịch sử và ảnh thu nhỏ trong trình duyệt này?|Delete all history and thumbnails in this browser?
Đã xóa lịch sử cục bộ.|Local history deleted.
Không tìm thấy model phù hợp.|No matching camera models found.
Dùng máy này →|Use this camera →
Xem công thức mẫu|View sample recipes
Tài liệu đối chiếu|Reference documentation
Tất cả hãng|All brands
Tất cả tone|All tones
Đã sao chép công thức mẫu.|Sample recipe copied.
Đã chuẩn bị công thức JSON.|Recipe JSON ready.
Không tìm thấy tone. Thử film, pastel, hoàng hôn…|No matching tone. Try film, pastel or golden hour…
Than đen|Charcoal
Trắng ngà|Ivory
Xám|Gray
Đỏ/cam|Red/orange
Nâu đỏ|Reddish brown
Vàng kem|Cream yellow
Nâu đất|Earth brown
Xanh lá|Green
Xanh lam|Blue
Xanh teal|Teal
Hồng/tím|Pink/purple
Màu sáng|Light color
Màu trầm|Muted color
Dữ liệu pixel không hợp lệ.|Invalid pixel data.
Ảnh trong suốt hoàn toàn, không có màu để phân tích.|Photo is fully transparent; there are no colors to analyze.
Chỉnh Film Simulation, Tone Curve H/S và Grain. Bỏ qua Color khi ACROS; Grain Size chỉ có ý nghĩa khi Grain bật.|Set Film Simulation, Tone Curve H/S and Grain. Skip Color with ACROS; Grain Size applies only when Grain is on.
Nếu dùng núm Film Simulation, đặt FS1/FS2/FS3 và gán mô phỏng trong menu Film Simulation Dial Setting.|When using the Film Simulation dial, select FS1/FS2/FS3 and assign a simulation in Film Simulation Dial Setting.
Không có Grain JPEG độc lập; thêm hạt ở hậu kỳ nếu cần.|There is no separate JPEG Grain setting; add grain in post if needed.
Picture Style dùng Contrast, Saturation và Color tone. Color tone điều chỉnh sắc da, không phải WB toàn cục.|Picture Style uses Contrast, Saturation and Color tone. Color tone shifts skin color, not global WB.
PowerShot G7 X Mark II/III dùng Picture Style, không phải My Colors của G7 X đời đầu.|PowerShot G7 X Mark II/III use Picture Style, not My Colors from the first-generation G7 X.
Nikon dùng Set Picture Control. Quick sharp thay đổi nhóm sắc nét; không chỉnh thêm Sharpening/Mid-range Sharpening/Clarity riêng sau khi chọn. Active D-Lighting theo công thức.|Nikon uses Set Picture Control. Quick sharp changes several detail controls; do not separately override Sharpening/Mid-range Sharpening/Clarity after selecting it. Apply Active D-Lighting as specified.
Màu ảnh còn phụ thuộc quang học, ánh sáng và filter; công thức không bù lens chính xác.|Image color also depends on optics, lighting and filters; a recipe cannot precisely compensate for a lens.
Hãy chọn đúng máy và phong cách.|Choose a supported camera and style.
Chưa có công thức phù hợp với máy này.|No compatible recipe for this camera.
Công thức mẫu độc lập, không dùng ảnh tham chiếu. Chụp RAW+JPEG nếu có; bắt đầu bằng ảnh thử trong điều kiện phù hợp.|Independent sample recipe, using no reference image. Shoot RAW+JPEG if available and begin with a test shot in suitable light.
Công thức gốc khởi điểm; chưa kiểm nghiệm trên máy thật|Original starting recipe; not tested on a real camera
Ảnh mẫu chưa được phân tích.|The reference has not been analyzed.
Máy ảnh chưa được hỗ trợ.|Camera not supported.
Chưa có công thức cho model và tone này.|No recipe for this model and tone.
Công thức không hợp lệ theo dữ liệu máy.|Recipe is not valid for this camera.
Bắt đầu bằng công thức này, chụp một ảnh thử cùng loại ánh sáng với ảnh mẫu. Đọc histogram rồi điều chỉnh từng nấc.|Start with this recipe and take a test photo under similar lighting. Read the histogram and adjust one step at a time.
Ảnh mẫu thiên tối. Chỉ giảm phơi sáng nhẹ; đừng làm mất chi tiết quan trọng.|The reference is on the dark side. Reduce exposure gently without losing important detail.
Ảnh mẫu thiên sáng. Tăng bù sáng nhẹ nếu cảnh thực tế cần; giữ chi tiết vùng trắng.|The reference is bright. Increase exposure compensation slightly if the real scene needs it; retain white detail.
Ảnh mẫu có độ sáng trung bình. Bù sáng bằng mắt ở ảnh thử.|The reference is moderately bright. Judge exposure compensation from a test shot.
Màu vật thể có thể chi phối bảng màu; cân bằng trắng chưa thể suy ra chính xác. Dùng WB Auto và hiệu chỉnh nhẹ.|Object colors can dominate the palette; white balance cannot be inferred precisely. Start with Auto WB and adjust gently.
WB Shift dựa vào màu quan sát ở các pixel ít bão hòa, không phải nhiệt độ ánh sáng đã đo.|WB Shift is based on low-saturation pixel colors, not measured light temperature.
Điểm khởi đầu, chưa hiệu chuẩn theo máy/lens|Starting point, not calibrated for camera/lens
Có thể chỉnh highlight/shadow và mô phỏng film trong JPEG.|Supports highlight/shadow changes and film simulation in JPEG.
Màu JPEG điều chỉnh bằng Creative Style.|JPEG colors can be adjusted using Creative Style.
Creative Look có Fade, vùng sáng/tối và màu sắc riêng.|Creative Look offers separate Fade, highlight/shadow and color settings.
Picture Style và điều chỉnh WB ngay trên máy.|In-camera Picture Style and WB adjustments.
Picture Control điều chỉnh tương phản, độ sáng và màu.|Picture Control adjusts contrast, brightness and color.
Đúng kiểu thân máy bạn ưu tiên.|Matches your preferred body type.
IBIS hữu ích khi chụp cảnh tĩnh cầm tay trong ánh sáng yếu.|IBIS helps with handheld still scenes in low light.
Giữ mặc định|Default
Chọn P/Av/Tv/M → MENU Shooting → Picture Style, chọn preset, INFO để chỉnh từng tham số. WB Shift/Bkt. để dịch màu; giữ HDR mode/PQ tắt khi cần điều khiển JPEG thủ công.|Select P/Av/Tv/M → Shooting MENU → Picture Style; select a preset and press INFO to adjust each parameter. Use WB Shift/Bkt. for color shifts; keep HDR mode/PQ off for manual JPEG controls.
Chọn P/Av/Tv/M. MENU Shooting → Picture Style, chọn style và mở màn hình chỉnh thông số; WB Shift/Bkt. để dịch cân bằng trắng.|Select P/Av/Tv/M. Shooting MENU → Picture Style; select a style and open its adjustment screen. Use WB Shift/Bkt. to shift white balance.
Chọn P/Av/Tv/M. SET → Picture Style → RING FUNC. để chỉnh từng tham số. WB Correction nằm trong menu chụp trang 6. Exposure Compensation dùng ở P/Av/Tv.|Select P/Av/Tv/M. SET → Picture Style → RING FUNC. to adjust settings. WB Correction is on shooting menu page 6. Exposure Compensation applies in P/Av/Tv.
Chọn chế độ P/S/A/M. Menu ảnh → Set Picture Control, chọn preset rồi chỉnh Quick sharp/Contrast/Brightness/Saturation. White balance → chọn Auto và fine-tune A/B/G/M. Active D-Lighting tùy công thức.|Select P/S/A/M. Photo shooting menu → Set Picture Control; select a preset, then adjust Quick sharp/Contrast/Brightness/Saturation. White balance → Auto and fine-tune A/B/G/M. Set Active D-Lighting as specified.
Chọn chế độ ảnh P/A/S/M. MENU/OK → Image Quality Setting → Film Simulation, White Balance, Tone Curve, Grain. Bù sáng khi AE; chọn D Range Priority Off.|Select P/A/S/M photo mode. MENU/OK → Image Quality Setting → Film Simulation, White Balance, Tone Curve, Grain. Use exposure compensation with AE; select D Range Priority Off.
Chọn chế độ ảnh P/A/S/M. MENU/OK → Image Quality Setting → Film Simulation, White Balance, Tone Curve, Grain. Đặt Film Simulation dial ở FS1/FS2/FS3 rồi gán mô phỏng mong muốn trong Film Simulation Dial Setting. Bù sáng khi AE; chọn D Range Priority Off.|Select P/A/S/M photo mode. MENU/OK → Image Quality Setting → Film Simulation, White Balance, Tone Curve, Grain. Set the Film Simulation dial to FS1/FS2/FS3 and assign the desired simulation in Film Simulation Dial Setting. Compensate exposure with AE; select D Range Priority Off.
Compact ống zoom sáng 24–100mm quy đổi, chỉnh Picture Style và WB trực tiếp.|Compact with a bright 24–100mm equivalent zoom and in-camera Picture Style and WB adjustments.
Creative Style (không phải Creative Look)|Creative Style (not Creative Look)
Creative Style (đời ZV-E10 gốc)|Creative Style (original ZV-E10)
Creative Style bị cố định nếu PP khác Off.|Creative Style is fixed when PP is not Off.
D+ cần ISO từ 200; ALO Disable.|D+ requires ISO 200 or above; ALO Disable.
D+ làm giới hạn ISO; cần chọn ISO từ 400 để bảo thủ.|D+ limits ISO; use ISO 400 or above as a conservative choice.
D+ yêu cầu Disable.|D+ requires Disable.
DR200: ISO từ 250; DR400: ISO từ 500.|DR200: ISO 250 or above; DR400: ISO 500 or above.
DR200: ISO từ 320; DR400: ISO từ 640.|DR200: ISO 320 or above; DR400: ISO 640 or above.
Dòng compact APS-C ống liền, nhiều mô phỏng film và chống rung thân máy.|APS-C fixed-lens compact, with many film simulations and in-body stabilization.
Dịch theo hướng A amber hoặc B blue trên lưới.|Shift toward A (amber) or B (blue) on the grid.
Dịch theo hướng G green hoặc M magenta trên lưới.|Shift toward G (green) or M (magenta) on the grid.
E PZ 16–50mm OSS (tổng quát); E 35mm f/1.8 OSS (chân dung/thiếu sáng)|E PZ 16–50mm OSS (general use); E 35mm f/1.8 OSS (portraits/low light)
EF-M 15–45mm f/3.5–6.3 IS STM (đa dụng); EF-M 22mm f/2 STM (chân dung/thiếu sáng)|EF-M 15–45mm f/3.5–6.3 IS STM (general use); EF-M 22mm f/2 STM (portraits/low light)
Enable cần ISO từ 200. ALO Disable.|Enable requires ISO 200 or above. ALO Disable.
Film Simulation trực tiếp JPEG|In-camera JPEG Film Simulation
Giá trị hiển thị làm tròn 1/3 EV; dùng khi đo sáng tự động.|Displayed values are rounded to 1/3 EV; use with auto exposure.
Giới hạn an toàn của MVP, 1 nấc trên lưới cân bằng trắng.|Conservative MVP limit; one step on the WB grid.
Giới hạn an toàn của MVP, không phải toàn bộ dải của máy.|Conservative MVP range, not the camera's full range.
Giới hạn bảo thủ được MVP dùng.|Conservative range used by the MVP.
Gọn, có zoom sáng và chỉnh Picture Style ngay khi chụp; không có Film Simulation hay Grain JPEG độc lập như Fuji.|Compact, with a bright zoom and in-camera Picture Style; lacks standalone Fujifilm-style Film Simulation or JPEG Grain.
Hệ màu tương tự X-S10 và thân nhỏ; lựa chọn mạnh cho JPEG film/travel.|Color controls similar to X-S10 in a small body; a strong choice for film-style JPEGs and travel.
JPEG điều khiển được độ bão hòa, tương phản và WB; có Picture Profile cho video, nhưng bản công thức ảnh dùng PP Off.|JPEG saturation, contrast and WB controls; Picture Profile is available for video, but this still-photo recipe uses PP Off.
Không chỉnh màu khi ACROS.|Color is not available with ACROS.
Không áp dụng BW/SE.|Does not apply to BW/SE.
Không áp dụng Monochrome.|Does not apply to Monochrome.
Không áp dụng với Black & White hoặc Sepia.|Does not apply to Black & White or Sepia.
Không áp dụng với Monochrome.|Does not apply to Monochrome.
Kính ngắm + thân nhỏ|Viewfinder + compact body
Kính ngắm hybrid|Hybrid viewfinder
MENU → Camera Settings → Creative Style; chọn style và điều chỉnh Contrast/Saturation/Sharpness. White Balance → sang phải để tinh chỉnh.|MENU → Camera Settings → Creative Style; choose a style and adjust Contrast/Saturation/Sharpness. White Balance → press right to fine-tune.
MENU → Camera Settings1 → Creative Style. Chọn style, sang phải để chỉnh Contrast/Saturation/Sharpness. Camera Settings1 → White Balance → sang phải để chỉnh màu. Picture Profile và Picture Effect phải Off.|MENU → Camera Settings1 → Creative Style. Select a style and press right to adjust Contrast/Saturation/Sharpness. Camera Settings1 → White Balance → press right to fine-tune. Picture Profile and Picture Effect must be Off.
MENU → Exposure/Color → Color/Tone → Creative Look; chọn Look, sang phải chỉnh thông số. Exposure/Color → White Balance. Picture Profile Off.|MENU → Exposure/Color → Color/Tone → Creative Look; select a Look and press right to adjust settings. Exposure/Color → White Balance. Picture Profile Off.
MENU/OK → Image Quality Setting (H). Tắt AUTO lever; chọn Film Simulation, White Balance, Tone Curve. Lưu cấu hình trong EDIT/SAVE CUSTOM SETTING (C1–C7).|MENU/OK → Image Quality Setting (H). Turn the AUTO lever off; select Film Simulation, White Balance, Tone Curve. Save settings in EDIT/SAVE CUSTOM SETTING (C1–C7).
MENU/OK → Image Quality Setting (H); chọn Film Simulation, White Balance, Tone Curve và các mục còn lại. M/A/P/S cho điều khiển chủ động; Exposure Compensation dùng A/P/S.|MENU/OK → Image Quality Setting (H); select Film Simulation, White Balance, Tone Curve and remaining controls. M/A/P/S offer direct control; use Exposure Compensation in A/P/S.
MVP chỉ sinh mức bảo thủ hợp lệ.|The MVP only generates conservative valid values.
MVP dùng giá trị bảo thủ và không ghi đè từng tham số sharpen/clarity.|The MVP uses conservative values and does not override individual sharpening/clarity settings.
Mirrorless E-mount đời trước; chỉnh JPEG cơ bản, phù hợp tập các kỹ thuật màu.|Earlier E-mount mirrorless model with basic JPEG adjustment, suitable for practicing color techniques.
Mirrorless cho người thích thao tác bằng núm, chỉnh JPEG chi tiết và nhiều lựa chọn ống kính.|Mirrorless for dial-based handling, detailed JPEG controls and many lens options.
Máy APS-C thay ống kính, cho chỉnh màu JPEG bằng Picture Style; cần chọn lens đúng ngàm Canon EF-M.|APS-C interchangeable-lens camera with Picture Style JPEG controls; select a compatible Canon EF-M lens.
Máy APS-C thay ống kính, cho chỉnh màu JPEG bằng Picture Style; cần chọn lens đúng ngàm Canon RF/RF-S.|APS-C interchangeable-lens camera with Picture Style JPEG controls; select a compatible Canon RF/RF-S lens.
Nhiều điều khiển JPEG theo từng vùng sáng/tối; chống rung thân máy hỗ trợ chụp cầm tay.|Many JPEG controls for bright and dark areas; in-body stabilization helps handheld shooting.
Nikon Picture Control cho phép chỉnh màu JPEG với các preset và thông số chi tiết; dùng lens ngàm Z tương thích.|Nikon Picture Control offers JPEG presets and detailed adjustments; use a compatible Z-mount lens.
Núm Film Simulation|Film Simulation dial
Núm chỉnh retro|Retro control dials
Núm chỉnh vật lý|Physical control dials
Off để chủ động kiểm soát tương phản.|Off for manual contrast control.
Picture Profile Off để Creative Look hoạt động.|Picture Profile Off to enable Creative Look.
RF-S 18–45mm f/4.5–6.3 IS STM (đa dụng); RF 50mm f/1.8 STM (chân dung/thiếu sáng)|RF-S 18–45mm f/4.5–6.3 IS STM (general use); RF 50mm f/1.8 STM (portraits/low light)
Sony E thế hệ Creative Look, có chỉnh H/S và Fade riêng, chống rung thân máy.|Creative Look generation Sony E, with separate H/S, Fade and in-body stabilization.
Thân gọn, núm mô phỏng film và chống rung; hợp người dùng JPEG thường xuyên.|Compact body with film-simulation dial and stabilization; suited to frequent JPEG shooters.
Thân hướng nội dung video|Video-oriented body
Thân nhỏ|Compact body
Thân nhỏ cho chụp hằng ngày hoặc video; có nhiều điều khiển JPEG và núm mô phỏng film.|Small body for everyday photos and video; many JPEG controls and a film-simulation dial.
Tone Curve H/S độc lập|Independent Tone Curve H/S
Tăng giá trị làm vùng sáng sáng hơn.|Higher values brighten highlights.
Tăng giá trị làm vùng tối sáng hơn.|Higher values brighten shadows.
XC 15–45mm f/3.5–5.6 (gọn); XF 23mm f/2 (đường phố)|XC 15–45mm f/3.5–5.6 (compact); XF 23mm f/2 (street)
XF 16–50mm / XF 18–55mm (đa dụng); XF 35mm f/2 (chân dung)|XF 16–50mm / XF 18–55mm (general use); XF 35mm f/2 (portraits)
XF 18–55mm f/2.8–4 (đa dụng); XF 35mm f/2 (chân dung)|XF 18–55mm f/2.8–4 (general use); XF 35mm f/2 (portraits)
Z DX 16–50mm VR (đa dụng); Z DX 24mm f/1.7 (đời thường/thiếu sáng)|Z DX 16–50mm VR (general use); Z DX 24mm f/1.7 (everyday/low light)
ZV-E10 thế hệ II có Creative Look thay vì Creative Style; chỉnh fade, vùng sáng/tối riêng.|Second-generation ZV-E10 has Creative Look rather than Creative Style, with separate fade, highlights and shadows.
Âm ngả đỏ, dương ngả vàng trên màu da; không áp dụng Monochrome.|Negative shifts skin toward red, positive toward yellow; not applicable to Monochrome.
Âm đỏ hơn, dương vàng hơn; không áp dụng Monochrome.|Negative is redder, positive yellower; not applicable to Monochrome.
Điều khiển JPEG theo Creative Style, dùng được nhiều ống Sony E; thích hợp chân dung và đời thường.|Creative Style JPEG controls and many Sony E lenses; suited to portraits and everyday photos.
Để giữ được Tone Curve và DR tùy chỉnh.|Keeps custom Tone Curve and DR available.
Ống 23mm f/2 liền|Fixed 23mm f/2 lens
Ống E-mount khác|Other E-mount lens
Ống EF-M khác|Other EF-M lens
Ống Nikon Z khác|Other Nikon Z lens
Ống RF/RF-S khác|Other RF/RF-S lens
Ống X-mount khác|Other X-mount lens
Ống kính liền|Fixed lens
Ống kính liền sáng|Bright fixed lens
Ống liền 23mm f/2 và công cụ mô phỏng film, phù hợp người thích chụp đường phố.|Fixed 23mm f/2 lens and film simulations, suitable for street photography.
Ống liền 24–100mm quy đổi · f/1.8–2.8|Fixed 24–100mm equivalent lens · f/1.8–2.8
Ống liền 24–100mm quy đổi, f/1.8–2.8; không cần mua lens rời.|Fixed 24–100mm equivalent lens, f/1.8–2.8; no separate lens needed.
Ống liền FUJINON 23mm f/2 (35mm quy đổi)|Fixed FUJINON 23mm f/2 (35mm equivalent)
Ống zoom liền|Fixed zoom lens
Chọn bóng râm đều, thử giảm bão hòa nếu lá quá rực.|Choose even shade, and lower saturation if foliage looks too vivid.
Chụp lúc nắng thấp, để ánh sáng xiên hoặc ngược nhẹ. Giảm bù sáng nếu trời mất chi tiết.|Shoot with the sun low, using side light or gentle backlight. Reduce exposure compensation if the sky loses detail.
Chụp nơi sáng mềm, hậu cảnh gọn; giữ highlight không cháy.|Shoot in soft light with an uncluttered background; protect highlights.
Chụp ánh sáng một phía, giữ vùng tối chủ động; đừng để chủ thể mất chi tiết.|Use one-sided lighting and deliberate shadows; retain subject detail.
Chụp ánh sáng tán xạ hoặc gần cửa sổ; giảm shift nếu da quá hồng.|Shoot in diffuse light or near a window; reduce the color shift if skin is too pink.
Chụp đường phố, quán cà phê hoặc trong bóng râm sáng; kiểm tra da và vùng trắng.|Try street, cafés or bright shade; check skin and white details.
Cảm giác ảnh tiệc máy compact, sắc độ rõ, màu ấm vừa; phụ thuộc flash thật.|Compact party-photo feel, distinct tones and moderate warmth; depends on real flash.
Cổ điển dịu|Soft classic
Da hồng ấm, độ bão hòa dịu, highlight mềm.|Warm peach skin tones, gentle saturation and soft highlights.
Film ấm|Warm film
Hồng đào dịu|Soft peach
Moody trầm|Deep moody
Màu trung tính, hơi nhạt, tương phản vừa.|Neutral, slightly muted colors with moderate contrast.
Màu vàng nâu dịu, độ bão hòa vừa thấp, highlight mềm.|Soft yellow-browns, moderately low saturation and gentle highlights.
Nhiều màu nổi, mặt sáng/tối rõ.|Vibrant colors with distinct lights and shadows.
Nắng chiều vàng|Golden hour
Phù hợp thiên nhiên nhiều màu; giảm màu nếu da hoặc hoa quá bão hòa.|Great for colorful nature; reduce saturation if skin or flowers look oversaturated.
Phù hợp đời thường ánh sáng tự nhiên; chụp RAW+JPEG để giữ bản gốc.|Suited to everyday natural light; shoot RAW+JPEG to preserve the original.
Rừng xanh matte|Matte forest
Sáng & pastel|Bright & pastel
Sắc màu rực|Vivid color
Trong trẻo|Clean & airy
Trầm & cinematic|Moody & cinematic
Tái hiện sắc độ không màu, chú trọng highlight/shadow.|Colorless tonal rendering emphasizing highlights and shadows.
Tông màu chỉ là phần màu; muốn hiệu ứng flash trực diện phải có đèn flash tương thích và chỉnh phơi sáng theo thực tế. Không bật flash tự động từ app.|The recipe is only the color component; direct-flash effects require a compatible flash and exposure adjusted to the scene. The app cannot activate flash.
Tông sáng, vùng tối nâng nhẹ, màu mềm.|Bright tone, slightly lifted shadows and soft colors.
Tập nhìn hình khối và tương phản; dùng RAW+JPEG để giữ ảnh màu.|Focus on shapes and contrast; use RAW+JPEG to keep a color original.
Vàng cam nhẹ, giữ chi tiết trời, hợp ánh nắng xiên chiều muộn.|Gentle gold and orange, with sky detail; ideal for late-afternoon side light.
Vùng tối sâu, sắc xanh hoặc trung tính, độ bão hòa thấp.|Deep shadows, blue or neutral colors and low saturation.
Xanh trầm hơi matte, sắc độ mịn, hợp ngày nhiều mây.|Muted matte greens and gentle tones, suited to overcast days.
chân dung|portrait
hoàng hôn|sunset
phong cảnh|landscape
rừng|forest
sáng|bright
tiệc|party
tươi|vibrant
tối|dark
da|skin
xanh|green
Đen trắng|Black & white
Đời thường|Everyday
Ấm & film|Warm & film
ấm|warm
`);
const languageKey="tonesnap.language.v1";
let language="vi",observer=null;
try{if(g.localStorage&&g.localStorage.getItem(languageKey)==="en")language="en";}catch(_){}
const sourceText=new WeakMap(),sourceAttr=new WeakMap();
const special=[
 [/^(DR(?:200|400)) cần ISO từ (\d+)\. D Range Priority Off để không ghi đè Tone Curve\.$/,(_,d,n)=>d+" requires ISO "+n+" or above. Keep D Range Priority Off so it does not override Tone Curve."],
 [/^(.+?) dùng Creative Style, không phải Creative Look\.(.*?) Không có Grain JPEG độc lập; thêm hạt ở hậu kỳ nếu cần\.$/,(_,m,extra)=>m+" uses Creative Style, not Creative Look."+extra+" There is no separate JPEG Grain setting; add grain in post if needed."],
 [/^(.+?) dùng Creative Look: Highlight\/Shadows tăng giá trị sẽ sáng hơn; Sharpness và Fade là thang 0–9\. Picture Profile Off\. Grain nếu cần làm hậu kỳ\.$/,(_,m)=>m+" uses Creative Look: higher Highlight/Shadows values brighten the respective tones; Sharpness and Fade use 0–9. Picture Profile Off. Add grain in post if needed."],
 [/^(Highlight Tone Priority .+?): dùng ISO từ (\d+); Auto Lighting Optimizer Disable\.$/,(_,h,n)=>h+": use ISO "+n+" or above; Auto Lighting Optimizer Disable."],
 [/^Ống kính: (.+?)\. Màu ảnh còn phụ thuộc quang học, ánh sáng và filter; công thức không bù lens chính xác\.$/,(_,lens)=>"Lens: "+translate(lens)+". Image color also depends on optics, lighting and filters; a recipe cannot compensate precisely for a lens."],
 [/^Ống kính: (.+)$/,(_,lens)=>"Lens: "+translate(lens)],
 [/^Tối (\S+) · sáng (\S+)$/,(_,a,b)=>"Dark "+a+" · bright "+b],
 [/^(.*?) · Màu trội: (.+)\.$/,(_,a,b)=>translate(a)+" · Dominant color: "+translate(b)+"."],
 [/^Mức ấm\/lạnh là cảm nhận của pixel, không phải Kelvin đã đo\. (.+)$/,(_,a)=>dictionary.get("Mức ấm/lạnh là cảm nhận của pixel, không phải Kelvin đã đo.")+" "+translate(a)],
 [/^Tài liệu hãng (\d+) ↗$/,(_,n)=>"Manufacturer manual "+n+" ↗"],
 [/^Sao chép mã màu (#[0-9a-f]{6})$/i,(_,n)=>"Copy color code "+n],
 [/^Sao chép (#[0-9a-f]{6})$/i,(_,n)=>"Copy "+n],
 [/^Đã sao chép (#[0-9a-f]{6})$/i,(_,n)=>"Copied "+n],
 [/^(\d+) TONE · (\d+) MÁY$/,(_,a,b)=>a+" TONES · "+b+" CAMERAS"],
 [/^Minh họa · (.+)$/,(_,v)=>"Demo · "+translate(v)],
 [/^(.+?) · (\d+%)$/,(_,v,p)=>translate(v)+" · "+p],
 [/^(.+?) · (.+)$/,(_,a,b)=>translate(a)+" · "+translate(b)]
];
function translate(s){
  if(typeof s!=="string"||!s)return s;
  if(dictionary.has(s))return dictionary.get(s);
  for(const [re,fn] of special)if(re.test(s))return s.replace(re,fn);
  // Handle compound recipe clipboard text and common joined phrases while avoiding arbitrary input substitutions.
  if(s.includes("\n"))return s.split("\n").map(translate).join("\n");
  return s;
}
function tr(s,lang=language){
  if(typeof s!=="string"||lang!=="en")return s;
  const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m||!m[2])return s;
  return m[1]+translate(m[2])+m[3];
}
const attrs=["title","aria-label","placeholder","alt","content"];
function ignored(node){
  const p=node.nodeType===1?node:node.parentElement;
  if(!p)return true;
  if(p.closest("script,style,textarea,[contenteditable=true],[data-no-translate],[data-no-i18n]"))return true;
  // User-controlled names should remain untouched. Names of generated demo images can be translated.
  if(p.id==="imageName" || p.matches(".history-info h3"))return !/^Minh họa · /.test(sourceText.get(node)?.original||node.nodeValue||"");
  return false;
}
function translateNode(node){
  if(ignored(node))return;
  if(node.nodeType===3){
    let entry=sourceText.get(node);
    if(!entry||node.nodeValue!==entry.rendered)entry={original:node.nodeValue,rendered:node.nodeValue};
    const target=tr(entry.original);
    entry.rendered=target;sourceText.set(node,entry);
    if(node.nodeValue!==target)node.nodeValue=target;
  } else if(node.nodeType===1){
    let remembered=sourceAttr.get(node);if(!remembered){remembered={};sourceAttr.set(node,remembered);}
    for(const k of attrs){
      const current=node.getAttribute(k);
      if(current===null){delete remembered[k];continue;}
      let entry=remembered[k];
      if(!entry||entry.rendered!==current)entry={original:current,rendered:current};
      entry.rendered=tr(entry.original);remembered[k]=entry;
      if(current!==entry.rendered)node.setAttribute(k,entry.rendered);
    }
  }
}
function refresh(root){
  if(!root)return;
  translateNode(root);
  if(root.nodeType===1||root.nodeType===9||root.nodeType===11){
    const walker=g.document.createTreeWalker(root,1|4);let n;
    while((n=walker.nextNode()))translateNode(n);
  }
}
function setLanguage(lang){
  if(lang!=="en"&&lang!=="vi")return;
  language=lang;
  try{g.localStorage?.setItem(languageKey,lang);}catch(_){}
  if(g.document){
    g.document.documentElement.lang=lang;
    refresh(g.document.documentElement);
    g.document.querySelectorAll("[data-language]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.language===lang)));
    g.document.dispatchEvent(new CustomEvent("tonesnap:language",{detail:lang}));
    g.dispatchEvent(new CustomEvent("tone-language",{detail:lang}));
  }
}
function init(){
  if(!g.document)return;
  if(!observer){
    observer=new MutationObserver(records=>{
      for(const r of records){
        if(r.type==="childList")r.addedNodes.forEach(refresh);
        else translateNode(r.target);
      }
    });
    observer.observe(g.document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
    g.document.addEventListener("click",e=>{const b=e.target.closest?.("[data-language]");if(b&&(b.dataset.language==="en"||b.dataset.language==="vi"))setLanguage(b.dataset.language);});
  }
  setLanguage(language);
}
const norm=x=>String(x??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/đ/g,"d").replace(/[^a-z0-9]+/g,"");
function searchProfiles(CAT,q,category){
  const v=norm(q);return CAT.color_profiles.filter(p=>(!category||category==="all"||p.category===category||translate(p.category)===category)&&(!v||norm([p.name,p.summary,p.category,...p.tags,translate(p.name),translate(p.summary),translate(p.category),...p.tags.map(translate)].join(" ")).includes(v)));
}
function recipeText(E,r,lang=language){
  const c=E.camera(r.camera_id),p=E.profile(r.profile_id);return "ToneSnap · "+c.brand+" "+c.model+" · "+tr(p.name,lang)+"\n"+Object.entries(r.settings).map(([k,v])=>tr(c.settings[k].label,lang)+": "+tr(E.format(k,v,c),lang)).join("\n")+"\n\n"+tr(r.confidence_label,lang)+"\n"+r.notes.map(x=>tr(x,lang)).join("\n");
}
const api={tr,setLanguage,getLanguage:()=>language,init,add,searchProfiles,recipeText,refresh};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else {g.ToneI18n=api;if(g.document.readyState==="loading")g.document.addEventListener("DOMContentLoaded",init,{once:true});else init();}
})(typeof window!=="undefined"?window:globalThis);
