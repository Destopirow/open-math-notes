# Reuse only the independent literal observation and original-digit signed point replay, not either optimizer.
from pathlib import Path
P=Path(__file__).resolve().parent
s=(P/'verify5.py').read_text();exec(s[:s.index('G=[];signed=')])
by=Counter();tt=[0,0,0,0];T=set();examples=[]
for line in (P/'small5-classes.tsv').read_text().splitlines():
 a=line.split();j,n=map(int,a[:2]);C=a[2:n+2];r=D[j]
 for i,old,upper in r[-1]:
  assert i not in T;T.add(i);S0=S[i];g=replay(S0[7],physical(r[4],RO[i][1],C),5,992);assert g[0]==r[2]
  for k,v in enumerate(g):tt[k]+=v
  by[(g[2]>0,g[3]>0)]+=1
  if g[2] or g[3]:examples.append([i,j,S0[7],physical(r[4],RO[i][1],C),g])
assert len(T)==7870 and tt[0]==713877 and sum(tt[1:])==28510
v={'sites':len(T),'signed':tt,'nonPerfectExamples':examples,'sitesByWrongSafe':[[bool(x),bool(y),z] for (x,y),z in sorted(by.items())]}
(P/'records/five-native-all.json').write_text(json.dumps(v,separators=(',',':'))+'\n');print('ALL-ORIGINAL-FIVE',v)
