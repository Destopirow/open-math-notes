import hashlib
from pathlib import Path
from fractions import Fraction as Q
from collections import Counter
D=Path('cert')
N=[55,66,17,40,44,17,15,22];W=[57,71,20,41,45,20,16,26];V=[192,237,85,149,161,85,69,108]
def paid(g,p):
 n=N[g-12];wm=W[g-12];H=wm-n;C=0;seen=set();val=3*wm+9+H
 for row in (D/p).read_text().splitlines():
  t=row.split();grp,w,red=map(int,t[:3]);assert g==grp and (w,red)not in seen;seen.add((w,red));C=max(C,10)
  if t[3]=='algebraicArity':
   ar=int(t[4]);v=3*wm+(wm if ar>=n else ar-1+min(ar-1,H));C=max(C,ar)
  else:
   at=lambda key:int(t[t.index(key)+1]);ar=at('lowArity');mx=at('maxSingletonOnExceptions');v=3*wm+max(mx,wm if ar>=n else ar-1+min(ar-1,H));assert v==at('paidUpper');C=max(C,ar,at('exceptionArity'))
  val=max(val,v)
 assert seen=={(w,r)for w in (4,7,8,9)for r in (0,1)}
 return val,C
for g in (12,14,15,16,17,18,19):
 f='search12.tight' if g==12 else f'search{g}';rows=[x.split()for x in (D/f).read_text().splitlines()];G=[x for x in rows if x[0]=='G'];assert {int(x[2])for x in G}=={1,2,3,5,6}
 fresh=max(int(x[-1])for x in G);rep=4*W[g-12];rep=paid(g,f'repeat{g}')[0] if g in (12,15,16)else rep
 assert max(fresh,rep)==V[g-12]
 assert any(x[0]=='H'and int(x[5])==V[g-12]and x[6]=='1'for x in rows)
 for x in G: assert int(x[8])==int(x[10])+int(x[12]) and int(x[14])<=int(x[12])
 print('six-coin board',g,N[g-12],W[g-12],'fresh',fresh,'paid upper',rep,'exact',V[g-12])
assert paid(12,'repeat12')[1]<=17
assert sum(V)==1086 and 20974+1086==22060 and 15465861+4==15465865
pair=[paid(g,f'paidpair{g}')[0] for g in (14,17)];assert sum(pair)<149;print('any paid delayed read upper',pair,sum(pair))
H=[(0,149),(6,151),(9,153),(14,157),(24,160)]
def hull(points):
 a=[]
 for x,y in points:
  while len(a)>=2:
   b,c=a[-2:];s=Q(c[1]-b[1],c[0]-b[0]);r=Q(y-c[1],x-c[0])
   if s>r:break
   a.pop()
  a.append((x,y))
 return a
assert hull(H)==[(0,149),(14,157),(24,160)]
assert hull(H+[(40,170)])==[(0,149),(14,157),(40,170)]
print('mixed delayed prices',Q(8,14),Q(3,10),'with advance buy',Q(8,14),Q(13,26))
for F,values in [(47,[189,238,83,149,160,83,67,104]),(31,[189,234,80,149,160,80,65,104])]:
 bounds=[]
 for g in range(12,20):
  z=next(x.split() for x in (D/f'stock{g}').read_text().splitlines() if x.startswith(f'summary {g} {F} '))
  raw,qmax,fresh,bound=map(int,z[3:]);assert bound==max(raw,qmax,fresh)
  assert raw==(189 if g==12 else 234 if g==13 else 149 if g==15 else 160 if g==16 else 4*W[g-12])
  bounds.append(bound)
 assert bounds==values;print('actual alternate stock',F,bounds,'sumUpper',sum(bounds))
ct={}
for l in (D/'coarse.tsv').read_text().splitlines():
 z=l.split();w,k=map(int,z[1:3]);v=list(map(int,z[6:14]));assert int(z[4])+sum(v)==10**w
 s=ct.setdefault(w,[0]*4);s[0]+=int(z[4])+sum(v);s[1]+=v[0];s[2]+=sum(v[1:7]);s[3]+=v[7]
assert ct=={4:[60000,1695,253,1],5:[700000,9061,1390,4],6:[8000000,49915,2081,4]};print('physical coarsenings (total/constant/strict nonconstant/equal):',ct)
assert hashlib.sha256(Path('inputs/A.r69.json').read_bytes()).hexdigest()=='74938167d715854c0c37ab4980cee7128167dbdcedf683d0421ebcb19101bae8'
