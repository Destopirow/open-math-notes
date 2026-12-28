from runpy import run_path
globals().update(run_path(str(__import__("pathlib").Path(__file__).with_name("ROOT-FEE.py"))))
def play(t,wallet,unused,p):
 if p is None:return 0
 if isinstance(p,int):return wallet if t==C[p-1] else -1
 width,mode,word,children=p
 fee=1+(width not in unused);assert wallet>=fee
 actual=responses(t,width,mode,word)
 choices=[child for rep,child in children if responses(C[rep-1],width,mode,word)==actual]
 assert len(choices)==1
 return play(t,wallet-fee,unused-{width},choices[0])
V={1:{(44,2,4),(44,4,2),(42,3,3),(41,4,4)},2:{(45,2,2),(44,3,3)}}
got={1:set(),2:set()};bounds={}
for line in (prefix/'records/robust.txt').read_text().splitlines():
 _,x,y,f,s,p=line.split(' ',5);x,y,f,s=map(int,[x,y,f,s]);p=json.loads(p)
 assert (f,x,y) not in bounds;bounds[f,x,y]=s
 if p is None:assert s==40;continue # censored upper, not a 40-point witness
 assert (1+(p[0]>4))==f
 v=[play(t,5,{1,2,3,4},p)for t in C];assert sum(v)==s and v[1]>=x and v[6]>=y
 got[f].add((s,v[1],v[6]))
for f in (1,2):
 assert V[f]<=got[f]
 for x in range(-1,5):
  for y in range(-1,5):assert bounds[f,x,y]==max([40]+[s for s,a,b in V[f] if a>=x and b>=y])
assert len(bounds)==72
print('All 72 threshold rows; physical adaptive policy witnesses reconstructed; censored upper rows checked against frontier, Bellman exhaustion in offline replay.')
