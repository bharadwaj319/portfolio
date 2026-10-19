import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root = new URL('.', import.meta.url);
let checks=0;
const ok=(value,message)=>{assert.ok(value,message);checks++;};
const eq=(a,b,message)=>{assert.deepEqual(a,b,message);checks++;};
const listeners={},windowListeners={},nodes=new Map();
let filterNodes=[];
class Node {
 constructor(id=''){this.id=id;this.value='';this.attributes={};this.dataset={};this._html='';this.textContent='';}
 set innerHTML(value){this._html=value;if(this.id==='header'||this.id==='main'){
  for(const m of value.matchAll(/<[^>]+\bid="([^"]+)"[^>]*>/g)){
   const n=new Node(m[1]);const v=m[0].match(/\bvalue="([^"]*)"/);if(v)n.value=v[1];nodes.set(n.id,n);
  }
  if(this.id==='main')filterNodes=[...value.matchAll(/<button[^>]+data-filter="([^"]+)"[^>]*>/g)].map(m=>{const n=new Node();n.dataset.filter=m[1];return n;});
 }}
 get innerHTML(){return this._html;}
 setAttribute(k,v){this.attributes[k]=v;}
 focus(){this.focused=true;}
 scrollIntoView(){this.scrolled=true;}
}
for(const id of ['header','main','footer','skip'])nodes.set(id,new Node(id));
const document={querySelector:s=>nodes.get(s.slice(1)),querySelectorAll:s=>s==='[data-filter]'?filterNodes:[],documentElement:{lang:'en'},title:'',addEventListener:(k,v)=>listeners[k]=v};
const location={hash:'#/'};
const storage=new Map();
const context={document,location,history:{replaceState:(_,__,hash)=>location.hash=hash},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},URLSearchParams,console,window:null};
context.window=context;context.addEventListener=(k,v)=>windowListeners[k]=v;context.scrollTo=()=>{};context.matchMedia=()=>({matches:true});
vm.createContext(context);
for(const f of ['dist/data.js','dist/script.js'])vm.runInContext(fs.readFileSync(new URL(f,root),'utf8'),context,{filename:f});
const app=context.PortfolioApp, D=context.PORTFOLIO;
const text=()=>nodes.get('main').innerHTML;
const go=hash=>{location.hash=hash;windowListeners.hashchange();};
const click=selector=>listeners.click({target:{closest:s=>s===selector?selector.split(',').map(x=>nodes.get(x.slice(1))).find(Boolean):null},preventDefault(){}});
const snapshots=[];
function capture(name){snapshots.push({name,html:`<html lang="${document.documentElement.lang}"><head><title>${document.title}</title></head><body>${nodes.get('header').innerHTML}<main id="main">${text().replace('<div id="project-results" class="project-grid"></div>', '<div id="project-results" class="project-grid">'+(nodes.get('project-results')?.innerHTML||'')+'</div>')}</main>${nodes.get('footer').innerHTML}</body></html>`});}
ok(text().includes('Bharadwaj'),'Home renders');capture('home-en');
eq(D.projects.length,8,'Eight portfolio entries');
eq(new Set(D.projects.map(p=>p.id)).size,8,'Unique project IDs');
for(const d of D.disciplines){const matches=app.matched({d:d.id,type:'all',q:''});ok(matches.length>0,`${d.id} has projects`);ok(matches.every(p=>p.tags.includes(d.id)),'Discipline filtering');go('#/work?d='+d.id);eq(app.getFilters().d,d.id,'Deep-linked filter');capture('discipline-'+d.id);}
go('#/work');eq(app.matched(app.getFilters()).length,8,'All results');
let button={dataset:{filter:'fem'}};
listeners.click({target:{closest:s=>s==='[data-filter]'?button:null}});eq(app.getFilters().d,'fem','Discipline button event');ok(location.hash.includes('d=fem'),'Shareable filter URL');
listeners.change({target:{id:'context-filter',value:'training'}});eq(app.matched(app.getFilters()).length,1,'Combined context filter');
listeners.input({target:{id:'project-search',value:'PLAXIS'}});eq(app.matched(app.getFilters()).length,1,'Combined software search');
listeners.input({target:{id:'project-search',value:'zz-no-match'}});eq(app.matched(app.getFilters()).length,0,'Empty results');ok(nodes.get('project-results').innerHTML.includes('No matching entries'),'Empty-state message');
click('#reset-filters,#empty-reset');eq(app.matched(app.getFilters()).length,8,'Reset restores all entries');
go('#/work?d=unknown&type=unknown');eq(app.getFilters().d,'all','Invalid discipline safe fallback');eq(app.getFilters().type,'all','Invalid context safe fallback');
go('#/work?q=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E');ok(text().includes('&lt;img'),'Search safely escaped');ok(!text().includes('<img src=x'),'Search cannot inject markup');
go('#/work?d=cad');go('#/project/cad-documentation');ok(text().includes('href="#/work?d=cad"'),'Project returns to filtered index');
for(const p of D.projects){for(const l of ['en','de']){
 ok(p[l].missing.length>0,`${p.id} explicit asset gaps`);ok(p[l].boundary.length>25,`${p.id} scope boundary`);ok(p[l].source.length>10,`${p.id} supplied source`);
}}
for(const language of ['en','de']){
 if(app.getLanguage()!==language)click('#language');
 eq(document.documentElement.lang,language,'Language updates document');
 for(const path of ['/', '/work','/skills','/profile','/assets',...D.projects.map(p=>'/project/'+p.id)]){
  go('#'+path);ok(text().length>500,`${language}:${path} renders`);ok(!text().includes('undefined'),`${path} has resolved data`);capture(language+path.replaceAll('/','-'));
 }
 for(const p of D.projects){go('#/project/'+p.id);ok(text().includes(p[language].title.replaceAll('&','&amp;')),'Project title');ok(text().includes(language==='en'?'Not supplied':'Nicht bereitgestellt'),'Missing evidence status');}
}
eq(storage.get('bd-language'),'de','Language preference stored');
go('#/project/unknown');ok(text().includes('404'),'Unknown project fallback');
go('#/unknown');ok(text().includes('404'),'Unknown route fallback');
// No external embeds, public profile links, analytics or GitHub changes in the app.
const source=['dist/index.html','dist/script.js','dist/style.css','dist/data.js'].map(f=>fs.readFileSync(new URL(f,root),'utf8')).join('\n');
ok(!/https?:\/\//.test(source.replaceAll('https://bharadwaj-devarakonda-portfolio.legendbharadwaj.chatgpt.site','')),'No third-party asset or tracking dependencies');
ok(!/github\.com/.test(source),'No invented GitHub URL');
ok(fs.readFileSync(new URL('dist/index.html',root),'utf8').includes('content="index,follow"'),'Public indexing metadata');
fs.writeFileSync('/tmp/bd-portfolio-snapshots.json',JSON.stringify(snapshots));
console.log(`${checks} content, route, language, filter and event checks passed. ${snapshots.length} rendered documents captured for structural validation.`);
