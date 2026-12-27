"""One literal prefix trie on the whole legal population. Remove previously installed cuts before adding the new earlier policies."""
from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);read=lambda p:json.loads(p.read_bytes())
import os
B=Path(os.environ.get('R25','guess-audit-relay5/r25'));A=Path(os.environ.get('R24','guess-audit-relay4/r24'))
def pick(ls,key):
 d={}
 for v in ls:
  if v['signed'][0]<=v['prior']:continue
  k=v[key]
  if k not in d or v['signed'][0]>d[k]['signed'][0]:d[k]=v
 return list(d.values())
U25=read(B/'records/union-early.json');assert U25['globalBracket']==[15464681,21318993] and U25['fixed']==[1200779,1261178]
seven=pick(read(R/'seven-native.json'),'n');new6=pick(read(R/'sibling-native.json'),'j');old6=pick(read(B/'records/six-witnesses.json'),'n');old5=read(A/'records/true-prefix-program-final.json');old4=read(A/'records/actual-four.json');r25four=read(B/'records/partial-actual-four.json');new4=read(R/'active-four.json')
covered=set();T=[];over={}
def insert(ls,b,name):
 cut=set();over[name]=[]
 for x in ls:
  S=set(x['C']);assert len(S)==len(x['C']);assert not(cut&S)
  if S&covered:
   assert S<=covered
   if name=='new4':raise AssertionError('new four-coin edit covered by an earlier candidate')
   if name in ['old4','r25four']:assert x['v']==x['old']
   over[name].append(x.get('i',x.get('id',x.get('j',x.get('n')))));continue
  cut|=S;T.append((x,b,name))
 covered.update(cut)
for ls,b,name in [(seven,7,'seven'),(new6,6,'new6'),(old6,6,'old6'),(old5,5,'old5')]:insert(ls,b,name)
# The four-coin sets are independent sites at the same balance and must never substitute for each other.
for ls,name in [(old4,'old4'),(r25four,'r25four'),(new4,'new4')]:insert(ls,4,name)
class Node:
 def __init__(self):self.act=None;self.ch={};self.end=None
root=Node();nc=1;sets=[]
for i,(z,b,kind) in enumerate(T):
 at=root;M=0;budget=10
 for o,q,c,y in z['transcript']:
  assert at.end is None
  if at.act is None:at.act=(o,q,c)
  assert at.act==(o,q,c);key=tuple(y)
  if key not in at.ch:at.ch[key]=Node();nc+=1
  at=at.ch[key];budget-=1+((M>>len(q))&1);M|=1<<len(q)
 assert at.end is None and not at.act and (budget,M)==(b,z['M']);at.end=i;sets.append(set())
worlds=mass=0
for ell in range(10):
 for d in permutations(D.replace(str(ell),''),ell):
  t=''.join(d);worlds+=1;mass+=weight(t);at=root
  while at is not None and at.act:at=at.ch.get(obs(*at.act,t))
  if at is not None and at.end is not None:sets[at.end].add(t)
assert (worlds,mass)==(986410,3628800)
counts=defaultdict(int);sums=defaultdict(lambda:[0]*4);edits=[];d7=d6=d4=up=0;fixedBy=defaultdict(lambda:[0,0,0,0]);active7=[]
for i,(z,b,kind) in enumerate(T):
 C=sets[i];assert C==set(z['C']);sc=rec(sorted(C),b,z['M'],z['plan']);assert sc==z['signed'];counts[kind]+=1;sums[kind]=[a+c for a,c in zip(sums[kind],sc)]
 if kind in ['seven','new6']: 
  delta=sc[0]-z['prior'];assert delta>0;edits.append([kind,z.get('j',z['n']),z['prior'],sc[0],z['file']]);d7+=delta if b==7 else 0;d6+=delta if b==6 else 0
 if kind=='new4':
  l=z['old'];h=z['upper'];v=sc[0];assert l<=v==z['v']<=h;d4+=v-l;up+=h-z['capAfter'];row=fixedBy[z['j']];row[0]+=1;row[1]+=l;row[2]+=v;row[3]+=h
atlas=read(R/'native-atlas.json');az=read(R/'atlas-joint.json');assert az['entries']==len(atlas) and az['covered']==sum(len(q['C'])for q in atlas)
coarse={q['j']:q for q in read(R/'coarse-four-uppers.json')};actualEdits={(q['j'],tuple(sorted(q['C']))):q for q in new4}
allUpper=[];extraUpper=0;earlier=set(t for e,b,kind in T if b>4 for t in e['C'])
for z in atlas:
 assert not earlier.intersection(z['C']);j=z['j'];marked=actualEdits.get((j,tuple(sorted(z['C']))));old=z['upper'];before=marked['capAfter'] if marked else old
 if j in coarse:
  q=coarse[j];assert q['r19Global']==old;after=min(before,q['upper']);assert after>=(marked['v'] if marked else z['old'])
  if before!=after:allUpper.append([j,z['id'],before,after]);extraUpper+=before-after
up+=extraUpper
prior=read(B/'records/summary.json')
assert len(covered)==sum(len(s)for s in sets)
f=[U25['fixed'][0]+d4,U25['fixed'][1]-up];bounds=[U25['globalBracket'][0]+d7+d6+d4,U25['globalBracket'][1]]
rem=[prior['remaining'][0]-sum(z['exact'] for z in new4),prior['remaining'][1]-len(set(z['j']for z in new4 if z['exact'])),prior['remaining'][2]-d4-up];assert rem[-1]==f[1]-f[0]
out=dict(worlds=worlds,mass=mass,nodes=nc,covered=len(covered),counts=counts,signed=sums,subsumed=over,edits=edits,gains=[d7,d6,d4],coarseUpperExtra=extraUpper,upperOnly=allUpper,fixedUpperDrop=up,fixed=f,globalBracket=bounds,remaining=rem,by4=fixedBy,exact4=sorted(set(e['j']for e in new4 if e['exact'])))
(R/'union26.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('JOINT',bounds,f,rem,[d7,d6,d4],sum(fixedBy[x][0] for x in fixedBy),edits)
