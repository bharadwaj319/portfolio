import {readFileSync as read} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
import assert from 'node:assert/strict';
const context={window:{},document:{addEventListener(){}},Intl};
runInNewContext(read('dist/data.js','utf8'),context);
context.window.addEventListener=()=>{};
runInNewContext(read('dist/cases.js','utf8'),context);
runInNewContext(read('dist/disciplines.js','utf8'),context);
const d=context.window.PORTFOLIO;
const lab=context.window.EngineeringDisciplines;
assert.equal(d.projects.length,8);
assert.equal(new Set(d.projects.map(x=>x.id)).size,8);
for(const p of d.projects){
 assert.ok(p.tags.every(tag=>d.disciplines.some(x=>x.id===tag)));
 for(const lang of ['en','de']){
   for(const key of ['title','subtitle','summary','context','role','period','challenge','boundary'])assert.ok(p[lang][key]);
   for(const key of ['contribution','outputs','missing'])assert.ok(p[lang][key].length);
 }
}
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,actual+' != '+expected);
const geo=lab.calc.geo(lab.defaults.geo);close(geo.peak,80);close(geo.inflection,24);close(geo.at30,80*Math.exp(-900/(2*24**2)));
const mech=lab.calc.mech(lab.defaults.mech);close(mech.deflection,1000*300**3/(3*210000*(40*40**3/12)));close(mech.stress,28.125);assert.ok(lab.calc.mech({...lab.defaults.mech,load:2}).deflection>mech.deflection);
const mine=lab.calc.mine(lab.defaults.mine);close(mine.volume,129.6);close(mine.tonnes,220.32);close(mine.cycles,36);assert.ok(lab.calc.mine({...lab.defaults.mine,cycle:100}).volume<mine.volume);
for(const lang of ['en','de']){
 const html=lab.render(lang,d);
 for(const id of ['geotechnical','mechanical','mining','geo-canvas','mech-canvas','mine-effective-bar'])assert.ok(html.includes('id="'+id+'"'),id);
 assert.equal((html.match(/data-lab="/g)||[]).length,9);
 assert.equal((html.match(/data-lab-reset="/g)||[]).length,3);
 const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);assert.equal(ids.length,new Set(ids).size);
}
new Script(read('dist/script.js','utf8'));
new Script(read('dist/scene.js','utf8'));
assert.equal(read('dist/script.js','utf8').split("https://www.linkedin.com/in/bharadwaj-devarakonda-50a356278/").length,3);
for(const name of ['scene.js','scene.css','portrait.webp','cases.js' ,'cases.css','data.js','script.js','disciplines.js','index.html','style.css','favicon.svg','quarry.webp','geotechnical.webp','mechanical.webp'])assert.deepEqual(read('dist/'+name),read('docs/'+name),name);
console.log('PASS: eight bilingual project entries, three discipline sections, nine sliders, three reset controls, illustrative lab calculations, JavaScript syntax, unique IDs and exact publishing copies.');

const studies=context.window.CaseStudies.cases;
const expected=[[92.38,68.95],[150,120],[500,1000/3],[9.6,19.2],[250,300],[48,57]];
const all=Object.values(studies).flat();
assert.equal(all.length,6);
all.forEach((c,i)=>{
 close(c.calc(c.base)[0],expected[i][0]);
 close(c.calc(c.variant)[0],expected[i][1]);
 for(const inputs of [c.base,c.variant,c.fields.map(f=>f[2]),c.fields.map(f=>f[3])]){
  assert.ok(c.calc(inputs).every(Number.isFinite));
 }
});
for(const lang of ['en','de']){
 const html=lab.render(lang,d);
 assert.equal((html.match(/class="study"/g)||[]).length,6);
 assert.equal((html.match(/data-field="/g)||[]).length,18);
 for(const c of all)assert.ok(html.includes(c.name.split('|')[lang==='de'?1:0]));
}
console.log('PASS: six bilingual cases, 18 additional inputs, worked examples and boundary values.');
