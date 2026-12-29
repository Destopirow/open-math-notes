from setup import *
def serialize(P):
 if P is None:return None
 k,q,ch=P
 return [k,q,[[str(obs(k,q,t)),serialize(p)] for t,p in ch]]
c,p,b,M=state('B',[]);Y=grp(c,*p[:2])
def walk(C,p,b,M,fam):
 k,q,ch=p;h=grp(C,k,q);z={obs(k,q,t):v for t,v in ch};M1=M|{len(q)};b1=b-1-(len(q) in M);labels={};pending={};pool=[(k,q)]
 for i,(y,T) in enumerate(h.items()):
  P=z.get(y)
  if P:
   a,v,c2=P;hh=grp(T,a,v); z2={obs(a,v,t):v2 for t,v2 in c2}
   if (a,v) not in pool:pool.append((a,v))
   for j,(u,V) in enumerate(hh.items()):
    ad=len(pending); labels.update({t:ad for t in V});pending[ad]=z2.get(u)
  else:
   ad=len(pending);labels.update({t:ad for t in T});pending[ad]=None
 inp=d/'inputs'
 (inp/(fam+'.panel')).write_text(f'{len(C)} {len(pool)} {len(pending)} {b} {sum(1<<w for w in M)}\n'+''.join(f'{a} {v}\n'for a,v in pool)+''.join(f'{t} {wt(t)} {labels[t]}\n'for t in C))
 (inp/(fam+'.cont.json')).write_text(json.dumps(pending,separators=(',',':'))+'\n')
 print(fam,len(C),len(pending),len(pool),pool,evalp(C,b,M,p),flush=True)
for i in (4,6,7):
 y,C=list(Y.items())[i];ch={obs(*p[:2],t):v for t,v in p[2]};v=ch[y];walk(C,v,7,{7,8,9},f'B{i}')
C,p,b,M=state('B',[4,0]);walk(C,p,b,M,'B375')
