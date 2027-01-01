"""Independent physical command checks, factor recombination, projected polytope and lattice certificates."""
import json,sys,itertools,collections,hashlib,math,functools,gzip
from pathlib import Path as P
from fractions import Fraction as F
B,par,P94,O=map(lambda p:P(p).resolve(),sys.argv[1:5]);J=lambda p:json.loads(p.read_text())
def save(p,x):p.write_text(json.dumps(x,sort_keys=True,separators=(',',':'))+'\n')
N=J(par/'cert/checks.json')['hard_names'];assert len(N)==45
@functools.cache
def feedback(cmd,t):
 k,word=cmd.split(':');k=int(k);n=len(word)
 if k<=136:
  c=k-128;return sum(a==b for a,b in zip(word[:c],t[:c])),sum(a==b for a,b in zip(word[c:],t[c:]))
 if k==139:return tuple(sum(word[i:i+w] in t for i in range(n-w+1))for w in range(2,n+1))
 if k==137:return sum(d in t for d in word)
 assert k==138
 a=[0]*(len(t)+1)
 for d in word:
  b=[0]
  for j,c in enumerate(t):b.append(max(b[-1],a[j+1],a[j]+(c==d)))
  a=b
 return a[-1]
def split(cmd,m):
 p=collections.defaultdict(int)
 for i,t in enumerate(N):
  if m>>i&1:p[feedback(cmd,t)]|=1<<i
 return sorted(p.values())
H=(1<<45)-1;A=4095;D=(1<<22)|(1<<31);mass=lambda z:z.bit_count()+(z&D).bit_count()
cell=collections.defaultdict(dict);sec=collections.defaultdict(set)
for l in (O/'cells.tsv').read_text().splitlines():
 m,z,cmd=l.split();m,z=int(m),int(z)
 assert z not in cell[m] and not(z&~m) and not(z&A) and len(cmd.split(':')[1]) not in (1,2)
 groups=split(cmd,m)
 assert all(((m^z)&g).bit_count()==1 for g in groups)
 cell[m][z]=cmd
for l in (O/'indcells.tsv').read_text().splitlines():
 m,z=map(int,l.split());assert z not in sec[m];sec[m].add(z)
assert set(cell)==set(sec) and all(set(cell[m])==sec[m] for m in cell)
ref=J(par/'discovery/menu.json');root=[('138:071',609),('138:357',607),('138:781',607)]
expected=((3,6),(2,7),(9,))
lookup={};allT=[]
for j,(q,c)in enumerate(root):
 pc,mm,aa=ref['roots'][q];assert c==pc and sorted(mm)==split(q,H)
 new=[];non=[]
 for m in mm:
  if m in cell:non.append(m)
  else:
   # Exact-win branch, including a physical representative actually cutting the dirty pairs.
   line=ref['cells'][str(m)]['0'];m0,cmd,h0=line.split('/');assert int(m0)==int(h0)==m and all(g.bit_count()==1 for g in split(cmd,m))
   cell[m][0]=cmd
  new.append(tuple(cell[m]))
 assert sorted({mass(s) for m in non for s in cell[m]})==sorted(expected[j])
 assert all(len({mass(s)for s in cell[m]})==1 for m in non)
 for row in itertools.product(*new):
  z=sum(row);assert not(z&A) and mass(z)==9
  lookup[z,j]=[(m,x,cell[m][x])for m,x in zip(mm,row)];allT.append((z,j))
  a,b,k=map(int,(j==0,j==1,j==2))
  i=lambda v:(z>>v)&1
  assert i(27)<=a and i(22)+i(31)<=b and i(23)+i(24)<=a+2*k
