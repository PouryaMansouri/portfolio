# one still per new lesson (17 and later), used by the library cards. usage: sheet.py CHROME OUT.webp
# the first sixteen stills are in lessons-sheet.webp and stay as they are
import asyncio, json, os, subprocess, sys
from playwright.async_api import async_playwright
from PIL import Image
here=os.path.dirname(os.path.abspath(__file__))+'/'; chrome,out=sys.argv[1:3]
JS='''const fs=require('fs'),here=process.argv[1],rd=(f)=>fs.readFileSync(here+f,'utf8');
const src=rd('engine.js')+'\\n'+rd('sets.js')+'\\n'+['a','b','c','d','e','f','g','h','i'].map((f)=>rd('lessons_'+f+'.js')).join('\\n')+'\\n];return {L:this.LESSONS,r:renderScene,src:"const TT=9;const op="+op.toString()+";const parts="+parts.toString()+";const seek="+seek.toString()};';
const self={FACES:{}},dir=here+'../../assets/lessons/';fs.readdirSync(dir).forEach((f)=>{const m=/^s-(.*)\\.webp$/.exec(f);if(m)self.FACES[m[1]]='file://'+dir+f;});
const R=new Function(src).call(self),pick=JSON.parse(rd('picks.json')),g={M:'rgba(253,127,45,.2)',G:'rgba(63,125,246,.24)',W:'rgba(52,84,255,.26)'};
let h='<meta charset=utf8><link href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet"><style>body{margin:0;width:2560px;display:grid;grid-template-columns:repeat(4,640px)}.c{position:relative;height:360px;overflow:hidden;box-sizing:border-box;padding:14px 20px}</style>';
R.L.forEach((l,i)=>{if(i<16)return;const p=pick[i+1];h+='<div class=c data-t="'+p[1]+'" style="background:radial-gradient(420px 260px at 74% 18%,'+g[l.tour]+',transparent 70%),radial-gradient(560px 360px at 50% 44%,#2A1D15 0%,#17100C 60%,#100A07 100%)">'+R.r(l.scene,p[0])+'</div>';});
h+='<script>'+R.src+';document.querySelectorAll(".c").forEach((c)=>seek(parts(c),Number(c.dataset.t)))</script>';fs.writeFileSync('/tmp/lsheet.html',h);'''
subprocess.run(['node','-e',JS,here],check=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=chrome); rows=-(-(len(json.load(open(here+'picks.json'))))//4)
        pg=await b.new_page(viewport={'width':2560,'height':360*rows}); await pg.goto('file:///tmp/lsheet.html'); await pg.wait_for_timeout(1800)
        await pg.screenshot(path='/tmp/ls.png'); await b.close()
asyncio.run(main())
Image.open('/tmp/ls.png').convert('RGB').save(out,quality=80,method=6); print(out,os.path.getsize(out)//1024,'KB')
