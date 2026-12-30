import sys, json, hashlib
from pathlib import Path as P
from collections import Counter
from fractions import Fraction as F
from importlib.util import spec_from_file_location,module_from_spec
sp=spec_from_file_location('arena375',P(__file__).with_name('site.py'));B=module_from_spec(sp);sp.loader.exec_module(B)
lab,split,act,w=B.lab,B.split,B.act,B.w
def get(p):return json.loads(P(p).read_text())
def save(p,x):P(p).write_text(json.dumps(x,separators=(',',':'))+'\n')
g=B.makeboard();gate='G 4860 2';red='R 25046';h=split(gate,g)[0,1];d=split(red,h);hard=d[lab(red,h[0])];weights=lambda G:sum(map(w,G))
assert (len(g),weights(g),len(h),weights(h),len(hard),weights(hard))==(375,400,129,138,45,47)
edges=[(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]
assert set(h[:12]).issubset(hard)
def cmd(s):k,q=s.split(':');return act(int(k),q)
def tree(a,G,child):return [a,[[list(l),child(l,z)]for l,z in sorted(split(a,G).items())]]
def sub(z):return ['S '+min(z,key=lambda t:(-w(t),t))]
def old(p,G,b,u):
 if p is None:
  assert len(G)==1
  return sub(G)
 k,q,e=p;a=act(k,q);mp={lab(a,t):s for t,s in e};return tree(a,G,lambda l,z:old(mp.get(l),z,b-1-(len(q)in u),u|{len(q)}))
def literal(p,t,b,u):
 seen=[]
 while len(p)>1:
  a,e=p;l=lab(a,t);q=a.split()[1];fee=1+(len(q)in u);b=max(0,b-fee);u=u|{len(q)};ds={tuple(x):s for x,s in e};assert len(ds)==len(e)and l in ds;p=ds[l];seen.append((a,l,fee,b))
 assert p[0].startswith('S ')and p[0][2:]in g
 return b if p[0][2:]==t else -1,seen
def compact(t):return json.dumps(t,separators=(',',':'))
root=get('pins/parent375.json');R=get('pins/fixed-tickets.json')['2'][0]['tree']
redmap={tuple(l):s for l,s in R[1]};mapped={lab(gate,t):s for t,s in root[2]}
ref={int(x[0]):int(x[2])for x in map(str.split,P('cert/refine.tsv').read_text().splitlines())}
Q={};front={}
for l in P('cert/cover.tsv').read_text().splitlines():
 v=l.split()
 if v[0]!='row':continue
 _,width,a,m,L,U,*ls=v; dd={};ct=0
 for s in ls:
  i,z,y,subtree=s.split('/');i,z,y=map(int,(i,z,y));ct+=min(y,max(z,ref.get(i,y)));dd[i]=subtree
 Q[a]=(int(m),int(L),ct,dd)
for e in range(1,128):
 ok=[(q,x)for q,x in Q.items()if e&x[0]==e];lo=max(x[1]for q,x in ok);hi=max(x[2]for q,x in ok);assert lo==hi
 front[e]=lo
facets={t:sorted(e for e in front if front[e]>=t and not any(k!=e and k&e==e and c>=t for k,c in front.items()))for t in (39,38,36,35)}
assert facets=={39:[15],38:[63,111],36:[63,111,118,125],35:[127]}
masks=sorted(set(sum(facets.values(),[])))
chosen={m:next(q for q,x in Q.items()if x[0]&m==m and x[1]==front[m])for m in masks}
allseven={a for a,x in Q.items()if x[0]==127};assert allseven=={'138:187','138:314','138:413','139:514'}
xs=[(m,q)for m,q in chosen.items()]+[(127,q)for q in sorted(allseven)if q!=chosen[127]]
tables=[]
def compile_subtree(q,dd):
 def leaf(a,z):return tree(cmd(a),z,lambda _,s:sub(s))if a!='stop'else sub(z)
 def next0(r,z):
  mk=sum(1<<hard.index(t)for t in z);s=dd[mk]
  if ','not in s:return leaf(s,z)
  first,*remaining=s.split(',');lut={int(x.split('=')[0]):x.split('=')[1]for x in remaining}
  return tree(cmd(first),z,lambda _,gg:leaf(lut[min(hard.index(t)for t in gg)],gg))
 return tree(cmd(q),hard,next0)
for m,q in xs:
 mask,lo,_,dd=Q[q];small=compile_subtree(q,dd);rh=tree(red,h,lambda l,z:small if z==hard else redmap[l]);p=tree(gate,g,lambda l,z:rh if z==h else old(mapped.get(l),z,5,{4,6,7,8,9}))
 outcomes={};observ={};fees={};total=0
 for t in g:
  v,tr=literal(p,t,6,{6,7,8,9});n=3 if t in hard else 2 if t in h else 1;prefix=tr[:n];assert len(prefix)==n
  assert prefix[0][0]==gate and (t not in h or prefix[1][0]==red)and (t not in hard or prefix[2][0]==cmd(q))
  observ[t]=tuple((a,x)for a,x,_,_ in prefix);fees[t]=sum(f for _,_,f,_ in prefix);outcomes[t]=v
 assert sum(w(t)*fees[t]for t in g)==585 and len(set(observ[t]for t in g if t not in h))==8
 for i,(j,k) in enumerate(edges):
  if m>>i&1:assert observ[h[j]]!=observ[h[k]]
 pos=sum(v>0 for v in outcomes.values());hc=sum(outcomes[t]>0 for t in hard);assert hc==lo and pos==330+lo
 tt=sum(w(t)*z for t,z in outcomes.items());digest=hashlib.sha256(compact(sorted(outcomes.items())).encode()).hexdigest()
 tables.append(dict(require=m,cmd=cmd(q),mask=mask,hardpos=hc,positive=pos,zero=sum(v==0 for v in outcomes.values()),wrong=sum(v<0 for v in outcomes.values()),score=tt,digest=digest,tree=p))
save('cert/whole-tickets.json',tables);save('cert/frontier.json',{'edges':[[h[i],h[j]]for i,j in edges],'hard':hard,'opt':front,'maxsets':facets})
print('exact costs',F(538,400),F(585,400),'extra',F(47,400),'stock-neutral exterior is derived, not imposed')
print('full frontier: hard positives -> number of nonempty required masks',sorted(Counter(front.values()).items()))
print('minimal upper-level representation',facets)
for x in tables:print('ticket',x['require'],x['cmd'],x['mask'],x['hardpos'],x['positive'],x['wrong'],x['zero'],x['score'],x['digest'])
