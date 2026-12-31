from play import *
import hashlib,copy
W=P('generated');W.mkdir(exist_ok=True)
def assert_cmd(p,g):
 if len(p)==1:return
 q=p[0].split();w=len(q[1]);assert q[0] in ['G','Y','L','R'] and q[1].isascii() and q[1].isdigit() and 1<=w<=9
 assert (len(q)==3 and 1<=int(q[2])<w) if q[0]=='G' and w>1 else len(q)==2
 for r,ch in p[1]:assert_cmd(ch,g)
def prune(qtree):return sorted(tuple(g)for g in z.split(qtree,G).values())
assert prune('G 48005 2')==prune('G 4860 2')
g0=z.split(rf,H)[z.lab(rf,H[0])];g1=z.split('R 50462',H)[z.lab('R 50462',H[0])]
assert g0==g1 and len(g0)==45 and sum(map(z.w,g0))==47 and all(a in g0 and b in g0 for a,b in E)
assert [t for t in H]==[r.split()[0] for r in P('work/parent4').read_text().splitlines()[1:]]
pid=[p for p in json.loads(P('prior87/cert/tickets87.json').read_text())if p['cost']==611][0]['tree']
results=[];trees=[];ref={}
for row in P('p75/cert').glob('*.json'):
 p=decode(H,json.loads(row.read_text()));ref[p[0]]=metrics(walk(H,p,5,{4,6,7,8,9}))
assert ref['G 04 1']==(456,129,174)
for mode,A,B in [('cheap',1,0),('lexC',1000,1),('lexS',1,1000)]:
 parts=[x.split()for x in P(mode+'/work/strict.tsv').read_text().splitlines()]
 for l in P(mode+'/work/low.log').read_text().splitlines():
  if not l[0].isdigit():continue
  ks=l.split();assert ks[4]=='in' and ks[6]=='out' and ks[5]==ks[7]==parts[int(ks[0])][5]
 for l in P(mode+'/work/strict.jsonl').read_text().splitlines():
  q,combined,s=l.split(' ',2);tr=decode(H,json.loads(s));hh=walk(H,tr,5,{4,6,7,8,9});dh,n,sv=metrics(hh);assert n==129 and A*dh+B*(690-sv)==int(combined)
  p=copy.deepcopy(pid);s1=next(s for r,s in p[1]if tuple(r)==(0,1));s1[:]=tr
  assert_cmd(p,G);scores=walk(G,p,6,{6,7,8,9});C,N,T=metrics(scores)
  assert (C,N)==(400+dh,375) and all(v>0 for _,v in scores.values()) and len(scores)==375
  d=hashlib.sha256(json.dumps(sorted([t,c,v]for t,(c,v)in scores.items()),separators=(',',':')).encode()).hexdigest()
  print(mode,q,'H',dh,n,sv,'whole',C,N,T,'prefix/terminal',d)
  results.append((mode,q,dh,sv));trees.append(dict(mode=mode,Hopen=q,cost=C,pos=N,Hscore=sv,score=T,outcome_sha256=d,tree=p))
 if mode=='cheap':
  # H required root L261 cannot improve either green04 family: even a hypothetical low paid at charge 2W.
  vals=parts[-3:];assert [int(v[2])for v in vals]==[53,41,35]
  assert 138+sum(min(2*int(v[3]),int(v[5])) for v in vals)==414
assert set(results)=={('cheap','04',413,152),('cheap','040',413,146),('cheap','14',437,144),('cheap','140',437,144),('cheap','261',468,145),('lexC','04',413,163),('lexC','040',413,160),('lexS','04',450,174)}
gate=P('work/gates.tsv').read_text().splitlines();assert [(x.split()[2],x.split()[3])for x in gate if x.startswith('survivor')]==[('130','4860'),('130','48005')]
assert [x for x in gate if x.startswith('Hsurvive')]==['Hsurvive 4 139 25046 47 0','Hsurvive 4 139 50462 87 0']
assert [x for x in gate if x.startswith('Hsummary')]==['Hsummary 4 132 1748 2 1569 nongate lower 87','Hsummary 5 132 170 0 165 nongate lower 133']
(W/'tickets.json').write_text(json.dumps(trees,separators=(',',':'))+'\n')
print('R88 reference H score/cost',sorted(ref.items()))
print('R88 hard45-transfer YES, exact unrestricted 373 through 670, global 375 from 813; gate-first min 813; strict H score 163 at floor, minimum 850 whole to recover 174.')
