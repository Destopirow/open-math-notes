"""Independent checks on the published numeric interfaces. Python 3.11+ standard library."""
from ledger import *
from witness import dispatch,rename,weight
from selection import files
from green import panel
from diameter import calculations
from inputs import rebuild,tab,b4
import itertools,subprocess,sys
from functools import lru_cache
from bisect import bisect_left
def label(q,t):
 a,s=q.split('.')
 if a=='R':
  # Maximal runs in the directed adjacency graph of t.
  E=set(zip(t,t[1:]));runs=[];k=0
  for e in zip(s,s[1:]):
   if e in E:k+=1
   elif k:runs.append(k+1);k=0
  if k:runs.append(k+1)
  return tuple(sum(max(0,l-i+1)for l in runs) for i in range(len(s),1,-1))
 if a=='Y':return (sum(s.count(x)for x in t),)
 if a=='L':
  row=[]
  for x in s:
   if x in t:
    i=t.index(x);p=bisect_left(row,i)
    if p<len(row):row[p]=i
    else:row.append(i)
  return (len(row),)
 c=int(a[1:]);bits={i for i in range(len(s)) if t[i:i+1]==s[i]}
 return (len(bits),) if c==0 else (sum(i<c for i in bits),sum(i>=c for i in bits))
def partition(T,q):
 D=defaultdict(list)
 for t in T:D[label(q,t)].append(t)
 return D
def replay(T,b,used,tree):
 if isinstance(tree,str):
  assert tree=='zero' or tree in T
  return {t:0 if tree=='zero' else b if t==tree else -1 for t in T}
 q,ar=tree;a,s=q.split('.');w=len(s)
 assert 1<=w<=9 and s.isdecimal() and (a in ('R','L','Y') or a.startswith('G') and ((a=='G0' and w==1) or 1<=int(a[1:])<w))
 P=partition(T,q);A={tuple(r):z for r,z in ar};assert A.keys()==P.keys() and len(A)==len(ar)
 out={};cost=1+bool(used>>w&1);assert b>=cost
 for r,C in P.items():out.update(replay(C,b-cost,used|1<<w,A[r]))
 return out
def certs(B):
 C=Counter();total=Counter()
 for j,v in load_policies().items():
  T=B[j]['T'];w=replay(T,4,1008,v['tree'])
  assert v['signed']==[[t,weight(t),w[t]]for t in T]
  assert v['score']==sum(weight(t)*w[t]for t in T)
  # A nontrivial test permutation. These digits are not native site metadata.
  perm='7259031648';literal=[rename(t,perm)for t in T]
  pi=dispatch(T,literal);assert pi and ''.join(sorted(pi))=='0123456789'
  u=replay(literal,4,1008,rename(v['tree'],pi))
  assert all(u[rename(t,pi)]==w[t] for t in T)
  if v['score']>v['low']:C.update(w.values())
  total.update(w.values())
 print('all signed',dict(total),'improved representatives',dict(C))
 for case in json.load(open('examples.json')):
  T=partition(B[case['j']]['T'],case['first'])[tuple(case['reply'])]
  assert case['names']==T
  for v in case['orders']:
   w=replay(T,3,1022-sum(1<<i for i in v['fresh']),v['tree'])
   assert v['signed']==[[t,weight(t),w[t]]for t in T] and v['score']==sum(weight(t)*w[t]for t in T)
   if v['safe']:assert min(w.values())>=0
def sources(B):
 for name,s in zip(('roots.txt','roles.jsonl'),rebuild()):assert Path(name).read_text()==s
 branch=tab(b4/'branch.txt')
 for j,z in B.items():
  T=z['T'];r=z['r'];W=[weight(t)for t in T]
  assert len(T)<=192 and all(len(set(t))==len(t) and 6<=len(t)<=9 and t.isdecimal()for t in T)
  assert W==sorted(W,reverse=True) and len(set(W))<=2
  assert z['c'][1]==int(branch[j][15]) and z['c'][3]<=z['c'][0]
  assert 5*max(W)-sum(W)<=r[1]
  for i,q,old,bill,ids in z['p']:
   S=partition(T,q)
   assert {tuple(v)for v in S.values()}=={tuple(T[t]for t in z['s'][k]) for k in ids}
   assert bill==sum(z['v'][k,i][0]for k in ids)
 for name,s in files():assert Path(name+'.txt').read_text()==s
 assert panel()==Path('gset.txt').read_text()
 assert list(calculations(B))==[tuple(map(int,l.split()))for l in open('diameter.txt')]
 assert lists(open_cells(B,combined()[1]))==Path('cells.txt').read_text()
 print('inherited rows, weights, question partitions and scopes OK')
