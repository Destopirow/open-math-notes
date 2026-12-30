from entry import *
import glob
T=(D0/'work/A10').read_text().split(); G=[];ac={}
for f in sorted(glob.glob(str(D0/'work/71/g?.sur'))):
 for l in open(f):
  c,w,u=l.split();c=int(c);h=div(T,128+c,w);S={tuple(s)for s in h.values()};ac[c,w]=[int(u),S]
  G+=list(S)
states=sorted(set(G));(D0/'work/71/sur.data').write_text(''.join(f'{j} {len(s)} '+' '.join(s)+'\n'for j,s in enumerate(states)))
rows=[[k,w,u,[states.index(s)for s in sorted(S)]]for (k,w),(u,S)in ac.items()];(D0/'work/71/sur.json').write_text(json.dumps(rows))
V=set(range(len(rows)));p=[]
while V:
 scores=[]
 for j,s in enumerate(states):
  if not 8<=len(s)<=55 or j in p:continue
  cover={i for i in V if j in rows[i][3]};scores.append((len(cover),min(len(s),30),-j,j,cover))
 if not scores or not max(scores)[0]:break
 n,_,_,j,q=max(scores);V-=q;p.append(j);print(j,len(states[j]),n,flush=True)
(D0/'work/71/sur.head').write_text(''.join(str(j)+'\n'for j in p));print('uncovered',V,'states',len(states))
