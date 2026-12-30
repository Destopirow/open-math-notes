from input import *
def run():
 A,_=entry();P=read('work/A.positive.new.json');p,C,b,U=follow(P,A,8,{8,9},route);assert meas(deploy(p,C,b,U))==[174,129,0,0];ref=deploy(P,A,8,{8,9})
 def custom(p,g,b,F,pair,pick,seen):
  if p is None:
   if set(g)==set(pair):
    assert b==2 and len(g)==2 and all(wt(t)==1 for t in g);seen.append((tuple(g),b));return {t:2 if t==pick else -1 for t in g}
   return deploy(None,g,b,F)
  k,q,ch=p;gs=split(g,k,q);tab={reply(k,q,t):v for t,v in ch};assert len(tab)==len(ch)
  return {t:z for v,h in gs.items()for t,z in custom(tab.get(v),h,b-1-(len(q)in F),F|{len(q)},pair,pick,seen).items()}
 vectors=[];desc=[];orientations=(('046251873','046257381'),('046351278','046351872'))
 for pair in orientations:
  treefile=f'129.signed-{pair[0]}.json';tree=read('work/'+treefile)
  for winner in pair:
   seen=[];z=custom(tree,C,5,U,pair,winner,seen);assert len(seen)==1 and meas(z)==[175,128,1,0];vectors.append(z)
   desc.append(dict(probability='1/4',tree=treefile,terminal_group=list(pair),submit=winner,remaining=2,sha256=digest(z)))
   print('lot ticket',pair,winner,meas(z),digest(z))
 wr('work/lottery.json',desc);ret={t:sum(v[t]for v in vectors)for t in C};prob={t:sum(v[t]>0 for v in vectors)for t in C};assert sum(wt(t)*v for t,v in ret.items())==700 and min(ret.values())==4 and min(prob.values())==3
 f=Path('work/lottery-scores.tsv');f.write_text('name weight ticket0 ticket1 ticket2 ticket3 expectation_times4 wins_of4\n'+''.join(t+' '+str(wt(t))+' '+' '.join(str(v[t])for v in vectors)+f' {ret[t]} {prob[t]}\n'for t in C))
 for pair in orientations:
  for q in pair:assert ret[q]==5 and prob[q]==3
 ext={n:ret[n] if n in ret else 4*ref[n] for n in A};assert sum(wt(t)*v for t,v in ext.items())==4*22077 and min(ext.values())==4
 print('129 avg weighted 175, min expected 1, min probability strictly positive 3/4, expected score histogram (scaled four)',sorted(Counter(ret.values()).items()))
 print('A lottery weighted fourfold',4*22077,'per-ticket fails once; sure-positive A not claimed')
 full=bind(P,A,route,read('work/129.signed-046251873.json'));f=deploy(full,A,8,{8,9});assert meas(f)==[22077,7328,1,0] and all(f[t]==ref[t] for t in A if t not in C)
 print('A alternate signed near-cover',meas(f),digest(f));wr('work/A.onewrong.new.json',full)
if __name__=='__main__':run()
