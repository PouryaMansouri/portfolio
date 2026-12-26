import re
import os
HERE=os.path.dirname(os.path.abspath(__file__))
old=open(os.path.join(HERE,'home_parts.html'),encoding='utf-8').read()   # the stack, block field and pointer logic carried over from the earlier page
def cut(a,b,src=old):
    i=src.index(a); j=src.index(b,i); return src[i:j]
# reuse: the CSS block field + portrait card, and the 3D stack with its tabs and text
field=cut('<div class="blkfield"','<div style="position:absolute; inset:0; perspective:1300px; display:grid; place-items:center">')
stack=cut('<div class="dark" style="position:relative; height:540px; perspective:1800px">','</section>',cut('<section id="anatomy"','<section id="tours"'))
stack=stack.rstrip(); assert stack.endswith('</div>'); stack=stack[:-6].rstrip()   # drop the column wrapper's close
stack=re.sub(r'<div style="position:absolute; left:16px; top:8px;[^>]*>Anatomy of a platform[^<]*</div>\n','',stack)
stack=stack.replace('left:50%; top:74%;','left:50%; top:71%;').replace('<div class="dark" style="position:relative; height:540px;','<div class="dark stk" style="position:relative; height:520px;').replace('<button class="press" onClick="{{ t.pick }}"','<button class="press ltab" onClick="{{ t.pick }}"')
stack=stack.replace("font-family:'Geist Mono',monospace; font-size:12px; transition:background .2s ease","border-radius:12px; font-size:13px; font-weight:500; transition:background .2s ease")
stack=stack.replace("font-family:'Geist Mono',monospace; font-size:13px; color:var(--mute)\">{{ cur.learn }}","font-size:15px; color:var(--mute)\">{{ cur.learn }}")
for a_,b_ in [('border-radius:50%; background:radial-gradient(circle, rgba(253,127,45,.3), rgba(253,127,45,0) 66%);','border-radius:50%; pointer-events:none; background:radial-gradient(circle, rgba(253,127,45,.3), rgba(253,127,45,0) 66%);'),
              ('border:1px dashed rgba(253,127,45,.35);','border:1px dashed rgba(253,127,45,.35); pointer-events:none;'),
              ('<div style="display:flex; gap:8px">\n<sc-for list="{{ tabs }}"','<div style="position:relative; z-index:2; display:flex; gap:8px">\n<sc-for list="{{ tabs }}"'),
              ('<span>{{ t.num }}</span><span>{{ t.name }}</span>','<span>{{ t.num }}</span> <span>{{ t.name }}</span>')]:
    assert stack.count(a_)==1,a_; stack=stack.replace(a_,b_)
logic=cut('<script type="text/x-dc"','</body>')

H2="margin:0; font-size:clamp(36px,4.6vw,64px); line-height:1.04; letter-spacing:-.035em; font-weight:600; text-wrap:balance"
LEAD="margin:20px 0 0; font-size:21px; line-height:1.5; color:var(--mute); text-wrap:pretty"
EYE="font-size:15px; font-weight:600; color:var(--acc)"
PILL="display:inline-flex; align-items:center; gap:10px; min-height:52px; padding:0 26px; border-radius:999px; font-weight:600; text-decoration:none"
WRAP="box-sizing:border-box; max-width:1440px; margin:0 auto; padding-left:clamp(20px,4.5vw,72px); padding-right:clamp(20px,4.5vw,72px)"
def head(h2,lead,wide=False):  # title at the left, its sentence at the right end of the same row, so the row is never half empty
    return '<div data-rv style="display:flex; flex-wrap:wrap; align-items:flex-end; gap:14px 28px">\n<h2 style="H2; flex:%s; min-width:0">%s</h2>\n<p style="margin:0 0 6px; flex:%s; min-width:0; font-size:20px; line-height:1.5; color:var(--mute); text-wrap:balance">%s</p>\n</div>'%('1.6 1 560px' if wide else '1 1 400px',h2,'1 1 300px' if wide else '1 1 400px',lead)