assert len(set(allT))==len(allT)==13301 and len({z for z,j in allT})==13300
(O/'maskset.tsv').write_text(''.join(f'{z} {j}\n'for z,j in sorted(allT)))
L=J(B/'inputs/blocks.json');req={(9+i,18+j,8-i-j)for j in range(4)for i in range(8-2*j)}|{(18,43,9)};assert len(req)==21
assert {tuple(map(int,k.split(',')))for k in L}==req
smin=1000;T={};blocks={};vertices=((9,18,8),(16,18,1),(18,43,9))
for key,bank in sorted(L.items()):
 vals=list(map(int,key.split(',')));n=sum(vals);assert n in (35,70) and len(bank)==len(set((z,j)for z,j,w in bank))
 assert vals==[sum(w for z,j0,w in bank if j0==j)for j in range(3)]
 assert all(isinstance(w,int) and w>0 and (z,j)in lookup for z,j,w in bank)
 assert all(sum(w for z,j,w in bank if z>>i&1)==9*n//35 for i in range(12,45))
 blocks[key]=[(f'B{j}-{z:012x}',w)for z,j,w in bank]
 for z,j,w in bank:T[f'B{j}-{z:012x}']=z,j
 smin=min(smin,len(bank))
assert smin<=13
# Every (i,j) is a tangible pair of NONNEGATIVE added root counts. Check the constructive integer-decomposition algorithm independently for a range.
def decomp(k,i,j):
 assert k>0 and min(i,j)>=0 and i+2*j<=7*k
 r=max(0,j-3*k);assert 2*r<=k
 p=[[0,7,2]]*r;n=k-2*r;y=j-7*r
 for z in range(n):
  a=min(3,y);y-=a;b=min(i,7-2*a);i-=b;p.append([b,a,1])
 assert not y and not i;return p
for k in range(1,24):
 for y in range(7*k//2+1):
  for x in range(7*k-2*y+1):
   terms=decomp(k,x,y);assert (sum(a for a,b,c in terms),sum(b for a,b,c in terms),sum(c for a,b,c in terms))==(x,y,k)
   assert all((9*c+a,18*c+b,8*c-a-b) in req for a,b,c in terms)
# Expand the named columns that occur in the lattice witnesses to real full trees, including the six literal high-pair policies.
import os;os.chdir(P94)
s=P('p91/src/make.py').read_text();ancestor={};exec(compile(s.split('for j,(p,q,h,rows)')[0],'ancestor-physical-build','exec'),ancestor);exec(compile('def pack(trees):'+s.split('def pack(trees):',1)[1].split("save('cert/trees-dag.json'")[0],'ancestor-lossless-DAG','exec'),ancestor)
assert N==ancestor['hard'];mk=ancestor['mk585'];mkA=ancestor['mk611'];add=ancestor['add']
loss={};cost={}
for key,(z,j) in sorted(T.items()):
 q,c=root[j];rows=[f'{m}/{cmd}/{m^s0}' for m,s0,cmd in lookup[z,j]];add(key,c,mk(q,H^z,rows));loss[key]=z;cost[key]=c
base=J(par/'inputs/twelve.json')[:6];AL=[]
for ix,(q,h,c,z)in enumerate(base):
 key=f'A{ix}';assert q=='pair';add(key,c,mkA(*z));AL.append(key);loss[key]=H^h;cost[key]=c
assert sum(loss[k] for k in AL)==A and all(loss[k].bit_count()==2 and cost[k]==611 for k in AL)
save(O/'dag.json',ancestor['pack'](ancestor['trees']));save(O/'ticket-map.json',dict(conditional=blocks,canonical_A=AL))
s=P('p91/src/literal.py').read_text();a=s[:s.index('for name,(price,i)')].replace("J('cert/trees-dag.json')","J(out/'dag.json')").replace("; w585=J('inputs/primal585.json')","")
v={'out':O};exec(compile(a,'ancestor-physical-check','exec'),v);pol=[]
for k,(c,r0)in sorted(v['d']['roots'].items()):
 C0,bad,amb,di=v['check'](r0);assert C0==c==cost[k] and set(bad)=={t for i,t in enumerate(N)if loss[k]>>i&1}
 pol.append([k,c,len(bad),hex(loss[k]),di])
save(O/'checks.json',dict(hard_names=N,policies=pol,paths=375*len(pol)))
save(O/'theorem.json',dict(caps=[611,614],root_order=[q for q,c in root],root_counts=[sum(k==j for z,k in allT)for j in range(3)],unique_masks=13300,conditional_loss='9/35',conditional_root_vertices=[[str(F(v,sum(row)))for v in row]for row in vertices],primitive_block_count=21,primitive_equal_slots=[35,70],conditional_support_interval=[9,smin],diagonal_support_interval=[15,6+smin],n14_floor_interval=['44/49','71/79'],n14_attains_fair_optimum=False,unrestricted_floor='80/89',uniform_diagonal_slots=89,uniform_full_high_slots=35,uniform_A_at_5_6_slots=6,primitive_support={k:len(a)for k,a in blocks.items()},literal_policies=len(pol),dag_nodes=len(v['d']['nodes']),physical_traces=375*len(pol)))
print('Global face: 13301 labelled B projections, 13300 distinct masks; three inequalities; 21 integral blocks, smallest distinct B bank',smin, '; physical',len(pol),'named policies;',375*len(pol),'paths.')
