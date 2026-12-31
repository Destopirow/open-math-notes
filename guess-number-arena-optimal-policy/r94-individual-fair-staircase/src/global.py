from pathlib import Path as P
from fractions import Fraction as F
from collections import Counter
import json,itertools
rows=lambda p:[s.split()for s in P(p).read_text().splitlines()]
J=lambda p:json.loads(P(p).read_text())
hard=J('p86/cert/frontier.json')['hard'];assert len(hard)==45
allm=(1<<45)-1
import sys
label=sys.argv[1];w=list(map(int,P(sys.argv[2]).read_text().split()));assert len(w)==45 and min(w)>=0
def sub(m):return [i for i in range(45)if m>>i&1]
def top(m,n):return sum(sorted([w[i]for i in sub(m)],reverse=True)[:n])
ss={4095:[],5592009670688:[],8375186288643:[],29592358285895:[],26808992858528:[]}
rank={4095:0,5592009670688:9,8375186288643:9,29592358285895:12,26808992858528:12}
for t in rows('p91/cert/capsupport.tsv'):
 if t[0]=='allowed':ss[int(t[1])].append(int(t[2]))
for m,n in [(5592009670688,'071'),(8375186288643,'357')]:ss[m]=[int(t[0])for t in rows('p91/cert/cap'+n+'.tsv')]
from functools import lru_cache
@lru_cache(None)
def cap(m,n):
 r=top(m,n)
 if m in ss:r=min(r,max([top(m,min(n,rank[m]))]+[top(z,n)for z in ss[m]]))
 return r
cells={};roots={}
for t in rows('work/joint.tsv'):
 if t[0]=='root':roots[t[1]]=list(map(int,t[2:]))
 else:cells[int(t[1])]=(int(t[2]),int(t[3]),[tuple(map(int,z.split(':')))for z in t[4:]])
qclean={t[0]:int(t[3])for t in rows('cert/'+label+'-clean.tsv')if t[0]!='ready'}
extra={int(t[0]):int(t[4]) for t in rows('cert/'+label+'-big.tsv')}
assert len(cells)==853
assert len(extra)==2 and len(qclean)==4
assert set(extra)=={34763729490503,7266908626505}
for q,ii in roots.items():
 assert sum(cells[i][0]for i in ii)==allm
 used=0
 for i in ii:
  mask=cells[i][0];assert not used&mask;used|=mask
 assert used==allm
summ={}
for q,ii in roots.items():
 dp={0:0}
 for i in ii:
  m,width,opts=cells[i];nxt={}
  for e,y in dp.items():
   for j,n in opts:
    if e+j>25:continue
    # G02 (not G020) uses the original 12 true name membership table, only for e<=25.
    s=cap(m,n)if q in ('138:071','138:357','129:02') and (m!=4095 or q=='129:02') else top(m,n)
    if width==3 and m in extra:s=min(s,extra[m])
    nxt[e+j]=max(nxt.get(e+j,-1),y+s)
  dp=nxt
 vals=[max((v for j,v in dp.items()if j<=e),default=-1)for e in range(26)]
 if q in qclean:vals=[min(x,qclean[q])for x in vals]
 summ[q]=vals
for q in sorted(roots,key=lambda q:(-summ[q][-1],q)):
 if summ[q][-1]>=0:print('root',q,'end',summ[q][-1],'profile',*summ[q])
print('first-toll survivors through 620',len(roots),'cap610 feasible',sum(x[-1]>=0 for x in summ.values()))
assert len(roots)==396 and sum(x[-1]>=0 for x in summ.values())==97
for e in (21,22,23,24,25):
 mx=max(x[e]for x in summ.values());print('cap',585+e,'global upper',mx,'/',sum(w),'tight roots',[q for q in roots if summ[q][e]==mx])
if label in ('old','new'):
 assert sum(w)==139 and max(x[-1]for x in summ.values())==115 and {q for q,x in summ.items()if x[-1]==115}=={'129:02','138:071','138:357','138:781'}
if label=='plateau':assert sum(w)==1249 and all(max(x[e]for x in summ.values())==1009 for e in (22,23))
if label=='before':assert sum(w)==23729 and max(x[21]for x in summ.values())==18866 and 18866*1249<1009*23729
