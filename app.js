(function(){
"use strict";
const E=window.ToneEngine,C=window.ToneContext,U=window.ToneContextUI,I=window.ToneI18n,$=id=>document.getElementById(id);
const PATH={
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
lens:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="m12 3 4 6m5-1-7 2m6 8-6-3m-2 6-4-6m-5 1 7-2m-6-8 6 3"/>',
scan:'<path d="M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M3 12h18"/><circle cx="12" cy="12" r="4"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/>',
camera:'<path d="M3 7h4l2-3h6l2 3h4v14H3z"/><circle cx="12" cy="14" r="4"/><path d="M18 10h.01"/>',
x:'<path d="m6 6 12 12m0-12L6 18"/>',
upload:'<path d="M12 16V3m-5 5 5-5 5 5M3 16v5h18v-5"/>',
download:'<path d="M12 3v13m-5-5 5 5 5-5M3 17v4h18v-4"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4m-4 4v2"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="m15 8-2 5-5 3 2-6 5-2z"/>',
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
palette:'<path d="M12 3a9 9 0 100 18h2c2.4 0 2.4-3.4.5-4.3-2.4-1.3-.8-3.2 1.3-3.2H18a3 3 0 003-3 9 9 0 00-9-7.5z"/><circle cx="7" cy="9" r=".7"/><circle cx="10" cy="6" r=".7"/><circle cx="15" cy="7" r=".7"/><circle cx="6" cy="14" r=".7"/>',
spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22 9.5 14.5 2 12l7.5-2.5L12 2zM4 3v4M2 5h4"/>',
sliders:'<path d="M4 6h5m5 0h6M4 12h10m4 0h2M4 18h2m5 0h9"/><circle cx="11" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h3"/>',
book:'<path d="M3 4h7l2 2 2-2h7v16h-7l-2 2-2-2H3zM12 6v16"/>',
chev:'<path d="m6 9 6 6 6-6"/>',
check:'<path d="m5 12 4 4L19 6"/>',
trash:'<path d="M3 7h18m-15 0 1 14h10l1-14M9 7V3h6v4m-5 4v6m4-6v6"/>',
arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>'
};
const icon=n=>'<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(PATH[n]||PATH.info)+'</svg></span>';
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const STORAGE="tonesnap.anonymous_sessions.v1",MAX_HISTORY=12;
let state={schema_version:1,camera_id:"fuji-xs10",owner:true,lens:"Chưa chọn",body:"all",profile:"auto",storeThumb:true,history:[],active_id:null,context:C.blank()};
let working=null,rawThumb=null,selectedBrand="all",recipe=null,imageURL=null,job=0,toastTimer=0,currentPlan=null,presetPlan=null;
const tabs=["studio","presets","history","catalog"];
function notify(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),3000);}
function id(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2);}
const safeThumb=v=>typeof v==="string"&&v.length<=150000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v);
function validEntry(x){return x&&typeof x.id==="string"&&typeof x.name==="string"&&x.name.length<=140&&typeof x.created_at==="string"&&E.validAnalysis(x.analysis)&&E.camera(x.camera_id)&&typeof x.owner==="boolean"&&typeof x.lens==="string"&&["all","mirrorless","compact"].includes(x.body)&&("auto"===x.profile||E.profile(x.profile))&&(!x.thumbnail||safeThumb(x.thumbnail));}
function load(){
  try {
    const d=JSON.parse(localStorage.getItem(STORAGE)||"null");if(!d||d.schema_version!==1)return;
    if(E.camera(d.camera_id))state.camera_id=d.camera_id;if(typeof d.owner==="boolean")state.owner=d.owner;
    state.context=C.sanitize(d.context);if(typeof d.lens==="string")state.lens=d.lens;if(["all","mirrorless","compact"].includes(d.body))state.body=d.body;
    if(d.profile==="auto"||E.profile(d.profile))state.profile=d.profile;if(typeof d.storeThumb==="boolean")state.storeThumb=d.storeThumb;
    state.history=Array.isArray(d.history)?d.history.filter(validEntry).slice(0,MAX_HISTORY):[];
    if(state.history.some(e=>e.id===d.active_id))state.active_id=d.active_id;
  }catch(_){notify("Không thể đọc bản lưu; vẫn có thể sử dụng trong phiên này.");}
}
function persist(){
  try{localStorage.setItem(STORAGE,JSON.stringify(state));return true;}catch(_){notify("Bộ nhớ trình duyệt bị chặn/đầy. Dữ liệu chỉ giữ trong phiên này.");return false;}
}
function saveActive(){
  if(working){
    const n={id:working.id,name:working.name,created_at:working.created_at,analysis:working.analysis,thumbnail:state.storeThumb&&safeThumb(rawThumb)?rawThumb:null,camera_id:state.camera_id,owner:state.owner,lens:state.lens,body:state.body,profile:state.profile,context:C.sanitize(state.context)};
    state.history=[n,...state.history.filter(x=>x.id!==n.id)].slice(0,MAX_HISTORY);state.active_id=n.id;
  }
  persist();
}
function navigate(t){if(!tabs.includes(t))t="studio";tabs.forEach(x=>$(x).hidden=x!==t);document.querySelectorAll("[data-tab]").forEach(b=>{if(b.dataset.tab===t)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});if(t==="history")renderHistory();if(t==="catalog")renderCatalog();if(t==="presets")renderPresetLibrary();window.scrollTo({top:0,behavior:"instant"});}
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{let t=b.dataset.tab;location.hash==="#"+t?navigate(t):location.hash=t;});window.addEventListener("hashchange",()=>navigate(location.hash.slice(1)));
function renderOwner(){
  $("hasCamera").setAttribute("aria-pressed",String(state.owner));$("noCamera").setAttribute("aria-pressed",String(!state.owner));$("ownedControls").hidden=!state.owner;$("unownedControls").hidden=state.owner;$("bodyType").value=state.body;
  $("resultTitle").textContent=state.owner?"Công thức trên máy":"Máy ảnh gợi ý";
  $("resultSubtitle").textContent=state.owner?"Nhập các thông số gợi ý trực tiếp vào menu máy.":"Các lựa chọn theo hệ màu và kiểu thân máy.";
}
function renderChoices(){
  const list=$("cameraChoices");list.replaceChildren();
  const cameras=E.searchCameras($("cameraSearch").value,selectedBrand);
  if(!cameras.length)list.append(el("div","empty-search","Chưa hỗ trợ model này. Tìm theo model hoặc từ khóa; thử X-S10, X100VI, α6400, G7 X Mark III, R50 hoặc Z fc."));
  for(const c of cameras){
    const b=el("button","camera-choice"),left=el("span");b.dataset.camera=c.id;b.setAttribute("aria-pressed",String(state.camera_id===c.id));
    left.append(el("b","",c.brand+" "+c.model),el("small","",c.kind+" · "+c.color_label));b.append(left);
    if(state.camera_id===c.id){const check=el("span");check.innerHTML=icon("check");b.append(check);}
    b.onclick=()=>{state.camera_id=c.id;state.lens=c.lens_options[0];renderChoices();renderCameraMeta();renderResult();saveActive();};list.append(b);
  }
}
function renderBrands(){
  const list=$("brands");list.replaceChildren();for(const brand of ["all",...new Set(E.CAT.cameras.map(c=>c.brand))]){const b=el("button","",brand==="all"?"Tất cả":brand);b.dataset.brand=brand;b.setAttribute("aria-pressed",String(selectedBrand===brand));b.onclick=()=>{selectedBrand=brand;renderBrands();renderChoices();};list.append(b);}
}
function renderCameraMeta(){
  const c=E.camera(state.camera_id);$("cameraMeta").replaceChildren();const mark=el("span");mark.innerHTML=icon("info");
  const t=el("span");t.append(el("b","",c.brand+" "+c.model+" · "),document.createTextNode(c.sensor+" · "+c.color_label));$("cameraMeta").append(mark,t);
  const lens=$("lensSelect");lens.replaceChildren();for(const name of c.lens_options){const op=el("option","",name);op.value=name;lens.append(op);}
  if(!c.lens_options.includes(state.lens))state.lens=c.lens_options[0];lens.value=state.lens;lens.disabled=c.type==="compact";
}
$("cameraSearch").addEventListener("input",renderChoices);$("lensSelect").onchange=()=>{state.lens=$("lensSelect").value;renderResult();saveActive();};
$("hasCamera").onclick=()=>{state.owner=true;renderOwner();renderResult();saveActive();};
$("noCamera").onclick=()=>{state.owner=false;renderOwner();renderResult();saveActive();};
$("bodyType").onchange=()=>{state.body=$("bodyType").value;renderResult();saveActive();};
$("storeThumb").onchange=()=>{
  state.storeThumb=$("storeThumb").checked;
  if(!state.storeThumb){state.history=state.history.map(x=>({...x,thumbnail:null}));notify("Đã xóa ảnh thu nhỏ đã lưu. Số liệu phân tích vẫn còn.");}
  saveActive();renderHistory();
};
function makeCanvas(p,w=320,h=220){
  const cv=document.createElement("canvas");cv.width=w;cv.height=h;const ctx=cv.getContext("2d");
  const pixels=E.demoPixels(p,w,h),bitmap=ctx.createImageData(w,h);bitmap.data.set(pixels);ctx.putImageData(bitmap,0,0);return cv;
}
function thumbnailFrom(img){
  const cv=document.createElement("canvas"),scale=Math.min(1,280/Math.max(img.width,img.height));cv.width=Math.max(1,Math.round(img.width*scale));cv.height=Math.max(1,Math.round(img.height*scale));
  const ctx=cv.getContext("2d");ctx.fillStyle="#f5f0e3";ctx.fillRect(0,0,cv.width,cv.height);ctx.drawImage(img,0,0,cv.width,cv.height);return cv.toDataURL("image/jpeg",.72);
}
function buildDemos(){
  const holder=$("demoList");
  for(const p of ["warm-film","moody","airy","mono"]){
    const P=E.profile(p),b=el("button","demo-button"),art=el("span","demo-art"),photo=el("img");photo.src="./assets/studio-reference.webp";photo.alt="";photo.loading="lazy";photo.decoding="async";photo.onerror=()=>art.replaceChildren(makeCanvas(p,96,56));art.append(photo);b.append(art,el("b","",P.name));b.dataset.demo=p;b.onclick=()=>inspectDemo(p);holder.append(b);
  }
  for(const p of E.CAT.color_profiles){const opt=el("option","",p.name);opt.value=p.id;$("profileSelect").append(opt);}
}
function clearActive(keepHistory=true){
  job++;working=null;rawThumb=null;recipe=null;
  if(imageURL){URL.revokeObjectURL(imageURL);imageURL=null;}
  $("sourceImage").removeAttribute("src");$("upload").value="";$("uploadStatus").textContent="";$("imageFrame").hidden=true;$("drop").hidden=false;$("unload").hidden=true;
  state.active_id=null;state.profile="auto";state.context=C.sanitize({...state.context,metadata:null,ref_light:"unknown",ref_direction:"unknown",ref_flash:"unknown",ref_blur:"unknown",edit:"unknown",reference_profile:null});renderContext();
  if(!keepHistory)state.history=[];renderAnalysis();renderResult();persist();
}
$("unload").onclick=()=>clearActive(true);
function setWorking(name,a,thumb,displayUri,displayBadge,entryId,created){
  if(!E.validAnalysis(a))throw Error("Kết quả phân tích không hợp lệ.");
  working={id:entryId||id(),name:String(name).slice(0,140),created_at:created||new Date().toISOString(),analysis:a};
  rawThumb=safeThumb(thumb)?thumb:null;
  if(displayUri){$("sourceImage").src=displayUri;$("imageFrame").hidden=false;$("drop").hidden=true;$("imageBadge").textContent=displayBadge||"REFERENCE";$("imageName").textContent=working.name;}
  else{$("sourceImage").removeAttribute("src");$("imageFrame").hidden=true;$("drop").hidden=false;$("uploadStatus").textContent="Kết quả được khôi phục. Ảnh thu nhỏ không được lưu; chọn lại ảnh nếu muốn xem ảnh mẫu.";}
  $("unload").hidden=false;renderAnalysis();renderResult();saveActive();
}
const DEMO_FILTER={"warm-film":"sepia(.5) saturate(.78) contrast(.93)","moody":"brightness(.66) saturate(.72) contrast(1.23)","airy":"brightness(1.2) saturate(.65) contrast(.76)","mono":"grayscale(1) contrast(1.12)"};
async function inspectDemo(p){
  clearActive(true);const thisJob=job;let cv=null;
  try {
    const img=new Image();await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src="./assets/studio-reference.webp";});if(job!==thisJob)return;
    const tmp=document.createElement("canvas");tmp.width=480;tmp.height=360;const g=tmp.getContext("2d",{willReadFrequently:true});
    if("filter" in g){g.filter=DEMO_FILTER[p]||"none";g.drawImage(img,0,0,tmp.width,tmp.height);cv=tmp;}
  }catch(_){}
  if(job!==thisJob)return;if(!cv)cv=makeCanvas(p,320,220);const cx=cv.getContext("2d",{willReadFrequently:true}),a=E.analyzePixels(cx.getImageData(0,0,cv.width,cv.height).data,cv.width,cv.height);
  const uri=cv.toDataURL("image/jpeg",.86);state.profile=p;setWorking("Minh họa · "+E.profile(p).name,a,thumbnailFrom(cv),uri,"DEMO / COLOR STUDY");notify("Đã phân tích ảnh minh họa.");
}
async function inspect(file,demoName=null){
  if(!file)return;clearActive(true);const thisJob=job;
  if(file.size>25*1024*1024){$("uploadStatus").textContent="Ảnh vượt 25 MB. Hãy xuất JPEG nhỏ hơn.";return;}
  if(!(/\.(jpe?g|png|webp)$/i.test(file.name)||/^image\/(jpeg|png|webp)$/i.test(file.type))){$("uploadStatus").textContent="Chưa hỗ trợ RAW/RAF/HEIC. Chuyển sang JPG, PNG hoặc WEBP.";return;}
  try{
    $("uploadStatus").textContent="Đang đọc màu trên thiết bị…";
    const url=URL.createObjectURL(file);imageURL=url;
    const img=new Image();await new Promise((res,rej)=>{img.onload=res;img.onerror=()=>rej(Error("Không đọc được ảnh. Hãy thử JPG hoặc PNG."));img.src=url;});
    if(job!==thisJob)return;
    if(img.naturalWidth*img.naturalHeight>50000000)throw Error("Ảnh trên 50 megapixel. Hãy xuất bản nhỏ hơn.");
    const cv=document.createElement("canvas"),scale=Math.min(1,420/Math.max(img.naturalWidth,img.naturalHeight));cv.width=Math.max(1,Math.round(img.naturalWidth*scale));cv.height=Math.max(1,Math.round(img.naturalHeight*scale));
    const ctx=cv.getContext("2d",{willReadFrequently:true});ctx.drawImage(img,0,0,cv.width,cv.height);
    const a=E.analyzePixels(ctx.getImageData(0,0,cv.width,cv.height).data,cv.width,cv.height);
    let meta=null;try{meta=C.parseJpegExif(await file.slice(0,1024*1024).arrayBuffer());}catch(_){}if(job!==thisJob)return;state.context=C.sanitize({...state.context,metadata:meta});renderContext();
    $("uploadStatus").textContent="";
    setWorking(demoName||file.name,a,thumbnailFrom(img),url,demoName?"DEMO / COLOR STUDY":img.naturalWidth+" × "+img.naturalHeight+" / REFERENCE");
    notify("Phân tích xong, công thức đã cập nhật.");
  }catch(err){if(job!==thisJob)return;clearActive(true);$("uploadStatus").textContent=err.message||"Không thể phân tích ảnh.";}
}
$("heroUpload").onclick=()=>$("upload").click();
$("heroLibrary").onclick=()=>$("openPresets").click();
$("tryEditorial").onclick=async()=>{const b=$("tryEditorial"),before=job;b.disabled=true;try{const response=await fetch("./assets/studio-reference.webp");if(!response.ok)throw Error("asset");const blob=await response.blob();if(before!==job)return;await inspect(new File([blob],"editorial.webp",{type:"image/webp"}),"Minh họa · Blue hour");}catch(_){if(before===job)inspectDemo("warm-film");}finally{b.disabled=false;}};
$("upload").onchange=e=>{const f=e.target.files[0];if(f)inspect(f);};const drop=$("drop");
["dragenter","dragover"].forEach(n=>drop.addEventListener(n,e=>{e.preventDefault();drop.classList.add("drag");}));["dragleave","drop"].forEach(n=>drop.addEventListener(n,e=>{e.preventDefault();drop.classList.remove("drag");}));
drop.addEventListener("drop",e=>inspect(e.dataTransfer.files[0]));drop.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("upload").click();}});
$("profileSelect").onchange=()=>{state.profile=$("profileSelect").value;renderResult();saveActive();};
async function copy(t){
  try{await navigator.clipboard.writeText(t);return true;}catch(_){let a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.left="-10000px";document.body.append(a);a.select();try{return document.execCommand("copy");}catch(_){return false;}finally{a.remove();}}
}
function renderAnalysis(){
  $("analysisEmpty").hidden=!!working;$("analysisView").hidden=!working;$("analysisBadge").textContent=working?"LOCAL / OK":"CHỜ ẢNH";if(!working)return;
  const a=working.analysis,p=E.profile(a.profile_id);$("toneName").textContent=p.name;$("toneTags").replaceChildren(...p.tags.map(x=>el("span","",x)));
  $("paletteStrip").replaceChildren();$("paletteLabels").replaceChildren();$("paletteLabels").style.setProperty("--n",a.palette.length);
  for(const c of a.palette){
    const b=el("button","swatch");b.style.setProperty("--swatch",c.hex);b.style.flex=Math.max(.16,c.share);b.title="Sao chép "+c.hex;b.setAttribute("aria-label","Sao chép mã màu "+c.hex);b.onclick=async()=>notify(await copy(c.hex)?"Đã sao chép "+c.hex:"Không sao chép được.");
    $("paletteStrip").append(b);const label=el("div");label.append(el("b","",c.hex),el("small","",c.name+" · "+Math.round(c.share*100)+"%"));$("paletteLabels").append(label);
  }
  const pct=x=>Math.round(x*100)+"%";
  for(const v of [["brightness","mean"],["saturation","saturation"],["contrast","contrast"]]){
    $(v[0]).textContent=pct(a[v[1]]);$(v[0]+"Bar").style.width=pct(a[v[1]]);
  }
  $("warmth").textContent=a.warmth>.045?"Nghiêng ấm":a.warmth<-.045?"Nghiêng lạnh":"Trung tính";$("warmthBar").style.left=pct(.5+a.warmth*.5);
  $("rangeLabel").textContent="Tối "+pct(a.shadows)+" · sáng "+pct(a.highlights);
  const cv=$("histogram"),ctx=cv.getContext("2d"),w=cv.width,h=cv.height;ctx.fillStyle="#131817";ctx.fillRect(0,0,w,h);ctx.strokeStyle="#414946";ctx.lineWidth=1;
  for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(0,i*h/4);ctx.lineTo(w,i*h/4);ctx.stroke();}
  const max=Math.max(...a.histogram,.00001);a.histogram.forEach((n,i)=>{const ht=n/max*(h-9);ctx.fillStyle=i<4?"#7292a5":i>=28?"#dcb486":"#b0ce70";ctx.fillRect(i*w/32+1,h-ht,w/32-2,ht);});
  $("toneDescription").textContent=p.summary+" · Màu trội: "+a.palette[0].name+".";
  $("neutralNote").textContent="Mức ấm/lạnh là cảm nhận của pixel, không phải Kelvin đã đo. "+(a.white_balance_evidence==="palette-only"?"Ảnh ít điểm trung tính; không suy ra chính xác ánh sáng.":"Có vùng ít bão hòa để tham khảo; màu vật thể vẫn có thể ảnh hưởng.");
  $("profileSelect").value=state.profile;
}
const GROUPS=[
 ["HỆ MÀU",["film","style","look","control","pp","effect"]],
 ["CÂN BẰNG TRẮNG",["wb","kelvin","wb_r","wb_b","wb_ab","wb_gm"]],
 ["ĐỘ SÁNG / PHƠI SÁNG",["highlight","shadow","look_highlight","look_shadow","contrast","brightness","fade","dr","d_range_priority","htp","alo","ad_lighting","exposure"]],
 ["MÀU SẮC & CHI TIẾT",["color","saturation","color_tone","hue","quick_sharp","sharpness","sharpness_range","sharp_strength","sharp_fineness","sharp_threshold","nr","clarity","color_chrome","color_chrome_blue","grain_strength","grain_size","filter_effect","toning_effect"]]
];
function renderResult(){
  const active=!!working;$("resultEmpty").hidden=active;$("recipeView").hidden=!active||!state.owner;$("recommendView").hidden=!active||state.owner;recipe=null;currentPlan=null;if(!active){U.renderPlan($("capturePlan"),null);U.renderPlan($("genericCapturePlan"),null);return;}
  const a=working.analysis,p=state.profile==="auto"?a.profile_id:state.profile;
  if(!state.owner){renderRanked(E.rankCameras(a,p,state.body));currentPlan=C.makePlan(state.context,null,{profile_id:p,settings:{}},U.lang());U.renderPlan($("genericCapturePlan"),currentPlan);return;}
  const c=E.camera(state.camera_id);recipe=C.contextualRecipe(E.recipe(a,state.camera_id,p,state.lens),c,state.context);
  $("recipeBrand").textContent=c.brand.toUpperCase()+" · "+c.model.toUpperCase();$("recipeProfile").textContent=E.profile(recipe.profile_id).name;$("recipeSensor").textContent=c.sensor+" · "+c.color_label;
  renderRecipeSettings($("settingRows"),recipe,c);renderRecipeSteps($("steps"),recipe,c);currentPlan=C.makePlan(state.context,c,recipe,U.lang());U.renderPlan($("capturePlan"),currentPlan);
}
function renderRecipeSettings(holder,r,c){
  holder.replaceChildren();const shown=new Set();
  for(const [label,fields] of GROUPS){const group=el("section","settings-group"),grid=el("div","setting-grid");
    for(const k of fields){if(!(k in r.settings))continue;shown.add(k);const row=el("div","setting-row"+(["film","style","look","control","d_range_priority","grain_strength","sharp_fineness","sharp_threshold","color_chrome","color_chrome_blue","filter_effect","toning_effect","htp","alo","ad_lighting"].includes(k)?" full":""));row.dataset.setting=k;
      row.append(el("small","",c.settings[k].label),el("b","",E.format(k,r.settings[k],c)));if(c.settings[k].note)row.title=c.settings[k].note;grid.append(row);}
    if(grid.children.length){group.append(el("h4","",label),grid);holder.append(group);}
  }
  // Newly added catalog keys still render, even before UI grouping is expanded.
  const missing=Object.keys(r.settings).filter(k=>!shown.has(k));if(missing.length){const group=el("section","settings-group"),grid=el("div","setting-grid");
  missing.forEach(k=>{const row=el("div","setting-row full");row.dataset.setting=k;row.append(el("small","",c.settings[k].label),el("b","",E.format(k,r.settings[k],c)));grid.append(row);});group.append(el("h4","","KHÁC"),grid);holder.append(group);}
}
function renderRecipeSteps(steps,r,c){
  steps.replaceChildren(el("p","",c.menu));const ul=el("ul");r.notes.forEach(t=>ul.append(el("li","",t)));steps.append(ul);
  for(const [i,url] of c.sources.entries()){let link=el("a","","Tài liệu hãng "+(i+1)+" ↗");link.href=url;link.target="_blank";link.rel="noopener";steps.append(link,el("br"));}
}
function renderRanked(items){
  const root=$("ranked");root.replaceChildren();
  items.forEach((item,i)=>{const c=E.camera(item.camera_id),card=el("div","rank-card"),head=el("header"),index=el("span","rank-index","0"+(i+1)),name=el("div");name.append(el("h3","",c.brand+" "+c.model),el("small","",c.kind+" · "+c.color_label));head.append(index,name);card.append(head);
    const ul=el("ul");item.reasons.forEach(x=>ul.append(el("li","",x)));card.append(ul,el("p","lens-line","Ống kính: "+item.lens));
    const btn=el("button","outline","Xem công thức máy này");btn.onclick=()=>{state.owner=true;state.camera_id=c.id;state.lens=c.lens_options[0];selectedBrand="all";$("cameraSearch").value="";renderAll();saveActive();$("resultPanel").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});};card.append(btn);root.append(card);
  });
}
$("copyRecipe").onclick=async()=>{if(recipe)notify(await copy(I.recipeText(E,recipe)+U.formatPlan(currentPlan))?"Đã sao chép công thức.":"Không sao chép được.");};
$("exportRecipe").onclick=()=>{if(!recipe)return;const out={schema_version:1,analysis:working.analysis,recipe,capture_context:C.sanitize(state.context),shooting_plan:currentPlan};const url=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:"application/json"}));let a=el("a");a.href=url;a.download="tonesnap-"+recipe.camera_id+"-"+recipe.profile_id+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);notify("Đã chuẩn bị tệp JSON.");};
function restore(entry){
  clearActive(true);
  state.owner=entry.owner;state.camera_id=entry.camera_id;state.lens=entry.lens;state.body=entry.body;state.profile=entry.profile;state.context=C.sanitize(entry.context);renderContext();selectedBrand="all";$("cameraSearch").value="";
  setWorking(entry.name,entry.analysis,entry.thumbnail,entry.thumbnail,"ĐÃ LƯU / THUMBNAIL",entry.id,entry.created_at);renderAll();
}
function renderHistory(){
  const root=$("historyList");root.replaceChildren();$("clearHistory").disabled=state.history.length===0;
  if(!state.history.length){let empty=el("div","empty");empty.innerHTML=icon("clock");empty.append(el("b","","Chưa có lần phân tích nào."),el("p","","Mở Studio màu và chọn ảnh để bắt đầu."));root.append(empty);return;}
  const grid=el("div","history-grid");for(const item of state.history){
    const card=el("article","history-card");
    if(safeThumb(item.thumbnail)){const img=el("img","history-image");img.alt="Ảnh thu nhỏ đã phân tích";img.src=item.thumbnail;card.append(img);}else{const ph=el("div","history-placeholder");ph.innerHTML=icon("palette");card.append(ph);}
    const info=el("div","history-info"),date=new Date(item.created_at);info.append(el("span","micro",isNaN(date.getTime())?"ĐÃ LƯU":date.toLocaleString(I.getLanguage()==="en"?"en-US":"vi-VN")),el("h3","",item.name),el("p","",E.profile(item.profile==="auto"?item.analysis.profile_id:item.profile).name+" · "+(item.owner?E.camera(item.camera_id).brand+" "+E.camera(item.camera_id).model:"Tìm máy ảnh")));
    const pal=el("div","mini-palette");for(const x of item.analysis.palette){const i=el("i");i.style.background=x.hex;pal.append(i);}info.append(pal);
    const actions=el("div","history-actions"),open=el("button","text-button","Mở lại →"),del=el("button","text-button danger","Xóa");
    open.onclick=()=>{restore(item);location.hash="#studio";};del.onclick=()=>{state.history=state.history.filter(x=>x.id!==item.id);if(state.active_id===item.id)clearActive(true);else persist();renderHistory();notify("Đã xóa lần phân tích.");};
    actions.append(open,del);info.append(actions);card.append(info);grid.append(card);
  }root.append(grid);
}
$("clearHistory").onclick=()=>{if(!confirm(I.tr("Xóa toàn bộ lịch sử và ảnh thu nhỏ trong trình duyệt này?")))return;clearActive(false);renderHistory();notify("Đã xóa lịch sử cục bộ.");};
function renderCatalog(){
  const root=$("catalogList");root.replaceChildren();const type=$("catalogKind").value;const found=E.searchCameras($("catalogSearch").value,$("catalogBrand").value).filter(c=>type==="all"||c.type===type);$("catalogCount").textContent=found.length+" / "+E.CAT.cameras.length+" MODELS";if(!found.length){root.append(el("div","empty-search","Không tìm thấy model phù hợp."));return;}for(const c of found){
    const card=el("article","catalog-card"),art=el("div","device-art");art.innerHTML=icon("camera");card.append(art,el("span","cat-brand",c.brand.toUpperCase()),el("h3","",c.model),el("p","cat-spec",c.kind+" · "+c.sensor+" · "+c.processor));
    let ul=el("ul");c.features.forEach(f=>ul.append(el("li","",f)));card.append(ul);
    let b=el("button","text-button","Dùng máy này →");b.onclick=()=>{state.camera_id=c.id;state.owner=true;state.lens=c.lens_options[0];selectedBrand="all";$("cameraSearch").value="";renderAll();saveActive();location.hash="#studio";};const cp=el("button","text-button","Xem công thức mẫu");cp.onclick=()=>{presetState.camera_id=c.id;presetState.lens=c.lens_options[0];persistPreset();location.hash="#presets";};const arow=el("div","catalog-actions");arow.append(b,cp);card.append(arow);
    const d=el("details"),sum=el("summary","","Tài liệu đối chiếu");d.append(sum);c.sources.forEach((url,i)=>{const a=el("a","","Tài liệu hãng "+(i+1)+" ↗");a.href=url;a.target="_blank";a.rel="noopener";d.append(a);});card.append(d);root.append(card);
  }
}
const PRESET_KEY="tonesnap.preset_library.v1";
let presetState={camera_id:null,profile_id:"warm-film",lens:"Chưa chọn",context:null},currentPreset=null;
function loadPreset(){
  try{const v=JSON.parse(localStorage.getItem(PRESET_KEY)||"null");if(v&&E.camera(v.camera_id)&&E.profile(v.profile_id))presetState={camera_id:v.camera_id,profile_id:v.profile_id,lens:typeof v.lens==="string"?v.lens:"Chưa chọn",context:v.context?C.sanitize(v.context):null};}catch(_){}
}
function persistPreset(){try{localStorage.setItem(PRESET_KEY,JSON.stringify(presetState));}catch(_){}}
function buildLibrary(){
  const brands=["all",...new Set(E.CAT.cameras.map(c=>c.brand))];
  for(const brand of brands){const o=el("option","",brand==="all"?"Tất cả hãng":brand);o.value=brand;$("catalogBrand").append(o);}
  for(const brand of brands.filter(x=>x!=="all")){const group=el("optgroup");group.label=brand;for(const c of E.CAT.cameras.filter(x=>x.brand===brand)){const o=el("option","",c.brand+" "+c.model);o.value=c.id;group.append(o);}$("presetCamera").append(group);}
  for(const category of ["all",...new Set(E.CAT.color_profiles.map(p=>p.category))]){const o=el("option","",category==="all"?"Tất cả tone":category);o.value=category;$("presetCategory").append(o);}
  $("studioCameraCount").textContent=E.CAT.cameras.length;$("presetCount").textContent=E.CAT.color_profiles.length+" TONE · "+E.CAT.cameras.length+" MÁY";
  $("openPresets").onclick=()=>{presetState.camera_id=state.camera_id;presetState.lens=state.lens;presetState.context=null;persistPreset();location.hash="#presets";};
  $("catalogSearch").oninput=renderCatalog;$("catalogBrand").onchange=renderCatalog;$("catalogKind").onchange=renderCatalog;
  $("presetCamera").onchange=()=>{presetState.camera_id=$("presetCamera").value;presetState.lens=E.camera(presetState.camera_id).lens_options[0];renderPresetLibrary();persistPreset();};
  $("presetLens").onchange=()=>{presetState.lens=$("presetLens").value;renderPresetResult();persistPreset();};
  $("presetSearch").oninput=renderPresetCards;$("presetCategory").onchange=renderPresetCards;
  $("copyPreset").onclick=async()=>{if(currentPreset)notify(await copy(I.recipeText(E,currentPreset)+U.formatPlan(presetPlan))?"Đã sao chép công thức mẫu.":"Không sao chép được.");};
  $("exportPreset").onclick=()=>{if(!currentPreset)return;const out={schema_version:1,analysis:null,recipe:currentPreset,capture_context:presetPlan?.context||null,shooting_plan:presetPlan};const url=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:"application/json"}));const a=el("a");a.href=url;a.download="tonesnap-preset-"+currentPreset.camera_id+"-"+currentPreset.profile_id+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);notify("Đã chuẩn bị công thức JSON.");};
}
function renderPresetLibrary(){
  if(!E.camera(presetState.camera_id)){presetState.camera_id=state.camera_id;presetState.lens=state.lens;}
  const c=E.camera(presetState.camera_id);
  $("presetCamera").value=c.id;$("presetCameraMeta").textContent=c.sensor+" · "+c.color_label;
  const lens=$("presetLens");lens.replaceChildren();c.lens_options.forEach(x=>{const o=el("option","",x);o.value=x;lens.append(o);});if(!c.lens_options.includes(presetState.lens))presetState.lens=c.lens_options[0];lens.value=presetState.lens;lens.disabled=c.type==="compact";
  renderPresetCards();renderPresetResult();persistPreset();
}
function renderPresetCards(){
  const root=$("presetCards");root.replaceChildren();const found=I.searchProfiles(E.CAT,$("presetSearch").value,$("presetCategory").value);
  if(!found.length){root.append(el("div","empty-search","Không tìm thấy tone. Thử film, pastel, hoàng hôn…"));return;}
  for(const p of found){const b=el("button","preset-card");b.dataset.preset=p.id;b.setAttribute("aria-pressed",String(presetState.profile_id===p.id));
    const pal=el("div","mini-palette");for(const color of p.palette){const i=el("i");i.style.background=color;pal.append(i);}
    const photo=el("div","preset-photo"),image=el("img");image.src="./assets/studio-reference.webp";image.alt="";image.loading="lazy";image.decoding="async";photo.append(image);b.append(photo,el("span","preset-tag",p.category),pal,el("b","",p.name),el("small","",p.summary));
    b.onclick=()=>{presetState.profile_id=p.id;presetState.context=null;renderPresetCards();renderPresetResult();persistPreset();if(window.innerWidth<=800)$("presetResult").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});};root.append(b);}
}
function renderPresetResult(){
  const c=E.camera(presetState.camera_id),p=E.profile(presetState.profile_id);
  if(!c||!p)return;
  currentPreset=C.contextualRecipe(E.presetRecipe(c.id,p.id,presetState.lens),c,presetState.context||U.defaultPreset(p.id));
  $("presetBrand").textContent=c.brand.toUpperCase()+" · "+c.model.toUpperCase();$("presetName").textContent=p.name;$("presetSensor").textContent=c.sensor+" · "+c.color_label;
  $("presetPreview").dataset.tone=p.id;const swatches=$("presetSwatches");swatches.replaceChildren();p.palette.forEach(hex=>{const i=el("i");i.style.background=hex;swatches.append(i);});
  renderRecipeSettings($("presetSettings"),currentPreset,c);renderRecipeSteps($("presetSteps"),currentPreset,c);presetPlan=C.makePlan(presetState.context||U.defaultPreset(p.id),c,currentPreset,U.lang());U.renderPlan($("presetCapturePlan"),presetPlan);
}
function renderContext(){U.renderForm(state.context,(key,value)=>{state.context=C.sanitize({...state.context,[key]:value});renderResult();saveActive();},study=>{state.context=C.sanitize({...state.context,...study.target,reference_profile:study.id});state.profile=study.profile_id;renderContext();renderAnalysis();renderResult();saveActive();},study=>{presetState.camera_id=state.camera_id;presetState.lens=state.lens;presetState.profile_id=study.profile_id;presetState.context=C.sanitize({...study.target,reference_profile:study.id});persistPreset();location.hash="#presets";});}
window.addEventListener("tone-language",()=>{renderContext();renderResult();renderPresetLibrary();if(location.hash==="#history")renderHistory();});
function renderAll(){renderOwner();renderChoices();renderBrands();renderCameraMeta();renderAnalysis();renderContext();renderResult();$("storeThumb").checked=state.storeThumb;}
load();loadPreset();buildDemos();buildLibrary();if(state.active_id){const old=state.history.find(x=>x.id===state.active_id);if(old)restore(old);}renderAll();navigate(location.hash.slice(1));
})();
