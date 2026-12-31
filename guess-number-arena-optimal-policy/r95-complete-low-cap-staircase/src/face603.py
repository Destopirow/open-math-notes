"""Integer separating witnesses for the tick probability of the L781 type at the predecessor ceiling."""
from pathlib import Path as P
from fractions import Fraction as F
from os import environ
import subprocess as sp,json
B=P(environ['R95_BUNDLE']); O=P(environ['R95_OUT']); C=P('cert')
def dump(f,v):f.write_text(json.dumps(v,indent=2,sort_keys=True)+'\n')
S=json.loads((O/'r95-staircase.json').read_text());p=F(S['606']['fairness']);base=list(map(int,(B/'inputs/dual-606.txt').read_text().split()));U=S['606']['max_support']
baseprof=json.loads((O/'r95-profiles.json').read_text())['606']
a0=json.loads((B/'inputs/face603.json').read_text());roots=sorted(set(S['606']['active_at_first'])|set(S['606']['active_at_last']))
q0='138:781';assert baseprof[q0][602-585]<U
dirs=[]
for a in a0:
 w=a['w'];k=a['base_multiple'];assert k>0 and len(w)==45 and min(w)>=0
 dirs.append(' '.join(str(x+k*y)for x,y in zip(w,base)))
c=sp.check_output(['work/confirm'],input='\n'.join(dirs)+'\n',text=True).splitlines();d=sp.check_output(['work/cell'],input='\n'.join(dirs)+'\n',text=True).splitlines()
s=''.join(f'{i} {v}\n'for i,v in enumerate(dirs))
vals=sp.check_output(['work/r95weighted',*roots],input=s,text=True);(O/'face-weighted.tsv').write_text(vals)
independent=sp.check_output(['work/independent95',*roots],input=s,text=True).splitlines()
raw={};i=None;keyrows=[]
for t in map(str.split,vals.splitlines()):
 if t[0]=='direction':i=int(t[1]);raw[i]={}
 elif t[0]=='root':q=t[1];raw[i][q]=list(map(int,t[2:]));keyrows.append(' '.join([str(i),*t[1:]]))
assert sorted(keyrows)==sorted(independent)and len(keyrows)==len(roots)*2
(O/'face-independent.tsv').write_text('\n'.join(independent)+'\n')
output=[]
for i,a in enumerate(a0):
 k=a['base_multiple'];G=a['gamma'];D=a['penalty'];l=f'face{i}'
 (C/(l+'-clean.tsv')).write_text('\n'.join([c[0],*c[1+4*i:1+4*i+4]])+'\n');(C/(l+'-big.tsv')).write_text('\n'.join(d[2*i:2*i+2])+'\n')
 P(f'work/{l}.txt').write_text(dirs[i]+'\n');b=sp.check_output(['python3','src/global.py',l,f'work/{l}.txt'],text=True)
 (O/(l+'-base.tsv')).write_text(b);rr={t[1]:list(map(int,t[5:]))for z in b.splitlines()if (t:=z.split())[0]=='root'}
 data={};bnds={}
 for cap in range(603,607):
  active=[q for q,v in baseprof.items()if v[cap-585]==U]
  mx={q:min(raw[i][q][cap-585],rr[q][cap-585])-k*U for q in active}
  data[cap]=mx
  if all(hi<=G+D*(q==q0)for q,hi in mx.items()):
   bnds[cap]=str((p*sum(a['w'])-G)/D)
 assert bnds[603]=='2056/23729';output.append(dict(kind=a['kind'],bounds=bnds,residual_supports=data,penalty=D,gamma=G,base_multiplier=k))
mix=json.loads((B/'inputs/primal-606.json').read_text())['tickets'];assert sum(F(t[0])for t in mix if t[1]==q0)==F(2056,23729)
dump(O/'face603.json',output)
for row in output:print(row['kind'],row['bounds'],'at 603',row['residual_supports'][603])
