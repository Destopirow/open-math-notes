from input import *
from collections import Counter
A,_=entry();modes=['native','guaranteed'];boards={};rows=[];stats=Counter()
for mode in modes:
 p=read('inputs/A.'+mode+'.json');vals=deploy(p,A,8,{8,9});print(mode,meas(vals),digest(vals),flush=True)
 def walk(c,p,b,u):
  if len(c)<2:return
  s=sum(wt(t)*vals[t]for t in c);mass=sum(map(wt,c))
  if len(c)<=45 and s < (b-1)*mass and b>=2:
   key=tuple(c),b,sum(1<<(w-1)for w in range(1,10)if w not in u)
   if key not in boards:boards[key]=len(boards)
   rows.append((mode,boards[key],s));stats[mode,b]+=1
  if p is None:return
  k,q,cs=p;m={reply(k,q,t):v for t,v in cs};w=len(q)
  for lab,g in split(c,k,q).items():walk(g,m.get(lab),b-1-(w in u),u|{w})
 walk(A,p,8,{8,9})
 if mode=='native':
  P,C,b,u=follow(p,A,8,{8,9},route);assert len(C)==129 and b==5 and u=={4,6,7,8,9};v=deploy(P,C,b,u)
  Path('work/parent4').write_text('5 23\n'+''.join(f'{t} {v[t]}\n' for t in C))
assert hashlib.sha256(Path('work/parent4').read_bytes()).hexdigest()=='6ec80f5c848d9a7956a2416e96224936ceed15dd7c2ab658e8491a24467250ff'
print('candidate small boards',len(boards),stats)
Path('work/little').write_text(''.join(f'{i} {b} {f} {len(c)} '+ ' '.join(c)+'\n'for (c,b,f),i in boards.items()))
Path('work/targets').write_text(''.join(f'{m} {i} {s}\n'for m,i,s in rows))