PHONE='width:min(236px,100%); box-sizing:border-box; padding:8px; border-radius:40px; background:#0B0705; box-shadow:0 26px 54px rgba(21,17,14,.26)'
WIDE='width:100%; border-radius:14px; overflow:hidden; background:#FFFFFF; box-shadow:0 1px 2px rgba(21,17,14,.08), 0 18px 44px rgba(21,17,14,.16)'
def work(href,img,alt,eye,title,body,stats,play,size,tall=False):
    st=''.join('<div style="flex:1 1 110px; max-width:230px"><div style="font-size:30px; font-weight:600; letter-spacing:-.02em; line-height:1.1">%s</div><div style="margin-top:4px; font-size:15px; color:var(--mute)">%s</div></div>'%s for s in stats)
    return ('''<a class="work" data-rv href="%s" style="display:flex; flex-wrap:wrap%s; align-items:stretch; background:var(--card); border-radius:28px; overflow:hidden; color:inherit; text-decoration:none; box-shadow:0 1px 2px rgba(21,17,14,.04), 0 12px 40px rgba(21,17,14,.06)">
<div style="flex:1 1 380px; box-sizing:border-box; min-width:0; padding:clamp(28px,4vw,56px); display:flex; flex-direction:column; justify-content:center; gap:16px">
<div style="%s">%s</div>
<h3 style="margin:0; font-size:clamp(30px,3.4vw,44px); line-height:1.06; letter-spacing:-.03em; font-weight:600">%s</h3>
<p style="margin:0; font-size:18px; color:var(--ink2)">%s</p>
<div style="display:flex; flex-wrap:wrap; gap:18px 28px; margin-top:8px">%s</div>
<div class="go" style="margin-top:10px; font-weight:600; color:var(--acc)">%s <span aria-hidden="true">→</span></div>
</div>
<div style="flex:1.15 1 400px; box-sizing:border-box; min-width:0; display:grid; place-items:center; padding:clamp(20px,3vw,44px); background:var(--card2)"><div data-par style="%s"><img src="%s" alt="%s" loading="lazy" width="%d" height="%d" style="display:block; width:100%%; height:auto%s"></div></div>
</a>
'''%(href,'',EYE,eye,title,body,st,play,PHONE if tall else WIDE,img,alt,size[0],size[1],'; border-radius:32px' if tall else ''))

def row(period,title,org,body,extra=''):
    return ('''<div data-rv class="xr" style="padding:28px 0; border-top:1px solid var(--line)">
<div style="font-size:16px; color:var(--mute); padding-top:4px; white-space:nowrap">%s</div>
<div style="min-width:0"><h3 style="margin:0; font-size:24px; font-weight:600; letter-spacing:-.015em; line-height:1.2">%s<span style="display:block; margin-top:5px; font-size:18.5px; letter-spacing:-.005em; font-weight:400; color:var(--mute)">%s</span></h3><p style="margin:10px 0 0; max-width:720px; font-size:17.5px; color:var(--ink2); text-wrap:pretty">%s</p></div>
%s
</div>
'''%(period,title,org,body,'<div class="xe">'+extra+'</div>' if extra else ''))
def facts(items):
    return '<div style="display:flex; flex-wrap:wrap; gap:8px">'+''.join('<span style="padding:7px 14px; border-radius:999px; background:var(--card2); font-size:15px; font-weight:500">%s</span>'%i for i in items)+'</div>'
def tourlinks(items):
    return '<div style="display:flex; flex-wrap:wrap; gap:2px 26px; margin-top:8px">'+''.join('<a href="%s" style="display:inline-flex; align-items:center; min-height:44px; font-weight:600; text-decoration:none">%s <span aria-hidden="true" style="margin-left:6px">→</span></a>'%i for i in items)+'</div>'

