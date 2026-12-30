"""Literal signed interpreter, independent of the C++ state masks and profile DP."""
import sys
from entry import *
GIX=[(2,1),(1,2),(0,2),(1,0),(2,0),(2,2),(3,1),(1,3),(2,3),(3,0),(3,2),(0,1),(1,1)]
V=[131,119,56,90,79,83,52,20,20,20,20,171,212]
def checks():
 C,T=entry();groups=split(T,131,'841457');assert set(groups)==set(GIX)
 inc=read('inputs/A.r64.json');A=read('inputs/A.new.json');P=read('inputs/parent.new.json')
 assert A[:2]==[133,'8016513'] and P[:2]==[131,'841457']and[(t,p)for t,p in A[2]if t in T]==[(next(t for t,p in A[2]if t in T),P)]
 B=read('cert/trees.json');choices=read('cert/choices.json');opt=[{}for _ in GIX]
 for i,row in enumerate(B):
  Z=groups[GIX[i]]
  for v,p in row:
   k,q,_=p;tab=deploy(p,Z,6,{6,7,8,9});assert meas(tab)[0]==v;assert (k,q)not in opt[i];opt[i][k,q]=p
  if i<7:
   g={tuple([int(a),q])for tag,a,q,u in (l.split()for l in(D/f'work/proof{i}').read_text().splitlines()if l.startswith('possible '))if int(u)==V[i]}
   assert g and all(meas(deploy(opt[i][key],Z,6,{6,7,8,9}))[0]==V[i]for key in g)
  assert 5*V[i]//6<=V[i]-min(4 if i>=7 else 5,V[i])
 for i,r,k,q in [(11,0,139,'58340'),(12,1,130,'4047')]:
  p=next(p for t,p in P[2]if t in groups[GIX[i]]);assert p[:2]==[k,q];opt[i][k,q]=p
  assert(D/f'inputs/aliases{r}').read_text()==f'{k} {q}\ntotal 1\n'
  assert f'possible {r} {k} {q} {V[i]}'in(D/f'inputs/proof{r}').read_text()
 # Validate singleton-mass histogram, mode, representative maxima, raw counts independently.
 caps=[]
 for i in range(6):
  Z=groups[GIX[i]];mh=sum(wt(t)-1 for t in Z);W=sum(map(wt,Z));vals=[]
  for d in [0,1]:
   seen=set();top=0
   for l in (D/f'work/traces{i}{d}').read_text().splitlines():
    a=l.split();g,w,cut,raw,x=map(int,[a[1],a[3],a[6],a[10],a[12]]);q=a[14];hist=dict(map(lambda x:map(int,x.split(':')),a[16:]));assert max(hist)==x and sum(hist.values())==raw==10**w
    assert g==i and len(q)==w and (w,cut)not in seen and a[4]==('RED' if d else 'GREEN')
    z=split(Z,139 if d else 128+cut,q);assert x==sum(wt(R[0]) for R in z.values()if len(R)==1)
    top=max(top,x);seen.add((w,cut))
   assert seen=={(w,c)for w in range(6,10)for c in ([0]if d else range(1,w))}
   vals.append(top)
  assert len(Z)>10;cap=3*W+max(9+mh,*vals);assert cap<=V[i]-5;caps.append([i,vals,9+mh,cap])
 assert 4*sum(map(wt,groups[GIX[6]]))==V[6]-4
 assert all(4*sum(map(wt,groups[GIX[i]]))==V[i]-4 for i in range(7,11))
 print('paid',caps)
 out={};signed={}
 def log(tag,w,z):
  assert len(w)==7329 and len(z)==276 and all(w[t]==z[t]for t in T)
  signed[tag]=w
  out[tag]={'whole':[meas(w),digest(w)],'parent':[meas(z),digest(z)],'arms':[meas({t:z[t]for t in groups[h]})[0]for h in GIX]}
 for tag,a in [('installed',inc),('R66',A)]:
  x=next(p for t,p in a[2]if t in T);log(tag,deploy(a,C,8,{8,9}),deploy(x,T,7,{7,8,9}))
 assert out['installed']['whole'][0]==[22051,7319,3,7] and out['R66']['whole'][0]==[22047,7319,3,7] and out['R66']['arms']==V
 dps=read('work/cover.json')
 for b in range(6,14):
  c=[tuple(a)for a in choices[str(b)]]+[(139,'58340'),(130,'4047')];assert len(set(c))==b
  p=P[:2]+[[[t,opt[i][c[i]]]for t,_ in P[2]for i in [GIX.index(reply(*P[:2],t))]]];a=A[:2]+[[[t,p if t in T else z]for t,z in A[2]]]
  log(str(b),deploy(a,C,8,{8,9}),deploy(p,T,7,{7,8,9}));r=out[str(b)]
  assert r['parent'][0][0]==sum(V)-dps[str(b)][0]==[1054,1059,1063,1065,1067,1069,1071,1073][b-6] and r['whole'][0][0]==20974+r['parent'][0][0]
  assert all(signed[str(b)][t]==signed['R66'][t]for t in C if t not in T)
 # A genuinely different earlier question; seed only, not another optimum.
 nq=read('inputs/next.parent.json');assert nq[:2]==[131,'842452'];a=A[:2]+[[[t,nq if t in T else z]for t,z in A[2]]]
 wz=deploy(a,C,8,{8,9});pz=deploy(nq,T,7,{7,8,9});log('G842452',wz,pz)
 out['G842452']['own_replies']=[[list(k),len(R),sum(map(wt,R)),sum(wt(t)*pz[t]for t in R)]for k,R in sorted(split(T,*nq[:2]).items())];assert meas(pz)==[1066,276,0,0] and meas(wz)==[22040,7319,3,7] and len(out['G842452']['own_replies'])==12
 text='target\tweight\t'+'\t'.join(signed)+'\n'+''.join(t+'\t'+str(wt(t))+'\t'+'\t'.join(str(v[t])for v in signed.values())+'\n'for t in sorted(C))
 (D/'work/signed.tsv').write_text(text);(D/'work/signed.json').write_text(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n')
 print([(k,v['parent'][0],v['whole'][0])for k,v in out.items()])
if __name__=='__main__':checks()