def all_prices(B):
 for name in ('leaders','attain','more','small','gset'):
  for row,l in zip(open(name+'.txt'),open(name+'.out'),strict=True):
   j,lo=map(int,row.split()[:2]);p=l.split();s=int(p[2]);n=int(p[4]);T=B[j]['T'];r=B[j]['r']
   assert list(map(int,p[:2]))==[j,lo] and row.split()[16:]==T
   assert lo==r[1]-(name=='attain')
   assert (s==lo)==(p[3]=='-')
   b,d,h=layers(T)
   if name=='gset':
    assert n==cost(T)*max(1,sum(len({t[i:i+1]for t in T})>1 for i in range(9))-1)
   else:
    assert n==bags(T)
    assert b*capacity(1,max(r[10:13]),len(T))+2*d*h<=lo
   if p[3]!='-':
    v=load_policies()[j]
    assert v['score']==s and v['tree'][0]==(p[3]if name=='gset' else 'R.'+p[3])
 print('paid counts, floors, attainable policies OK')
def columns(B):
 for pre in ('','deep-','tail-'):
  m=0
  for i,(a,b,c) in enumerate(zip(*(open(pre+f+'.txt')for f in ('needs','column','hall')),strict=True)):
   v,g,r=a.split(),b.split(),c.split()
   assert v[0]==g[0]==r[0]==str(i);T=v[3:];n=len(T)
   assert T==[B[int(v[1])]['T'][int(k)]for k in v[2].split(',')]
   q,cut=g[5].split('.');key='G'+cut+'.'+q
   assert sum(len(C)==1 for C in partition(T,key).values())==int(g[4])
   if r[4]!='-':assert sum(len(C)==1 for C in partition(T,'R.'+r[4]).values())==int(r[3])
   else:assert int(r[3])==0
   for z,k in [(g[2],min(10,len({frozenset(t)for t in T}))),(g[3],diameter(T))]:
    assert int(z)==min(n,k-(n>k))
   m+=1
  print('answer checks',pre,m,flush=True)
def brute_boards():
 def upto(k):
  intervals=[sum(1<<j for j in range(a,b+1))for a in range(k)for b in range(a,k)]
  def walk(prefix,slots,start):
   if prefix:yield ' '.join(map(str,(k,*prefix))),max(a.bit_count()for a,b in slots)
   if len(prefix)==5:return
   for i in range(start,len(intervals)):
    m=intervals[i];moves=[1<<j for j in range(k)if m>>j&1]
    Q={((a|c)&~(b|(a&c)),b|(a&c))for a,b in slots for c in moves}
    yield from walk(prefix+[m],Q,i)
  yield from walk([],{(0,0)},0)
 A=[p for k in range(1,6)for p in upto(k)]
 A.extend([('5 '+' '.join(['31']*12),4),('4 '+' '.join(['6']*8+['1','8']),3),('1 1 1 1 1 1 1 1',0)])
 s=subprocess.run(['dotnet','Hall.dll','check'],input=''.join(a+'\n' for a,v in A),text=True,capture_output=True,check=True)
 assert list(map(int,s.stdout.split()))==[v for a,v in A]
 print('independent saturating occupancy boards',len(A))
def main():
 B,Z=combined();certs(B);all_prices(B)
 L=list(ledger())
 assert L==list(map(json.loads,open('ledger.jsonl'))) and summary(L)==json.load(open('summary.json'))
 print('books',summary(L)['conditional'],flush=True)
 if 'sources'in sys.argv or 'all'in sys.argv:sources(B)
 if 'columns'in sys.argv or 'all'in sys.argv:columns(B)
 if 'boards'in sys.argv or 'all'in sys.argv:brute_boards()
if __name__=='__main__':main()
