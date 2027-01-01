const assert=require('node:assert/strict'),E=require('../engine.js'),cam=require('../data/cameras.json'),rec=require('../data/recipes.json');
assert.deepEqual(E.CAT.cameras,cam.cameras);assert.deepEqual(E.CAT.recipes,rec.recipes);assert.deepEqual(E.CAT.color_profiles,rec.color_profiles);
assert.equal(E.CAT.cameras.length,4);assert.equal(E.CAT.recipes.length,24);assert.equal(new Set(E.CAT.recipes.map(r=>r.id)).size,24);
assert.equal(E.searchCameras('fuji xs10','all')[0].id,'fuji-xs10');assert.equal(E.searchCameras('g7x mark ii','Canon')[0].id,'canon-g7xii');assert.equal(E.searchCameras('ZV-E10 II','all').length,0);assert.equal(E.searchCameras('Sony','Fujifilm').length,0);
for(const r of E.CAT.recipes)assert(E.validateSettings(E.camera(r.camera_id),r.settings),r.id);
let count=0;const fixtures=[];
for(const p of E.CAT.color_profiles){let a=E.analyzePixels(E.demoPixels(p.id),96,72);assert(E.validAnalysis(a));fixtures.push(a);}
for(let i=0;i<24;i++){const w=32,h=24,px=new Uint8ClampedArray(w*h*4);for(let x=0;x<w*h;x++){px[x*4]=(x*19+i*37)%256;px[x*4+1]=(x*17+i*59)%256;px[x*4+2]=(x*3+i*61)%256;px[x*4+3]=255;}fixtures.push(E.analyzePixels(px,w,h));}
const black=new Uint8ClampedArray(100*4);for(let i=3;i<black.length;i+=4)black[i]=255;
fixtures.push(E.analyzePixels(black,10,10),E.analyzePixels(new Uint8ClampedArray(400).fill(255),10,10));
assert.throws(()=>E.analyzePixels(new Uint8ClampedArray(400),10,10),/trong suốt/);
for(const a of fixtures){assert(E.validAnalysis(a));for(const c of E.CAT.cameras){for(const p of E.CAT.color_profiles){const r=E.recipe(a,c.id,p.id);assert(E.validateSettings(c,r.settings));assert.equal(r.camera_id,c.id);assert.equal(r.profile_id,p.id);assert(E.recipeText(r).includes(c.model));if(c.color_system==='creative_style'){assert.equal(r.settings.pp,'Off');assert(!('film' in r.settings));}if(c.color_system==='picture_style')assert(!('film' in r.settings));if(p.id==='mono'){assert(!('color' in r.settings));assert(!('saturation' in r.settings));assert(!('color_tone' in r.settings));}count++;}}
assert.equal(E.rankCameras(a,a.profile_id).length,3);assert.equal(E.rankCameras(a,a.profile_id,'compact')[0].camera_id,'canon-g7xii');}
assert(!E.validAnalysis({...fixtures[0],mean:3}));assert(!E.validAnalysis({...fixtures[0],palette:[{hex:'javascript:alert(1)',share:1,name:'bad'}]}));
assert(!E.validateSettings(E.camera('sony-zve10'),{style:'Creative Look',pp:'PP10',effect:'Off',wb:'Auto'}));
console.log('PASS '+count+' camera/profile/photo combinations; 24 seed recipes; 4 camera models; search, data integrity, ranking, malformed and monochrome cases');
