"""Literal positive and obstruction checker, independent of C++ cut/RED/LCS tabulation."""
from setup import *
import hashlib
D=d/'cert'
def native(C,b,M,p):
 if p is None:
  W=sum(map(wt,C));g=min(C,key=lambda t:(-wt(t),t));go=(b+1)*wt(g)>W
  return {t:(b if t==g else -1)if go else 0 for t in C}
 k,q,ch=p;cc=grp(C,k,q);lookup={}
 for t,v in ch:
  key=obs(k,q,t);assert t in cc[key] and key not in lookup;lookup[key]=v
 fee=1+(len(q)in M);assert fee<=b
 return {t:r for key,S in cc.items()for t,r in native(S,b-fee,M|{len(q)},lookup.get(key)).items()}
def load(n):return json.load(open(D/n))
book=load('closed.json')
for s in book:
 if s in 'AB':C,p,b,M=state(s,[]);pol=load(s+'.deploy.json')
 else:C,p,b,M=state('B',load(s+'.json')['parent']);pol=load(s+'.closed.json')
 old=native(C,b,M,p);new=native(C,b,M,pol);row=book[s]
 def h(x):return hashlib.sha256(''.join(f'{t} {wt(t)} {x[t]}\n'for t in sorted(C)).encode()).hexdigest()
 assert h(new)==row['ledger'] and h(old)==row['old_ledger'] and sum(wt(t)*new[t]for t in C)==row['native'][0]
 assert [[t,wt(t),old[t],new[t]] for t in sorted(C)if old[t]!=new[t]]==row['changed']
 assert row['native']==evalp(C,b,M,pol)
for t,i in [('B4',4),('B6',6),('B7',7),('B375',None)]:
 ad=[i]if i else [4,0];C,P,b,M=state('B',ad);k,q,ch=P;g=grp(C,k,q);cm={obs(k,q,x):p for x,p in ch}
 old={x:(y, obs(*cm[y][:2],x)if y in cm else None) for y,Z in g.items()for x in Z}
 lines=(d/'inputs'/(t+'.panel')).read_text().splitlines();n,m,l,bb,mask=map(int,lines[0].split());tab={x:int(z)for x,h,z in map(str.split,lines[m+1:])}
 assert set(tab)==set(C) and len(set(zip([tab[x]for x in C],[old[x]for x in C])))==l==len(set(old.values()))
 rep=[]
 for suf in ('.front','.6front')if i else ('.front',):
  rep.extend(tuple(map(int,s.split()))for s in (D/(t+suf)).read_text().splitlines())
 assert sum(z[2]for z in rep)==(8765440 if i else 765440)
 cap={(int(s.split()[1]),s.split()[2])for s in (D/(t+'.cap')).read_text().splitlines()};assert sum(z[6]for z in rep)==len(cap)
 if not i:assert not cap;continue
 yes=[];nos=[]
 for line in (D/(t+'.second')).read_text().splitlines():
  w,mode,A,decision,*rest=line.split();mode=int(mode);w=int(w);assert(mode,A)in cap
  if decision=='NO':nos.append((mode,A));continue
  yes.append((mode,A));hh=grp(C,mode,A);ck={}
  for x in rest:
   v,k2,q2=x.split(':');key=(int(v)//10,int(v)%10);ck[key]=[int(k2),q2]
  assert set(ck)==set(hh)
  for y,S in hh.items():
   k2,q2=ck[y];assert len(q2)not in M|{w} and all(len({old[x]for x in T})==1 for T in grp(S,k2,q2).values())
 assert yes==[(k,q)] and set(yes+nos)==cap
 menu=load('menu.json')[t];active=[y for y,S in g.items()if len({old[x]for x in S})>1]
 assert [10*y[0]+y[1]for y in active]==menu['parts'];weights=[sum(map(wt,g[y]))for y in active];assert weights==menu['w']
 assert sum(int(z.split()[3])for z in (D/(t+'.menu')).read_text().splitlines())==menu['nativeSecondRaw']
 for s0,(k2,q2)in menu['maximal'].items():
  mask=0
  for a,y in enumerate(active):
   if all(len({old[x]for x in T})==1 for T in grp(g[y],k2,q2).values()):mask|=1<<a
  assert mask==int(s0)
 for j,(v,mask,qs)in enumerate(menu['menus'],1):
  assert len(qs)<=j and v==sum(weights[a]for a in range(len(weights))if mask>>a&1)
 if i==4:
  assert {int(s)for s in menu['counts']if int(s).bit_count()>1}=={18432}
  a=[h for j,h in enumerate(weights)if not(18432>>j&1)]+[sum(h for j,h in enumerate(weights)if 18432>>j&1)]
 else:
  assert all(int(k).bit_count()<=1 for k in menu['counts']);a=weights
 assert [sum(sorted(a,reverse=True)[:j]) for j in range(1,len(a)+1)]==[m[0]for m in menu['menus']]
print('literal: 8 signed receipts, 4 native feedback panels, 3 conditional policy menus verified')
