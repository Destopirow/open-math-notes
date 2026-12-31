"""Graft local choices, selected strictly by observed H opening reply (not by target)."""
from play import *
import hashlib,copy
f=P('generated/tickets.json');a=json.loads(f.read_text())
low=next(p['tree'] for p in a if p['mode']=='lexC'and p['Hopen']=='04')
fast=next(p['tree'] for p in a if p['mode']=='lexS'and p['Hopen']=='04')
def Hnode(tr):return next(s for r,s in tr[1] if r==[0,1])
def look(qtree):return {tuple(r):p for r,p in Hnode(qtree)[1]}
sc=look(fast);groups=z.split('G 04 1',H);byN={len(g):r for r,g in groups.items()}
assert sorted(byN)==[18,27,39,45]
for mask in range(1,7):
 p=copy.deepcopy(low);chs=Hnode(p)[1]
 for bit,n in [(1,18),(2,39),(4,27)]:
  if mask&bit:next(x for x in chs if tuple(x[0])==byN[n])[1]=copy.deepcopy(sc[byN[n]])
 m=walk(G,p,6,{6,7,8,9});C,N,T=metrics(m);s=sum(z.w(t)*m[t][1]for t in H)
 assert (C,N,s)==(813+11*bool(mask&1)+6*bool(mask&2)+20*bool(mask&4),375,163+4*bool(mask&1)+2*bool(mask&2)+5*bool(mask&4))
 dig=hashlib.sha256(json.dumps(sorted([t,x,v]for t,(x,v)in m.items()),separators=(',',':')).encode()).hexdigest()
 a.append(dict(mode='mix-branches-'+str(mask),Hopen='04',cost=C,pos=N,Hscore=s,score=T,outcome_sha256=dig,tree=p));print(mask,C,N,s,T,dig)
f.write_text(json.dumps(a,separators=(',',':'))+'\n')
