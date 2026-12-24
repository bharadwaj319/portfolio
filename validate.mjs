import {readFileSync as read} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
import assert from 'node:assert/strict';
const context={window:{}};
runInNewContext(read('dist/data.js','utf8'),context);
const d=context.window.PORTFOLIO;
assert.equal(d.projects.length,8);
assert.equal(new Set(d.projects.map(x=>x.id)).size,8);
for(const p of d.projects){
 assert.ok(p.tags.every(tag=>d.disciplines.some(x=>x.id===tag)));
 for(const lang of ['en','de']){
   for(const key of ['title','subtitle','summary','context','role','period','challenge','boundary'])assert.ok(p[lang][key]);
   for(const key of ['contribution','outputs','missing'])assert.ok(p[lang][key].length);
 }
}
new Script(read('dist/script.js','utf8'));
for(const name of ['data.js','script.js','index.html','style.css','favicon.svg','quarry.webp'])assert.deepEqual(read('dist/'+name),read('docs/'+name),name);
console.log('PASS: eight bilingual project entries, data references, syntax and exact publishing copies.');
