"""Literal replay both the representation (one supplied label) and the upper (price each target once). No optimizer needed."""
import json,math
from pathlib import Path
from collections import Counter,defaultdict
def J(f):return json.loads(Path(f).read_text())
S=J('inputs/names.json');N=len(S);W=[math.factorial(9-len(s)) for s in S]
P=J('inputs/r49-policy.json');m12=str.maketrans('12','21')
def swap(p):
 if p is None:return None
 k,q,L=p;return [k,q.translate(m12),[[t.translate(m12),swap(tn)] for t,tn in L]]
T=[P,swap(P)]
def obs(k,q,t):
 if k==137:return sum(c in t for c in q)
 if k==138:
  v=[0]*(len(t)+1)
  for x in q:
   w=[0]
   for j,y in enumerate(t):w.append(max(w[-1],v[j+1],v[j]+int(x==y)))
   v=w
  return v[-1]
 if k==139:return tuple(sum(q[i:i+l] in t for i in range(len(q)-l+1)) for l in range(2,len(q)+1))
 c=k-128;return (sum(x==y for x,y in zip(q[:c],t[:c])),sum(x==y for x,y in zip(q[c:],t[c:])))
def children(p,g,b,M):
 if p is None:return []
 k,q,L=p;fee=1+(len(q) in M)
 if b<fee:return []
 groups=defaultdict(list);d={}
 for s,node in L:
  o=obs(k,q,s);assert o not in d;d[o]=node
 for i in g:groups[obs(k,q,S[i])].append(i)
 return [(d.get(o),l,b-fee,M|{len(q)}) for o,l in groups.items()]
def verify():
 g,c=(list(map(int,line.split())) for line in Path('cert/labels14.txt').read_text().splitlines())
 assert len(g)==14 and Counter(g)=={0:7,1:7} and len(c)==N and set(c)==set(range(14))
 H=Counter();sr={}
 def visit(p,I,b,M,label):
  if len(I)==1:
   i=I[0];assert c[i]==label;H[b]+=W[i];sr[i]=b;return
  ch=children(p,I,b,M)
  if not ch:
   for i in I:H[0]+=W[i];sr[i]=0
  for st in ch:visit(*st,label)
 for u,a in enumerate(g):visit(T[a],[i for i in range(N) if c[i]==u],6,{8,9},u)
 score=sum(k*v for k,v in H.items());assert len(sr)==7329 and sum(H.values())==7632 and score>21980
 def price_check(filename,trees):
  prices=J('cert/'+filename);D=prices['den'];v=prices['prices'];idx={s:i for i,s in enumerate(S)};oi={};pr=[v[oi.setdefault(min(i,idx[s.translate(m12)]),len(oi))] for i,s in enumerate(S)]
  assert all(x>=0 and isinstance(x,int) for x in pr)
  def excess(p,I,b,M):
   a=max([0]+[D*b*W[i]-pr[i] for i in I]);return max(a,sum(excess(*z) for z in children(p,I,b,M)))
  C=[excess(t,list(range(N)),6,{8,9}) for t in trees];ub=(sum(pr)+13*max(C))//D
  assert ub==prices['upper'] and ub<=21980 and (C==[prices['single_excess']]*2 if len(trees)==2 else C==[v0 for c in prices['intercepts'] for v0 in (c,c)])
  return {'plate_charge_numerator':sum(pr),'den':D,'single_pattern_intercepts':C,'upper_13':ub}
 Q=J('inputs/mixed-tree.json');return {'reward_by_balance':sorted(H.items()),'payoff':score,'two_trees':price_check('prices13.json',T),'four_trees':price_check('fourprice13.json',T+[Q,swap(Q)]),'minimum_alphabet_in_either_family':14}
if __name__=='__main__':
 r=verify();Path('work/route-results.json').write_text(json.dumps(r,separators=(',',':'))+'\n');print(r,flush=True)
