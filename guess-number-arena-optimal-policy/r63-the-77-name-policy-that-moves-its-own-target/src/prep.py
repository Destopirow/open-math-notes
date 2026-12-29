from rules import *
d=Path(__file__).resolve().parents[1]
def grp(C,k,q):
 h=collections.defaultdict(list)
 for t in C:h[obs(k,q,t)].append(t)
 return {s:sorted(e)for s,e in sorted(h.items())}
def kid(C,p,i):
 h=grp(C,*p[:2]);r,T=list(h.items())[i];return T,{obs(*p[:2],t):a for t,a in p[2]}.get(r)
def wr(path,x):path.write_text(json.dumps(x,separators=(',',':'),sort_keys=True)+'\n')
def base():
 C=grp(names(),132,'80655431')[1,2]; P=json.load(open(d/'inputs/B.deploy.json'));T,v=kid(C,P,4);T,v=kid(T,v,0);assert len(C)==7329 and len(T)==375
 return C,P,T,v
if __name__=='__main__':
 C,P,T,v=base();s=json.load(open(d/'inputs/split.json'));assert s[:2]==[130,'4861'];out={}
 for label,p in [('inc',v),('split',s)]:
  print(label,p[:2],evalp(T,6,{6,7,8,9},p));m={len(p[1]),6,7,8,9}
  for i,(reply,y)in enumerate(grp(T,*p[:2]).items()):
   _,a=kid(T,p,i); print(i,reply,len(y),sum(map(wt,y)),evalp(y,5,m,a)[0],a[:2]if a else None)
   out[f'{label}{i}']=[y,a,5,sorted(m)]
 wr(d/'work/states.json',out)
