/* La página de venta, diseño E: papel claro, videos con subtítulos y un hilo que lleva hasta el precio */
{
const COMPRA=''; /* dirección del pago: mientras esté vacía, el botón avisa que la tienda abre pronto */
const $$=(s,e=document)=>[...e.querySelectorAll(s)],W=window.WEB,QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;let l='en';
const guarda=(k,v)=>{try{return v?localStorage.setItem(k,v):localStorage.getItem(k)}catch(e){}},suena=k=>window.SONIDO?.suena(k);
const de=q=>W.t[l][q]??W.t.en[q];
function subtitulos(v,id){if(!v._s){v._s={};for(const [k,n] of W.idiomas){const t=v.addTextTrack('subtitles',n,k);t.mode='hidden';for(const [a,b,x] of W.subs[id][k]){const c=new VTTCue(a,b,x);c.line=-2;t.addCue(c)}v._s[k]=t}}for(const k in v._s)v._s[k].mode=k===l?'showing':'disabled'}
function poner(n){l=W.t[n]?n:'en';document.documentElement.lang=l;for(const e of $$('[data-t]'))e.textContent=de(e.dataset.t);for(const e of $$('[data-a]'))e.setAttribute('aria-label',de(e.dataset.a));document.querySelector('meta[name=description]').content=de('desc');for(const b of $$('.banderas button'))b.setAttribute('aria-pressed',b.dataset.l===l);for(const c of $$('[data-v]')){const v=c.querySelector('video:not(.muestra)');if(v)subtitulos(v,c.dataset.v)}{const v=cc.querySelector('video');if(v)subtitulos(v,'promo')}medir()}
for(const b of $$('.banderas button'))b.onclick=()=>{guarda('idioma',b.dataset.l);poner(b.dataset.l)};
/* un video con sonido y controles, en el lugar de su imagen */
function pasa(c,id){const v=document.createElement('video');v.src=`videos/${id}.mp4?v=148`;v.controls=v.playsInline=true;v.poster=c.querySelector('img')?.currentSrc||'img/poster.jpg';v.onplay=()=>{for(const o of $$('video:not(.muestra)'))if(o!==v)o.pause()};let q=0;v.onerror=()=>{if(v.error?.code!==2||q++>4)return;const t=v.currentTime;setTimeout(()=>{if(!v.isConnected)return;v.load();v.currentTime=t;v.play().catch(()=>{})},600*q)};subtitulos(v,id);c.querySelector('.muestra')?.remove();c.classList.remove('anda');c.classList.add('puesto');c.append(v);v.play().catch(()=>{});v.focus({preventScroll:true})}
for(const c of $$('[data-v]'))c.querySelector('.play').onclick=()=>pasa(c,c.dataset.v);
const tienda=document.getElementById('tienda');for(const b of $$('main .compra,header .compra'))b.onclick=()=>COMPRA?location.assign(COMPRA):tienda.showModal();tienda.onclick=e=>{if(e.target===tienda)tienda.close()};

/* el video grande también se ve en una ventana, desde arriba */
const cine=document.getElementById('cine'),cc=cine.querySelector('.cuadro');document.querySelector('.mirar').onclick=()=>{cine.showModal();pasa(cc,'minuto5')};cine.querySelector('.cerrar').onclick=()=>cine.close();cine.onclick=e=>{if(e.target===cine)cine.close()};cine.onclose=()=>{const v=cc.firstChild;if(v){v.pause();setTimeout(()=>v.remove(),120)}};
/* cada fila: un video a la vista y sus temas al lado */
const S=$$('.fila');S.forEach(s=>{for(const b of $$('.lista button',s))b.onclick=()=>elegir(s,b.dataset.q)});
function elegir(s,q){for(const b of $$('.lista button',s))b.setAttribute('aria-pressed',b.dataset.q===q);const c=s.querySelector('.cuadro');c.dataset.v=q;for(const v of $$('video',c))v.remove();c.classList.remove('anda','puesto');c.querySelector('img').src=`img/${q}.webp`;const p=c.querySelector('.play');p.dataset.a='t_'+q;p.setAttribute('aria-label',de('t_'+q));suena('papel');muestra(s)}
/* el separador de adelante muestra su video solo, sin sonido; con el botón se ve con voz y subtítulos */
const AHORRA=navigator.connection?.saveData;
function muestra(s){const c=s.querySelector('.cuadro');if(QUIETO||AHORRA||c.querySelector('video'))return;const v=document.createElement('video');v.className='muestra';v.muted=v.loop=v.playsInline=true;v.tabIndex=-1;v.setAttribute('aria-hidden','true');v.src=`videos/${c.dataset.v}.mp4?v=148`;v.onplaying=()=>{v.classList.add('ya');c.classList.add('anda')};c.insertBefore(v,c.querySelector('.play'));v.play().catch(()=>v.remove())}
function calla(s){const c=s.querySelector('.cuadro');c.querySelector('.muestra')?.remove();c.classList.remove('anda');c.querySelector('video')?.pause()}

/* el hilo sale del carrete, pasa por detrás de los videos y termina en la etiqueta del precio; nunca detrás de un texto */
const SV=document.getElementById('hebra'),casa=document.getElementById('inicio');let tramos=[],camino=[[0,0,false]],punta=0,paso=0,antes=0,anda=0;
/* cada punto lleva, si hace falta, su dirección; entre punto y punto va la curva más redonda posible (la fórmula de Hobby), sin quiebres en las uniones */
function curvas(P){const A=P.map(([x,y,d],i)=>{if(d)return Math.atan2(d[1],d[0]);const a=P[i-1],b=P[i+1],[ax,ay]=a?[x-a[0],y-a[1]]:[0,0],[bx,by]=b?[b[0]-x,b[1]-y]:[0,0],la=Math.hypot(ax,ay)||1,lb=Math.hypot(bx,by)||1;return Math.atan2(ay/la/la+by/lb/lb,ax/la/la+bx/lb/lb)}),
  largo=(t,f)=>Math.min(1.1,(2+Math.SQRT2*(Math.sin(t)-Math.sin(f)/16)*(Math.sin(f)-Math.sin(t)/16)*(Math.cos(t)-Math.cos(f)))/(3*(1+.618*Math.cos(t)+.382*Math.cos(f)))),giro=a=>Math.atan2(Math.sin(a),Math.cos(a));
  return P.slice(1).map(([bx,by],i)=>{const [ax,ay]=P[i],q=Math.atan2(by-ay,bx-ax),l=Math.hypot(bx-ax,by-ay),t=giro(A[i]-q),f=giro(q-A[i+1]),u=l*largo(t,f),v=l*largo(f,t);return [ax,ay,ax+u*Math.cos(A[i]),ay+u*Math.sin(A[i]),bx-v*Math.cos(A[i+1]),by-v*Math.sin(A[i+1]),bx,by]})}
/* la torsión: rayitas inclinadas que siguen al hilo, así se ve igual vaya para donde vaya. `resto` hace que siga pareja de un tramo al otro */
const PASO=6.5;let resto=0;
function torsion([a,b,c,d,e,f,g,h]){const o=[],l=[],V=[],n=x=>x.toFixed(1);let x=a,y=b,s=0,z=resto;for(let i=1;i<=160;i++){const t=i/160,u=1-t,X=u*u*u*a+3*u*u*t*c+3*u*t*t*e+t*t*t*g,Y=u*u*u*b+3*u*u*t*d+3*u*t*t*f+t*t*t*h,m=Math.hypot(X-x,Y-y);if(!m)continue;const p=(X-x)/m,q=(Y-y)/m;
  while(z<=s+m){const k=z-s,r=(v,w)=>`${n(x+p*(k+v)-q*w)} ${n(y+q*(k+v)+p*w)}`;o.push(`M${r(-2.1,-2.2)}L${r(2.1,2.2)}`);l.push(`M${r(1.3,-1.7)}L${r(4.1,1.3)}`);z+=PASO}
  s+=m;x=X;y=Y;V.push([s,X,Y])}
  resto=z-s;return {o,l,s,m:V}}
function medir(){const m=casa.getBoundingClientRect(),R=q=>{const r=(typeof q==='string'?document.querySelector(q):q).getBoundingClientRect();return {l:r.left-m.left,r:r.right-m.left,t:r.top-m.top,b:r.bottom-m.top,x:(r.left+r.right)/2-m.left,y:(r.top+r.bottom)/2-m.top,w:r.width}},w=casa.clientWidth,chica=w<=900,P=[],baja=[0,1],pon=(x,y,d)=>{const u=P[P.length-1];if(!u||y>u[1]+4)P.push([x,y,d])};
  const o=R('.ovillo'),h=R('.hojas'),v=R('.promo'),T=R('.dentro h2'),ti=R('.todo .titulo'),pt=R('.porque .titulo'),f3=R('.w3'),ot=R('.otra'),C=S.map(s=>R(s.querySelector('.cuadro'))),pn=R('.pantallas'),t3=R('.tres'),e=R('.ojal'),borde=v.l/2,costado=Math.max(26,w*.045);
  pon(o.r-3,o.b-22,[1,.35]);
  if(chica){ /* al lado del texto cuelga por el margen; de un lado al otro cruza detrás de los videos */
    const cuelga=(x,a,b)=>{const k=x<w/2?1:-1,z=borde*.3;pon(x,a,baja);if(b-a>260)pon(x+k*z,(a+b)/2,baja);pon(x,b,baja)};
    pon(w*.5,h.y);cuelga(w-borde,T.t-6,T.b+6);pon(v.x,v.y);const u=R('.w1'),d=R('.w2'),fila=d.t<u.b;cuelga(fila?w-borde:borde,pt.t+10,pt.b-(fila?40:10));if(!fila)cuelga(borde,u.t,d.b);pon(f3.x,f3.t+3,fila?[-1,.16]:[1,.3]);pon(f3.x+(fila?-.1:.2)*f3.w,f3.y);cuelga(w-borde,ot.t+4,ot.b-4);cuelga(borde,ti.t+10,ti.b-10);
    C.forEach((c,i)=>{const f=R(S[i]),x=i%2?borde:w-borde;pon(c.x,c.y);cuelga(x,c.b+c.w*.09,f.b-6)});
    pon(pn.x,pn.y);cuelga(borde,pn.b+pn.w*.09,t3.b)
  }else{
    const z=document.createRange();z.selectNodeContents(document.querySelector('.dentro h2'));const zi=z.getBoundingClientRect().left-m.left,g=Math.max(24,Math.min(w*.1,v.l-40>w*.06?v.l-40:w*.06,zi-34)),junto=zi-g<130;if(junto){pon(o.r+16,o.b+4,baja);pon(g,T.t-6,baja);pon(g,T.b,baja)}else{pon(o.r+58,o.b+44,baja);pon(g,T.y,baja)}pon(v.x,v.y);pon(w-costado,pt.y-20,baja);pon(f3.x,f3.t+5,[-1,.16]);pon(f3.x-f3.w*.1,f3.b-30,[-.5,1]);pon(w*.5,ot.b+54,[-1,.14]);pon(costado,ti.y,baja);
    C.forEach((c,i)=>pon(c.x+(i===4?c.w*.2:0),c.y));pon(pn.l+pn.w*.24,pn.y);pon(costado,t3.y,baja)
  }
  pon(e.x,e.y,chica?[1,.45]:[1,.8]);
  SV.setAttribute('width',w);SV.setAttribute('height',casa.offsetHeight);const NU=document.getElementById('nudo');NU.setAttribute('width',w);NU.setAttribute('height',casa.offsetHeight);for(const g of $$('.hebra g'))g.remove();
  resto=3;tramos=curvas(P).map((c,i)=>{const [a,b,...q]=c.map(x=>x.toFixed(1)),d=`M${a} ${b}C${q.join(' ')}`,g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=['s','b','h'].map(k=>`<path class="${k}" pathLength="1" d="${d}"/>`).join('')+'<path class="o"/><path class="l"/>';(i===P.length-2?NU:SV).append(g);const [o,l]=g.querySelectorAll('.o,.l');return {g,o,l,t:torsion(c),n:-1,p:-1}});
  /* el camino entero, para que la punta lo recorra a un paso que se pueda mirar: largo, altura alcanzada y si ahí la tapa un video */
  const tapas=[v,pn,f3,...C,...(chica?[h]:[])];camino=[];let L=0,alto=0;for(const t of tramos){t.d=L;for(const [k,x,y] of t.t.m){alto=Math.max(alto,y);camino.push([L+k,alto,tapas.some(q=>x>q.l+8&&x<q.r-8&&y>q.t+8&&y<q.b-8)])}L+=t.t.s}
  seguir()}
const M=$$('[data-m]'),cab=document.querySelector('header');
/* la punta persigue el lugar que marca la pantalla con velocidad propia: sale y frena suave, y se apura solo donde no se la ve */
let meta=0,arriba=0,abajo=0;
function hasta(v,k){let a=0,b=camino.length-1;while(a<b){const c=a+b>>1;camino[c][k]<v?a=c+1:b=c}return camino[a]}
function pintar(){for(const t of tramos){const p=Math.min(1,Math.max(0,(punta-t.d)/t.t.s));if(p===t.p)continue;t.p=p;t.g.style.setProperty('--p',(1-p).toFixed(4));t.g.style.visibility=p?'visible':'hidden';const n=Math.floor(p*t.t.o.length);if(n!==t.n){t.n=n;t.o.setAttribute('d',t.t.o.slice(0,n).join(''));t.l.setAttribute('d',t.t.l.slice(0,n).join(''))}}}
function hilar(h){const dt=Math.min(.05,antes?(h-antes)/1000:.016);antes=h;const fin=hasta(meta,1)[0],a=hasta(arriba,1)[0],b=hasta(abajo,1)[0];if(punta<a&&fin>a)punta=a;if(punta>b&&fin<b)punta=b;
  const falta=fin-punta,tapada=hasta(punta,0)[2],v=Math.sign(falta)*Math.min(Math.abs(falta)*3.2,tapada?2400:Math.max(380,Math.abs(falta)*1.1+Math.max(0,Math.abs(falta)-450)*3));paso+=(v-paso)*Math.min(1,dt*9);if(!tapada&&Math.abs(paso)>Math.abs(v))paso=v;
  if(Math.abs(falta)<.6&&Math.abs(paso)<12){punta=fin;paso=0;anda=0;pintar();return}
  punta+=paso*dt;if((fin-punta)*falta<0){punta=fin;paso=0}pintar();anda=requestAnimationFrame(hilar)}
let f=0,ahora=null,espera=0;
function seguir(){f=0;const H=innerHeight,m=casa.getBoundingClientRect().top;cab.classList.toggle('baja',scrollY>40);
  meta=QUIETO?1e9:H*.74-m;arriba=-m-80;abajo=H-m+80;if(QUIETO){punta=camino[camino.length-1][0];pintar()}else if(!anda){antes=0;anda=requestAnimationFrame(hilar)}
  if(!QUIETO)for(const e of M){const r=e.parentElement.getBoundingClientRect();if(r.bottom>-200&&r.top<H+200)e.style.setProperty('--y',((r.top+r.height/2-H/2)*e.dataset.m).toFixed(1)+'px')}
  let a=null,d=H*.42;for(const s of S){const r=s.querySelector('.cuadro').getBoundingClientRect(),q=Math.abs(r.top+r.height/2-H/2);if(q<d){d=q;a=s}}
  if(a!==ahora){if(ahora)calla(ahora);ahora=a;clearTimeout(espera);if(a)espera=setTimeout(()=>muestra(a),250)}}
addEventListener('scroll',()=>{f||=requestAnimationFrame(seguir)},{passive:true});
let ro=0;new ResizeObserver(()=>{cancelAnimationFrame(ro);ro=requestAnimationFrame(medir)}).observe(casa);
if(!QUIETO){document.documentElement.classList.add('viva');const O=new IntersectionObserver(L=>{for(const {target:e,isIntersecting:x,boundingClientRect:r} of L)if(x||r.bottom<0){O.unobserve(e);e.classList.add('llego');if(e.matches('.etiqueta'))suena('hilo')}},{threshold:.3});for(const e of $$('.pantallas,.etiqueta,.uno'))O.observe(e)}
document.fonts?.ready.then(medir);
const pide=new URLSearchParams(location.search).get('l')||guarda('idioma')||(navigator.languages||[]).map(x=>x.slice(0,2)).find(x=>W.t[x])||'en';poner(pide);
}
