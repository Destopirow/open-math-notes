from pathlib import Path
import itertools,json
P=Path(__file__).parent;sites=json.loads((P/'small5-sites.json').read_text())
cl={};out=[];inst=[]
def canon(C):
 best=[None,None]
 def rec(rem,role,bag):
  if not rem:
   if best[0] is None or bag<best[0]:best[:]=[bag,role]
   return
  opts=[]
  for i in rem:
   rr=role;w=''
   for d in C[i]:
    if d not in rr:rr+=d
    w+=str(rr.index(d))
   opts.append((w,i,rr))
  m=min(t[0] for t in opts)
  for w,i,rr in opts:
   if w!=m:continue
   a=(*bag,w)
   if best[0] is None or a<=best[0][:len(a)]:rec([k for k in rem if k!=i],rr,a)
 rec(list(range(len(C))),'',())
 role=best[1]+''.join(d for d in '0123456789' if d not in best[1]);return best[0],role
for i,s in enumerate(sites):
 sec,id,site,M,q,t,_,C=s;k,role=canon(C);j=cl.setdefault(k,len(cl));c=''.join(str(role.index(d)) for d in q);out.append([j,role,c]);inst.append([j,c,t])
(P/'small5-roles.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
p=P/'small5-classes.tsv'
with p.open('w') as f:
 a={j:[] for j in cl.values()}
 for i,(j,q,t) in enumerate(inst):a[j].append([i,q,t])
 for k,j in cl.items():print(j,len(k),*k,len(a[j]),*(v for e in a[j] for v in e),file=f)
print('CLASSES',len(cl),len(out))
