/* Orthographic software 3D renderer. Geometry is rebuilt from the lab inputs.
   World coordinates use Y up. Angular and linear motion are time compressed. */
(() => {
'use strict';
const {sin,cos,PI,max,min,exp}=Math, tau=2*PI;
const amber='#eba54c',aqua='#54c6c1',slate='#89a8b7',steel='#c1d4dc',soil='#bd8055',sand='#e0b782',ink='#213846',green='#88b884';
const descriptions={
 geo:['Settlement trough','Senkungsmulde','The gridded surface follows the Gaussian profile. Vertical movement is exaggerated.','Das Raster folgt dem Gauß-Profil. Die Senkung ist überhöht.'],
 'water-table':['Groundwater section','Grundwasserschnitt','Blue marks saturated sand. The two columns show total stress and pore pressure at 6 m.','Blau zeigt gesättigten Sand. Die Säulen zeigen Gesamtspannung und Porenwasserdruck in 6 m Tiefe.'],
 footing:['Foundation footprint','Fundamentfläche','The pad follows the plan dimensions. Arrow length indicates load and the pad colour deepens with pressure.','Die Platte folgt den Grundrissmaßen. Die Pfeillänge zeigt die Last, die Farbtiefe die Pressung.'],
 mech:['Cantilever deformation','Kragträgerverformung','The dashed line is the unloaded axis. Deflection is amplified on a nonlinear scale.','Die gestrichelte Linie zeigt die unbelastete Achse. Die Durchbiegung ist nichtlinear überhöht.'],
 gears:['Gear train','Zahnradpaar','The 20-tooth driver and output turn in opposite directions. Speed is slowed and shaft thickness represents torque.','Antrieb mit 20 Zähnen und Abtrieb drehen gegenläufig. Drehung in Zeitlupe, Wellendicke nach Drehmoment.'],
 expansion:['Pipe movement','Rohrbewegung','The fixed marker shows the cold end position. The orange extension is exaggerated.','Die feste Markierung zeigt das kalte Rohrende. Die orange Verlängerung ist überhöht.'],
 mine:['Loader cycle','Ladespiel','Bucket width and fill follow the inputs. Travel speed reflects cycle time and pauses reflect efficiency.','Schaufelbreite und Füllung folgen den Eingaben. Fahrtempo und Pausen zeigen Zykluszeit und Effizienz.'],
 haulage:['Haul circuit','Transportkreislauf','Truck count, payload height and speed follow the inputs. The green bar tracks crusher utilisation.','Anzahl, Beladung und Tempo folgen den Eingaben. Der grüne Balken zeigt die Brecherauslastung.'],
 screening:['Screen separation','Siebtrennung','Gold particles represent fines. Recovered fines fall through the deck. Other particles leave at the end.','Goldene Körner zeigen Feinkorn. Gewonnenes Feinkorn fällt durch das Sieb. Der Rest verlässt das Sieb am Ende.']
};
const clamp=(v,l,h)=>max(l,min(h,v));
function shade(hex,k){
 const n=parseInt(hex.slice(1),16);
 return '#'+[16,8,0].map(s=>clamp(Math.round(((n>>s)&255)*k),0,255).toString(16).padStart(2,'0')).join('');
}
function render(ctx,w,h,id,v,yaw,pitch,zoom,time){
 const sy=sin(yaw),cy=cos(yaw),sp=sin(pitch),cp=cos(pitch);
 const scale=min(w/10.8,h/6.6)*zoom;
 const project=([x,y,z])=>{let q=cy*z+sy*x;return [w/2+scale*(cy*x-sy*z),h*.52+scale*(sp*q-cp*y),cp*q+sp*y]};
 const queue=[];
 function face(points,color,line='#142e3855',offset=0){
  const pp=points.map(project);
  queue.push({p:pp,c:color,l:line,d:pp.reduce((s,p)=>s+p[2],0)/pp.length+offset});
 }
 function line(a,b,col,offset=.025){face([a,b],null,col,offset)}
 function block(x,y,z,a,b,c,color,ang=0){
  const X=cos(ang),Z=sin(ang);
  const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+(i*a*X-j*c*Z)/2,z+(i*a*Z+j*c*X)/2]);
  const top=pts.map(([u,r])=>[u,y+b/2,r]),bottom=top.map(([u,t,r])=>[u,t-b,r]);
  for(let i=0;i<4;i++){let j=(i+1)%4;const dx=pts[j][0]-pts[i][0],dz=pts[j][1]-pts[i][1];if(sy*dz-cy*dx>0)face([top[i],top[j],bottom[j],bottom[i]],shade(color,.74+.13*dz/Math.hypot(dx,dz)))}
  face(top,color);
 }
 function tube(x,y,z,r,len,col,axis='z',n=20){
  const point=(a,t)=>axis==='z'?[x+r*cos(a),y+r*sin(a),z+t]:[x+t,y+r*sin(a),z+r*cos(a)];
  const cap=[];
  for(let i=0;i<n;i++){
   const a=tau*i/n,b=tau*(i+1)/n,m=(a+b)/2;
   if(sin(m)*sp+cos(m)*cp*(axis==='z'?sy:cy)>0)face([point(a,-len/2),point(b,-len/2),point(b,len/2),point(a,len/2)],shade(col,.76+.24*sin(m)),null);
   cap.push(point(a,(axis==='z'?cy:sy)>0?len/2:-len/2));
  }
  face(cap,shade(col,.88));
 }
 function arrow(x,y,z,length){
  block(x,y+.22+length/2,z,.085,length,.085,amber);
  for(let i=0;i<4;i++){const p=a=>[x+.21*cos(a),y+.32,z+.21*sin(a)];face([[x,y,z],p(i*PI/2),p((i+1)*PI/2)],amber)}
 }
 function vehicle(x,z,ang,size,load,loader=false){
  const local=(u,r)=>[x+size*(u*cos(ang)-r*sin(ang)),z+size*(u*sin(ang)+r*cos(ang))];
  function part(u,y,r,a,b,c,col){const [xx,zz]=local(u,r);block(xx,-.9+size*y,zz,a*size,b*size,c*size,col,ang)}
  part(0,.37,0,1.9,.26,.88,amber);part(.48,.8,0,.62,.7,.8,amber);part(.5,.91,0,.64,.34,.82,'#438499');part(.46,1.17,0,.75,.1,.91,sand);
  for(const u of [-.61,.62])for(const r of [-.46,.46]){
   const [xx,zz]=local(u,r);
   if(loader){tube(xx,-.9+.32*size,zz,.33*size,.24*size,ink);tube(xx,-.9+.32*size,zz+Math.sign(r)*.135*size,.16*size,.04*size,amber)}
   else part(u,.24,r,.46,.48,.21,ink);
  }
  if(loader){
   part(-.52,.72,0,.96,.43,.83,amber);
   const width=.65+.13*v[0],lift=.25+.7*(1-cos(tau*load))/2;
   part(1.05,.51+lift/2,0,.87,.17,.45,amber);part(1.56,lift,0,.8,.13,width,slate);part(1.2,lift+.22,0,.12,.48,width,steel);
   part(1.58,lift+.08+.18*v[1]/100,0,.62,.36*v[1]/100,width*.9,soil);
   for(const side of [-1,1])part(1.57,lift+.18,side*width/2,.8,.36,.065,steel);
  }else{part(-.43,.67,0,1.19,.33,.96,amber);part(-.44,.85+load/2,0,1.09,load,.82,sand)}
 }
 // The reference grid stays behind all model surfaces.
 for(let i=-5;i<=5;i++){line([i,-.96,-3],[i,-.96,3],'#92babe24',-50);if(Math.abs(i)<=3)line([-5,-.96,i],[5,-.96,i],'#92babe24',-50)}
 const [a,b,c,d]=v;
 if(id==='geo'){
  const p=(i,j)=>{let x=i/5;return [x,1.05-a*.011*exp(-((x*20)**2)/(2*b*b)),j*.32]};
  for(let i=-20;i<20;i++)for(let j=-5;j<5;j++){
   const q=p(i,j);face([q,p(i+1,j),p(i+1,j+1),p(i,j+1)],shade(j===0?amber:aqua,.75+.25*q[1]),'#193f49aa');
  }
  for(const j of [-5,5])for(let i=-20;i<20;i++){const l=p(i,j),r=p(i+1,j);line(l,r,'#c7f7ef');}
  const scan=-20+40*((time*.22)%1);line(p(scan,-5),p(scan,5),'#fff9ce',.16);
 }else if(id==='water-table'){
  const level=1.6-.42*a;
  for(let i=0;i<12;i++){
   const x=-3.65+i*.37;
   if(a>0)block(x,(1.6+level)/2,0,.37,.42*a,2.4,shade(sand,b/18));
   if(a<6)block(x,(level-.92)/2,0,.37,2.52-.42*a,2.4,shade('#479fc0',c/21));
   if(a<6)line([x-.18,level,1.23],[x+.18,level,1.23],sin(i+time*3)>0?'#ffffff':aqua);
  }
  const total=a*b+(6-a)*c,pore=(6-a)*9.81;
  [total,pore].forEach((q,i)=>{if(q)block(2+i*1.03,-.94+q*.011,0,.66,q*.022,.8,i?aqua:amber)});
 }else if(id==='footing'){
  const q=c/(a*b),col=shade(soil,.59+.72/(1+q/210));
  block(0,-.68,0,6,.5,5.4,green);block(0,-.34,0,a,.18,b,col);
  block(0,-.06,0,a,.36,b,steel);block(0,.49,0,.8,.74,.8,slate);
  arrow(0,.92,0,.28+c/1800);
  for(let j=0;j<4;j++){const f=(time*.55+j/4)%1;line([-a/2,-.26,b/2+.03],[a/2,-.26,b/2+.03],f<.2?amber:col)}
 }else if(id==='mech'){
  const L=b/92,H=c/100,def=a*1000*b**3/(3*210000*(40*c**3/12)),k=1.9*(1-exp(-Math.sqrt(def)*.65));
  block(-L/2-.2,.5,0,.4,2.8,1.7,slate);
  const P=(u,y,z)=>[L*(u-.5),.7-k*u*u*(3-u)/2+y,z];
  for(let i=0;i<36;i++){const u=i/36,r=(i+1)/36;
   const col=shade('#67b9d1',.63+.37*r);
   for(let j of [-1,1])face([P(u,H/2,j*.36),P(r,H/2,j*.36),P(r,-H/2,j*.36),P(u,-H/2,j*.36)],col);
   face([P(u,H/2,-.36),P(r,H/2,-.36),P(r,H/2,.36),P(u,H/2,.36)],steel);
   if(i%2===0)line([L*(u-.5),.7,0],[L*(r-.5),.7,0],'#fff4bf');
  }
  arrow(L/2,.76-k+H/2,0,.27+a*.46+.06*sin(time*4));
 }else if(id==='gears'){
  const pitchR=3.12/(20+a),shift=time*b/1050;
  for(const [n,x,angle] of [[20,-a*pitchR,-shift],[a,20*pitchR,(PI+shift*20)/a]]){
   const R=n*pitchR,color=n===20?amber:aqua;
   tube(x,0,0,R*.94,.48,color,'z',48);
   for(let i=0;i<n;i++){
    const t=angle+tau*i/n;
    const P=(dt,r,z)=>[x+(R+pitchR*r)*cos(t+dt/n), (R+pitchR*r)*sin(t+dt/n),z];
    for(const z of [-.25,.25])face([P(-1.9,-1.7,z),P(-1.25,1,z),P(1.25,1,z),P(1.9,-1.7,z)],color,null,.08);
    face([P(-1.25,1,-.25),P(-1.25,1,.25),P(1.25,1,.25),P(1.25,1,-.25)],steel);
   }
   for(let j=0;j<5;j++){let t=angle+tau*j/5;tube(x+R*.61*cos(t),R*.61*sin(t),.27,R*.13,.035,ink,'z',12)}
   tube(x,0,0,min(R*.41,.08+.023*Math.sqrt(c*n/20)),1.28,steel);
  }
 }else if(id==='expansion'){
  const len=1.1+b*.118,x=-len/2-.55,extra=a*b*c/1000*.026;
  for(let i=0;i<12;i++)tube(x+len*(i+.5)/12,0,0,.53,len/12,shade(steel,1-a*.002),'x');
  tube(x,0,0,.77,.18,slate,'x');if(extra>0)tube(x+len+extra/2,0,0,.52,extra,amber,'x');
  tube(x+len+extra,0,0,.73,.15,slate,'x');
  block(x+len,-.79,0,.08,.28,2.4,aqua);
  const m=x+len*(time*.3%1);tube(m,0,0,.548,.06,amber,'x');
 }else if(id==='mine'){
  const t=(time*12*d/100/c)%1,phase=min(1,t*100/d);
  vehicle(-1.2-1.08*cos(phase*tau),0,0,1.49,phase,true);
  for(let j=0;j<4;j++)block(3.55,-.77+j*.28,0,1.62-j*.37,.28,2.7-j*.52,j%2?sand:soil);
 }else if(id==='haulage'){
  for(let i=0;i<48;i++){const t=tau*i/48;block(3.5*cos(t),-.96,1.82*sin(t),.72,.05,.79,'#506770',Math.atan2(1.82*cos(t),-3.5*sin(t)))}
  for(let i=0;i<a;i++){const t=tau*(time*2/c+i/a);vehicle(3.5*cos(t),1.82*sin(t),Math.atan2(1.82*cos(t),-3.5*sin(t)),.77,b/77)}
  block(0,-.52,0,2.35,.8,1.1,slate);block(0,.08,0,2.7,.45,1.4,amber);
  const q=min(1,a*b/5/c);block(-1.25+1.25*q,.45,0,2.5*q,.22,.52,green);
 }else{
  const vib=.042*sin(time*18);
  for(let i=0;i<=24;i++)block(-3+i*.25,.44-i*.022+vib,0,.065,.09,2.5,steel);
  for(let j of [-1,1])block(0,.15,j*1.26,6.2,.25,.13,slate);
  block(-.45,-.91,0,5,.1,2.7,'#336e73');block(3.5,-.91,0,1.6,.1,2.7,soil);
  const count=Math.ceil(b*.37);
  for(let i=0;i<count;i++){
   let fine=(i*37%100)<c,ok=fine&&((i*73+Math.floor(i/100)*19)%100)<a;
   const f=(time*.34+i*.618034)%1,drop=ok?.14+.48*(i*11%31)/31:.83;
   const x=-3+7.7*min(f,drop),y=max(-.78,.6-(x+3)*.088+Math.abs(sin(f*24))*.11-9*max(0,f-drop));
   const size=fine?.105:.19;block(x,y,(i*17%47)/22-1,size,size,size,fine?amber:slate);
  }
 }
 queue.sort((a,b)=>a.d-b.d);ctx.clearRect(0,0,w,h);
 ctx.lineWidth=.85;ctx.lineJoin='round';
 for(const {p,c,l} of queue){ctx.beginPath();for(const [x,y] of p)ctx.lineTo(x,y);if(c){ctx.closePath();ctx.fillStyle=c;ctx.fill()}if(l){ctx.strokeStyle=l;ctx.stroke()}}
}
const models=new Map();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let io,ro;
const initial=id=>[id==='gears'?.14:id==='expansion'?.48:-.46,id==='gears'?.14:id==='mech'?.22:.38,1];
function attach(id,container,lang,values){
 const de=lang==='de',t=(en,ger)=>de?ger:en;
 const words=descriptions[id],name=words[de?1:0];
 const root=document.createElement('div');root.className='model3';
 root.innerHTML='<div class="m3-head"><b>3D · '+name+'</b><button type="button" class="m3-play"></button></div><canvas tabindex="0" role="img" aria-label="'+name+' · '+t('Rotate with arrow keys','Mit Pfeiltasten drehen')+'"></canvas><div class="m3-tools"><span>'+t('Drag to rotate','Ziehen zum Drehen')+'</span><button type="button" aria-label="'+t('Zoom out','Verkleinern')+'">−</button><button type="button" aria-label="'+t('Zoom in','Vergrößern')+'">+</button><button type="button">'+t('Reset view','Ansicht zurücksetzen')+'</button></div><p>'+words[de?3:2]+'</p>';
 container.querySelector('.lab-metrics').before(root);
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),[play,minus,plus,reset]=root.querySelectorAll('button');
 let [yaw,pitch,zoom]=initial(id),time=0,last=0,frame=0,visible=false,playing=!reduced,drag=null;
 let now=values.slice(),goal=now.slice(),dirty=true;
 function schedule(){if(visible&&!frame)frame=requestAnimationFrame(tick)}
 function tick(ts){
  frame=0;if(!visible)return;
  if(!dirty&&ts-last<35){schedule();return}
  const dt=min(.08,(ts-last)/1000);last=ts;
  if(playing)time+=dt;
  let moving=false;
  now=goal.map((g,i)=>{if(reduced||!playing||Math.abs(now[i]-g)<.002||id==='gears'&&i===0||id==='haulage'&&i===0)return g;moving=true;return now[i]+(g-now[i])*.37});
  const w=canvas.clientWidth,h=canvas.clientHeight,s=min(devicePixelRatio||1,2);
  if(w&&h){
   if(canvas.width!==Math.round(w*s)||canvas.height!==Math.round(h*s)){canvas.width=Math.round(w*s);canvas.height=Math.round(h*s)}
   ctx.setTransform(s,0,0,s,0,0);render(ctx,w,h,id,now,yaw,pitch,zoom,time);
  }
  dirty=false;if(moving||playing)schedule();
 }
 function redraw(){dirty=true;schedule()}
 function label(){play.textContent=playing?t('Ⅱ Pause','Ⅱ Pause'):t('▶ Play','▶ Start');play.setAttribute('aria-pressed',String(playing))}
 label();play.onclick=()=>{playing=!playing;label();redraw()};
 function resize(k){zoom=clamp(zoom*k,.55,2.5);redraw()}
 minus.onclick=()=>resize(1/1.18);plus.onclick=()=>resize(1.18);
 reset.onclick=()=>{[yaw,pitch,zoom]=initial(id);redraw()};
 function rotate(x,y){yaw+=x;pitch=clamp(pitch+y,.06,1.35);redraw()}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(!drag)return;rotate((drag[0]-e.clientX)*.013,(e.clientY-drag[1])*.012);drag=[e.clientX,e.clientY]};
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>{drag=null};
 canvas.onkeydown=e=>{const delta={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key];if(delta){e.preventDefault();rotate(...delta)}};
 const model={canvas,redraw,show(on){visible=on;if(on)redraw()},set(v){goal=v.slice();redraw()},stop(){visible=false;cancelAnimationFrame(frame)}};
 models.set(id,model);canvas.dataset.scene=id;io.observe(canvas);ro.observe(canvas);
}
function mount(lang,inputs){
 models.forEach(m=>m.stop());models.clear();io?.disconnect();ro?.disconnect();
 io=new IntersectionObserver(entries=>entries.forEach(e=>models.get(e.target.dataset.scene)?.show(e.isIntersecting)));
 ro=new ResizeObserver(entries=>entries.forEach(e=>models.get(e.target.dataset.scene)?.redraw()));
 for(const [id,v] of Object.entries(inputs)){
 const box=document.getElementById(id+'-lab-title')?.closest('.lab')||document.getElementById(id);
 if(box)attach(id,box,lang,v);
 }
}
window.SceneViews={mount,set:(id,v)=>models.get(id)?.set(v)};
})();
