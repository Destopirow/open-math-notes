from setup import *
for side in 'AB':
 T,_,b,M=state(side,[]);p=json.load(open(d/'cert'/f'{side}.candidate.json'));g={}
 def walk(T,p,b,M,ad):
  if len(ad)<=2:g[str(ad)]=[len(T),sum(map(wt,T)),evalp(T,b,M,p)[0],p[:2]if p else None]
  if len(ad)==2 or not p:return
  k,q,ch=p;h=grp(T,k,q);cs={obs(k,q,t):v for t,v in ch}
  for i,(y,C)in enumerate(h.items()):
   if not ad and i not in(4,6,7):continue
   walk(C,cs.get(y),b-1-(len(q)in M),M|{len(q)},ad+[i])
 walk(T,p,b,M,[]);(d/'cert'/f'{side}.addresses.json').write_text(json.dumps(g,sort_keys=True,separators=(',',':'))+'\n');print(side,g['[4, 0]'],g['[4, 1]'])
