from rules import *
d=Path(__file__).resolve().parents[1]
C0=names()
def grp(C,k,q):
 h=collections.defaultdict(list)
 for t in C:h[obs(k,q,t)].append(t)
 return {y:sorted(ts) for y,ts in sorted(h.items())}
def state(side,ad):
 q={'A':'80655437','B':'80655431'}[side]
 C=grp(C0,132,q)[(1,2)];p=json.load(open(d/'inputs'/f'{side}.hull.json'));b=8;M={8,9}
 for j in ad:
  k,q,ch=p;h=grp(C,k,q);cs={obs(k,q,t):v for t,v in ch};y=list(h)[j];C=h[y];p=cs.get(y);b-=1+(len(q) in M);M=M|{len(q)}
 return C,p,b,M
if __name__=='__main__':
 out=d/'work';groups={}
 for side in 'BA':
  for j in range(2):
   C,p,b,M=state(side,[4,j]);ad=f'{side}{j}'
   (out/(ad+'.parent')).write_text('\n'.join(C)+'\n')
   groups[ad]=[list(x) for x in grp(C,p[0],p[1]).values()]
   print(ad,len(C),p[:2],b,sorted(M),evalp(C,b,M,p),sorted({t[4] for t in C}))
   print([(len(s),sorted(set('0123456789')-{t[4] for t in s})) for s in groups[ad]])
 json.dump(groups,open(out/'groups.json','w'))
