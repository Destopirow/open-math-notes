from pathlib import Path
import sys,subprocess as S
from collections import Counter
W=Path('work');O=Path('output')
def final(y,runbin=True):
 t=360 if y==11 else 312
 gate={};bare={};cols={};src=O/f'gate{y}.txt'
 for l in src.read_text().splitlines():
  a=l.split()
  if a[0]=='survivor':gate[tuple(map(int,a[1:4]))]=int(a[5])
  if a[0]=='end':cols[int(a[1])]=[int(a[5]),int(a[9])]
 assert all(sum(k[0]==w for k in gate)==n[1]for w,n in cols.items())
 base=gate.copy()
 for typ,tag,T in [('seven','repriced',t),('combo'if y==11 else'fastshort','repriced'if y==11 else'short',359 if y==11 else 312)]:
  lines=(O/f'{typ}{y}.txt').read_text().splitlines();assert lines[-1].split()[0]in ('final','named7')
  want={k for k,u in gate.items()if (k[0]==7)==(typ=='seven') and u>=T}
  for l in lines[:-1]:
   a=l.split();assert len(a)==6 and a[0]==tag;k=tuple(map(int,a[1:4]));u,v=map(int,a[4:]);assert k in want and gate[k]==u and v<=u;want.remove(k);base[k]=v
  assert not want
 post=base.copy()
 for wide,tag in [(True,'sw'),(False,'deep')]:
  todo={k:u for k,u in base.items()if (k[0]==7)==wide and u>=t}
  inp=O/f'{tag}{y}.in';inp.write_text(''.join('%d %d %d %d\n'%(*k,u)for k,u in todo.items()));out=O/f'{tag}{y}.txt'
  if runbin:
   with open(W/f's{y}.in','rb')as i,open(out,'wb')as o,open(str(out)+'.log','wb')as e:S.run(['work/slice',f'work/rank{y}.txt',str(y),'5',str(inp)],stdin=i,stdout=o,stderr=e,check=True)
  for l in out.read_text().splitlines():
   a=l.split()
   if a[0]!='head':continue
   k=tuple(map(int,a[1:4]));u,z=map(int,a[4:]);assert todo.pop(k)==u;post[k]=min(post[k],z)
  assert not todo
 import scoped,json
 if runbin:
  if y==11:
   from redproof import allrun
   allrun()
  scoped.run(y,t)
 if y==11:
  reg=json.loads((O/'reg11.json').read_text());heavy=json.loads((O/'red11.json').read_text());z={(r['w'],r['q'],r['m']):r for r in reg};assert len(z)==len(reg)
  from redproof import qs
  assert [a['q']for a in heavy]==qs
  for a in heavy:
   k=7,a['q'],2;assert k not in z and base[k]==a['original']
   assert sum(p[3]for p in a['children'])==a['localized'] and min(a['original'],sum(p[4]for p in a['children']))==a['upper']
   for rep,n,mass,v,h,tests in a['children']:
    assert min([v]+[b[2]for b in tests])==h and all(x[2]>=x[1]and x[0]in [4,5]and x[4]>=8 for x in tests)
   z[k]=dict(w=7,q=a['q'],m=2,orig=a['original'],anchor=None,upper=a['upper'],kids=[[rep,n,ma,v,0,h]for rep,n,ma,v,h,tests in a['children']])
  ordered=[z[k]for k in base if k in z];(O/'scoped11.json').write_text(json.dumps(ordered,sort_keys=True,separators=(',',':'))+'\n')
 ds=json.loads((O/f'scoped{y}.json').read_text());want={k for k,u in base.items()if k[0]==7 and u>=t}
 for v in ds:
  k=(v['w'],v['q'],v['m']);want.remove(k);assert v['orig']==base[k];post[k]=min(post[k],v['upper'])
 assert not want
 T=359 if y==11 else 306
 return {f'{y}-{w}':[*cnt,max([T-1]+[v for k,v in base.items()if k[0]==w]),max([T-1]+[v for k,v in post.items()if k[0]==w])]for w,cnt in cols.items()}
if __name__=='__main__':print(final(int(sys.argv[1])))
