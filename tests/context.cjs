const assert=require('node:assert/strict'), E=require('../engine.js'),C=require('../context.js'),I=require('../i18n.js'),S=require('../data/reference-studies.js');
let count=0;
const scenarios=[
 {light:'direct',direction:'back',scene:'portrait',flash:'on',blur:'strong'},
 {light:'direct',direction:'side',scene:'portrait',flash:'off',blur:'strong',focal:55,max_aperture:4},
 {light:'window',direction:'diffuse',scene:'portrait',flash:'off',blur:'soft',edit:'yes'},
 {light:'night',scene:'action',motion:'moving',flash:'auto',blur:'deep'},
 {light:'golden',scene:'street',flash:'auto'},
 {light:'shade',scene:'landscape',flash:'off',blur:'deep'},
 {light:'unknown',ref_flash:'on',metadata:{flash:false},flash:'auto'},
 {}
];
for(const c of E.CAT.cameras)for(const p of E.CAT.color_profiles)for(const ctx of scenarios){
 const r=C.contextualRecipe(E.presetRecipe(c.id,p.id,c.lens_options.at(-1)),c,ctx);
 assert(E.validateSettings(c,r.settings),c.id+' invalid');
 for(const lang of ['vi','en']){
  const plan=C.makePlan(ctx,c,r,lang);
  assert(plan.aperture[0]<=plan.aperture[1]&&plan.iso[0]<=plan.iso[1]);
  assert(plan.iso[0]>=(c.dr_min_iso?.[r.settings.dr]||0));
  if(['Enable','D+'].includes(r.settings.htp))assert(plan.iso[0]>=c.htp_iso);
  if(ctx.flash==='on'||ctx.flash==='off')assert.equal(plan.flash,ctx.flash);
  if(c.id==='fuji-xs10'&&plan.flash==='on'){assert(plan.shutter_denominator[1]<=180);assert(plan.syncText.includes('1/180'));}
  assert.equal(plan.context.light,ctx.light||'unknown');
  assert(plan.light.length&&plan.focus.length&&plan.post.length&&plan.confidence.length);
  if(ctx.ref_flash==='on')assert.equal(plan.flash,'on');
  count++;
 }
}
const cam=E.camera('fuji-xs10'),r=E.presetRecipe(cam.id,'warm-film','XF 18–55mm f/2.8–4');
const on=C.makePlan({flash:'on',scene:'portrait',light:'direct',blur:'strong',focal:55},cam,r,'en');
const off=C.makePlan({flash:'off',scene:'portrait',light:'direct',blur:'strong',focal:55},cam,r,'en');
assert.deepEqual(on.aperture,[4,4]);assert(on.shutter_denominator[1]<off.shutter_denominator[1]);assert(on.flags.some(x=>x.includes('bright sun')));
assert.equal(C.contextualRecipe(r,cam,{light:'direct',flash:'off'}).settings.wb,'Daylight');
assert.equal(C.sanitize({focal:NaN,ref_flash:'auto',metadata:{gps:'hidden'}}).ref_flash,'unknown');
assert.equal(C.sanitize({metadata:{gps:'hidden'}}).metadata,null);
assert.equal(C.lensInfo('Ống liền 24–100mm quy đổi · f/1.8–2.8',E.camera('canon-g7xii')).focalMin,8.8);
assert.equal(S.length,6);assert.equal(S.find(s=>s.id==='chrome-flash').overlay.shutter,'1/800 s');
assert(I.searchProfiles(E.CAT,'golden hour','all').some(p=>p.id==='sunset'));
// Synthetic little-/big-endian minimal EXIF sets technical tags and includes omitted GPS IFD pointer for safety.
function jpeg(le){
 const b=Buffer.alloc(512),base=12;
 const w16=(i,n)=>le?b.writeUInt16LE(n,i):b.writeUInt16BE(n,i),w32=(i,n)=>le?b.writeUInt32LE(n,i):b.writeUInt32BE(n,i);
 b[0]=255;b[1]=216;b[2]=255;b[3]=225;b.writeUInt16BE(500,4);b.write('Exif\0\0',6,'ascii');
 b.write(le?'II':'MM',base,'ascii');w16(base+2,42);w32(base+4,8);
 function entry(i,tag,type,count,value,inline){w16(i,tag);w16(i+2,type);w32(i+4,count);if(inline==='short')w16(i+8,value);else if(inline==='ascii')b.write(value,i+8,'ascii');else w32(i+8,value);}
 const root=base+8;w16(root,4);entry(root+2,0x010f,2,4,'ABC\0','ascii');entry(root+14,0x0110,2,4,'X10\0','ascii');entry(root+26,0x8769,4,1,90);entry(root+38,0x8825,4,1,400);
 const e=base+90;w16(e,5);entry(e+2,0x8827,3,1,200,'short');entry(e+14,0x9209,3,1,1,'short');entry(e+26,0x829a,5,1,200);entry(e+38,0x829d,5,1,208);entry(e+50,0x920a,5,1,216);w32(base+200,1);w32(base+204,800);w32(base+208,2);w32(base+212,1);w32(base+216,35);w32(base+220,1);return b;
}
for(const le of [true,false]){
 const b=jpeg(le),m=C.parseJpegExif(b);assert(m);assert.equal(m.iso,200);assert.equal(m.flash,true);assert.equal(m.aperture,2);assert.equal(m.shutter,1/800);assert.equal(m.focal,35);assert.equal(m.make,'ABC');assert(!('gps' in m));assert.equal(C.parseJpegExif(b.subarray(0,20)),null);
}
for(let i=0;i<80;i++){let a=Buffer.alloc(i);a.fill(i);assert.equal(C.parseJpegExif(a),null);}
console.log('PASS '+count+' localized context plans; EXIF LE/BE, missing/truncated data and GPS omission; contextual WB, flash-sync, ISO, lens bounds and search.');
