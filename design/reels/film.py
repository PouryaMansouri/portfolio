# films the reels: `film.py look 17,18` for stills, `film.py film 17,18` for the silent video and its cover
import asyncio,sys,json,os,subprocess
from playwright.async_api import async_playwright
R=os.path.dirname(os.path.abspath(__file__))+'/'; ROOT=os.path.abspath(R+'../..'); TMP=os.environ.get('TMPDIR','/tmp'); [os.makedirs(R+d,exist_ok=True) for d in ('out','mix','voice')]
rd=lambda f: open(R+f,encoding='utf-8').read(); FPS=30
def lessons():   # the scenes of the lessons from 39 on, in their tall layout, for src/lessons.js
    S=lambda n: open(ROOT+'/design/src/'+n,encoding='utf-8').read(); s=S('sets.js'); q='const Q = (u, v) => [u, v];'; assert s.count(q)==1
    return rd('src/lessons.js').replace('/*SETS*/',s.replace(q,'const Q = (u, v, a, b) => [a, b];')).replace('/*LESSONS*/',''.join(S('lessons_%s.js'%c) for c in 'ghi').rstrip().rstrip(','))
html='''<!doctype html><html><head><meta charset="utf-8"><base href="../../"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=block"><style>html,body{margin:0;background:#17100C}.st{position:absolute;inset:0;width:1080px;height:1920px;overflow:hidden}#stage{position:relative;width:1080px;height:1920px;overflow:hidden;--sans:'Geist';--mono:'Geist Mono'}'''+rd('src/base.css')+'''</style></head><body><div id="stage"></div>'''+'<script>window.PROFILE='+('1' if os.environ.get('PROFILE') else '0')+'</script>'+''.join('<script>'+(lessons() if f=='LESSONS' else rd('src/'+f))+'</script>' for f in ['iso.js','lib.js','LESSONS','reels-a.js','reels-b.js','reels-c.js','reels-d.js','reels-e.js','reels-f.js','reels-g.js','reels-h.js','reels-i.js'])+'''</body></html>'''
open(R+'film.html','w',encoding='utf-8').write(html)
async def open_(b,n):
    pg=await b.new_page(viewport={'width':1080,'height':1920}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:300])); pg.on('console',lambda m:m.type=='error' and errs.append(m.text[:200]))
    await pg.goto('file://'+R+'film.html'); await pg.evaluate("Promise.all(['400','500','600','700'].map(w=>document.fonts.load(w+' 40px Geist')).concat(['400','500'].map(w=>document.fonts.load(w+' 20px \"Geist Mono\"'))))")
    try: info=await pg.evaluate('([n,t])=>boot(n,t)',[int(n),json.load(open(R+f'voice/{n}.json'))])
    except Exception as e: print('ERR',n,str(e)[:400],flush=True); return None,None
    if errs: print('ERR',n,errs,flush=True)
    return pg,info
async def main():
    mode=sys.argv[1]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--allow-file-access-from-files'])
        for n in sys.argv[2].split(','):
            pg,info=await open_(b,n)
            if not pg: continue
            json.dump(info,open(R+f'mix/{n}-cues.json','w'))
            if mode=='look':   # two moments of every scene: the middle and just before it ends
                T=json.load(open(R+f'voice/{n}.json')); a=0; k=0
                for s in T:
                    for u in ((.5,.93) if len(sys.argv)<4 else [float(x) for x in sys.argv[3].split(',')]): await pg.evaluate('t=>frame(t)',a+s['dur']*u-.04); await pg.screenshot(path=f'{TMP}/r{n}-{k}.jpg',type='jpeg',quality=85); k+=1
                    a+=s['dur']
                print(n,round(info['total'],1),info['scale'],flush=True)
            elif mode=='cover':
                T=json.load(open(R+f'voice/{n}.json')); await pg.evaluate('t=>frame(t)',T[0]['dur']-.3); await pg.screenshot(path=R+f'out/{n}-cover.jpg',type='jpeg',quality=94)
            else:
                N=round(info['total']*FPS); out=R+f'out/{n}-silent.mp4'
                ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','14','-profile:v','high','-level','4.2','-g','60','-bf','2','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r',str(FPS),out+'.tmp.mp4'],stdin=subprocess.PIPE,stderr=subprocess.DEVNULL)
                for i in range(N): await pg.evaluate('t=>frame(t)',i/FPS); ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
                ff.stdin.close(); assert ff.wait()==0; os.rename(out+'.tmp.mp4',out)
                T=json.load(open(R+f'voice/{n}.json')); await pg.evaluate('t=>frame(t)',T[0]['dur']-.3); await pg.screenshot(path=R+f'out/{n}-cover.jpg',type='jpeg',quality=94); print('filmed',n,N,flush=True)
            await pg.close()
        await b.close()
asyncio.run(main())
