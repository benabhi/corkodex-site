/* El viaje: un corcho en 3D y una cámara que lo recorre a medida que se baja por la página */
{
const E=document.querySelector('.escena'),M=E.firstElementChild,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pasos=[...document.querySelectorAll('.paso')],lim=x=>x<0?0:x>1?1:x,suave=x=>x*x*x*(x*(x*6-15)+10),mez=(a,b,t)=>a+(b-a)*t;
const Q=[]; /* lo que se mueve: [paso, función(avance)] */
const NS='http://www.w3.org/2000/svg';
function pone(e){const {x,y,z=0,r=0,rx=0,ry=0,s=1,w,h,o}=e;e.el.style.transform=`translate3d(${x-w/2}px,${y-h/2}px,${z}px) rotateZ(${r}deg) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`;if(o!=null){e.el.style.opacity=o;e.el.style.visibility=o>.004?'':'hidden'}}
function cosa(c,x,y,w,h,o={},html=''){const el=document.createElement('div');el.className=c;el.style.width=w+'px';el.style.height=h+'px';el.innerHTML=html;M.append(el);const e={el,x,y,w,h,...o};pone(e);return e}
const plano=cosa('plano',0,0,4400,2900,{s:3.3});
const S=(x,y,w,h,r=0,o=.45)=>cosa('smb',x+8,y+16,w,h,{r,z:3,o});
const chin=(x,y,c='roja',z=20)=>cosa('bola pin-'+c,x,y,56,56,{z});
const ficha=(x,y,c,t,p,r=0,w=620,h=390)=>({s:S(x,y,w,h,r),f:cosa('fch '+c,x,y,w,h,{z:12,r},`<b>${t}</b>${p}`),p:chin(x,y-h/2+16,{'c-ce':'azul','c-ve':'verde'}[c]||'roja'),x,y,r,h});
/* cae: de estar en el aire a quedar pinchada */
function cae(k,paso,a,b,de){const f=t=>{const q=lim((t-a)/(b-a)),u=1-Math.pow(1-q,3),v=q*q*(3-2*q),l=1-v;Object.assign(k.f,{x:k.x+de.x*l,y:k.y+de.y*l,z:12+de.z*(1-q*q*q),r:mez(de.r,k.r,v),rx:de.rx*l,ry:de.ry*l});pone(k.f);Object.assign(k.s,{x:k.f.x+8+de.z*.25*l,y:k.f.y+16+de.z*.34*l,r:k.f.r,o:.45*v+.1*l,s:1+l*.1});pone(k.s);const g=lim((t-b+.02)/.07);k.p.z=20+(1-g)*(1-g)*900;k.p.o=g?1:0;pone(k.p)};Q.push([paso,f])}
/* hilo entre dos puntos: se dibuja solo */
function hilo(paso,a,b,A,B,c='#c9281b',com=.12){const [x,y]=A,[X,Y]=B,m=30,x0=Math.min(x,X)-m,y0=Math.min(y,Y)-m,L=Math.hypot(X-x,Y-y),w=Math.abs(X-x)+m*2,h=Math.abs(Y-y)+L*com+m*2+20,el=document.createElementNS(NS,'svg');el.setAttribute('class','hlo');el.setAttribute('width',w);el.setAttribute('height',h);const d=`M${x-x0} ${y-y0}Q${(x+X)/2-x0} ${(y+Y)/2-y0+L*com} ${X-x0} ${Y-y0}`;el.innerHTML=`<path d="${d}" stroke="#0007" stroke-width="10" transform="translate(9 16)"/><path d="${d}" stroke="${c}" stroke-width="10"/>`;M.append(el);el.style.transform=`translate3d(${x0}px,${y0}px,24px)`;const P=[...el.children],n=P[0].getTotalLength();for(const p of P)p.style.strokeDasharray=n+' '+(n+40);let u=-1;Q.push([paso,t=>{const q=suave(lim((t-a)/(b-a)));if(q===u)return;u=q;el.style.visibility=q?'':'hidden';for(const p of P)p.style.strokeDashoffset=n*(1-q)}])}
/* trazo de fibrón */
function trazo(paso,x,y,w,h,L){const el=document.createElementNS(NS,'svg');el.setAttribute('class','trz');el.setAttribute('width',w);el.setAttribute('height',h);el.innerHTML=L.map(([d,c,g])=>`<path d="${d}" stroke="${c}" stroke-width="${g||13}"/>`).join('');M.append(el);el.style.transform=`translate3d(${x}px,${y}px,17px)`;[...el.children].forEach((p,i)=>{const n=p.getTotalLength(),[,,,a,b]=L[i];p.style.strokeDasharray=n+' '+(n+40);let u=-1;Q.push([paso,t=>{const q=lim((t-a)/(b-a));if(q===u)return;u=q;p.style.visibility=q?'':'hidden';p.style.strokeDashoffset=n*(1-q)}])})}

/* 1 y 2. las fichas y sus hilos */
cosa('crt',-2500,-1010,1900,1400,{z:4},'Act one');
const k1=ficha(-3010,-1060,'','The keeper','Elena comes to the island to replace a man nobody saw leave.',-1.6),k2=ficha(-2130,-1190,'c-ce','The radio','Someone keeps changing the station.',1.4),k3=ficha(-2900,-560,'c-am','The boatman','He never sets foot on the island. He is paid first.',1.2),k4=ficha(-2060,-650,'c-ro','The light','It fails on the seventh night, always at the same hour.',-1.8),k5=ficha(-1090,-1420,'c-ve','The mayor','Asks every week if anyone has written.',2.2),k6=ficha(-1080,-420,'c-ma','Loose idea','What if the letters are dated tomorrow?',-3);
[[k1,{x:-60,y:330,z:760,r:-24,rx:24,ry:-30}],[k2,{x:-260,y:150,z:900,r:19,rx:-28,ry:26}],[k3,{x:260,y:420,z:420,r:15,rx:30,ry:18}],[k4,{x:60,y:60,z:560,r:-22,rx:-22,ry:-34}],[k5,{x:-330,y:60,z:620,r:30,rx:26,ry:30}],[k6,{x:-520,y:330,z:760,r:-32,rx:-30,ry:24}]].forEach(([k,d],i)=>cae(k,1,.06+i*.09,.38+i*.09,d));
const pin=k=>[k.x,k.y-k.h/2+16];
hilo(2,.08,.34,pin(k1),pin(k2));hilo(2,.26,.5,pin(k2),pin(k4),'#2b58c9');hilo(2,.42,.68,pin(k3),pin(k4));hilo(2,.58,.86,pin(k2),pin(k5),'#2e8b47');hilo(2,.66,.92,pin(k4),pin(k6));
/* 3. la foto */
S(520,-1080,1100,980,1.2);cosa('pol',520,-1080,1100,980,{z:10,r:1.2},'<img src="img/ejemplo.webp" alt="">The lighthouse, last evening');chin(520,-1548,'roja');
/* 4. la grabadora y el casete */
S(2840,-930,560,900);const cs=S(2060,-820,700,452,-7),cas=cosa('cas',2060,-820,720,464,{z:12,r:-7},'<i></i><i></i>Last scene, idea'),cp=chin(2010,-1010,'roja',26);cosa('gra',2840,-930,640,990,{z:60});
Q.push([4,t=>{const q=suave(lim((t-.3)/.36)),g=lim((t-.62)/.06);Object.assign(cas,{x:mez(2800,2060,q),y:mez(-700,-820,q),r:mez(0,-7,q),z:q<.5?14:14+Math.sin((q-.5)*2*Math.PI)*90,o:q>.01?1:0});pone(cas);cas.el.style.setProperty('--g',(t*900|0)+'deg');Object.assign(cs,{x:cas.x+8,y:cas.y+16,o:.45*q});pone(cs);cp.z=26+(1-g)*(1-g)*900;cp.o=g?1:0;pone(cp)}]);
/* 5. el documento */
S(-2620,1130,900,1190,-1);const doc=cosa('dcm',-2620,1130,900,1190,{z:14,r:-1},'<b>The keeper</b><p>The keeper reached the island in the autumn of 1902, with two suitcases and a box of books nobody had asked for.</p><p><mark>The tower has one hundred and forty steps.</mark> The original keeper counted them every night, on the way up and on the way down.</p><p>For the first few months he wrote down the state of the sea every night. Then he began to write other things.</p><p>In the village they said he talked to himself. He said he was answering.</p>');chin(-2620,560,'verde');
const kd=ficha(-1560,1010,'c-ce','Page 1','The tower has one hundred and forty steps.',2);
Q.push([5,t=>{doc.el.style.setProperty('--m',lim((t-.12)/.24).toFixed(3));const q=suave(lim((t-.38)/.3)),g=lim((t-.68)/.06);Object.assign(kd.f,{x:mez(-2560,kd.x,q),y:mez(900,kd.y,q),z:16+Math.sin(q*Math.PI)*320,r:mez(-1,2,q),ry:Math.sin(q*Math.PI)*-24,s:mez(.7,1,q),o:lim(q*9)});pone(kd.f);Object.assign(kd.s,{x:kd.f.x+8+kd.f.z*.2,y:kd.f.y+16+kd.f.z*.3,o:.42*q});pone(kd.s);kd.p.z=26+(1-g)*(1-g)*900;kd.p.o=g?1:0;pone(kd.p)}]);
hilo(5,.72,.94,[-2620,560],pin(kd));
/* 6. sellos, banderitas y adhesivos */
const km=ficha(150,1080,'c-am','Chapter seven','The light goes out, and nobody in the village notices.',-1.4,1000,640);km.f.el.style.fontSize='44px';km.f.el.style.lineHeight='64px';
const bs=['#d8402f','#2f6fd0','#2f9a56'].map((c,i)=>{const e=cosa('bdr',650,930+i*92,190,58,{z:10,r:-1.4});e.el.style.background=c;return e});
const barco=cosa('stk',-170,1255,230,220,{z:16,r:-9},'<svg viewBox="0 0 100 96" width="230" height="220"><g stroke="#fff" stroke-width="13" stroke-linejoin="round" fill="#fff"><path d="M50 10v50M50 12L18 58h32zM56 22l24 36H56zM10 66h80L78 86H22z"/></g><path d="M48 12L18 58h30z" fill="#ef5a45"/><path d="M56 22l24 36H56z" fill="#f7c948"/><path d="M50 8v56" stroke="#5b3b22" stroke-width="4"/><path d="M10 66h80L78 86H22z" fill="#2f6fd0"/></svg>'),est=cosa('stk',90,1290,170,170,{z:16,r:12},'<svg viewBox="0 0 100 100" width="170" height="170"><path d="M50 8l13 27 30 4-22 21 5 30-26-14-26 14 5-30L7 39l30-4z" fill="#f7c948" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>');
const sel=cosa('sll',360,1270,570,154,{z:18,r:-11},'IMPORTANT');sel.el.style.width='max-content';
Q.push([6,t=>{bs.forEach((e,i)=>{const q=suave(lim((t-.08-i*.08)/.16));e.x=mez(1300,650,q);e.o=lim(q*4);pone(e)});[barco,est].forEach((e,i)=>{const q=lim((t-.34-i*.1)/.14);e.z=16+(1-q)*(1-q)*700;e.o=lim(q*3);e.s=1+(q>0&&q<1?Math.sin(q*Math.PI)*.12:0);pone(e)});const q=lim((t-.62)/.1);sel.z=18+Math.pow(1-q,2)*1000;sel.s=1+(1-q)*.5;sel.o=lim(q*2.4)*.86;pone(sel)}]);
/* 7. el sobre */
const van=[ficha(2000,700,'c-ro','Old ending','Nobody comes back for the suitcases.',-6,520,330),ficha(3300,760,'','Spare key','Under the third step.',7,520,330),ficha(1980,1640,'c-ve','A title','One hundred and forty steps.',5,520,330)];
S(2660,1190,1200,846,1);const sob=cosa('sob',2660,1190,1200,846,{z:60,r:1},'For later'),sp=chin(2660,800,'azul',70);
Q.push([7,t=>{van.forEach((k,i)=>{const q=suave(lim((t-.14-i*.16)/.26));Object.assign(k.f,{x:mez(k.x,2660,q),y:mez(k.y,1190,q),z:mez(12,30,q)+(q<.5?Math.sin(q*2*Math.PI)*150:0),r:mez(k.r,1,q),o:q>.99?0:1});pone(k.f);Object.assign(k.s,{x:k.f.x+8,y:k.f.y+16,o:q>.8?0:.4});pone(k.s);k.p.o=q>0?0:1;pone(k.p)});const g=lim((t-.72)/.1);sob.s=1+Math.sin(g*Math.PI)*.035;pone(sob)}]);
/* papelitos sueltos, para que el corcho se vea vivido */
[[-560,240,'Ask Marta about the tides',-5,'am'],[1210,230,'Two keepers?',4,'ro'],[1010,1790,'Chapter 7 first!',-3,'am'],[-3760,330,'Lamp oil: who pays?',5,'ve'],[3700,60,'Dated tomorrow',-6,'am'],[-900,1720,'Check the letters',6,'ce']].forEach(([x,y,t,r,q])=>{S(x,y,330,330,r);cosa('pap c-'+q,x,y,330,330,{z:11,r},t);chin(x,y-140,q==='ve'?'verde':q==='ce'?'azul':'roja')});
/* 8. y todo se conecta */
const R='#c9281b';hilo(8,.0,.2,pin(k5),[520,-1548],R);hilo(8,.1,.3,[520,-1548],[2010,-1010],R);hilo(8,.16,.36,pin(k3),[-2620,560],'#2e8b47');hilo(8,.22,.42,pin(kd),pin(km),'#2b58c9');hilo(8,.3,.5,pin(k6),pin(km),R);hilo(8,.34,.54,pin(km),[2660,800],'#2e8b47');hilo(8,.42,.62,[2010,-1010],[2660,800],'#2b58c9');
trazo(3,-30,-1500,1100,900,[["M770 78C640 70 602 250 640 420C670 560 870 560 912 420C954 270 910 60 750 88",'#d8301f',15,.14,.42],["M350 250C420 170 500 170 580 222",'#d8301f',14,.48,.6],["M522 168L584 224L510 262",'#d8301f',14,.6,.68]]);
const ay=cosa('nota-a',250,-1230,420,90,{z:17,r:-7},'who lit it?');ay.el.style.cssText+=';font:700 92px/1 Caveat,cursive;color:#d8301f';Q.push([3,t=>{ay.el.style.clipPath=`inset(-20% ${100-lim((t-.7)/.18)*100}% -20% 0)`}]);

/* la cámara: a qué mira en cada paso [x, y, ancho, alto, inclinaciones] */
const V=[[-2430,-930,2250,1640,38,10,-14],[-2060,-930,2700,1650,26,-8,4],[-2280,-900,2250,1350,30,14,-5],[520,-1080,1350,1080,16,-14,3],[2440,-900,1500,1130,22,16,-4],[-2160,1080,1950,1330,24,-13,4],[190,1090,1290,830,20,13,-4],[2640,1190,2000,1330,26,-10,3],[0,0,7500,4000,12,0,0]];
const P=1400;let W,H,ancha,C=[],alto=[],s=scrollY,ant=0,mx=0,my=0,MX=0,MY=0,cuadro=0,activo=-1,visto=true;
function mide(){W=E.clientWidth;H=E.clientHeight;ancha=W>940||H<520;C=pasos.map((p,i)=>i?p.offsetTop+(p.offsetHeight-innerHeight)/2:0);alto=pasos.map(p=>p.offsetHeight);const m=pasos.at(-1);C[C.length-1]=m.offsetTop+(m.offsetHeight-innerHeight)*.8}
function mira(i){const v=V[i],fin=i===V.length-1,aw=ancha?(fin?.98:.54):(fin?1.75:.98),ah=ancha?(fin?.6:.8):(i?.52:.44),k=Math.min(W*aw/v[2],H*ah/v[3]);return [v[0]-(i||!ancha?0:230),v[1],k,v[4],v[5],v[6],ancha?(fin?0:W*.2):0,ancha?(fin?-H*.13:0):-H*(i?.17:.2)]}
function pinta(){let i=0;while(i<C.length-2&&s>=C[i+1])i++;const t=lim((s-C[i])/(C[i+1]-C[i])),u=quieto?+(t>.5):suave(lim((t-.27)/.46)),a=mira(i),b=mira(i+1),c=a.map((q,n)=>n===2?Math.exp(mez(Math.log(q),Math.log(b[2]),u)):mez(q,b[n],u));
  const sube=1-Math.sin(u*Math.PI)*(i===C.length-2?0:.2),k=c[2]*sube; /* entre parada y parada la cámara se aleja un poco */
  M.style.transform=`translate3d(${c[6]/k}px,${c[7]/k}px,${P-P/k}px) rotateX(${c[3]+my*2.2}deg) rotateY(${c[4]+mx*3.2}deg) rotateZ(${c[5]}deg) translate3d(${-c[0]}px,${-c[1]}px,0)`;
  const av=n=>quieto?+(i+u>=n-.01):n===8?lim((s-C[n]+alto[n]*.4)/(alto[n]*.44)):lim((s-C[n]+alto[n]*.27)/(alto[n]*.5));window.oye?.(av,s);
  for(const [n,f] of Q){const q=av(n);if(f.q!==q){f.q=q;f(q)}}
  pasos.forEach((p,n)=>{if(!n){p.firstElementChild.style.opacity=lim(1.5-s/(innerHeight*.3));return}const d=Math.abs(s-C[n])/alto[n],o=n===pasos.length-1&&s>C[n]?1:lim(1.9-d*3.4);p.firstElementChild.firstElementChild.style.opacity=o.toFixed(3)});
  document.body.classList.toggle('andando',s>innerHeight*.8);const n=Math.round(i+u);if(n!==activo){activo=n;[...ruta.children].forEach((b,j)=>j===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}}
function anda(ahora){cuadro=0;const dt=Math.min(50,ahora-ant||16);ant=ahora;const y=scrollY,f=quieto?1:1-Math.exp(-dt/95);s+=(y-s)*f;mx+=(MX-mx)*f*.5;my+=(MY-my)*f*.5;const falta=Math.abs(y-s)>.4||Math.abs(MX-mx)>.004||Math.abs(MY-my)>.004;if(!falta){s=y}pinta();if(falta&&visto)pide();else ant=0}
function pide(){if(!cuadro)cuadro=requestAnimationFrame(anda)}
const ruta=document.querySelector('.ruta');pasos.forEach((p,i)=>{const b=document.createElement('button');b.onclick=()=>scrollTo({top:C[i],behavior:quieto?'auto':'smooth'});ruta.append(b)});
window.rutaTextos=()=>{pasos.forEach((p,i)=>ruta.children[i].setAttribute('aria-label',p.querySelector('h1,h2').textContent));mide();pide()};
document.querySelector('.baja').onclick=e=>{e.preventDefault();scrollTo({top:C[1],behavior:quieto?'auto':'smooth'})};
mide();new ResizeObserver(()=>{mide();pide()}).observe(E);new IntersectionObserver(([e])=>{visto=e.isIntersecting;if(visto)pide()}).observe(E);
/* al terminar el viaje: la barra se vuelve de madera, se van los pinches y el escenario se funde con el corcho */
function deja(){const d=(scrollY-C.at(-1))/innerHeight;document.body.classList.toggle('fuera',d>.2);ruta.classList.toggle('no',d>.12);E.style.opacity=lim(1.25-d*1.5).toFixed(3)}
addEventListener('scroll',deja,{passive:true});deja();
if(!quieto&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{MX=e.clientX/innerWidth*2-1;MY=1-e.clientY/innerHeight*2;if(visto)pide()},{passive:true});

/* el tendal: las fotos se hamacan al correrlo; y la computadora se levanta al llegar */
const U=document.querySelector('.soga ul');let ux=0,v=0,gira=0;
function hamaca(){v+=(U.scrollLeft-ux)*.05;ux=U.scrollLeft;v*=.86;U.style.setProperty('--v',Math.max(-7,Math.min(7,v)).toFixed(2));gira=Math.abs(v)>.02?requestAnimationFrame(hamaca):0}
if(!quieto)U.addEventListener('scroll',()=>{if(!gira)gira=requestAnimationFrame(hamaca)},{passive:true});
document.querySelectorAll('.mueve button').forEach((b,i)=>b.onclick=()=>U.scrollBy({left:(i?1:-1)*Math.max(300,U.clientWidth*.7),behavior:quieto?'auto':'smooth'}));
const D=document.querySelector('.pantallas');
addEventListener('scroll',()=>{if(visto)pide();if(!quieto){const r=D.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)D.style.setProperty('--e',suave(lim((innerHeight-r.top)/(innerHeight*.75))).toFixed(3))}},{passive:true});
if(!quieto)D.style.setProperty('--e',0);
window.VIAJE={C:()=>C,pasos};
}
