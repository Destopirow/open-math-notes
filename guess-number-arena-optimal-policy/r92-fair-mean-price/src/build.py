from pathlib import Path as P
from fractions import Fraction as F
src=P('p91/src/make.py').read_text();exec(compile(src.split('for j,(p,q,h,rows)')[0],'r91-builder','exec'))
exec(compile('def pack(trees):'+src.split('def pack(trees):',1)[1].split("save('cert/trees-dag.json'")[0],'lossless-DAG','exec'))
z=J('inputs/two.json');assert all(F(x)==F(w,83)for x,w in zip(z['w'],map(int,P('inputs/test-weights.txt').read_text().split()))) and F(z['intercept'])==F(51181,83)
for i,(p,C,h,raw)in enumerate(z['tickets']):
 h=int(h);assert F(p)>0 and h>>45==0
 if C==585:
  q,h0,rows=raw;assert h==h0;tr=mk585(q,h,rows)
 else:
  assert C==611 and h|4095==(1<<45)-1;k,word=raw;tr=mk611(h&4095,int(k),word)
 add('T%02d'%i,C,tr)
dag=pack(trees);save('work/full-dag.json',dag);print(len(trees),'actual complete templates,',len(dag['nodes']),'deduplicated nodes')
