from input import *
def check():
 A,trees=data();c,b,s= A,8,{8,9}
 policy,new,noloss=trees[0],trees[2],trees[1]
 branch,C,b,U=follow(policy,A,8,{8,9},route[:2]);assert (len(C),b,U)==(375,6,{6,7,8,9})
 parent,C129,b129,U129=follow(policy,A,8,{8,9},route);assert (len(C129),b129,U129)==(129,5,{4,6,7,8,9})
 native=deploy(policy,A,8,{8,9});rescue=deploy(noloss,A,8,{8,9});guaranteed=deploy(new,A,8,{8,9});old=deploy(branch,C,6,U)
 assert meas(native)==[22063,7325,1,3] and meas(rescue)==[22062,7326,0,3] and meas(guaranteed)==[21975,7329,0,0]
 assert [len(C129),len(C) - len(C129)]==[129,246] and parent[:2]==[132,'246850381']
 d=deploy(parent,C129,b129,U129);Path('work/parent4').write_text('5 23\n'+''.join(f'{t} {d[t]}\n'for t in C129))
 h=hashlib.sha256(Path('work/parent4').read_bytes()).hexdigest()
 p=read('inputs/375.new.json');v=deploy(p,C,6,U);z=bind(new,A,route[:2],p);a=deploy(z,A,8,{8,9})
 assert p[:2]==[130,'04645'] and all(a[t]==v.get(t,guaranteed[t])for t in A)
 assert meas(v)==[705,375,0,0]and meas(a)==[21983,7329,0,0]
 assert digest(a)=='cdb1b12526c8b4908eff5b8bc54b34398aae08b13d4663df81c1229b9eae4173'
 wr('work/A.guaranteed.json',z)
 oldg=deploy(follow(new,A,8,{8,9},route[:2])[0],C,6,U)
 print('literal A, base signed/no-loss/guaranteed + new',meas(native),meas(rescue),meas(guaranteed),meas(a))
 print('actual 375 branch before/after',meas(oldg), meas(v),digest(v))
 print('exterior names equal',len(A)-len(C),'change counts',sorted(Counter(v[t]-oldg[t]for t in C).items()))
 for val,g in sorted(split(C,130,'04645').items()):print('reply',val,'n',len(g),'before',sum(wt(t)*oldg[t]for t in g),'after',sum(wt(t)*v[t]for t in g))
 print('actual 129 has',meas(d),'budget',b129,'cheap widths',[i for i in range(1,10)if i not in U129],'name/payoff sha256',h)
 print('new A payoff digest',digest(a),'signed/other contracts not grafted')
if __name__=='__main__':check()
