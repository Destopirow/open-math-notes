from pathlib import Path
import sys,json,collections
sys.path.insert(0,'src');from facts import obs
o=Path('output');res={}
for q in (6345125,7345134):
 names=[(s,int(n))for s,n in (l.split()for l in open('work/s20.in'))];g=collections.defaultdict(list)
 for t,h in names:g[obs(t,7,2,q)].append((t,h))
 raw=json.loads((o/f'7-{q}-2.menu').read_text());rows=[]
 for i,((v,a),x)in enumerate(zip(g.items(),raw)):
  assert x['first']==a[0][0]and x['mass']==sum(h for t,h in a)
  rows.append(dict(bit=i,mask=1<<i,redLength2to7=v,first=x['first'],names=len(a),mass=x['mass'],optimal=max(z[0]for z in x['choices'].values()),widths={k:z[:2]for k,z in x['choices'].items()}))
 res[str(q)]=rows
(o/'answer-ledger.json').write_text(json.dumps(res,indent=2,sort_keys=True)+'\n')
