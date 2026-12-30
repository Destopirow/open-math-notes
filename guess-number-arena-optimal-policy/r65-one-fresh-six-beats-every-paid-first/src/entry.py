import json,math,collections
from pathlib import Path
from rules import *
D0=Path(__file__).resolve().parents[1]
def div(C,k,w):
 d={}
 for t in C:d.setdefault(obs(k,w,t),[]).append(t)
 return d
def roots():
 old=json.loads((D0/'inputs/A.r64.json').read_text());C=sorted(div(names(),132,'80655437')[1,2]);Q=old[:2];assert Q==[133,'8016513']
 T=sorted(div(C,*Q)[3,1]);assert len(T)==276 and sum(map(wt,T))==296;return C,T,old
if __name__=='__main__':
 C,T,P=roots();(D0/'work/A10').write_text('\n'.join(T)+'\n')
 Q=next(p for r,p in P[2] if r in T)
 print('position counts', [collections.Counter(t[i] if i<len(t) else '_' for t in T)for i in range(9)])
 for v,s in sorted(div(T,*Q[:2]).items()):
  q=next((p for r,p in Q[2]if r in s),None); print(v,len(s),sum(map(wt,s)),(q or [None,None])[:2],evalp(s,6,{4,7,8,9},q))
 a=set()
 def trav(p):
  if p:
   k,w,ch=p;a.add((k,w))
   for _,q in ch:trav(q)
 trav(P);(D0/'work/seeds').write_text(''.join(f'{k} {w}\n' for k,w in sorted(a)))
