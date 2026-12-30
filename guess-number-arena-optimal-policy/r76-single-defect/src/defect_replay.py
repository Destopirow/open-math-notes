from input import *
def work():
 A,_=entry();base=read('inputs/A.positive.json');p,C,b,U=follow(base,A,8,{8,9},route);case=p[0:2];assert case==[129,'04'];best={'signed':174,'pairzero':174};strict=deploy(p,C,b,U)
 def extend(tree,old,new,b,U,defect,how):
  if not tree:
   if len(new)==1:return None
   assert len(old)==1 and len(new)==2 and defect in new and b>=1
   if how=='signed':return None
   # Force zero on both by spending each remaining coin with a fresh-width harmless observation if necessary.
   # Until zero, both are indistinguishable under repeated YELLOW on a common digit. Legal spare stock is checked.
   if not any(deploy(None,new,b,U).values()):return None
   w=min(U) if b>=2 and U else next(i for i in range(1,10) if i not in U);q='0'*w;cost=1+(w in U);assert 0<cost<=b and len(split(new,137,q))==1
   kid=extend(tree,old,new,b-cost,U|{w},defect,'burn')if b>cost else None
   return [137,q,[[min(new),kid]]if kid else []]
  k,q,ch=tree;rows=split(new,k,q);oldrows=split(old,k,q);tab={reply(k,q,t):v for t,v in ch};out=[k,q,[]]
  for x,g in rows.items():
   if x not in oldrows:assert g==[defect];continue
   c0=oldrows[x];t=extend(tab.get(x),c0,g,b-1-(len(q) in U),U|{len(q)},defect,how)
   if t:out[2].append([min(g),t])
  return out
 for ln in Path('work/deletion.tsv').read_text().splitlines():
  v,t,old,ss,tr=ln.split(maxsplit=4);v=int(v);tr=json.loads(tr);lab=(v//10,v%10);G=split(C,*case)[lab];left=[a for a in G if a!=t];s=deploy(tr,left,4,U|{2});assert meas(s)[0]==int(ss) and min(s.values())>0
  for how in ('pairzero','signed'):
   tmp=extend(tr,left,G,4,U|{2},t,how);p2=bind(p,C,[(129,'04',lab)],tmp);z=deploy(p2,C,5,U);met=meas(z);bad=[(u,z[u],s.get(u))for u in G if z[u]<=0];print('G04',t,how,met,bad,digest(z))
   if how=='signed' and met[0]>174:wr(f'work/129.signed-{t}.json',p2)
   if met[0]>best[how]:best[how]=met[0];wr('work/129.'+how+'.json',p2)
 # Fixed G14 two-zero search.
 for q,j in [('14',5),('140',13)]:
  p0=read('inputs/opt129-129-'+q+'.json');c0=split(C,129,q);lab=next(x for x,g in c0.items() if len(g)==42)
  p2=bind(p0,C,[(129,q,lab)],read(f'cert/d-{j}.json'));z=deploy(p2,C,5,U);print('G'+q,'pairzero',meas(z),[(t,z[t])for t in C if z[t]<=0],digest(z));wr('work/129.G'+q+'.twozero.json',p2)
if __name__=='__main__':work()
