"""Single observable replay and interval receipts. No physical policy is installed on an idealized stock."""
from pathlib import Path
from itertools import permutations
from collections import defaultdict,Counter
from math import factorial
import json,os
P=Path(__file__).resolve().parent;R=P/'records';RR=Path(os.environ.get('R26','guess-audit-relay6/r26'));B=Path(os.environ.get('R25','guess-audit-relay5/r25'));A=Path(os.environ.get('R24','guess-audit-relay4/r24'))
# Import only the authenticated original independent observations and terminal completion protocol.
exec((RR/'independent-native-base.py').read_text().split('class Node:')[0].replace("P=Path(__file__).resolve().parent;R=P/'records'",""))
RR=Path(os.environ.get('R26','guess-audit-relay6/r26'));J=lambda f:json.loads(f.read_bytes());Rs=lambda n:J(RR/'records'/n)
def best(ls,k):
 sel={}
 for z in ls:
  if z['signed'][0]<=z['prior']:continue
  if z[k] not in sel or sel[z[k]]['signed'][0]<z['signed'][0]:sel[z[k]]=z
 return list(sel.values())
def summarize(recfile):return list(map(int,recfile.read_text().splitlines()[-1].split()[1:])) if recfile.exists() else []
# Check R26 physical archive and an explicit record of mutually disjoint currently installed cuts.
old=Rs('union26.json');assert old['globalBracket']==[15464766,21318993]
reg=[('7',best(Rs('seven-native.json'),'n')),('new6',best(Rs('sibling-native.json'),'j')),('old6',best(J(B/'records/six-witnesses.json'),'n')),('5',J(A/'records/true-prefix-program-final.json')),('old4',J(A/'records/actual-four.json')),('r25-4',J(B/'records/partial-actual-four.json')),('r26-4',Rs('active-four.json'))]
seen=set();oldset=[]
for k,ls in reg:
 add=set()
 for z in ls:
  c=set(z['C']);assert not c&add
  if c&seen:assert c<=seen;continue
  add|=c;oldset.append((k,z,c))
 seen|=add
assert len(seen)==old['covered']
parents=Rs('next-eight.json');I=J(R/'eight-incumbent.json');inc={(z['parent'],z['y']):z for z in I['children']};prefix={};selt=[];used=set();ends={};totaldelta=0;rows=[]
for x in parents:
 hist=x['history'];assert len(hist)==2 and x['M']==768
 key=tuple((q[0],q[1],q[2],tuple(q[3]))for q in hist);prefix[tuple(q[3] for q in key)]=x
 C=sorted(sum(x['cells'].values(),[]));n=x['n'];pref=[(o,w,c,list(y)) for o,w,c,y in key];mask=0;b=10
 for _,w,c,_ in pref:b-=1+(mask>>len(w)&1);mask|=1<<len(w)
 assert (b,mask)==(8,768)
 fv=J(R/f'splice-p{n}.json');verified8=rec(C,b,mask,fv['plan']);assert verified8[0]==fv['v']
 prev=sum(inc[n,y]['prior'] for y in x['cells']);hops=[];delta=0
 for y,C0 in x['cells'].items():
  C=sorted(C0);yy=json.loads(y);i=inc[n,y];assert i['history']==hist+[[*x['old'],yy]] and all(list(obs(*x['old'],t))==yy for t in C)
  bn=b-1-((mask>>len(x['old'][1]))&1);M=mask|1<<len(x['old'][1]);assert (bn,M)==(7,i['M']);label=f"s{n}-{len(C)}-{''.join(map(str,yy))}";floor=i['prior'];v=floor;sel=None;records=[];K=set(C)
  for f in [R/('base-'+label+'.json'),R/('splice-'+label+'.json')]+([R/'reserve-seven.json'] if (n,len(C))==(817,133) else []):
   if not f.is_file() or not f.stat().st_size:continue
   q=J(f);assert q['n']==len(C) and q['M']==M;sc=rec(C,bn,M,q['plan']);assert sc[0]==q.get('v',q.get('value'));records.append([f.name,sc])
   if sc[0]>v:v=sc[0];sel=dict(parent=n,y=y,n=len(C),C=C,M=M,transcript=i['history'],prior=floor,plan=q['plan'],signed=sc,source=f.name)
  overlap=[]
  for kind,z,T in oldset:
   if K&T:
    assert T<=K;overlap.append([kind,z.get('id',z.get('i',z.get('j',z.get('n')))),len(T),z['signed'][0]])
  if sel:
   assert not K&used;used|=K;selt.append(sel);delta+=v-floor
  hops.append(dict(y=y,n=len(C),W=sum(map(weight,C)),old=floor,v=v,delta=v-floor,coveredPriorCuts=overlap if sel else [],search=records))
 assert prev+delta>=verified8[0]
 rows.append(dict(n=n,W=x['W'],old=prev,heldNew=prev+delta,delta=delta,otherCandidate=verified8,q=fv['plan'][:2],children=hops));totaldelta+=delta
# Every legal target is fed through real prompts before deciding whether a branch may use the replacement.
nworld=nmass=0;hits=defaultdict(set)
for k in range(10):
 for p in permutations('0123456789'.replace(str(k),''),k):
  t=''.join(p);nworld+=1;nmass+=factorial(9-k);y1=obs('Y','000344568',0,t)
  if y1!=(9,):continue
  y2=obs('G','80655437',4,t);x=prefix.get((y1,y2))
  if x:
   y=obs(*x['old'],t);hits[x['n'],json.dumps(y,separators=(',',':'))].add(t)
assert(nworld,nmass)==(986410,3628800)
for x in parents:
 for y,C in x['cells'].items():assert hits[x['n'],y]==set(C)
assert len(hits)==46 and len(used)==sum(len(q['C'])for q in selt)
reg37=Rs('panels37.json');assert (reg37['namedBit'],reg37['nativeWeight'],reg37['actualCheap'][0],reg37['correctedFront']['ub'][0])==(1<<36,2,100,118)
def save(f,z):(R/f).write_text(json.dumps(z,separators=(',',':'))+'\n')
save('new-seven.json',selt);save('joint.json',dict(worlds=nworld,mass=nmass,routed=sum(map(len,hits.values())),parents=rows,installs=len(selt),changedNames=len(used),gains=totaldelta,globalBracket=[old['globalBracket'][0]+totaldelta,old['globalBracket'][1]],fixed=old['fixed'],remaining=old['remaining'],J5284=[1<<36,2,100,118]))
print('JOINT',totaldelta,len(selt),len(used),[(z['n'],z['delta'],z['heldNew'])for z in rows])
