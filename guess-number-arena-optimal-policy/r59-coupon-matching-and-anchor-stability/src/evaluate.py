from setup import *
import hashlib
p=d/'work'; cert=d/'cert'
def wr(f,x): (p/f).write_text(json.dumps(x,ensure_ascii=False,sort_keys=True,separators=(',',':'))+'\n')
def rows(file):return file.read_text().splitlines()
families=json.load(open(p/'families.json')); keys=(p/'batch.list').read_text().split()
seeds={};best={};bounds={}
for j in keys:
 g=lambda s:p/(j+'.'+s); T=g('in').read_text().split()[7:]; n=len(T);W=sum(map(wt,T));h=W-n
 init=rows(g('lo'))[0];seeds[j]=init
 plan=None;low=-999
 for ext in ['lo','fplan','paidplan','closure']:
  if g(ext).is_file():
   for z in rows(g(ext)):
    a,N,i,v,js=z.split(maxsplit=4);v=int(v)
    if v>low:
     P=json.loads(js);E=evalp(T,5,{5,6,7,8,9},P);assert E[0]==v,(j,v,E);low=v;plan=P
 best[j]=[low,plan]
 fresh=int(init.split()[3]); ar=1+max(len(t)-obs(138,t,s) for t in T for s in T);yc=len({frozenset(t) for t in T});sf=lambda a:n if n<=a else a-1
 S=max(sf(ar)+min(h,sf(ar)),sf(yc)+min(h,sf(yc)));pay=3*W
 if g('upper').is_file():
  U={tuple(x[:2]):int(x[3]) for row in rows(g('upper')) if (x:=row.split())}
  for ext in ['tight1','tight']:
   if g(ext).is_file() and g('sel').is_file() and len(rows(g(ext)))==len(rows(g('sel'))):
    for row in rows(g(ext)):
     x=row.split();i=tuple(x[:2]); assert int(x[3])<=U[i];U[i]=int(x[3])
  fresh=max([fresh]+list(U.values()))
 if all(g(m).is_file() and len(rows(g(m)))==9 for m in 'GR'):
  for m in 'GR':S=max([S]+[int(x[3]) for l in rows(g(m)) if (x:=l.split()) and int(x[2])>=5])
  pay=min(pay,2*W+S)
 card={int(x[2]):int(x[3]) for l in (rows(g('hh')) if g('hh').is_file() else []) if (x:=l.split())[1]=='cardinal'}
 for a,b,c in [('pth','te','tr'),('threshold','pe','pr')]:
  if g(a).is_file() and all(g(c+m).is_file() and g(c+m+'.log').is_file() and g(c+m+'.log').stat().st_size for m in 'GR'):
   v=int(g(a).read_text().split()[3])
   for m in 'GR':
    el=rows(g(b+m));cap=rows(g(c+m));assert len(el)==len(cap)
    for l,r in zip(el,cap):
     assert l.split()[:3]==r.split()[:3];v=max(v,int(r.split()[3]))
   if max(ar,yc)<=9:pay=min(pay,max(v,card[max(2,ar)],card[max(2,yc)]))
 if n>=51:
  auth=json.load(open(d/'inputs/r57-verified.json')); strong=next(x['paid_upper'] for x in auth.values() if x['n']==n)
  pay=min(pay,max(strong,int(g('width5').read_text().split()[0])))
 top=max(fresh,pay,max(0,6*(1+bool(h))-W)); assert low<=top
 bounds[j]=[n,W,low,fresh,pay,top,ar,yc]
C,old,b,M=state('B',[4,1]); orig=grp(C,130,'6082');anc=list(orig.values())[:3]; sums={};full,root,b0,M0=state('B',[])
def replace(T,node,ad,V):
 if not ad:return V
 k,q,ch=node;h1=grp(T,k,q);lab,T1=list(h1.items())[ad[0]];v={obs(k,q,t):t for t,z in ch};assert lab in v
 return [k,q,[[t,replace(T1,z,ad[1:],V) if t==v[lab] else z] for t,z in ch]]
for label,arr in families.items():
 if not label.startswith('B:') or 'anchor' in label:continue
 _,K,q=label.split(':');k=int(K);h1=grp(C,k,q);plans=[]
 for y,j,n,W in arr:
  s=h1[tuple(y)];assert s==(p/(j+'.in')).read_text().split()[7:]
  if best[j][1] is not None:plans.append([s[0],best[j][1]])
 z=[k,q,plans];e=evalp(C,b,M,z);glob=evalp(full,b0,M0,replace(full,root,[4,1],z)); assert e[0]==sum(best[j][0] for _,j,n,W in arr);assert glob[0]==21453+e[0]
 for a in anc:assert a in h1.values()
 A=[bounds[j] for _,j,n,W in arr[:3]];B=[bounds[j] for _,j,n,W in arr[3:]];sums[label]={'parent':e,'C12':glob,'anchors':[sum(t[i] for t in A) for i in (2,5)],'tail':[sum(t[i] for t in B) for i in (2,5)],'upper':sum(t[5] for t in A+B)}
 print(label,sums[label])
wr('seeds.json',seeds);wr('best.json',best);wr('ranges.json',bounds);wr('envelopes.json',sums)
