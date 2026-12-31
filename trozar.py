"""Parte los videos en trozos de 1 MiB (piezas/) para functions/videos/[v].js. Correrlo cada vez que cambia un video."""
import glob,json,os,shutil
T=1<<20;tam={}
shutil.rmtree('piezas',ignore_errors=True)
for f in sorted(glob.glob('videos/*.mp4')):
    d=open(f,'rb').read();n=os.path.basename(f);tam[n]=len(d);os.makedirs('piezas/'+n)
    for i in range(0,len(d),T):open(f'piezas/{n}/{i//T}.bin','wb').write(d[i:i+T])
open('functions/_tam.js','w').write('export const T='+str(T)+',TAM='+json.dumps(tam)+';\n')
