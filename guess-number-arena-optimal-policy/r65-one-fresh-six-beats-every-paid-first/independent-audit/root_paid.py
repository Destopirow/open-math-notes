import json,collections,itertools,pathlib,random,math
D=pathlib.Path('.');cert=D/'cert'
T=(cert/'names.txt').read_text().split();H={t for t in T if len(t)==7}
assert len(T)==276 and len(H)==20
U={(l,b,f,n):v for l,b,f,n,v in (map(int,s.split()) for s in open('root-caps.tsv'))}
def group(t,q,c):
 return sum(a==b for a,b in zip(t[:c],q[:c])),sum(a==b for a,b in zip(t[c:],q[c:]))
def bound(S,b=5,f=63):return U[0,b,f,len(S)]+U[1,b,f,len(set(S)&H)]
R=[];ALL=set();counts=[]
for c in range(1,9):
 k=0
 for row in (cert/'paid'/f'g{c}.sur').read_text().splitlines():
  cc,q,v=row.split();v=int(v);assert int(cc)==c and len(q)==9
  groups=collections.defaultdict(list)
  for t in T:groups[group(t,q,c)].append(t)
  S=tuple(sorted(tuple(sorted(g)) for g in groups.values()))
  assert sum(map(len,S))==276 and len(S)>=12 and sum(map(bound,S))==v>=1071
  R.append((c,q,v,S));ALL.update(S);k+=1
 counts.append(k)
assert counts==[0,34,284,480,0,0,0,0] and len(ALL)==6802
states=sorted(ALL);cuts={}
for p in sorted((cert/'projection').glob('u*.bound')):
 i=int(p.stem[1:]);S=states[i];m=len(S);h=len(set(S)&H);u=bound(S)
 vals=[list(map(int,s.split())) for s in p.read_text().splitlines()]
 assert len(vals)==6
 for w,n,hh,orig,paid,x,num in vals:
  assert n==m and hh==h and orig==u and paid==3*(m+h)
  assert num==(max(1,w-1)+3)*10**w
 stop=max(0,6*(2 if h else 1)-m-h)
 cuts[S]=min(u,max(stop,3*(m+h),max(row[5] for row in vals)))
assert len(cuts)==14
ref=[[c,q,v,sum(cuts.get(s,bound(s)) for s in S)] for c,q,v,S in R]
assert ref==json.loads((cert/'paid/refined.json').read_text())
assert max(x[-1] for x in ref)==1070
print("PASS independent literal physical GREEN groups: 798, 6802 sets, 14 guards, all <=1070")
for w,wcount,excl in [(5,700000,208804),(6,8000000,2906423)]:
 hist=collections.Counter()
 for line in (cert/f'upper{w}').read_text().splitlines():
  if line.startswith('H '):
   _,ww,mode,v,c=line.split();assert int(ww)==w;hist[int(v)]+=int(c)
 assert sum(hist.values())==wcount and sum(c for v,c in hist.items() if v<1078)==excl
 print("fresh",w,wcount,excl)
# Independent mask equivalence via substring count finite differences.
def sig(mask):
 seq=[int(bool(mask&(1<<i))) for i in range(8)]
 return tuple(sum(all(seq[i:i+l]) for i in range(9-l)) for l in range(1,9))
allm=range(256); assert len(set(map(sig,allm)))==30
low={sig(m) for m in allm if m.bit_count()<=4}
low2={sig(m) for m in allm if m.bit_count()<=4 and not any((m>>i)&15==15 for i in range(5))}
assert len(low)==12 and len(low2)==11
assert {sum(c in t for c in '122') for t in T}=={0,1,2,3}
print("PASS all 256 masks; 30 types, 12/11 low classes, physical 122 four responses")
for w,expect in [(7,1007),(8,1018),(9,1042)]:
 row=(cert/'paid'/f'red{w}').read_text().splitlines()[0].split()
 fields={row[i]:row[i+1] for i in range(0,len(row),2)}
 q=fields['arg'].zfill(w);groups=collections.defaultdict(list)
 for t in T:
  reply=tuple(sum(q[i:i+n] in t for i in range(w-n+1)) for n in range(2,w+1))
  groups[reply].append(t)
 assert len(groups)>=12 and sum(map(bound,groups.values()))==expect
 print("literal RED maximizing witness",q,len(groups),expect)
