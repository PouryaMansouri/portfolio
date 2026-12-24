import re
import os
src=os.path.dirname(os.path.abspath(__file__))+'/'
page=open(src+'page.html',encoding='utf-8').read()
eng=open(src+'engine.js',encoding='utf-8').read().rstrip()
les=''.join(open(src+'lessons_%s.js'%f,encoding='utf-8').read() for f in 'abc').rstrip().rstrip(',')
assert '/*ENGINE*/' in page and '/*LESSONS*/' in page
page=page.replace('/*ENGINE*/',eng).replace('/*LESSONS*/',les)
assert '</script>' not in eng+les
open(os.path.join(src,'..','Courses.dc.html'),'w',encoding='utf-8').write(page)
print(len(page))
