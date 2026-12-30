from board import *
from collections import Counter
from itertools import product
openq='G 02080 2';G={10*x+y:g for (x,y),g in split(openq,range(129)).items()}
def actions():
 for n in (1,2,3):
  for vs in product('0123456789',repeat=n):
   s=''.join(vs)
   for k in ([128]if n==1 else list(range(129,128+n)))+[137,138,139]:yield k,s,command(k,s)
def shape(a,g):return tuple(sorted(tuple(ls)for ls in split(a,g).values()))
def winners(j):
 a=[v.split(' ',8)for v in P(f'work/shape-{j}-1.log').read_text().splitlines()if v.startswith('action ')]
 k=min(int(v[6])for v in a);win={};assert k==(3 if j==0 else 1)
 for v in a:
  if int(v[6])!=k:continue
  assert v[3]=='1'and v[7]=='0';q=v[5];act=command(int(v[4]),q);win[len(q),shape(act,G[j])]=act
 return win
def go():
 win={j:winners(j)for j in(0,10)};mg={j:{}for j in win};allq={}
 for k,q,act in actions():
  for j,x in win.items():
   key=len(q),shape(act,G[j])
   if key in x:mg[j][act]=x[key];allq[act]=[k,q]
 for j in(0,10):print('hard',j,len(mg[j]),sorted(Counter(mg[j].values()).items()))
 print('intersection',set(mg[0])&set(mg[10]));P('work/forced.txt').write_text(''.join(f'{k} {q}\n'for k,q in allq.values()));save('work/menus-middles.json',mg)
if __name__=='__main__':go()
