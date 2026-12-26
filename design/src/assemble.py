# builds the lessons page from its parts. usage: assemble.py [out] [--local]
import json, os, re, subprocess, sys
here=os.path.dirname(os.path.abspath(__file__))+'/'
rd=lambda f: open(here+f,encoding='utf-8').read()
local='--local' in sys.argv; args=[a for a in sys.argv[1:] if not a.startswith('--')]
out=args[0] if args else here+('../project/' if os.path.isdir(here+'../project') else '../')+'Courses.dc.html'
P=[['m-home','m-shop'],['m-buy','m-home'],['m-days','m-home'],['g-laptop','g-home'],['m-done','m-shop'],['w-home','w-login'],['w-predict21','w-saved'],['w-saved','w-home'],['m-home','m-load'],['w-rk3','w-profile'],['m-done','m-buy'],['g-search','g-product'],['w-otp4','w-login'],['m-forged','m-shop'],['g-home','g-product'],['a-alert','m-home']]
P+=[json.loads(rd('picks.json'))[str(i)] for i in range(17,62)]
les=''.join(rd('lessons_%s.js'%f) for f in 'abcdefghi').rstrip().rstrip(',')
used=sorted(set(re.findall(r"'([mgwa]-[a-z0-9]+)'",les))|{'m-home','g-home','w-predict21'}); large=sorted({x for p in P for x in p if isinstance(x,str)})
names=['s-'+u+'.webp' for u in used]+['l-'+u+'.webp' for u in large]+['lesson-%02d.mp3'%i for i in range(1,len(P)+1)]+['lessons-sheet.webp','lessons-sheet-2.webp']
if '--names' in sys.argv: print('\n'.join(names)); sys.exit()
ids=json.loads(rd('assets.json')) if not local else {}
url=lambda n: ('assets/lessons/'+n) if local else '/_blob/'+ids[n]
node=lambda f: json.loads(subprocess.check_output(['node','-e','process.stdout.write(JSON.stringify(require(process.argv[1])))',here+f]))
narr=[[{'s':[[x[0],x[1]] for x in p['s']],'i':[p['i'][0],p['i'][1]]} for p in l] for l in node('narration.js')]
J=lambda o: json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
page=rd('lesson_page.html')
for k,v in {'/*FACES*/':J({n[:-5]:url(n) for n in names if n.endswith('.webp') and not n.startswith('lessons-sheet')}),'/*ENGINE*/':(rd('engine.js').rstrip()+'\n'+rd('sets.js').rstrip()),'/*LESSONS*/':les,'/*FILM*/':rd('film.js').rstrip(),'/*AUDIO*/':J([url('lesson-%02d.mp3'%i) for i in range(1,len(P)+1)]),'/*NARR*/':J(narr),'/*TIME*/':J(json.loads(rd('timing.json'))),'/*QUIZ*/':J(node('quiz.js')),'/*POSTERS*/':J(P),'/*SHEETS*/':J([[url('lessons-sheet.webp'),0,4],[url('lessons-sheet-2.webp'),16,12]])}.items():
    assert page.count(k)==1,k; page=page.replace(k,v)
assert '</script>' not in page.split('data-dc-script')[1].split('\n</script>')[0]
open(out,'w',encoding='utf-8').write(page); print(out,len(page)//1024,'KB',len(names),'files')
