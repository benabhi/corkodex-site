/* El sonido del viaje: arranca apagado; con el botón suenan los ruiditos de la app, una música suave y el aire de la cámara */
{
const B=document.querySelector('.son'),guarda=(k,v)=>{try{return v==null?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}};
let AU=null,RUIDO=null,musica=null,fondo=null,aire=null,on=guarda('sonido')==='1',ultimo=0;
function salida(c){if(!c.sale){const t=c.createDynamicsCompressor(),g=c.sale=c.createGain();for(const [k,v] of [['threshold',-12],['knee',6],['ratio',12],['attack',.001],['release',.08]])t[k].value=v;g.gain.value=2.2;g.connect(t).connect(c.destination)}return c.sale}
function golpe(c, en, f, vol, dura){ const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f, en); o.frequency.exponentialRampToValueAtTime(f * .55, en + dura); g.gain.setValueAtTime(0, en); g.gain.linearRampToValueAtTime(vol, en + .002); g.gain.exponentialRampToValueAtTime(.0001, en + dura); o.connect(g).connect(salida(c)); o.start(en); o.stop(en + dura + .02); }
function roce(c, en, f0, f1, q, vol, dura, sube = .3){
  if (!RUIDO || RUIDO.sampleRate !== c.sampleRate){ RUIDO = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = RUIDO.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = RUIDO; s.loop = true; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f0, en); b.frequency.exponentialRampToValueAtTime(f1, en + dura);
  g.gain.setValueAtTime(0, en); g.gain.linearRampToValueAtTime(vol, en + dura * sube); g.gain.exponentialRampToValueAtTime(.0001, en + dura); s.connect(b).connect(g).connect(salida(c)); s.start(en, Math.random() * .8); s.stop(en + dura + .02);
}
const SON={
  chinche:(c, t) => { roce(c, t, 2600, 1500, 1.2, .1, .03, .05); golpe(c, t + .004, 210, .16, .07); },
  hilo:(c, t) => { roce(c, t, 700, 1500, 1.8, .07, .11, .7); const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(196, t + .1); o.frequency.exponentialRampToValueAtTime(174, t + .3); g.gain.setValueAtTime(0, t + .1); g.gain.linearRampToValueAtTime(.1, t + .104); g.gain.exponentialRampToValueAtTime(.0001, t + .34); o.connect(g).connect(salida(c)); o.start(t + .1); o.stop(t + .36); },
  pega:(c, t) => { roce(c, t, 2300, 5200, 2.2, .1, .1, .75); golpe(c, t + .12, 150, .1, .05); roce(c, t + .15, 1300, 800, .9, .045, .12, .3); },
  papel:(c, t) => { roce(c, t, 1900, 4200, .8, .07, .16); roce(c, t + .11, 3800, 2100, .9, .05, .15, .2); },
  entraSobre:(c, t) => { roce(c, t, 3400, 1200, .9, .1, .2, .5); golpe(c, t + .19, 150, .11, .07); },
  cierraSobre:(c, t) => { roce(c, t, 3200, 1300, .8, .09, .15, .3); golpe(c, t + .13, 165, .13, .07); roce(c, t + .2, 1800, 950, 2.2, .055, .08, .5); },
  boton:(c, t) => { golpe(c, t, 480, .1, .035); roce(c, t, 2100, 1300, 1.5, .05, .02, .05); golpe(c, t + .045, 300, .06, .04); },
  apoya:(c, t) => { golpe(c, t, 185, .13, .07); roce(c, t, 900, 500, 1.1, .05, .04, .05); },
  sello:(c, t) => { golpe(c, t + .1, 130, .26, .11); roce(c, t + .1, 1100, 500, 1, .1, .05, .05); roce(c, t + .22, 1500, 2300, 1.5, .02, .07, .3); },
  lapiz:(c, t) => { const v = .8 + Math.random() * .4; roce(c, t, 2700 * v, 3600 * v, 1.1, .035, .06 + Math.random() * .04, .4); },
};
/* qué suena en cada paso del viaje: [paso, avance, sonido] */
const Q=[...[.38,.47,.56,.65,.74,.83].map(a=>[1,a,'chinche']),...[.24,.42,.6,.78,.84].map(a=>[2,a,'hilo']),...[.17,.24,.31,.38,.51,.57,.63,.67,.73,.79,.85].map(a=>[3,a,'lapiz']),[4,.3,'boton'],[4,.6,'apoya'],[4,.68,'chinche'],[5,.15,'lapiz'],[5,.22,'lapiz'],[5,.3,'lapiz'],[5,.4,'papel'],[5,.74,'chinche'],[6,.2,'pega'],[6,.28,'pega'],[6,.36,'pega'],[6,.46,'pega'],[6,.56,'pega'],[6,.62,'sello'],[7,.3,'entraSobre'],[7,.46,'entraSobre'],[7,.62,'entraSobre'],[7,.74,'cierraSobre'],...[.14,.3,.46,.6].map(a=>[8,a,'hilo'])].map(q=>({n:q[0],a:q[1],k:q[2],ya:null}));
const suena=k=>{if(!on||!AU||AU.state!=='running')return;const t=performance.now();if(t-ultimo<55)return;ultimo=t;try{SON[k](AU,AU.currentTime+.005)}catch(e){}};
/* la página avisa en cada cuadro por dónde va: lo que se cruza hacia adelante suena una vez; si se saltó lejos, un solo sonido */
window.oye=(av,s)=>{let k=null;for(const q of Q){const p=av(q.n)>=q.a;if(p&&q.ya===false)k=q.k;q.ya=p}if(k)suena(k);viento(s)};
let sa=null,ta=0;
function viento(s){const t=performance.now(),v=sa==null?0:Math.abs(s-sa)/Math.max(8,t-ta);sa=s;ta=t;if(aire&&on){const g=Math.min(.05,v*.018),c=AU.currentTime;aire.g.gain.cancelScheduledValues(c);aire.g.gain.setTargetAtTime(g,c,.12);aire.g.gain.setTargetAtTime(0,c+.16,.22);aire.f.frequency.setTargetAtTime(260+Math.min(520,v*150),c,.15)}}
const mudo=()=>document.hidden||[...document.querySelectorAll('video:not(.muestra)')].some(v=>!v.paused&&!v.ended);
function nivel(){if(fondo)fondo.gain.setTargetAtTime(on&&!mudo()?.34:0,AU.currentTime,on?.3:.15)}
/* la música se baja antes de que haga falta, así empieza en el momento */
const baja=()=>musica||=fetch('musica.mp3').then(r=>r.arrayBuffer()).catch(()=>musica=null);
async function arranca(){try{baja();if(!AU){AU=new AudioContext();AU.onstatechange=pinta}await AU.resume();if(!aire){salida(AU);const n=AU.createBuffer(1,AU.sampleRate*2,AU.sampleRate),d=n.getChannelData(0);let y=0;for(let i=0;i<d.length;i++)d[i]=y=y*.6+(Math.random()*2-1)*.4;const s=AU.createBufferSource(),f=AU.createBiquadFilter(),g=AU.createGain();s.buffer=n;s.loop=true;f.type='lowpass';f.frequency.value=300;g.gain.value=0;s.connect(f).connect(g).connect(AU.destination);s.start();aire={f,g}}
if(!fondo){fondo=AU.createGain();fondo.gain.value=0;fondo.connect(AU.destination);const b=await AU.decodeAudioData(await baja()),s=AU.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.4;s.loopEnd=48.4;s.connect(fondo);s.start(0,.4)}nivel()}catch(e){}}
/* el botón dice la verdad: encendido solo si de veras suena. El navegador no deja sonar nada hasta el primer toque en la página */
function pinta(){B.setAttribute('aria-pressed',on&&AU?.state==='running')}
for(const e of ['pointerenter','pointerdown','focus'])B.addEventListener(e,baja,{once:true});
B.onclick=e=>{on=B.getAttribute('aria-pressed')!=='true';guarda('sonido',on?'1':'0');pinta();document.body.classList.add('oido');if(on)arranca().then(()=>suena('chinche'));else nivel()};
pinta();if(on){document.body.classList.add('oido');const a=e=>{if(B.contains(e.target))return;removeEventListener('pointerup',a);removeEventListener('keydown',a);if(on)arranca()};addEventListener('pointerup',a);addEventListener('keydown',a);arranca()}
for(const e of ['play','playing','pause','ended'])document.addEventListener(e,nivel,true);
document.addEventListener('visibilitychange',()=>{if(!AU)return;if(document.hidden)AU.suspend();else if(on)AU.resume().then(nivel)});
for(const b of document.querySelectorAll('.compra,.mueve button,.banderas button'))b.addEventListener('click',()=>suena(b.matches('.compra')?'boton':b.closest('.mueve')?'papel':'pega'));
for(const d of document.querySelectorAll('.faq summary'))d.addEventListener('click',()=>suena('papel'));
const T=document.querySelector('.colgante');if(T)new IntersectionObserver(([e],o)=>{if(e.isIntersecting&&on){suena('hilo');o.disconnect()}},{threshold:.5}).observe(T);
window.SONIDO={suena,get:()=>({on,estado:AU?.state,fondo:fondo?.gain.value})};
}