steps=[("Start from the business need.","Before any design, I sit with business and product until we agree on what the company needs. Engineering then follows commercial priorities, not the other way round."),
("Choose the solution, then draw it.","I weigh the options, build versus buy included, then define the architecture: service interactions, data flows, API contracts and non-functional requirements."),
("Build the team that builds it.","I lead the engineers who deliver it, with the habits I formed as a mentor: hands-on work, code reviews and structured feedback."),
("Refactor, don\u2019t rewrite.","Legacy platforms get modernized in increments. New capabilities launch as standalone services, so the core product never has to be frozen."),
("Deliver on a rhythm.","Design reviews, technical grooming, release-readiness checks and risk-based testing took lead time from months per task to sprint-by-sprint delivery.")]
approach=''.join('''<div data-rv style="flex:1 1 300px; min-width:0; padding:30px; border-radius:22px; background:var(--card); box-shadow:0 1px 2px rgba(21,17,14,.04), 0 8px 28px rgba(21,17,14,.05)"><div style="font-size:15px; font-weight:600; color:var(--acc)">%02d</div><h3 style="text-wrap:balance; margin:14px 0 0; font-size:23px; font-weight:600; letter-spacing:-.015em; line-height:1.18">%s</h3><p style="margin:10px 0 0; font-size:17px; color:var(--ink2)">%s</p></div>
'''%(i+1,t,b) for i,(t,b) in enumerate(steps))

def stat(n,suf,label,acc=False):
    return '<div><div data-count="%s" data-suffix="%s" style="font-size:clamp(40px,4.6vw,60px); font-weight:600; letter-spacing:-.035em; line-height:1; font-variant-numeric:tabular-nums%s">%s%s</div><div style="margin-top:10px; color:var(--mute); font-size:16px">%s</div></div>'%(n,suf,'; color:#FD7F2D' if acc else '',format(int(n),','),suf,label)

