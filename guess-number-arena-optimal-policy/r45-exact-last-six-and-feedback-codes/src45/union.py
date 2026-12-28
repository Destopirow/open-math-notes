"""Named three-limb union bounds on arbitrary response cuts, with width seven spent (not fresh)."""
from pathlib import Path
import subprocess as S,sys,collections
sys.path.insert(0,'src');from facts import obs
W=Path('work')
for q in [6345125,7345134]:
 groups=collections.defaultdict(list)
 for i,l in enumerate(open('work/s20.in')):groups[obs(l.split()[0],7,2,q)].append(i)
 groups=list(groups.values());d=[]
 for m in range(1,1<<len(groups)):
  ix=[a for j,g in enumerate(groups)if m>>j&1 for a in g]
  if len(ix)>=20 and 2<=m.bit_count()<=4:d.append((len(ix),m,ix))
 inp=W/f'unions{q}.in';inp.write_text(''.join(' '.join(map(str,[m]+[sum(1<<(j%64)for j in ix if j//64==k)for k in range(3)]))+'\n' for n,m,ix in sorted(d,key=lambda row:(row[1]!=10,row[1].bit_count(),row[1]))))
 with open('work/s20.in','rb')as i,open(f'output/unions{q}.txt','wb')as o,open(f'output/unions{q}.log','wb')as e:S.run(['work/unionupper','work/rank20.txt','20','0',str(inp)],stdin=i,stdout=o,stderr=e,check=True)
