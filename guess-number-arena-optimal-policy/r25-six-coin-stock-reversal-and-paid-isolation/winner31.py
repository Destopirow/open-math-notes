"""All typed width-four aliases of the only surviving native partition."""
from pathlib import Path
P=Path(__file__).resolve().parent
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);from itertools import product
C=(P/'six-31.txt').read_text().splitlines()[1].split()
def partition(q):
 d={};return bytes(d.setdefault(obs(*q,t),len(d)) for t in C)
win=partition(('G','0807',1));aliases=[];cols=0
for w in product(D,repeat=4):
 a=''.join(w)
 for md,cs in [('R',[0]),('L',[0]),('Y',[0]),('G',[1,2,3])]:
  for c in cs:
   q=(md,a,c);cols+=1
   if partition(q)==win:aliases.append(q)
assert cols==60000 and ('G','0807',1) in aliases
data={'width':4,'typed':cols,'aliases':aliases,'namedPartition':list(win),'C':C}
(P/'records/winner31.json').write_text(json.dumps(data,separators=(',',':'))+'\n');print('OPTIMAL-TYPED',len(aliases),aliases[:12])
