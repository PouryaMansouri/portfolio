# one sheet of the stills that `film.py look` took: sheet.py out.jpg 17 18
import sys,os
TMP=os.environ.get('TMPDIR','/tmp')
from PIL import Image
for n in sys.argv[2:]:
    a=[Image.open(f'{TMP}/r{n}-{k}.jpg').resize((324,576)) for k in range(12)]; s=Image.new('RGB',(328*6,580*2),'#f0f')
    for i in range(12): s.paste(a[i],(328*(i//2),580*(i%2)))
    s.save(f'{TMP}/sheet-{n}.jpg',quality=88)
if len(sys.argv)>3:
    S=[Image.open(f'{TMP}/sheet-{n}.jpg') for n in sys.argv[2:]]; t=Image.new('RGB',(S[0].width,sum(x.height+8 for x in S))); y=0
    for x in S: t.paste(x,(0,y)); y+=x.height+8
    t.save(sys.argv[1],quality=86)
