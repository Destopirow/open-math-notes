import json,math,itertools
from pathlib import Path
S=json.loads(Path('inputs/names.json').read_text());D=set();N=W=0
for k in range(10):
 w=math.factorial(9-k)
 for a in itertools.permutations(''.join(c for c in '0123456789' if c!=str(k)),k):
  N+=1;W+=w;t=''.join(a)
  if all(c in t for c in '034568') and sum(x==y for x,y in zip(t[:4],'8065'))==1 and sum(x==y for x,y in zip(t[4:8],'5437'))==2:D.add(t)
assert len(set(S))==len(S) and D==set(S) and (N,W)==(986410,3628800)
assert sum(len(t)==7 for t in S)==303 and sum(len(t)==9 for t in S)==7026
Path('work/world.txt').write_text(''.join(f'{t} {math.factorial(9-len(t))} 0\n' for t in S))
print('literal prefix 986410 names, mass 10!, selected 7329/7632')
