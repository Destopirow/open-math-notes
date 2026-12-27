from pathlib import Path
import json
P=Path(__file__).parent; d=lambda n:json.loads((P/n).read_text());O=d('records/five-incumbent.json');A=d('records/five-repairs.json');S=d('small5-sites.json');roles=d('small5-roles.json');D={x[0]:x for f in sorted(P.glob('dp-lane*.jsonl')) for x in map(json.loads,f.read_text().splitlines())};G={int(v[0]):v[2:2+int(v[1])] for v in (l.split() for l in (P/'small5-classes.tsv').read_text().splitlines())}
def physical(plan,role,C):
 if plan is None:return
 t,q,rows=plan;tr=lambda w:''.join(role[int(d)] for d in w);return [t,tr(q),[[tr(C[(s&-s).bit_length()-1]),physical(p,role,C)] for s,p in rows]]
ix={r[0] for r in A['cohort']}; extra=[]
for j,r in D.items():
 for i,l,u in r[-1]:
  assert l==u and O['co'][i][3]<=u
  if l==O['co'][i][3]:continue
  assert r[2]==u and i not in ix;s=S[i];p=physical(r[4],roles[i][1],G[j]);assert [s[5],s[4]]==p[:2];assert all(len(x)==8 for x in s[7]);extra.append([i,j,s[0],s[1],s[2],s[6],s[7],s[3],[s[5],s[4]],O['co'][i][3],r[2],p,[r[2],len(s[7]),0,0]])
assert len(extra)==6 and len(A['cohort'])==160 and len(A['extra'])==21
A['cohort']+=extra
(P/'records/five-final-repairs.json').write_text(json.dumps(A,separators=(',',':'))+'\n')
print('FINAL',len(A['cohort']),len(A['extra']),sum(x[10]-x[9] for x in A['cohort']),sum(x[9]-x[8] for x in A['extra']))
