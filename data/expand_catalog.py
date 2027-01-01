"""Add model-specific catalog + original preset starter pack after the V0.1 seed.
Run after data/build.py only to recreate sample data. JSON is the editable source.
No calibration, no copied commercial recipes, no external request.
"""
from copy import deepcopy as cp
from pathlib import Path
import json
p=Path(__file__).parent
cd=json.loads((p/'cameras.json').read_text())
rd=json.loads((p/'recipes.json').read_text())
BASE_IDS=['fuji-xs10','fuji-xt30ii','sony-zve10','canon-g7xii']
BASE_PROFS=['warm-film','moody','airy','classic','vivid','mono']
cams=[cp(c) for c in cd['cameras'] if c['id'] in BASE_IDS]
old=[cp(r) for r in rd['recipes'] if r['camera_id'] in BASE_IDS and r['profile_id'] in BASE_PROFS]
prof=[cp(x) for x in rd['color_profiles'] if x['id'] in BASE_PROFS]
assert len(cams)==4 and len(old)==24 and len(prof)==6
B={x['id']:x for x in cams};F=B['fuji-xs10'];S=B['sony-zve10'];C=B['canon-g7xii']
def num(label,min,max,step=1,note=""):return dict(label=label,type='number',min=min,max=max,step=step,note=note)
def enum(label,values,note=""):return dict(label=label,type='enum',values=values,note=note)
def add(base,id,model,aliases,**kw):
    d=cp(base);d.update(id=id,model=model,aliases=aliases,**kw);cams.append(d);return d
def fujifilm(id,model,aliases,url,spec,sensor,proc,dr,compact=False,dial=False,features=(),strength='',extra_films=()):
    lens=['Ống liền FUJINON 23mm f/2 (35mm quy đổi)'] if compact else ['Chưa chọn','XF 16–50mm f/2.8–4.8','XF 18–55mm f/2.8–4','XC 15–45mm f/3.5–5.6','XF 23mm f/2','XF / XC 35mm f/2','Ống X-mount khác']
    d=add(F,id,model,aliases,type='compact' if compact else 'mirrorless',kind='Compact · APS-C' if compact else 'Mirrorless · APS-C',sensor=sensor,processor=proc,mount='Ống kính liền' if compact else 'Fujifilm X',lens_options=lens,recommend_lens=lens[0] if compact else 'XF 16–50mm / XF 18–55mm (đa dụng); XF 35mm f/2 (chân dung)',features=['Film Simulation','Tone Curve H/S độc lập','WB Shift R/B','Grain']+list(features),strength=strength,sources=[url,spec],dr_min_iso={'DR200':dr[0],'DR400':dr[1]},menu='Chọn chế độ ảnh P/A/S/M. MENU/OK → Image Quality Setting → Film Simulation, White Balance, Tone Curve, Grain. '+('Đặt Film Simulation dial ở FS1/FS2/FS3 rồi gán mô phỏng mong muốn trong Film Simulation Dial Setting. ' if dial else '')+'Bù sáng khi AE; chọn D Range Priority Off.')
    d['settings']['dr']['note']=f'DR200: ISO từ {dr[0]}; DR400: ISO từ {dr[1]}.'
    d['settings']['film']['values']+=list(extra_films)
    return d
