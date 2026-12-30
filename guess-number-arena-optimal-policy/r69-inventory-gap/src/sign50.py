"""Cold literal replay. Reconstruct signed physical tree from named trace masks; no use of relaxed values."""
from entry import *
import copy
def out(p,v): Path(p).write_text(json.dumps(v,separators=(',',':'))+'\n')
A,T=entry();S=sorted(split(T,130,'4046')[0,1]);assert len(S)==66 and sum(map(wt,S))==71
act={}
for l in Path('cert/trace-04005.txt').read_text().splitlines():
 v=l.split()
 if v[0]=='QUERY':
  _,lv,b,F,n,k,q,z=v;z=int(z);Z=[t for i,t in enumerate(S) if z>>i&1];assert len(Z)==int(n);assert z not in act;act[z]=(int(k),q)
 elif v[0]=='PAID':raise ValueError('Relaxed switch is not a physical policy!')
def mask(U):return sum(1<<S.index(t) for t in U)
used=set()
def rec(U,b,I):
 z=mask(U)
 if z not in act:return None
 used.add(z);k,q=act[z];assert len(q) not in I;g=split(U,k,q);tree=[k,q,[]]
 for T1 in g.values():
  a=rec(T1,b-1,I|{len(q)})
  if a is not None:tree[2].append([min(T1),a])
 tree[2].sort();return tree
act[mask(S)]=(130,'04005');P=rec(S,6,{4,7,8,9});assert used==set(act)
A0=read('inputs/A.r68.json');A1=copy.deepcopy(A0)
parent=[e for e in A1[2] if e[0] in T];assert len(parent)==1 and parent[0][1][:2]==[130,'4046'];par=parent[0][1]
ent=[e for e in par[2] if e[0] in S];assert len(ent)==1 and ent[0][1][:2]==[130,'840651'];P0=ent[0][1];ent[0][1]=P
z0=deploy(P0,S,6,{4,7,8,9});z1=deploy(P,S,6,{4,7,8,9});ZA0=deploy(A0,A,8,{8,9});ZA1=deploy(A1,A,8,{8,9})
assert all(ZA0[t]==ZA1[t] for t in A if t not in S);assert all(ZA0[t]==z0[t] and ZA1[t]==z1[t] for t in S)
assert [meas(x)[0] for x in (z0,z1,ZA0,ZA1)]==[234,237,22053,22056]
for id,U in [('S',S),('parent',T),('A',A)]:
 print(id,meas({t:ZA0[t] for t in U}),'->',meas({t:ZA1[t] for t in U}))
for r,U in sorted(split(S,130,'04005').items()):print('response',r,len(U),sum(map(wt,U)),meas({t:z1[t] for t in U}))
out('cert/tree-04005.json',P);out('cert/A.new.json',A1)
Path('cert/signed.tsv').write_text('target\tweight\tinc\tnew\n'+''.join(f'{t}\t{wt(t)}\t{ZA0[t]}\t{ZA1[t]}\n' for t in sorted(A)))
print('named signed subtree',digest(z1),'boards',digest(ZA0),digest(ZA1))
