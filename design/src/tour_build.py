"""Assemble the three tour pages from tour_page.html, engine.js, kit.js and one tour_*.js each."""
import json, os, re, subprocess
HERE=os.path.dirname(os.path.abspath(__file__))
OUT=os.environ.get('TOUR_OUT', os.path.join(HERE,'..'))
rd=lambda f: open(os.path.join(HERE,f),encoding='utf-8').read()
H2="margin:0; font-size:clamp(32px,3.8vw,52px); line-height:1.05; letter-spacing:-.035em; font-weight:600; text-wrap:balance"
def phone(img,alt):
    return ('<div style="width:min(270px,100%%); box-sizing:border-box; padding:9px; border-radius:44px; background:#0B0705; box-shadow:0 30px 60px rgba(21,17,14,.25)"><img src="%s" alt="%s" loading="lazy" width="692" height="1498" style="display:block; width:100%%; height:auto; border-radius:35px"></div>'%(img,alt))
def shot(img,alt,w,h,extra=''):
    return '<img src="%s" alt="%s" loading="lazy" width="%d" height="%d" style="display:block; width:100%%; height:auto; border-radius:18px; box-shadow:0 1px 2px rgba(21,17,14,.08), 0 20px 48px rgba(21,17,14,.14)%s">'%(img,alt,w,h,extra)
def facts(items):
    return '<div style="margin-top:34px; border-bottom:1px solid var(--line)">'+''.join('<div style="display:flex; flex-wrap:wrap; gap:4px 28px; padding:20px 0; border-top:1px solid var(--line)"><div style="flex:0 0 150px; font-size:26px; font-weight:600; letter-spacing:-.025em; line-height:1.2">%s</div><p style="flex:1 1 260px; margin:0; font-size:17.5px; color:var(--ink2)">%s</p></div>\n'%f for f in items)+'</div>'
