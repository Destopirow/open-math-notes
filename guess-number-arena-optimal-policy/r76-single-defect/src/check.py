from input import *
def work():
 A,_=entry();full=read('work/A.positive.new.json');r,C,b,U=follow(full,A,8,{8,9},route);g=split(C,129,'04')
 assert (len(A),len(C),b,U)==(7329,129,5,{4,6,7,8,9})
 assert {v:(len(t),sum(map(wt,t)))for v,t in g.items()}=={(0,0):(45,45),(0,1):(39,42),(1,0):(27,29),(1,1):(18,22)}
 assert meas(deploy(r,C,b,U))==[174,129,0,0]
 logs=Path('work/deletion-bound.tsv').read_text().splitlines()
 assert len(logs)==129 and len({x.split()[1]for x in logs})==129;assert {x.split()[1]for x in logs}==set(C)
 specials={'046251873','046257381','046351278','046351872'};out=set()
 for l in logs:
  v,t,w,base,cap,above=l.split();v,w,base,cap,above=map(int,(v,w,base,cap,above));assert t in g[(v//10,v%10)] and wt(t)==w;assert cap-w<=base+1
  if above:assert cap==base+2 and w==1;out.add(t)
  else:assert cap==base+1
 assert out==specials
 rr=[x.split()for x in Path('work/contract.log').read_text().splitlines()if x.startswith('contract ')];assert len(rr)==6 and {(t[1],t[2])for t in rr}==set(itertools.combinations(sorted(specials),2));assert [int(t[-1])for t in rr]==[37,33,34,33,34,37]
 p=Path('work/signedpaid.log').read_text().splitlines();assert len([j for j in p if j.startswith('G04 reply') and 'feasible branches 0' in j])==4
 assert hashlib.sha256(Path('work/high.tsv').read_bytes()).hexdigest()=='6cb1fab96f59f2734fbf07bb4688476b1830388460a435961da5ed07efc13e78'
 common=Counter();boardlist={int(i):set(c)for i,b,f,n,*c in (s.split()for s in Path('work/boards').read_text().splitlines())}
 cover=set()
 for i in (7,26,28,77):
  assert not (cover&boardlist[i]);cover|=boardlist[i]
 assert len(cover)==237 and not (cover&set(C))
 sig=[]
 for mode,expect in [('native',[22089,7325,1,3]),('rescue',[22088,7326,0,3]),('positive',[22076,7329,0,0])]:
  a=deploy(read(f'inputs/A.{mode}.json'),A,8,{8,9});z=deploy(read(f'work/A.{mode}.new.json'),A,8,{8,9});assert meas(z)==expect
  assert all(a[t]==z[t]for t in A if t not in cover);delta=0
  for i in (7,26,28,77):
   S=boardlist[i];gain=sum(wt(t)*(z[t]-a[t])for t in S);assert gain=={7:13,26:2,28:1,77:3}[i];delta+=gain
  assert delta==19;sig.append(digest(z))
 print('129 physical: 5 coins, fresh 1/2/3/5. G04 exact signed at most one nonpositive 175, no-loss with at most two zeros 174; unrestricted no-loss with at most one zero 174 by normalization + R75.')
 print('Four disjoint real siblings 237 names; other 7092 identical. A native/rescue/positive 22089/22088/22076; SHA-256',*sig)
 print('Global native interval update [15465894,21318993]/3628800; no changes to B or the upper endpoint.')
if __name__=='__main__':work()
