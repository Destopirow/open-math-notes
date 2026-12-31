from pathlib import Path as P
import hashlib
from itertools import combinations,product
s=P('p92/ROOT-LITERAL.py').read_text().split("data=J('inputs/two.json')")[0].replace("J('cert/full-dag.json')","J('work/dag.json')")
exec(compile(s,'independent-r92-literal','exec'))
W=list(map(int,P('p92/inputs/test-weights.txt').read_text().split()));loss={};expairs=set();allm=(1<<45)-1
for key,(C,idx) in sorted(d['roots'].items()):
 c,m=map(int,key[1:].split('_'));cost,los,terms=simulate(idx);assert cost==c==C and los=={t for i,t in enumerate(hard)if not m>>i&1}
 loss[key]={hard.index(t) for t in los};assert 83*C+sum(W[i]for i in loss[key])==51181
 if c==611:expairs.add(tuple(sorted(loss[key])))
 print(key,'C',c,'positive',375-len(los),'terminal observations',len(terms),'partition SHA',hashlib.sha256(json.dumps(sorted(terms),separators=(',',':')).encode()).hexdigest())
rows={}
for n,x in sorted(J('inputs/endpoints.json').items()):
 sm=F(x['s']);M=Counter();pr=Counter();roots=Counter();rows[n]=set();val=F(0)
 for c,m,p0,z in x['tickets']:
  k=f'Q{c}_{m}';assert k not in rows[n];rows[n].add(k);p=F(p0);assert p>0;pr[c]+=p;val+=p*c
  for i in loss[k]:M[i]+=p
  roots[z[0] if c==585 else 'G02/c1']+=p
 assert sum(pr.values())==1 and max(M.values())==sm and all(M[i]==sm for i in range(45)if W[i]);assert val==(51181-10270*sm)/83
 assert (sm,val,pr[611],len(rows[n]))==({'minmiss':(F(32,195),F(1789,3),F(17,39),39),'maxmiss':(F(440,2619),F(1560533,2619),F(1093,2619),42)})[n]
 print(n,'floor',1-sm,'price',val,'real mean coins',val/400,'p611',pr[611],'support',len(rows[n]),'tight names',sum(M[i]==sm for i in range(45)),'root weights',sorted((q,str(v))for q,v in roots.items()),'loss vector',*[str(M[i])for i in range(45)])
assert len(set.union(*rows.values()))==51 and len(set.intersection(*rows.values()))==30
cheap=sorted(i for i,z in enumerate(W[:12])if z==234);assert len(cheap)==8 and min(W[:12])==234
non=sorted(set(combinations(cheap,2))-expairs);assert len(expairs)==25 and non==[(2,10),(7,11),(10,11)]
print('25 expensive equality missed-pair graph',sorted(expairs),'three nonedges',non)
print('51 unique endpoint policies, 30 shared; 19125 distinct full endpoint-name paths; all costly pairs included:',375*len(loss))
def bank(width):
 partitions=set()
 for ss in map(''.join,product('0123456789',repeat=width)):
  for q in ['Y '+ss,'R '+ss,'L '+ss]+(['G '+ss]if width==1 else [f'G {ss} {j}'for j in range(1,width)]):
   u=defaultdict(int)
   for i,t in enumerate(hard[:12]):u[reply(q,t)]|=1<<i
   partitions.add(tuple(sorted(u.values())))
 return partitions
banks={w:bank(w)for w in (1,2,3)}
for q in ['G 02 1','G 020 1']:
 rr=reply(q,hard[0]);assert {t for t in hard if reply(q,t)==rr}==set(hard[:12])
 left=sorted({1,2,3}-{len(q.split()[1])});hist=[]
 for w in left:
  a,b=banks[w],banks[sum(left)-w];hist.append(max(sum(max(sum(bool(m&g)for g in P)for P in b)for m in part)for part in a))
 print(q,'fresh widths',left,'two-fresh relaxed maxima by order',hist);assert max(hist)<=8
