"""Translate observations, never assume target representatives or alphabet-equivalence for mixed lengths."""
from prep import *
import hashlib
DUP=str.maketrans("127","712"); INV=str.maketrans("127","271")
def load(x):return json.load(open(d/x))
def translate(t,tab):return t.translate(tab)
def graft(T,p,path,repl):
 if not path:return repl
 h=grp(T,*p[:2]);y,S=list(h.items())[path[0]];cc={obs(*p[:2],t):a for t,a in p[2]};cc[y]=graft(S,cc.get(y),path[1:],repl);return [*p[:2],[[z[0],cc[r]]for r,z in h.items()if cc.get(r)]]
def move(S,Q,C,M,b,tab):
 if Q is None:return None
 k,q,cs=Q;x=q.translate(tab);cost=1+(len(x)in M);assert cost<=b
 src=grp(S,k,q);branches={obs(k,q,t):v for t,v in cs};dst=grp(C,k,x);out=[]
 for y,T in dst.items():
  if y in branches:
   v=move(src[y],branches[y],T,M|{len(x)},b-cost,tab)
   if v:out.append([T[0],v])
 return [k,x,out]
def signed(T,b,M,p):
 if not p:
  g=min(T,key=lambda x:(-wt(x),x));v=(b+1)*wt(g)>sum(map(wt,T));return {t:(b if t==g else -1)if v else 0 for t in T}
 k,q,ch=p;r={obs(k,q,t):v for t,v in ch};return {t:v for y,S in grp(T,k,q).items()for t,v in signed(S,b-1-(len(q)in M),M|{len(q)},r.get(y)).items()}
def rec(T,b,M,p0,p):
 a=signed(T,b,M,p0);b0=signed(T,b,M,p);O=evalp(T,b,M,p0);V=evalp(T,b,M,p);dg=lambda s:hashlib.sha256(''.join(f'{t} {wt(t)} {s[t]}\n'for t in sorted(T)).encode()).hexdigest()
 diff=[[t,wt(t),a[t],b0[t]]for t in sorted(T)if a[t]!=b0[t]];assert sum(w*(y-x)for t,w,x,y in diff)==V[0]-O[0]
 return {'old':O,'new':V,'old_ledger':dg(a),'ledger':dg(b0),'delta_names':diff}
def resolve(C,p,path):
 for j in path:C,p=kid(C,p,j)
 return C,p
def run():
 N=names();C={s:grp(N,132,w)[1,2] for s,w in [('A','80655437'),('B','80655431')]};D={s:load('inputs/'+s+'.deploy.json')for s in 'AB'};S77={s:resolve(C[s],D[s],[4,0,0])[0]for s in 'AB'}
 best=max((int(v),q,json.loads(p)) for _,k,q,v,u,p in (l.split(' ',5)for l in(d/'cert/focus.txt').read_text().splitlines()if l.startswith('T ')))
 score,q,p=best;assert len(S77['B'])==77 and set(S77['A'])=={t.translate(DUP)for t in S77['B']};pA=move(S77['B'],p,S77['A'],{4,6,7,8,9},5,DUP);E={};out={}
 for s,cand in [('A',pA),('B',p)]:
  m0=resolve(C[s],D[s],[4,0,0])[1];out[s+'.77']=rec(S77[s],5,{4,6,7,8,9},m0,cand);assert out[s+'.77']['new'][0]==score
  E[s]=graft(C[s],D[s],[4,0,0],cand);out[s+'.local']=rec(C[s],8,{8,9},D[s],E[s]);wr(d/'cert'/(s+'.77graft.json'),E[s])
 B375,_=resolve(C['B'],D['B'],[4,0]);oldSplit=load('inputs/split.json');assert set(kid(B375,oldSplit,0)[0])==set(S77['B']);split=graft(B375,oldSplit,[0],p);out['split']=rec(B375,6,{6,7,8,9},oldSplit,split);wr(d/'cert/split.deploy.json',split)
 # A/B incumbents are incompatible. Build an actual physical fixed root on each posterior independently.
 # At depth 1 only, switch a whole recorded continuation on its actual observed answer. Do not recurse or give a target-wise selector.
 for dest,src,tab in [('A','B',DUP),('B','A',INV)]:
  ta,pa=C[dest],E[dest];tb,pb=C[src],E[src];assert pa[0]==pb[0] and pb[1].translate(tab)==pa[1]
  a=grp(ta,*pa[:2]);b=grp(tb,*pb[:2]);branches={};receipt={};M={7,8,9}
  for i,(reply,S) in enumerate(a.items()):
   assert list(b)[i]==reply
   _,old=kid(ta,pa,i);Ssrc,guest0=kid(tb,pb,i);guest=move(Ssrc,guest0,S,M,7,tab)
   old_v=evalp(S,7,M,old);gst_v=evalp(S,7,M,guest);branches[reply]=guest if gst_v[0]>old_v[0] else old
   mapped={t.translate(tab)for t in Ssrc};receipt[str(reply)]=[len(S),len(Ssrc),len(mapped&set(S)),old_v[0],gst_v[0],gst_v[0]>old_v[0],old[:2]if old else None,guest[:2]if guest else None]
  new=[*pa[:2],[[S[0],branches[y]]for y,S in a.items()if branches[y]]];out[dest+'.menu']=receipt;out[dest+'.deploy']=rec(ta,8,{8,9},D[dest],new);wr(d/'cert'/(dest+'.deploy.json'),new)
 wr(d/'cert/native.json',out)
 for k,x in out.items():
  if 'new'in x:print(k,x['old'],x['new'],len(x['delta_names']))
  else:print(k,'selected',[(y,v[3:5],v[6:])for y,v in x.items()if v[5]])
if __name__=='__main__':run()
