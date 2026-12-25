# puts the silent film and its soundtrack together: mux.py 17 18
import subprocess,sys,json,os
os.chdir(os.path.dirname(os.path.abspath(__file__))); LN=json.load(open('lines.json'))
for n in sys.argv[1:]:
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'out/{n}-silent.mp4','-i',f'mix/{n}.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-ar','48000','-ac','2','-movflags','+faststart','-metadata','title='+LN[n]['scenes'][0]['shown'],'-metadata','artist=Pourya Mansouri',f'out/{n}-{LN[n]["slug"]}.mp4'],check=True); print(n,'ready')
