# one soundtrack per reel: the voice, a quiet piano bed in its own key, and small sounds on the moments the picture marks
import sys,json,re,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt,fftconvolve
import os; os.chdir(os.path.dirname(os.path.abspath(__file__))); SR=48000; rng=np.random.default_rng(7)
body=open('instruments.py').read(); L=Rr=send=None; N=1; exec(body)
PROG=[([[58,63,67],[58,62,65],[60,63,67],[60,63,68]],[39,34,36,32]),([[60,63,67],[60,63,68],[58,63,67],[58,62,65]],[36,32,39,34]),([[60,63,68],[58,63,67],[58,62,65],[60,63,67]],[32,39,34,36]),([[58,63,67],[60,63,68],[60,63,67],[58,62,65]],[39,32,36,34])]
KEY=[0,2,-2,3,-3,1,-1,4]
for n in sys.argv[1:]:
    T=json.load(open(f'voice/{n}.json')); C=json.load(open(f'mix/{n}-cues.json'))['cues']; q0=int(n); at=np.cumsum([0]+[t['dur'] for t in T]); END=float(at[-1]); N=int(round(END*SR)); rng=np.random.default_rng(q0)
    exec(body)
    voice=np.zeros(N+SR)
    for k,t in enumerate(T):
        y,sr=sf.read(f'voice/{n}-{k+1}.wav'); y=resample_poly(y,SR//sr,1); y=y/np.sqrt(np.mean(y[abs(y)>.02]**2))*.12; a=int((at[k]+t['on'])*SR); voice[a:a+len(y)]+=y
    voice=hp(voice,75); env=np.sqrt(lp(voice**2,12,1).clip(1e-9)); g=np.where(env>.1,(env/.1)**-.45,1); voice=voice*lp(g,30,1); voice=voice+.12*hp(voice,3500,1)
    CH,RT=PROG[q0%4]; tr=KEY[q0%8]; nb=round(END/2.32); bar=END/nb; e=bar/16; L_=len(T)
    for b in range(nb):
        s=b*bar; k=int(np.searchsorted(at,s+bar*.5,'right')-1); last=b>=nb-2; c=[39 and x for x in ([58,63,67] if b==nb-1 else [60,63,68] if b==nb-2 else CH[b%4])]; r=39 if b==nb-1 else 32 if b==nb-2 else RT[b%4]; c=[x+tr for x in c]; r+=tr; r=r+12 if r<33 else r; calm=k in(0,L_-1); hold=last
        for q,m in enumerate(c):
            put(pad(m,bar),s,.34,(-.45,.0,.45)[q],.35); put(felt(m,bar*.85 if hold else bar*.42),s+q*.011,.30,(-.25,.05,.28)[q],.5)
            if not hold: put(felt(m,bar*.32,.62),s+8*e+q*.009,.30,(-.25,.05,.28)[q],.5)
        put(sub(r,bar*.42 if not hold else bar*.9),s,.30)
        if not hold: put(sub(r,bar*.22),s+10*e,.2)
        if k<L_-1:
            put(kick(),s,.42); put(kick(),s+8*e,.30)
            if not calm:
                for q in(2,6,10,14): put(shaker(),s+q*e,.09 if q%4 else .06,.3)
            if k>=3: put(rim(),s+4*e,.05,-.3,.6); put(rim(),s+12*e,.05,-.3,.6)
    music=(L.copy(),Rr.copy()); ms=send.copy(); L[:]=0; Rr[:]=0; send[:]=0
    # sounds: a tap for a request, a bell for good news, a low tone for bad news; never two within a fifth of a second
    lastt={}
    for t,kind in sorted(C):
        w={'tap':'tap','go':'go','back':'back','win':'win','bad':'bad','no':'bad','end':'end'}.get(kind)
        if not w or t<0 or t-lastt.get(w,-9)<(.22 if w in('go','tap') else .5) or (w in('win','bad') and t-lastt.get('big',-9)<.35): continue
        lastt[w]=t; pan=((t*7.3)%1-.5)*.6
        if w=='tap': put(tap(),t,.30,pan,.15)
        elif w=='go': put(tap(),t,.10,pan,.2)
        elif w=='back': put(bell(70+tr),t,.05,pan,.8)
        elif w=='win': put(bell(75+tr),t,.10,pan,.9); put(bell(79+tr),t+.1,.07,-pan,.9); lastt['big']=t
        elif w=='bad': put(low(),t,.17,pan,.4); lastt['big']=t
        else: put(bell(75+tr),t,.08,0,.9)
    m=int(1.7*SR); tt=np.arange(m)/SR; ir=[lp(hp(rng.normal(size=m),250),5200,1)*np.exp(-tt*4.1) for _ in range(2)]; ir=[x/np.sqrt((x**2).sum()) for x in ir]; wet=[fftconvolve(ms+send,x)[:N] for x in ir]
    duck=1-.42*np.clip(lp((abs(voice)>.012).astype(float),3,1)*1.6,0,1)[:N]
    o=np.stack([voice[:N]*.98+(music[q][:N]*.55+wet[q]*.22)*duck+(L if q==0 else Rr)[:N] for q in(0,1)],1); fd=int(1.3*SR); o[-fd:]*=np.linspace(1,0,fd)[:,None]**1.3; o[:240]*=np.linspace(0,1,240)[:,None]; o*=.8/abs(o).max()
    raw=f'mix/{n}-raw.wav'; sf.write(raw,o,SR,subtype='FLOAT')
    p=subprocess.run(f'ffmpeg -nostats -hide_banner -i {raw} -af loudnorm=I=-14:TP=-1.2:LRA=9:print_format=json -f null -',shell=True,capture_output=True,text=True).stderr; j=json.loads(p[p.rindex('{'):p.rindex('}')+1]); gain=-14.3-float(j['input_i'])
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',raw,'-af',f'volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.72:attack=4:release=60:level=false,aresample=48000','-c:a','pcm_s24le',f'mix/{n}.wav'],check=True)
    r_=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9); mk=abs(voice[:N])>.02; print(n,'%.2f s'%(N/SR),'voice over music %.1f dB'%(r_(voice[:N][mk])-r_((music[0][:N]*.55*duck)[mk])),'gain %.1f'%gain,flush=True)
