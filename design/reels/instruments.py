# the filters and the instruments: a pad, a felt piano, a sub, a soft kick, shakers, a tap, a bell
lp=lambda x,f,o=2: sosfilt(butter(o,f,'low',fs=SR,output='sos'),x); hp=lambda x,f,o=2: sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
f=lambda m:440*2**((m-69)/12)
L=np.zeros(N+4*SR); Rr=np.zeros(N+4*SR); send=np.zeros(N+4*SR)
def put(y,at,g,pan=0,s=.0):
    a=int(at*SR); 
    if a>=N: return
    y=y[:len(L)-a]; L[a:a+len(y)]+=y*g*np.sqrt(.5*(1-pan)); Rr[a:a+len(y)]+=y*g*np.sqrt(.5*(1+pan)); send[a:a+len(y)]+=y*g*s
def felt(m,d,v=1):
    n=int((d+1.6)*SR); t=np.arange(n)/SR; y=np.zeros(n); F=f(m)
    for k,a,dc in((1,1,1.5),(2,.42,2.3),(3,.16,3.4),(4,.07,4.6),(5.02,.03,6)): y+=a*np.sin(2*np.pi*F*k*t*(1+.0003*k)+k)*np.exp(-t*dc*(F/260)**.35)
    y*=np.minimum(1,t/.012); y*=np.where(t>d,np.exp(-(t-d)*5),1); th=lp(rng.normal(size=n),420,2)*np.exp(-t*55)*.5; return (y*.5+th*.35)*v
def pad(m,d):
    n=int((d+1.2)*SR); t=np.arange(n)/SR; F=f(m); y=sum(np.sin(2*np.pi*F*(1+q)*k*t+p)*a for q,p in((-.0022,0),(.0019,2.1),(0,4)) for k,a in((1,1),(2,.28),(3,.1))); return lp(y,1500,1)*np.minimum(1,t/.7)*np.where(t>d,np.clip(1-(t-d)/1.2,0,1),1)*.12
def sub(m,d):
    n=int((d+.2)*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*f(m)*t)*np.minimum(1,t/.03)*np.where(t>d,np.clip(1-(t-d)/.2,0,1),np.exp(-t*.5))*.6+.1*np.sin(4*np.pi*f(m)*t)*np.minimum(1,t/.03)*np.exp(-t*2)*np.where(t>d,np.clip(1-(t-d)/.2,0,1),1)
def kick():
    n=int(.32*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*(46*t+34*(1-np.exp(-t*34))/34*1.6))*np.exp(-t*13)*np.minimum(1,t/.002)
def shaker(): n=int(.07*SR); t=np.arange(n)/SR; return hp(rng.normal(size=n),6500)*np.exp(-t*70)*np.minimum(1,t/.006)
def rim(): n=int(.09*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*1720*t)*.5+np.sin(2*np.pi*820*t))*np.exp(-t*75)
def tap(): n=int(.09*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*(1500-5200*t)*t)*np.exp(-t*95)+.35*hp(rng.normal(size=n),3000)*np.exp(-t*220)
def bell(m): n=int(1.1*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(2*np.pi*f(m)*2.01*t)*np.exp(-t*4)+.15*np.sin(2*np.pi*f(m)*3.98*t)*np.exp(-t*9))*np.exp(-t*4.2)*np.minimum(1,t/.004)
def low(): n=int(.5*SR); t=np.arange(n)/SR; y=np.sin(2*np.pi*155*t)+.6*np.sin(2*np.pi*164*t); return lp(y,700)*np.exp(-t*7)*np.minimum(1,t/.006)