F['dr_min_iso']={'DR200':320,'DR400':640}; B['fuji-xt30ii']['dr_min_iso']=cp(F['dr_min_iso'])
fujifilm('fuji-x100v','X100V',['x100v','x100 v'],'https://fujifilm-dsc.com/en/manual/x100v/menu_shooting/image_quality_setting/','https://www.fujifilm-x.com/global/products/cameras/x100v/','26.1 MP · APS-C X-Trans CMOS 4','X-Processor 4',(320,640),True,features=['Ống 23mm f/2 liền','Kính ngắm hybrid'],strength='Ống liền 23mm f/2 và công cụ mô phỏng film, phù hợp người thích chụp đường phố.').get('settings')['nr']['label']='Noise Reduction'
fujifilm('fuji-x100vi','X100VI',['x100vi','x100 vi','x1006'],'https://fujifilm-dsc.com/en/manual/x100vi/menu_shooting/image_quality_setting/','https://www.fujifilm-x.com/vi-vn/products/cameras/x100vi/specifications/','40.2 MP · APS-C X-Trans CMOS 5 HR','X-Processor 5',(250,500),True,features=['Ống 23mm f/2 liền','IBIS'],strength='Dòng compact APS-C ống liền, nhiều mô phỏng film và chống rung thân máy.',extra_films=['NOSTALGIC Neg.','REALA ACE'])
fujifilm('fuji-xt5','X-T5',['xt5','x t5'],'https://fujifilm-dsc.com/en/manual/x-t5/menu_shooting/image_quality_setting/','https://www.fujifilm-x.com/global/products/cameras/x-t5/specifications/','40.2 MP · APS-C X-Trans CMOS 5 HR','X-Processor 5',(250,500),features=['IBIS','Núm chỉnh vật lý'],strength='Mirrorless cho người thích thao tác bằng núm, chỉnh JPEG chi tiết và nhiều lựa chọn ống kính.',extra_films=['NOSTALGIC Neg.'])
fujifilm('fuji-xt50','X-T50',['xt50','x t50'],'https://fujifilm-dsc.com/en/manual/x-t50/menu_shooting/image_quality_setting/','https://www.fujifilm-x.com/global/products/cameras/x-t50/specifications/','40.2 MP · APS-C X-Trans CMOS 5 HR','X-Processor 5',(250,500),dial=True,features=['IBIS','Núm Film Simulation'],strength='Thân gọn, núm mô phỏng film và chống rung; hợp người dùng JPEG thường xuyên.',extra_films=['NOSTALGIC Neg.','REALA ACE'])
fujifilm('fuji-xm5','X-M5',['xm5','x m5'],'https://fujifilm-dsc.com/en/manual/x-m5/menu_shooting/image_quality_setting/','https://www.fujifilm-x.com/global/products/cameras/x-m5/specifications/','26.1 MP · APS-C X-Trans CMOS 4','X-Processor 5',(320,640),dial=True,features=['Núm Film Simulation','Thân nhỏ'],strength='Thân nhỏ cho chụp hằng ngày hoặc video; có nhiều điều khiển JPEG và núm mô phỏng film.',extra_films=['NOSTALGIC Neg.','REALA ACE'])
# Sony old bodies: avoid unsupported Picture Profile on a6000.
d=add(S,'sony-a6000','α6000',['a6000','alpha 6000','ilce6000','sony 6000'],sensor='24.3 MP · APS-C Exmor APS HD CMOS',processor='BIONZ X',features=['Creative Style','Contrast/Saturation/Sharpness','WB Fine Adjustment','E-mount'],strength='Mirrorless E-mount đời trước; chỉnh JPEG cơ bản, phù hợp tập các kỹ thuật màu.',menu='MENU → Camera Settings → Creative Style; chọn style và điều chỉnh Contrast/Saturation/Sharpness. White Balance → sang phải để tinh chỉnh.',sources=['https://helpguide.sony.net/gbmig/45349331/v1/en/contents/TP0000518236.html','https://helpguide.sony.net/gbmig/45349331/v1/en/contents/TP0000522853.html','https://www.sony.com/electronics/support/e-mount-body/ilce-6000/specifications'])
d['settings'].pop('pp',None);d['settings']['style']['values']+=['Clear','Deep','Light','Night Scene','Autumn leaves']
d=add(S,'sony-a6400','α6400',['a6400','alpha 6400','ilce6400','sony 6400'],sensor='24.2 MP · APS-C Exmor CMOS',processor='BIONZ X',features=['Creative Style (không phải Creative Look)','Contrast/Saturation/Sharpness','WB Fine Adjustment','Picture Profile'],strength='Điều khiển JPEG theo Creative Style, dùng được nhiều ống Sony E; thích hợp chân dung và đời thường.',sources=['https://helpguide.sony.net/ilc/1810/v1/en/contents/TP0002264693.html','https://helpguide.sony.net/ilc/1810/v1/en/print.html','https://www.sony.com/electronics/support/e-mount-body-ilce-6000-series/ilce-6400/specifications'])
d['settings']['style']['values']+=['Clear','Deep','Light','Night Scene','Autumn leaves']
# New Sony bodies use entirely different color parameter model.
look=cp(S['settings']);look.pop('style');look.pop('effect');look['look']=enum('Creative Look',['ST','PT','NT','VV','VV2','FL','IN','SH','BW','SE']);look['contrast']=num('Contrast',-9,9);look['saturation']=num('Saturation',-9,9,note='Không áp dụng BW/SE.');look['look_highlight']=num('Highlights',-9,9,note='Tăng giá trị làm vùng sáng sáng hơn.');look['look_shadow']=num('Shadows',-9,9,note='Tăng giá trị làm vùng tối sáng hơn.');look['fade']=num('Fade',0,9);look['sharpness']=num('Sharpness',0,9);look['sharpness_range']=num('Sharpness Range',1,5);look['clarity']=num('Clarity',0,9);look['pp']['note']='Picture Profile Off để Creative Look hoạt động.'
for id,model,aliases,manual,wb,spec,features,strength in [
 ('sony-a6700','α6700',['a6700','alpha 6700','ilce6700'],'https://helpguide.sony.net/ilc/2320/v1/en/contents/0411B_creative_look.html','https://helpguide.sony.net/ilc/2320/v1/en/contents/0410C_white_balance.html','https://www.sony.com/electronics/support/e-mount-body/ilce-6700/specifications',['IBIS'],'Sony E thế hệ Creative Look, có chỉnh H/S và Fade riêng, chống rung thân máy.'),
 ('sony-zve10ii','ZV-E10 II',['zve10 ii','zv e10 2','zve10m2','zv-e10 mark ii'],'https://helpguide.sony.net/ilc/2430/v1/en/contents/0411B_creative_look.html','https://helpguide.sony.net/ilc/2430/v1/en/contents/0410C_white_balance.html','https://www.sony.com/electronics/support/e-mount-body-zv-e-series/zv-e10m2/specifications',['Thân hướng nội dung video'],'ZV-E10 thế hệ II có Creative Look thay vì Creative Style; chỉnh fade, vùng sáng/tối riêng.')]:
    add(S,id,model,aliases,sensor='26.0 MP · APS-C Exmor R CMOS',processor='BIONZ XR',color_system='creative_look',color_label='Creative Look',settings=cp(look),features=['Creative Look ST/PT/FL/IN/SH','Highlights/Shadows/Fade','WB Fine Adjustment']+features,strength=strength,menu='MENU → Exposure/Color → Color/Tone → Creative Look; chọn Look, sang phải chỉnh thông số. Exposure/Color → White Balance. Picture Profile Off.',sources=[manual,wb,spec])
