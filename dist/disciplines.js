/* Dedicated engineering experiences. Models are illustrative teaching examples. */
(() => {
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TEX={
 geotechnical:{
  image:'geotechnical.webp', alt:['Conceptual geotechnical investigation with drilling rig and exposed soil strata','Konzeptionelle Baugrunderkundung mit Bohrgerät und freiliegenden Bodenschichten'],
  name:['Geotechnical engineering','Geotechnik'], title:['Understand the ground.','Den Baugrund verstehen.'],
  description:['I connect rock and soil behaviour with excavation planning, stability assessment and ground-movement analysis. My master’s thesis focused on analytical predictions of subsidence, tilt and strain.','Ich verbinde das Verhalten von Fels und Boden mit Abbauplanung, Standsicherheitsbetrachtung und Bodenbewegungsanalyse. In meiner Masterarbeit untersuchte ich analytische Prognosen von Senkungen, Neigungen und Dehnungen.'],
  expertise:[['Ground movement & settlement','Bodenbewegungen & Setzungen'],['Slope & retaining structures','Böschungen & Stützbauwerke'],['Geotechnical modelling fundamentals','Grundlagen geotechnischer Modellierung']],
  software:['Excel','PLAXIS 2D/3D','GEO5','QGIS'],
  projects:['ground-movements','fem-geotechnical-training','indian-mining-standards'],
  demo:['Settlement trough explorer','Senkungsmulde interaktiv'],
  demoDesc:['Explore how a Gaussian trough changes with maximum settlement and characteristic width.','Untersuchen Sie, wie sich eine Gaußsche Senkungsmulde mit maximaler Senkung und charakteristischer Breite ändert.'],
  caveat:['Illustrative Gaussian profile; not a calibrated subsidence prediction, site-specific assessment or design calculation.','Illustratives Gauß-Profil; keine kalibrierte Senkungsprognose, standortbezogene Bewertung oder Bemessung.'],
  type:'geo'
 },
 mechanical:{
  image:'mechanical.webp',alt:['Conceptual mechanical shaft and bearing assembly','Konzeptionelle Wellen- und Lagerbaugruppe'],
  name:['Mechanical engineering','Maschinenbau'],title:['Design for real systems.','Für reale Systeme konstruieren.'],
  description:['My mechanical-engineering foundation includes CAD part and assembly modelling, technical drawings, material and geometry fundamentals, and structural simulation training.','Meine Maschinenbaugrundlagen umfassen CAD-Bauteil- und Baugruppenmodellierung, technische Zeichnungen, Werkstoff- und Geometriegrundlagen sowie Übungen zur Struktursimulation.'],
  expertise:[['CAD parts & assemblies','CAD-Bauteile & Baugruppen'],['Engineering drawings & documentation','Technische Zeichnungen & Dokumentation'],['Structural & thermal FEM fundamentals','Grundlagen der Struktur- & thermischen FEM']],
  software:['SOLIDWORKS','AutoCAD','Inventor','ANSYS'],
  projects:['cad-documentation','solar-distillation','fem-geotechnical-training'],
  demo:['Cantilever beam lab','Kragträger-Labor'],
  demoDesc:['Change the load, span and beam depth to investigate elastic bending.','Verändern Sie Last, Spannweite und Trägerhöhe, um elastische Biegung zu untersuchen.'],
  caveat:['Teaching example: prismatic rectangular beam, linear elasticity, ideal fixed support, E = 210 GPa, width = 40 mm; ignores self-weight and buckling. Not a verified structural design.','Lehrbeispiel: prismatischer Rechteckträger, lineare Elastizität, ideale Einspannung, E = 210 GPa, Breite = 40 mm; ohne Eigengewicht und Knicken. Kein geprüfter Standsicherheitsnachweis.'],
  type:'mech'
 },
 mining:{
  image:'quarry.webp',alt:['Conceptual aerial view of a terraced aggregate quarry','Konzeptionelle Luftaufnahme eines terrassierten Zuschlagstofftagebaus'],
  name:['Mining engineering','Bergbauingenieurwesen'],title:['Plan extraction responsibly.','Rohstoffgewinnung verantwortungsvoll planen.'],
  description:['Professional experience preparing operating-plan documents and technical drawings for sand and gravel extraction in Germany, with academic work in underground ventilation and geomechanics.','Berufserfahrung in der Erstellung von Betriebsplanunterlagen und technischen Zeichnungen für die Sand- und Kiesgewinnung in Deutschland sowie akademische Arbeiten zu untertägiger Bewetterung und Geomechanik.'],
  expertise:[['Mine planning & operating plans','Bergbauplanung & Betriebspläne'],['Extraction, rehabilitation & groundwater monitoring','Abbau, Wiedernutzbarmachung & Grundwassermonitoring'],['Equipment productivity & underground ventilation','Maschinenproduktivität & Bewetterung']],
  software:['AutoCAD','QGIS','Ventsim','Excel'],
  projects:['open-pit-planning','mine-ventilation','gis-spatial-workflows'],
  demo:['Wheel-loader productivity explorer','Radlader-Produktivität interaktiv'],
  demoDesc:['Test how bucket volume, fill factor, cycle duration and operational efficiency affect indicative throughput.','Untersuchen Sie den Einfluss von Schaufelvolumen, Füllgrad, Zyklusdauer und Betriebseffizienz auf die rechnerische Förderleistung.'],
  caveat:['Hypothetical loose-material volume model, with illustrative bulk density 1.7 t/m³. Not measured field data, equipment recommendation or a capacity guarantee.','Hypothetisches Modell für lockeres Schüttgut mit beispielhafter Schüttdichte von 1,7 t/m³. Keine Felddaten, Maschinenempfehlung oder Leistungsgarantie.'],
  type:'mine'
 }
};
const defaults={geo:{settlement:80,width:24},mech:{load:1,span:300,depth:40},mine:{bucket:4,fill:90,cycle:80,efficiency:80}};
const values=JSON.parse(JSON.stringify(defaults));
const fields={
 geo:[{key:'settlement',label:['Maximum settlement','Maximale Senkung'],unit:'mm',min:10,max:200,step:5},{key:'width',label:['Trough width parameter','Muldenbreitenparameter'],unit:'m',min:8,max:40,step:1}],
 mech:[{key:'load',label:['Tip force','Endkraft'],unit:'kN',min:.1,max:2,step:.1},{key:'span',label:['Cantilever length','Kraglänge'],unit:'mm',min:100,max:650,step:10},{key:'depth',label:['Section depth','Querschnittshöhe'],unit:'mm',min:20,max:80,step:2}],
 mine:[{key:'bucket',label:['Bucket volume','Schaufelvolumen'],unit:'m³',min:1,max:8,step:.25},{key:'fill',label:['Bucket fill factor','Schaufelfüllgrad'],unit:'%',min:50,max:100,step:5},{key:'cycle',label:['Cycle time','Zykluszeit'],unit:'s',min:30,max:150,step:5},{key:'efficiency',label:['Operational efficiency','Betriebseffizienz'],unit:'%',min:40,max:95,step:5}]
};
const calc={
 geo:v=>({peak:v.settlement,inflection:v.width,at30:v.settlement*Math.exp(-900/(2*v.width**2))}),
 mech:v=>{const F=v.load*1000,L=v.span,b=40,h=v.depth,E=210000,I=b*h**3/12;return {deflection:F*L**3/(3*E*I),stress:6*F*L/(b*h*h),I,ratio:F*L**3/(3*E*I)/L}},
 mine:v=>{const nominal=v.bucket*(3600/v.cycle),volume=nominal*(v.fill/100)*(v.efficiency/100);return {nominal,volume,tonnes:volume*1.7,relative:volume/nominal,cycles:3600/v.cycle*v.efficiency/100}}
};
let activeLang='en', observer=null;
const tr=(a)=>a[activeLang==='de'?1:0];
const T=(en,de)=>activeLang==='de'?de:en;
const fmt=(n,d=1)=>new Intl.NumberFormat(activeLang==='de'?'de-DE':'en-GB',{maximumFractionDigits:d,minimumFractionDigits:0}).format(n);
function fieldsHtml(type){
 return fields[type].map(f=>'<label class="lab-field" for="'+type+'-'+f.key+'"><span class="lab-field-label"><span>'+esc(tr(f.label))+'</span><output id="'+type+'-'+f.key+'-value" for="'+type+'-'+f.key+'">'+fmt(values[type][f.key],2)+' '+esc(f.unit)+'</output></span><input id="'+type+'-'+f.key+'" type="range" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" value="'+values[type][f.key]+'" data-lab="'+type+'" data-param="'+f.key+'"></label>').join('');
}
function metric(label,id,value,unit){return '<div class="lab-metric"><span>'+esc(label)+'</span><strong id="'+id+'">'+esc(value)+'</strong><small>'+esc(unit)+'</small></div>'}
function resultHtml(type){
 const result=calc[type](values[type]);
 if(type==='geo')return metric(T('Peak settlement','Max. Senkung'),'geo-peak',fmt(result.peak,0),'mm')+metric(T('Inflection distance','Wendepunktabstand'),'geo-inflection',fmt(result.inflection,0),'m')+metric(T('Settlement at 30 m','Senkung bei 30 m'),'geo-at30',fmt(result.at30,1),'mm');
 if(type==='mech')return metric(T('Tip deflection','Enddurchbiegung'),'mech-deflection',fmt(result.deflection,3),'mm')+metric(T('Fixed-end stress','Einspannspannung'),'mech-stress',fmt(result.stress,1),'MPa')+metric(T('Second moment','Flächenträgheitsmoment'),'mech-I',fmt(result.I,0),'mm⁴');
 return metric(T('Hourly loose volume','Schüttvolumen pro Stunde'),'mine-volume',fmt(result.volume,1),'m³/h')+metric(T('Mass throughput','Massenförderleistung'),'mine-tonnes',fmt(result.tonnes,1),'t/h')+metric(T('Effective cycles','Effektive Zyklen'),'mine-cycles',fmt(result.cycles,1),T('cycles/h','Zyklen/h'));
}
function graphicHtml(type){
 if(type==='mine')return '<div class="mine-graphic"><div class="bar-row"><div><span>'+T('Nominal cycle capacity','Nominelle Zyklusleistung')+'</span><strong id="mine-nominal"></strong></div><div class="bar"><span style="width:100%"></span></div></div><div class="bar-row effective"><div><span>'+T('Effective loose volume','Effektives Schüttvolumen')+'</span><strong id="mine-effective"></strong></div><div class="bar"><span id="mine-effective-bar"></span></div></div><p class="lab-formula">Q = V × f × (3600 / t) × η</p><p class="lab-chart-note">'+T('The reduction reflects fill factor and operating efficiency.','Die Reduktion berücksichtigt Füllgrad und Betriebseffizienz.')+'</p></div>';
 return '<canvas id="'+type+'-canvas" class="lab-canvas" height="180" role="img" aria-label="'+esc(type==='geo'?T('Gaussian settlement profile showing settlement in millimetres versus distance in metres','Gaußsches Senkungsprofil: Senkung in Millimetern über Abstand in Metern'):T('Illustrative cantilever deflection shape, exaggerated for clarity','Illustrative Kragträgerverformung, zur Verdeutlichung überhöht'))+'"></canvas><div class="chart-legend"><span><i></i>'+ (type==='geo'?T('Settlement profile','Senkungsprofil'):T('Deflected shape','Verformte Achse'))+'</span><span class="lab-formula">'+(type==='geo'?'s(x) = sₘₐₓ · exp(−x² / 2i²)':'δ = FL³ / 3EI')+'</span></div>';
}
function labHtml(conf){const type=conf.type;return '<article class="lab" aria-labelledby="'+type+'-lab-title"><div class="lab-head"><div class="lab-head-copy"><span class="lab-kicker"><span class="live-dot"></span>'+T('Interactive engineering lab','Interaktives Ingenieurlabor')+'</span><h3 id="'+type+'-lab-title">'+esc(tr(conf.demo))+'</h3><p>'+esc(tr(conf.demoDesc))+'</p></div><button class="lab-reset" type="button" data-lab-reset="'+type+'">'+T('Reset','Zurücksetzen')+' ↺</button></div><div class="lab-body"><div class="lab-controls" role="group" aria-label="'+esc(T('Model inputs','Modelleingaben'))+'">'+fieldsHtml(type)+'</div><div class="lab-chart">'+graphicHtml(type)+'</div></div><div class="lab-metrics" aria-live="polite">'+resultHtml(type)+'</div><p id="'+type+'-warning" class="model-warning" hidden></p><p class="lab-disclaimer">'+T('Illustrative teaching model — not a site-specific engineering design or measured result.','Illustratives Lehrmodell — keine standortbezogene Bemessung oder Messergebnisse.')+'</p><details class="lab-note"><summary>'+T('Model assumptions & limitations','Modellannahmen & Grenzen')+'</summary><p>'+esc(tr(conf.caveat))+'</p></details></article>'}
function render(lang,portfolio){
 activeLang=lang;
 return Object.entries(TEX).map(([id,c])=>{
 const cards=c.projects.map(pid=>portfolio.projects.find(p=>p.id===pid)).filter(Boolean);
 return '<section class="discipline-section discipline-'+id+'" id="'+id+'" aria-labelledby="'+id+'-heading"><div class="wrap"><div class="discipline-hero"><div class="discipline-copy"><p class="discipline-overline">'+esc(tr(c.name))+'</p><h2 id="'+id+'-heading">'+esc(tr(c.title))+'</h2><p class="discipline-description">'+esc(tr(c.description))+'</p><ul class="expertise-list">'+c.expertise.map(x=>'<li><span aria-hidden="true">✓</span>'+esc(tr(x))+'</li>').join('')+'</ul><div class="discipline-tools" aria-label="'+T('Tools','Werkzeuge')+'">'+c.software.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><a class="button discipline-cta" href="#'+c.type+'-lab-title">'+T('Try the interactive lab','Interaktives Labor testen')+' <span aria-hidden="true">↓</span></a><a class="case-jump" href="#'+id+'-cases">'+T('Explore two cases','Zwei Fallstudien ansehen')+' ↓</a></div><figure class="discipline-figure"><img src="'+c.image+'" alt="'+esc(tr(c.alt))+'" loading="lazy" decoding="async" width="1200" height="800"><figcaption>'+T('Conceptual illustration · not an original project photograph','Konzeptionelle Illustration · kein Originalprojektfoto')+'</figcaption><div class="discipline-photo-label">'+esc(tr(c.name))+'</div></figure></div><div class="discipline-lower">'+labHtml(c)+'<aside class="discipline-projects" aria-label="'+T('Related project work','Passende Projekte')+'"><h3>'+T('Relevant work','Passende Arbeiten')+'</h3><p>'+T('Explore documented projects and technical practice.','Dokumentierte Projekte und technische Übungen entdecken.')+'</p>'+cards.map((p,i)=>'<a class="discipline-project" href="#project/'+esc(p.id)+'"><span class="project-mini-icon" aria-hidden="true">'+(['↗','◇','↳'][i])+'</span><span><strong>'+esc(p[lang].title)+'</strong><small>'+esc(p[lang].context)+'</small></span><span class="mini-arrow" aria-hidden="true">↗</span></a>').join('')+'<a class="text-link discipline-all-projects" href="#work">'+T('Browse all projects','Alle Projekte durchsuchen')+' <span aria-hidden="true">↗</span></a></aside></div>'+window.CaseStudies.render(id,lang)+'</div></section>';
 }).join('');
}
const $=id=>document.getElementById(id);
function update(type){
 const v=values[type],r=calc[type](v);window.SceneViews?.set(type,fields[type].map(f=>v[f.key]));
 fields[type].forEach(f=>{const e=$(type+'-'+f.key+'-value'),input=$(type+'-'+f.key);if(e)e.textContent=fmt(v[f.key],2)+' '+f.unit;if(input){input.setAttribute('aria-valuetext',fmt(v[f.key],2)+' '+f.unit);input.style.setProperty('--range-pct',((v[f.key]-f.min)/(f.max-f.min)*100)+'%')}});
 if(type==='geo'){if(!$('geo-peak'))return;$('geo-peak').textContent=fmt(r.peak,0);$('geo-inflection').textContent=fmt(r.inflection,0);$('geo-at30').textContent=fmt(r.at30,1);draw('geo')}
 if(type==='mech'){if(!$('mech-deflection'))return;$('mech-deflection').textContent=fmt(r.deflection,3);$('mech-stress').textContent=fmt(r.stress,1);$('mech-I').textContent=fmt(r.I,0);const warning=$('mech-warning');warning.hidden=r.ratio<.02;warning.textContent=T('Large deflection relative to span: the linear-elastic small-deflection model may be inaccurate.','Große Durchbiegung im Verhältnis zur Länge: Das linear-elastische Modell für kleine Verformungen kann ungenau sein.');draw('mech')}
 if(type==='mine'){if(!$('mine-volume'))return;$('mine-volume').textContent=fmt(r.volume,1);$('mine-tonnes').textContent=fmt(r.tonnes,1);$('mine-cycles').textContent=fmt(r.cycles,1);$('mine-nominal').textContent=fmt(r.nominal,1)+' m³/h';$('mine-effective').textContent=fmt(r.volume,1)+' m³/h';$('mine-effective-bar').style.width=(100*r.relative)+'%';}
}
function draw(type){
 const canvas=$(type+'-canvas');if(!canvas)return;const w=Math.round(canvas.clientWidth);if(w<30)return;
 const h=180,dpr=Math.min(window.devicePixelRatio||1,2);
 canvas.width=w*dpr;canvas.height=h*dpr;
 const ctx=canvas.getContext('2d');if(!ctx)return;ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);
 ctx.font='11px "Segoe UI", Arial, sans-serif';ctx.strokeStyle='#cfd8ce';ctx.fillStyle='#566b5c';ctx.lineWidth=1;
 const L=42,R=w-10,Tp=18,B=141;
 if(type==='geo'){
  const v=values.geo;let yMax=Math.max(50,Math.ceil(v.settlement/50)*50);
  // Settlement is positive downward, absolute horizontal domain fixed for comparison.
  const X=x=>L+(x+80)/160*(R-L),Y=y=>Tp+(y/yMax)*(B-Tp);
  ctx.textAlign='right';ctx.textBaseline='middle';
  for(let i=0;i<=4;i++){const y=yMax*i/4,py=Y(y);ctx.beginPath();ctx.moveTo(L,py);ctx.lineTo(R,py);ctx.stroke();ctx.fillText(fmt(y,0),L-5,py)}
  ctx.textAlign='center';ctx.textBaseline='top';
  [-80,-40,0,40,80].forEach(x=>{ctx.beginPath();ctx.moveTo(X(x),Tp);ctx.lineTo(X(x),B);ctx.stroke();ctx.fillText(String(x),X(x),B+6)});
  ctx.fillText(T('Distance (m)','Abstand (m)'),(L+R)/2,B+24);ctx.textAlign='left';ctx.fillText('mm',3,2);
  const pts=Array.from({length:161},(_,i)=>[-80+i,v.settlement*Math.exp(-((-80+i)**2)/(2*v.width**2))]);
  const grad=ctx.createLinearGradient(0,Tp,0,B);grad.addColorStop(0,'#b66a4120');grad.addColorStop(1,'#b66a416a');ctx.beginPath();ctx.moveTo(X(-80),Tp);pts.forEach(([x,y])=>ctx.lineTo(X(x),Y(y)));ctx.lineTo(X(80),Tp);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
  ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y)));ctx.strokeStyle='#a85636';ctx.lineWidth=2.7;ctx.stroke();
  ctx.fillStyle='#a85636';[-v.width,0,v.width].forEach(x=>{ctx.beginPath();ctx.arc(X(x),Y(v.settlement*Math.exp(-x*x/(2*v.width*v.width))),3.5,0,2*Math.PI);ctx.fill()});
 }else{
  const v=values.mech,r=calc.mech(v),l=40,right=w-19,y0=54,scale=68,thick=8+(v.depth/80)*12;
  // Baseline and idealised exaggerated deflection shape.
  ctx.strokeStyle='#a1aca4';ctx.lineWidth=1.5;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(l,y0);ctx.lineTo(right,y0);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#697f77';ctx.fillRect(l-10,y0-35,12,72);ctx.strokeStyle='#a8b7b0';for(let i=0;i<8;i++){const k=y0-34+i*9;ctx.beginPath();ctx.moveTo(l-10,k);ctx.lineTo(l-18,k+7);ctx.stroke()}
  const maxShape=Math.min(1,r.deflection/1.5),bend=Math.max(1.5,maxShape*scale);
  const Y=x=>y0+bend*(x*x*(3-x)/2);
  ctx.beginPath();for(let i=0;i<=100;i++){const q=i/100,x=l+(right-l)*q,y=Y(q);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}
  ctx.strokeStyle='#315f71';ctx.lineWidth=thick;ctx.lineCap='butt';ctx.stroke();ctx.lineCap='round';
  ctx.strokeStyle='#a85636';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(right-10,7);ctx.lineTo(right-10,Y(1)-thick/2-3);ctx.stroke();ctx.beginPath();ctx.moveTo(right-15,Y(1)-thick/2-11);ctx.lineTo(right-10,Y(1)-thick/2-3);ctx.lineTo(right-5,Y(1)-thick/2-11);ctx.stroke();
  ctx.fillStyle='#a85636';ctx.textAlign='right';ctx.fillText(fmt(v.load,1)+' kN',right-19,13);
  ctx.strokeStyle='#a1aca4';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(l,153);ctx.lineTo(right,153);ctx.moveTo(l,149);ctx.lineTo(l,157);ctx.moveTo(right,149);ctx.lineTo(right,157);ctx.stroke();ctx.fillStyle='#566b5c';ctx.textAlign='center';ctx.fillText(fmt(v.span,0)+' mm · '+T('shape exaggerated','Verformung überhöht'),(l+right)/2,170);
 }
}
function mount(){
 window.CaseStudies.mount();
 const inputs={...window.CaseStudies.states};
 for(const k of Object.keys(fields))inputs[k]=fields[k].map(f=>values[k][f.key]);
 window.SceneViews.mount(activeLang,inputs);
 if(observer)observer.disconnect();
 if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(es=>es.forEach(e=>draw(e.target.id.split('-')[0])));['geo','mech'].forEach(id=>{const c=$(id+'-canvas');if(c)observer.observe(c)})}
 ['geo','mech','mine'].forEach(update);
}
document.addEventListener('input',e=>{const input=e.target.closest('input[data-lab]');if(!input)return;const type=input.dataset.lab,key=input.dataset.param;if(values[type]&&key in values[type]){values[type][key]=Number(input.value);update(type)}});
document.addEventListener('click',e=>{const button=e.target.closest('button[data-lab-reset]');if(!button)return;const type=button.dataset.labReset;if(!defaults[type])return;Object.assign(values[type],defaults[type]);fields[type].forEach(f=>{const input=$(type+'-'+f.key);if(input)input.value=values[type][f.key]});update(type)});
window.EngineeringDisciplines={render,mount,calc,defaults};
})();
