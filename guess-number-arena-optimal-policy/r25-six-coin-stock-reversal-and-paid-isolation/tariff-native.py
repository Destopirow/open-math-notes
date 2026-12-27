"""All six actual b4 histories (not just the canonical role or the neighboring 34-name host)."""
from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0])
H=json.loads((P/'hosts.json').read_bytes());g=next(t for t in H if t['j']==9479)
a=read('cover-9479.json');b=read('freshOne-9479.json');paid=read('paid-9479.json')['r']
defs=[('paid1',paid['plan'],[paid['plan'][0]],45),('fresh1',b['plan'],[b['q']],44),('free2',a['best']['plan'],a['best']['canonical'],46)];X=[]
for e in read('actual-four.json' if (R/'actual-four.json').exists() else 'partial-actual-four.json'):
 if e['j']!=9479:continue
 pi=e['pi'];T=[''.join(pi[int(c)] for c in x) for x in g['C']];assert set(T)==set(e['C'])
 def convert(q):return (q[0],''.join(pi[int(c)] for c in q[1]),q[2])
 for kind,plan,menu,expected in defs:
  palette={convert(q) for q in menu};used=set();stats=[0,0,0,0];metrics=[0,0];assert palette
  def run(S,b,M,p):
   if p is None:
    h=max(weight(T[i]) for i in S);W=sum(weight(T[i]) for i in S);j=min(S,key=lambda i:(-weight(T[i]),T[i]))
    if (b+1)*h>W:
     for i in S:
      r=b if i==j else -1;stats[0]+=r*weight(T[i]);stats[1 if i==j else 2]+=1
    else:
     for i in S:
      c=b;mask=M;t=T[i]
      while c>0:
       z=sorted(palette)[0];assert mask>>len(z[1])&1;obs(*z,t);used.add(z);c=max(0,c-2);metrics[0]+=1
      digits=[h for h in D if obs('Y',h,0,t)==(1,)];before={v:0 for v in digits}
      for u,v in combinations(digits,2):
       if obs('L',u+v,0,t)==(2,):before[v]+=1
       else:before[u]+=1
      assert ''.join(sorted(digits,key=before.get))==t;stats[3]+=1;metrics[1]+=1
    return
   Q,kids=p;q=convert(Q);k=len(q[1]);charge=(M>>k)&1
   assert b>0
   if charge:assert q in palette;used.add(q)
   groups=defaultdict(list)
   for i in S:groups[obs(*q,T[i])].append(i)
   branches={}
   for i,v in kids:
    y=obs(*q,T[i]);assert i in S and y not in branches;branches[y]=v
   for y,Z in groups.items():run(Z,max(0,b-1-charge),M|1<<k,branches.get(y))
  run(list(range(len(T))),4,e['M'],plan);assert used==palette and stats[0]==expected
  X.append(dict(id=e['id'],j=e['j'],pi=pi,history=e['transcript'],kind=kind,palette=sorted(palette),first=convert(plan[0]),signed=stats,burndown=metrics[0],recovered=metrics[1]))
assert len(X)==18
(R/'tariff-native.json').write_text(json.dumps(X,separators=(',',':'))+'\n')
print('NATIVE-36-PORTFOLIOS',len(X),len({e['pi'] for e in X}),[(e['kind'],e['signed']) for e in X[:3]])
