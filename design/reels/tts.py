# speaks every line of the given reels and works out when each word starts
import sys,json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
import os; os.chdir(os.path.dirname(os.path.abspath(__file__))); os.makedirs('voice',exist_ok=True); M=os.environ.get('KOKORO','.')
D=json.load(open('lines.json')); k=Kokoro(M+'/kokoro-v1.0.onnx',M+'/voices-v1.0.bin')
def trim(x,sr):
    i=np.where(abs(x)>.012)[0]; y=x[max(0,i[0]-int(.02*sr)):i[-1]+int(.08*sr)].copy(); f=int(.01*sr); y[:f]*=np.linspace(0,1,f); y[-f*4:]*=np.linspace(1,0,f*4); return y
def syl(t): return sum(max(1,len(re.findall(r'[aeiouy]+',re.sub(r'e$','',re.sub(r'[^a-z]','',w.lower())))))*.8+len(re.sub(r'[^a-z]','',w.lower()))*.09 for w in t.split())
def times(y,sr,ws):
    h=int(.01*sr); e=np.array([np.sqrt(np.mean(y[i:i+h]**2)) for i in range(0,len(y)-h,h)]); q=e<max(.006,e.max()*.045); gaps=[]; i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if j-i>=6 and i>5 and j<len(q)-8: gaps.append((i*.01,j*.01))
            i=j
        else: i+=1
    cuts=[i+1 for i,w in enumerate(ws[:-1]) if re.search(r'[.,:?]$',w)]; tot=len(y)/sr; cum=np.cumsum([0]+[syl(w) for w in ws]); cum=cum/cum[-1]*tot
    # match pauses to punctuation in order, at the least total distance
    import itertools; best=None
    if cuts and len(gaps)>=len(cuts):
        for c in itertools.combinations(range(len(gaps)),len(cuts)):
            s=sum(abs(gaps[g][0]-cum[p])-(gaps[g][1]-gaps[g][0])*2.5 for g,p in zip(c,cuts))
            if best is None or s<best[0]: best=(s,[gaps[g] for g in c])
    use=best[1] if best else [(cum[c],cum[c]) for c in cuts]; tm=[]; b=0; s=0.
    for c,g in zip(cuts+[len(ws)],use+[(tot,tot)]):
        W=[syl(w) for w in ws[b:c]]; K=np.cumsum([0]+W)/sum(W)*(g[0]-s)+s; tm+=[round(float(v),3) for v in K[:-1]]; b=c; s=g[1]
    return tm,bool(best) or not cuts
for n in sys.argv[1:]:
    T=[]
    for i,sc in enumerate(D[n]['scenes']):
        ws=[t['s'].replace('’',"'") for t in sc['tokens']]; y,sr=k.create(' '.join(ws),voice='bm_fable',speed=.97,lang='en-gb'); y=trim(y,sr); sf.write(f'voice/{n}-{i+1}.wav',y,sr); tm,ok=times(y,sr,ws); L=len(y)/sr
        on=.25 if sc['kind']=='hook' or i==0 else .42 if sc['fade'] else .28; tail=2.0 if sc['kind']=='end' else .62
        dur=round(max(on+L+tail,3.4 if i==0 else 0)*30)/30; T.append({'on':on,'dur':dur,'fade':sc['fade'],'len':round(L,2),'words':[round(on+t,3) for t in tm]})
        if not ok: print('  no pause found',n,i+1,ws)
    json.dump(T,open(f'voice/{n}.json','w')); print(n,'%.1f s'%sum(t['dur'] for t in T),[t['len'] for t in T],flush=True)
