(() => {
'use strict';
const D=window.PORTFOLIO;
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang='en';try{lang=localStorage.getItem('bd-language')==='de'?'de':'en'}catch{}
const t=(en,de)=>lang==='de'?de:en;
const state={discipline:'all',type:'all',search:''};
const types={academic:['Academic project','Studienprojekt'],professional:['Professional work','Berufspraxis'],practice:['Skills & practice','Kenntnisse & Praxis'],training:['Training','Weiterbildung']};
const typeLabel=type=>t(...types[type]);
const tagLabel=id=>D.disciplines.find(x=>x.id===id)?.[lang]??id;
const visualClasses=['ground','mine','cad','fem','gis','vent','solar','law'];
const arrow='';
const tags=items=>'<div class="tags">'+items.map(x=>'<span class="tag">'+esc(x)+'</span>').join('')+'</div>';
const projectId=()=>{const m=location.hash.match(/^#(?:\/)?project\/(.+)$/);return m?m[1]:null};
const focusAreas=[
{id:'geotechnics',name:['Geotechnical engineering','Geotechnik'],desc:['Ground behaviour, slope stability, site investigation and geotechnical modelling.','Bodenverhalten, Böschungsstabilität, Baugrunderkundung und geotechnische Modellierung.'],symbol:'01'},
{id:'cad',name:['Mechanical engineering','Maschinenbau'],desc:['CAD design, technical drawings, mechanical systems and structural simulation.','CAD-Konstruktion, technische Zeichnungen, mechanische Systeme und Strukturmechanik.'],symbol:'02'},
{id:'mining',name:['Mining engineering','Bergbauingenieurwesen'],desc:['Mine planning, operating plans, permitting, equipment and mineral extraction.','Bergbauplanung, Betriebspläne, Genehmigungen, Maschinen und Rohstoffgewinnung.'],symbol:'03'}
];
const skills=[
{area:['Ground & geotechnics','Geotechnik & Untergrund'],desc:['Ground movement, slope and retaining-wall modelling; geotechnical exploration fundamentals.','Bodenbewegungen, Böschungs- und Stützwandmodellierung; Grundlagen der Baugrunderkundung.'],items:['PLAXIS 2D/3D','GEO5','SPT / CPT','Excel']},
{area:['Mechanical design','Maschinenbau & Konstruktion'],desc:['2D and 3D modelling, parts and assemblies, technical drawing and documentation.','2D- und 3D-Modellierung, Bauteile und Baugruppen, technische Zeichnungen und Dokumentation.'],items:['AutoCAD','SOLIDWORKS','Inventor','Creo']},
{area:['Mine planning & approvals','Bergbauplanung & Genehmigungen'],desc:['Operating-plan documents, excavation and rehabilitation planning, technical reports and monitoring.','Betriebsplanunterlagen, Abbau- und Wiedernutzbarmachungsplanung, technische Berichte und Monitoring.'],items:['HBP / RBP / SBP','Ventsim','Excel','AutoCAD']},
{area:['Numerical analysis','Numerische Analyse'],desc:['FEM fundamentals and training in structural, thermal, and geotechnical simulation.','FEM-Grundlagen sowie Übungen zur strukturellen, thermischen und geotechnischen Simulation.'],items:['ANSYS','SOLIDWORKS Simulation','PLAXIS','Excel']},
{area:['Geospatial workflows','Geodaten & GIS'],desc:['Georeferencing, geoprocessing, spatial analysis, thematic mapping and plan layouts.','Georeferenzierung, Geoverarbeitung, Raumanalyse, thematische Kartierung und Planlayouts.'],items:['QGIS','ArcGIS Pro','ArcGIS Online','DXF']},
{area:['Project & quality workflows','Projektmanagement & Qualität'],desc:['Technical documentation, process improvement and project coordination.','Technische Dokumentation, Prozessverbesserung und Projektkoordination.'],items:['MS Office','Lean Six Sigma','SAP MM basics','Project management']}
];
const roles=[
['02/2025 – 02/2026',['Project Engineer · Geology & Mining Planning','Projektingenieur · Geologie & Bergbauplanung'],'Lagerstättengeologie GmbH · Neubrandenburg',['Prepared operating-plan documentation, technical reports and supporting drawings; contributed to excavation, rehabilitation and groundwater-monitoring workflows.','Betriebsplanunterlagen, technische Berichte und Plananlagen erstellt; an Abbau-, Wiedernutzbarmachungs- und Grundwassermonitoringaufgaben mitgewirkt.']],
['05/2023 – 02/2024',['Quality Assistance Problem Solver','Qualitätsassistenz / Problem Solver'],'Amazon · Helmstedt',['Root-cause analysis, quality checks, inventory accuracy and process improvement.','Ursachenanalyse, Qualitätsprüfung, Bestandsgenauigkeit und Prozessverbesserung.']],
['08/2019 – 10/2019',['Quarry Trainee','Praktikant im Steinbruch'],'Maximus Blue Metals · Chennai',['Aggregate crushing, screening and quality control.','Zerkleinerung, Klassierung und Qualitätskontrolle von Zuschlagstoffen.']],
['2013',['Raw Materials Processing Trainee','Praktikant in der Rohstoffverarbeitung'],'Visakhapatnam Steel Plant · India',['Exposure to raw-materials handling and steel-plant workflows.','Einblicke in Rohstoffumschlag und Arbeitsabläufe im Stahlwerk.']]
];
function renderHeader(){
 $('#header').className='site-header';
 $('#header').innerHTML='<div class="wrap nav-shell"><a class="brand" href="#home" aria-label="'+esc(t('Bharadwaj Devarakonda, home','Bharadwaj Devarakonda, Startseite'))+'"><span class="monogram" aria-hidden="true">BD</span><span><strong>Bharadwaj Devarakonda</strong><small>'+t('Engineering portfolio','Ingenieurportfolio')+'</small></span></a><nav class="nav" id="nav" aria-label="'+t('Main navigation','Hauptnavigation')+'"><a href="#geotechnical">'+t('Geotechnical','Geotechnik')+'</a><a href="#mechanical">'+t('Mechanical','Maschinenbau')+'</a><a href="#mining">'+t('Mining','Bergbau')+'</a><a href="#work">'+t('Projects','Projekte')+'</a><a href="#about">'+t('Background','Werdegang')+'</a></nav><div class="nav-actions"><div class="languages" aria-label="'+t('Language','Sprache')+'"><button type="button" data-lang="en" aria-label="English" aria-pressed="'+(lang==='en')+'">EN</button><button type="button" data-lang="de" aria-label="Deutsch" aria-pressed="'+(lang==='de')+'">DE</button></div><a class="button primary nav-contact" href="mailto:'+esc(D.email)+'">'+t('Get in touch','Kontakt')+' '+arrow+'</a><button type="button" class="mobile-toggle" id="menu-toggle" aria-expanded="false" aria-controls="nav" aria-label="'+t('Open menu','Menü öffnen')+'">☰</button></div></div>';
}
function sectionHead(kicker,title,desc){return '<div class="section-heading"><div><div class="eyebrow muted">'+esc(kicker)+'</div><h2>'+esc(title)+'</h2></div>'+ (desc?'<p>'+esc(desc)+'</p>':'')+'</div>'}
function renderMain(){
 $('#main').innerHTML=
 '<section class="wrap hero" id="home"><div class="hero-copy"><div class="eyebrow hero-kicker">'+t('Geotechnical · Mechanical · Mining','Geotechnik · Maschinenbau · Bergbau')+'</div><div class="candidate"><img src="portrait.webp" alt="Bharadwaj Devarakonda" width="106" height="110"><h1>Bharadwaj<br>Devarakonda</h1></div><p class="intro">'+t('I work across geotechnical, mechanical and mining engineering. My experience includes preparing mine operating plans in Germany, producing CAD drawings and modelling ground movement.','Ich verbinde Geotechnik, Maschinenbau und Bergbau. Meine Erfahrung umfasst die Erstellung bergrechtlicher Betriebspläne in Deutschland, CAD-Zeichnungen und die Modellierung von Bodenbewegungen.')+'</p><div class="availability"><b>'+t('Open to new roles','Offen für neue Aufgaben')+'</b>'+t('I’m looking for Project Engineer, Project Manager, Design Engineer and related engineering roles.','Ich suche eine Stelle als Projektingenieur, Projektmanager oder Konstrukteur sowie verwandte Positionen im Ingenieurwesen.')+'</div><div class="hero-buttons"><a class="button primary" href="#geotechnical">'+t('Explore my disciplines','Fachrichtungen entdecken')+'</a><a class="button ghost" href="#about">'+t('My background','Mein Werdegang')+' '+arrow+'</a><a class="button linkedin" href="https://www.linkedin.com/in/bharadwaj-devarakonda-50a356278/" target="_blank" rel="noopener noreferrer">LinkedIn</a></div><div class="hero-meta"><span>M.Sc. '+t('Mining Engineering','Bergbauingenieurwesen')+'</span><span>B.Eng. '+t('Mechanical Engineering','Maschinenbau')+'</span><span>'+t('Germany','Deutschland')+'</span></div></div><div class="hero-visual new-hero-visual"><div class="hero-mosaic"><a class="hero-tile hero-geo" href="#geotechnical"><img src="geotechnical.webp" alt="" width="1200" height="800"><span>'+t('Geotechnical','Geotechnik')+'</span></a><a class="hero-tile hero-mech" href="#mechanical"><img src="mechanical.webp" alt="" width="1200" height="800"><span>'+t('Mechanical','Maschinenbau')+'</span></a><a class="hero-tile hero-mine" href="#mining"><img src="quarry.webp" alt="" width="1200" height="800"><span>'+t('Mining','Bergbau')+'</span></a></div><div class="visual-bottom"><div><strong>'+t('Three disciplines. One engineering mindset.','Drei Fachrichtungen. Ein Ingenieurverständnis.')+'</strong><small>'+t('Conceptual engineering illustrations','Konzeptionelle Ingenieurillustrationen')+'</small></div></div></div></section>'+
 '<section class="wrap focus-section" aria-label="'+t('Engineering disciplines','Ingenieurdisziplinen')+'"><div class="focus-grid">'+focusAreas.map(a=>'<a href="#'+({geotechnics:"geotechnical",cad:"mechanical",mining:"mining"}[a.id])+'" class="focus-card"><h3>'+esc(t(...a.name))+'</h3><p>'+esc(t(...a.desc))+'</p><span class="text-link">'+t('Explore field & lab','Fachgebiet & Labor entdecken')+' '+arrow+'</span></a>').join('')+'</div></section>'+
 window.EngineeringDisciplines.render(lang,D)+
 '<section class="section work-section" id="work"><div class="wrap">'+sectionHead(t('Portfolio','Portfolio'),t('Selected engineering work','Ausgewählte Ingenieurarbeiten'),t('Professional planning experience, academic research and technical practice — explore by field or software.','Berufspraxis, akademische Forschung und technische Übungen — nach Fachgebiet oder Software filtern.'))+'<div class="controls"><div id="filters" class="filters" role="group" aria-label="'+t('Filter projects by discipline','Projekte nach Fachgebiet filtern')+'"></div><label class="search-wrap"><span aria-hidden="true">⌕</span><span class="visually-hidden">'+t('Search projects or software','Projekte oder Software suchen')+'</span><input type="search" class="search" id="search" placeholder="'+t('Search projects or software…','Projekte oder Software suchen…')+'" value="'+esc(state.search)+'"></label></div><div class="result-row"><span id="results" role="status" aria-live="polite"></span><label>'+t('Type:','Art:')+' <select class="select" id="type"><option value="all">'+t('All experience','Alle Erfahrungen')+'</option>'+Object.keys(types).map(type=>'<option value="'+type+'" '+(type===state.type?'selected':'')+'>'+esc(typeLabel(type))+'</option>').join('')+'</select></label></div><div class="project-grid" id="cards"></div></div></section>'+
 '<section class="section skills-section" id="skills"><div class="wrap">'+sectionHead(t('Expertise','Kompetenzen'),t('Skills & engineering tools','Kenntnisse & Werkzeuge'),t('A multidisciplinary toolkit spanning technical planning, design, analysis and documentation.','Ein fachübergreifendes Werkzeugset für technische Planung, Konstruktion, Analyse und Dokumentation.'))+'<div class="skills-grid">'+skills.map(s=>'<article class="skill-card"><h3>'+esc(t(...s.area))+'</h3><p>'+esc(t(...s.desc))+'</p>'+tags(s.items)+'</article>').join('')+'</div></div></section>'+
 '<section class="section" id="about"><div class="wrap">'+sectionHead(t('Background','Werdegang'),t('From theory to practice.','Von der Theorie zur Praxis.'),t('Mechanical engineering foundations, a mining engineering master’s degree and professional engineering experience in Germany.','Maschinenbau als Grundlage, ein Bergbau-Masterabschluss und Ingenieurpraxis in Deutschland.'))+'<div class="background-grid"><section aria-labelledby="experience-title"><h3 id="experience-title" class="eyebrow muted" style="margin-bottom:13px">'+t('Experience','Berufserfahrung')+'</h3><div class="timeline">'+roles.map(r=>'<article class="role"><time>'+esc(r[0])+'</time><div><h3>'+esc(t(...r[1]))+'</h3><strong>'+esc(r[2])+'</strong><p>'+esc(t(...r[3]))+'</p></div></article>').join('')+'</div></section><aside class="education" aria-labelledby="edu-title"><h3 id="edu-title" class="eyebrow muted" style="font-size:12px;letter-spacing:.1em">'+t('Education','Ausbildung')+'</h3><article class="degree"><small>2016 — 2023</small><h3>M.Sc. '+t('Mining Engineering','Bergbauingenieurwesen')+'</h3><p>TU Clausthal</p><p>'+t('Geomechanics, mine planning & underground ventilation','Geomechanik, Bergbauplanung und untertägige Bewetterung')+'</p></article><article class="degree"><small>2011 — 2015</small><h3>B.Eng. '+t('Mechanical Engineering','Maschinenbau')+'</h3><p>Sathyabama University · Chennai</p></article><article class="degree"><small>'+t('Additional studies','Ergänzendes Studium')+'</small><h3>'+t('Mineral Resources & Process Engineering','Mineralressourcen- und Prozesstechnik')+'</h3><p>TH Georg Agricola · Bochum</p><p>'+t('Studies; no additional degree claimed','Studium; kein zusätzlicher Abschluss angegeben')+'</p></article><div class="language-note"><strong>'+t('Languages','Sprachen')+'</strong><br>'+t('English · fluent | German · professional communication | Telugu · native','Englisch · fließend | Deutsch · berufliche Kommunikation | Telugu · Muttersprache')+'</div></aside></div></div></section>'+
 '<section class="wrap" id="contact"><div class="contact"><div><span class="eyebrow">'+t('Contact','Kontakt')+'</span><h2>'+t('Let’s work together.','Gemeinsam etwas bewegen.')+'</h2><p>'+t('Hiring for project engineering, project management, mechanical design or a related engineering role? I’d be glad to hear about your team and projects.','Sie suchen Verstärkung in der Projektplanung, im Projektmanagement, in der Konstruktion oder in einem verwandten Ingenieurbereich? Ich freue mich auf Ihre Nachricht.')+'</p></div><div class="contact-actions"><a class="button primary" href="mailto:'+esc(D.email)+'">'+t('Email me','E-Mail schreiben')+' '+arrow+'</a><a class="button linkedin" href="https://www.linkedin.com/in/bharadwaj-devarakonda-50a356278/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a class="button ghost" href="https://github.com/bharadwaj319" target="_blank" rel="noopener noreferrer">GitHub '+arrow+'</a></div></div></section>';
 renderFilters();renderCards();window.EngineeringDisciplines.mount();updateNav();
}
function renderFooter(){
 $('#footer').className='footer';
 $('#footer').innerHTML='<div class="wrap footer-shell"><span>© '+new Date().getFullYear()+' Bharadwaj Devarakonda</span><span>'+t('Geotechnical · Mechanical · Mining Engineering','Geotechnik · Maschinenbau · Bergbau')+'</span><a href="#home">'+t('Back to top','Nach oben')+' ↑</a></div>';
}
function renderFilters(){
 const filterItems=[{id:'all',name:t('All projects','Alle Projekte')},...D.disciplines.map(d=>({id:d.id,name:d[lang]}))];
 $('#filters').innerHTML=filterItems.map(x=>'<button class="filter" type="button" aria-pressed="'+(state.discipline===x.id)+'" data-filter="'+esc(x.id)+'">'+esc(x.name)+'</button>').join('');
}
const normalize=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function renderCards(){
 if(!$('#cards'))return;
 const query=normalize(state.search.trim());
 const items=D.projects.filter(p=>(state.discipline==='all'||p.tags.includes(state.discipline))&&(state.type==='all'||p.type===state.type)&&(!query||normalize([p.en.title,p.de.title,p.en.summary,p.de.summary,p.tools.join(' '),p.tags.map(tagLabel).join(' ')].join(' ')).includes(query)));
 $('#results').textContent=items.length+' '+t(items.length===1?'project':'projects',items.length===1?'Projekt':'Projekte');
 $('#cards').innerHTML=items.map(p=>{
 const a=p[lang],v=visualClasses[D.projects.indexOf(p)];
 return '<article class="project-card"><div class="card-visual '+v+'" aria-hidden="true"><span class="visual-label">'+t('Illustration','Illustration')+'</span></div><div class="card-content"><span class="project-type">'+esc(typeLabel(p.type))+'</span><h3><a href="#project/'+esc(p.id)+'">'+esc(a.title)+'</a></h3><p>'+esc(a.summary)+'</p>'+tags(p.tools.slice(0,3))+'<div class="card-foot"><a href="#project/'+esc(p.id)+'">'+t('View project','Projekt ansehen')+'</a></div></div></article>';
 }).join('')||'<div class="empty"><h3>'+t('No matching projects','Keine passenden Projekte')+'</h3><p class="muted">'+t('Try a different search or reset your filters.','Andere Suche ausprobieren oder Filter zurücksetzen.')+'</p><button class="button primary" data-reset type="button">'+t('Reset filters','Filter zurücksetzen')+'</button></div>';
}
function blockList(title,items){return '<section class="detail-section"><h3>'+esc(title)+'</h3><ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>'}
let previousFocus=null;
function openProject(p){
 const a=p[lang],dialog=$('#project-dialog'),isOpen=dialog.open;
 if(!isOpen)previousFocus=document.activeElement;
 dialog.innerHTML='<div class="dialog-bar"><span class="eyebrow muted">'+esc(typeLabel(p.type))+'</span><button type="button" class="close" id="close-dialog" aria-label="'+t('Close project','Projekt schließen')+'">'+t('Close','Schließen')+' ×</button></div><article class="dialog-content"><span class="project-type">'+esc(p.tags.map(tagLabel).join(' · '))+'</span><h2 id="dialog-title">'+esc(a.title)+'</h2><p class="subtitle">'+esc(a.subtitle)+'</p>'+tags(p.tools)+'<div class="detail-meta"><p><strong>'+t('Context','Kontext')+'</strong>'+esc(a.context)+'</p><p><strong>'+t('My role','Meine Rolle')+'</strong>'+esc(a.role)+'</p><p><strong>'+t('Period','Zeitraum')+'</strong>'+esc(a.period)+'</p></div><section class="detail-section"><h3>'+t('Engineering challenge','Technische Aufgabenstellung')+'</h3><p>'+esc(a.challenge)+'</p></section>'+blockList(t('My contribution','Mein Beitrag'),a.contribution)+blockList(t('Outputs','Ergebnisse'),a.outputs)+'<div class="note"><strong>'+t('Project scope','Projektumfang')+'</strong><p>'+esc(a.boundary)+'</p><details style="margin-top:10px"><summary>'+t('Original materials & evidence','Originalunterlagen & Nachweise')+'</summary><ul>'+a.missing.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></details></div><div class="detail-controls"><button class="button ghost" type="button" id="share-project">'+t('Copy project link','Projektlink kopieren')+'</button><button class="button primary" type="button" data-close>'+t('Back to projects','Zurück zu Projekten')+'</button><span id="copy-status" role="status" class="small"></span></div></article>';
 if(!isOpen){dialog.showModal();document.body.style.overflow='hidden'}
 dialog.scrollTop=0;$('#close-dialog').focus();
}
function closeProject(){
 const dialog=$('#project-dialog');if(dialog.open)dialog.close();
 document.body.style.overflow='';if(projectId()){const parent=previousFocus?.closest('section[id]');history.replaceState(null,'','#'+(parent?.id||'work'))}
 if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});else $('#work').scrollIntoView();
}
function checkRoute(){
 const legacy=location.hash.match(/^#\/(work|skills|profile|assets)(?:\?(.*))?$/);
 if(legacy){const dest={work:'work',skills:'skills',profile:'about',assets:'work'}[legacy[1]];const q=new URLSearchParams(legacy[2]||'');if(legacy[1]==='work'){state.discipline=D.disciplines.some(d=>d.id===q.get('d'))?q.get('d'):'all';state.type=Object.keys(types).includes(q.get('type'))?q.get('type'):'all';state.search=q.get('q')||'';$('#search').value=state.search;$('#type').value=state.type;renderFilters();renderCards()}history.replaceState(null,'','#'+dest);$('#'+dest).scrollIntoView();return}
 const id=projectId();
 if(id){const p=D.projects.find(x=>x.id===id);if(p)openProject(p);else{history.replaceState(null,'','#work');$('#work').scrollIntoView()}}
 else if($('#project-dialog').open)closeProject();
}
function setLanguage(value){
 if(lang===value)return; lang=value;
 try{localStorage.setItem('bd-language',lang)}catch{}
 const current=projectId();
 document.documentElement.lang=lang;
 renderHeader();renderMain();renderFooter();$('#skip').textContent=t('Skip to content','Zum Inhalt springen');
 if(current)checkRoute();
 const focused=$('[data-lang="'+value+'"]');if(!current)focused?.focus({preventScroll:true});
}
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('button,a');if(!b)return;
 if(b.matches('[data-lang]')){setLanguage(b.dataset.lang);return}
 if(b.id==='menu-toggle'){const open=$('#nav').classList.toggle('open');b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?t('Close menu','Menü schließen'):t('Open menu','Menü öffnen'));return}
 if(b.closest('#nav')){$('#nav').classList.remove('open');$('#menu-toggle').setAttribute('aria-expanded','false')}
 if(b.matches('[data-filter]')){state.discipline=b.dataset.filter;renderFilters();renderCards();$('[data-filter="'+state.discipline+'"]').focus({preventScroll:true});return}
 if(b.matches('[data-focus]')){state.discipline=b.dataset.focus;state.search='';state.type='all';$('#search').value='';$('#type').value='all';renderFilters();renderCards();return}
 if(b.matches('[data-reset]')){Object.assign(state,{discipline:'all',type:'all',search:''});$('#search').value='';$('#type').value='all';renderFilters();renderCards();$('#search').focus();return}
 if(b.matches('#close-dialog,[data-close]')){closeProject();return}
 if(b.id==='share-project'){try{await navigator.clipboard.writeText(location.href);$('#copy-status').textContent=t('Link copied','Link kopiert')}catch{$('#copy-status').textContent=t('Copy the address from your browser.','Adresse aus der Browserleiste kopieren.')}return}
});
document.addEventListener('input',ev=>{if(ev.target.id==='search'){state.search=ev.target.value;renderCards()}});
document.addEventListener('change',ev=>{if(ev.target.id==='type'){state.type=ev.target.value;renderCards()}});
$('#project-dialog').addEventListener('cancel',ev=>{ev.preventDefault();closeProject()});
$('#project-dialog').addEventListener('click',ev=>{if(ev.target===$('#project-dialog')){const r=ev.target.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)closeProject()}});
let navScheduled=false;
function updateNav(){
 const links=Array.from(document.querySelectorAll('#nav a'));
 if(!links.length)return;
 let active=null;
 for(const link of links){const section=document.getElementById(link.hash.slice(1));if(section && section.getBoundingClientRect().top<=145)active=link}
 links.forEach(l=>{if(l===active){l.classList.add('active');l.setAttribute('aria-current','location')}else{l.classList.remove('active');l.removeAttribute('aria-current')}});
}
window.addEventListener('scroll',()=>{if(navScheduled)return;navScheduled=true;requestAnimationFrame(()=>{navScheduled=false;updateNav()})},{passive:true});
window.addEventListener('hashchange',()=>{checkRoute();updateNav()});
document.documentElement.lang=lang;
renderHeader();renderMain();renderFooter();
$('#skip').textContent=t('Skip to content','Zum Inhalt springen');
if(projectId()||location.hash.startsWith('#/'))checkRoute();
else if(location.hash&&location.hash!=='#home'){const id=location.hash.slice(1);const el=document.getElementById(id);if(el)requestAnimationFrame(()=>el.scrollIntoView())}
})();
