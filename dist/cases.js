/* Each case has a fixed reference, a worked alternative and independent visitor inputs.
   The first input is the horizontal variable in the sensitivity chart. */
(() => {
'use strict';
const cases = {
geotechnical: [
{
 id:'water-table', name:'Groundwater rise in a sand pit|Grundwasseranstieg in einer Sandgrube',
 question:'How does a rising water table affect vertical effective stress at a monitoring point 6 m below ground?|Wie verändert ein steigender Grundwasserspiegel die effektive Vertikalspannung an einem Messpunkt 6 m unter Gelände?',
 fields:[['Water table depth|Flurabstand','m',0,6,.25],['Moist unit weight|Feuchtwichte','kN/m³',15,19,.5],['Saturated unit weight|Sättigungswichte','kN/m³',19,23,.5]],
 base:[4,18,20], variant:[1,18,20], preset:'After heavy rain|Nach Starkregen',
 outputs:[['Effective stress|Effektive Spannung','kPa'],['Total stress|Gesamtspannung','kPa'],['Pore pressure|Porenwasserdruck','kPa']],
 calc:([d,m,s])=>{const total=m*d+s*(6-d),u=9.81*(6-d);return [total-u,total,u]},
 formula:'σ′ᵥ = γₘ d + (γₛₐₜ − γw)(6 − d)',
 work:'At a water depth of 4 m, total stress is 112 kPa and pore pressure is 19.62 kPa. When the water rises to 1 m below ground, the corresponding values are 118 and 49.05 kPa. Effective stress falls from 92.38 to 68.95 kPa.|Bei 4 m Flurabstand betragen Gesamtspannung und Porenwasserdruck 112 und 19,62 kPa. Bei 1 m Flurabstand ergeben sich 118 und 49,05 kPa. Die effektive Spannung sinkt von 92,38 auf 68,95 kPa.',
 lesson:'Pore pressure rises faster than the weight of the overlying soil. Compare piezometer records with the assumed water levels before interpreting field behaviour.|Der Porenwasserdruck steigt stärker als die Auflast. Vor der Interpretation des Baugrundverhaltens sind die angenommenen Wasserstände mit Piezometermessungen abzugleichen.',
 limit:'Uniform sand, hydrostatic water pressure, water unit weight 9.81 kN/m³, zero suction. Seepage and slope stability require separate analysis.|Homogener Sand, hydrostatischer Wasserdruck, Wasserwichte 9,81 kN/m³, keine Saugspannung. Strömung und Böschungsstabilität erfordern eigene Untersuchungen.'
},
{
 id:'footing', name:'Machine foundation footprint|Aufstandsfläche eines Maschinenfundaments',
 question:'A processing plant has limited space for a rectangular pad. What happens to mean contact pressure when the pad is widened?|In einer Aufbereitungsanlage ist der Platz für ein Rechteckfundament begrenzt. Wie verändert eine Verbreiterung die mittlere Sohlpressung?',
 fields:[['Pad width|Fundamentbreite','m',1,4,.1],['Pad length|Fundamentlänge','m',1,5,.1],['Total vertical action|Vertikallast gesamt','kN',200,1800,25]],
 base:[2,3,900],variant:[2.5,3,900],preset:'Wider pad|Breiteres Fundament',
 outputs:[['Mean pressure|Mittlere Pressung','kPa'],['Contact area|Aufstandsfläche','m²'],['Load per unit length|Linienlast','kN/m']],
 calc:([b,l,n])=>[n/(b*l),b*l,n/l], formula:'q = N / (B × L)',
 work:'The 2 × 3 m pad carries 900 kN over 6 m², giving 150 kPa. A width of 2.5 m increases the area to 7.5 m² and reduces mean pressure to 120 kPa.|Bei 2 × 3 m verteilen sich 900 kN auf 6 m². Die mittlere Pressung beträgt 150 kPa. Bei 2,5 m Breite steigt die Fläche auf 7,5 m² und die Pressung sinkt auf 120 kPa.',
 lesson:'The extra 0.5 m of width reduces mean pressure by 20%. A layout review would also check available space, soil variability and equipment vibration.|Die zusätzliche Breite von 0,5 m senkt die mittlere Pressung um 20 %. Bei der Planung sind auch Platzbedarf, Baugrundschwankungen und Maschinenschwingungen zu prüfen.',
 limit:'Centred static action including assumed foundation weight, full contact. Bearing resistance, settlement, moments and dynamic effects are outside this model.|Mittige statische Last einschließlich angenommenem Eigengewicht, vollflächiger Kontakt. Grundbruch, Setzung, Momente und Dynamik bleiben unberücksichtigt.'
}],
mechanical:[
{
 id:'gears',name:'Conveyor reduction drive|Förderbandgetriebe',
 question:'A conveyor needs a slower output shaft. Compare two driven gears at the same motor speed and input torque.|Eine Förderanlage benötigt eine niedrigere Abtriebsdrehzahl. Vergleichen Sie zwei Abtriebsräder bei gleicher Motordrehzahl und gleichem Eingangsdrehmoment.',
 fields:[['Driven gear teeth|Zähne am Abtriebsrad','',30,120,1],['Motor speed|Motordrehzahl','rpm',600,1800,50],['Input torque|Antriebsmoment','N·m',10,100,5]],
 base:[60,1500,40],variant:[90,1500,40],preset:'90-tooth output|90 Zähne am Abtrieb',
 outputs:[['Output speed|Abtriebsdrehzahl','rpm'],['Output torque|Abtriebsmoment','N·m'],['Reduction ratio|Übersetzung','×']],
 calc:([z,n,t])=>[n*20/z,t*z/20*.95,z/20],formula:'i = z₂ / 20   ·   n₂ = n₁ / i   ·   T₂ = 0.95 T₁ i',
 work:'A 20-tooth pinion driving 60 teeth gives 500 rpm and 114 N·m at 95% efficiency. With 90 teeth, output falls to 333.33 rpm and torque rises to 171 N·m.|Ein Ritzel mit 20 Zähnen treibt ein Rad mit 60 Zähnen an. Bei 95 % Wirkungsgrad ergeben sich 500 U/min und 114 N·m. Mit 90 Zähnen sinkt die Drehzahl auf 333,33 U/min und das Moment steigt auf 171 N·m.',
 lesson:'The slower option increases torque by 50%. With a fixed gear module it also needs more centre distance, so the housing layout must be reconsidered.|Die langsamere Variante erhöht das Drehmoment um 50 %. Bei gleichem Modul vergrößert sich der Achsabstand. Daher ist der Gehäuseentwurf zu überprüfen.',
 limit:'Single external spur gear pair, steady state, 20-tooth driver and assumed 95% efficiency. Values are magnitudes. Tooth strength, bearings and start-up loads are excluded.|Ein außenverzahntes Stirnradpaar, stationärer Betrieb, 20 Zähne am Ritzel und angenommene 95 % Wirkungsgrad. Betragswerte ohne Zahnfestigkeit, Lager- und Anfahrbelastungen.'
},
{
 id:'expansion',name:'Thermal movement of a steel pipe|Wärmedehnung einer Stahlleitung',
 question:'How much free movement would a heat-recovery pipe experience between cold installation and operating temperature?|Wie stark würde sich eine Leitung zur Wärmerückgewinnung zwischen kalter Montage und Betrieb frei ausdehnen?',
 fields:[['Temperature rise|Temperaturanstieg','K',0,120,5],['Pipe length|Rohrlänge','m',2,40,1],['Expansion coefficient|Ausdehnungskoeffizient','µm/(m·K)',10,18,.5]],
 base:[40,20,12],variant:[80,20,12],preset:'Hotter process|Höhere Prozesstemperatur',
 outputs:[['Free extension|Freie Ausdehnung','mm'],['Thermal strain|Wärmedehnung','µm/m'],['Extension per metre|Dehnung je Meter','mm/m']],
 calc:([dt,l,a])=>[a*l*dt/1000,a*dt,a*dt/1000],formula:'ΔL = α L ΔT',
 work:'For 20 m of pipe and α = 12 µm/(m·K), a 40 K rise adds 9.6 mm. Increasing the temperature difference to 80 K doubles the free movement to 19.2 mm.|Für 20 m Rohr und α = 12 µm/(m·K) ergibt ein Anstieg um 40 K eine Verlängerung von 9,6 mm. Bei 80 K verdoppelt sich die freie Bewegung auf 19,2 mm.',
 lesson:'The extra 9.6 mm matters at equipment connections. Review support locations and restraint conditions before assessing nozzle loads.|Die zusätzlichen 9,6 mm sind an Maschinenanschlüssen relevant. Vor der Bewertung der Stutzenlasten sind Lagerung und Zwängungen zu untersuchen.',
 limit:'Uniform temperature, constant coefficient and unrestricted axial movement. Actual restraint forces and expansion joint sizing require a piping analysis.|Gleichmäßige Temperatur, konstanter Koeffizient und freie Längsbewegung. Zwängungskräfte und Kompensatorauslegung erfordern eine Rohrleitungsberechnung.'
}],
mining:[
{
 id:'haulage',name:'Truck fleet and crusher capacity|Lkw-Flotte und Brecherkapazität',
 question:'Would a fourth truck increase the output of a quarry feeding a 300 t/h crusher?|Steigert ein vierter Lkw den Durchsatz eines Steinbruchs mit einem Brecher für 300 t/h?',
 fields:[['Trucks in service|Lkw im Einsatz','',1,8,1],['Payload per trip|Nutzlast je Fahrt','t',10,40,1],['Round trip incl. loading|Umlauf inkl. Beladung','min',10,50,1]],
 base:[3,25,18],variant:[4,25,18],preset:'Fourth truck|Vierter Lkw',
 outputs:[['Plant throughput|Anlagendurchsatz','t/h'],['Fleet potential|Flottenpotenzial','t/h'],['Excess truck capacity|Überschuss der Flotte','t/h']],
 calc:([n,p,t])=>{const f=n*p*60/t;return [Math.min(f,300),f,Math.max(0,f-300)]},formula:'Q = min(300, n × P × 60 / t)',
 work:'Three trucks move 3 × 25 × 60 / 18 = 250 t/h. Four could deliver 333.33 t/h, but the crusher limits output to 300 t/h. A fifth truck adds no throughput under these assumptions.|Drei Lkw fördern 3 × 25 × 60 / 18 = 250 t/h. Vier könnten 333,33 t/h liefern, der Brecher begrenzt den Durchsatz auf 300 t/h. Ein fünfter Lkw bringt unter diesen Annahmen keinen Mehrdurchsatz.',
 lesson:'The fourth truck adds 50 t/h of processed material. Compare the value of that gain with truck costs and check queue times in the field.|Der vierte Lkw erhöht die verarbeitete Menge um 50 t/h. Dem Mehrwert stehen Fahrzeugkosten gegenüber. Wartezeiten sind vor Ort zu prüfen.',
 limit:'Steady average flow, identical trucks, constant payload and queue-free cycle time. No downtime, stockpile buffer or separate loading constraint.|Stationärer Mittelwert, gleiche Fahrzeuge, konstante Nutzlast und Umlaufzeit ohne Warteschlangen. Ohne Ausfälle, Zwischenlager oder separate Begrenzung der Beladung.'
},
{
 id:'screening',name:'Fine aggregate recovery|Feinkornausbringung',
 question:'How many tonnes of fine material reach the undersize stream when screen recovery improves?|Wie viel Feinkorn gelangt bei verbessertem Ausbringen in den Siebdurchgang?',
 fields:[['Fines recovery|Feinkornausbringen','%',60,100,1],['Feed rate|Aufgabemenge','t/h',50,500,10],['Fines in feed|Feinkornanteil','%',10,80,5]],
 base:[80,200,30],variant:[95,200,30],preset:'Improved separation|Verbesserte Trennung',
 outputs:[['Recovered fines|Gewonnenes Feinkorn','t/h'],['Misplaced fines|Feinkorn im Überlauf','t/h'],['Total oversize stream|Gesamter Siebüberlauf','t/h']],
 calc:([r,f,p])=>{const fine=f*p/100,q=fine*r/100;return [q,fine-q,f-q]},formula:'Qᶠ = F × (p / 100) × (r / 100)',
 work:'At 200 t/h with 30% fines, 60 t/h of fines enter the screen. Increasing recovery from 80% to 95% lifts recovered fines from 48 to 57 t/h. Misplaced fines fall from 12 to 3 t/h.|Bei 200 t/h Aufgabe und 30 % Feinkorn gelangen 60 t/h Feinkorn auf das Sieb. Steigt das Ausbringen von 80 auf 95 %, steigt die gewonnene Menge von 48 auf 57 t/h. Der Feinkornverlust sinkt von 12 auf 3 t/h.',
 lesson:'The model shifts 9 t/h into the fine stream at unchanged feed. Sampling both products would show whether the improvement also preserves grading.|Bei gleicher Aufgabe gelangen 9 t/h mehr in den Feinkornstrom. Proben beider Produkte zeigen, ob die Kornverteilung weiterhin den Vorgaben entspricht.',
 limit:'Two dry streams, no material loss and all coarse particles retained. Recovery is an input. Moisture, blinding and coarse contamination are excluded.|Zwei trockene Produktströme, keine Verluste, vollständiger Grobkornrückhalt. Das Ausbringen ist vorgegeben. Feuchte, Siebverstopfung und Grobkorn im Durchgang sind ausgeschlossen.'
}]};
let lang='en';
const states={};
const tr=s=>s.split('|')[lang==='de'?1:0]||s.split('|')[0];
const unit=s=>lang==='de'&&s==='rpm'?'U/min':s;
const fmt=n=>n.toLocaleString(lang==='de'?'de-DE':'en-GB',{maximumFractionDigits:3});
const byId=id=>document.getElementById(id);
const list=Object.values(cases).flat();
for(const c of list)states[c.id]=c.base.slice();
function view(c){
 const v=states[c.id];
 return '<details class="study" id="'+c.id+'"><summary><span>'+tr(c.name)+'</span><span class="study-go" aria-hidden="true">+</span></summary><div class="study-content"><p class="study-question">'+tr(c.question)+'</p><div class="study-grid"><div class="study-inputs"><div class="study-actions"><button type="button" data-restore="base">'+tr('Reset|Zurücksetzen')+'</button><button type="button" data-restore="variant">'+tr(c.preset)+'</button></div>'+
 c.fields.map(([label,u,min,max,step],i)=>'<label class="lab-field"><span class="lab-field-label"><span>'+tr(label)+'</span><output for="'+c.id+i+'">'+fmt(v[i])+' '+unit(u)+'</output></span><input id="'+c.id+i+'" aria-label="'+tr(label)+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v[i]+'" data-field="'+i+'"></label>').join('')+
 '</div><div class="study-plot"><strong>'+tr(c.outputs[0][0])+' ('+unit(c.outputs[0][1])+')</strong><canvas role="img" aria-label="'+tr(c.outputs[0][0])+' / '+tr(c.fields[0][0])+'"></canvas><div class="study-legend"><span>● '+tr('Current|Aktuell')+'</span><span>○ '+tr('Reference|Ausgangswert')+'</span></div></div></div><div class="lab-metrics" aria-live="polite"></div><div class="study-reading"><div><h4>'+tr('Worked example|Rechenbeispiel')+'</h4><p>'+tr(c.work)+'</p></div><div><h4>'+tr('What changes on site?|Was bedeutet das für die Praxis?')+'</h4><p>'+tr(c.lesson)+'</p></div></div><div class="study-method"><b>'+c.formula+'</b><p>'+tr(c.limit)+'</p></div></div></details>';
}
function render(key,language){
 lang=language;
 return '<div class="study-block" id="'+key+'-cases"><div class="study-title"><h3>'+tr('Practical case studies|Fallstudien aus der Praxis')+'</h3><span>'+tr('Hypothetical examples · adjustable inputs|Fiktive Beispiele · veränderbare Eingaben')+'</span></div>'+cases[key].map(view).join('')+'</div>';
}
function plot(c,box){
 const el=box.querySelector('canvas'),w=el.clientWidth,h=170;
 if(!w||!box.open)return;
 const scale=Math.min(devicePixelRatio||1,2);el.width=w*scale;el.height=h*scale;
 const ctx=el.getContext('2d');ctx.scale(scale,scale);
 const color=getComputedStyle(box).getPropertyValue('--disc').trim();
 const [label,u,lo,hi,step]=c.fields[0],v=states[c.id],base=c.calc(c.base)[0];
 const n=Math.round((hi-lo)/step);
 const points=Array.from({length:n+1},(_,i)=>c.calc([lo+i*step,...v.slice(1)])[0]);
 const top=Math.max(base,...points)*1.12;
 const x=a=>46+(w-64)*(a-lo)/(hi-lo),y=b=>125-b*110/top;
 ctx.font='11px Arial';ctx.textAlign='right';ctx.fillStyle='#455a50';ctx.strokeStyle='#d5dad1';
 for(let i=0;i<4;i++){const value=top*i/3;ctx.beginPath();ctx.moveTo(46,y(value));ctx.lineTo(w-18,y(value));ctx.stroke();ctx.fillText(fmt(+value.toFixed(1)),41,y(value)+4)}
 ctx.textAlign='center';for(let i=0;i<=Math.min(n,4);i++){const a=lo+Math.round(n*i/4)*step;ctx.fillText(fmt(a),x(a),141)}
 ctx.fillText(tr(label)+(u?' ('+unit(u)+')':''),w/2,162,w-8);
 ctx.beginPath();points.forEach((b,i)=>ctx.lineTo(x(lo+i*step),y(b)));ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.stroke();
 const dot=(a,b,r,fill)=>{ctx.beginPath();ctx.arc(x(a),y(b),r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();ctx.stroke()};
 dot(c.base[0],base,7,'white');dot(v[0],c.calc(v)[0],3,color);
}
function refresh(c){
 const box=byId(c.id);if(!box)return;
 window.SceneViews?.set(c.id,states[c.id]);
 const v=states[c.id],nums=c.calc(v),base=c.calc(c.base);
 box.querySelectorAll('input').forEach((el,i)=>{
 const [,u,min,max]=c.fields[i],value=fmt(v[i])+' '+unit(u);
 el.value=v[i];el.setAttribute('aria-valuetext',value);el.closest('label').querySelector('output').textContent=value;el.style.setProperty('--range-pct',100*(v[i]-min)/(max-min)+'%');
 });
 box.querySelector('.lab-metrics').innerHTML=nums.map((n,i)=>'<div class="lab-metric"><span>'+tr(c.outputs[i][0])+'</span><strong>'+fmt(n)+' <small>'+unit(c.outputs[i][1])+'</small></strong><small>'+tr('Reference|Ausgangswert')+' '+fmt(base[i])+'</small></div>').join('');
 plot(c,box);
}
let observer;
function mount(){
 if(observer)observer.disconnect();
 if(window.ResizeObserver)observer=new ResizeObserver(entries=>entries.forEach(e=>{const box=e.target.closest('.study');if(box?.open)plot(list.find(c=>c.id===box.id),box)}));
 for(const c of list){
 const box=byId(c.id);
 box.open=!!c.open||location.hash==='#'+c.id;
 box.addEventListener('toggle',()=>{c.open=box.open;if(box.open)refresh(c)});
 box.addEventListener('input',e=>{if(e.target.matches('input')){states[c.id][+e.target.dataset.field]=+e.target.value;refresh(c)}});
 box.addEventListener('click',e=>{const key=e.target.closest('[data-restore]')?.dataset.restore;if(key){states[c.id]=c[key].slice();refresh(c)}});
 observer?.observe(box.querySelector('canvas'));refresh(c);
 }
}
window.addEventListener('hashchange',()=>{const c=list.find(c=>location.hash==='#'+c.id);if(c&&byId(c.id))byId(c.id).open=true});
window.CaseStudies={cases,render,mount,states};
})();