# Canon newer compact and RF/EF-M bodies. Keep HTP nomenclature and ISO limits per manual.
g=add(C,'canon-g7xiii','PowerShot G7 X Mark III',['g7xiii','g7x3','g7x mark 3','g7x m3','g7x mark iii'],sensor='20.1 MP · 1.0-type stacked CMOS',processor='DIGIC 8',features=['Picture Style','WB Shift/Bkt.','Highlight Tone Priority','Ống zoom liền'],strength='Compact ống zoom sáng 24–100mm quy đổi, chỉnh Picture Style và WB trực tiếp.',menu='Chọn P/Av/Tv/M. MENU Shooting → Picture Style, chọn style và mở màn hình chỉnh thông số; WB Shift/Bkt. để dịch cân bằng trắng.',sources=['https://gdlp01.c-wss.com/gds/5/0300036305/04/PowerShot_G7_X_Mark_III_Advanced_User_Guide_EN.pdf#page=142','https://www.usa.canon.com/support/p/powershot-g7-x-mark-iii'])
g['settings']['htp']['note']='D+ cần ISO từ 200; ALO Disable.';g['htp_iso']=200;C['htp_iso']=400
for id,model,aliases,sensor,proc,mount,lenses,manual,wb,htp,spec in [
 ('canon-r50','EOS R50',['r50','eosr50','canon r50'],'24.2 MP · APS-C CMOS','DIGIC X','Canon RF/RF-S',['Chưa chọn','RF-S 18–45mm f/4.5–6.3 IS STM','RF 50mm f/1.8 STM','RF-S 18–150mm f/3.5–6.3 IS STM','Ống RF/RF-S khác'],'https://cam.start.canon/en/C011/manual/html/UG-05_Shooting-1_0200.html','https://cam.start.canon/en/C011/manual/html/UG-05_Shooting-1_0170.html','https://cam.start.canon/vi/C011/manual/html/UG-05_Shooting-1_0130.html','https://www.usa.canon.com/support/p/eos-r50'),
 ('canon-m50ii','EOS M50 Mark II',['m50ii','m50 mark 2','eos m50 ii','m50 m2','m50 mark ii'],'24.1 MP · APS-C CMOS','DIGIC 8','Canon EF-M',['Chưa chọn','EF-M 15–45mm f/3.5–6.3 IS STM','EF-M 22mm f/2 STM','EF-M 32mm f/1.4 STM','Ống EF-M khác'],'https://cam.start.canon/en/C007/manual/html/UG-06_Shooting-1_0140.html','https://cam.start.canon/en/C007/manual/html/UG-06_Shooting-1_0100.html','https://cam.start.canon/en/C007/manual/html/UG-06_Shooting-1_0090.html','https://www.cla.canon.com/en/p/eos-m50-mark-ii')]:
    d=add(C,id,model,aliases,type='mirrorless',kind='Mirrorless · APS-C',sensor=sensor,processor=proc,mount=mount,lens_options=lenses,recommend_lens=lenses[1]+' (đa dụng); '+lenses[2]+' (chân dung/thiếu sáng)',features=['Picture Style','WB Shift/Bkt.','Highlight Tone Priority',mount],strength='Máy APS-C thay ống kính, cho chỉnh màu JPEG bằng Picture Style; cần chọn lens đúng ngàm '+mount+'.',menu='Chọn P/Av/Tv/M → MENU Shooting → Picture Style, chọn preset, INFO để chỉnh từng tham số. WB Shift/Bkt. để dịch màu; giữ HDR mode/PQ tắt khi cần điều khiển JPEG thủ công.',sources=[manual,wb,htp,spec],htp_iso=200)
    d['settings']['contrast']=num('Contrast',-4,4);d['settings']['saturation']=num('Saturation',-4,4);d['settings']['color_tone']=num('Color tone',-4,4,note='Âm đỏ hơn, dương vàng hơn; không áp dụng Monochrome.')
    d['settings']['htp']=enum('Highlight Tone Priority',['Disable','Enable'],'Enable cần ISO từ 200. ALO Disable.')
