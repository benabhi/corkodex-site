/* La página de venta: idiomas, videos con subtítulos y el hilo que une todo */
{
const COMPRA=''; /* dirección del pago: mientras esté vacía, el botón avisa que la tienda abre pronto */
const $$=(s,e=document)=>[...e.querySelectorAll(s)],W=window.WEB;let l='en';
const guarda=(k,v)=>{try{return v?localStorage.setItem(k,v):localStorage.getItem(k)}catch(e){}};
const de=q=>W.t[l][q]??W.t.en[q];
function subtitulos(v,id){if(!v._s){v._s={};for(const [k,n] of W.idiomas){const t=v.addTextTrack('subtitles',n,k);t.mode='hidden';for(const [a,b,x] of W.subs[id][k]){const c=new VTTCue(a,b,x);c.line=-2;t.addCue(c)}v._s[k]=t}}for(const k in v._s)v._s[k].mode=k===l?'showing':'disabled'}
function poner(n){l=W.t[n]?n:'en';document.documentElement.lang=l;for(const e of $$('[data-t]'))e.textContent=de(e.dataset.t);for(const e of $$('[data-a]'))e.setAttribute('aria-label',de(e.dataset.a));document.querySelector('meta[name=description]').content=de('desc');for(const b of $$('.banderas button'))b.setAttribute('aria-pressed',b.dataset.l===l);for(const f of $$('[data-v]')){const v=f.querySelector('video');if(v)subtitulos(v,f.dataset.v)}{const v=document.querySelector('#cine video');if(v)subtitulos(v,'promo')}window.rutaTextos?.()}
for(const b of $$('.banderas button'))b.onclick=()=>{guarda('idioma',b.dataset.l);poner(b.dataset.l)};
function pasa(c,id,poster){const v=document.createElement('video');v.src=`videos/${id}.mp4`;v.controls=v.playsInline=true;v.poster=poster;v.onplay=()=>{for(const o of $$('video'))if(o!==v)o.pause()};let q=0;v.onerror=()=>{if(v.error?.code!==2||q++>4)return;const t=v.currentTime;setTimeout(()=>{if(!v.isConnected)return;v.load();v.currentTime=t;v.play().catch(()=>{})},600*q)};subtitulos(v,id);c.replaceChildren(v);v.play().catch(()=>{});v.focus()}
for(const f of $$('[data-v]'))f.querySelector('.play').onclick=()=>{const c=f.querySelector('.cuadro');pasa(c,f.dataset.v,c.querySelector('img').currentSrc)};
/* el video grande también se ve en una ventana, sin bajar hasta su lugar */
const cine=document.getElementById('cine'),cc=cine.querySelector('.cuadro');document.querySelector('.mirar').onclick=()=>{cine.showModal();pasa(cc,'promo','img/poster.jpg')};cine.querySelector('.cerrar').onclick=()=>cine.close();cine.onclick=e=>{if(e.target===cine)cine.close()};cine.onclose=()=>{const v=cc.firstChild;if(v){v.pause();setTimeout(()=>v.remove(),120)}};
const tienda=document.getElementById('tienda');for(const b of $$('main .compra,header .compra'))b.onclick=()=>COMPRA?location.assign(COMPRA):tienda.showModal();tienda.onclick=e=>{if(e.target===tienda)tienda.close()};
for(const e of $$('[data-pin]:not(.colgante)')){const c=document.createElement('i');c.className='pin '+e.dataset.pin;e.append(c)}
const pide=new URLSearchParams(location.search).get('l')||guarda('idioma')||(navigator.languages||[]).map(x=>x.slice(0,2)).find(x=>W.t[x])||'en';poner(pide);
}
