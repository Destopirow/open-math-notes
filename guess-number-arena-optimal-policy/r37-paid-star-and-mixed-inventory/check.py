"""Independent Python fixed-policy replay, including wrong abstention accounting."""
from pathlib import Path
import json,math,functools
D=Path(__file__).resolve().parent
load=lambda f:json.loads((D/f).read_text())
@(functools.lru_cache(400000))
def reply(k,q,t):
 assert q.isdigit() and 1<=len(q)<=9 and (k in (137,138,139) or k==128 and len(q)==1 or 128<k<128+len(q))
 if k==137:return sum(c in t for c in q)
 if k==138:
  row=[0]*(1+len(t))
  for a in q:
   nr=[0]
   for j,b in enumerate(t):nr.append(max(nr[-1],row[j+1],row[j]+(a==b)))
   row=nr
  return row[-1]
 if k==139:return tuple(sum(q[i:i+n] in t for i in range(len(q)-n+1)) for n in range(len(q),1,-1))
 tests=[a==b for a,b in zip(q,t)];return sum(tests[:k-128]),sum(tests[k-128:])
def groups(C,k,q):
 out={}
 for t in C:out.setdefault(reply(k,q,t),[]).append(t)
 return out
wt=lambda t:math.factorial(9-len(t))
def replay(C,b,M,p):
 if not p:
  mx=max(map(wt,C));v=(b+1)*mx-sum(map(wt,C))
  return (v,1,len(C)-1,0) if v>0 else (0,0,0,len(C))
 k,q,ch=p;fee=1+int(bool(M&(1<<len(q))));assert b>=fee
 tab={}
 for t,z in ch:
  r=reply(k,q,t);assert t in C and r not in tab;tab[r]=z
 return tuple(map(sum,zip(*(replay(U,b-fee,M|1<<len(q),tab.get(y)) for y,U in groups(C,k,q).items()))))
C=load('up/basis/names-7329.json');U=groups(C,133,'8026523')[1,1];H=groups(groups(U,131,'825264')[0,0],130,'4860')[0,1];B=groups(groups(U,131,'845264')[0,0],129,'48615')[1,2];assert sorted(B)==sorted(x.split()[0] for x in (D/'up/basis/p329.txt').read_text().splitlines())
v=load('records/result.json');assert len(H)==129 and sum(map(wt,H))==138 and len(B)==46 and sum(map(wt,B))==52
for z in v['shell']:assert replay(H,5,976,load(f"plans/h{z['k']}.json"))==tuple(z['signed'])
assert replay(B,5,992,load('plans/p329.json'))==tuple(v['p329']['signed']);assert replay(H,5,976,load('records/star-top.json')['p'])==tuple(v['paidStar']['signed'])
for key,name,S,b,m in [('kept','kept',C,8,768),('alternate','a1259',U,7,896),('installed','installed',C,8,768)]:assert replay(S,b,m,load('plans/'+name+'.json'))==tuple(v[key])
assert [15465631+v['installed'][0]-21903,21318993]==v['global'];print('Independent literal score and counts match:',v['global'],v['installed'])
