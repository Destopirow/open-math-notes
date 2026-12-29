from tail import *
from witness import split,record,act,ordered,terminal,dump
def alternatives():
 W=defaultdict(list)
 for prefix in ('','deep-','tail-'):
  with open(prefix+'needs.txt') as f,open(prefix+'column.txt') as g,open(prefix+'hall.txt') as h:
   for a,b,c in zip(f,g,h):
    x=a.split();j=int(x[1]);I=tuple(map(int,x[2].split(',')))
    word,cut=b.split()[5].split('.')
    W[j,I].append('G'+cut+'.'+word)
    if c.split()[4]!='-':W[j,I].append('R.'+c.split()[4])
 for a,c in zip(open('tail-needs.txt'),open('extra9972.txt')):
  x=a.split();j=int(x[1]);I=tuple(map(int,x[2].split(',')))
  if c.split()[4]!='-':W[j,I].append('R.'+c.split()[4])
 return W
def solve(B,Z,W,explicit=False,prices=None):
 # Each candidate is a single spelling on all of its actual respondents.
 # During screening, the exact value of cheap continuations can be looked up before reconstructing the tree.
 P=redp();G=redp(['gset']);found={};watch={};cache={}
 for j,z in B.items():
  T=z['T'];r=z['r'];b,d,h=layers(T);l=r[1];baseline=max(l,P.get(j,[0,0])[1],G.get(j,[0,0])[1]);best=baseline;winner=None
  for i,q,old,bill,ks in z['p']:
   if bill<=best:continue
   val=0;up=0;parts=[]
   for k in ks:
    I=z['s'][k];E=tuple(t for t in I if t<h);S=[T[t]for t in I]
    _,cheap,paid,*_=z['v'][k,i]
    mx=min(paid,b*Z.get((j,I),(len(I),))[0]+d*Z.get((j,E),(len(E),))[0])
    if prices:mx=min(mx,prices.get((j,I),mx))
    v,a=terminal(S,3)
    if cheap>v:v,a=cheap,None
    if (j,I) not in cache:
     alts=[act(S,1,u)for u in W[j,I]]
     cache[j,I]=max(alts,default=(0,'zero'),key=lambda x:x[0])
    s,t=cache[j,I]
    if s>v:v,a=s,t
    assert v<=max(cheap,mx),(j,k,v,cheap,mx)
    up+=max(cheap,mx);val+=v;parts.append((k,v,a,cheap,mx))
   if up>baseline:watch[j,i,q]=[val,up,parts]
   if val>best:best,winner=val,(q,i,parts)
  if winner:
   q,i,parts=winner;found[j]=(best,q)
   if explicit:
    A=[];M=split(T,q)
    for k,v,ans,cheap,mx in parts:
     S=[T[t] for t in z['s'][k]]
     R=[list(r)for r,C in M.items()if S==C];assert len(R)==1,(j,k)
     if ans is None:
      pair=[x for x in (1,2,3)if x!=i+1]
      y,ans,_=ordered(S,*pair)
      if y!=v:y,ans,_=ordered(S,*reversed(pair))
      assert y==v,(j,q,S,v,y)
     A.append([R[0],ans])
    assert len(A)==len(M)
    found[j]=dict(j=j,low=l,**record(T,[q,A],4,[1,2,3],best))
 return found,watch
if __name__=='__main__':
 import sys
 B,Z=combined();W=alternatives()
 direct='direct' in sys.argv
 win,watch=solve(B,Z,W,direct)
 if direct:
  Path('fresh.jsonl').write_text(''.join(dump(x) for x in win.values()))
  print('named fresh',len(win))
 else:
  print(len(watch),len(win));print(list(win.items())[:40])
