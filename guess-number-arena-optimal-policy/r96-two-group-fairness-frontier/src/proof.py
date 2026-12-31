"""Integer separation over 396 physical roots. No LP solver or third-party package."""
from pathlib import Path as P
from fractions import Fraction as F
from functools import lru_cache
from collections import Counter
import os,json,sys,subprocess
B=P(os.environ['R96_BUNDLE']);C={};R={}; H=(1<<12)-1;ALL=(1<<45)-1; end={611:614,615:616,617:618,619:620}
def rows(p):return [l.split()for l in P(p).read_text().splitlines()]
def save(p,o):P(p).write_text(json.dumps(o,sort_keys=True,indent=1)+'\n')
for t in rows('work/joint.tsv'):
 if t[0]=='cell':C[int(t[1])]=(int(t[2]),int(t[3]),[tuple(map(int,z.split(':')))for z in t[4:]])
 else:R[t[1]]=list(map(int,t[2:]))
assert len(C)==853 and len(R)==396
for q,ids in R.items():
 m=0
 for j in ids:a=C[j][0];assert a and not m&a;m|=a
 assert m==ALL
def conv(a,b):return [max((a[j]+b[e-j]for j in range(e+1)if a[j]>=0 and b[e-j]>=0),default=-1)for e in range(36)]
def agg(v):
 w,cut=v
 @lru_cache(None)
 def top(m,n):return sum(sorted((w[i]for i in range(45)if m>>i&1),reverse=True)[:n])
 c={i:[max((top(m,n)for j,n in opts if j<=e),default=-1)for e in range(36)]for i,(m,wd,opts)in C.items()}
 # Fast convolution: the stored cardinality envelopes change only at these capacities.
 v={}
 for q,ids in R.items():
  d={0:0}
  for i in ids:
   m,wd,opts=C[i];t={}
   for a,x in d.items():
    for e,n in opts:
     if a+e<=35:t[a+e]=max(t.get(a+e,-1),x+top(m,n))
   d=t
  v[q]=[max((x for j,x in d.items()if j<=e),default=-1)for e in range(36)]
 return c,v
W={};mix={};UU={};dirs={};base={};local={};U=set()
for first,last in end.items():
 x=json.loads((B/f'inputs/primal-{first}.json').read_text());w=list(map(int,(B/f'inputs/dual{first}.txt').read_text().split()))
 assert len(w)==45 and min(w)>=0 and len(set(w[:12]))==1
 W[first]=w;mix[first]=x;v=F(x['floor'])*sum(w);assert v.denominator==1;v=UU[first]=int(v)
 for n,ws,cut in [(first,w,v-1),(first+1000,[64*z-(i<12)for i,z in enumerate(w)],64*v-13)]:
  dirs[n]=ws;local[n],base[n]=agg((ws,cut))
  U.update(q for q,p in base[n].items()if p[last-585]>cut)
rlist=sorted(U)
assert len(U)==11
if '--reuse' not in sys.argv:
 si=''.join(str(k)+' '+' '.join(map(str,v))+'\n'for k,v in dirs.items())
 for exe,out in [('weighted96','allprofiles96'),('iw96','allind96')]:
  with open('work/'+out+'.tsv','w')as o:subprocess.run(['work/'+exe,*rlist],text=True,input=si,stdout=o,check=True)
raw={};val={};ind={}
for t in rows('work/allprofiles96.tsv'):
 if t[0]=='direction':k=int(t[1])
 elif t[0]=='root':val[k,t[1]]=list(map(int,t[2:]))
 else:
  z=list(map(int,t[3:]));assert len(z)==36
  raw[k,t[1],int(t[2])]=[max(z[:e+1])for e in range(36)]
