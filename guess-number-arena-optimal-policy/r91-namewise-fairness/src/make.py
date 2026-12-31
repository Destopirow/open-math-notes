"""Instantiate every physical question and observation of the frozen templates."""
import json,copy,sys
from pathlib import Path as P
from importlib.util import spec_from_file_location,module_from_spec
sp=spec_from_file_location('namedboard',P('p86/src/site.py'));b=module_from_spec(sp);sp.loader.exec_module(b)
J=lambda x:json.loads(P(x).read_text())
g=b.makeboard();gate="G 4860 2";red="R 25046";H=b.split(gate,g)[(0,1)];hard=b.split(red,H)[b.lab(red,H[0])];assert hard==J('p86/cert/frontier.json')['hard']
base=next(x['tree']for x in J('p87/cert/tickets87.json') if x['cost']==585)
t611=next(x['tree']for x in J('p87/cert/tickets87.json')if x['cost']==611)
def hardnode(t):
 g1=next(s for r,s in t[1]if r==[0,1]);return next(s for r,s in g1[1]if tuple(r)==b.lab(red,H[0]))
def mask(z):return sum(1<<hard.index(x)for x in z)
def cmd(a):k,q=a.split(':');return b.act(int(k),q)
def node(a,z,f):return [a,[[list(t),f(v)] for t,v in sorted(b.split(a,z).items())]]
def mk585(root,hits,rows):
 t=copy.deepcopy(base);by={}
 for row in rows:
  m,s,h=row.split('/');by[int(m)]=(s,int(h))
 def branch(X):
  s,h=by.pop(mask(X));a,*others=s.split(',');lut=dict(x.split('=')for x in others)
  def terminal(Z):
   w=[y for y in Z if 1<<hard.index(y)&h];assert len(w)==1;return ['S '+w[0]]
  def branch2(Y):
   if not others:return terminal(Y)
   sec=cmd(lut.pop(str(min(hard.index(y)for y in Y))));return node(sec,Y,terminal)
  n=node(cmd(a),X,branch2);assert not lut;return n
 h=hardnode(t);h[:]=node(cmd(root),hard,branch);assert not by
 return t
def mk611(h,k,q):
 t=copy.deepcopy(t611);n=hardnode(t);s=next(v for r,v in n[1] if tuple(r)==b.lab(n[0],hard[0]));gg=b.split(n[0],hard)[b.lab(n[0],hard[0])];assert mask(gg)==4095
 def leaf(Z):
  x=[y for y in Z if 1<<hard.index(y)&h];assert len(x)==1;return ['S '+x[0]]
 s[:]=node(b.act(k,q),gg,leaf);return t
trees={}
def add(label,C,t):assert label not in trees;trees[label]={'C':C,'tree':t}
def save(p,x):P(p).write_text(json.dumps(x,separators=(',',':'))+'\n')
for j,(p,q,h,rows)in enumerate(J('inputs/primal585.json')):add('A%02d'%j,585,mk585(q,h,rows))
for l in open('work/weighted.log'):
 u=l.split()
 if u[0]=='ready' or u[2]!='12':continue
 add('E'+u[0],585,mk585(u[0],int(u[1]),u[4:]))
for l in P('work/c611.tsv').read_text().splitlines():
 h,k,q=l.split();add('M'+str(4095^int(h)),611,mk611(int(h),int(k),q))
for p in J('p87/cert/tickets87.json'):
 if p['cost'] in (598,609):add('Q'+str(p['cost']),p['cost'],p['tree'])
for i,p in enumerate(J('p89/cert/six-tickets.json')):
 if not p['flipped']:add('R'+str(p['price']),p['price'],p['tree'])
p=next(p for p in J('p90/cert/tickets.json') if p['price']==804);add('R804',804,p['tree'])
p=next(p for p in J('p88/cert/tickets.json') if p['mode']=='lexC' and p['Hopen']=='04');add('P',813,p['tree'])
# DAG: lossless compression of repeated exterior and unchanged continuation trees.
def pack(trees):
 l=[];cache={}
 def f(t):
  s=(t[0],tuple((tuple(k),f(v))for k,v in t[1]))if len(t)>1 else (t[0],)
  if s not in cache:cache[s]=len(l);l.append(s)
  return cache[s]
 roots={n:[v['C'],f(v['tree'])]for n,v in trees.items()}
 return {'roots':roots,'nodes':l}
save('cert/trees-dag.json',pack(trees));print('all templates',len(trees))