# Nikon Picture Control, conservative integer values in the supported controls.
nik={
 'control':enum('Picture Control',['Standard','Neutral','Vivid','Monochrome','Portrait','Landscape','Flat']),
 'wb':enum('White Balance',['Auto (Keep overall atmosphere)','Auto (Keep warm lighting colors)','Direct sunlight','Cloudy','Shade','Flash']),
 'wb_ab':num('WB Fine-tuning · A/B',-2,2,note='Dịch theo hướng A amber hoặc B blue trên lưới.'),
 'wb_gm':num('WB Fine-tuning · G/M',-2,2,note='Dịch theo hướng G green hoặc M magenta trên lưới.'),
 'quick_sharp':num('Quick sharp',-2,2,note='MVP dùng giá trị bảo thủ và không ghi đè từng tham số sharpen/clarity.'),
 'contrast':num('Contrast',-2,2),
 'brightness':num('Brightness',-1,1),
 'saturation':num('Saturation',-2,2,note='Không áp dụng Monochrome.'),
 'hue':num('Hue',-2,2,note='Không áp dụng Monochrome.'),
 'ad_lighting':enum('Active D-Lighting',['Off','Low'],note='Off để chủ động kiểm soát tương phản.'),
 'exposure':cp(F['settings']['exposure'])
}
for id,model,aliases,manual,wb,spec,feature in [
 ('nikon-zfc','Z fc',['zfc','z fc','nikon zfc'],'https://onlinemanual.nikonimglib.com/zfc/en/07-02.html','https://onlinemanual.nikonimglib.com/zfc/en/09-03-10.html','https://www.nikonusa.com/press-room/z-fc','Núm chỉnh retro'),
 ('nikon-z30','Z 30',['z30','z 30','nikon z30'],'https://onlinemanual.nikonimglib.com/z30/en/07-02.html','https://onlinemanual.nikonimglib.com/z30/en/09-03-10.html','https://www.nikonusa.com/p/z-30/1737/overview','Thân nhỏ')]:
    cams.append(dict(id=id,brand='Nikon',model=model,aliases=aliases,type='mirrorless',kind='Mirrorless · APS-C (DX)',sensor='20.9 MP · DX CMOS',processor='EXPEED 6',mount='Nikon Z',color_system='picture_control',color_label='Picture Control',settings=cp(nik),lens_options=['Chưa chọn','NIKKOR Z DX 16–50mm f/3.5–6.3 VR','NIKKOR Z DX 24mm f/1.7','NIKKOR Z 40mm f/2','Ống Nikon Z khác'],recommend_lens='Z DX 16–50mm VR (đa dụng); Z DX 24mm f/1.7 (đời thường/thiếu sáng)',features=['Picture Control','Contrast/Brightness/Saturation/Hue','WB Fine-tuning','Quick sharp',feature],strength='Nikon Picture Control cho phép chỉnh màu JPEG với các preset và thông số chi tiết; dùng lens ngàm Z tương thích.',menu='Chọn chế độ P/S/A/M. Menu ảnh → Set Picture Control, chọn preset rồi chỉnh Quick sharp/Contrast/Brightness/Saturation. White balance → chọn Auto và fine-tune A/B/G/M. Active D-Lighting tùy công thức.',sources=[manual,wb,spec]))