page='''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Pourya Mansouri — Technical Lead and Solution Architect</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
html{scroll-behavior:smooth}
body{margin:0;background:#FBFAF8}
.light{--bg:#FBFAF8;--card:#FFFFFF;--card2:#F2EEE9;--ink:#15110E;--ink2:#3D3631;--mute:#6B625B;--line:rgba(21,17,14,.1);--line2:rgba(21,17,14,.24);--grid:rgba(21,17,14,.06);--acc:#B4470B;--acc2:#8E3607}
.dark{--bg:#120B08;--card:#1A110C;--card2:#2A1A12;--ink:#F6EFE4;--ink2:#D9CFC2;--mute:#B3A396;--line:rgba(246,239,228,.14);--line2:rgba(246,239,228,.28);--grid:rgba(246,239,228,.07);--acc:#FD7F2D;--acc2:#FFC08F}
a{color:var(--acc)}a:hover{color:var(--acc2)}
button{font:inherit;color:inherit;cursor:pointer}
:focus-visible{outline:2px solid #FD7F2D;outline-offset:3px}
.press{transition:transform .14s cubic-bezier(.23,1,.32,1), background-color .2s ease, color .2s ease, border-color .2s ease}
.press:active{transform:scale(.97)}
.work{transition:transform .3s cubic-bezier(.23,1,.32,1), box-shadow .3s ease}
.work .go span{display:inline-block;transition:transform .2s cubic-bezier(.23,1,.32,1)}
.nav a{color:var(--ink2);text-decoration:none;padding:12px 0;transition:color .2s ease}
@media (hover:hover) and (pointer:fine){.work:hover{transform:translateY(-4px);box-shadow:0 2px 4px rgba(21,17,14,.05), 0 24px 60px rgba(21,17,14,.1) !important}.work:hover .go span{transform:translateX(4px)}.nav a:hover{color:var(--ink)}}
@media (max-width:560px){.hero .press{padding:0 19px !important;font-size:16px}.fit{scale:.66}.navlinks{display:none !important}}
.xr{display:grid;grid-template-columns:180px minmax(0,1.75fr) minmax(0,1fr);gap:8px 44px}.xe{padding-top:3px}
@media (max-width:1120px){.xr{grid-template-columns:184px minmax(0,1fr)}.xe{grid-column:2;padding-top:6px}}
@media (max-width:700px){.xr{grid-template-columns:minmax(0,1fr)}.xe{grid-column:1}.stk{height:400px !important}.ltab{font-size:11px !important;letter-spacing:-.015em}}
@keyframes drop{from{transform:translateZ(340px);opacity:0}12%{opacity:1}88%{opacity:1}to{transform:translateZ(0);opacity:0}}
.hero__bg{position:absolute;inset:0;pointer-events:none}
.hero__gl{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 1.6s ease}
.hero__gl.is-on{opacity:1}
.hero__scrim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(18,11,8,.88) 0%,rgba(18,11,8,.52) 48%,rgba(18,11,8,.12) 100%)}
.hero:has(.hero__gl.is-on) .blkfield{display:none}
@keyframes wave{from{transform:translateZ(6px)}}
@keyframes floaty{from{translate:0 -8px}to{translate:0 8px}}
@keyframes bob{from{translate:0 -7px}to{translate:0 7px}}
@media (prefers-reduced-motion:no-preference){
.fit{animation:bob 5s ease-in-out infinite alternate}
.blk{animation:wave 3.4s ease-in-out infinite alternate}
.floaty{animation:floaty 6s ease-in-out infinite alternate}
.pkt{animation:drop 3.4s linear infinite}
}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</helmet>
<div class="light" ref="{{ rootRef }}" style="background:var(--bg); color:var(--ink); font-family:'Geist','Helvetica Neue',Arial,sans-serif; font-size:18px; line-height:1.55; -webkit-font-smoothing:antialiased; overflow-x:hidden">

<div class="hero dark" style="position:relative; overflow:hidden; background:#120B08; color:#F6EFE4; min-height:min(100svh, 920px); display:flex; flex-direction:column">
<div class="hero__bg" aria-hidden="true"><canvas class="hero__gl"></canvas><div class="hero__scrim"></div></div>
<header style="position:relative; z-index:1; width:100%; box-sizing:border-box; WRAP; padding-top:16px; padding-bottom:12px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px 28px">
<a href="#top" style="display:flex; align-items:center; gap:10px; min-height:44px; color:var(--ink); text-decoration:none; font-weight:600; font-size:17px"><span aria-hidden="true" style="width:10px; height:10px; border-radius:50%; background:#FD7F2D"></span>Pourya Mansouri</a>
<nav class="nav" aria-label="Sections" style="display:flex; flex-wrap:wrap; align-items:center; gap:4px 30px; font-size:15.5px; font-weight:500">
<span class="navlinks" style="display:flex; flex-wrap:wrap; gap:4px 30px"><a href="#work">Work</a><a href="Courses.dc.html">Lessons</a><a href="#approach">Approach</a><a href="#experience">Experience</a></span>
<a class="press" href="#contact" style="color:#120B08; background:#F6EFE4; padding:0 20px; min-height:44px; display:inline-flex; align-items:center; border-radius:999px; font-weight:600">Contact</a>
</nav>
</header>

<section id="top" onPointerMove="{{ tiltHero }}" onPointerLeave="{{ untiltHero }}" style="position:relative; z-index:1; flex:1 1 auto; width:100%; box-sizing:border-box; WRAP; padding-top:12px; padding-bottom:24px; display:flex; flex-wrap:wrap; align-items:center; gap:28px 56px">
<div style="flex:1 1 430px; min-width:0; display:flex; flex-direction:column; gap:20px">
<div data-h style="font-size:17px; font-weight:500; color:#FFC08F">Technical Lead · Solution Architect</div>
<h1 data-h style="margin:0; font-size:clamp(44px,min(5.8vw,8.9vh),84px); line-height:.99; letter-spacing:-.04em; font-weight:600"><span style="display:block; text-wrap:balance">Rebuild the platform.</span> <span style="display:block; text-wrap:balance">Never stop the business.</span></h1>
<p data-h style="margin:0; max-width:600px; font-size:20.5px; line-height:1.48; color:var(--ink2)">I’m Pourya. I led a platform of about 30 microservices that 7M+ people open every day, and turned a phone-only shop into a multi-category marketplace while it kept selling.</p>
<div data-h style="display:flex; flex-wrap:wrap; gap:12px; margin-top:6px">
<a class="press" href="#work" style="PILL; background:#FD7F2D; color:#120B08">See the work</a>
<a class="press" href="Courses.dc.html" style="PILL; border:1px solid var(--line2); color:var(--ink)">Open the lessons</a>
</div>
</div>

<div style="flex:1 1 400px; min-width:0">
<div style="position:relative; height:clamp(380px, 56vh, 580px)">
FIELD<div data-portrait style="position:absolute; inset:0; perspective:1300px; display:grid; place-items:center">
<div class="floaty" style="height:88%; aspect-ratio:3 / 4; max-width:86%; transform-style:preserve-3d">
<div ref="{{ cardRef }}" style="position:relative; width:100%; height:100%; transform-style:preserve-3d; transform:rotateY(-13deg) rotateX(4deg); will-change:transform">
<img src="/_blob/ec70be342a82616f17d3decd8b39e0c9" alt="Portrait of Pourya Mansouri" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:58% 50%; border-radius:22px; box-shadow:0 44px 90px rgba(0,0,0,.6)">
<div ref="{{ sheenRef }}" aria-hidden="true" style="position:absolute; inset:0; border-radius:22px; background:linear-gradient(115deg, rgba(255,255,255,.34), rgba(255,255,255,0) 46%); opacity:.5; mix-blend-mode:soft-light; pointer-events:none"></div>
</div>
</div>
</div>
</div>
</div>
</section>

<section aria-label="Results" style="position:relative; z-index:1; border-top:1px solid var(--line)">
<div style="WRAP; padding-top:24px; padding-bottom:28px; display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:22px clamp(16px,3vw,40px)">
STATS
</div>
</section>
</div>

<section aria-label="Summary" style="WRAP; padding-top:clamp(60px,6vw,92px)">
<p data-statement style="margin:0; font-size:clamp(28px,3.25vw,48px); line-height:1.18; letter-spacing:-.03em; font-weight:600; text-wrap:balance">I work on software that can’t be switched off: an app millions of people open every day, and a shop that sells every hour. The job is to change it while it runs.</p>
</section>

<section id="work" style="WRAP; padding-top:clamp(60px,6vw,92px)">
HEADWORK
<div style="margin-top:36px; display:flex; flex-direction:column; gap:28px">
WORK
</div>
<div style="margin-top:28px; display:flex; flex-wrap:wrap; gap:28px">
<div data-rv style="flex:1 1 360px; min-width:0; padding:34px; border-radius:24px; background:var(--card2)"><div style="EYE">MTN Irancell</div><h3 style="margin:10px 0 0; font-size:26px; font-weight:600; letter-spacing:-.02em">YelloMart</h3><p style="margin:10px 0 0; font-size:17.5px; color:var(--ink2)">A product-search platform that sends shoppers to merchant sites. About 10 microservices, architected end to end: a merchant product-creation engine, an approval workflow and a staging preview.</p></div>
<div data-rv style="flex:1 1 360px; min-width:0; padding:34px; border-radius:24px; background:var(--card2)"><div style="EYE">GSM Group</div><h3 style="margin:10px 0 0; font-size:26px; font-weight:600; letter-spacing:-.02em">Partner contracting</h3><p style="margin:10px 0 0; font-size:17.5px; color:var(--ink2)">Signing a partner store took about two months of paperwork. It now takes a few clicks and a few days, shipped as a standalone service so the core never froze.</p></div>
</div>
</section>

<section id="learn" onPointerMove="{{ tilt }}" onPointerLeave="{{ untilt }}" style="WRAP; padding-top:clamp(72px,7vw,108px); display:flex; flex-wrap:wrap; align-items:center; gap:40px 64px">
<div data-rv style="flex:1 1 420px; min-width:0">
<h2 style="H2">Every platform is five layers deep.</h2>
<p style="LEAD">MyIrancell, the GSM marketplace and the World Cup game share this shape. Move the pointer to look around it, then pick a layer.</p>
<p style="margin:18px 0 0; max-width:520px; font-size:18px; color:var(--ink2)">Short animated lessons, told by a narrator, open each idea up: how large systems stay up, twenty design patterns, what TOGAF is for, and the choices behind money, data and AI. About a minute each.</p>
<a class="press" href="Courses.dc.html" style="PILL; margin-top:28px; background:var(--ink); color:var(--bg)">Open the 61 lessons</a>
</div>
<div data-rv style="flex:1 1 460px; min-width:0; display:flex; flex-direction:column; gap:18px">
STACK
</div>
</section>

<section id="approach" style="WRAP; padding-top:clamp(72px,7vw,108px)">
HEADAPPROACH
<div style="margin-top:36px; display:flex; flex-wrap:wrap; gap:24px">
APPROACH</div>
</section>

<section id="experience" style="WRAP; padding-top:clamp(72px,7vw,108px)">
HEADEXP
<div style="margin-top:32px; border-bottom:1px solid var(--line)">
ROWS</div>
</section>

<section id="contact" onPointerMove="{{ tiltEnd }}" onPointerLeave="{{ untiltEnd }}" style="margin-top:clamp(72px,7vw,108px); background:var(--card2)">
<div style="WRAP; padding-top:clamp(56px,6vw,88px); padding-bottom:32px">
<div style="display:flex; flex-wrap:wrap; align-items:center; gap:48px 72px">
<figure data-rv style="flex:1 1 400px; min-width:0; margin:0; perspective:1300px">
<img ref="{{ endRef }}" src="/_blob/a73adb7939ff5cf627df2eb50bf65b68" alt="Pourya Mansouri at his desk, with Tehran behind the window" loading="lazy" style="display:block; width:100%; aspect-ratio:1 / 1; object-fit:cover; border-radius:24px; box-shadow:0 36px 70px rgba(21,17,14,.22); transform:rotateY(8deg) rotateX(2deg); will-change:transform">
</figure>
<div data-rv style="flex:1 1 440px; min-width:0">
<h2 style="margin:0; font-size:clamp(38px,5vw,72px); line-height:1; letter-spacing:-.04em; font-weight:600; text-wrap:balance">Have a platform that can’t afford to stop?</h2>
<p style="margin:22px 0 0; max-width:520px; font-size:21px; color:var(--ink2)">Let’s talk about modernizing it while it keeps running.</p>
<div style="margin-top:34px; display:flex; flex-wrap:wrap; gap:12px">
<a class="press" href="mailto:pourya.mansouri@hotmail.com" style="PILL; min-height:56px; background:var(--ink); color:var(--bg)">Email</a>
<a class="press" href="https://www.linkedin.com/in/pouryamansouri/" style="PILL; min-height:56px; border:1px solid var(--line2); color:var(--ink)">LinkedIn <span aria-hidden="true">↗</span></a>
</div>
<p style="margin:22px 0 0; font-size:16px; color:var(--mute)">Tehran, Iran</p>
</div>
</div>
<div style="margin-top:clamp(44px,4.5vw,64px); padding-top:22px; border-top:1px solid var(--line); display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px 24px; font-size:14.5px; color:var(--mute)"><span>© 2026 Pourya Mansouri</span><span>Diagrams are teaching models, not maps of production systems.</span></div>
</div>
</section>

</div>
</x-dc>
'''
works=work('MyIrancell.dc.html','/_blob/ba665ecbacddaca7aa7b8a08a472d738','Three phones showing the MyIrancell app: the account screen, the service menu and personalisation','MTN Irancell · 2023 – 2026','MyIrancell','The app Irancell customers use to check a balance, buy a package or pay a bill. I designed the APIs and integrations behind those journeys, on a platform of about 30 microservices.',[('7M+','people a day'),('3M+','financial transactions a day')],'Play: buy, break, fix',(800,512))
works+=work('GSM.dc.html','/_blob/baecdcc60ae0776130e09edb797a0564','The gsm.ir home page on a phone, with its bottom navigation bar','GSM Group · 2026 – now','GSM marketplace','A sales platform hard-coded for mobile phones became a multi-category marketplace through incremental refactoring, with the shop open the whole time.',[('10×','product variety in six months'),('Days','to sign a partner store, down from about two months')],'Play: rebuild the open shop',(692,1498),True)
works+=work('WorldCup.dc.html','/_blob/62d6fa28fde5590cfafc0ab44f961dfd','The GSM World Cup landing page on a phone','GSM Group · 2026','GSM World Cup','A score-prediction game with sign-in by SMS code, a live leaderboard and match-night traffic. I launched the campaign and owned predictions, scoring, missions, check-ins, knockout rules and admin operations.',[('30,000+','new users in one month')],'Play: run the match night',(692,1498),True)
rows=row('Jan 2026 – Present','Technical Lead','GSM Group','Turned a hard-coded, phone-only sales platform into a multi-category marketplace through incremental refactoring, designed the payment and credit integrations behind new sales and financing models, and moved delivery from months per task to sprint by sprint.',facts(['10× product variety in six months','Partner signing in days, not months','30,000+ new users in the World Cup month'])+tourlinks([('GSM.dc.html','Marketplace tour'),('WorldCup.dc.html','World Cup tour')]))
rows+=row('May 2023 – Jan 2026','Technical Lead · Solution Architect · Backend Engineer','MTN Irancell','Designed the APIs and integrations for account, billing, usage, packages and partner-service journeys, and led high-level design, production diagnosis and release coordination. Architected YelloMart, about 10 microservices, end to end.',facts(['7M+ daily active users','3M+ financial transactions a day','About 30 microservices'])+tourlinks([('MyIrancell.dc.html','MyIrancell tour')]))
rows+=row('Sep 2022 – Mar 2023','Backend Engineer','RAD Holdings','Containerized services with FastAPI, PostgreSQL, MongoDB, Redis and RabbitMQ; helped split a monolith into modules with clear owners.')
rows+=row('May 2022 – Nov 2023','Programming Educator and Mentor','Maktab Sharif','Coached junior Python and Django developers through projects, code reviews and structured feedback.')
rows+=row('Jun 2017 – Sep 2021','Blast Furnace Electrical Engineer','MIDHCO','Led a 16-person technical team for 4+ years in a 24/7 industrial environment.')
rows+=row('2010 – 2014','B.Eng., Electrical and Electronics Engineering','Shahid Bahonar University of Kerman','')
rows=rows.replace('<p style="margin:10px 0 0; max-width:720px; font-size:17.5px; color:var(--ink2); text-wrap:pretty"></p>','')
stats=stat('7','M+','people a day on MyIrancell')+'\n'+stat('3','M+','financial transactions a day')+'\n'+stat('10','×','product variety at GSM in six months',True)+'\n'+stat('30000','+','new users in one month')
for k,v in [('HEADWORK',head('Selected work.','Three systems you can play with. Buy a package and break the platform, rebuild a shop while it sells, or run a match night.')),('HEADAPPROACH',head('From a business need to a platform that runs.','Five habits I bring to every system I lead.',True)),('HEADEXP',head('Experience.','Technical Lead at GSM Group today. Before that, promoted twice in 2.5 years at MTN Irancell, to Technical Lead and Solution Architect.')),('FIELD',field),('STATS',stats),('WORK',works),('STACK',stack),('APPROACH',approach),('ROWS',rows),('H2',H2),('LEAD',LEAD),('EYE',EYE),('PILL',PILL),('WRAP',WRAP)]:
    page=page.replace(k,v)
