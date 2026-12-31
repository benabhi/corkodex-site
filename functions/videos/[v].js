/* Cloudflare Pages no sirve videos por partes: si la conexión se corta, el navegador no puede seguir (y Safari ni empieza).
   Esto responde cada pedido con el trozo que toca. Los trozos los hace trozar.py. */
import {T,TAM} from '../_tam.js';
export async function onRequestGet({request,env,params,next}){
  const n=TAM[params.v],m=/^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range')||'');
  if(!n||!m||!(m[1]||m[2]))return next();
  let a=+m[1],z=m[2]?+m[2]:n-1;
  if(!m[1]){a=Math.max(0,n-m[2]);z=n-1}
  if(a>=n||z<a)return new Response(null,{status:416,headers:{'content-range':`bytes */${n}`}});
  const k=Math.floor(a/T),d=k*T;z=Math.min(z,n-1,d+T-1);
  const r=await env.ASSETS.fetch(new URL(`/piezas/${params.v}/${k}.bin`,request.url));
  if(!r.ok)return next();
  const b=(await r.arrayBuffer()).slice(a-d,z-d+1);
  return new Response(b,{status:206,headers:{'content-type':'video/mp4','accept-ranges':'bytes','content-range':`bytes ${a}-${z}/${n}`,'cache-control':'public, max-age=3600','etag':`"${params.v}-${n}"`}});
}
