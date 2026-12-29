import numpy as np,json,hashlib
from pathlib import Path
world=[(s,int(h)) for s,h,_ in map(str.split,Path('work/world.txt').open())];P=Path('work/per4.txt').read_text().splitlines();IX={s:i for i,s in enumerate(P)}
E=[];mult=[];word=[]
for f,a,b,p in map(str.split,Path('work/forms4.txt').open()):E.append(list(map(int,f)));mult.append((int(a),int(b)));word.append(p)
E=np.array(E,np.uint8);wr=[];groups={};ix={s:i for i,(s,h) in enumerate(world)};s12=str.maketrans('12','21');inv=[ix[s.translate(s12)] for s,h in world];assert len(inv)==7329
for pa,ii,_ in json.loads(Path('inputs/r51-candidates.json').read_text()):
 tr=dict(zip(pa,'0123'));k=np.array([IX[''.join(tr[d] for d in s if d in tr)] for s,_ in world])
 for j in ii:
  pr=E[j,k];assert pr.min()>0
  ids=[]
  for h in range(1,5):
   m=pr==h;u=min(np.packbits(m).tobytes(),np.packbits(m[inv]).tobytes());ids.append(groups.setdefault(u,len(groups)))
  wr.append([pa,j,word[j].translate(str.maketrans('0123',pa)),ids,*mult[j]])
assert len(wr)==2073 and sum(z[-1]+z[-2] for z in wr)==620701
Path('cells.bin').write_bytes(b''.join(groups.keys()));Path('wr.json').write_text(json.dumps(wr,separators=(',',':')));print('R51 remainder',len(wr),len(groups),'physical rows/canonical cells')
