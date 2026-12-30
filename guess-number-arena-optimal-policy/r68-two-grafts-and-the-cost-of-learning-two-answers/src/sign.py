from entry import *
from copy import deepcopy
def run():
 C,T=entry(); A=read('inputs/A.r64.json'); inc=next(p for t,p in A[2] if t in T)
 orig=deploy(A,C,8,{8,9});assert meas(orig)==[22051,7319,3,7]
 opts=read('cert/choices.json')
 def replace(P,S,Q):
  P=deepcopy(P); g=split(S,*P[:2]); assert set(g)=={reply(*P[:2],t)for t,_ in P[2]}
  for ent in P[2]:
   t,p=ent;y=reply(*P[:2],t)
   if str(y) in Q:ent[1]=Q[str(y)]
  return P
 archive={};sig={}
 for tag,M in opts.items():
  p=replace(inc,T,M) if not tag.startswith('alt') else replace(read('inputs/next.parent.json'),T,M)
  if tag=='decoder-as-native':p=read('cert/decoder.parent.json')
  a=replace(A,C,{str((3,1)):p});S=deploy(a,C,8,{8,9}); Z=deploy(p,T,7,{7,8,9})
  assert all(S[t]==orig[t] for t in C if t not in T) and all(S[t]==Z[t] for t in T)
  assert meas(S)[0]==20974+meas(Z)[0]
  archive[tag]={'A':meas(S),'parent':meas(Z),'hash':digest(S),'arms':[[list(h),len(L),sum(map(wt,L)),sum(S[t]*wt(t) for t in L)]for h,L in sorted(split(T,*p[:2]).items())]}
  sig[tag]=S
 assert [(k,v['parent'][0]) for k,v in archive.items()]==[('inc',1077),('alt-seed',1066),('alt-fixed',1068),('graft-00',1078),('graft-11',1078),('graft',1079),('decoder-as-native',1057)]
 a=replace(A,C,{str((3,1)):replace(inc,T,opts['graft'])});(D/'work/A.new.json').write_text(json.dumps(a,separators=(',',':'))+'\n')
 print([(tag,r['A'],r['parent'])for tag,r in archive.items()])
 (D/'work/signed.json').write_text(json.dumps(archive,sort_keys=True,separators=(',',':'))+'\n')
 (D/'work/signed.tsv').write_text('target\tweight\t'+'\t'.join(sig)+'\n'+''.join(t+'\t'+str(wt(t))+'\t'+'\t'.join(str(S[t])for S in sig.values())+'\n' for t in C))
if __name__=='__main__':run()
