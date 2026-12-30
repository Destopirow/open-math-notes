from board import *
def rows(q,r,p,md,where='work'):
 fn=P(f'{where}/result-{q}-{r}.log');lines=[l.split(maxsplit=6)for l in fn.read_text().splitlines() if l[0].isdigit()]
 s=lines[8*p:8*p+4];s=[(int(x[4]),json.loads(x[6]))for x in s if int(x[3])==md and int(x[4])>=0 and int(x[5])==0]
 return sorted(s,key=lambda z:-z[0])[0]
def maskids(m,g):return [i for j,i in enumerate(g)if m>>j&1]
def signatures(q):
 g=split('L '+q,range(129))[2,];out=[]
 for l in P(f'work/defects-{q}.log').read_text().splitlines():
  if not l.startswith('sig '):continue
  _,s,p,d,k,word,*edges=l.split();a=command(int(k),word);part=split(a,g)
  single=maskids(int(s),g);pair=maskids(int(p),g);assert len(pair)==2 and not int(d)
  assert set(single)==set(h[0]for h in part.values()if len(h)==1)
  byId={};forPair=None
  for e in edges:
   i,k1,w1=e.split(':');i=int(i);q1=command(int(k1),w1);h=part[lab(a,C[i])];assert h[0]==i
   bins=split(q1,h);bad=[v for v in bins.values()if len(v)>1];assert not bad or (len(bad)==1 and bad[0]==pair)
   if bad:assert forPair is None;forPair=i
   byId[i]=[int(k1),w1,[]]
  assert forPair is not None
  for bad in [None,*pair]:
   tr=json.loads(json.dumps(byId));tr={int(i):v for i,v in tr.items()}
   tr[forPair][2].append([C[pair[0]],['pass'] if bad is None else ['guess',C[next(i for i in pair if i!=bad)]]])
   sub=[int(k),word,[[C[i],v]for i,v in sorted(tr.items())]]
   out.append((single,pair,bad,sub))
 return out
def run():
 ret=[]
 for q in ['162','758']:
  gs=split('L '+q,range(129));world=list(range(129))
  for p in [0,1]:
   for si,pa,bad,rr in signatures(q):
    sc=[];t={2:rr}
    for r in [1,3]:val,t[r]=rows(q,r,p,0);sc.append(val)
    tree=compile([138,q,[[C[gs[r,][0]],s]for r,s in sorted(t.items())]],world,5,U)
    v=[trace(tree,i)for i in world];assert (not any(x<0 for x in v)and set(i for i,x in enumerate(v)if x==0)==set(pa))if bad is None else [i for i,x in enumerate(v)if x<=0]==[bad] and v[bad]==-1
    for i in gs[2,]:assert v[i]==(1+int(i in si)-(int(i in pa)if bad is None else 2*int(i==bad)))
    ret.append(dict(q=q,objective=p,bad=bad,pair=pa,premium=si,score=sum(a*b for a,b in zip(w,v)),v=v,tree=tree))
 save('work/tickets84.json',ret)
 print(len(ret),'literal tickets; native and tilted strict branches',[(q,sorted(set(x['score']for x in ret if x['q']==q))) for q in ['162','758']])
if __name__=='__main__':run()