# Model-level seed library (all original suggestions).
extra_profiles=[
 dict(id='sunset',name='Nắng chiều vàng',tags=['hoàng hôn','golden hour','ấm'],summary='Vàng cam nhẹ, giữ chi tiết trời, hợp ánh nắng xiên chiều muộn.',target=dict(warmth=.23,saturation=.49,contrast=.53,brightness=.54),palette=['#624238','#b86c41','#ebba72','#e4c6a0','#716a53'],category='Ấm & film',shooting_tip='Chụp lúc nắng thấp, để ánh sáng xiên hoặc ngược nhẹ. Giảm bù sáng nếu trời mất chi tiết.'),
 dict(id='flash-retro',name='Flash retro 2000s',tags=['retro','compact','flash','tiệc'],summary='Cảm giác ảnh tiệc máy compact, sắc độ rõ, màu ấm vừa; phụ thuộc flash thật.',target=dict(warmth=.09,saturation=.42,contrast=.68,brightness=.57),palette=['#473f3d','#eda88d','#e9d7bd','#566d71','#9b7a70'],category='Đời thường',shooting_tip='Tông màu chỉ là phần màu; muốn hiệu ứng flash trực diện phải có đèn flash tương thích và chỉnh phơi sáng theo thực tế. Không bật flash tự động từ app.'),
 dict(id='peach-skin',name='Hồng đào dịu',tags=['chân dung','da','pastel','portrait'],summary='Da hồng ấm, độ bão hòa dịu, highlight mềm.',target=dict(warmth=.12,saturation=.27,contrast=.35,brightness=.65),palette=['#8c6c64','#d8a89e','#f0d4c2','#cbbfa7','#b58e91'],category='Sáng & pastel',shooting_tip='Chụp ánh sáng tán xạ hoặc gần cửa sổ; giảm shift nếu da quá hồng.'),
 dict(id='forest-matte',name='Rừng xanh matte',tags=['xanh','rừng','muted','travel'],summary='Xanh trầm hơi matte, sắc độ mịn, hợp ngày nhiều mây.',target=dict(warmth=-.05,saturation=.28,contrast=.43,brightness=.43),palette=['#263c35','#536d59','#89947d','#b6b3a0','#73675b'],category='Trầm & cinematic',shooting_tip='Chọn bóng râm đều, thử giảm bão hòa nếu lá quá rực.')
]
attr={
'warm-film':('Ấm & film','Chụp đường phố, quán cà phê hoặc trong bóng râm sáng; kiểm tra da và vùng trắng.'),
'moody':('Trầm & cinematic','Chụp ánh sáng một phía, giữ vùng tối chủ động; đừng để chủ thể mất chi tiết.'),
'airy':('Sáng & pastel','Chụp nơi sáng mềm, hậu cảnh gọn; giữ highlight không cháy.'),
'classic':('Ấm & film','Phù hợp đời thường ánh sáng tự nhiên; chụp RAW+JPEG để giữ bản gốc.'),
'vivid':('Đời thường','Phù hợp thiên nhiên nhiều màu; giảm màu nếu da hoặc hoa quá bão hòa.'),
'mono':('Đen trắng','Tập nhìn hình khối và tương phản; dùng RAW+JPEG để giữ ảnh màu.')}
for x in prof:x.update(category=attr[x['id']][0],shooting_tip=attr[x['id']][1],auto_detect=True,example_status='illustration')
for x in extra_profiles:x.update(auto_detect=False,example_status='illustration')
prof+=extra_profiles
# Distinct per-family base presets. Existing four × six are preserved verbatim.
seed={ (r['camera_id'],r['profile_id']):r['settings'] for r in old}
new_f={
 'sunset':dict(film='CLASSIC CHROME',wb='Daylight',wb_r=3,wb_b=-2,highlight=-1,shadow=0,color=1,sharpness=0,dr='DR200',grain_strength='Weak',grain_size='Small',exposure=-.3),
 'flash-retro':dict(film='CLASSIC Neg.',wb_r=1,wb_b=-1,highlight=1,shadow=1,color=1,grain_strength='Weak',grain_size='Small',sharpness=0,exposure=0),
 'peach-skin':dict(film='PRO Neg. Std',wb_r=2,wb_b=-1,highlight=-2,shadow=-1,color=-1,sharpness=-2,clarity=-1,exposure=.3),
 'forest-matte':dict(film='CLASSIC CHROME',wb_r=-1,wb_b=1,highlight=-1,shadow=-1,color=-2,sharpness=-1,grain_strength='Weak',grain_size='Small',exposure=-.3)
}
new_s={
 'sunset':dict(style='Sunset',wb='Daylight',wb_ab=1,contrast=0,saturation=1,sharpness=0,exposure=-.3),
 'flash-retro':dict(style='Standard',wb_ab=1,contrast=2,saturation=0,sharpness=1,exposure=0),
 'peach-skin':dict(style='Portrait',wb_ab=1,wb_gm=1,contrast=-2,saturation=-1,sharpness=-1,exposure=.3),
 'forest-matte':dict(style='Standard',wb_ab=-1,contrast=-1,saturation=-2,sharpness=-1,exposure=-.3)
}
new_c={
 'sunset':dict(style='Landscape',wb='Daylight',wb_ab=2,contrast=0,saturation=1,sharp_strength=3,exposure=-.3),
 'flash-retro':dict(style='Standard',wb_ab=1,contrast=2,saturation=0,sharp_strength=4,exposure=0),
 'peach-skin':dict(style='Portrait',wb_ab=1,wb_gm=1,contrast=-2,saturation=-1,color_tone=-1,sharp_strength=2,exposure=.3),
 'forest-matte':dict(style='Neutral',wb_ab=-1,contrast=-1,saturation=-2,sharp_strength=2,exposure=-.3)
}
lookbase=dict(look='ST',pp='Off',wb='Auto',wb_ab=0,wb_gm=0,contrast=0,look_highlight=0,look_shadow=0,fade=0,saturation=0,sharpness=3,sharpness_range=3,clarity=1,exposure=0)
lookup={
 'warm-film':dict(look='FL',wb_ab=2,contrast=-1,look_highlight=-2,look_shadow=1,fade=2,saturation=-1,sharpness=3,clarity=0),
 'moody':dict(look='FL',wb_ab=-1,contrast=2,look_highlight=-1,look_shadow=-2,fade=0,saturation=-2,exposure=-.3),
 'airy':dict(look='SH',contrast=-2,look_highlight=-1,look_shadow=2,fade=1,saturation=-1,sharpness=2,clarity=0,exposure=.3),
 'classic':dict(look='IN',contrast=-1,fade=2,saturation=-1,sharpness=2),
 'vivid':dict(look='VV',contrast=1,saturation=1,sharpness=4,clarity=2),
 'mono':dict(look='BW',contrast=2,look_highlight=-1,look_shadow=-1,sharpness=3),
 'sunset':dict(look='ST',wb='Daylight',wb_ab=2,look_highlight=-2,contrast=1,saturation=1,exposure=-.3),
 'flash-retro':dict(look='ST',wb_ab=1,contrast=3,fade=1,saturation=0,sharpness=4,clarity=2),
 'peach-skin':dict(look='PT',wb_ab=1,wb_gm=1,contrast=-2,look_highlight=-1,look_shadow=1,sharpness=2,clarity=0,exposure=.3),
 'forest-matte':dict(look='IN',wb_ab=-1,contrast=-2,look_shadow=1,fade=2,saturation=-2,sharpness=2,clarity=0)
}
nikbase=dict(control='Standard',wb='Auto (Keep overall atmosphere)',wb_ab=0,wb_gm=0,quick_sharp=0,contrast=0,brightness=0,saturation=0,hue=0,ad_lighting='Off',exposure=0)
nikup={
 'warm-film':dict(control='Neutral',wb_ab=2,contrast=-1,saturation=-1,quick_sharp=-1),
 'moody':dict(control='Standard',wb_ab=-1,contrast=2,brightness=-1,saturation=-2,exposure=-.3),
 'airy':dict(control='Portrait',contrast=-2,brightness=1,saturation=-1,quick_sharp=-1,exposure=.3),
 'classic':dict(control='Neutral',contrast=-1,saturation=-1),
 'vivid':dict(control='Vivid',contrast=1,saturation=1,quick_sharp=1),
 'mono':dict(control='Monochrome',contrast=1),
 'sunset':dict(control='Landscape',wb='Direct sunlight',wb_ab=1,contrast=1,saturation=1,exposure=-.3),
 'flash-retro':dict(control='Standard',wb_ab=1,contrast=2,quick_sharp=1),
 'peach-skin':dict(control='Portrait',wb_ab=1,wb_gm=1,contrast=-2,brightness=1,saturation=-1,quick_sharp=-1,exposure=.3),
 'forest-matte':dict(control='Flat',wb_ab=-1,contrast=-1,saturation=-2,quick_sharp=-1,exposure=-.3)
}
# For new profiles start from the relevant family seed, reset fields rather than inheriting grain etc.
basef=cp(seed[('fuji-xs10','classic')]);basef.update(wb='Auto',wb_r=0,wb_b=0,highlight=0,shadow=0,color=0,sharpness=0,nr=0,clarity=0,grain_strength='Off',color_chrome='Off',color_chrome_blue='Off',dr='DR100',exposure=0);basef.pop('grain_size',None)
bases=cp(seed[('sony-zve10','classic')]);bases.update(wb='Auto',wb_ab=0,wb_gm=0,contrast=0,saturation=0,sharpness=0,exposure=0)
basec=cp(seed[('canon-g7xii','classic')]);basec.update(wb='Auto',wb_ab=0,wb_gm=0,contrast=0,saturation=0,color_tone=0,sharp_strength=3,htp='Off',alo='Disable',exposure=0)
recipes=[]
for c in cams:
    for x in prof:
        k=x['id'];family=c['color_system'];mid=c['id']
        if (mid,k) in seed:s=cp(seed[(mid,k)])
        elif family=='film_simulation':
            s=cp(seed[('fuji-xs10',k)]) if k in BASE_PROFS else dict(basef,**new_f[k])
            if k=='warm-film' and 'NOSTALGIC Neg.' in c['settings']['film']['values']:s.update(film='NOSTALGIC Neg.',wb_r=1,wb_b=-1)
            if k=='classic' and 'REALA ACE' in c['settings']['film']['values']:s.update(film='REALA ACE',grain_strength='Weak')
        elif family=='creative_style':
            s=cp(seed[('sony-zve10',k)]) if k in BASE_PROFS else dict(bases,**new_s[k])
            if mid in ('sony-a6000','sony-a6400') and k=='airy':s['style']='Light'
            if mid=='sony-a6000':s.pop('pp',None)
        elif family=='creative_look':s=dict(lookbase,**lookup[k])
        elif family=='picture_style':
            s=cp(seed[('canon-g7xii',k)]) if k in BASE_PROFS else dict(basec,**new_c[k])
            if mid in ('canon-r50','canon-m50ii'):s['htp']='Disable'
        elif family=='picture_control':s=dict(nikbase,**nikup[k])
        else:raise ValueError(family)
        if k=='mono':
            for key in ('color','saturation','color_tone','hue'):s.pop(key,None)
        if s.get('grain_strength')=='Off':s.pop('grain_size',None)
        assert all(key in c['settings'] for key in s),(mid,s)
        recipes.append(dict(id=mid+'-'+k,camera_id=mid,profile_id=k,tags=x['tags'],settings=s,origin='ToneSnap original heuristic starting point',version=1))
for filename,db in [('cameras',dict(schema_version=1,cameras=cams)),('recipes',dict(schema_version=1,color_profiles=prof,recipes=recipes))]:
    (p/(filename+'.json')).write_text(json.dumps(db,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
print('camera models',len(cams),'presets',len(prof),'recipe settings',len(recipes))