# ---- logic: keep the pointer followers, add GSAP motion ----
def rep(a,b):
    global logic
    assert logic.count(a)==1,(logic.count(a),a[:60]); logic=logic.replace(a,b)
rep('"height":7340','"height":7930')
rep("    this.endRef = (el) => { this.endImg = el; };","    this.endRef = (el) => { this.endImg = el; };\n    this.rootRef = (el) => { this.root = el; };")
rep("  componentWillUnmount() { cancelAnimationFrame(this.raf); }","""  componentDidMount() {
    const start = (sync) => { try { this.motion(sync); } catch (err) { /* motion is an extra: the page reads fine without it */ } };
    if (window.gsap && window.ScrollTrigger) { start(true); return; }
    const load = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    const base = 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/';
    load(base + 'gsap.min.js').then(() => load(base + 'ScrollTrigger.min.js')).then(() => start(false)).catch(() => {});
  }
  motion(sync) {
    const gsap = window.gsap, ST = window.ScrollTrigger, root = this.root;
    if (!root || this.mm) return;
    gsap.registerPlugin(ST);
    const scrolls = document.documentElement.scrollHeight > window.innerHeight * 1.3;
    this.mm = gsap.matchMedia();
    this.mm.add('(prefers-reduced-motion: no-preference)', () => {
      // hero: one short sequence, only when it can start before the first paint
      if (sync) gsap.timeline({ defaults: { duration: 0.9, ease: 'power3.out' } }).from('[data-h]', { y: 26, autoAlpha: 0, stagger: 0.09 }).from('[data-portrait]', { y: 34, autoAlpha: 0, duration: 1.1 }, 0.15);
      // results count up once
      gsap.utils.toArray('[data-count]').forEach((el, i) => {
        const end = Number(el.getAttribute('data-count')), suf = el.getAttribute('data-suffix') || '', o = { v: 0 };
        gsap.to(o, { v: end, duration: 1.5, delay: 0.35 + i * 0.08, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-US') + suf; } });
      });
      if (!scrolls) return undefined;
      // sections rise in as they enter; anything already on screen is left alone
      const items = gsap.utils.toArray('[data-rv]').filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
      gsap.set(items, { autoAlpha: 0, y: 30 });
      ST.batch(items, { start: 'top 88%', once: true, onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, overwrite: true }) });
      // work pictures drift a few pixels against the page
      gsap.utils.toArray('[data-par]').forEach((img) => gsap.fromTo(img, { y: 14 }, { y: -14, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));
      // the summary sentence fills in word by word with the scroll
      const st = root.querySelector('[data-statement]');
      if (!st) return undefined;
      const text = st.textContent;
      st.setAttribute('aria-label', text);
      st.innerHTML = text.split(' ').map((w) => '<span aria-hidden="true">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>').join(' ');
      gsap.fromTo(st.children, { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: st, start: 'top 82%', end: 'bottom 48%', scrub: 0.4 } });
      return () => { st.textContent = text; st.removeAttribute('aria-label'); };
    }, root);
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); if (this.mm) this.mm.revert(); }""")
rep("fieldRef: this.fieldRef, endRef: this.endRef };","fieldRef: this.fieldRef, endRef: this.endRef, rootRef: this.rootRef };")
open(os.path.join(HERE,'..','Main.dc.html'),'w',encoding='utf-8').write(page+logic+'</body>\n</html>\n')
print(len(page+logic))
