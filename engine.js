(function(g){
"use strict";
const CAT=typeof module!=="undefined"&&module.exports?require("./data/catalog.js"):g.ToneCatalog;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),rnd=(x,d=3)=>Number(x.toFixed(d));
const camera=id=>CAT.cameras.find(x=>x.id===id),profile=id=>CAT.color_profiles.find(x=>x.id===id);
const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"");
function searchCameras(q,brand){const v=norm(q);return CAT.cameras.filter(c=>(!brand||brand==="all"||c.brand===brand)&&(!v||[c.brand+" "+c.model,c.model,c.brand,...c.aliases].some(s=>norm(s).includes(v))));}
function rgbHex(r,g,b){return "#"+[r,g,b].map(x=>Math.round(clamp(x,0,255)).toString(16).padStart(2,"0")).join("");}
function lum(r,g,b){return (r*.2126+g*.7152+b*.0722)/255;}
function distance(a,b){return (a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;}
function colorName(hex){const a=hex.slice(1).match(/../g).map(x=>parseInt(x,16)),[r,g,b]=a;let max=Math.max(...a),min=Math.min(...a),l=lum(...a),d=max-min;if(d<24)return l<.2?"Than đen":l>.83?"Trắng ngà":"Xám";if(r>g*1.15&&r>b*1.18&&d>70)return r>170?"Đỏ/cam":"Nâu đỏ";if(r>b*1.15&&g>b*1.1)return l>.65?"Vàng kem":"Nâu đất";if(g>r*1.05&&g>b*1.04)return "Xanh lá";if(b>r*1.12&&b>g*1.02)return "Xanh lam";if(b>r*1.08&&g>r*1.08)return "Xanh teal";if(r>g*1.08&&b>g*1.04)return "Hồng/tím";return l>.65?"Màu sáng":"Màu trầm";}
function extractPalette(bins,total,k=5){
  const pts=[...bins.values()].map(p=>({v:[p.r/p.n,p.g/p.n,p.b/p.n],n:p.n})).sort((a,b)=>b.n-a.n);
  if(!pts.length)return [];
  let centers=[pts[0].v.slice()];
  while(centers.length<Math.min(k,pts.length)){
    let best=null,score=0;
    for(const p of pts){const d=Math.min(...centers.map(c=>distance(c,p.v)));const x=d*Math.sqrt(p.n/total);if(d>850&&x>score){score=x;best=p.v;}}
    if(!best)break;centers.push(best.slice());
  }
  let groups=[];
  for(let it=0;it<7;it++){
    groups=centers.map(()=>({r:0,g:0,b:0,n:0}));
    pts.forEach(p=>{let best=0;for(let j=1;j<centers.length;j++)if(distance(centers[j],p.v)<distance(centers[best],p.v))best=j;const G=groups[best];G.r+=p.v[0]*p.n;G.g+=p.v[1]*p.n;G.b+=p.v[2]*p.n;G.n+=p.n;});
    centers=groups.map((v,i)=>v.n?[v.r/v.n,v.g/v.n,v.b/v.n]:centers[i]);
  }
  return groups.filter(v=>v.n).sort((a,b)=>b.n-a.n).map(v=>{let hex=rgbHex(v.r/v.n,v.g/v.n,v.b/v.n);return {hex,share:rnd(v.n/total),name:colorName(hex)};});
}
function suggestProfile(a){
  if(a.saturation<.045)return "mono";
  const scores=CAT.color_profiles.filter(p=>p.id!=="mono").map(p=>{
    const t=p.target;return [p.id,2.0*(a.mean-t.brightness)**2+1.6*(a.saturation-t.saturation)**2+.9*(a.contrast-t.contrast)**2+1.2*(a.warmth-t.warmth)**2];
  }).sort((a,b)=>a[1]-b[1]);
  if(a.saturation>.58)return "vivid";
  if(a.mean>.72&&a.saturation<.45&&a.contrast<.62)return "airy";
  if(a.mean<.34&&a.contrast>.35)return "moody";
  if(a.warmth>.10&&a.saturation<.52&&a.mean>.30&&a.mean<.72)return "warm-film";
  return scores[0][0];
}
function analyzePixels(rgba,width,height){
  if(!width||!height||rgba.length!==width*height*4)throw Error("Dữ liệu pixel không hợp lệ.");
  const hist=Array(32).fill(0),bins=new Map();let count=0,bright=0,sat=0,satN=0,low=0,high=0,warm=0,neutralWarm=0,neutralTint=0,neutralN=0,tint=0;
  for(let i=0;i<rgba.length;i+=4){
    if(rgba[i+3]<128)continue;
    const r=rgba[i],gg=rgba[i+1],b=rgba[i+2],y=lum(r,gg,b),max=Math.max(r,gg,b),min=Math.min(r,gg,b),s=max?(max-min)/max:0;
    count++;bright+=y;hist[Math.min(31,Math.floor(y*32))]++;if(y<.12)low++;if(y>.88)high++;
    if(y>.05&&y<.97){sat+=s;satN++;warm+=(r-b)/255;tint+=(r+b-2*gg)/510;}
    if(y>.20&&y<.88&&s<.30){neutralN++;neutralWarm+=(r-b)/255;neutralTint+=(r+b-2*gg)/510;}
    const key=((r>>4)<<8)|((gg>>4)<<4)|(b>>4);let v=bins.get(key);if(!v){v={r:0,g:0,b:0,n:0};bins.set(key,v);}v.r+=r;v.g+=gg;v.b+=b;v.n++;
  }
  if(!count)throw Error("Ảnh trong suốt hoàn toàn, không có màu để phân tích.");
  function percentile(p){let n=0;for(let i=0;i<hist.length;i++){n+=hist[i];if(n>=count*p)return (i+.5)/32;}return 1;}
  const p10=percentile(.10),p50=percentile(.5),p90=percentile(.9),useNeutral=neutralN/count>=.045;
  const a={schema_version:1,method:"local-pixel-v1",sampled_pixels:count,width,height,mean:rnd(bright/count),saturation:rnd(sat/(satN||1)),contrast:rnd(p90-p10),p10:rnd(p10),p50:rnd(p50),p90:rnd(p90),shadows:rnd(low/count),highlights:rnd(high/count),warmth:rnd(clamp(useNeutral?neutralWarm/neutralN:warm/(satN||1),-1,1)),tint:rnd(clamp(useNeutral?neutralTint/neutralN:tint/(satN||1),-1,1)),neutral_fraction:rnd(neutralN/count),white_balance_evidence:useNeutral?"low-saturation-pixels":"palette-only",palette:extractPalette(bins,count),histogram:hist.map(n=>rnd(n/count,5))};
  a.profile_id=suggestProfile(a);return a;
}
function validAnalysis(a){
  if(!a||a.schema_version!==1||!["local-pixel-v1","vision-v1"].includes(a.method)||!profile(a.profile_id)||!Number.isInteger(a.sampled_pixels)||a.sampled_pixels<1||!Number.isFinite(a.width)||!Number.isFinite(a.height)||a.width<=0||a.height<=0)return false;
  for(const k of ["mean","saturation","contrast","p10","p50","p90","shadows","highlights","neutral_fraction"])if(!Number.isFinite(a[k])||a[k]<0||a[k]>1)return false;
  for(const k of ["warmth","tint"])if(!Number.isFinite(a[k])||a[k]<-1||a[k]>1)return false;
  if(a.p10>a.p50||a.p50>a.p90||!["low-saturation-pixels","palette-only"].includes(a.white_balance_evidence))return false;
  return Array.isArray(a.palette)&&a.palette.length>=1&&a.palette.length<=5&&a.palette.every(p=>p&&/^#[0-9a-f]{6}$/i.test(p.hex)&&Number.isFinite(p.share)&&p.share>=0&&p.share<=1&&typeof p.name==="string"&&p.name.length<=60)&&Math.abs(a.palette.reduce((s,p)=>s+p.share,0)-1)<.03&&Array.isArray(a.histogram)&&a.histogram.length===32&&a.histogram.every(n=>Number.isFinite(n)&&n>=0&&n<=1)&&Math.abs(a.histogram.reduce((s,n)=>s+n,0)-1)<.02;
}
function valueValid(meta,v){if(!meta)return false;if(meta.type==="enum")return meta.values.includes(v);return typeof v==="number"&&Number.isFinite(v)&&v>=meta.min&&v<=meta.max&&Math.abs((v-meta.min)/meta.step-Math.round((v-meta.min)/meta.step))<1e-6;}
function validateSettings(c,settings){
  if(!c||!settings||typeof settings!=="object")return false;
  if(!Object.entries(settings).every(([k,v])=>valueValid(c.settings[k],v)))return false;
  if(c.color_system==="film_simulation"){
    if(!settings.film||settings.d_range_priority!=="Off"||!settings.wb||!settings.dr)return false;
    if(settings.grain_strength==="Off"&&"grain_size"in settings)return false;
    if(settings.film==="ACROS"&&"color"in settings)return false;
  }
  if(c.color_system==="creative_style"){
    if(!settings.style||settings.pp!=="Off"||settings.effect!=="Off"||!settings.wb)return false;
    if((settings.style==="Black & White"||settings.style==="Sepia")&&"saturation"in settings)return false;
  }
  if(c.color_system==="picture_style"){
    if(!settings.style||!settings.wb||!settings.htp||!settings.alo)return false;
    if(settings.htp==="D+"&&settings.alo!=="Disable")return false;
    if(settings.style==="Monochrome"&&("saturation"in settings||"color_tone"in settings))return false;
    if(settings.style!=="Monochrome"&&("filter_effect"in settings||"toning_effect"in settings))return false;
  }
  return true;
}
function recipe(a,id,preferred,lens){
  if(!validAnalysis(a))throw Error("Ảnh mẫu chưa được phân tích.");
  const c=camera(id);if(!c)throw Error("Máy ảnh chưa được hỗ trợ.");
  const p=profile(preferred)||profile(a.profile_id);const seed=CAT.recipes.find(r=>r.camera_id===id&&r.profile_id===p.id);
  let s={...seed.settings};
  const add=(key,delta)=>{if(key in s){const m=c.settings[key];s[key]=clamp(Math.round(s[key]+delta),m.min,m.max);}};
  // Conservative bounded corrections, not reverse-engineering real camera processing.
  const vs=a.saturation-p.target.saturation;
  const vc=a.contrast-p.target.contrast;
  const exposureShift=a.mean>.77?0.3:a.mean<.25?-0.3:0;
  s.exposure=clamp(Math.round((s.exposure+exposureShift)*3)/3,-2/3,2/3);s.exposure=s.exposure===0?0:Number(s.exposure.toFixed(1));
  if(p.id!=="mono"){
    if(Math.abs(vs)>.13){add("color",vs>0?1:-1);add("saturation",vs>0?1:-1);}
    // Only make small color suggestions when muted pixel evidence is available.
    if(a.white_balance_evidence==="low-saturation-pixels"){
      const w=a.warmth-p.target.warmth;
      if(Math.abs(w)>.075){add("wb_r",w>0?1:-1);add("wb_b",w>0?-1:1);add("wb_ab",w>0?1:-1);}
    }
  }
  if(Math.abs(vc)>.19){
    add("contrast",vc>0?1:-1);add("highlight",vc>0?1:-1);add("shadow",vc>0?1:-1);
  }
  if(a.highlights>.20&&p.id!=="vivid"){
    if(c.color_system==="film_simulation"){s.dr="DR200";s.highlight=Math.min(-1,s.highlight);}
    if(c.color_system==="picture_style"&&p.id==="airy"){s.htp="D+";s.alo="Disable";}
  }
  if(s.dr==="DR200"&&a.highlights>.32&&a.contrast>.65)s.dr="DR400";
  if(!validateSettings(c,s))throw Error("Công thức không hợp lệ theo dữ liệu máy.");
  const notes=[
    "Bắt đầu bằng công thức này, chụp một ảnh thử cùng loại ánh sáng với ảnh mẫu. Đọc histogram rồi điều chỉnh từng nấc.",
    a.mean<.38?"Ảnh mẫu thiên tối. Chỉ giảm phơi sáng nhẹ; đừng làm mất chi tiết quan trọng.":a.mean>.64?"Ảnh mẫu thiên sáng. Tăng bù sáng nhẹ nếu cảnh thực tế cần; giữ chi tiết vùng trắng.":"Ảnh mẫu có độ sáng trung bình. Bù sáng bằng mắt ở ảnh thử.",
    a.white_balance_evidence==="palette-only"?"Màu vật thể có thể chi phối bảng màu; cân bằng trắng chưa thể suy ra chính xác. Dùng WB Auto và hiệu chỉnh nhẹ.":"WB Shift dựa vào màu quan sát ở các pixel ít bão hòa, không phải nhiệt độ ánh sáng đã đo."
  ];
  if(c.color_system==="film_simulation"){
    if(s.dr!=="DR100")notes.push(s.dr+" cần ISO từ "+(s.dr==="DR200"?"320":"640")+". D Range Priority Off để không ghi đè Tone Curve.");
    notes.push("Mở Film Simulation, rồi Tone Curve H/S và Grain. Bỏ qua Color nếu dùng ACROS; Grain Size chỉ có ý nghĩa khi Grain bật.");
  }else if(c.color_system==="creative_style")notes.push("ZV-E10 đời đầu dùng Creative Style; đặt Picture Profile/Picture Effect Off. Máy không có Film Simulation hay Grain JPEG độc lập. Grain nếu cần làm hậu kỳ.");
  else{
    notes.push("G7 X Mark II dùng Picture Style, không phải My Colors của đời G7 X đầu. Color tone điều chỉnh sắc da, không phải WB toàn cục.");
    if(s.htp==="D+")notes.push("Highlight Tone Priority D+: đặt ISO từ 400 để bảo thủ; Auto Lighting Optimizer Disable.");
  }
  if(lens&&lens!=="Chưa chọn")notes.push("Ống kính: "+lens+". Màu ảnh còn phụ thuộc quang học, ánh sáng và filter; công thức không bù lens chính xác.");
  return {schema_version:1,recipe_id:seed.id,camera_id:id,profile_id:p.id,method:"bounded-heuristic-v1",lens:lens||null,settings:s,notes,confidence_label:"Điểm khởi đầu, chưa hiệu chuẩn theo máy/lens",sources:c.sources};
}
function rankCameras(a,preferred,kind="all"){
  if(!validAnalysis(a))return[];
  const p=profile(preferred)||profile(a.profile_id);
  const isFilm=["warm-film","classic","mono","moody"].includes(p.id);
  const rows=CAT.cameras.map(c=>{
    let score=0,reasons=[c.strength];
    if(c.color_system==="film_simulation"){score+=isFilm?5:3;reasons.push("Có thể chỉnh highlight/shadow và mô phỏng film trong JPEG.");}
    if(c.color_system==="creative_style"){score+=isFilm?1:3;reasons.push("Phù hợp nếu muốn hệ lens E và màu JPEG điều chỉnh ở mức tổng quát.");}
    if(c.color_system==="picture_style"){score+=isFilm?1:3;reasons.push("Picture Style và chỉnh WB kết hợp lens zoom liền thân.");}
    if(kind!=="all"&&kind===c.type){score+=8;reasons.push("Đúng kiểu thân máy bạn ưu tiên.");}
    else if(kind!=="all")score-=2;
    if(c.id==="fuji-xs10"&&a.mean<.42){score+=1;reasons.push("IBIS hỗ trợ chụp cảnh tĩnh cầm tay khi thiếu sáng.");}
    if(c.id==="fuji-xt30ii"&&a.mean>=.42){score+=.5;reasons.push("Thân nhỏ, phù hợp mang đi chụp thường xuyên.");}
    return {camera_id:c.id,reasons,lens:c.recommend_lens,score};
  }).sort((x,y)=>y.score-x.score||x.camera_id.localeCompare(y.camera_id));
  // When possible present genuinely distinct choices rather than two identical Fuji color systems.
  const result=rows.slice(0,3);
  if(kind==="compact"&&result[0].camera_id!=="canon-g7xii")throw Error("Compact ranking invalid");
  return result.map(({score,...x})=>x);
}
const format=(key,v)=>{
  if(key==="wb_ab")return v===0?"0":(v>0?"A":"B")+Math.abs(v);
  if(key==="wb_gm")return v===0?"0":(v>0?"M":"G")+Math.abs(v);
  if(key==="exposure")return v===0?"0 EV":(v>0?"+":"−")+(Math.abs(v)===.3?"1/3":"2/3")+" EV";
  if(key==="kelvin")return v+" K";
  if(key==="sharp_strength")return String(v);
  if(typeof v==="number")return (v>0?"+":"")+v;
  if(v==="Default")return "Giữ mặc định";
  return String(v);
};
function recipeText(r){const c=camera(r.camera_id),p=profile(r.profile_id);return "ToneSnap · "+c.brand+" "+c.model+" · "+p.name+"\n"+Object.entries(r.settings).map(([k,v])=>c.settings[k].label+": "+format(k,v)).join("\n")+"\n\n"+r.confidence_label+"\n"+r.notes.join("\n");}
function demoPixels(id,w=96,h=72){
  const P=profile(id)||profile("warm-film"),a=new Uint8ClampedArray(w*h*4);
  const colors=P.palette.map(hex=>hex.slice(1).match(/../g).map(n=>parseInt(n,16)));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=x/w,v=y/h;let color=colors[v<.34?2:v<.50?4:v<.7?3:0];
    const hill=.50+.11*Math.sin(u*7.5)+.045*Math.sin(u*19);
    if(v>hill&&v<.79)color=colors[3];
    if(v>.75+.05*Math.sin(u*10))color=colors[0];
    if((u-.72)**2+(v-.20)**2<.009)color=colors[4];
    if(u>.12&&u<.32&&v>.50&&v<.83)color=colors[1];
    if(u>.18&&u<.26&&v>.64&&v<.80)color=colors[0];
    const noise=(((x*13+y*37)%17)-8)*.65, i=(y*w+x)*4;
    const factor=id==="moody"?.76:1;a[i]=clamp(color[0]*factor+noise,0,255);a[i+1]=clamp(color[1]*factor+noise,0,255);a[i+2]=clamp(color[2]*factor+noise,0,255);a[i+3]=255;
  }return a;
}
const api={CAT,camera,profile,norm,searchCameras,analyzePixels,validAnalysis,suggestProfile,valueValid,validateSettings,recipe,rankCameras,format,recipeText,demoPixels};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else g.ToneEngine=api;
})(typeof window!=="undefined"?window:globalThis);
