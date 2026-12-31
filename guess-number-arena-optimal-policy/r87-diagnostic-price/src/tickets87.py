"""Full-board replay; an earliest stopping test computed solely from each reply cell."""
import json,sys,hashlib,copy
from pathlib import Path as P
from importlib.util import spec_from_file_location,module_from_spec
sp=spec_from_file_location("site86",P("src/site.py"));z=module_from_spec(sp);sp.loader.exec_module(z)
g=z.makeboard();lab=z.lab;split=z.split;mass=lambda xs:sum(map(z.w,xs))
gate="G 4860 2";red="R 25046";H=split(gate,g)[(0,1)]; hard=split(red,H)[lab(red,H[0])]
assert len(g)==375 and len(H)==129 and len(hard)==45 and mass(hard)==47
E=[(H[i],H[j]) for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
def sig(t):return (lab(gate,t),lab(red,t) if t in H else ())
def res(cell):return len(set(map(sig,cell)))==1 and not any(x in cell and y in cell for x,y in E)
def inc(q,xs,child):return [q,[[list(l),child(s)]for l,s in sorted(split(q,xs).items())]]
def sub(xs):return ['S '+min(xs,key=lambda t:(-z.w(t),t))]
def last(q,xs):return inc(q,xs,sub)
def mask(xs):return sum(1<<hard.index(t)for t in xs)
parent=[p['tree']for p in json.loads(P('cert/whole-tickets.json').read_text())if p['require']==127 and p['cmd']=='L 187'][0]
def make(b):
 p=copy.deepcopy(parent)
 if b==0:return p
 gate_sub=next(s for r,s in p[1] if tuple(r)==(0,1))
 hard_sub=next(s for r,s in gate_sub[1] if tuple(r)==lab(red,H[0]))
 def build(gp):
  m=mask(gp)
  bank={8384512:'R 764583123',549487378432:'G 176452340 6',34634876321792:'G 726458340 7',
  4132248:'R 026831831',5592009670688:'R 830264512',29592358285895:'R 102645126'}
  if m in bank:return last(bank[m],gp)
  assert m==4095
  if b==26:return last('R 583126457',gp)
  assert b==13
  return inc('L 187',gp,lambda h:last({1:'G 0',0:'G 0',4:'Y 1'}[min(map(hard.index,h))],h))
 hard_sub[:]=inc('L 071' if b==24 else 'G 02 1',hard,build);return p
def scan(p,xs,b,used,price):
 if len(p)==1:
  assert p[0].startswith("S ") and p[0][2:] in xs and res(xs)
  for t in xs:yield t,b if t==p[0][2:]else -1,price
  return
 q=p[0];w=len(q.split()[1]);f=1+(w in used);assert b>=f
 cells=split(q,xs);subtrees={tuple(l):s for l,s in p[1]}
 assert len(subtrees)==len(p[1]) and set(cells)==set(subtrees)
 for l,c in cells.items():yield from scan(subtrees[l],c,b-f,used|{w},price+(0 if res(xs)else f))
out=[]
for b,n in [(0,365),(13,367),(24,368),(26,373)]:
 p=make(b);row=sorted(scan(p,g,6,{6,7,8,9},0))
 assert len(row)==len(set(t for t,_,_ in row))==375
 cost=sum(z.w(t)*f for t,v,f in row);pos=sum(v>0 for t,v,f in row)
 assert cost==585+b and pos==n
 dig=hashlib.sha256(json.dumps(row,separators=(',',':')).encode()).hexdigest()
 print(cost,pos,sum(v==0 for _,v,_ in row),sum(v<0 for _,v,_ in row),sum(z.w(t)*v for t,v,_ in row),dig)
 out.append(dict(cost=cost,pos=pos,outcome_hash=dig,tree=p))
P("work/tickets87.json").write_text(json.dumps(out,separators=(',',':'))+'\n')
