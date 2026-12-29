from setup import *
import hashlib
out=d/'work';jobs={};defs={}
for side in 'BA':
 C,orig,b,M=state(side,[4,1]);old=grp(C,*orig[:2]);phi=str.maketrans('127','712' if side=='A' else '127')
 for line in (out/'anchor5.list').read_text().splitlines():
  k,q,n=line.split();k=int(k);q=q.translate(phi);h=grp(C,k,q)
  if side=='A' and not all(set(s) in [set(x) for x in h.values()] for s in list(old.values())[:3]): continue
  group=[]
  for y,s in h.items():
   if len(s)>64:
    print('BIG',side,k,q,y,len(s));continue
   key='j'+hashlib.sha256(','.join(s).encode()).hexdigest()[:12]
   jobs[key]=s; group.append([list(y),key,len(s),sum(map(wt,s))])
  defs[f'{side}:{k}:{q}']=group
 # stronger-stock independent training on anchor sets for actual incumbent, to compare matching/refund with weak one
 for i,s in enumerate(list(old.values())[:3]):
  key='h'+hashlib.sha256(','.join(s).encode()).hexdigest()[:12]
  jobs[key]=s;defs[f'{side}:anchor{i}']=[[[],key,len(s),sum(map(wt,s))]]
for key,s in jobs.items():
 m=976 if key[0]=='h' else 992
 (out/(key+'.in')).write_text(' '.join(map(str,[key,5,m,0,129,'00',len(s),*s]))+'\n')
json.dump(defs,open(out/'families.json','w'),sort_keys=True)
print(len(jobs),len(defs))
for f,x in defs.items():print(f,[(n,W) for _,key,n,W in x])