def real(h,p,items,pic):
    return '''<div style="display:flex; flex-wrap:wrap; align-items:center; gap:48px 72px">
<div style="flex:1 1 460px; min-width:0"><h2 style="%s">%s</h2><p style="margin:18px 0 0; font-size:20px; color:var(--mute); text-wrap:pretty">%s</p>
%s</div>
<div style="flex:1 1 400px; min-width:0; display:flex; justify-content:center">%s</div>
</div>'''%(H2,h,p,facts(items),pic)
AJ=os.path.join(HERE,'assets.json'); ASSETS=json.load(open(AJ)) if os.path.exists(AJ) else {}
IDS=os.path.join(HERE,'blobs.txt')
ids=dict(l.split() for l in open(IDS)) if os.path.exists(IDS) else {}
GSMP='/_blob/'+ids.get('gsm-mobile','gsm-mobile'); WCP='/_blob/'+ids.get('wc-mobile','wc-mobile')
T={
 'MyIrancell':dict(js='tour_irancell.js',face='face_irancell.js',n=1,height=2720,DOCTITLE='MyIrancell: break it, then fix it',
  H1='Buy a package. Then break the platform.',LEAD='A working model of an app that 7M+ people open every day. Use the phone, cut the signal, unplug the partner, and find out what keeps it standing.',
  FOOT='A teaching model with example numbers and prices, not a map of Irancell\u2019s production system. Select any part of the stage to ask what it does.',
  REAL=real('The real one never gets a quiet night.','MyIrancell is where Irancell customers check a balance, buy a package or pay a bill. This was my part.',[
   ('7M+ a day','People who open the app. I designed the APIs and integrations behind account, billing, usage, packages and partner services.'),
   ('3M+ a day','Financial transactions on the same platform. I defined which steps must answer now and which can finish in the background.'),
   ('About 30','Microservices. I led high-level design and technical planning across them, and set how fast and how available each had to be.'),
   ('On call','I led production diagnosis and release coordination across product, engineering, infrastructure and operations.')],
   shot('/_blob/ba665ecbacddaca7aa7b8a08a472d738','Three phones showing the MyIrancell app: the account screen, the service menu and personalisation',800,512)),
  NEXTHREF='GSM.dc.html',NEXTTEXT='You kept a platform alive. Now rebuild one while it sells.',NEXTCTA='Next: the GSM shop'),
 'GSM':dict(js='tour_gsm.js',face='face_gsm.js',n=2,height=2620,DOCTITLE='GSM: six months to rebuild an open shop',
  H1='Six months. One shop. It never closes.',LEAD='It only knows how to sell phones, and it earns money every day. Pull it apart, one piece at a time, without losing the customers walking in.',
  FOOT='A teaching model. The six months and the tenfold variety are real. The order of the parts, the customers, the errors and the sales are simulated.',
  REAL=real('This is how it really went.','GSM sold mobile phones on a platform that assumed every product was a phone. As Technical Lead I turned it into a marketplace in steps.',[
   ('10\u00d7','Product variety within six months, through incremental refactoring. Gold, fridges and phones now share one shelf.'),
   ('Days','To sign a partner store. It used to be about two months of paperwork.'),
   ('Sprints','Where a single task used to take months. Design reviews, grooming, release checks and risk-based testing closed the gap.'),
   ('Payments','And credit: I designed the integrations behind new sales and financing models.')],
   phone(GSMP,'The gsm.ir home page on a phone, with its bottom navigation bar')),
  NEXTHREF='WorldCup.dc.html',NEXTTEXT='The shop is open. Now give it a match night.',NEXTCTA='Next: World Cup'),
 'WorldCup':dict(js='tour_worldcup.js',face='face_worldcup.js',n=3,height=2720,DOCTITLE='GSM World Cup: play a match night',
  H1='Play the match night. Run it, too.',LEAD='Be the player and the person on call. Let 30,000 people in before kickoff, and keep the score moving when a server dies.',
  FOOT='A teaching model drawn from the project\u2019s code. The match, players, limits and timings are invented; the rules behind them are the ones the game uses.',
  REAL=real('It really was match night, every night.','GSM World Cup was a score-prediction game for the 2026 tournament. I launched the campaign and owned predictions, scoring, missions, check-ins, knockout rules and admin operations.',[
   ('30,000+','New users in one month.'),
   ('498','Commits from 2 June to 25 July 2026, most of them mine, with a small team shipping while the tournament was being played.'),
   ('38','Route modules in one API: 15 for players and 23 for the people running the campaign.'),
   ('4','Parts that deploy on their own: the API, the player app, the admin panel and the landing page.')],
   phone(WCP,'The GSM World Cup landing page on a phone')),
  NEXTHREF='Courses.dc.html',NEXTTEXT='Curious how any of this works? Short lessons take it slower, one idea at a time.',NEXTCTA='Open the lessons'),
}
for name,t in T.items():
    js=os.path.join(HERE,t['js'])
    if not os.path.exists(js): print('skip',name); continue
    page=rd('tour_page.html'); code=rd(t['js'])
    css=''; face=t.get('face')
    if face:
        code_face=rd(face).split("if (typeof module !== 'undefined')")[0].rstrip()
        css=subprocess.check_output(['node','-e','process.stdout.write(require(process.argv[1]).css)',os.path.join(HERE,face)],text=True)
    if '/*CSS' in code:
        a=code.index('/*CSS'); b=code.index('CSS*/'); css+='\n'+code[a+5:b].strip(); code=code[:a]+code[b+5:]
    for k in (1,2,3): page=page.replace('@@ON%d@@'%k,' class="on" aria-current="page"' if k==t['n'] else '')
    eng=rd('engine.js'); eng=eng[:eng.index('    // token: a request, reply or job that travels.')]   # the looping parts are only for the lessons
    page=page.replace('@@CSS@@',css).replace('@@HEIGHT@@',str(t['height']))
    for k,v in t.items():
        if isinstance(v,str) and k not in ('js','face'): page=page.replace('@@%s@@'%k,v)
    page=page.replace('/*ENGINE*/',eng.rstrip()).replace('/*KIT*/',rd('kit.js').rstrip()).replace('/*TOUR*/',(code_face+'\n' if face else '')+code.rstrip())
    for n in re.findall(r'asset:([a-z0-9.-]+)',page): page=page.replace('asset:'+n,('assets/lessons/'+n) if os.environ.get('LOCAL') else '/_blob/'+ASSETS[n])
    assert '@@' not in page,name
    assert page.count('</script>')==2,name
    open(os.path.join(OUT,name+'.dc.html'),'w',encoding='utf-8').write(page); print(name,len(page))
