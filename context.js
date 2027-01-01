(function(g){
"use strict";
const E=typeof module!=="undefined"&&module.exports?require("./engine.js"):g.ToneEngine;
const fields={
 scene:[["unknown","Chưa rõ","Unknown"],["portrait","Chân dung","Portrait"],["street","Đường phố / đời thường","Street / everyday"],["landscape","Phong cảnh","Landscape"],["detail","Tĩnh vật / cận cảnh","Still life / close-up"],["action","Chuyển động","Action"]],
 light:[["unknown","Chưa rõ","Unknown"],["direct","Nắng trực tiếp","Direct sunlight"],["golden","Nắng thấp / hoàng hôn","Low sun / golden hour"],["shade","Bóng râm / nhiều mây","Open shade / overcast"],["window","Ánh cửa sổ","Window light"],["indoor","Đèn trong nhà","Indoor lighting"],["night","Đêm / ánh yếu","Night / low light"]],
 direction:[["unknown","Chưa rõ","Unknown"],["front","Chính diện","Front light"],["side","Xiên bên","Side light"],["back","Ngược sáng","Backlight"],["diffuse","Tán xạ mềm","Soft diffuse"]],
 flash:[["unknown","Chưa chọn","Not decided"],["auto","Để ToneSnap gợi ý","Let ToneSnap suggest"],["on","Bật flash","Flash on"],["off","Tắt flash","Flash off"]],
 edit:[["unknown","Không biết ảnh mẫu đã chỉnh chưa","Unknown editing status"],["no","Ảnh gốc / JPEG chưa chỉnh","Original / unedited JPEG (stated)"],["yes","Có hậu kỳ","Edited (stated)"]],
 blur:[["unknown","Chưa rõ","Unknown"],["strong","Xóa phông mạnh","Strong background blur"],["soft","Xóa phông nhẹ","Soft background blur"],["deep","Rõ cả hậu cảnh","Sharp background"]],
 motion:[["unknown","Chưa rõ","Unknown"],["still","Tĩnh / ít chuyển động","Still / slow"],["moving","Người hoặc vật chuyển động","Moving person / subject"]]
};
function blank(){return {...Object.fromEntries(Object.keys(fields).map(k=>[k,"unknown"])),focal:null,max_aperture:null,ref_flash:"unknown",ref_light:"unknown",ref_direction:"unknown",ref_blur:"unknown",metadata:null,reference_profile:null};}
const normalNum=(x,min,max)=>x===null||x===undefined||x===""||!Number.isFinite(+x)?null:Math.max(min,Math.min(max,+x));
const cleanStr=(x,n=80)=>typeof x==="string"?x.replace(/[\u0000-\u001f\u007f]/g,"").trim().slice(0,n):null;
const validNum=(x,min,max)=>typeof x==="number"&&Number.isFinite(x)&&x>=min&&x<=max?x:null;
function cleanMeta(m){if(!m||typeof m!=="object")return null;const out={make:cleanStr(m.make),model:cleanStr(m.model),lens:cleanStr(m.lens),focal:validNum(m.focal,1,3000),aperture:validNum(m.aperture,0.5,128),iso:validNum(m.iso,1,2048000),shutter:validNum(m.shutter,0.000001,3600),flash:typeof m.flash==="boolean"?m.flash:null,software_present:m.software_present===true,ev:validNum(m.ev,-20,20)};return Object.entries(out).some(([k,v])=>v!==null&&v!==false)||out.flash===false?out:null;}
function sanitize(raw){const o=blank(),r=raw&&typeof raw==="object"?raw:{};for(const k of Object.keys(fields)){if(fields[k].some(x=>x[0]===r[k]))o[k]=r[k];}for(const k of ["flash","light","direction","blur"]){const v=r["ref_"+k];if(fields[k].some(x=>x[0]===v)&&!(k==="flash"&&v==="auto"))o["ref_"+k]=v;}o.focal=normalNum(r.focal,4,1600);o.max_aperture=normalNum(r.max_aperture,0.7,32);o.metadata=cleanMeta(r.metadata);o.reference_profile=typeof r.reference_profile==="string"&&/^[a-z-]{1,40}$/.test(r.reference_profile)?r.reference_profile:null;return o;}
function lensInfo(name,c){
 const s=String(name||""),mm=s.match(/(\d+(?:\.\d+)?)(?:[–-](\d+(?:\.\d+)?))?mm/i),f=s.match(/f\/(\d+(?:\.\d+)?)(?:[–-](\d+(?:\.\d+)?))?/i);
 // Canon compact lens numbers displayed in equivalent mm: do not treat them as actual focal lengths.
 const equivalent=/quy đổi/.test(s)&&!(c?.id?.startsWith("fuji-x100"));
 return {focalMin:equivalent&&c?.id?.startsWith("canon-g7x")?8.8:mm&&!equivalent?+mm[1]:null,focalMax:equivalent&&c?.id?.startsWith("canon-g7x")?36.8:mm&&!equivalent?+(mm[2]||mm[1]):null,apMin:f?+f[1]:null,apTele:f?+(f[2]||f[1]):null,variable:!!(f&&f[2]),equivalent};
}
const tr=(lang,vi,en)=>lang==="en"?en:vi;
const apertureSteps=[0.7,0.8,0.9,1,1.1,1.2,1.4,1.6,1.7,1.8,2,2.2,2.5,2.8,3.2,3.5,4,4.5,4.8,5,5.6,6.3,7.1,8,9,10,11,13,16,18,20,22,25,29,32];
function contextualRecipe(r,c,raw){
 if(!r||!c)return r;
 const x=sanitize(raw),settings={...r.settings};
 const wb=c.settings.wb?.values||[], oldWB=settings.wb;
 // Use target environment as a starting point, only when the catalog supports the value.
 if(wb.includes(oldWB)&&/^Auto/.test(oldWB)){
   let candidate=null;
   if(x.flash==="on"&&wb.includes("Flash"))candidate="Flash";
   else if(x.flash!=="on"&&(x.light==="direct"||x.light==="golden"))candidate=wb.includes("Daylight")?"Daylight":wb.includes("Direct sunlight")?"Direct sunlight":null;
   if(candidate)settings.wb=candidate;
 }
 if(x.light==="direct"&&x.direction==="back"){
   if("highlight" in settings)settings.highlight=Math.max(c.settings.highlight.min,Math.min(settings.highlight,-1));
   if("look_highlight" in settings)settings.look_highlight=Math.max(c.settings.look_highlight.min,Math.min(settings.look_highlight,-1));
 }
 return E.validateSettings(c,settings)?{...r,settings}:r;
}
function makePlan(raw,c,r,lang="vi"){
 const x=sanitize(raw),L=(vi,en)=>tr(lang,vi,en),profile=r?.profile_id||"classic",s=r?.settings||{},li=lensInfo(r?.lens,c);
 const flags=[],light=[],focus=[],post=[],confidence=[];
 let flash=x.flash;
 const referenceFlash=x.ref_flash!=="unknown"?x.ref_flash:typeof x.metadata?.flash==="boolean"?(x.metadata.flash?"on":"off"):null;
 if(flash==="unknown"||flash==="auto"){flash=referenceFlash||((profile==="flash-retro"||x.light==="night"&&x.scene==="portrait")?"on":"off");if(referenceFlash)flags.push(L("Flash gợi ý đang theo dữ liệu ảnh mẫu đã khai báo hoặc EXIF; vẫn phải phù hợp cảnh thực tế.","Suggested flash follows stated reference information or EXIF; confirm it suits the real scene."));}
 const possibleFlash=!["fuji-xm5","sony-zve10","sony-zve10ii","nikon-zfc","nikon-z30","sony-a6700", "fuji-xt5"].includes(c?.id);
 const fill=x.direction==="back"||x.light==="direct";
 let flashText=flash==="on"?L(fill?"Bật / fill flash":"Bật flash",fill?"On / fill flash":"Flash on"):L("Tắt flash","Flash off");
 let shutter=x.motion==="moving"||x.scene==="action"?[500,1000]:x.scene==="portrait"?[125,500]:x.scene==="landscape"?[125,250]:[60,250];
 if(x.light==="direct"||x.light==="golden")shutter=x.motion==="moving"||x.scene==="action"?[500,2000]:[250,2000];
 else if(x.light==="night"||x.light==="indoor")shutter=x.motion==="moving"||x.scene==="action"?[250,500]:[60,125];
 let mode=c?.brand==="Canon"?"Av":"A",minA=li.apMin;
 if(flash==="on")mode="M";
 if(x.max_aperture!==null)minA=Math.max(x.max_aperture,li.apMin||0);
 if(li.variable&&x.focal!==null&&li.focalMax&&x.focal>=li.focalMax-0.01)minA=Math.max(minA||0,li.apTele);
 if(li.variable&&x.focal===null&&x.max_aperture===null)minA=li.apTele;
 if(x.focal!==null&&li.focalMin&&(x.focal<li.focalMin||x.focal>li.focalMax))flags.push(L("Tiêu cự nhập nằm ngoài khoảng của lens đã chọn; kiểm tra lại.","Entered focal length is outside the selected lens range; double-check it."));
 if(li.variable&&x.max_aperture===null)flags.push(L("Lens zoom khẩu thay đổi: dùng khẩu tối đa thực tế hiển thị trên máy tại tiêu cự đang chụp.","Variable-aperture zoom: check the maximum aperture available at the current focal length."));
 let desired=x.blur==="deep"||x.scene==="landscape"?[5.6,8]:x.blur==="strong"||x.scene==="portrait"?[1.8,2.8]:x.blur==="soft"?[2.8,5.6]:[4,5.6];
 if(x.scene==="detail"&&x.blur!=="strong")desired=[4,8];
 const supportedAperture=n=>apertureSteps.find(a=>a>=Math.max(n,minA||0))||Math.max(n,minA||0);
 const ap=[supportedAperture(desired[0]),supportedAperture(Math.max(desired[1],minA||0))];
 if(!minA)flags.push(L("Khẩu độ chỉ là mục tiêu; chưa có khẩu tối đa của lens thật.","Aperture is a target only; the actual lens maximum is unknown."));
 if(minA&&minA>desired[0]&&x.blur==="strong")flags.push(L("Lens này không mở được đến khẩu mục tiêu: tăng khoảng cách hậu cảnh hoặc dùng tiêu cự dài hơn ở cùng khung hình.","The lens cannot open to the target aperture: separate the background further or try a longer focal length at similar framing."));
 let minISO=Math.max(c?.dr_min_iso?.[s.dr]||0,["D+","Enable"].includes(s.htp)?c?.htp_iso||200:0,1);
 let iso=x.light==="direct"||x.light==="golden"?[100,400]:x.light==="shade"||x.light==="window"?[200,800]:x.light==="night"?[800,3200]:x.light==="indoor"?[400,1600]:[200,1600];
 let base=c?.id?.startsWith("canon-g7x")?125:c?.id?.startsWith("fuji-x100vi")||c?.id==="fuji-xt5"||c?.id==="fuji-xt50"?125:c?.brand==="Fujifilm"?160:100;minISO=Math.max(minISO,base);
 iso=[Math.max(iso[0],minISO),Math.max(iso[1],minISO)];
 if(c?.dr_min_iso?.[s.dr])flags.push(L(s.dr+" yêu cầu ISO tối thiểu "+minISO+".",s.dr+" requires ISO "+minISO+" or higher."));
 if(["D+","Enable"].includes(s.htp))flags.push(L("Highlight Tone Priority yêu cầu ISO tối thiểu "+minISO+".","Highlight Tone Priority requires ISO "+minISO+" or higher."));
 let syncText=null;
 if(flash==="on"){
   if(c?.id==="fuji-xs10"){shutter=[60,125];syncText=L("X-S10: đồng bộ flash thường 1/180 giây hoặc chậm hơn; HSS chỉ với đèn tương thích.","X-S10: normal flash sync is 1/180 s or slower; HSS requires compatible equipment.");}
   else{shutter=[60,125];syncText=L("Đây là khoảng khởi điểm thận trọng; xác nhận tốc độ đồng bộ của thân máy, màn trập và đèn. Flash HSS hoặc màn trập lá có điều kiện riêng.","This is a conservative starting range; confirm the body's shutter and flash sync limit. HSS or leaf shutters have specific requirements.");}
   if(x.light==="direct"||x.light==="golden")flags.push(L("Với nắng sáng và flash thường, khẩu lớn có thể làm cháy nền ở tốc độ đồng bộ. Hạ ISO trong giới hạn máy, khép khẩu hoặc đổi bóng râm; ND/HSS tương thích có thể hỗ trợ nhưng giảm tầm flash.","In bright sun at normal flash sync, a wide aperture may clip the background. Lower ISO within camera limits, stop down or move to shade; compatible ND/HSS may help but reduces flash reach."));
   if(x.motion==="moving"||x.scene==="action")flags.push(L("Flash ở tốc độ đồng bộ thường có thể còn vệt chuyển động từ ánh sáng môi trường; dùng HSS tương thích hoặc kiểm soát ánh sáng môi trường.","Normal flash sync may leave ambient motion blur; use compatible HSS or control ambient light."));
   light.push(L(fill?"Dùng flash làm fill nhẹ để nâng bóng trên mặt; thử TTL và chỉnh công suất sau một ảnh test.":"Dùng TTL hoặc công suất thấp rồi tăng dần; tránh cháy da và vùng trắng.",fill?"Use flash as gentle fill; start with TTL and adjust after a test frame.":"Start with TTL or low power and build up; protect faces and white areas."));
   flags.push(possibleFlash?L("Kiểm tra đèn flash tương thích và dùng màn trập cho phép flash; tránh mặc định electronic shutter.","Check compatible flash and a flash-capable shutter; do not assume electronic shutter supports flash."):L("Model này không có flash bật lên; cần đèn ngoài tương thích. Kiểm tra màn trập và hot shoe.","This model has no pop-up flash; a compatible external flash is needed. Check shutter and hot shoe."));
 }else light.push(L("Tắt flash để giữ hướng ánh sáng tự nhiên. Nếu mặt quá tối, thử tấm hắt hoặc đổi vị trí trước.","Keep flash off to preserve the natural light direction. If the face is dark, try a reflector or reposition first."));
 if(flash==="off"&&profile==="flash-retro")flags.push(L("Tone retro có thể tái tạo màu gần đúng nhưng tắt flash sẽ không cho hiệu ứng bóng đổ/ánh sáng flash trực diện.","The retro palette can be approximated, but flash-off will not reproduce direct-flash lighting and shadows."));
 const l={
 direct:L("Nắng mạnh: chuyển sang bóng râm sáng nếu cần da mềm; tránh vùng trắng cháy.","Hard sun: use open shade for softer skin; protect clipped highlights."),
 golden:L("Chụp lúc nắng thấp, để nguồn sáng xiên hoặc sau vai, giữ chi tiết tóc và bầu trời.","Shoot with low sun from the side or behind the shoulder; protect hair and sky highlights."),
 shade:L("Dùng bóng râm sáng hoặc mây làm nguồn tán xạ; chọn nền cùng tông để dễ kiểm soát màu.","Use open shade or clouds as diffuse light; select a matching background palette."),
 window:L("Đặt người cạnh cửa sổ khoảng 0,5–1,5 m, xoay mặt về nguồn sáng; rèm trắng làm mềm sáng.","Place the subject about 0.5–1.5 m from a window, turned toward it; use a sheer curtain."),
 indoor:L("Chọn một nguồn sáng chủ đạo; đèn nhiều màu nhiệt làm WB khó đồng nhất.","Choose one dominant light source; mixed color temperatures complicate white balance."),
 night:L("Tìm nguồn sáng ổn định, ưu tiên giữ mặt rõ; nếu vật tĩnh mới cân nhắc chống rung/tripod.","Find a stable light; keep the face clear. Use stabilization/tripod for still subjects only."),
 unknown:L("Chưa khai báo ánh sáng mục tiêu: chụp thử một ảnh, xem histogram và vùng da trước.","Target lighting is unknown: take a test frame and inspect skin and histogram first.")
 };light.unshift(l[x.light]);
 if(x.direction==="back")light.push(L("Ngược sáng: đo mặt, nâng bóng với phản quang hoặc fill; tránh làm cháy nền trời.","Backlight: meter the face; add reflector/fill without clipping the sky."));
 else if(x.direction==="side")light.push(L("Ánh xiên giúp nổi khối; xoay nhẹ mặt để điều chỉnh bóng mũi và mắt.","Side light adds shape; turn the face slightly to adjust nose and eye shadows."));
 else if(x.direction==="front")light.push(L("Ánh chính diện ít bóng; giữ nguồn sáng mềm nếu cần da dịu.","Front light reduces shadows; use a soft source for gentle skin."));
 else if(x.direction==="diffuse")light.push(L("Ánh tán xạ làm giảm tương phản; giữ chủ thể cách xa nền để nổi bật.","Diffuse light lowers contrast; keep subject separated from background."));
 if(x.focal!==null){let factor=c?.id?.startsWith("canon-g7x")?2.7:c?.brand==="Canon"?1.6:c?1.5:null;
 const eq=factor?Math.round(factor*x.focal):null;
 focus.push(eq?L("Tiêu cự "+x.focal+" mm thực ≈ "+eq+" mm quy đổi; khung hình và khoảng cách đứng ảnh hưởng độ xóa phông.","Actual "+x.focal+" mm ≈ "+eq+" mm equivalent; framing and shooting distance affect blur."):L("Bạn chọn "+x.focal+" mm thực; chưa có hệ số crop do chưa chọn thân máy.","You selected "+x.focal+" mm actual focal length; crop factor is unknown without the camera body."));
 }
 if(x.blur==="strong")focus.push(L("Đặt nền xa chủ thể khoảng 3–5 m nếu có chỗ; tiến gần vừa đủ, lấy nét mắt; dùng đầu tele nếu lens cho phép.","If space allows, keep background about 3–5 m behind the subject; move closer, focus on eyes, and try the telephoto end of the lens."));
 else if(x.blur==="soft")focus.push(L("Để nền cách 1,5–3 m, lấy nét chủ thể; cân nhắc f/2.8–5.6 tùy lens và khoảng cách.","Keep background about 1.5–3 m away; focus on subject; consider f/2.8–5.6 depending on lens and distances."));
 else if(x.blur==="deep")focus.push(L("Bố trí chủ thể và nền gần cùng mặt phẳng nét; dùng khẩu nhỏ hơn, kiểm tra nhiễu xạ.","Arrange subject and background closer to the focus plane; stop down and check diffraction."));
 else focus.push(L("Chưa chọn xóa phông; cân bằng rõ chủ thể và hậu cảnh qua ảnh test. Độ mờ còn phụ thuộc khoảng cách, tiêu cự và cảm biến.","Blur goal is unknown; balance subject and background in a test. Blur also depends on distance, focal length and sensor size."));
 if(x.edit==="yes")post.push(L("Ảnh mẫu có hậu kỳ theo khai báo: màu JPEG tại máy có thể chưa đủ. Chụp RAW+JPEG nếu có; chỉnh riêng vùng da/bầu trời, curves và HSL sau khi chụp.","Reference is stated as edited: an in-camera JPEG may not suffice. Capture RAW+JPEG if available, then adjust skin/sky, curves and HSL separately."));
 else if(x.edit==="no")post.push(L("Ưu tiên JPEG SOOC: áp dụng công thức, kiểm tra WB và histogram, không giả định cần preset hậu kỳ.","Prioritize SOOC JPEG: apply the recipe, check WB and histogram; do not assume a post-processing preset is needed."));
 else post.push(L("Chưa biết ảnh mẫu đã hậu kỳ chưa. Grain, glow hoặc mờ có thể do ánh sáng, lens, chỉnh sửa hoặc nén; không suy ra quy trình chính xác.","Editing status unknown. Grain, glow and blur could come from lighting, lens, editing or compression; the exact workflow cannot be inferred."));
 if(profile==="warm-film"||profile==="forest-matte")post.push(L("Nếu muốn hạt phim thêm, thử nhẹ sau khi chụp; ảnh gốc có thể không dùng grain.","For more film grain, add a subtle amount after shooting; the reference may not have used grain."));
 if(x.ref_light!=="unknown"&&x.light==="unknown")confidence.push(L("Bạn đã khai ánh sáng ảnh mẫu; chọn lại điều kiện mục tiêu để tạo thiết lập phù hợp, không tự coi hai cảnh giống nhau.","Reference lighting is stated; choose the target lighting to get a suitable plan, rather than assuming both scenes match."));
 if(x.ref_flash!=="unknown"&&typeof x.metadata?.flash==="boolean"&&(x.ref_flash==="on")!==x.metadata.flash)confidence.push(L("Flash khai báo khác EXIF; xem lại ảnh gốc. ToneSnap giữ hai nguồn riêng và ưu tiên khai báo khi gợi ý.","Stated flash differs from EXIF; review the original. ToneSnap keeps both separate and prioritizes your statement in suggestions."));
 const meta=x.metadata;
 if(meta)confidence.push(L("EXIF đọc từ tệp chỉ cho biết trường có lưu; có thể bị sửa hoặc mất khi xuất ảnh.","EXIF reports only retained fields; it may have been modified or stripped during export."));
 confidence.push(L("Kịch bản chụp do bạn khai báo và mục tiêu ToneSnap gợi ý, không phải điều kiện gốc đã xác nhận. Một ảnh không đủ để suy ngược duy nhất thông số.","Shooting scenario and ToneSnap targets are not verified original capture conditions. A single image cannot uniquely reveal camera settings."));
 if(!c)flags.push(L("Chưa chọn máy; các khoảng dưới đây là mục tiêu chung, không phải cài đặt model cụ thể.","No camera selected; the ranges are general targets, not model-specific settings."));
 const shutterText="1/"+shutter[0]+" – 1/"+shutter[1]+" s";
 return {schema_version:1,context:x,mode,aperture:ap,shutter_denominator:shutter,iso,flash,flashText,syncText,light,focus,post,flags,confidence,shutterText,exposure:L("Đo sáng và kiểm tra histogram mỗi lần. Chế độ A/Av: chỉnh khẩu, máy tự chọn tốc độ; chế độ M: tự chọn khẩu, tốc độ, ISO; các khoảng này chỉ để thử nghiệm, không sao chép giá trị từ ảnh khác.","Meter and inspect the histogram every time. In A/Av, choose aperture and camera meters shutter; in M, set aperture, shutter and ISO. These ranges are test targets, not values copied from another photo.")};
}
// Bounded JPEG APP1 / TIFF reader. No GPS, serial number, owner name, thumbnail or other private tags retained.
function parseJpegExif(buffer){
 try{
  const v=buffer instanceof DataView?buffer:new DataView(buffer instanceof ArrayBuffer?buffer:buffer.buffer,buffer.byteOffset||0,buffer.byteLength);if(v.byteLength<4||v.getUint16(0)!==0xffd8)return null;
  let p=2;while(p+4<=v.byteLength){if(v.getUint8(p)!==0xff)break;let m=v.getUint8(p+1);if(m===0xda||m===0xd9)break;const len=v.getUint16(p+2);if(len<2||p+2+len>v.byteLength)break;
   const q=p+4,end=p+2+len;if(m===0xe1&&len>=16&&v.getUint32(q)===0x45786966&&v.getUint16(q+4)===0){const b=q+6,order=v.getUint16(b),le=order===0x4949;if(!le&&order!==0x4d4d)return null;
    const u16=i=>v.getUint16(i,le),u32=i=>v.getUint32(i,le);if(u16(b+2)!==42)return null;
    const safe=(off,n)=>Number.isSafeInteger(off)&&off>=b&&n>=0&&off+n<=end;if(!safe(b+4,4))return null;
    function read(off,allowed){const pi=b+off;if(!safe(pi,2))return {};let n=u16(pi);if(n>512||!safe(pi+2,n*12))return {};const o={};
      for(let k=0;k<n;k++){let i=pi+2+12*k,tag=u16(i);if(!allowed.includes(tag))continue;const type=u16(i+2),ct=u32(i+4),size=({1:1,2:1,3:2,4:4,5:8,10:8})[type];if(!size||ct<1||ct>512)continue;const loc=ct*size<=4?i+8:b+u32(i+8);if(!safe(loc,ct*size))continue;
       if(type===2){let str="";for(let j=0;j<Math.min(ct,100);j++){const ch=v.getUint8(loc+j);if(!ch)break;str+=String.fromCharCode(ch);}o[tag]=str;}
       else if(type===3)o[tag]=u16(loc);else if(type===4)o[tag]=u32(loc);else if(type===1)o[tag]=v.getUint8(loc);else {const den=type===5?u32(loc+4):v.getInt32(loc+4,le);if(den)o[tag]=(type===5?u32(loc):v.getInt32(loc,le))/den;}
      }return o;
    }
    const root=read(u32(b+4),[0x010f,0x0110,0x0131,0x8769]),e=root[0x8769]?read(root[0x8769],[0xa434,0x920a,0x829d,0x8827,0x8833,0x829a,0x9209,0x9204]):{};
    return cleanMeta({make:root[0x010f],model:root[0x0110],software_present:!!root[0x0131],lens:e[0xa434],focal:e[0x920a],aperture:e[0x829d],iso:e[0x8827]||e[0x8833],shutter:e[0x829a],flash:Number.isFinite(e[0x9209])?!!(e[0x9209]&1):null,ev:e[0x9204]});
   }p=end;
  }return null;
 }catch(_){return null;}
}
const api={fields,blank,sanitize,makePlan,contextualRecipe,parseJpegExif,lensInfo};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else g.ToneContext=api;
})(typeof window!=="undefined"?window:globalThis);
