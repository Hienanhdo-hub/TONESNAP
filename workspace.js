(function(g){
"use strict";
const $=id=>document.getElementById(id),I=g.ToneI18n;
I.add({
 "Chọn ảnh mẫu":"Choose reference photo","Khám phá công thức":"Explore recipes","Ảnh minh họa do AI tạo":"AI-generated illustration","Thử ảnh này":"Try this photo",
 "Các bước tạo công thức":"Recipe workflow","Bối cảnh":"Context","Bối cảnh chụp":"Shooting context","Ánh sáng, lens, flash và hậu kỳ":"Light, lens, flash and post-processing",
 "Kết quả công thức":"Recipe results","Màu trong máy":"In-camera colors","Kế hoạch chụp":"Shooting plan","Gợi ý thiết bị và chụp":"Equipment and shooting suggestions","Kết quả công thức mẫu":"Starter recipe results","Minh họa sắc độ · không phải ảnh từ máy":"Tone illustration · not camera output"
});
const t=(vi,en)=>I.getLanguage()==="en"?en:vi,reduce=()=>g.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollToNode=node=>node?.scrollIntoView({block:"start",behavior:reduce()?"instant":"smooth"});
let theme="dark";try{theme=localStorage.getItem("tonesnap.theme")==="light"?"light":"dark"}catch(_){}
function updateTheme(){
 document.documentElement.dataset.theme=theme;
 const toggle=$("themeToggle");toggle.setAttribute("aria-label",theme==="dark"?t("Đổi nền sáng","Switch to light theme"):t("Đổi nền tối","Switch to dark theme"));
 toggle.title=toggle.getAttribute("aria-label");toggle.querySelector(".theme-caption").textContent=theme==="dark"?t("SÁNG","LIGHT"):t("TỐI","DARK");
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==="dark"?"#101311":"#eeeee9";
}
$("themeToggle").onclick=()=>{theme=theme==="dark"?"light":"dark";try{localStorage.setItem("tonesnap.theme",theme)}catch(_){}updateTheme()};updateTheme();
const flowButtons=[...document.querySelectorAll("[data-step]")];
function selectStep(name){flowButtons.forEach(b=>b.classList.toggle("flow-active",b.dataset.step===name));}
for(const b of flowButtons)b.addEventListener("click",()=>{
 const name=b.dataset.step;selectStep(name);
 if(name==="contextPanel")$("contextDetails").open=true;
 scrollToNode($(name));
});
function status(){
 const imageReady=!$("analysisView").hidden,owner=$("hasCamera").getAttribute("aria-pressed")==="true"||$("noCamera").getAttribute("aria-pressed")==="true",resultReady=imageReady&&$("resultEmpty").hidden;
 const badge=$("flowState");badge.dataset.ready=String(imageReady);badge.textContent=imageReady?t("ĐÃ PHÂN TÍCH CỤC BỘ","LOCAL ANALYSIS READY"):t("CHỜ ẢNH MẪU","WAITING FOR REFERENCE");
 flowButtons[0]?.classList.toggle("is-complete",imageReady);
 flowButtons[1]?.classList.toggle("is-complete",owner);
 flowButtons[3]?.classList.toggle("is-complete",resultReady);
 const fields=[...$("contextForm").querySelectorAll("select,input")].filter(n=>n.id&&n.id.startsWith("ctx-")&&!n.id.startsWith("ctx-ref_")&&n.id!=="ctx-edit");
 const count=fields.filter(n=>n.value&&n.value!=="unknown").length;
 $("contextCount").textContent=count?count+" "+t("đã chọn","selected"):t("TÙY CHỌN","OPTIONAL");flowButtons[2]?.classList.toggle("is-complete",count>0);
}
for(const group of document.querySelectorAll("[data-inspector]")){
 const tabs=[...group.querySelectorAll('[role="tab"]')];
 function choose(tab,focus=false){
  tabs.forEach(b=>{const active=b===tab;b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;const target=$(b.getAttribute("aria-controls"));if(target)target.hidden=!active;});
  if(focus)tab.focus();
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener("click",()=>choose(tab));
  tab.addEventListener("keydown",ev=>{let n=null;if(ev.key==="ArrowRight")n=(i+1)%tabs.length;else if(ev.key==="ArrowLeft")n=(i+tabs.length-1)%tabs.length;else if(ev.key==="Home")n=0;else if(ev.key==="End")n=tabs.length-1;if(n!==null){ev.preventDefault();choose(tabs[n],true)}});
 });
 choose(tabs.find(b=>b.getAttribute("aria-selected")==="true")||tabs[0]);
}
let queued=false;function queueStatus(){if(queued)return;queued=true;queueMicrotask(()=>{queued=false;status()})}
const obs=new MutationObserver(queueStatus);for(const id of ["analysisView","resultEmpty","hasCamera"])obs.observe($(id),{attributes:true,attributeFilter:["hidden","aria-pressed"]});obs.observe($("contextForm"),{childList:true});$("contextForm").addEventListener("change",queueStatus);
g.addEventListener("tone-language",()=>{updateTheme();queueStatus();});
status();
})(window);
