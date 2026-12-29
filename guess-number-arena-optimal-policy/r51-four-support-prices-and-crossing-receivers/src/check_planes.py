from r50base import *
from r50redprice import direct,red,freq
from pathlib import Path
for k in range(1,8):
 F=[max(Counter(t[i:i+k] for t,v,_ in S if v==h for i in range(len(t)-k+1)).values(),default=0) for h in [1,2]]
 assert F==list(freq[k])
planes=[]
for p,q,D in ((19,43,10),(25,54,10)):
 f=Path(f'work/r50-green-{p}.txt');assert f.read_bytes()==Path(f'inputs/r50-green-{p}.txt').read_bytes()
 C=max(int(line.split()[-1]) for line in f.read_text().splitlines())
 for w in range(1,10):
  C=max(C,direct(w,7026,303,w+1,p,q,D),red(w,p,q,D),14*D if w<=7 else direct(w,7026,303,R[w],p,q,D))
 planes.append([p,q,D,C])
assert planes==json.load(open('inputs/r50-exclusions.json'))['two_prices']
print('self-contained R50 subset-plane and arbitrary-bit check:',planes,min((p*7026+q*303+2*C)//D for p,q,D,C in planes),flush=True)
