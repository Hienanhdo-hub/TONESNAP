from pathlib import Path
import json
root=Path(__file__).parent
fuji_films=["PROVIA / Standard","ASTIA / Soft","CLASSIC CHROME","CLASSIC Neg.","ETERNA / Cinema","Velvia / Vivid","PRO Neg. Std","ACROS"]
sony_styles=["Standard","Portrait","Vivid","Landscape","Sunset","Black & White","Sepia"]
canon_styles=["Standard","Portrait","Landscape","Fine Detail","Neutral","Faithful","Monochrome"]
def ranged(label,minimum,maximum,step=1,note=""):
    return {"label":label,"type":"number","min":minimum,"max":maximum,"step":step,"note":note}
def choice(label,values,note=""):
    return {"label":label,"type":"enum","values":values,"note":note}
def wb_axis(name):return ranged(name,-3,3,note="Giới hạn an toàn của MVP, không phải toàn bộ dải của máy.")
def shift(name):return ranged(name,-2,2,note="Giới hạn an toàn của MVP, 1 nấc trên lưới cân bằng trắng.")
def exp():return choice("Exposure compensation",[-0.7,-0.3,0,0.3,0.7],"Giá trị hiển thị làm tròn 1/3 EV; dùng khi đo sáng tự động.")
fuji={
    "film":choice("Film Simulation",fuji_films),
    "wb":choice("White Balance",["Auto","Daylight","Shade","Incandescent","Color Temperature"]),
    "kelvin":ranged("Color Temperature (K)",2500,10000,10),
    "wb_r":wb_axis("WB Shift · R"),"wb_b":wb_axis("WB Shift · B"),
    "highlight":ranged("Tone Curve · Highlight",-2,4),
    "shadow":ranged("Tone Curve · Shadow",-2,4),
    "color":ranged("Color",-4,4,note="Không chỉnh màu khi ACROS."),
    "sharpness":ranged("Sharpness",-4,4),
    "nr":ranged("High ISO NR",-4,4),"clarity":ranged("Clarity",-5,5),
    "grain_strength":choice("Grain Effect · Roughness",["Off","Weak","Strong"]),
    "grain_size":choice("Grain Effect · Size",["Small","Large"]),
    "color_chrome":choice("Color Chrome Effect",["Off","Weak","Strong"]),
    "color_chrome_blue":choice("Color Chrome FX Blue",["Off","Weak","Strong"]),
    "dr":choice("Dynamic Range",["DR100","DR200","DR400"],"DR200: ISO từ 320; DR400: ISO từ 640."),
    "d_range_priority":choice("D Range Priority",["Off"],"Để giữ được Tone Curve và DR tùy chỉnh."),
    "exposure":exp()
}
sony={
    "style":choice("Creative Style",sony_styles),
    "pp":choice("Picture Profile",["Off"],"Creative Style bị cố định nếu PP khác Off."),
    "effect":choice("Picture Effect",["Off"]),
    "wb":choice("White Balance",["Auto","Daylight","Shade","Cloudy","Incandescent","C.Temp./Filter"]),
    "kelvin":ranged("C.Temp. (K)",2500,9900,100,note="MVP chỉ sinh mức bảo thủ hợp lệ."),
    "wb_ab":shift("WB Shift · A/B"),"wb_gm":shift("WB Shift · G/M"),
    "contrast":ranged("Contrast",-3,3),
    "saturation":ranged("Saturation",-3,3,note="Không áp dụng với Black & White hoặc Sepia."),
    "sharpness":ranged("Sharpness",-3,3),
    "exposure":exp()
}
canon={
    "style":choice("Picture Style",canon_styles),
    "wb":choice("White Balance",["Auto","Daylight","Shade","Cloudy","Tungsten","Color temp."]),
    "kelvin":ranged("Color temperature (K)",2500,10000,100),
    "wb_ab":shift("WB Correction · A/B"),"wb_gm":shift("WB Correction · G/M"),
    "contrast":ranged("Contrast",-2,2,note="Giới hạn bảo thủ được MVP dùng."),
    "saturation":ranged("Saturation",-2,2,note="Không áp dụng với Monochrome."),
    "color_tone":ranged("Color tone",-2,2,note="Âm ngả đỏ, dương ngả vàng trên màu da; không áp dụng Monochrome."),
    "sharp_strength":ranged("Sharpness · Strength",0,7),
    "sharp_fineness":choice("Sharpness · Fineness",["Default"]),
    "sharp_threshold":choice("Sharpness · Threshold",["Default"]),
    "filter_effect":choice("Filter effect",["None","Yellow","Orange","Red","Green"]),
    "toning_effect":choice("Toning effect",["None","Sepia","Blue","Purple","Green"]),
    "htp":choice("Highlight Tone Priority",["Off","D+"],"D+ làm giới hạn ISO; cần chọn ISO từ 400 để bảo thủ."),
    "alo":choice("Auto Lighting Optimizer",["Disable","Low"],"D+ yêu cầu Disable."),
    "exposure":exp()
}
fuji_sources=["https://fujifilm-dsc.com/en/manual/x-s10/menu_shooting/image_quality_setting/index.html","https://www.fujifilm-x.com/en-sg/products/cameras/x-s10/"]
fuji_lenses=["Chưa chọn","XF 18–55mm f/2.8–4","XC 15–45mm f/3.5–5.6","XF 23mm f/2","XF / XC 35mm f/2","XF 50mm f/2","Ống X-mount khác"]
cameras=[
{"id":"fuji-xs10","brand":"Fujifilm","model":"X-S10","aliases":["xs10","x s10","fuji xs10"],"type":"mirrorless","kind":"Mirrorless · APS-C","sensor":"26.1 MP · APS-C X-Trans CMOS 4","processor":"X-Processor 4","mount":"Fujifilm X","color_system":"film_simulation","color_label":"Film Simulation","settings":fuji,"lens_options":fuji_lenses,"recommend_lens":"XF 18–55mm f/2.8–4 (đa dụng); XF 35mm f/2 (chân dung)","features":["Film Simulation trực tiếp JPEG","Tone Curve H/S độc lập","WB Shift R/B","Grain","IBIS"],"strength":"Nhiều điều khiển JPEG theo từng vùng sáng/tối; chống rung thân máy hỗ trợ chụp cầm tay.","menu":"MENU/OK → Image Quality Setting (H); chọn Film Simulation, White Balance, Tone Curve và các mục còn lại. M/A/P/S cho điều khiển chủ động; Exposure Compensation dùng A/P/S.","sources":fuji_sources},
{"id":"fuji-xt30ii","brand":"Fujifilm","model":"X-T30 II","aliases":["xt30ii","x t30 2","xt30 2","x-t30ii","x-t30 2"],"type":"mirrorless","kind":"Mirrorless · APS-C","sensor":"26.1 MP · APS-C X-Trans CMOS 4","processor":"X-Processor 4","mount":"Fujifilm X","color_system":"film_simulation","color_label":"Film Simulation","settings":fuji,"lens_options":fuji_lenses,"recommend_lens":"XC 15–45mm f/3.5–5.6 (gọn); XF 23mm f/2 (đường phố)","features":["Film Simulation trực tiếp JPEG","Tone Curve H/S độc lập","WB Shift R/B","Grain","Kính ngắm + thân nhỏ"],"strength":"Hệ màu tương tự X-S10 và thân nhỏ; lựa chọn mạnh cho JPEG film/travel.","menu":"MENU/OK → Image Quality Setting (H). Tắt AUTO lever; chọn Film Simulation, White Balance, Tone Curve. Lưu cấu hình trong EDIT/SAVE CUSTOM SETTING (C1–C7).","sources":["https://fujifilm-dsc.com/en/manual/x-t30-2/menu_shooting/image_quality_setting/","https://www.fujifilm-x.com/en-us/products/cameras/x-t30-ii/"]},
{"id":"sony-zve10","brand":"Sony","model":"ZV-E10","aliases":["zve10","zv e10","zv-e10 i","zve10 mark i"],"type":"mirrorless","kind":"Mirrorless · APS-C","sensor":"24.2 MP · APS-C Exmor CMOS","processor":"BIONZ X","mount":"Sony E","color_system":"creative_style","color_label":"Creative Style","settings":sony,"lens_options":["Chưa chọn","E PZ 16–50mm f/3.5–5.6 OSS","E 35mm f/1.8 OSS","E 50mm f/1.8 OSS","Ống E-mount khác"],"recommend_lens":"E PZ 16–50mm OSS (tổng quát); E 35mm f/1.8 OSS (chân dung/thiếu sáng)","features":["Creative Style (đời ZV-E10 gốc)","Contrast/Saturation/Sharpness","WB Fine Adjustment","Picture Profile PP1–PP10"],"strength":"JPEG điều khiển được độ bão hòa, tương phản và WB; có Picture Profile cho video, nhưng bản công thức ảnh dùng PP Off.","menu":"MENU → Camera Settings1 → Creative Style. Chọn style, sang phải để chỉnh Contrast/Saturation/Sharpness. Camera Settings1 → White Balance → sang phải để chỉnh màu. Picture Profile và Picture Effect phải Off.","sources":["https://helpguide.sony.net/ilc/2070/v1/en/contents/TP0001140462.html","https://helpguide.sony.net/ilc/2070/v1/en/contents/TP0001140459.html","https://helpguide.sony.net/ilc/2070/v1/en/contents/TP0001211745.html","https://www.sony.com/electronics/support/e-mount-body-zv-e10-series/zv-e10/specifications"]},
{"id":"canon-g7xii","brand":"Canon","model":"PowerShot G7 X Mark II","aliases":["g7x mark ii","g7x ii","g7x2","g7 x mark 2","g7x m2","g7x mkii"],"type":"compact","kind":"Compact · 1 inch","sensor":"20.1 MP · 1.0-type CMOS","processor":"DIGIC 7","mount":"Ống kính liền","color_system":"picture_style","color_label":"Picture Style","settings":canon,"lens_options":["Ống liền 24–100mm quy đổi · f/1.8–2.8"],"recommend_lens":"Ống liền 24–100mm quy đổi, f/1.8–2.8; không cần mua lens rời.","features":["Picture Style (Mark II)","WB Correction A/B/M/G","Highlight Tone Priority","Ống kính liền sáng"],"strength":"Gọn, có zoom sáng và chỉnh Picture Style ngay khi chụp; không có Film Simulation hay Grain JPEG độc lập như Fuji.","menu":"Chọn P/Av/Tv/M. SET → Picture Style → RING FUNC. để chỉnh từng tham số. WB Correction nằm trong menu chụp trang 6. Exposure Compensation dùng ở P/Av/Tv.","sources":["https://gdlp01.c-wss.com/gds/8/0300022708/02/psg7x-mk2-cu1-en.pdf#page=84","https://support.usa.canon.com/kb/index?id=ART165595&page=content","https://www.cla.canon.com/en/p/powershot-g7-x-mark-ii"]}
]
# Dataset v1: editor-authored original starting points, never copied commercial recipes.
profiles=[
{"id":"warm-film","name":"Film ấm","tags":["vintage","film","ấm"],"summary":"Màu vàng nâu dịu, độ bão hòa vừa thấp, highlight mềm.","target":{"warmth":0.14,"saturation":0.37,"contrast":0.48,"brightness":0.52},"palette":["#563e30","#b98258","#e0c39d","#847963","#d7b683"]},
{"id":"moody","name":"Moody trầm","tags":["moody","cinematic","tối"],"summary":"Vùng tối sâu, sắc xanh hoặc trung tính, độ bão hòa thấp.","target":{"warmth":-0.09,"saturation":0.25,"contrast":0.68,"brightness":0.33},"palette":["#192a30","#455764","#7d8681","#946c59","#d0bba1"]},
{"id":"airy","name":"Trong trẻo","tags":["airy","pastel","sáng"],"summary":"Tông sáng, vùng tối nâng nhẹ, màu mềm.","target":{"warmth":0.01,"saturation":0.23,"contrast":0.33,"brightness":0.74},"palette":["#86aaa2","#c6d1c4","#f0e8d4","#d7a9a4","#8294a5"]},
{"id":"classic","name":"Cổ điển dịu","tags":["classic","film","muted"],"summary":"Màu trung tính, hơi nhạt, tương phản vừa.","target":{"warmth":0,"saturation":0.22,"contrast":0.50,"brightness":0.49},"palette":["#3b4a44","#8b9380","#c7b6a0","#877d6d","#c5ceca"]},
{"id":"vivid","name":"Sắc màu rực","tags":["vivid","phong cảnh","tươi"],"summary":"Nhiều màu nổi, mặt sáng/tối rõ.","target":{"warmth":0.02,"saturation":0.68,"contrast":0.58,"brightness":0.59},"palette":["#256f61","#f1bf50","#db6454","#377dba","#e1dbb5"]},
{"id":"mono","name":"Đen trắng","tags":["monochrome","b&w","classic"],"summary":"Tái hiện sắc độ không màu, chú trọng highlight/shadow.","target":{"warmth":0,"saturation":0,"contrast":0.60,"brightness":0.5},"palette":["#222222","#626262","#9a9a9a","#c3c3c3","#e4e4e4"]}
]
base_f={"wb":"Auto","wb_r":0,"wb_b":0,"highlight":0,"shadow":0,"color":0,"sharpness":0,"nr":0,"clarity":0,"grain_strength":"Off","grain_size":"Small","color_chrome":"Off","color_chrome_blue":"Off","dr":"DR100","d_range_priority":"Off","exposure":0}
base_s={"pp":"Off","effect":"Off","wb":"Auto","wb_ab":0,"wb_gm":0,"contrast":0,"saturation":0,"sharpness":0,"exposure":0}
base_c={"wb":"Auto","wb_ab":0,"wb_gm":0,"contrast":0,"saturation":0,"color_tone":0,"sharp_strength":3,"sharp_fineness":"Default","sharp_threshold":"Default","htp":"Off","alo":"Disable","exposure":0}
F={
"warm-film":{"film":"CLASSIC Neg.","wb_r":2,"wb_b":-2,"highlight":-1,"shadow":0,"color":-1,"sharpness":-1,"grain_strength":"Weak","grain_size":"Small","nr":-2},
"moody":{"film":"CLASSIC CHROME","wb_r":-1,"wb_b":1,"highlight":0,"shadow":2,"color":-2,"sharpness":0,"color_chrome":"Weak","exposure":-0.3},
"airy":{"film":"ASTIA / Soft","highlight":-2,"shadow":-2,"color":-1,"sharpness":-1,"dr":"DR200","exposure":0.3},
"classic":{"film":"CLASSIC CHROME","highlight":-1,"shadow":0,"color":-1,"sharpness":-1,"grain_strength":"Weak"},
"vivid":{"film":"Velvia / Vivid","highlight":0,"shadow":1,"color":1,"sharpness":1,"color_chrome":"Weak"},
"mono":{"film":"ACROS","highlight":0,"shadow":1,"sharpness":-1,"grain_strength":"Weak","nr":-2}}
S={
"warm-film":{"style":"Portrait","wb_ab":2,"contrast":-1,"saturation":-1,"sharpness":-1},
"moody":{"style":"Standard","wb_ab":-1,"contrast":2,"saturation":-2,"sharpness":0,"exposure":-0.3},
"airy":{"style":"Portrait","contrast":-2,"saturation":-1,"sharpness":-1,"exposure":0.3},
"classic":{"style":"Standard","contrast":-1,"saturation":-1,"sharpness":-1},
"vivid":{"style":"Vivid","contrast":1,"saturation":1,"sharpness":1},
"mono":{"style":"Black & White","contrast":1,"sharpness":0}}
C={
"warm-film":{"style":"Portrait","wb_ab":2,"contrast":-1,"saturation":-1,"sharp_strength":2},
"moody":{"style":"Neutral","wb_ab":-1,"contrast":2,"saturation":-2,"sharp_strength":3,"exposure":-0.3},
"airy":{"style":"Portrait","contrast":-2,"saturation":-1,"sharp_strength":2,"alo":"Low","exposure":0.3},
"classic":{"style":"Neutral","contrast":-1,"saturation":-1,"sharp_strength":2},
"vivid":{"style":"Landscape","contrast":1,"saturation":1,"sharp_strength":4},
"mono":{"style":"Monochrome","contrast":1,"sharp_strength":3,"filter_effect":"None","toning_effect":"None"}}
recipes=[]
for c in cameras:
    for profile in profiles:
        k=profile["id"]
        table,base=(F,base_f) if c["color_system"]=="film_simulation" else (S,base_s) if c["color_system"]=="creative_style" else (C,base_c)
        settings=dict(base,**table[k])
        if k=="mono":
            for n in ("color","saturation","color_tone"):
                settings.pop(n,None)
        if settings.get("grain_strength")=="Off":settings.pop("grain_size",None)
        recipes.append({"id":c["id"]+"-"+k,"camera_id":c["id"],"profile_id":k,"tags":profile["tags"],"settings":settings,"origin":"ToneSnap original heuristic starting point","version":1})
for name,obj in [("cameras",{"schema_version":1,"cameras":cameras}),("recipes",{"schema_version":1,"color_profiles":profiles,"recipes":recipes})]:
    (root/(name+".json")).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
payload={"schema_version":1,"cameras":cameras,"color_profiles":profiles,"recipes":recipes}
(root/"catalog.js").write_text("/* Generated from cameras.json + recipes.json by data/build.py. */\n(function(g){const d="+json.dumps(payload,ensure_ascii=False,separators=(",",":"))+";if(typeof module!=='undefined'&&module.exports)module.exports=d;else g.ToneCatalog=d;})(typeof window!=='undefined'?window:globalThis);\n",encoding="utf8")
