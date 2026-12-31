import json,copy,hashlib,sys
from pathlib import Path as P
sys.path.insert(0,'prior88/src');from play import *
alltrees=[]
for k,q,C,bad,sub in json.loads(P('work/assemblies.json').read_text()):
 alltrees.append((k,q,C,[k,q,[[H[i],v]for i,v in sub]]))
for l in P('work/paid.jsonl').read_text().splitlines():
 k,q,C,tr=l.split(' ',3);alltrees.append((int(k),q,int(C),json.loads(tr)))
low=next(p['tree']for p in json.loads(P('prior88/cert/tickets.json').read_text())if p['mode']=='lexC' and p['Hopen']=='04')
res=[]
for k,q,C,compact in alltrees:
 tr=copy.deepcopy(low);g=next(v for r,v in tr[1]if r==[0,1]);g[:]=decode(H,compact)
 a=walk(G,tr,6,{6,7,8,9});c,n,s=metrics(a);assert(c,n)==(C,374);hs=sum(z.w(t)*a[t][1]for t in H);loss=[t for t,(x,y)in a.items()if y<=0];assert len(loss)==1 and loss[0] in H
 sha=hashlib.sha256(json.dumps(sorted((t,*v)for t,v in a.items()),separators=(',',':')).encode()).hexdigest()
 res.append(dict(branch=f'{k}:{q}',price=C,positives=n,score=s,Hscore=hs,miss=loss[0],outcome_sha256=sha,tree=tr))
 print(k,q,C,n,s,hs,loss[0],sha)
P('work/tickets.json').write_text(json.dumps(res,separators=(',',':'))+'\n');assert len(res)==17
