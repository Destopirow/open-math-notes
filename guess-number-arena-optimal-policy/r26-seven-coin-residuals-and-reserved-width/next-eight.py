from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0])
zs=json.loads((R/'next-seven.json').read_bytes());prefix={}
for z in zs:
 old=z['history'];assert len(old)==3
 k=json.dumps(old[:-1]);prefix.setdefault(k,dict(h=old[:-1],q=old[-1][:3],C=[],g=defaultdict(list),tracked=[]));row=prefix[k];assert row['q']==old[-1][:3];row['tracked'].append([old[-1][3],z['names'],z['M'],z['priorMass']])
n=W=0
for ell in range(10):
 for ds in permutations(D.replace(str(ell),''),ell):
  t=''.join(ds);n+=1;W+=weight(t)
  for row in prefix.values():
   if all(list(obs(o,q,c,t))==y for o,q,c,y in row['h']):
    y=obs(*row['q'],t);row['g'][y].append(t);row['C'].append(t)
assert (n,W)==(986410,3628800);out=[]
for row in prefix.values():
 M=0;b=10
 for o,q,c,y in row['h']:b-=1+((M>>len(q))&1);M|=1<<len(q)
 assert b==8
 for y,names,m,w in row['tracked']:
  Z=row['g'][tuple(y)];assert len(Z)==names and sum(map(weight,Z))==w and m==M|1<<len(row['q'][1])
 out.append(dict(history=row['h'],M=M,n=len(row['C']),W=sum(map(weight,row['C'])),old=row['q'],tracked=row['tracked'],cells={json.dumps(k,separators=(',',':')):sorted(v) for k,v in row['g'].items()}))
(R/'next-eight.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('NEXT8',[(x['n'],x['W'],x['M'],x['tracked'])for x in out])