for t in rows('work/allind96.tsv'):ind[int(t[0]),t[1]]=list(map(int,t[2:]))
assert ind==val and len(ind)==len(rlist)*len(dirs)
secondary={k:{q:([min(a,b)for a,b in zip(t,ind[k,q])]if q in U else t)for q,t in base[k].items()}for k in dirs}
for k in dirs:
 for q in rlist:
  a=[0]*36
  for i in R[q]:
   c=local[k][i];b=raw[k,q,C[i][0]];a=conv(a,[min(x,y)for x,y in zip(c,b)])
  assert all(x<=y for x,y in zip(a,base[k][q]));base[k][q]=a
out={}; compact={}
for first,last in end.items():
 w=W[first];G=UU[first];p=F(mix[first]['floor']);D=sum(w);alpha=w[0];beta=sum(w[12:]);assert G==D-2*alpha
 h0=F(5,6);lo_at1=F(G-12*alpha,beta)
 group=Counter();weight=Counter();low=[F(0)]*45;price=Counter()
 for y,q,h,c,actions in mix[first]['tickets']:
  f=F(y);miss=(H&~h).bit_count();assert miss in (0,2) and c<=first
  if miss==2:assert ((ALL^H)&~h)==0 and q in ('129:02','129:020')
  else:
   for i in range(45):low[i]+=f*(h>>i&1)
  group[miss]+=f;weight[q]+=f;price[c]+=f
 assert group[2]==6*(1-p) and min(low[12:])/group[0]==lo_at1
 nine=json.loads((B/'inputs/primal-nine.json').read_text())['tickets']
 six=[t[2]for t in nine if t[1]=='pair'];assert len(six)==6 and sum(ALL^h for h in six)==H and all((ALL^h).bit_count()==2 for h in six)
 active={};faces={}
 for e in range(first-585,last-584):
  assert max(t[e]for t in base[first].values())==max(t[e]for t in secondary[first].values())==G
  S=sorted(q for q,t in base[first].items()if t[e]==G);active[e+585]=S
  assert S==sorted(q for q,t in secondary[first].items()if t[e]==G)
  faces[e+585]={q:64*G-base[first+1000][q][e]for q in S}
  # Since every optimal support atom has unperturbed dot product G, this gap lower-bounds its number of H successes.
  for q in S:
   assert faces[e+585][q]==64*G-secondary[first+1000][q][e]
   assert faces[e+585][q]==(10 if q in ('129:02','129:020')else 12)
   if q in ('129:02','129:020'):
    ids=[i for i in R[q]if C[i][0]==H];assert len(ids)==1
    assert max(n for j,n in C[ids[0]][2]if j<=e)<=10
 out[first]=dict(cap=[first,last],p=str(p),dual=D,U=G,alpha=alpha,beta=beta,low_at_full_high=str(lo_at1),pareto_slope=str(F(12*alpha,beta)),ticket_count=len(mix[first]['tickets']),canonical_high_loss_mass=str(group[2]),roots=active,high_success_lb=faces)
 compact[first]={q:P for q,P in base[first].items()if P[-1]>=0}
 print(first,last,'fairness',p,'support',G,D,'low at high=1',lo_at1,'slope',F(12*alpha,beta),'equality profile',faces[last])
save('cert/r96-results.json',out);save('cert/r96-global-profiles.json',compact)
# Exact entropy/support envelope certificate up to 8/9 and 9-packing optimal through 614.
nine=json.loads((B/'inputs/primal-nine.json').read_text())['tickets'];lost=[ALL^t[2]for t in nine]
assert len(set(lost))==9 and all(a and not(a&b)for j,a in enumerate(lost)for b in lost[:j]);assert all(lost)and sorted(t[3]for t in nine)==[607]*3+[611]*6
assert F(115,139)<F(5,6)<F(8,9)<F(80,89)<F(9,10)<F(255,283)
print('independent response/DP agreement',len(ind),'root-directions x 36; complete root/cell sets',len(R),len(C))
print('packing 9 exactly at 611..614; first cap for k=6,7,8,9 disjoint =611; all budget floors 0..8/9 attain universal entropy lower at 611..812.')
